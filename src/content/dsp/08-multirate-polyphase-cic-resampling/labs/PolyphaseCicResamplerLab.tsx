import { useMemo, useState } from 'react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

function cicMagDb(w: number, R: number, M: number, N: number): number {
  if (Math.abs(w) < 1e-6) return 0;
  const num = Math.sin((w * R * M) / 2);
  const den = R * M * Math.sin(w / 2);
  const val = Math.pow(Math.abs(num / (den + 1e-12)), N);
  return Math.max(-70, 20 * Math.log10(Math.max(1e-6, val)));
}

function lagrange3(y: number[], u: number): number {
  // Cubic Lagrange interpolation through y[0..3] evaluated at x = 1 + u, u in [0,1)
  const c0 = (-u * (u - 1) * (u - 2)) / 6;
  const c1 = ((u + 1) * (u - 1) * (u - 2)) / 2;
  const c2 = (-(u + 1) * u * (u - 2)) / 2;
  const c3 = ((u + 1) * u * (u - 1)) / 6;
  return c0 * y[0] + c1 * y[1] + c2 * y[2] + c3 * y[3];
}

export function PolyphaseCicResamplerLab() {
  const { reducedMotion } = useSlidePlayback();
  const [R, setR] = useState<number>(8);
  const [stages, setStages] = useState<number>(3);
  const [mu, setMu] = useState<number>(0.35);
  const [firTaps, setFirTaps] = useState<number>(64);

  const cicCurve = useMemo(() => {
    const pts = 180;
    const arr: { w: number; db: number; isAlias: boolean }[] = [];
    for (let i = 0; i < pts; i++) {
      const w = (i / (pts - 1)) * Math.PI;
      const db = cicMagDb(w, R, 1, stages);
      // Alias folding bands around k * 2*pi / R
      const passEdge = Math.PI / (R * 4);
      let isAlias = false;
      for (let k = 1; k <= Math.floor(R / 2); k++) {
        const center = (2 * Math.PI * k) / R;
        if (Math.abs(w - center) < passEdge) isAlias = true;
      }
      arr.push({ w, db, isAlias });
    }
    return arr;
  }, [R, stages]);

  const bitGrowth = Math.ceil(stages * Math.log2(R * 1));
  const passDroopDb = cicMagDb(Math.PI / (R * 4), R, 1, stages);
  const worstAliasDb = cicMagDb((2 * Math.PI) / R - Math.PI / (R * 4), R, 1, stages);

  // Polyphase compute savings
  const naiveMacs = firTaps * R;
  const polyMacs = firTaps;

  // Farrow interpolation demo on a sine wave
  const farrowDemo = useMemo(() => {
    const freq = 0.22; // normalized cycles/sample
    const samples = [-1, 0, 1, 2, 3, 4].map((idx) => Math.sin(2 * Math.PI * freq * idx));
    const exact = Math.sin(2 * Math.PI * freq * (1 + mu));
    const linear = (1 - mu) * samples[2] + mu * samples[3];
    const cubic = lagrange3([samples[1], samples[2], samples[3], samples[4]], mu);
    return {
      samples,
      exact,
      linear,
      cubic,
      errLin: Math.abs(linear - exact),
      errCub: Math.abs(cubic - exact),
      freq,
    };
  }, [mu]);

  const cicPath = cicCurve
    .map((pt, i) => {
      const x = 44 + (pt.w / Math.PI) * 340;
      const y = 14 + ((-pt.db) / 70) * 140;
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <CustomLab
      title="CIC Decimator, Polyphase Savings & Farrow Cubic Resampler Lab"
      badge="Interactive Lab"
    >
      <div className="lab-grid-3">
        <div className="panel-box">
          <div className="panel-box-title">Decimation Factor (R)</div>
          <div className="step-pills">
            {[4, 8, 16, 32].map((r) => (
              <button
                key={r}
                type="button"
                className={`step-pill ${R === r ? 'active' : ''}`}
                onClick={() => setR(r)}
              >
                R = {r}
              </button>
            ))}
          </div>
        </div>
        <div className="panel-box">
          <div className="panel-box-title">CIC Stages (N)</div>
          <div className="step-pills">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                className={`step-pill ${stages === n ? 'active' : ''}`}
                onClick={() => setStages(n)}
              >
                N = {n}
              </button>
            ))}
          </div>
        </div>
        <div className="panel-box">
          <div className="panel-box-title">Prototype FIR Taps (K)</div>
          <div className="step-pills">
            {[32, 64, 128].map((k) => (
              <button
                key={k}
                type="button"
                className={`step-pill ${firTaps === k ? 'active' : ''}`}
                onClick={() => setFirTaps(k)}
              >
                {k} taps
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lab-banner">
        <div className="mono" style={{ fontSize: '0.79rem' }}>
          Bit growth: <strong>+{bitGrowth} bits</strong> (16-bit in → {16 + bitGrowth}-bit reg) ·
          Alias rejection: <strong>{worstAliasDb.toFixed(1)} dB</strong> ·
          Passband droop (f_s/4R): <strong>{passDroopDb.toFixed(2)} dB</strong>
        </div>
        <div className="mono" style={{ fontSize: '0.77rem', color: 'var(--ok)' }}>
          Polyphase speedup: <strong>{R}×</strong> ({naiveMacs} → {polyMacs} MACs / out)
        </div>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">CIC Magnitude |H(e^jω)| (N={stages}, R={R}, M=1)</div>
          <svg viewBox="0 0 400 180" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="CIC frequency response with alias bands">
            {/* Highlight first alias folding band */}
            {Array.from({ length: Math.min(4, Math.floor(R / 2)) }, (_, idx) => {
              const k = idx + 1;
              const center = (2 * Math.PI * k) / R;
              const half = Math.PI / (R * 4);
              const x1 = 44 + ((center - half) / Math.PI) * 340;
              const x2 = 44 + ((center + half) / Math.PI) * 340;
              return (
                <rect
                  key={k}
                  x={x1}
                  y={14}
                  width={Math.max(4, x2 - x1)}
                  height={140}
                  fill="var(--danger-soft)"
                  opacity="0.85"
                />
              );
            })}
            {[0, -20, -40, -60].map((db) => {
              const y = 14 + ((-db) / 70) * 140;
              return (
                <g key={db}>
                  <line x1="44" y1={y} x2="384" y2={y} stroke="var(--border)" strokeWidth="1" />
                  <text x="39" y={y + 3} textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">{db}</text>
                </g>
              );
            })}
            <path d={cicPath} fill="none" stroke="var(--accent)" strokeWidth="2" />
            <text x="44" y="171" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
            <text x="214" y="171" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">π/2</text>
            <text x="384" y="171" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">π (shaded = alias bands)</text>
          </svg>
        </div>

        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            FARROW FRACTIONAL INTERPOLATOR (μ = {mu.toFixed(2)})
          </div>
          <label className="slider-control" style={{ marginBottom: '0.5rem' }}>
            <span>Fractional offset μ ∈ [0, 1)</span>
            <input
              type="range"
              min={0}
              max={0.98}
              step={0.02}
              value={mu}
              onChange={(e) => setMu(Number(e.target.value))}
            />
          </label>
          <svg viewBox="0 0 380 120" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Farrow cubic vs linear interpolation">
            <line x1="20" y1="60" x2="360" y2="60" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />
            {/* True sine curve over [0, 3] */}
            <path
              d={Array.from({ length: 80 }, (_, i) => {
                const t = (i / 79) * 3;
                const x = 35 + t * 100;
                const y = 60 - Math.sin(2 * Math.PI * farrowDemo.freq * t) * 44;
                return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
              }).join(' ')}
              fill="none"
              stroke="var(--text-faint)"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            {/* Integer sample dots */}
            {[0, 1, 2, 3].map((idx) => {
              const x = 35 + idx * 100;
              const y = 60 - farrowDemo.samples[idx + 1] * 44;
              return <circle key={idx} cx={x} cy={y} r="4.2" fill="var(--accent)" />;
            })}
            {/* Target x = 1 + mu */}
            {(() => {
              const tx = 35 + (1 + mu) * 100;
              const yEx = 60 - farrowDemo.exact * 44;
              const yLin = 60 - farrowDemo.linear * 44;
              const yCub = 60 - farrowDemo.cubic * 44;
              return (
                <g style={{ transition: reducedMotion ? 'none' : 'all 0.12s ease' }}>
                  <line x1={tx} y1="12" x2={tx} y2="108" stroke="var(--border-strong)" strokeWidth="1" />
                  <circle cx={tx} cy={yEx} r="4.5" fill="none" stroke="var(--text)" strokeWidth="1.6" />
                  <circle cx={tx} cy={yLin} r="4" fill="var(--danger)" />
                  <circle cx={tx} cy={yCub} r="4" fill="var(--ok)" />
                </g>
              );
            })()}
          </svg>
          <div className="kv-list mono" style={{ fontSize: '0.76rem', marginTop: '0.35rem' }}>
            <div className="kv-row"><span style={{ color: 'var(--danger)' }}>Linear err:</span><strong>{farrowDemo.errLin.toFixed(4)}</strong></div>
            <div className="kv-row"><span style={{ color: 'var(--ok)' }}>Cubic Farrow err:</span><strong>{farrowDemo.errCub.toFixed(4)}</strong></div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
