import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import { Play, RotateCcw, Crosshair, Activity } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

const L1 = 1.25;
const L2 = 1.05;
const L3 = 0.75;

function fk3Link(q: [number, number, number]) {
  const [q1, q2, q3] = q;
  const a1 = q1;
  const a2 = q1 + q2;
  const a3 = q1 + q2 + q3;
  const p0: [number, number] = [0, 0];
  const p1: [number, number] = [L1 * Math.cos(a1), L1 * Math.sin(a1)];
  const p2: [number, number] = [p1[0] + L2 * Math.cos(a2), p1[1] + L2 * Math.sin(a2)];
  const p3: [number, number] = [p2[0] + L3 * Math.cos(a3), p2[1] + L3 * Math.sin(a3)];
  return { p0, p1, p2, p3, a1, a2, a3 };
}

function jacobianPos(q: [number, number, number]): [[number, number, number], [number, number, number]] {
  const { p1, p2, p3 } = fk3Link(q);
  // Planar revolute z-axis: J_col_i = z x (p_ee - p_{i-1}) = [-(py - pi_y), (px - pi_x)]
  return [
    [-(p3[1] - 0), -(p3[1] - p1[1]), -(p3[1] - p2[1])],
    [p3[0] - 0, p3[0] - p1[0], p3[0] - p2[0]],
  ];
}

function manipulabilityAndEllipse(J: [[number, number, number], [number, number, number]]) {
  // M = J * J^T (2x2 symmetric)
  const a = J[0][0] * J[0][0] + J[0][1] * J[0][1] + J[0][2] * J[0][2];
  const b = J[0][0] * J[1][0] + J[0][1] * J[1][1] + J[0][2] * J[1][2];
  const d = J[1][0] * J[1][0] + J[1][1] * J[1][1] + J[1][2] * J[1][2];
  const tr = a + d;
  const det = Math.max(0, a * d - b * b);
  const disc = Math.sqrt(Math.max(0, (a - d) * (a - d) + 4 * b * b));
  const lam1 = Math.max(0, (tr + disc) / 2);
  const lam2 = Math.max(0, (tr - disc) / 2);
  const s1 = Math.sqrt(lam1);
  const s2 = Math.sqrt(lam2);
  const angle = Math.abs(b) < 1e-8 ? (a >= d ? 0 : Math.PI / 2) : Math.atan2(lam1 - a, b);
  const yoshikawa = Math.sqrt(det);
  const cond = s2 > 1e-4 ? s1 / s2 : 999;
  return { s1, s2, angle, yoshikawa, cond, a, b, d };
}

function dlsStep(
  q: [number, number, number],
  target: [number, number],
  lambda: number,
  nullGain: number
): { nextQ: [number, number, number]; err: number; dqNorm: number } {
  const { p3 } = fk3Link(q);
  const ex = target[0] - p3[0];
  const ey = target[1] - p3[1];
  const err = Math.hypot(ex, ey);
  const J = jacobianPos(q);

  // A = J J^T + lambda^2 I (2x2)
  const a11 = J[0][0] * J[0][0] + J[0][1] * J[0][1] + J[0][2] * J[0][2] + lambda * lambda;
  const a12 = J[0][0] * J[1][0] + J[0][1] * J[1][1] + J[0][2] * J[1][2];
  const a22 = J[1][0] * J[1][0] + J[1][1] * J[1][1] + J[1][2] * J[1][2] + lambda * lambda;
  const det = a11 * a22 - a12 * a12;
  const invDet = det > 1e-10 ? 1 / det : 0;

  // y = A^{-1} e
  const y0 = invDet * (a22 * ex - a12 * ey);
  const y1 = invDet * (-a12 * ex + a11 * ey);

  // J^# e
  const dqPrimary: [number, number, number] = [
    J[0][0] * y0 + J[1][0] * y1,
    J[0][1] * y0 + J[1][1] * y1,
    J[0][2] * y0 + J[1][2] * y1,
  ];

  // Null-space secondary objective: pull joints toward comfortable posture q_rest = [0.4, 0.7, -0.5]
  const qRest: [number, number, number] = [0.4, 0.7, -0.5];
  const dq0: [number, number, number] = [
    nullGain * (qRest[0] - q[0]),
    nullGain * (qRest[1] - q[1]),
    nullGain * (qRest[2] - q[2]),
  ];
  // Compute J * dq0
  const jdq0x = J[0][0] * dq0[0] + J[0][1] * dq0[1] + J[0][2] * dq0[2];
  const jdq0y = J[1][0] * dq0[0] + J[1][1] * dq0[1] + J[1][2] * dq0[2];
  const z0 = invDet * (a22 * jdq0x - a12 * jdq0y);
  const z1 = invDet * (-a12 * jdq0x + a11 * jdq0y);
  const dqNull: [number, number, number] = [
    dq0[0] - (J[0][0] * z0 + J[1][0] * z1),
    dq0[1] - (J[0][1] * z0 + J[1][1] * z1),
    dq0[2] - (J[0][2] * z0 + J[1][2] * z1),
  ];

  const rawDq: [number, number, number] = [
    dqPrimary[0] + dqNull[0],
    dqPrimary[1] + dqNull[1],
    dqPrimary[2] + dqNull[2],
  ];
  const dqNorm = Math.hypot(rawDq[0], rawDq[1], rawDq[2]);
  const maxStep = 0.25;
  const scale = dqNorm > maxStep ? maxStep / dqNorm : 1;

  return {
    nextQ: [q[0] + rawDq[0] * scale, q[1] + rawDq[1] * scale, q[2] + rawDq[2] * scale],
    err,
    dqNorm,
  };
}

