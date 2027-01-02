import { useMemo, useState } from 'react';
import { RotateCcw, Sliders, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type ControllerMode = 'pid_raw' | 'pid_aw' | 'lqr' | 'mpc';

function simulateSystem(
  mode: ControllerMode,
  uLimit: number,
  horizon: number,
  disturbance: number,
  kp: number
) {
  // Discrete 1D double-integrator + light damping: x_{k+1} = x + dt*v, v_{k+1} = v + dt*(u - 0.15*v + d)
  const dt = 0.04;
  const steps = 120; // 4.8 s
  const target = 1.0;

  let x = 0;
  let v = 0;
  let integral = 0;
  let prevErr = target;

  const xs: number[] = [];
  const us: number[] = [];
  const rawUs: number[] = [];
  let satTicks = 0;

  for (let k = 0; k < steps; k++) {
    const d = k >= 48 && k <= 54 ? disturbance : 0;
    const err = target - x;
    const dErr = (err - prevErr) / dt;
    prevErr = err;

    let uRaw = 0;
    let u = 0;

    if (mode === 'pid_raw' || mode === 'pid_aw') {
      const ki = kp * 0.55;
      const kd = Math.sqrt(kp) * 0.92;
      if (mode === 'pid_raw') {
        integral += err * dt;
        uRaw = kp * err + ki * integral + kd * dErr;
        u = Math.max(-uLimit, Math.min(uLimit, uRaw));
      } else {
        const uUnsat = kp * err + ki * integral + kd * dErr;
        u = Math.max(-uLimit, Math.min(uLimit, uUnsat));
        const awErr = u - uUnsat;
        integral += (err + 0.85 * awErr) * dt;
        uRaw = uUnsat;
      }
    } else if (mode === 'lqr') {
      // LQR gain scaled smoothly from kp knob (representing Q/R aggressiveness)
      const k1 = kp * 1.15;
      const k2 = Math.sqrt(k1 * 2.1);
      uRaw = k1 * (target - x) - k2 * v;
      u = Math.max(-uLimit, Math.min(uLimit, uRaw));
    } else {
      // Receding-horizon constrained MPC (preview shooting over horizon N)
      const qPos = kp * 1.4;
      const rEff = 0.25;
      // Compute optimal constrained first action via projected coordinate descent over horizon
      let uCand = Math.max(-uLimit, Math.min(uLimit, kp * err - Math.sqrt(kp) * 1.45 * v));
      const costOf = (u0: number) => {
        let sx = x;
        let sv = v;
        let J = 0;
        for (let h = 0; h < horizon; h++) {
          const uh = h === 0 ? u0 : Math.max(-uLimit, Math.min(uLimit, qPos * (target - sx) - Math.sqrt(qPos) * 1.55 * sv));
          sx += dt * sv;
          sv += dt * (uh - 0.15 * sv);
          J += qPos * (target - sx) ** 2 + 0.3 * sv * sv + rEff * uh * uh;
        }
        return J;
      };
      let bestU = uCand;
      let bestJ = costOf(uCand);
      for (const delta of [2.0, 0.8, 0.25]) {
        for (const sgn of [-1, 1]) {
          const trial = Math.max(-uLimit, Math.min(uLimit, bestU + sgn * delta));
          const j = costOf(trial);
          if (j < bestJ) {
            bestJ = j;
            bestU = trial;
          }
        }
      }
      uRaw = bestU;
      u = bestU;
    }

    if (Math.abs(uRaw) > uLimit + 1e-3) satTicks += 1;
    xs.push(x);
    us.push(u);
    rawUs.push(uRaw);

    x += dt * v;
    v += dt * (u - 0.15 * v + d);
  }

  const maxPos = Math.max(...xs);
  const overshootPct = Math.max(0, (maxPos - target) * 100);
  const ise = xs.reduce((acc, xi) => acc + (target - xi) ** 2 * dt, 0);

  let settleIdx = xs.length - 1;
  for (let i = xs.length - 1; i >= 0; i--) {
    if (Math.abs(xs[i] - target) > 0.03) {
      settleIdx = Math.min(xs.length - 1, i + 1);
      break;
    }
  }

  return { xs, us, rawUs, satTicks, overshootPct, settleTime: settleIdx * dt, ise, dt };
}

export function PidLqrMpcHorizonLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<ControllerMode>('pid_raw');
  const [uLimit, setULimit] = useState(5.5);
  const [horizon, setHorizon] = useState(14);
  const [disturbance, setDisturbance] = useState(-3.5);
  const [kp, setKp] = useState(9.0);

  const sim = useMemo(
    () => simulateSystem(mode, uLimit, horizon, disturbance, kp),
    [mode, uLimit, horizon, disturbance, kp]
  );

  const lqrRef = useMemo(
    () => simulateSystem('lqr', uLimit, horizon, disturbance, kp),
    [uLimit, horizon, disturbance, kp]
  );

  const xToPx = (i: number) => 38 + (i / (sim.xs.length - 1)) * 305;
  const posToPy = (val: number) => 138 - (val / 1.65) * 112;
  const effToPy = (val: number) => 86 - (val / Math.max(uLimit * 1.45, 7)) * 62;

  const posPoints = sim.xs.map((v, i) => `${xToPx(i).toFixed(1)},${posToPy(v).toFixed(1)}`).join(' ');
  const refPoints = lqrRef.xs.map((v, i) => `${xToPx(i).toFixed(1)},${posToPy(v).toFixed(1)}`).join(' ');
  const effPoints = sim.us.map((v, i) => `${xToPx(i).toFixed(1)},${effToPy(v).toFixed(1)}`).join(' ');

  const statusTone = sim.overshootPct > 28 ? 'lab-banner--danger' : sim.overshootPct > 12 ? 'lab-banner--warn' : 'lab-banner--ok';

  return (
    <CustomLab
      title="PID Anti-Windup vs. LQR vs. Constrained MPC Step-Response Lab"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setMode('pid_raw');
            setULimit(5.5);
            setHorizon(14);
            setDisturbance(-3.5);
            setKp(9.0);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="step-pills">
        {(
          [
            ['pid_raw', 'PID (No Anti-Windup)'],
            ['pid_aw', 'PID (Back-Calc AW)'],
            ['lqr', 'LQR (Clipped)'],
            ['mpc', 'MPC (Constrained QP)'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`step-pill ${mode === id ? 'active' : ''}`}
            onClick={() => setMode(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ padding: '0.65rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sliders size={13} /> Position Response x(t) vs Target 1.0 m
          </div>
          <svg
            viewBox="0 0 356 168"
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8 }}
            role="img"
            aria-label="Step response of position under PID, LQR, or MPC control"
          >
            {/* Disturbance window */}
            <rect x={xToPx(48)} y={18} width={xToPx(54) - xToPx(48)} height={122} fill="var(--warn-soft)" />
            <text x={(xToPx(48) + xToPx(54)) / 2} y={29} textAnchor="middle" fontSize="9" fill="var(--warn)">
              disturb
            </text>
            {/* Axes */}
            <line x1={38} y1={18} x2={38} y2={140} stroke="var(--border-strong)" />
            <line x1={38} y1={140} x2={343} y2={140} stroke="var(--border-strong)" />
            {/* Target line */}
            <line x1={38} y1={posToPy(1.0)} x2={343} y2={posToPy(1.0)} stroke="var(--text-faint)" strokeDasharray="4 3" />
            <text x={33} y={posToPy(1.0) + 4} textAnchor="end" fontSize="9.5" fill="var(--text-faint)">
              1.0
            </text>
            {/* Reference LQR overlay when viewing another mode */}
            {mode !== 'lqr' && (
              <polyline points={refPoints} fill="none" stroke="var(--text-faint)" strokeWidth="1.4" strokeDasharray="3 3" />
            )}
            {/* Active response */}
            <polyline
              points={posPoints}
              fill="none"
              stroke={sim.overshootPct > 28 ? 'var(--danger)' : 'var(--accent)'}
              strokeWidth="2.8"
              style={{ transition: reducedMotion ? 'none' : 'all 120ms ease-out' }}
            />
            <text x={190} y={158} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
              Time (0 → 4.8 s) · dashed = LQR reference
            </text>
          </svg>
        </div>

        <div className="panel-box" style={{ padding: '0.65rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Zap size={13} /> Saturated Actuator Command u(t)
          </div>
          <svg
            viewBox="0 0 356 168"
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8 }}
            role="img"
            aria-label="Control torque command showing saturation rails"
          >
            {/* Zero axis */}
            <line x1={38} y1={effToPy(0)} x2={343} y2={effToPy(0)} stroke="var(--border-strong)" />
            {/* Saturation rails */}
            <line x1={38} y1={effToPy(uLimit)} x2={343} y2={effToPy(uLimit)} stroke="var(--danger)" strokeDasharray="4 3" />
            <line x1={38} y1={effToPy(-uLimit)} x2={343} y2={effToPy(-uLimit)} stroke="var(--danger)" strokeDasharray="4 3" />
            <text x={33} y={effToPy(uLimit) + 4} textAnchor="end" fontSize="9" fill="var(--danger)">
              +{uLimit.toFixed(1)}
            </text>
            <text x={33} y={effToPy(-uLimit) + 4} textAnchor="end" fontSize="9" fill="var(--danger)">
              -{uLimit.toFixed(1)}
            </text>

            <polyline points={effPoints} fill="none" stroke="var(--teal)" strokeWidth="2.5" />
            <text x={190} y={158} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
              Red rails = ±u_max actuator limit ({sim.satTicks} saturated ticks)
            </text>
          </svg>
        </div>
      </div>

      <div className="panel-box">
        <div className="lab-grid-4">
          <label style={{ fontSize: '0.79rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>Torque rail ±u_max: <strong>{uLimit.toFixed(1)}</strong></span>
            <input type="range" min={2.5} max={14.0} step={0.5} value={uLimit} onChange={(e) => setULimit(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.79rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>Aggressiveness K_p / Q: <strong>{kp.toFixed(1)}</strong></span>
            <input type="range" min={3.0} max={18.0} step={0.5} value={kp} onChange={(e) => setKp(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.79rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>MPC horizon N: <strong>{horizon} steps</strong></span>
            <input type="range" min={3} max={28} step={1} value={horizon} onChange={(e) => setHorizon(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.79rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>Impulse kick at 1.9 s: <strong>{disturbance.toFixed(1)}</strong></span>
            <input type="range" min={-10} max={0} step={0.5} value={disturbance} onChange={(e) => setDisturbance(Number(e.target.value))} />
          </label>
        </div>
      </div>

      <div className={`lab-banner ${statusTone}`}>
        <div style={{ fontSize: '0.8rem' }}>
          <strong>
            {mode === 'pid_raw' && sim.satTicks > 4
              ? 'Integrator Windup Detected — Massive Overshoot'
              : mode === 'mpc'
                ? 'Constraint-Aware Receding Horizon Active'
                : 'Tracking Metrics'}
          </strong>
          <span style={{ color: 'var(--text-muted)', marginLeft: 8 }}>
            Lower ±u_max to watch PID without anti-windup blow up while AW &amp; MPC stay bounded.
          </span>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}>
          <span>OS={sim.overshootPct.toFixed(1)}%</span>
          <span>Ts={sim.settleTime.toFixed(2)}s</span>
          <span>ISE={sim.ise.toFixed(2)}</span>
        </div>
      </div>
    </CustomLab>
  );
}
