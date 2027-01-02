import { useMemo, useState } from 'react';
import { RotateCcw, Activity, Gauge } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface Point2 {
  x: number;
  y: number;
}

function cubicBezier(p0: Point2, p1: Point2, p2: Point2, p3: Point2, t: number): Point2 {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
}

function computeToppra(
  vMax: number,
  aMax: number,
  bendHeight: number,
  corridorStrict: boolean
) {
  const p0 = { x: 26, y: 155 };
  const p1 = { x: 118, y: 155 - bendHeight * 1.1 };
  const p2 = { x: 242, y: 35 + bendHeight * 0.9 };
  const p3 = { x: 334, y: 145 };

  const N = 60;
  const pts: Point2[] = [];
  const sArr: number[] = [0];
  for (let i = 0; i <= N; i++) {
    const p = cubicBezier(p0, p1, p2, p3, i / N);
    pts.push(p);
    if (i > 0) {
      sArr.push(sArr[i - 1] + Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y) / 45);
    }
  }

  // Approximate curvature kappa(s) from discrete second derivative
  const kappa: number[] = [];
  const vLimit: number[] = [];
  const aLatMax = aMax * (corridorStrict ? 0.85 : 1.0);
  for (let i = 0; i <= N; i++) {
    const im = Math.max(0, i - 1);
    const ip = Math.min(N, i + 1);
    const dx1 = pts[i].x - pts[im].x;
    const dy1 = pts[i].y - pts[im].y;
    const dx2 = pts[ip].x - pts[i].x;
    const dy2 = pts[ip].y - pts[i].y;
    const cross = Math.abs(dx1 * dy2 - dy1 * dx2);
    const d1 = Math.max(0.01, Math.hypot(dx1, dy1) / 45);
    const d2 = Math.max(0.01, Math.hypot(dx2, dy2) / 45);
    const d3 = Math.max(0.01, Math.hypot(pts[ip].x - pts[im].x, pts[ip].y - pts[im].y) / 45);
    const k = (2 * cross) / (45 * 45 * d1 * d2 * d3 + 1e-4);
    kappa.push(k);
    const vCurv = Math.sqrt(aLatMax / Math.max(k, 0.08));
    vLimit.push(Math.min(vMax, vCurv));
  }

  // Forward pass: sdot^2(i+1) = min(vLimit^2, sdot^2(i) + 2*a_tan*ds)
  const sd2Fwd = new Array<number>(N + 1).fill(0);
  sd2Fwd[0] = 0;
  for (let i = 0; i < N; i++) {
    const ds = sArr[i + 1] - sArr[i];
    const aLat = sd2Fwd[i] * kappa[i];
    const aTan = Math.sqrt(Math.max(0.04, aMax * aMax - Math.min(aLat, aMax * 0.96) ** 2));
    sd2Fwd[i + 1] = Math.min(vLimit[i + 1] ** 2, sd2Fwd[i] + 2 * aTan * ds);
  }

  // Backward pass
  const sd2Opt = [...sd2Fwd];
  sd2Opt[N] = 0;
  for (let i = N - 1; i >= 0; i--) {
    const ds = sArr[i + 1] - sArr[i];
    const aLat = sd2Opt[i + 1] * kappa[i + 1];
    const aTan = Math.sqrt(Math.max(0.04, aMax * aMax - Math.min(aLat, aMax * 0.96) ** 2));
    const backLim = sd2Opt[i + 1] + 2 * aTan * ds;
    sd2Opt[i] = Math.min(sd2Fwd[i], vLimit[i] ** 2, backLim);
  }

  // Total traversal time T = integral ds / v
  let totalTime = 0;
  for (let i = 0; i < N; i++) {
    const ds = sArr[i + 1] - sArr[i];
    const vAvg = Math.max(0.15, (Math.sqrt(sd2Opt[i]) + Math.sqrt(sd2Opt[i + 1])) * 0.5);
    totalTime += ds / vAvg;
  }

  const maxKappa = Math.max(...kappa);
  const peakV = Math.max(...sd2Opt.map((v) => Math.sqrt(v)));
  const totalLen = sArr[N];

  // Control polygon breach check against simple circular obstacle at (180, 120)
  const obs = { x: 180, y: 120, r: 28 };
  const minClearance = Math.min(...pts.map((p) => Math.hypot(p.x - obs.x, p.y - obs.y) - obs.r));

  return {
    ctrl: [p0, p1, p2, p3],
    pts,
    sArr,
    vLimit,
    sd2Opt,
    sd2Fwd,
    totalTime,
    totalLen,
    maxKappa,
    peakV,
    obs,
    minClearance,
  };
}

