import { useMemo, useState } from 'react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'online' | 'fp8' | 'kahan';

// Quantize float64 -> BF16 (round-to-nearest-even via uint32 bit rounding)
function toBf16(x: number): number {
  const buf = new ArrayBuffer(4);
  const f32 = new Float32Array(buf);
  const u32 = new Uint32Array(buf);
  f32[0] = x;
  const bits = u32[0];
  const lsb = (bits >>> 16) & 1;
  const rounded = (bits + 0x7fff + lsb) >>> 0;
  u32[0] = rounded & 0xffff0000;
  return f32[0];
}

// Simulated E4M3-like finite quantizer (max normal = 448, 3 mantissa bits)
function quantizeFp8E4M3(x: number, scale: number): number {
  const scaled = x / Math.max(1e-30, scale);
  const clamped = Math.max(-448, Math.min(448, scaled));
  if (clamped === 0) return 0;
  const sign = clamped < 0 ? -1 : 1;
  const a = Math.abs(clamped);
  if (a < Math.pow(2, -6)) {
    // Subnormal spacing 2^-9
    return sign * Math.round(a * 512) / 512 * scale;
  }
  const exp = Math.floor(Math.log2(a));
  const step = Math.pow(2, exp - 3); // 3 mantissa bits
  return sign * Math.round(a / step) * step * scale;
}

