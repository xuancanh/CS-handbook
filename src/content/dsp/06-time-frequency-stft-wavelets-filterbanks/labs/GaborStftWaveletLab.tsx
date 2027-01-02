import { useMemo, useState } from 'react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type SignalPreset = 'chirp' | 'twotone' | 'transient' | 'impulse';
type ScaleMode = 'linear' | 'mel' | 'cqt';

const N_SAMPLES = 256;
const FS = 1024; // Hz (simple power-of-2 sampling rate for clean bin math)

function generateSignal(preset: SignalPreset): number[] {
  const x = new Array<number>(N_SAMPLES).fill(0);
  for (let n = 0; n < N_SAMPLES; n++) {
    const t = n / FS; // 0..0.25 s
    if (preset === 'chirp') {
      // Linear chirp from 40 Hz to 440 Hz over 0.25 s
      const f0 = 40;
      const f1 = 440;
      const T = N_SAMPLES / FS;
      const phase = 2 * Math.PI * (f0 * t + ((f1 - f0) / (2 * T)) * t * t);
      x[n] = Math.sin(phase);
    } else if (preset === 'twotone') {
      // Two tones: first half 80 Hz + 280 Hz, second half 160 Hz + 360 Hz
      if (n < N_SAMPLES / 2) {
        x[n] = 0.65 * Math.sin(2 * Math.PI * 80 * t) + 0.55 * Math.sin(2 * Math.PI * 280 * t);
      } else {
        x[n] = 0.65 * Math.sin(2 * Math.PI * 160 * t) + 0.55 * Math.sin(2 * Math.PI * 360 * t);
      }
    } else if (preset === 'transient') {
      // Steady 96 Hz sine + sharp click bursts at n=64 and n=172
      const click1 = Math.abs(n - 64) <= 1 ? (n === 64 ? 1.8 : -0.6) : 0;
      const click2 = Math.abs(n - 172) <= 1 ? (n === 172 ? 1.6 : -0.5) : 0;
      x[n] = 0.55 * Math.sin(2 * Math.PI * 96 * t) + click1 + click2;
    } else {
      // Single narrow impulse + high-frequency burst
      const imp = n === 48 ? 2.2 : 0;
      const env = Math.exp(-Math.pow((n - 160) / 14, 2));
      x[n] = imp + env * Math.sin(2 * Math.PI * 320 * t);
    }
  }
  return x;
}

function hannWindow(len: number): number[] {
  const w = new Array<number>(len);
  for (let n = 0; n < len; n++) {
    w[n] = 0.5 * (1 - Math.cos((2 * Math.PI * n) / (len - 1 || 1)));
  }
  return w;
}

function dftMag(frame: number[]): number[] {
  const M = frame.length;
  const bins = Math.floor(M / 2);
  const mag = new Array<number>(bins).fill(0);
  for (let k = 0; k < bins; k++) {
    let re = 0;
    let im = 0;
    const step = (-2 * Math.PI * k) / M;
    for (let n = 0; n < M; n++) {
      const a = step * n;
      re += frame[n] * Math.cos(a);
      im += frame[n] * Math.sin(a);
    }
    mag[k] = Math.hypot(re, im) / (M * 0.25 + 1e-9);
  }
  return mag;
}

function hzToMel(f: number): number {
  return 2595 * Math.log10(1 + f / 700);
}

function haarDwt(input: number[], levels: number): { approx: number[]; details: number[][] } {
  let curr = [...input];
  const details: number[][] = [];
  for (let lvl = 0; lvl < levels; lvl++) {
    const half = Math.floor(curr.length / 2);
    const nextA = new Array<number>(half);
    const d = new Array<number>(half);
    const invSqrt2 = Math.SQRT1_2;
    for (let i = 0; i < half; i++) {
      nextA[i] = (curr[2 * i] + curr[2 * i + 1]) * invSqrt2;
      d[i] = (curr[2 * i] - curr[2 * i + 1]) * invSqrt2;
    }
    details.push(d);
    curr = nextA;
  }
  return { approx: curr, details };
}

