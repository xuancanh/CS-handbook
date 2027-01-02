import { useMemo, useState } from 'react';
import { ShieldCheck, AlertOctagon, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

export function CbfQpSafetyFilterLab() {
  const { reducedMotion } = useSlidePlayback();
  const [filterOn, setFilterOn] = useState(true);
  const [alpha, setAlpha] = useState(1.6); // class-K gain
  const [safeRadius, setSafeRadius] = useState(72); // px (representing 0.72 m)
  const uNomX = 2.2; // nominal policy vx toward goal
  const [uNomY, setUNomY] = useState(0.45); // nominal policy vy
  const [uMax, setUMax] = useState(3.0);

  const sim = useMemo(() => {
    const obs = { x: 225, y: 120 };
    const start = { x: 52, y: 108 };
    const dt = 0.08;
    const steps = 115;

    let x = start.x;
    let y = start.y;
    const path: { x: number; y: number; h: number; modified: number }[] = [];
    let minH = Infinity;
    let maxMod = 0;
    let violated = false;
    let saturatedInfeasible = false;

    const rScaled = safeRadius; // px
    const speedScale = 18; // px per (m/s * s)

    for (let k = 0; k < steps; k++) {
      const dx = x - obs.x;
      const dy = y - obs.y;
      const h = (dx * dx + dy * dy - rScaled * rScaled) / (rScaled * rScaled); // normalized barrier
      minH = Math.min(minH, h);
      if (h < -0.02) violated = true;

      let ux = uNomX;
      let uy = uNomY;

      if (filterOn) {
        // hdot = 2*(dx*ux + dy*uy) * speedScale / r^2
        const aX = (2 * dx * speedScale) / (rScaled * rScaled);
        const aY = (2 * dy * speedScale) / (rScaled * rScaled);
        // Constraint: a^T u + alpha * h >= 0
        const lhs = aX * ux + aY * uy + alpha * h;
        if (lhs < 0) {
          const norm2 = aX * aX + aY * aY + 1e-6;
          const lam = -lhs / norm2;
          ux += lam * aX;
          uy += lam * aY;
        }
      }

      const speed = Math.hypot(ux, uy);
      if (speed > uMax) {
        ux = (ux / speed) * uMax;
        uy = (uy / speed) * uMax;
        if (filterOn && h < 0.08) {
          const aX = (2 * dx * speedScale) / (rScaled * rScaled);
          const aY = (2 * dy * speedScale) / (rScaled * rScaled);
          if (aX * ux + aY * uy + alpha * h < -0.05) saturatedInfeasible = true;
        }
      }

      const mod = Math.hypot(ux - uNomX, uy - uNomY);
      maxMod = Math.max(maxMod, mod);
      path.push({ x, y, h, modified: mod });

      x += ux * speedScale * dt;
      y += uy * speedScale * dt;
      if (x > 395 || y < 12 || y > 228) break;
    }

    return { obs, start, path, minH, maxMod, violated, saturatedInfeasible };
  }, [filterOn, alpha, safeRadius, uNomX, uNomY, uMax]);

  const poly = sim.path.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const hPoly = sim.path
    .map((p, i) => {
      const px = 34 + (i / Math.max(1, sim.path.length - 1)) * 286;
      const py = 128 - Math.max(-0.6, Math.min(2.8, p.h)) * 34;
      return `${px.toFixed(1)},${py.toFixed(1)}`;
    })
    .join(' ');

  return (
    <CustomLab
      title="Control Barrier Function (CBF-QP) Real-Time Safety Filter"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setFilterOn(true);
            setAlpha(1.6);
            setSafeRadius(72);
            setUNomY(0.45);
            setUMax(3.0);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="lab-grid-2">
        <div className="panel-box" style={{ padding: '0.65rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <ShieldCheck size={13} /> 2D Human-Exclusion Zone &amp; Filtered Trajectory
          </div>
          <svg
            viewBox="0 0 410 240"
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8 }}
            role="img"
            aria-label="2D robot trajectory deflected around circular safety zone by CBF-QP filter"
          >
            {/* Unsafe interior h(x) < 0 */}
            <circle
              cx={sim.obs.x}
              cy={sim.obs.y}
              r={safeRadius}
              fill={sim.violated ? 'var(--danger-soft)' : 'var(--warn-soft)'}
              stroke={sim.violated ? 'var(--danger)' : 'var(--warn)'}
              strokeWidth="2"
              strokeDasharray="5 3"
            />
            <text x={sim.obs.x} y={sim.obs.y - 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={sim.violated ? 'var(--danger)' : 'var(--warn)'}>
              ISO Zone
            </text>
            <text x={sim.obs.x} y={sim.obs.y + 11} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              h(x) &lt; 0
            </text>

            {/* Unfiltered nominal ray */}
            <line
              x1={sim.start.x}
              y1={sim.start.y}
              x2={sim.start.x + uNomX * 145}
              y2={sim.start.y + uNomY * 145}
              stroke="var(--text-faint)"
              strokeDasharray="3 4"
              strokeWidth="1.5"
            />

            {/* Actual path */}
            <polyline
              points={poly}
              fill="none"
              stroke={sim.violated ? 'var(--danger)' : 'var(--ok)'}
              strokeWidth="3.2"
              strokeLinecap="round"
              style={{ transition: reducedMotion ? 'none' : 'all 120ms ease' }}
            />

            <circle cx={sim.start.x} cy={sim.start.y} r={6} fill="var(--accent)" />
            <text x={sim.start.x} y={sim.start.y - 11} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
              Robot
            </text>
          </svg>
        </div>

        <div className="panel-box" style={{ padding: '0.65rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <AlertOctagon size={13} /> Barrier Margin h(x(t)) Along Path
          </div>
          <svg
            viewBox="0 0 340 200"
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8 }}
            role="img"
            aria-label="Barrier function value h of x versus time with zero safety boundary"
          >
            {/* Shaded unsafe region */}
            <rect x={34} y={128} width={286} height={42} fill="var(--danger-soft)" />
            {/* Zero safety boundary */}
            <line x1={34} y1={128} x2={320} y2={128} stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" />
            <text x={29} y={132} textAnchor="end" fontSize="10" fill="var(--danger)" fontWeight="700">
              0
            </text>
            <text x={177} y={153} textAnchor="middle" fontSize="10" fill="var(--danger)">
              Unsafe Violation (h &lt; 0)
            </text>

            <polyline
              points={hPoly}
              fill="none"
              stroke={sim.violated ? 'var(--danger)' : 'var(--teal)'}
              strokeWidth="2.8"
            />
            <text x={177} y={187} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
              Simulation Steps → (CBF enforces ḣ + α·h ≥ 0)
            </text>
          </svg>
        </div>
      </div>

      <div className="panel-box">
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
          <button
            type="button"
            className={`step-pill ${filterOn ? 'active' : ''}`}
            onClick={() => setFilterOn((v) => !v)}
          >
            CBF-QP Safety Filter: {filterOn ? 'ON' : 'OFF (Raw Policy)'}
          </button>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', alignSelf: 'center' }}>
            Raise α to allow closer brushing against the zone; lower u_max to expose input-saturation infeasibility.
          </span>
        </div>

        <div className="lab-grid-4">
          <label style={{ fontSize: '0.79rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>Class-K gain α: <strong>{alpha.toFixed(1)}</strong></span>
            <input type="range" min={0.4} max={4.5} step={0.1} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.79rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>Zone radius r_s: <strong>{(safeRadius / 100).toFixed(2)} m</strong></span>
            <input type="range" min={40} max={96} step={4} value={safeRadius} onChange={(e) => setSafeRadius(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.79rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>Nominal u_y: <strong>{uNomY.toFixed(2)} m/s</strong></span>
            <input type="range" min={-1.0} max={1.2} step={0.05} value={uNomY} onChange={(e) => setUNomY(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.79rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>Actuator limit u_max: <strong>{uMax.toFixed(1)} m/s</strong></span>
            <input type="range" min={1.0} max={4.5} step={0.1} value={uMax} onChange={(e) => setUMax(Number(e.target.value))} />
          </label>
        </div>
      </div>

      <div className={`lab-banner ${sim.violated ? 'lab-banner--danger' : sim.saturatedInfeasible ? 'lab-banner--warn' : 'lab-banner--ok'}`}>
        <div style={{ fontSize: '0.8rem' }}>
          <strong>
            {sim.violated
              ? 'SAFETY VIOLATION — Robot Breached ISO Zone (h < 0)'
              : sim.saturatedInfeasible
                ? 'QP Saturated — Backup E-Stop / HOCBF Required'
                : 'Forward Invariant Safe Set Maintained (h ≥ 0)'}
          </strong>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}>
          <span>min_h={sim.minH.toFixed(2)}</span>
          <span>max|Δu|={sim.maxMod.toFixed(2)}</span>
        </div>
      </div>
    </CustomLab>
  );
}
