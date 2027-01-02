import { useMemo, useState } from 'react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Algo = 'lms' | 'nlms' | 'rls';

// Deterministic PRNG so lab curves are repeatable across renders
function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TRUE_ECHO = [0.22, 0.85, -0.44, 0.31, -0.18, 0.12, -0.07, 0.04];
const TAPS = TRUE_ECHO.length;
const N_STEPS = 220;

interface SimResult {
  erleDb: number[];
  weights: number[];
  diverged: boolean;
  finalErleDb: number;
}

function runAdaptive(algo: Algo, stepMu: number, lambda: number, colored: boolean, doubleTalk: boolean): SimResult {
  const rand = mulberry32(2027);
  const x = new Array<number>(N_STEPS).fill(0);
  const noise = new Array<number>(N_STEPS).fill(0);

  let prev = 0;
  for (let n = 0; n < N_STEPS; n++) {
    const w = (rand() - 0.5) * 2.4;
    if (colored) {
      prev = 0.78 * prev + 0.62 * w;
      x[n] = prev;
    } else {
      x[n] = w;
    }
    noise[n] = (rand() - 0.5) * 0.04;
  }

  const w = new Array<number>(TAPS).fill(0);
  const P: number[][] = Array.from({ length: TAPS }, (_, i) =>
    Array.from({ length: TAPS }, (__, j) => (i === j ? 25 : 0))
  );
  const buf = new Array<number>(TAPS).fill(0);

  const errSq: number[] = [];
  const dSq: number[] = [];
  let diverged = false;

  for (let n = 0; n < N_STEPS; n++) {
    for (let k = TAPS - 1; k > 0; k--) buf[k] = buf[k - 1];
    buf[0] = x[n];

    let echo = 0;
    for (let k = 0; k < TAPS; k++) echo += TRUE_ECHO[k] * buf[k];

    // Optional near-end double-talk burst at n = 135..158
    const dt = doubleTalk && n >= 135 && n <= 158 ? 0.9 * Math.sin(0.55 * n) : 0;
    const d = echo + noise[n] + dt;

    let y = 0;
    for (let k = 0; k < TAPS; k++) y += w[k] * buf[k];
    const e = d - y;

    if (!Number.isFinite(e) || Math.abs(e) > 50) {
      diverged = true;
      errSq.push(100);
      dSq.push(d * d + 1e-6);
      continue;
    }

    errSq.push(e * e);
    dSq.push(echo * echo + 1e-6);

    if (algo === 'lms') {
      for (let k = 0; k < TAPS; k++) w[k] += stepMu * e * buf[k];
    } else if (algo === 'nlms') {
      let pwr = 0.05;
      for (let k = 0; k < TAPS; k++) pwr += buf[k] * buf[k];
      const gain = stepMu / pwr;
      for (let k = 0; k < TAPS; k++) w[k] += gain * e * buf[k];
    } else {
      // RLS update
      const Px = new Array<number>(TAPS).fill(0);
      for (let i = 0; i < TAPS; i++) {
        for (let j = 0; j < TAPS; j++) Px[i] += P[i][j] * buf[j];
      }
      let denom = lambda;
      for (let i = 0; i < TAPS; i++) denom += buf[i] * Px[i];
      const K = Px.map((v) => v / denom);
      for (let i = 0; i < TAPS; i++) w[i] += K[i] * e;
      for (let i = 0; i < TAPS; i++) {
        for (let j = 0; j < TAPS; j++) {
          P[i][j] = (P[i][j] - K[i] * Px[j]) / lambda;
        }
      }
    }
  }

  // Smoothed ERLE = 10 log10(E[d^2] / E[e^2])
  const erleDb: number[] = [];
  let eAvg = 0.5;
  let dAvg = 0.5;
  for (let n = 0; n < N_STEPS; n++) {
    eAvg = 0.85 * eAvg + 0.15 * errSq[n];
    dAvg = 0.85 * dAvg + 0.15 * dSq[n];
    const erle = 10 * Math.log10((dAvg + 1e-6) / (eAvg + 1e-6));
    erleDb.push(Math.max(-15, Math.min(35, erle)));
  }

  return {
    erleDb,
    weights: w,
    diverged,
    finalErleDb: erleDb[erleDb.length - 1],
  };
}