function heatColor(v: number): string {
  const c = Math.max(0, Math.min(1, v));
  // Perceptually crisp blue -> teal -> amber -> bright yellow gradient
  if (c < 0.35) {
    const t = c / 0.35;
    const r = Math.round(18 + 20 * t);
    const g = Math.round(28 + 100 * t);
    const b = Math.round(74 + 90 * t);
    return `rgb(${r},${g},${b})`;
  }
  if (c < 0.7) {
    const t = (c - 0.35) / 0.35;
    const r = Math.round(38 + 195 * t);
    const g = Math.round(128 + 75 * t);
    const b = Math.round(164 - 115 * t);
    return `rgb(${r},${g},${b})`;
  }
  const t = (c - 0.7) / 0.3;
  const r = Math.round(233 + 20 * t);
  const g = Math.round(203 + 45 * t);
  const b = Math.round(49 + 115 * t);
  return `rgb(${r},${g},${b})`;
}

export function GaborStftWaveletLab() {
  const { reducedMotion } = useSlidePlayback();
  const [preset, setPreset] = useState<SignalPreset>('chirp');
  const [winLen, setWinLen] = useState<number>(32);
  const [scaleMode, setScaleMode] = useState<ScaleMode>('linear');
  const [haarLevels, setHaarLevels] = useState<number>(3);

  const signal = useMemo(() => generateSignal(preset), [preset]);

  const { spec, numFrames, maxMag, dtMs, dfHz } = useMemo(() => {
    const hop = Math.max(4, Math.floor(winLen / 4));
    const w = hannWindow(winLen);
    const frames: number[][] = [];
    let peak = 1e-6;
    for (let start = 0; start + winLen <= N_SAMPLES; start += hop) {
      const f = new Array<number>(winLen);
      for (let i = 0; i < winLen; i++) {
        f[i] = signal[start + i] * w[i];
      }
      const m = dftMag(f);
      for (const val of m) {
        if (val > peak) peak = val;
      }
      frames.push(m);
    }
    // Effective Hann time/freq spread approximations for educational display
    const effDt = (winLen / FS) * 1000;
    const effDf = (1.44 * FS) / winLen; // Hann ENBW in Hz
    return {
      spec: frames,
      numFrames: frames.length,
      maxMag: peak,
      dtMs: effDt,
      dfHz: effDf,
    };
  }, [signal, winLen]);

  const dwt = useMemo(() => haarDwt(signal, haarLevels), [signal, haarLevels]);

  const gaborProduct = (dtMs / 1000) * dfHz; // dimensionless proxy

  // Build mapped spectrogram rows for Linear / Mel / CQT visual warp
  const nRows = 24;
  const specRows = useMemo(() => {
    const fMax = FS / 2;
    const melMax = hzToMel(fMax);
    const fMinCqt = 32;
    const numBins = spec[0]?.length ?? 1;
    const rows: number[][] = [];
    for (let r = 0; r < nRows; r++) {
      // r = 0 is top (highest frequency), r = nRows-1 is bottom (lowest)
      const norm = 1 - (r + 0.5) / nRows;
      let hz = norm * fMax;
      if (scaleMode === 'mel') {
        const m = norm * melMax;
        hz = 700 * (Math.pow(10, m / 2595) - 1);
      } else if (scaleMode === 'cqt') {
        hz = fMinCqt * Math.pow(fMax / fMinCqt, norm);
      }
      const binPos = Math.max(0, Math.min(numBins - 1, (hz / fMax) * (numBins - 1)));
      const b0 = Math.floor(binPos);
      const b1 = Math.min(numBins - 1, b0 + 1);
      const frac = binPos - b0;
      rows.push(spec.map((fr) => (fr[b0] * (1 - frac) + fr[b1] * frac) / maxMag));
    }
    return rows;
  }, [spec, scaleMode, maxMag]);

  const wavePath = useMemo(() => {
    const w = 680;
    const h = 76;
    const mid = h / 2;
    const maxAbs = Math.max(1.2, ...signal.map(Math.abs));
    return signal
      .map((s, i) => {
        const x = (i / (N_SAMPLES - 1)) * w;
        const y = mid - (s / maxAbs) * (h * 0.42);
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [signal]);

  const yLabels = useMemo(() => {
    if (scaleMode === 'mel') return ['512 Hz (622 m)', '256 Hz (384 m)', '100 Hz (151 m)', '0 Hz'];
    if (scaleMode === 'cqt') return ['512 Hz', '200 Hz', '80 Hz', '32 Hz'];
    return ['512 Hz', '340 Hz', '170 Hz', '0 Hz'];
  }, [scaleMode]);

  return (
    <CustomLab
      title="Gabor Uncertainty, STFT Spectrogram & Haar DWT Explorer"
      badge="Interactive Lab"
      actions={
        <div className="step-pills">
          {(['chirp', 'twotone', 'transient', 'impulse'] as SignalPreset[]).map((p) => (
            <button
              key={p}
              type="button"
              className={`step-pill ${preset === p ? 'active' : ''}`}
              onClick={() => setPreset(p)}
            >
              {p === 'chirp'
                ? 'Chirp'
                : p === 'twotone'
                ? 'Two-Tone Step'
                : p === 'transient'
                ? 'Sine + Clicks'
                : 'Impulse + Burst'}
            </button>
          ))}
        </div>
      }
    >
      <div className="lab-grid-3">
        <div className="panel-box">
          <div className="panel-box-title">STFT Window Length (N)</div>
          <div className="step-pills">
            {[16, 32, 64, 128].map((w) => (
              <button
                key={w}
                type="button"
                className={`step-pill ${winLen === w ? 'active' : ''}`}
                onClick={() => setWinLen(w)}
              >
                {w} samp
              </button>
            ))}
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
            Short N = sharp time, blurry freq. Long N = sharp freq, blurry time.
          </div>
        </div>

        <div className="panel-box">
          <div className="panel-box-title">Frequency Axis Scale</div>
          <div className="step-pills">
            {(['linear', 'mel', 'cqt'] as ScaleMode[]).map((s) => (
              <button
                key={s}
                type="button"
                className={`step-pill ${scaleMode === s ? 'active' : ''}`}
                onClick={() => setScaleMode(s)}
              >
                {s === 'linear' ? 'Linear Hz' : s === 'mel' ? 'Mel' : 'Constant-Q'}
              </button>
            ))}
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
            Warps the same STFT magnitude onto perceptual or musical octaves.
          </div>
        </div>

        <div className="panel-box">
          <div className="panel-box-title">Haar DWT Depth</div>
          <div className="step-pills">
            {[1, 2, 3, 4].map((l) => (
              <button
                key={l}
                type="button"
                className={`step-pill ${haarLevels === l ? 'active' : ''}`}
                onClick={() => setHaarLevels(l)}
              >
                {l} lvl
              </button>
            ))}
          </div>
          <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
            Each level halves time samples and isolates one lower octave band.
          </div>
        </div>
      </div>

      <div className="lab-banner">
        <div className="mono" style={{ fontSize: '0.79rem' }}>
          Window: <strong>{dtMs.toFixed(1)} ms</strong> · ENBW (Δf): <strong>{dfHz.toFixed(1)} Hz</strong> ·
          Δt·Δf proxy: <strong>{gaborProduct.toFixed(2)}</strong> (fixed for Hann window)
        </div>
        <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>
          fs = {FS} Hz · {N_SAMPLES} samples (250 ms) · {numFrames} STFT frames
        </div>
      </div>

      <div className="panel-box" style={{ padding: '0.7rem 0.9rem' }}>
        <div className="panel-box-title">Time-Domain Signal x[n]</div>
        <svg viewBox="0 0 680 76" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Input waveform">
          <line x1="0" y1="38" x2="680" y2="38" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="4 3" />
          <path
            d={wavePath}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.8"
            style={{ transition: reducedMotion ? 'none' : 'd 0.2s ease' }}
          />
        </svg>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">STFT Spectrogram ({scaleMode.toUpperCase()} Scale, Hann N={winLen})</div>
          <svg
            viewBox="0 0 420 205"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="STFT spectrogram heatmap"
          >
            {/* Spectrogram cells */}
            {specRows.map((row, r) =>
              row.map((val, c) => {
                const cellW = 328 / Math.max(1, numFrames);
                const cellH = 166 / nRows;
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={74 + c * cellW}
                    y={10 + r * cellH}
                    width={cellW + 0.6}
                    height={cellH + 0.6}
                    fill={heatColor(Math.pow(val, 0.65))}
                  />
                );
              })
            )}
            <rect x="74" y="10" width="328" height="166" fill="none" stroke="var(--border-strong)" strokeWidth="1" />
            {yLabels.map((lbl, idx) => (
              <text
                key={lbl}
                x="68"
                y={18 + idx * 52}
                textAnchor="end"
                fontSize="9.5"
                fontFamily="var(--font-mono)"
                fill="var(--text-muted)"
              >
                {lbl}
              </text>
            ))}
            <text x="74" y="194" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0 ms</text>
            <text x="238" y="194" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">125 ms</text>
            <text x="402" y="194" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">250 ms</text>
          </svg>
        </div>

        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">Haar DWT Sub-Bands (Level 1..{haarLevels})</div>
          <svg
            viewBox="0 0 420 205"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Haar discrete wavelet transform detail and approximation coefficients"
          >
            {dwt.details.map((det, idx) => {
              const rowH = 170 / (haarLevels + 1);
              const y0 = 10 + idx * rowH;
              const mid = y0 + rowH * 0.5;
              const maxD = Math.max(0.25, ...det.map(Math.abs));
              const fLow = FS / Math.pow(2, idx + 2);
              const fHigh = FS / Math.pow(2, idx + 1);
              const barW = 320 / det.length;
              return (
                <g key={`d-${idx}`}>
                  <line x1="88" y1={mid} x2="408" y2={mid} stroke="var(--border)" strokeWidth="1" />
                  {det.map((v, i) => {
                    const bh = (Math.abs(v) / maxD) * (rowH * 0.42);
                    return (
                      <rect
                        key={i}
                        x={88 + i * barW}
                        y={v >= 0 ? mid - bh : mid}
                        width={Math.max(1, barW - 0.5)}
                        height={Math.max(0.8, bh)}
                        fill={idx === 0 ? 'var(--purple)' : idx === 1 ? 'var(--teal)' : 'var(--warn)'}
                        opacity="0.88"
                      />
                    );
                  })}
                  <text x="82" y={mid + 3} textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    D{idx + 1} ({Math.round(fLow)}–{Math.round(fHigh)})
                  </text>
                </g>
              );
            })}
            {(() => {
              const rowH = 170 / (haarLevels + 1);
              const y0 = 10 + haarLevels * rowH;
              const mid = y0 + rowH * 0.5;
              const maxA = Math.max(0.25, ...dwt.approx.map(Math.abs));
              const barW = 320 / dwt.approx.length;
              const fHigh = FS / Math.pow(2, haarLevels + 1);
              return (
                <g>
                  <line x1="88" y1={mid} x2="408" y2={mid} stroke="var(--border)" strokeWidth="1" />
                  {dwt.approx.map((v, i) => {
                    const bh = (Math.abs(v) / maxA) * (rowH * 0.42);
                    return (
                      <rect
                        key={i}
                        x={88 + i * barW}
                        y={v >= 0 ? mid - bh : mid}
                        width={Math.max(1, barW - 0.5)}
                        height={Math.max(0.8, bh)}
                        fill="var(--ok)"
                        opacity="0.9"
                      />
                    );
                  })}
                  <text x="82" y={mid + 3} textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
                    A{haarLevels} (0–{Math.round(fHigh)})
                  </text>
                </g>
              );
            })()}
            <text x="248" y="198" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
              Total coefficients kept = {N_SAMPLES} (critical sampling — zero redundancy)
            </text>
          </svg>
        </div>
      </div>
    </CustomLab>
  );
}
