import { useMemo, useState } from 'react';
import { RefreshCw, StepForward, Compass } from 'lucide-react';
import { CustomLab } from '@/primitives';

interface PfState {
  trueX: number;
  kfMean: number;
  kfVar: number;
  particles: number[];
  weights: number[];
  step: number;
  history: { t: number; truth: number; kf: number; z: number; pf: number }[];
  lastZ: number;
  lastNeff: number;
  resampled: boolean;
}

const N_PARTICLES = 60;

// Deterministic PRNG helper for clean repeatable stepping
function randn(seed: number): number {
  const u1 = Math.max(1e-6, ((Math.sin(seed * 12.9898 + 78.233) * 43758.5453) % 1 + 1) % 1);
  const u2 = Math.max(1e-6, ((Math.sin(seed * 39.3468 + 11.135) * 24634.6345) % 1 + 1) % 1);
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

function makeInitialState(): PfState {
  const particles = Array.from({ length: N_PARTICLES }, (_, i) => -2 + (i / (N_PARTICLES - 1)) * 4);
  const weights = Array.from({ length: N_PARTICLES }, () => 1 / N_PARTICLES);
  return {
    trueX: 0,
    kfMean: 0,
    kfVar: 1.4,
    particles,
    weights,
    step: 0,
    history: [{ t: 0, truth: 0, kf: 0, z: 0, pf: 0 }],
    lastZ: 0,
    lastNeff: N_PARTICLES,
    resampled: false,
  };
}

export function EkfParticleFilterLab() {
  const [state, setState] = useState<PfState>(makeInitialState);
  const [procQ, setProcQ] = useState(0.25); // process noise std^2
  const [measR, setMeasR] = useState(0.6); // measurement noise std^2
  const [uCmd, setUCmd] = useState(0.7); // velocity step
  const [bimodal, setBimodal] = useState(false);

  const advance = () => {
    setState((prev) => {
      const k = prev.step + 1;
      const wNoise = Math.sqrt(procQ) * randn(k * 7.1 + 1);
      const vNoise = Math.sqrt(measR) * randn(k * 13.7 + 3);
      const trueX = Math.max(-2.5, Math.min(9.5, prev.trueX + uCmd + wNoise * 0.6));
      const z = trueX + vNoise;

      // 1D Kalman Filter Predict
      const xPred = prev.kfMean + uCmd;
      const pPred = prev.kfVar + procQ;
      // Update
      const K = pPred / (pPred + measR);
      const kfMean = xPred + K * (z - xPred);
      const kfVar = (1 - K) * pPred;

      // Particle Filter Predict
      const predP = prev.particles.map(
        (p, i) => p + uCmd + Math.sqrt(procQ) * randn(k * 101 + i * 3.3)
      );

      // Particle Likelihood Update (optionally bimodal symmetric hallway ambiguity!)
      const rawW = predP.map((p, i) => {
        const d1 = p - z;
        const l1 = Math.exp(-(d1 * d1) / (2 * Math.max(0.05, measR)));
        if (!bimodal) return Math.max(1e-9, l1 * prev.weights[i]);
        const d2 = p - (z + 2.2);
        const l2 = 0.65 * Math.exp(-(d2 * d2) / (2 * Math.max(0.05, measR)));
        return Math.max(1e-9, (l1 + l2) * prev.weights[i]);
      });

      const wSum = rawW.reduce((a, b) => a + b, 0);
      let normW = rawW.map((w) => w / wSum);
      const neff = 1 / normW.reduce((acc, w) => acc + w * w, 0);

      let nextP = predP;
      let resampled = false;
      if (neff < N_PARTICLES * 0.55) {
        // Systematic resampling
        resampled = true;
        const step = 1 / N_PARTICLES;
        const r0 = (((Math.sin(k * 91.7) * 43758.5) % 1 + 1) % 1) * step;
        const newP: number[] = [];
        let c = normW[0];
        let idx = 0;
        for (let m = 0; m < N_PARTICLES; m++) {
          const u = r0 + m * step;
          while (u > c && idx < N_PARTICLES - 1) {
            idx++;
            c += normW[idx];
          }
          newP.push(predP[idx]);
        }
        nextP = newP;
        normW = Array.from({ length: N_PARTICLES }, () => 1 / N_PARTICLES);
      }

      const pfMean = nextP.reduce((acc, p, i) => acc + p * normW[i], 0);
      const history = [...prev.history.slice(-14), { t: k, truth: trueX, kf: kfMean, z, pf: pfMean }];

      return {
        trueX,
        kfMean,
        kfVar,
        particles: nextP,
        weights: normW,
        step: k,
        history,
        lastZ: z,
        lastNeff: neff,
        resampled,
      };
    });
  };

  const reset = () => setState(makeInitialState());

  const kalmanGain = useMemo(() => {
    const pPred = state.kfVar + procQ;
    return pPred / (pPred + measR);
  }, [state.kfVar, procQ, measR]);

  const W = 560;
  const H = 205;
  const minX = -3;
  const maxX = 10;
  const toX = (x: number) => 30 + ((x - minX) / (maxX - minX)) * (W - 60);

  // Build Gaussian curve for KF belief
  const gaussPts = useMemo(() => {
    const pts: string[] = [];
    const std = Math.sqrt(Math.max(0.03, state.kfVar));
    for (let i = 0; i <= 80; i++) {
      const x = minX + (i / 80) * (maxX - minX);
      const pdf = Math.exp(-((x - state.kfMean) ** 2) / (2 * std * std)) / (std * Math.sqrt(2 * Math.PI));
      const y = 165 - Math.min(125, pdf * 95);
      pts.push(`${toX(x).toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [state.kfMean, state.kfVar]);

  return (
    <CustomLab
      title="1D Bayes Filter Arena: Kalman Gaussian vs. Particle Filter (MCL)"
      badge="Interactive Estimation Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className="step-btn primary" onClick={advance}>
            <StepForward size={13} /> Predict + Update (t={state.step + 1})
          </button>
          <button type="button" className="step-btn" onClick={reset}>
            <RefreshCw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div className="panel-box" style={{ padding: '0.55rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', textTransform: 'none' }}>
            <Compass size={13} /> Posterior Belief Over 1D Corridor (x ∈ [−3, 10] m) — N_eff = {state.lastNeff.toFixed(1)}/{N_PARTICLES}
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
            <rect x={0} y={0} width={W} height={H} rx={8} fill="var(--bg-subtle)" stroke="var(--border)" />
            {/* Axis */}
            <line x1={30} y1={165} x2={W - 30} y2={165} stroke="var(--border-strong)" strokeWidth={1.6} />
            {[-2, 0, 2, 4, 6, 8, 10].map((v) => (
              <g key={v}>
                <line x1={toX(v)} y1={162} x2={toX(v)} y2={170} stroke="var(--text-faint)" />
                <text x={toX(v)} y={184} textAnchor="middle" fontSize={10} fill="var(--text-muted)" fontFamily="var(--font-mono)">
                  {v}m
                </text>
              </g>
            ))}

            {/* KF Gaussian curve */}
            <polyline points={gaussPts} fill="none" stroke="var(--accent)" strokeWidth={2.5} />

            {/* Particles */}
            {state.particles.map((px, i) => {
              const barH = Math.min(110, state.weights[i] * 850 + 6);
              return (
                <line
                  key={i}
                  x1={toX(px)}
                  y1={165}
                  x2={toX(px)}
                  y2={165 - barH}
                  stroke="var(--purple)"
                  strokeWidth={2}
                  opacity={0.55}
                />
              );
            })}

            {/* True robot position */}
            <line x1={toX(state.trueX)} y1={22} x2={toX(state.trueX)} y2={165} stroke="var(--ok)" strokeWidth={2.4} strokeDasharray="4 3" />
            <text x={toX(state.trueX)} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill="var(--ok)" fontFamily="var(--font-mono)">
              Truth {state.trueX.toFixed(2)}
            </text>

            {/* Measurement z */}
            <circle cx={toX(state.lastZ)} cy={165} r={5.5} fill="var(--warn)" stroke="var(--bg)" strokeWidth={1.5} />

            {/* Legend */}
            <text x={14} y={32} fontSize={10} fill="var(--accent)" fontFamily="var(--font-mono)">Blue Curve: KF N(μ, σ²)</text>
            <text x={14} y={46} fontSize={10} fill="var(--purple)" fontFamily="var(--font-mono)">Purple Sticks: 60 Particles</text>
            <text x={14} y={60} fontSize={10} fill="var(--warn)" fontFamily="var(--font-mono)">Amber Dot: Noisy Sensor z</text>
          </svg>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.65rem' }}>
          <label className="panel-box" style={{ fontSize: '0.75rem', padding: '0.5rem 0.65rem', minWidth: 0 }}>
            <span style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
              <span>Process Noise Q</span>
              <strong className="mono">{procQ.toFixed(2)}</strong>
            </span>
            <input type="range" min={0.05} max={1.5} step={0.05} value={procQ} onChange={(e) => setProcQ(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <label className="panel-box" style={{ fontSize: '0.75rem', padding: '0.5rem 0.65rem', minWidth: 0 }}>
            <span style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
              <span>Sensor Noise R</span>
              <strong className="mono">{measR.toFixed(2)}</strong>
            </span>
            <input type="range" min={0.05} max={2.5} step={0.05} value={measR} onChange={(e) => setMeasR(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
          <div className="panel-box" style={{ fontSize: '0.75rem', padding: '0.5rem 0.65rem', display: 'flex', flexDirection: 'column', gap: '0.3rem', minWidth: 0 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={bimodal} onChange={(e) => setBimodal(e.target.checked)} />
              <span>Bimodal Symmetric Doors</span>
            </label>
            <div className="mono" style={{ color: 'var(--text-muted)' }}>
              Step u = {uCmd.toFixed(1)} m · K = {kalmanGain.toFixed(2)}
            </div>
            <input type="range" min={0.1} max={1.2} step={0.1} value={uCmd} onChange={(e) => setUCmd(Number(e.target.value))} style={{ width: '100%' }} />
          </div>
        </div>

        <div className={`lab-banner ${state.resampled ? 'lab-banner--warn' : 'lab-banner--ok'}`}>
          <strong>{state.resampled ? 'Systematic Resampling Triggered!' : 'Tracking Smoothly.'}</strong>{' '}
          Next Kalman Gain <code>K = {kalmanGain.toFixed(2)}</code> (high Q trusts sensor; high R trusts motion model).{' '}
          Toggle <strong>Bimodal Symmetric Doors</strong> to see why a unimodal KF averages two doors into an impossible
          middle peak while the Particle Filter preserves distinct clusters!
        </div>
      </div>
    </CustomLab>
  );
}