export function LmsRlsEchoCancelLab() {
  const { reducedMotion } = useSlidePlayback();
  const [algo, setAlgo] = useState<Algo>('nlms');
  const [mu, setMu] = useState<number>(0.45);
  const [lambda, setLambda] = useState<number>(0.96);
  const [colored, setColored] = useState<boolean>(true);
  const [doubleTalk, setDoubleTalk] = useState<boolean>(false);

  const lmsRes = useMemo(() => runAdaptive('lms', Math.min(mu, 0.35), lambda, colored, doubleTalk), [mu, lambda, colored, doubleTalk]);
  const nlmsRes = useMemo(() => runAdaptive('nlms', mu, lambda, colored, doubleTalk), [mu, lambda, colored, doubleTalk]);
  const rlsRes = useMemo(() => runAdaptive('rls', mu, lambda, colored, doubleTalk), [mu, lambda, colored, doubleTalk]);

  const active = algo === 'lms' ? lmsRes : algo === 'nlms' ? nlmsRes : rlsRes;

  const toPath = (arr: number[]) =>
    arr
      .map((db, n) => {
        const x = 44 + (n / (N_STEPS - 1)) * 340;
        const y = 14 + ((35 - db) / 50) * 140;
        return `${n === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  return (
    <CustomLab
      title="Adaptive Echo Cancellation: LMS vs. NLMS vs. RLS Lab"
      badge="Interactive Lab"
      actions={
        <div className="step-pills">
          {(['lms', 'nlms', 'rls'] as Algo[]).map((a) => (
            <button
              key={a}
              type="button"
              className={`step-pill ${algo === a ? 'active' : ''}`}
              onClick={() => setAlgo(a)}
            >
              {a.toUpperCase()} (inspect taps)
            </button>
          ))}
        </div>
      }
    >
      <div className="lab-grid-3">
        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            STEP SIZE μ = {mu.toFixed(2)}
          </div>
          <label className="slider-control">
            <input
              type="range"
              min={0.05}
              max={1.2}
              step={0.05}
              value={mu}
              onChange={(e) => setMu(Number(e.target.value))}
            />
          </label>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            LMS is capped at 0.35 in overlay to stay legible; NLMS scales automatically.
          </div>
        </div>

        <div className="panel-box">
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            RLS FORGETTING λ = {lambda.toFixed(2)}
          </div>
          <label className="slider-control">
            <input
              type="range"
              min={0.85}
              max={0.99}
              step={0.01}
              value={lambda}
              onChange={(e) => setLambda(Number(e.target.value))}
            />
          </label>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Lower λ tracks faster changes; higher λ averages out noise better.
          </div>
        </div>

        <div className="panel-box">
          <div className="panel-box-title">Acoustic Conditions</div>
          <div className="step-pills">
            <button type="button" className={`step-pill ${colored ? 'active' : ''}`} onClick={() => setColored((v) => !v)}>
              {colored ? 'Colored Speech' : 'White Noise'}
            </button>
            <button type="button" className={`step-pill ${doubleTalk ? 'active' : ''}`} onClick={() => setDoubleTalk((v) => !v)}>
              {doubleTalk ? 'Double-Talk ON' : 'Double-Talk OFF'}
            </button>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
            Colored input increases eigenvalue spread λ_max/λ_min, slowing plain LMS.
          </div>
        </div>
      </div>

      <div className={`lab-banner ${active.diverged ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
        <div className="mono" style={{ fontSize: '0.79rem' }}>
          Final ERLE — LMS: <strong>{lmsRes.finalErleDb.toFixed(1)} dB</strong> ·
          NLMS: <strong>{nlmsRes.finalErleDb.toFixed(1)} dB</strong> ·
          RLS: <strong>{rlsRes.finalErleDb.toFixed(1)} dB</strong>
        </div>
        <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>
          Higher ERLE (dB) = cleaner echo cancellation
        </div>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">Echo Return Loss Enhancement (ERLE, dB)</div>
          <svg viewBox="0 0 400 180" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="ERLE convergence curves for LMS, NLMS, and RLS">
            {doubleTalk && (
              <rect
                x={44 + (135 / (N_STEPS - 1)) * 340}
                y={14}
                width={(23 / (N_STEPS - 1)) * 340}
                height={140}
                fill="var(--warn-soft)"
              />
            )}
            {[30, 15, 0, -15].map((db) => {
              const y = 14 + ((35 - db) / 50) * 140;
              return (
                <g key={db}>
                  <line x1="44" y1={y} x2="384" y2={y} stroke="var(--border)" strokeWidth="1" />
                  <text x="39" y={y + 3} textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">{db}</text>
                </g>
              );
            })}
            <path d={toPath(lmsRes.erleDb)} fill="none" stroke="var(--warn)" strokeWidth="1.8" />
            <path d={toPath(nlmsRes.erleDb)} fill="none" stroke="var(--accent)" strokeWidth="2.1" />
            <path d={toPath(rlsRes.erleDb)} fill="none" stroke="var(--ok)" strokeWidth="2.1" />
            <text x="50" y="172" fontSize="9.2" fill="var(--warn)">— LMS</text>
            <text x="108" y="172" fontSize="9.2" fill="var(--accent)">— NLMS</text>
            <text x="172" y="172" fontSize="9.2" fill="var(--ok)">— RLS</text>
            {doubleTalk && <text x="275" y="172" fontSize="9.2" fill="var(--warn)">shaded = double-talk</text>}
          </svg>
        </div>

        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">Learned Taps w[k] vs. True Room Echo h[k] ({algo.toUpperCase()})</div>
          <svg viewBox="0 0 380 180" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Learned filter taps versus true echo impulse response">
            <line x1="30" y1="90" x2="365" y2="90" stroke="var(--border-strong)" strokeWidth="1" />
            {TRUE_ECHO.map((hVal, k) => {
              const cx = 52 + k * 40;
              const hPx = hVal * 72;
              const wVal = Math.max(-1.1, Math.min(1.1, active.weights[k] ?? 0));
              const wPx = wVal * 72;
              return (
                <g key={k}>
                  <rect
                    x={cx - 12}
                    y={hPx >= 0 ? 90 - hPx : 90}
                    width={11}
                    height={Math.max(2, Math.abs(hPx))}
                    fill="var(--text-faint)"
                    opacity="0.7"
                    rx="2"
                  />
                  <rect
                    x={cx + 1}
                    y={wPx >= 0 ? 90 - wPx : 90}
                    width={11}
                    height={Math.max(2, Math.abs(wPx))}
                    fill={active.diverged ? 'var(--danger)' : 'var(--accent)'}
                    rx="2"
                    style={{ transition: reducedMotion ? 'none' : 'all 0.2s ease' }}
                  />
                  <text x={cx} y="168" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    k={k}
                  </text>
                </g>
              );
            })}
            <text x="36" y="20" fontSize="9.5" fill="var(--text-muted)">Gray = true h[k] · Blue = learned w[k]</text>
          </svg>
        </div>
      </div>
    </CustomLab>
  );
}
