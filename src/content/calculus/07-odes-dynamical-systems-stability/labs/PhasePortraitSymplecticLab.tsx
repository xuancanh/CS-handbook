import { useMemo, useState } from 'react';
import { RotateCcw, Activity, Compass } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'symplectic' | 'phase';
type IntegratorId = 'euler' | 'rk4' | 'verlet';

interface Preset {
  label: string;
  a11: number;
  a12: number;
  a21: number;
  a22: number;
}

const PHASE_PRESETS: Preset[] = [
  { label: 'Center (Harmonic)', a11: 0, a12: 1, a21: -1, a22: 0 },
  { label: 'Stable Spiral', a11: -0.25, a12: 1, a21: -1, a22: -0.25 },
  { label: 'Saddle Point', a11: 0.7, a12: 0, a21: 0, a22: -0.7 },
  { label: 'Stable Node', a11: -0.8, a12: 0, a21: 0, a22: -0.35 },
];

function simulateOscillator(method: IntegratorId, h: number, steps: number, nonlinear: boolean) {
  let q = 1.6;
  let p = 0.0;
  const pts: { q: number; p: number; E: number }[] = [];
  const energy = (qq: number, pp: number) =>
    nonlinear ? 0.5 * pp * pp + (1 - Math.cos(qq)) : 0.5 * pp * pp + 0.5 * qq * qq;
  const acc = (qq: number) => (nonlinear ? -Math.sin(qq) : -qq);

  pts.push({ q, p, E: energy(q, p) });
  for (let i = 0; i < steps; i++) {
    if (method === 'euler') {
      const nq = q + h * p;
      const np = p + h * acc(q);
      q = nq;
      p = np;
    } else if (method === 'rk4') {
      const k1q = p;
      const k1p = acc(q);
      const k2q = p + 0.5 * h * k1p;
      const k2p = acc(q + 0.5 * h * k1q);
      const k3q = p + 0.5 * h * k2p;
      const k3p = acc(q + 0.5 * h * k2q);
      const k4q = p + h * k3p;
      const k4p = acc(q + h * k3q);
      q += (h / 6) * (k1q + 2 * k2q + 2 * k3q + k4q);
      p += (h / 6) * (k1p + 2 * k2p + 2 * k3p + k4p);
    } else {
      // Symplectic Velocity Verlet (kick-drift-kick)
      const pHalf = p + 0.5 * h * acc(q);
      q += h * pHalf;
      p = pHalf + 0.5 * h * acc(q);
    }
    pts.push({ q, p, E: energy(q, p) });
  }
  return pts;
}

export function PhasePortraitSymplecticLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('symplectic');
  const [stepH, setStepH] = useState<number>(0.3);
  const [steps, setSteps] = useState<number>(90);
  const [nonlinear, setNonlinear] = useState<boolean>(false);
  const [presetIdx, setPresetIdx] = useState<number>(1);

  const eulerPts = useMemo(() => simulateOscillator('euler', stepH, steps, nonlinear), [stepH, steps, nonlinear]);
  const rk4Pts = useMemo(() => simulateOscillator('rk4', stepH, steps, nonlinear), [stepH, steps, nonlinear]);
  const verletPts = useMemo(() => simulateOscillator('verlet', stepH, steps, nonlinear), [stepH, steps, nonlinear]);

  const toPoly = (pts: { q: number; p: number }[], lim = 3.0) => {
    const W = 280;
    const pad = 18;
    const sx = (v: number) => pad + ((Math.max(-lim, Math.min(lim, v)) + lim) / (2 * lim)) * (W - 2 * pad);
    const sy = (v: number) => W - pad - ((Math.max(-lim, Math.min(lim, v)) + lim) / (2 * lim)) * (W - 2 * pad);
    return pts.map((pt) => `${sx(pt.q).toFixed(1)},${sy(pt.p).toFixed(1)}`).join(' ');
  };

  const e0 = verletPts[0].E;
  const maxDrift = (pts: { E: number }[]) =>
    Math.max(...pts.map((pt) => Math.abs(pt.E - e0)));

  const energyChart = useMemo(() => {
    const W = 280;
    const H = 135;
    const pad = 18;
    const allE = [...eulerPts, ...rk4Pts, ...verletPts].map((p) => p.E);
    const eMax = Math.max(e0 * 1.4, Math.min(18, Math.max(...allE)));
    const sx = (i: number) => pad + (i / Math.max(1, steps)) * (W - 2 * pad);
    const sy = (e: number) => H - pad - (Math.min(eMax, Math.max(0, e)) / Math.max(eMax, 0.1)) * (H - 2 * pad);
    const line = (pts: { E: number }[]) =>
      pts.map((pt, i) => `${sx(i).toFixed(1)},${sy(pt.E).toFixed(1)}`).join(' ');
    return { W, H, pad, eMax, sx, sy, eLine: line(eulerPts), rLine: line(rk4Pts), vLine: line(verletPts) };
  }, [eulerPts, rk4Pts, verletPts, steps, e0]);

  const preset = PHASE_PRESETS[presetIdx];
  const trace = preset.a11 + preset.a22;
  const det = preset.a11 * preset.a22 - preset.a12 * preset.a21;
  const disc = trace * trace - 4 * det;

  const phaseArrows = useMemo(() => {
    const arr: { x: number; y: number; dx: number; dy: number }[] = [];
    for (let ix = -3; ix <= 3; ix++) {
      for (let iy = -3; iy <= 3; iy++) {
        const x = ix * 0.6;
        const y = iy * 0.6;
        const vx = preset.a11 * x + preset.a12 * y;
        const vy = preset.a21 * x + preset.a22 * y;
        const n = Math.hypot(vx, vy);
        if (n < 1e-4) continue;
        const L = Math.min(0.32, n * 0.18);
        arr.push({ x, y, dx: (vx / n) * L, dy: (vy / n) * L });
      }
    }
    return arr;
  }, [preset]);

  const sampleTraj = useMemo(() => {
    const starts: [number, number][] = [
      [1.6, 0.2],
      [-1.5, 1.0],
      [0.3, -1.6],
    ];
    return starts.map(([x0, y0]) => {
      let x = x0;
      let y = y0;
      const pts: { q: number; p: number }[] = [{ q: x, p: y }];
      const dt = 0.08;
      for (let i = 0; i < 65; i++) {
        const nx = x + dt * (preset.a11 * x + preset.a12 * y);
        const ny = y + dt * (preset.a21 * x + preset.a22 * y);
        x = nx;
        y = ny;
        if (Math.hypot(x, y) > 2.6) break;
        pts.push({ q: x, p: y });
      }
      return toPoly(pts, 2.3);
    });
  }, [preset]);

  const transition = reducedMotion ? 'none' : 'all 0.15s ease-out';

  return (
    <CustomLab
      title="Phase Portrait & Symplectic Energy-Preserving Integrator Lab"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setStepH(0.3);
            setSteps(90);
            setNonlinear(false);
            setPresetIdx(1);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
        <button
          type="button"
          className={`step-btn ${mode === 'symplectic' ? 'active' : ''}`}
          onClick={() => setMode('symplectic')}
        >
          <Activity size={13} /> Euler vs. RK4 vs. Verlet
        </button>
        <button
          type="button"
          className={`step-btn ${mode === 'phase' ? 'active' : ''}`}
          onClick={() => setMode('phase')}
        >
          <Compass size={13} /> 2×2 Trace–Det Phase Portrait
        </button>
      </div>

      {mode === 'symplectic' ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1rem',
            alignItems: 'start',
          }}
        >
          <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', background: 'var(--bg-elevated)', padding: '0.5rem' }}>
            <svg viewBox="0 0 280 280" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Phase space orbits comparing Explicit Euler, RK4, and Symplectic Velocity Verlet">
              <line x1="18" y1="140" x2="262" y2="140" stroke="var(--border-strong)" strokeWidth="1" />
              <line x1="140" y1="18" x2="140" y2="262" stroke="var(--border-strong)" strokeWidth="1" />
              <text x="258" y="135" textAnchor="end" fontSize="10" fill="var(--text-faint)">q (position)</text>
              <text x="146" y="28" fontSize="10" fill="var(--text-faint)">p (momentum)</text>
              <polyline points={toPoly(eulerPts)} fill="none" stroke="var(--danger)" strokeWidth="1.6" opacity="0.85" style={{ transition }} />
              <polyline points={toPoly(rk4Pts)} fill="none" stroke="var(--accent)" strokeWidth="1.9" opacity="0.9" style={{ transition }} />
              <polyline points={toPoly(verletPts)} fill="none" stroke="var(--ok)" strokeWidth="2.1" style={{ transition }} />
              <circle cx={140 + (1.6 / 6) * 244} cy={140} r="4.5" fill="var(--text)" />
            </svg>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', minWidth: 0 }}>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`step-pill ${!nonlinear ? 'active' : ''}`}
                onClick={() => setNonlinear(false)}
              >
                Harmonic (q̈ = −q)
              </button>
              <button
                type="button"
                className={`step-pill ${nonlinear ? 'active' : ''}`}
                onClick={() => setNonlinear(true)}
              >
                Pendulum (q̈ = −sin q)
              </button>
            </div>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', fontSize: '0.8rem' }}>
              <span>Step size h = <strong>{stepH.toFixed(2)}</strong> s</span>
              <input type="range" min={0.05} max={0.55} step={0.05} value={stepH} onChange={(e) => setStepH(Number(e.target.value))} />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', fontSize: '0.8rem' }}>
              <span>Total steps N = <strong>{steps}</strong></span>
              <input type="range" min={25} max={220} step={5} value={steps} onChange={(e) => setSteps(Number(e.target.value))} />
            </label>

            <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', background: 'var(--bg-elevated)', padding: '0.35rem' }}>
              <div style={{ fontSize: '0.73rem', fontWeight: 600, marginBottom: '0.15rem', color: 'var(--text-secondary)' }}>
                Total Energy H(t) vs. exact H₀ = {e0.toFixed(2)}
              </div>
              <svg viewBox={`0 0 ${energyChart.W} ${energyChart.H}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Energy drift plot over integration steps">
                <line
                  x1={energyChart.pad}
                  y1={energyChart.sy(e0)}
                  x2={energyChart.W - energyChart.pad}
                  y2={energyChart.sy(e0)}
                  stroke="var(--text-faint)"
                  strokeDasharray="4 3"
                  strokeWidth="1"
                />
                <polyline points={energyChart.eLine} fill="none" stroke="var(--danger)" strokeWidth="1.6" />
                <polyline points={energyChart.rLine} fill="none" stroke="var(--accent)" strokeWidth="1.8" />
                <polyline points={energyChart.vLine} fill="none" stroke="var(--ok)" strokeWidth="2.0" />
              </svg>
            </div>

            <div style={{ fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }} className="mono">
              <div style={{ color: 'var(--danger)' }}>Euler max |ΔH| = {maxDrift(eulerPts).toFixed(4)} (spirals out!)</div>
              <div style={{ color: 'var(--accent)' }}>RK4 max |ΔH| = {maxDrift(rk4Pts).toFixed(5)} (secular drift)</div>
              <div style={{ color: 'var(--ok)' }}>Verlet max |ΔH| = {maxDrift(verletPts).toFixed(4)} (bounded!)</div>
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1rem',
            alignItems: 'start',
          }}
        >
          <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', background: 'var(--bg-elevated)', padding: '0.5rem' }}>
            <svg viewBox="0 0 280 280" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="2x2 linear ODE phase portrait vector field and trajectories">
              <defs>
                <marker id="pp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-faint)" />
                </marker>
              </defs>
              {phaseArrows.map((a, i) => {
                const sx = (v: number) => 18 + ((v + 2.3) / 4.6) * 244;
                const sy = (v: number) => 262 - ((v + 2.3) / 4.6) * 244;
                return (
                  <line
                    key={i}
                    x1={sx(a.x)}
                    y1={sy(a.y)}
                    x2={sx(a.x + a.dx)}
                    y2={sy(a.y + a.dy)}
                    stroke="var(--text-faint)"
                    strokeWidth="1.1"
                    markerEnd="url(#pp-arr)"
                  />
                );
              })}
              {sampleTraj.map((pts, i) => (
                <polyline key={i} points={pts} fill="none" stroke="var(--accent)" strokeWidth="2.1" />
              ))}
              <circle cx="140" cy="140" r="4.5" fill="var(--danger)" />
            </svg>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', minWidth: 0 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {PHASE_PRESETS.map((p, idx) => (
                <button
                  key={p.label}
                  type="button"
                  className={`step-pill ${presetIdx === idx ? 'active' : ''}`}
                  onClick={() => setPresetIdx(idx)}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="lab-banner" style={{ fontSize: '0.82rem' }}>
              <div className="mono" style={{ fontWeight: 700 }}>
                A = [[{preset.a11}, {preset.a12}], [{preset.a21}, {preset.a22}]]
              </div>
              <div className="mono" style={{ marginTop: '0.25rem' }}>
                τ = tr(A) = {trace.toFixed(2)} &nbsp;|&nbsp; Δ = det(A) = {det.toFixed(2)}
              </div>
              <div className="mono" style={{ marginTop: '0.15rem' }}>
                τ² − 4Δ = {disc.toFixed(2)}
              </div>
              <div style={{ marginTop: '0.28rem', color: 'var(--text-muted)' }}>
                {det < 0
                  ? 'Δ < 0 ⇒ real eigenvalues of opposite sign ⇒ Saddle (unstable).'
                  : disc < 0 && trace < 0
                  ? 'τ² < 4Δ, τ < 0 ⇒ complex eigenvalues with Re(λ) < 0 ⇒ Stable Spiral.'
                  : disc < 0 && trace === 0
                  ? 'τ = 0, Δ > 0 ⇒ purely imaginary eigenvalues ±iω ⇒ Center (Lyapunov stable).'
                  : 'τ² > 4Δ, τ < 0 ⇒ two negative real eigenvalues ⇒ Stable Node.'}
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