export function PoeJacobianIkLab() {
  const { reducedMotion } = useSlidePlayback();
  const [q, setQ] = useState<[number, number, number]>([0.45, 0.85, -0.55]);
  const [target, setTarget] = useState<[number, number]>([1.8, 1.3]);
  const [lambda, setLambda] = useState(0.18);
  const [nullGain, setNullGain] = useState(0.35);
  const [running, setRunning] = useState(false);
  const [iters, setIters] = useState(0);
  const [lastDqNorm, setLastDqNorm] = useState(0);

  const fk = useMemo(() => fk3Link(q), [q]);
  const J = useMemo(() => jacobianPos(q), [q]);
  const manip = useMemo(() => manipulabilityAndEllipse(J), [J]);
  const err = Math.hypot(target[0] - fk.p3[0], target[1] - fk.p3[1]);

  useEffect(() => {
    if (!running) return;
    if (reducedMotion) {
      let cur = q;
      let dqN = 0;
      let count = 0;
      for (let i = 0; i < 40; i++) {
        const res = dlsStep(cur, target, lambda, nullGain);
        cur = res.nextQ;
        dqN = res.dqNorm;
        count++;
        if (res.err < 0.015) break;
      }
      setQ(cur);
      setLastDqNorm(dqN);
      setIters((n) => n + count);
      setRunning(false);
      return;
    }

    const id = window.setInterval(() => {
      setQ((prev) => {
        const res = dlsStep(prev, target, lambda, nullGain);
        setLastDqNorm(res.dqNorm);
        setIters((n) => n + 1);
        if (res.err < 0.015) {
          setRunning(false);
        }
        return res.nextQ;
      });
    }, 55);
    return () => window.clearInterval(id);
  }, [running, reducedMotion, target, lambda, nullGain]);

  const setPreset = (name: string) => {
    setRunning(false);
    setIters(0);
    if (name === 'singular') {
      setQ([0.35, 0.01, -0.01]);
      setTarget([3.2, 1.1]);
      setLambda(0.02);
    } else if (name === 'damped') {
      setQ([0.35, 0.01, -0.01]);
      setTarget([3.2, 1.1]);
      setLambda(0.35);
    } else if (name === 'reachable') {
      setQ([0.5, 0.9, -0.6]);
      setTarget([1.6, 1.5]);
      setLambda(0.15);
    } else if (name === 'elbowdown') {
      setQ([1.3, -1.2, 0.4]);
      setTarget([1.6, 1.2]);
      setLambda(0.15);
    }
  };

  const W = 520;
  const H = 310;
  const ox = 200;
  const oy = 215;
  const S = 74;
  const toSvg = (x: number, y: number): [number, number] => [ox + x * S, oy - y * S];

  const [p0x, p0y] = toSvg(fk.p0[0], fk.p0[1]);
  const [p1x, p1y] = toSvg(fk.p1[0], fk.p1[1]);
  const [p2x, p2y] = toSvg(fk.p2[0], fk.p2[1]);
  const [p3x, p3y] = toSvg(fk.p3[0], fk.p3[1]);
  const [tx, ty] = toSvg(target[0], target[1]);
  const reachPx = (L1 + L2 + L3) * S;

  const isNearSingular = manip.yoshikawa < 0.45;
  const ellRx = Math.max(2, manip.s1 * S * 0.24);
  const ellRy = Math.max(2, manip.s2 * S * 0.24);
  const ellDeg = (-manip.angle * 180) / Math.PI;

  const handleSvgClick = (e: MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * W;
    const sy = ((e.clientY - rect.top) / rect.height) * H;
    const wx = (sx - ox) / S;
    const wy = (oy - sy) / S;
    setTarget([Number(wx.toFixed(2)), Number(wy.toFixed(2))]);
  };

  return (
    <CustomLab
      title="3-DOF Planar PoE Arm: DLS Inverse Kinematics & Manipulability Ellipsoid"
      badge="Interactive IK Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className="step-btn primary" onClick={() => setRunning((v) => !v)}>
            <Play size={13} /> {running ? 'Pause IK' : 'Solve IK'}
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              const res = dlsStep(q, target, lambda, nullGain);
              setQ(res.nextQ);
              setLastDqNorm(res.dqNorm);
              setIters((n) => n + 1);
            }}
          >
            1 Step
          </button>
          <button type="button" className="step-btn" onClick={() => setPreset('reachable')}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button type="button" className="step-pill" onClick={() => setPreset('reachable')}>
            Well-Conditioned
          </button>
          <button type="button" className="step-pill" onClick={() => setPreset('singular')}>
            Singularity (λ = 0.02 Blowup)
          </button>
          <button type="button" className="step-pill" onClick={() => setPreset('damped')}>
            Singularity (λ = 0.35 Damped)
          </button>
          <button type="button" className="step-pill" onClick={() => setPreset('elbowdown')}>
            Null-Space Reconfiguration
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.3fr) minmax(0, 1fr)', gap: '0.85rem' }}>
          <div className="panel-box" style={{ padding: '0.55rem', minWidth: 0 }}>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Crosshair size={13} /> Click Canvas to Move Target p_d (dashed circle = max reach)
            </div>
            <svg
              viewBox={`0 0 ${W} ${H}`}
              onClick={handleSvgClick}
              style={{ width: '100%', height: 'auto', display: 'block', cursor: 'crosshair' }}
            >
              <rect x={0} y={0} width={W} height={H} rx={8} fill="var(--bg-subtle)" stroke="var(--border)" />
              <circle cx={p0x} cy={p0y} r={reachPx} fill="none" stroke="var(--border-strong)" strokeDasharray="5 5" />

              {/* Manipulability ellipsoid at end effector */}
              <ellipse
                cx={p3x}
                cy={p3y}
                rx={ellRx}
                ry={ellRy}
                transform={`rotate(${ellDeg} ${p3x} ${p3y})`}
                fill={isNearSingular ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                stroke={isNearSingular ? 'var(--danger)' : 'var(--ok)'}
                strokeWidth={1.8}
                opacity={0.78}
              />

              {/* Error vector */}
              <line x1={p3x} y1={p3y} x2={tx} y2={ty} stroke="var(--warn)" strokeWidth={1.5} strokeDasharray="4 3" />

              {/* Arm links */}
              <line x1={p0x} y1={p0y} x2={p1x} y2={p1y} stroke="var(--accent)" strokeWidth={7} strokeLinecap="round" />
              <line x1={p1x} y1={p1y} x2={p2x} y2={p2y} stroke="var(--purple)" strokeWidth={6} strokeLinecap="round" />
              <line x1={p2x} y1={p2y} x2={p3x} y2={p3y} stroke="var(--teal)" strokeWidth={5} strokeLinecap="round" />

              {/* Joints */}
              <circle cx={p0x} cy={p0y} r={7} fill="var(--bg)" stroke="var(--text)" strokeWidth={2.4} />
              <circle cx={p1x} cy={p1y} r={5.5} fill="var(--bg)" stroke="var(--accent)" strokeWidth={2.2} />
              <circle cx={p2x} cy={p2y} r={5} fill="var(--bg)" stroke="var(--purple)" strokeWidth={2.2} />
              <circle cx={p3x} cy={p3y} r={5} fill="var(--ok)" stroke="var(--bg)" strokeWidth={1.5} />

              {/* Target */}
              <g>
                <circle cx={tx} cy={ty} r={8} fill="none" stroke="var(--danger)" strokeWidth={2} />
                <line x1={tx - 11} y1={ty} x2={tx + 11} y2={ty} stroke="var(--danger)" strokeWidth={1.2} />
                <line x1={tx} y1={ty - 11} x2={tx} y2={ty + 11} stroke="var(--danger)" strokeWidth={1.2} />
                <text x={tx + 11} y={ty - 7} fontSize={10.5} fontWeight={700} fill="var(--danger)" fontFamily="var(--font-mono)">
                  p_d({target[0].toFixed(2)}, {target[1].toFixed(2)})
                </text>
              </g>

              <text x={12} y={20} fontSize={10.5} fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Iters: {iters}  |  ||e|| = {err.toFixed(3)} m  |  w(q) = √det(JJᵀ) = {manip.yoshikawa.toFixed(3)}
              </text>
            </svg>
          </div>

          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', minWidth: 0 }}>
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Activity size={13} /> Solver Parameters &amp; Conditioning
            </div>

            <label style={{ fontSize: '0.76rem', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Damping Factor λ (DLS / Levenberg–Marquardt)</span>
                <strong className="mono">{lambda.toFixed(2)}</strong>
              </span>
              <input type="range" min={0.01} max={0.8} step={0.01} value={lambda} onChange={(e) => setLambda(Number(e.target.value))} />
            </label>

            <label style={{ fontSize: '0.76rem', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Null-Space Gain k₀ (I − J⁺J)q̇₀</span>
                <strong className="mono">{nullGain.toFixed(2)}</strong>
              </span>
              <input type="range" min={0} max={1.0} step={0.05} value={nullGain} onChange={(e) => setNullGain(Number(e.target.value))} />
            </label>

            <label style={{ fontSize: '0.76rem', display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Manual Joint Angles (q₁, q₂, q₃) deg</span>
                <strong className="mono">
                  ({Math.round((q[0] * 180) / Math.PI)}°, {Math.round((q[1] * 180) / Math.PI)}°, {Math.round((q[2] * 180) / Math.PI)}°)
                </strong>
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.35rem' }}>
                <input type="range" min={-3.14} max={3.14} step={0.02} value={q[0]} onChange={(e) => setQ([Number(e.target.value), q[1], q[2]])} />
                <input type="range" min={-2.8} max={2.8} step={0.02} value={q[1]} onChange={(e) => setQ([q[0], Number(e.target.value), q[2]])} />
                <input type="range" min={-2.8} max={2.8} step={0.02} value={q[2]} onChange={(e) => setQ([q[0], q[1], Number(e.target.value)])} />
              </div>
            </label>

            <div className="kv-list" style={{ fontSize: '0.76rem', borderTop: '1px solid var(--border)', paddingTop: '0.45rem' }}>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>End-effector p(q)</span>
                <span className="mono">({fk.p3[0].toFixed(2)}, {fk.p3[1].toFixed(2)}) m</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Singular values σ₁, σ₂</span>
                <span className="mono">{manip.s1.toFixed(2)}, {manip.s2.toFixed(2)}</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Condition κ(J) = σ₁/σ₂</span>
                <strong className="mono" style={{ color: manip.cond > 8 ? 'var(--danger)' : 'var(--ok)' }}>
                  {manip.cond >= 999 ? '∞' : manip.cond.toFixed(2)}
                </strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Yoshikawa w(q) = σ₁·σ₂</span>
                <span className="mono">{manip.yoshikawa.toFixed(3)}</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Last raw ||Δq|| step</span>
                <strong className="mono" style={{ color: lastDqNorm > 1.5 ? 'var(--danger)' : 'var(--text)' }}>
                  {lastDqNorm.toFixed(2)} rad
                </strong>
              </div>
            </div>
          </div>
        </div>

        <div className={`lab-banner ${isNearSingular ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
          <strong>{isNearSingular ? 'Near Singularity Detected!' : 'Well-Conditioned Posture.'}</strong>{' '}
          When links align, the green manipulability ellipsoid collapses into a flat needle (σ₂ → 0, κ → ∞).
          Pure pseudoinverse (λ ≈ 0) demands huge joint velocities ||Δq|| along the collapsed axis; Damped Least Squares
          adds <code>λ²I</code> to trade tiny tracking error for bounded, hardware-safe joint commands.
        </div>
      </div>
    </CustomLab>
  );
}