export function IlqrToppraSplineLab() {
  const { reducedMotion } = useSlidePlayback();
  const [vMax, setVMax] = useState(4.2);
  const [aMax, setAMax] = useState(3.8);
  const [bendHeight, setBendHeight] = useState(95);
  const [corridorStrict, setCorridorStrict] = useState(true);
  const [progress, setProgress] = useState(0.5);

  const data = useMemo(
    () => computeToppra(vMax, aMax, bendHeight, corridorStrict),
    [vMax, aMax, bendHeight, corridorStrict]
  );

  const sMax = Math.max(data.totalLen, 1);
  const vAxisMax = Math.max(vMax * 1.12, 4.5);

  const phasePath = (arr: number[], isSquared: boolean) =>
    arr
      .map((val, i) => {
        const px = 42 + (data.sArr[i] / sMax) * 282;
        const v = isSquared ? Math.sqrt(Math.max(0, val)) : val;
        const py = 152 - Math.min(1, v / vAxisMax) * 124;
        return `${px.toFixed(1)},${py.toFixed(1)}`;
      })
      .join(' ');

  const sampleIdx = Math.min(data.pts.length - 1, Math.round(progress * (data.pts.length - 1)));
  const activePt = data.pts[sampleIdx];
  const activeV = Math.sqrt(Math.max(0, data.sd2Opt[sampleIdx]));
  const activePx = 42 + (data.sArr[sampleIdx] / sMax) * 282;
  const activePy = 152 - Math.min(1, activeV / vAxisMax) * 124;

  const splinePoly = data.pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const hullPoly = data.ctrl.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const isSafe = data.minClearance >= 0;

  return (
    <CustomLab
      title="B-Spline Convex Hull & TOPP-RA Forward/Backward Time Scaling"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setVMax(4.2);
            setAMax(3.8);
            setBendHeight(95);
            setCorridorStrict(true);
            setProgress(0.5);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="lab-grid-2">
        {/* Left: Workspace Bézier / Corridor */}
        <div className="panel-box" style={{ padding: '0.65rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Activity size={13} /> Spatial Curve &amp; Control Polygon
          </div>
          <svg
            viewBox="0 0 360 185"
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8 }}
            role="img"
            aria-label="Cubic Bezier curve with control polygon and obstacle clearance"
          >
            {/* Safe convex hull shade */}
            <polygon
              points={hullPoly}
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeDasharray="4 3"
              strokeWidth="1.2"
              fillOpacity="0.65"
            />
            {/* Obstacle */}
            <circle
              cx={data.obs.x}
              cy={data.obs.y}
              r={data.obs.r}
              fill={isSafe ? 'var(--warn-soft)' : 'var(--danger-soft)'}
              stroke={isSafe ? 'var(--warn)' : 'var(--danger)'}
              strokeWidth="1.6"
            />
            <text x={data.obs.x} y={data.obs.y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill={isSafe ? 'var(--warn)' : 'var(--danger)'}>
              Obs
            </text>

            {/* Spline */}
            <polyline
              points={splinePoly}
              fill="none"
              stroke={isSafe ? 'var(--ok)' : 'var(--danger)'}
              strokeWidth="3.2"
              strokeLinecap="round"
            />

            {/* Control points */}
            {data.ctrl.map((p, idx) => (
              <g key={idx}>
                <circle cx={p.x} cy={p.y} r={5} fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
                <text x={p.x} y={p.y - 9} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  P{idx}
                </text>
              </g>
            ))}

            {/* Active marker */}
            <circle
              cx={activePt.x}
              cy={activePt.y}
              r={6.5}
              fill="var(--purple)"
              stroke="var(--bg-elevated)"
              strokeWidth="2"
              style={{ transition: reducedMotion ? 'none' : 'cx 90ms linear, cy 90ms linear' }}
            />
            <text x={12} y={175} fontSize="10" fill="var(--text-muted)">
              Curve stays strictly inside shaded convex hull of P0–P3
            </text>
          </svg>
        </div>

        {/* Right: TOPP-RA Velocity Phase Plane */}
        <div className="panel-box" style={{ padding: '0.65rem' }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Gauge size={13} /> TOPP-RA Velocity Profile v(s)
          </div>
          <svg
            viewBox="0 0 345 185"
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8 }}
            role="img"
            aria-label="TOPP-RA velocity limit envelope with forward and backward passes"
          >
            {/* Axes */}
            <line x1={42} y1={24} x2={42} y2={152} stroke="var(--border-strong)" strokeWidth="1.4" />
            <line x1={42} y1={152} x2={326} y2={152} stroke="var(--border-strong)" strokeWidth="1.4" />

            {/* v_max line */}
            <line
              x1={42}
              y1={152 - (vMax / vAxisMax) * 124}
              x2={324}
              y2={152 - (vMax / vAxisMax) * 124}
              stroke="var(--text-faint)"
              strokeDasharray="3 3"
            />
            <text x={36} y={156 - (vMax / vAxisMax) * 124} textAnchor="end" fontSize="9.5" fill="var(--text-faint)">
              {vMax.toFixed(1)}
            </text>

            {/* Curvature velocity ceiling */}
            <polyline
              points={phasePath(data.vLimit, false)}
              fill="none"
              stroke="var(--warn)"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />

            {/* Forward pass */}
            <polyline
              points={phasePath(data.sd2Fwd, true)}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1.8"
              strokeOpacity="0.65"
            />

            {/* Optimal forward+backward envelope */}
            <polyline
              points={phasePath(data.sd2Opt, true)}
              fill="none"
              stroke="var(--ok)"
              strokeWidth="3"
            />

            {/* Cursor */}
            <circle cx={activePx} cy={activePy} r={5.5} fill="var(--purple)" stroke="var(--bg-elevated)" strokeWidth="1.8" />

            <text x={184} y={173} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
              Arc-length progress s (m) → [0 .. {data.totalLen.toFixed(1)}]
            </text>
            <text x={16} y={90} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)" transform="rotate(-90 16 90)">
              v (m/s)
            </text>
            <text x={50} y={18} fontSize="9.5" fill="var(--warn)">
              -- v_lim(κ)
            </text>
            <text x={128} y={18} fontSize="9.5" fill="var(--accent)">
              — fwd pass
            </text>
            <text x={208} y={18} fontSize="9.5" fill="var(--ok)" fontWeight="700">
              — TOPP-RA opt
            </text>
          </svg>
        </div>
      </div>

      {/* Sliders */}
      <div className="panel-box">
        <div className="lab-grid-4">
          <label style={{ fontSize: '0.79rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>Max speed v_max: <strong>{vMax.toFixed(1)} m/s</strong></span>
            <input type="range" min={1.5} max={7.0} step={0.1} value={vMax} onChange={(e) => setVMax(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.79rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>Max accel a_max: <strong>{aMax.toFixed(1)} m/s²</strong></span>
            <input type="range" min={1.0} max={7.5} step={0.1} value={aMax} onChange={(e) => setAMax(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.79rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>Bend amplitude: <strong>{bendHeight} px</strong></span>
            <input type="range" min={0} max={135} step={5} value={bendHeight} onChange={(e) => setBendHeight(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.79rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>Scrub s position: <strong>{Math.round(progress * 100)}%</strong></span>
            <input type="range" min={0} max={1} step={0.02} value={progress} onChange={(e) => setProgress(Number(e.target.value))} />
          </label>
        </div>
        <div style={{ marginTop: '0.55rem', display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-pill ${corridorStrict ? 'active' : ''}`}
            onClick={() => setCorridorStrict((v) => !v)}
          >
            Lateral Margin (85% a_max): {corridorStrict ? 'ON' : 'OFF'}
          </button>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            Lower bend height pushes the spline into the obstacle; higher bend height raises curvature κ and forces TOPP-RA to brake earlier.
          </span>
        </div>
      </div>

      <div className={`lab-banner ${isSafe ? 'lab-banner--ok' : 'lab-banner--danger'}`}>
        <div style={{ fontSize: '0.8rem' }}>
          <strong>{isSafe ? 'Corridor Clear & Actuator-Feasible' : 'Obstacle Collision — Raise Corridor Bend'}</strong>
          <span style={{ color: 'var(--text-muted)', marginLeft: 8 }}>
            Clearance: {data.minClearance.toFixed(1)} px · Peak curvature: {data.maxKappa.toFixed(2)} m⁻¹
          </span>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}>
          <span>T_opt={data.totalTime.toFixed(2)}s</span>
          <span>v_peak={data.peakV.toFixed(2)}m/s</span>
          <span>v(s)={activeV.toFixed(2)}m/s</span>
        </div>
      </div>
    </CustomLab>
  );
}
