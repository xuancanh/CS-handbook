import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, Play, Pause, Activity, Bone } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'skinning' | 'xpbd';
type Integrator = 'explicit' | 'symplectic' | 'xpbd';

interface Particle {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  invM: number;
}

const NUM_NODES = 6;
const SEG_LEN = 34;

function makeInitialChain(): Particle[] {
  return Array.from({ length: NUM_NODES }, (_, i) => ({
    x: 90 + i * SEG_LEN,
    y: 44,
    px: 90 + i * SEG_LEN,
    py: 44,
    vx: 0,
    vy: 0,
    invM: i === 0 ? 0 : 1,
  }));
}

function stepChain(
  nodes: Particle[],
  integrator: Integrator,
  dt: number,
  compliance: number,
  substeps: number
): Particle[] {
  const next = nodes.map((p) => ({ ...p }));
  const g = 260;
  const subDt = dt / substeps;

  for (let s = 0; s < substeps; s++) {
    if (integrator === 'explicit') {
      // Naive explicit Euler: uses OLD velocity for position and OLD position for spring force
      for (let i = 1; i < next.length; i++) {
        const p = next[i];
        let fx = 0;
        let fy = g;
        // Spring to prev
        const prev = next[i - 1];
        const dx = p.x - prev.x;
        const dy = p.y - prev.y;
        const d = Math.hypot(dx, dy) || 1e-4;
        const k = 280;
        fx += -k * (d - SEG_LEN) * (dx / d);
        fy += -k * (d - SEG_LEN) * (dy / d);
        if (i < next.length - 1) {
          const nxt = next[i + 1];
          const dx2 = p.x - nxt.x;
          const dy2 = p.y - nxt.y;
          const d2 = Math.hypot(dx2, dy2) || 1e-4;
          fx += -k * (d2 - SEG_LEN) * (dx2 / d2);
          fy += -k * (d2 - SEG_LEN) * (dy2 / d2);
        }
        p.x += p.vx * subDt;
        p.y += p.vy * subDt;
        p.vx += fx * subDt;
        p.vy += fy * subDt;
      }
    } else if (integrator === 'symplectic') {
      // Semi-implicit Euler: updates velocity FIRST, then position
      for (let i = 1; i < next.length; i++) {
        const p = next[i];
        let fx = 0;
        let fy = g;
        const prev = next[i - 1];
        const dx = p.x - prev.x;
        const dy = p.y - prev.y;
        const d = Math.hypot(dx, dy) || 1e-4;
        const k = 320;
        fx += -k * (d - SEG_LEN) * (dx / d);
        fy += -k * (d - SEG_LEN) * (dy / d);
        if (i < next.length - 1) {
          const nxt = next[i + 1];
          const dx2 = p.x - nxt.x;
          const dy2 = p.y - nxt.y;
          const d2 = Math.hypot(dx2, dy2) || 1e-4;
          fx += -k * (d2 - SEG_LEN) * (dx2 / d2);
          fy += -k * (d2 - SEG_LEN) * (dy2 / d2);
        }
        p.vx = (p.vx + fx * subDt) * 0.999;
        p.vy = (p.vy + fy * subDt) * 0.999;
      }
      for (let i = 1; i < next.length; i++) {
        next[i].x += next[i].vx * subDt;
        next[i].y += next[i].vy * subDt;
      }
    } else {
      // XPBD distance constraints
      for (let i = 1; i < next.length; i++) {
        const p = next[i];
        p.px = p.x;
        p.py = p.y;
        p.vy += g * subDt;
        p.x += p.vx * subDt;
        p.y += p.vy * subDt;
      }
      const alphaTilde = compliance / (subDt * subDt);
      for (let iter = 0; iter < 3; iter++) {
        for (let i = 0; i < next.length - 1; i++) {
          const a = next[i];
          const b = next[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 1e-4;
          const C = d - SEG_LEN;
          const wSum = a.invM + b.invM;
          if (wSum === 0) continue;
          const dLambda = -C / (wSum + alphaTilde);
          const nx = dx / d;
          const ny = dy / d;
          a.x -= a.invM * dLambda * nx;
          a.y -= a.invM * dLambda * ny;
          b.x += b.invM * dLambda * nx;
          b.y += b.invM * dLambda * ny;
        }
      }
      for (let i = 1; i < next.length; i++) {
        const p = next[i];
        p.vx = ((p.x - p.px) / subDt) * 0.998;
        p.vy = ((p.y - p.py) / subDt) * 0.998;
      }
    }
    // Clamp runaway values purely for SVG visibility
    for (let i = 1; i < next.length; i++) {
      if (!Number.isFinite(next[i].x) || Math.abs(next[i].x) > 1200) next[i].x = Math.sign(next[i].x || 1) * 1200;
      if (!Number.isFinite(next[i].y) || Math.abs(next[i].y) > 1200) next[i].y = Math.sign(next[i].y || 1) * 1200;
    }
  }
  return next;
}

export function LbsDqsXpbdPhysicsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('skinning');

  // Skinning state
  const [twistDeg, setTwistDeg] = useState(120);

  // XPBD state
  const [integrator, setIntegrator] = useState<Integrator>('xpbd');
  const [compliance, setCompliance] = useState(0.0001);
  const [substeps, setSubsteps] = useState(4);
  const [running, setRunning] = useState(false);
  const [chain, setChain] = useState<Particle[]>(makeInitialChain);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (mode !== 'xpbd' || !running || reducedMotion) return;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.025, (now - last) / 1000);
      last = now;
      setChain((prev) => stepChain(prev, integrator, dt > 0 ? dt : 0.016, compliance, substeps));
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [mode, running, integrator, compliance, substeps, reducedMotion]);

  // LBS vs DQS twist cross-section metrics at midpoint weight w = 0.5
  const twistMetrics = useMemo(() => {
    const theta = (twistDeg * Math.PI) / 180;
    // Average of I and R(theta): midpoint radius scale = cos(theta / 2)
    const lbsRadius = Math.abs(Math.cos(theta / 2));
    const lbsAreaPct = lbsRadius * lbsRadius * 100;
    return { theta, lbsRadius, lbsAreaPct };
  }, [twistDeg]);

  // Current chain stretch error
  const maxStretch = useMemo(() => {
    let m = 0;
    for (let i = 0; i < chain.length - 1; i++) {
      const d = Math.hypot(chain[i + 1].x - chain[i].x, chain[i + 1].y - chain[i].y);
      m = Math.max(m, Math.abs(d - SEG_LEN) / SEG_LEN);
    }
    return m * 100;
  }, [chain]);

  return (
    <CustomLab
      title="LBS vs. DQS Candy-Wrapper & XPBD Chain Lab"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${mode === 'skinning' ? 'primary' : ''}`}
            onClick={() => setMode('skinning')}
          >
            <Bone size={13} /> LBS vs. DQS
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'xpbd' ? 'primary' : ''}`}
            onClick={() => setMode('xpbd')}
          >
            <Activity size={13} /> XPBD Cloth Chain
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setTwistDeg(120);
              setChain(makeInitialChain());
              setRunning(false);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {mode === 'skinning' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className={`lab-banner ${twistMetrics.lbsAreaPct < 40 ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
            <span>
              Joint twist <strong>θ = {twistDeg}°</strong> | At midpoint (w = 0.5 / 0.5):{' '}
              <strong>LBS radius = {(twistMetrics.lbsRadius * 100).toFixed(0)}%</strong> (volume area ={' '}
              <strong>{twistMetrics.lbsAreaPct.toFixed(0)}%</strong>) vs.{' '}
              <strong>DQS radius = 100%</strong> (constant rigid volume!)
            </span>
          </div>

          <div className="panel-box">
            <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12.5, marginBottom: 10 }}>
              <span>Wrist Twist Angle: <strong>{twistDeg}°</strong></span>
              <input type="range" min={0} max={180} value={twistDeg} onChange={(e) => setTwistDeg(Number(e.target.value))} />
            </label>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--danger)', marginBottom: 4 }}>
                  Linear Blend Skinning (LBS) — Pinch!
                </div>
                <svg viewBox="0 0 280 120" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="LBS cylinder pinching at the midpoint as twist angle increases">
                  <rect x="0" y="0" width="280" height="120" rx="6" fill="var(--bg-code)" stroke="var(--border)" />
                  <path
                    d={`M 30 22 Q 140 ${60 - twistMetrics.lbsRadius * 38} 250 22 L 250 98 Q 140 ${60 + twistMetrics.lbsRadius * 38} 30 98 Z`}
                    fill="var(--danger-soft)"
                    stroke="var(--danger)"
                    strokeWidth="2"
                  />
                  <line x1="140" y1="22" x2="140" y2="98" stroke="var(--danger)" strokeWidth="1" strokeDasharray="3 3" />
                  <text x="140" y="112" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
                    r(mid) = cos({twistDeg}°/2) = {twistMetrics.lbsRadius.toFixed(2)}
                  </text>
                </svg>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ok)', marginBottom: 4 }}>
                  Dual Quaternion Skinning (DQS) — Volume Preserved!
                </div>
                <svg viewBox="0 0 280 120" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="DQS cylinder preserving full radius at the midpoint">
                  <rect x="0" y="0" width="280" height="120" rx="6" fill="var(--bg-code)" stroke="var(--border)" />
                  <rect x="30" y="22" width="220" height="76" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
                  <line x1="140" y1="22" x2="140" y2="98" stroke="var(--ok)" strokeWidth="1" strokeDasharray="3 3" />
                  <text x="140" y="112" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
                    r(mid) = 1.00 (unit dual quat = rigid!)
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className={`lab-banner ${maxStretch > 35 ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
            <span>
              Integrator: <strong>{integrator.toUpperCase()}</strong> | Max segment stretch error:{' '}
              <strong>{maxStretch.toFixed(1)}%</strong> |{' '}
              {reducedMotion
                ? 'Reduced motion active — use Step 1 Frame button to advance.'
                : running
                  ? 'Live physics stepping…'
                  : 'Paused — click Play or Step.'}
            </span>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            {(['explicit', 'symplectic', 'xpbd'] as Integrator[]).map((m) => (
              <button
                key={m}
                type="button"
                className={`step-btn ${integrator === m ? 'active' : ''}`}
                onClick={() => {
                  setIntegrator(m);
                  setChain(makeInitialChain());
                }}
              >
                {m === 'explicit' ? 'Explicit Euler (Explodes)' : m === 'symplectic' ? 'Symplectic Euler' : 'XPBD'}
              </button>
            ))}
            <button type="button" className="step-btn primary" onClick={() => setRunning((r) => !r)} disabled={reducedMotion}>
              {running ? <Pause size={13} /> : <Play size={13} />} {running ? 'Pause' : 'Play'}
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={() => setChain((prev) => stepChain(prev, integrator, 0.016, compliance, substeps))}
            >
              Step +16ms
            </button>
          </div>

          {integrator === 'xpbd' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, fontSize: 12 }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span>Compliance α (0 = steel rod, higher = rubber): <strong>{compliance.toFixed(4)}</strong></span>
                <input type="range" min={0} max={50} value={Math.round(compliance * 5000)} onChange={(e) => setCompliance(Number(e.target.value) / 5000)} />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span>Substeps per frame: <strong>{substeps}</strong></span>
                <input type="range" min={1} max={8} value={substeps} onChange={(e) => setSubsteps(Number(e.target.value))} />
              </label>
            </div>
          )}

          <svg viewBox="0 0 380 220" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="6-node hanging spring chain simulation">
            <rect x="0" y="0" width="380" height="220" rx="8" fill="var(--bg-code)" stroke="var(--border)" />
            {/* Links */}
            {chain.slice(0, -1).map((a, i) => {
              const b = chain[i + 1];
              return (
                <line
                  key={i}
                  x1={Math.max(8, Math.min(372, a.x))}
                  y1={Math.max(8, Math.min(212, a.y))}
                  x2={Math.max(8, Math.min(372, b.x))}
                  y2={Math.max(8, Math.min(212, b.y))}
                  stroke={integrator === 'explicit' ? 'var(--danger)' : integrator === 'symplectic' ? 'var(--warn)' : 'var(--ok)'}
                  strokeWidth="3"
                />
              );
            })}
            {/* Nodes */}
            {chain.map((p, i) => (
              <circle
                key={i}
                cx={Math.max(8, Math.min(372, p.x))}
                cy={Math.max(8, Math.min(212, p.y))}
                r={i === 0 ? 7 : 5.5}
                fill={i === 0 ? 'var(--text)' : 'var(--accent)'}
                stroke="var(--bg-elevated)"
                strokeWidth="1.5"
              />
            ))}
            <text x="14" y="206" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Node 0 pinned (invM = 0) · Click Play or Step +16ms to compare stability
            </text>
          </svg>
        </div>
      )}
    </CustomLab>
  );
}
