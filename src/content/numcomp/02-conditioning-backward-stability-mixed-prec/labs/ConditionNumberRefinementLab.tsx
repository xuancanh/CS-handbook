import { useMemo, useState } from 'react';
import { Activity, Dice5, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LowPrec = 'bf16' | 'fp16' | 'fp32';

function quantize(x: number, mode: LowPrec): number {
  if (mode === 'fp32') return Math.fround(x);
  if (x === 0 || !Number.isFinite(x)) return x;
  const mantBits = mode === 'bf16' ? 7 : 10;
  const bias = mode === 'bf16' ? 127 : 15;
  const minExp = 1 - bias;
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const e = Math.max(minExp, Math.floor(Math.log2(ax)));
  const step = Math.pow(2, e - mantBits);
  return sign * Math.round(ax / step) * step;
}

function solve2x2(a11: number, a12: number, a21: number, a22: number, b1: number, b2: number): [number, number] {
  const det = a11 * a22 - a12 * a21;
  return [(b1 * a22 - b2 * a12) / det, (a11 * b2 - a21 * b1) / det];
}

interface IterRow {
  k: number;
  x1: number;
  x2: number;
  fwdErr: number;
  bwdErr: number;
}

export function ConditionNumberRefinementLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<'ir' | 'sr'>('ir');
  const [kappaExp, setKappaExp] = useState<number>(3);
  const [lowPrec, setLowPrec] = useState<LowPrec>('fp16');
  const [resDouble, setResDouble] = useState<boolean>(true);
  const [seed, setSeed] = useState<number>(1);

  const irData = useMemo(() => {
    const eps = Math.pow(10, -kappaExp);
    // Construct well-scaled 2x2 matrix with kappa_2 ~ 10^kappaExp:
    // A = [[1, 1], [1, 1 + eps]] * (rotated/simple exact sol [1, 1])
    const a11 = 1;
    const a12 = 1;
    const a21 = 1;
    const a22 = 1 + eps;
    const xExact: [number, number] = [1, 1];
    const b1 = a11 * xExact[0] + a12 * xExact[1]; // 2
    const b2 = a21 * xExact[0] + a22 * xExact[1]; // 2 + eps

    const normA = Math.max(Math.abs(a11) + Math.abs(a12), Math.abs(a21) + Math.abs(a22));
    const normX = Math.max(Math.abs(xExact[0]), Math.abs(xExact[1]));

    // Low-precision LU factorization of A
    const lA11 = quantize(a11, lowPrec);
    const lA12 = quantize(a12, lowPrec);
    const lA21 = quantize(a21, lowPrec);
    const lA22 = quantize(a22, lowPrec);
    const detL = lA11 * lA22 - lA12 * lA21;
    const singular = Math.abs(detL) === 0 || !Number.isFinite(detL);

    const rq = (v: number) => (resDouble ? v : Math.fround(v));

    const rows: IterRow[] = [];
    let x1 = 0;
    let x2 = 0;

    if (!singular) {
      // Initial solve in low prec
      const [ix1, ix2] = solve2x2(lA11, lA12, lA21, lA22, quantize(b1, lowPrec), quantize(b2, lowPrec));
      x1 = rq(ix1);
      x2 = rq(ix2);
      for (let k = 0; k <= 6; k++) {
        const r1 = rq(rq(b1) - rq(rq(a11 * x1) + rq(a12 * x2)));
        const r2 = rq(rq(b2) - rq(rq(a21 * x1) + rq(a22 * x2)));
        const fwdErr = Math.max(Math.abs(x1 - xExact[0]), Math.abs(x2 - xExact[1])) / normX;
        const normR = Math.max(Math.abs(r1), Math.abs(r2));
        const normXk = Math.max(Math.abs(x1), Math.abs(x2));
        const bwdErr = normR / (normA * normXk + Math.max(Math.abs(b1), Math.abs(b2)));
        rows.push({ k, x1, x2, fwdErr, bwdErr });
        if (k < 6) {
          const [d1, d2] = solve2x2(lA11, lA12, lA21, lA22, quantize(r1, lowPrec), quantize(r2, lowPrec));
          x1 = rq(x1 + rq(d1));
          x2 = rq(x2 + rq(d2));
        }
      }
    }

    const uLow = lowPrec === 'bf16' ? Math.pow(2, -8) : lowPrec === 'fp16' ? Math.pow(2, -11) : Math.pow(2, -24);
    const kappaEst = 4 / eps;
    const convFactor = kappaEst * uLow;
    return { rows, singular, kappaEst, uLow, convFactor };
  }, [kappaExp, lowPrec, resDouble]);

  // Stochastic rounding vs RTNE stagnation demo
  const srData = useMemo(() => {
    const base = 1.0;
    const delta = 0.0002; // smaller than half-ULP of 1.0 in FP16 (2^-10 ~ 0.000976 -> half-ULP ~ 0.000488)
    const steps = 64;
    const stepSize = Math.pow(2, -10); // FP16 ULP at 1.0

    // Simple deterministic PRNG (Mulberry32)
    let state = seed * 2654435761;
    const rand = () => {
      state = (state + 0x6d2b79f5) | 0;
      let t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const exactVals: number[] = [base];
    const rtneVals: number[] = [base];
    const srVals: number[] = [base];

    for (let i = 1; i <= steps; i++) {
      exactVals.push(exactVals[i - 1] + delta);
      // RTNE in FP16
      rtneVals.push(quantize(rtneVals[i - 1] + delta, 'fp16'));
      // Stochastic rounding in FP16
      const cand = srVals[i - 1] + delta;
      const lo = Math.floor(cand / stepSize) * stepSize;
      const p = (cand - lo) / stepSize;
      srVals.push(rand() < p ? lo + stepSize : lo);
    }

    return { exactVals, rtneVals, srVals, delta, stepSize, steps };
  }, [seed]);

  const maxY = Math.max(
    srData.exactVals[srData.steps],
    srData.srVals[srData.steps],
    1 + 0.005
  );
  const minY = 1.0;
  const toX = (i: number) => 46 + (i / srData.steps) * 490;
  const toY = (v: number) => 155 - ((v - minY) / Math.max(maxY - minY, 1e-6)) * 130;
  const poly = (arr: number[]) => arr.map((v, i) => `${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(' ');
  const transition = reducedMotion ? 'none' : 'width 0.25s ease';

  return (
    <CustomLab
      title="Mixed-Precision Iterative Refinement & Stochastic Rounding Lab"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button type="button" className={`step-btn ${tab === 'ir' ? 'active' : ''}`} onClick={() => setTab('ir')}>
            <Activity size={13} /> Iterative Refinement
          </button>
          <button type="button" className={`step-btn ${tab === 'sr' ? 'active' : ''}`} onClick={() => setTab('sr')}>
            <Dice5 size={13} /> RTNE vs. Stochastic Rounding
          </button>
        </div>
      }
    >
      {tab === 'ir' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">Matrix Conditioning &amp; Precisions</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <label style={{ fontSize: '0.82rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  <span>
                    Conditioning exponent ε = 10⁻<sup>{kappaExp}</sup> (κ₂(A) ≈ <strong>{irData.kappaEst.toExponential(1)}</strong>)
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    step={1}
                    value={kappaExp}
                    onChange={(e) => setKappaExp(Number(e.target.value))}
                  />
                </label>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Factorization:</span>
                  {(['bf16', 'fp16', 'fp32'] as LowPrec[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      className={`step-pill ${lowPrec === p ? 'active' : ''}`}
                      onClick={() => setLowPrec(p)}
                    >
                      {p.toUpperCase()}
                    </button>
                  ))}
                  <button
                    type="button"
                    className={`step-btn ${resDouble ? 'active' : ''}`}
                    onClick={() => setResDouble((v) => !v)}
                    style={{ marginLeft: 'auto' }}
                  >
                    Residual: {resDouble ? 'FP64' : 'FP32'}
                  </button>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Convergence Criterion κ(A) · u_low</div>
              <div style={{ fontSize: '0.84rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <div className="mono" style={{ fontSize: '1rem', fontWeight: 700, color: irData.singular || irData.convFactor >= 1 ? 'var(--danger)' : 'var(--ok)' }}>
                  κ(A) · u_low ≈ {irData.convFactor.toExponential(2)}
                </div>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  {irData.singular
                    ? 'Rounded matrix A_low became EXACTLY SINGULAR (det = 0)! Increase factorization precision or lower κ(A).'
                    : irData.convFactor >= 1
                      ? 'Threshold κ·u_low ≥ 1 exceeded: plain LU-IR stalls or diverges! Switch to GMRES-IR or FP32.'
                      : 'Safe regime (κ·u_low < 1): each refinement step gains roughly −log₁₀(κ·u_low) digits until hitting residual precision.'}
                </div>
              </div>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Iteration History — Exact solution x* = [1, 1]ᵀ</div>
            {irData.singular ? (
              <div style={{ padding: '0.8rem', borderRadius: 'var(--radius-xs)', background: 'var(--danger-soft)', color: 'var(--danger)', fontSize: '0.85rem' }}>
                Factorization failed: in {lowPrec.toUpperCase()}, 1 + 10⁻{kappaExp} rounded to exactly 1.0, collapsing the second row onto the first.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {irData.rows.map((r) => {
                  const logPos = Math.max(0, Math.min(16, -Math.log10(Math.max(r.fwdErr, 1e-16))));
                  const pct = Math.max(2, (logPos / 16) * 100);
                  return (
                    <div key={r.k} style={{ display: 'grid', gridTemplateColumns: '48px minmax(0, 1fr) 170px', gap: '0.5rem', alignItems: 'center', fontSize: '0.8rem' }}>
                      <span className="mono" style={{ fontWeight: 700 }}>k={r.k}</span>
                      <div style={{ height: 11, borderRadius: 999, background: 'var(--bg-subtle)', border: '1px solid var(--border)', overflow: 'hidden' }}>
                        <div style={{ width: `${pct}%`, height: '100%', background: r.fwdErr < 1e-12 ? 'var(--ok)' : r.fwdErr < 1e-4 ? 'var(--accent)' : 'var(--danger)', borderRadius: 999, transition }} />
                      </div>
                      <span className="mono" style={{ textAlign: 'right', color: 'var(--text-secondary)' }}>
                        fwd {r.fwdErr.toExponential(1)} ({logPos.toFixed(1)}d)
                      </span>
                    </div>
                  );
                })}
                <div style={{ fontSize: '0.76rem', color: 'var(--text-faint)', marginTop: '0.25rem' }}>
                  Bar length = accurate decimal digits = −log₁₀(forward error), capped at 16 digits (FP64).
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem' }}>
            <span>
              Adding <strong>Δ = {srData.delta}</strong> to <strong>1.0</strong> repeatedly in <strong>FP16</strong> (ULP = {srData.stepSize.toFixed(5)}, half-ULP = {(srData.stepSize / 2).toFixed(5)}).
            </span>
            <button type="button" className="step-btn" onClick={() => setSeed((s) => s + 1)} style={{ marginLeft: 'auto' }}>
              <RotateCcw size={13} /> Resample Seed ({seed})
            </button>
          </div>
          <div className="panel-box">
            <svg viewBox="0 0 560 185" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Comparison of exact accumulation, RTNE stagnation, and unbiased stochastic rounding">
              <line x1="46" y1="25" x2="46" y2="155" stroke="var(--border-strong)" strokeWidth="1" />
              <line x1="46" y1="155" x2="536" y2="155" stroke="var(--border-strong)" strokeWidth="1" />
              <text x="40" y="158" textAnchor="end" fontSize="10" fill="var(--text-faint)" fontFamily="var(--font-mono)">1.000</text>
              <text x="40" y="30" textAnchor="end" fontSize="10" fill="var(--text-faint)" fontFamily="var(--font-mono)">{maxY.toFixed(3)}</text>
              <text x="290" y="176" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Accumulation step k (0 to 64)</text>

              <polyline fill="none" stroke="var(--ok)" strokeWidth="2.5" strokeDasharray="5 3" points={poly(srData.exactVals)} />
              <polyline fill="none" stroke="var(--danger)" strokeWidth="2.5" points={poly(srData.rtneVals)} />
              <polyline fill="none" stroke="var(--accent)" strokeWidth="2" points={poly(srData.srVals)} />

              <rect x="60" y="16" width="10" height="3" fill="var(--ok)" />
              <text x="75" y="21" fontSize="10.5" fill="var(--text-secondary)">Exact ({srData.exactVals[srData.steps].toFixed(4)})</text>
              <rect x="195" y="16" width="10" height="3" fill="var(--accent)" />
              <text x="210" y="21" fontSize="10.5" fill="var(--text-secondary)">Stochastic ({srData.srVals[srData.steps].toFixed(4)})</text>
              <rect x="355" y="16" width="10" height="3" fill="var(--danger)" />
              <text x="370" y="21" fontSize="10.5" fill="var(--text-secondary)">RTNE ({srData.rtneVals[srData.steps].toFixed(4)} — stalled!)</text>
            </svg>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Because Δ &lt; ½ ULP, <strong>RTNE</strong> rounds every single update straight back to 1.0 (total stagnation). <strong>Stochastic rounding</strong> steps up with probability p = Δ / ULP, tracking the exact slope in expectation without bias.
          </div>
        </div>
      )}
    </CustomLab>
  );
}