export function OnlineSoftmaxWelfordFp8Lab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('online');

  // Tab 1: Softmax & Welford
  const [logitShift, setLogitShift] = useState<number>(750);
  const [varExp, setVarExp] = useState<number>(8);

  // Tab 2: FP8 block scaling
  const [outlierMag, setOutlierMag] = useState<number>(120);
  const [blockSize, setBlockSize] = useState<number>(16);

  // Tab 3: Kahan BF16 optimizer stall
  const [w0, setW0] = useState<number>(1.0);
  const [lrLog, setLrLog] = useState<number>(-3);

  const onlineData = useMemo(() => {
    const base = [0.2, 1.5, -0.7, 3.1, 0.9, 2.4];
    const xs = base.map((v) => v + logitShift);

    // Naive softmax
    const naiveExps = xs.map((v) => Math.exp(v));
    const naiveSum = naiveExps.reduce((a, b) => a + b, 0);
    const naiveOut = naiveExps.map((e) => e / naiveSum);

    // Online 1-pass softmax (Milakov-Gimelshein / FlashAttention)
    let m = -Infinity;
    let l = 0;
    for (const x of xs) {
      const mNew = Math.max(m, x);
      l = l * Math.exp(m - mNew) + Math.exp(x - mNew);
      m = mNew;
    }
    const onlineOut = xs.map((x) => Math.exp(x - m) / l);

    // Variance shift benchmark
    const offset = Math.pow(10, varExp);
    const raw = [offset + 1, offset + 2, offset + 3, offset + 4, offset + 5];
    const n = raw.length;
    const sum = raw.reduce((a, b) => a + b, 0);
    const sumSq = raw.reduce((a, b) => a + b * b, 0);
    const naiveVar = sumSq / n - (sum / n) * (sum / n);

    let mean = 0;
    let m2 = 0;
    for (let i = 0; i < n; i++) {
      const d = raw[i] - mean;
      mean += d / (i + 1);
      m2 += d * (raw[i] - mean);
    }
    const welfordVar = m2 / n;

    return {
      naiveHasBad: naiveOut.some((v) => !Number.isFinite(v)),
      naiveMax: naiveOut[3],
      onlineMax: onlineOut[3],
      m,
      l,
      offset,
      naiveVar,
      welfordVar,
    };
  }, [logitShift, varExp]);

  const fp8Data = useMemo(() => {
    const N = 64;
    // Deterministic vector with one large outlier spike at index 5
    const a = Array.from({ length: N }, (_, i) =>
      i === 5 ? outlierMag : 0.4 + 0.3 * Math.sin(i * 1.7)
    );
    const b = Array.from({ length: N }, (_, i) => 0.35 + 0.25 * Math.cos(i * 2.3));
    const exactDot = a.reduce((s, v, i) => s + v * b[i], 0);

    // Global tensor scaling
    const maxA = Math.max(...a.map(Math.abs));
    const maxB = Math.max(...b.map(Math.abs));
    const sA = maxA / 448;
    const sB = maxB / 448;
    let globalDot = 0;
    let globalZeros = 0;
    for (let i = 0; i < N; i++) {
      const qa = quantizeFp8E4M3(a[i], sA);
      const qb = quantizeFp8E4M3(b[i], sB);
      if (qa === 0 && a[i] !== 0) globalZeros++;
      globalDot += qa * qb;
    }

    // Block scaling (blockSize = 16 or 32)
    let blockDot = 0;
    let blockZeros = 0;
    for (let start = 0; start < N; start += blockSize) {
      const end = Math.min(N, start + blockSize);
      const bMaxA = Math.max(...a.slice(start, end).map(Math.abs), 1e-12);
      const bMaxB = Math.max(...b.slice(start, end).map(Math.abs), 1e-12);
      const bsA = bMaxA / 448;
      const bsB = bMaxB / 448;
      for (let i = start; i < end; i++) {
        const qa = quantizeFp8E4M3(a[i], bsA);
        const qb = quantizeFp8E4M3(b[i], bsB);
        if (qa === 0 && a[i] !== 0) blockZeros++;
        blockDot += qa * qb;
      }
    }

    return {
      exactDot,
      globalDot,
      blockDot,
      globalErr: Math.abs(globalDot - exactDot) / Math.abs(exactDot),
      blockErr: Math.abs(blockDot - exactDot) / Math.abs(exactDot),
      globalZeros,
      blockZeros,
    };
  }, [outlierMag, blockSize]);

  const kahanData = useMemo(() => {
    const steps = 40;
    const lr = Math.pow(10, lrLog);
    const g = 1.0; // constant gradient for clarity

    const exact: number[] = [w0];
    const naive: number[] = [toBf16(w0)];
    const kahan: number[] = [toBf16(w0)];
    let c = 0; // Kahan compensation stored in BF16/FP32 residual

    for (let t = 0; t < steps; t++) {
      exact.push(exact[t] - lr * g);
      naive.push(toBf16(naive[t] - lr * g));

      // Kahan compensated update into BF16 weight
      const delta = -lr * g - c;
      const sumHi = toBf16(kahan[t] + delta);
      c = sumHi - kahan[t] - delta;
      kahan.push(sumHi);
    }

    const ulp = Math.pow(2, Math.floor(Math.log2(Math.max(1e-6, Math.abs(w0)))) - 7);
    const stalled = lr * g < 0.5 * ulp;
    return { exact, naive, kahan, lr, ulp, stalled };
  }, [w0, lrLog]);

  const kahanPath = (vals: number[]) => {
    const minV = Math.min(...kahanData.exact, ...kahanData.naive, ...kahanData.kahan);
    const maxV = Math.max(...kahanData.exact, ...kahanData.naive, ...kahanData.kahan);
    const span = Math.max(1e-6, maxV - minV);
    return vals
      .map((v, i) => {
        const x = 58 + (i / (vals.length - 1)) * 600;
        const y = 24 + (1 - (v - minV) / span) * 168;
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');
  };

  return (
    <CustomLab
      title="Online Softmax, Welford, FP8 Scaling & BF16 Kahan Lab"
      badge="Live AI Numerics"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className={`step-btn ${tab === 'online' ? 'active' : ''}`} onClick={() => setTab('online')}>
            1. Softmax &amp; Welford
          </button>
          <button type="button" className={`step-btn ${tab === 'fp8' ? 'active' : ''}`} onClick={() => setTab('fp8')}>
            2. FP8 Block Scaling
          </button>
          <button type="button" className={`step-btn ${tab === 'kahan' ? 'active' : ''}`} onClick={() => setTab('kahan')}>
            3. BF16 Kahan Stall
          </button>
        </div>
      }
    >
      {tab === 'online' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2">
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', minWidth: 0 }}>
              <div className="panel-box-title">Online Softmax (FlashAttention Rescaling)</div>
              <label className="slider-control">
                <span>Logit shift <span className="mono">+{logitShift}</span> (exp overflows at 710 in FP64!)</span>
                <input type="range" min={0} max={900} step={25} value={logitShift} onChange={(e) => setLogitShift(Number(e.target.value))} />
              </label>
              <div className="kv-list">
                <div className="kv-row">
                  <span>Naive max prob</span>
                  <strong className="mono" style={{ color: onlineData.naiveHasBad ? 'var(--danger)' : 'var(--ok)' }}>
                    {onlineData.naiveHasBad ? 'NaN (Inf / Inf!)' : onlineData.naiveMax.toFixed(6)}
                  </strong>
                </div>
                <div className="kv-row">
                  <span>Online 1-pass (m, ℓ)</span>
                  <strong className="mono" style={{ color: 'var(--ok)' }}>{onlineData.onlineMax.toFixed(6)}</strong>
                </div>
                <div className="kv-row">
                  <span>Running max m / denom ℓ</span>
                  <span className="mono">{onlineData.m.toFixed(1)} / {onlineData.l.toFixed(4)}</span>
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', minWidth: 0 }}>
              <div className="panel-box-title">Welford Online Variance vs. Naive Textbook</div>
              <label className="slider-control">
                <span>Mean offset <span className="mono">10^{varExp}</span> (samples = offset + [1,2,3,4,5])</span>
                <input type="range" min={0} max={10} step={1} value={varExp} onChange={(e) => setVarExp(Number(e.target.value))} />
              </label>
              <div className="kv-list">
                <div className="kv-row">
                  <span>True variance (exact)</span>
                  <strong className="mono">2.000000</strong>
                </div>
                <div className="kv-row">
                  <span>Naive Σx²/n − x̄²</span>
                  <strong
                    className="mono"
                    style={{ color: Math.abs(onlineData.naiveVar - 2) > 0.01 ? 'var(--danger)' : 'var(--ok)' }}
                  >
                    {onlineData.naiveVar.toExponential(3)}
                  </strong>
                </div>
                <div className="kv-row">
                  <span>Welford 1-pass σ²</span>
                  <strong className="mono" style={{ color: 'var(--ok)' }}>{onlineData.welfordVar.toFixed(6)}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'fp8' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2">
            <label className="slider-control">
              <span>Single outlier magnitude at index 5: <span className="mono">{outlierMag}</span></span>
              <input type="range" min={1} max={1000} step={20} value={outlierMag} onChange={(e) => setOutlierMag(Number(e.target.value))} />
            </label>
            <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Microscaling block size:</span>
              {[8, 16, 32].map((bs) => (
                <button key={bs} type="button" className={`step-btn ${blockSize === bs ? 'active' : ''}`} onClick={() => setBlockSize(bs)}>
                  B = {bs}
                </button>
              ))}
            </div>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">FP64 Exact Dot Product</div>
              <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700 }}>{fp8Data.exactDot.toFixed(4)}</div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Reference sum (N = 64)</div>
            </div>
            <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
              <div className="panel-box-title">Per-Tensor E4M3 Scale</div>
              <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--danger)' }}>
                {(fp8Data.globalErr * 100).toFixed(2)}% err
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                Underflowed to 0: {fp8Data.globalZeros} / 64 elements
              </div>
            </div>
            <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
              <div className="panel-box-title">Block-Scaled (B={blockSize}) E4M3</div>
              <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--ok)' }}>
                {(fp8Data.blockErr * 100).toFixed(2)}% err
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                Underflowed to 0: {fp8Data.blockZeros} / 64 elements
              </div>
            </div>
          </div>
          <div className="lab-banner" style={{ fontSize: '0.8rem' }}>
            One outlier forces a huge per-tensor scale, crushing the remaining 63 small values into coarse subnormals or zero. Block scaling (MXFP8 B=32, NVFP4 B=16) isolates the outlier&apos;s damage to its own tile.
          </div>
        </div>
      )}

      {tab === 'kahan' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2">
            <label className="slider-control">
              <span>Initial weight <span className="mono">w₀ = {w0.toFixed(1)}</span> (BF16 ULP ≈ {kahanData.ulp.toExponential(2)})</span>
              <input type="range" min={1} max={16} step={1} value={w0} onChange={(e) => setW0(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <span>Step size <span className="mono">η = 10^{lrLog.toFixed(1)}</span> ({kahanData.lr.toExponential(2)}, g = 1)</span>
              <input type="range" min={-4} max={-1.5} step={0.1} value={lrLog} onChange={(e) => setLrLog(Number(e.target.value))} />
            </label>
          </div>

          <div className={`lab-banner ${kahanData.stalled ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
            <span style={{ fontSize: '0.82rem' }}>
              {kahanData.stalled
                ? `STALL DETECTED: η·g = ${kahanData.lr.toExponential(2)} < 0.5·ULP = ${(0.5 * kahanData.ulp).toExponential(2)}. Naive BF16 freezes forever while Kahan tracks exact trajectory!`
                : `η·g ≥ 0.5·ULP: Naive BF16 still moves, though with heavy rounding staircase drift.`}
            </span>
          </div>

          <div className="panel-box">
            <svg viewBox="0 0 690 220" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Weight trajectory showing naive BF16 optimizer stalling while Kahan-compensated BF16 matches FP64">
              <line x1="58" y1="24" x2="58" y2="192" stroke="var(--border-strong)" />
              <line x1="58" y1="192" x2="658" y2="192" stroke="var(--border-strong)" />
              <path d={kahanPath(kahanData.exact)} fill="none" stroke="var(--text-faint)" strokeWidth="2.2" strokeDasharray="5 4" />
              <path
                d={kahanPath(kahanData.naive)}
                fill="none"
                stroke="var(--danger)"
                strokeWidth="2.4"
                style={reducedMotion ? undefined : { transition: 'd 0.12s' }}
              />
              <path d={kahanPath(kahanData.kahan)} fill="none" stroke="var(--ok)" strokeWidth="2.4" />
              <rect x="445" y="18" width="205" height="60" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="458" y="34" fontSize="10.5" fill="var(--text-muted)">--- Exact FP64 trajectory</text>
              <text x="458" y="50" fontSize="10.5" fill="var(--danger)">— Naive BF16 weight update</text>
              <text x="458" y="66" fontSize="10.5" fill="var(--ok)">— Kahan BF16 (w + comp c)</text>
              <text x="358" y="212" textAnchor="middle" fontSize="11" fill="var(--text-muted)">Optimizer step t (0 → 40)</text>
            </svg>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
