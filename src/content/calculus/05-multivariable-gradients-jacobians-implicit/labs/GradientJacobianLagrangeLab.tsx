import { useMemo, useState } from 'react';
import { RotateCcw, Compass, Target } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type SurfaceId = 'bowl' | 'saddle' | 'ellipse';

interface SurfaceSpec {
  id: SurfaceId;
  label: string;
  formula: string;
  f: (x: number, y: number) => number;
  grad: (x: number, y: number) => [number, number];
  hessian: (x: number, y: number) => [[number, number], [number, number]];
  levels: number[];
}

const SURFACES: Record<SurfaceId, SurfaceSpec> = {
  bowl: {
    id: 'bowl',
    label: 'Quadratic Bowl',
    formula: 'f(x, y) = 0.5x² + y²',
    f: (x, y) => 0.5 * x * x + y * y,
    grad: (x, y) => [x, 2 * y],
    hessian: () => [
      [1, 0],
      [0, 2],
    ],
    levels: [0.5, 1.2, 2.2, 3.6, 5.4, 7.6],
  },
  ellipse: {
    id: 'ellipse',
    label: 'Tilted Valley',
    formula: 'f(x, y) = x² + xy + y²',
    f: (x, y) => x * x + x * y + y * y,
    grad: (x, y) => [2 * x + y, x + 2 * y],
    hessian: () => [
      [2, 1],
      [1, 2],
    ],
    levels: [0.6, 1.5, 2.8, 4.5, 6.8, 9.6],
  },
  saddle: {
    id: 'saddle',
    label: 'Hyperbolic Saddle',
    formula: 'f(x, y) = x² − y²',
    f: (x, y) => x * x - y * y,
    grad: (x, y) => [2 * x, -2 * y],
    hessian: () => [
      [2, 0],
      [0, -2],
    ],
    levels: [-4, -2, -0.7, 0.7, 2, 4],
  },
};

const WORLD_MIN = -3;
const WORLD_MAX = 3;
const SVG_SIZE = 320;
const PAD = 24;

function toSvgX(x: number) {
  return PAD + ((x - WORLD_MIN) / (WORLD_MAX - WORLD_MIN)) * (SVG_SIZE - 2 * PAD);
}

function toSvgY(y: number) {
  return SVG_SIZE - PAD - ((y - WORLD_MIN) / (WORLD_MAX - WORLD_MIN)) * (SVG_SIZE - 2 * PAD);
}

function fromClient(svg: SVGSVGElement, clientX: number, clientY: number): [number, number] {
  const rect = svg.getBoundingClientRect();
  const px = ((clientX - rect.left) / Math.max(rect.width, 1)) * SVG_SIZE;
  const py = ((clientY - rect.top) / Math.max(rect.height, 1)) * SVG_SIZE;
  const x = WORLD_MIN + ((px - PAD) / (SVG_SIZE - 2 * PAD)) * (WORLD_MAX - WORLD_MIN);
  const y = WORLD_MIN + ((SVG_SIZE - PAD - py) / (SVG_SIZE - 2 * PAD)) * (WORLD_MAX - WORLD_MIN);
  return [
    Math.max(-2.6, Math.min(2.6, Math.round(x * 20) / 20)),
    Math.max(-2.6, Math.min(2.6, Math.round(y * 20) / 20)),
  ];
}

function classifyHessian(H: [[number, number], [number, number]]) {
  const tr = H[0][0] + H[1][1];
  const det = H[0][0] * H[1][1] - H[0][1] * H[1][0];
  const disc = Math.sqrt(Math.max(0, tr * tr - 4 * det));
  const l1 = 0.5 * (tr + disc);
  const l2 = 0.5 * (tr - disc);
  let kind = 'Degenerate';
  let tone: 'ok' | 'warn' | 'danger' = 'warn';
  if (det > 0 && H[0][0] > 0) {
    kind = 'Positive Definite (local min curvature)';
    tone = 'ok';
  } else if (det > 0 && H[0][0] < 0) {
    kind = 'Negative Definite (local max curvature)';
    tone = 'warn';
  } else if (det < 0) {
    kind = 'Indefinite (saddle curvature)';
    tone = 'danger';
  }
  return { l1, l2, det, kind, tone };
}

function buildContourPaths(surface: SurfaceSpec, level: number): string[] {
  // Sample coarse grid and emit marching-squares segments
  const n = 40;
  const step = (WORLD_MAX - WORLD_MIN) / n;
  const segs: string[] = [];

  const interp = (v1: number, v2: number) => {
    const d = v2 - v1;
    if (Math.abs(d) < 1e-9) return 0.5;
    return (level - v1) / d;
  };

  for (let i = 0; i < n; i++) {
    const x0 = WORLD_MIN + i * step;
    const x1 = x0 + step;
    for (let j = 0; j < n; j++) {
      const y0 = WORLD_MIN + j * step;
      const y1 = y0 + step;
      const v00 = surface.f(x0, y0);
      const v10 = surface.f(x1, y0);
      const v11 = surface.f(x1, y1);
      const v01 = surface.f(x0, y1);

      const pts: [number, number][] = [];
      if ((v00 < level) !== (v10 < level)) pts.push([x0 + interp(v00, v10) * step, y0]);
      if ((v10 < level) !== (v11 < level)) pts.push([x1, y0 + interp(v10, v11) * step]);
      if ((v11 < level) !== (v01 < level)) pts.push([x1 - interp(v11, v01) * step, y1]);
      if ((v01 < level) !== (v00 < level)) pts.push([x0, y1 - interp(v01, v00) * step]);

      if (pts.length === 2) {
        segs.push(
          `M ${toSvgX(pts[0][0]).toFixed(1)} ${toSvgY(pts[0][1]).toFixed(1)} L ${toSvgX(pts[1][0]).toFixed(1)} ${toSvgY(pts[1][1]).toFixed(1)}`
        );
      } else if (pts.length === 4) {
        segs.push(
          `M ${toSvgX(pts[0][0]).toFixed(1)} ${toSvgY(pts[0][1]).toFixed(1)} L ${toSvgX(pts[1][0]).toFixed(1)} ${toSvgY(pts[1][1]).toFixed(1)}`
        );
        segs.push(
          `M ${toSvgX(pts[2][0]).toFixed(1)} ${toSvgY(pts[2][1]).toFixed(1)} L ${toSvgX(pts[3][0]).toFixed(1)} ${toSvgY(pts[3][1]).toFixed(1)}`
        );
      }
    }
  }
  return segs;
}

export function GradientJacobianLagrangeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [surfaceId, setSurfaceId] = useState<SurfaceId>('bowl');
  const [pt, setPt] = useState<[number, number]>([1.4, 1.0]);
  const [angleDeg, setAngleDeg] = useState<number>(35);
  const [constraintOn, setConstraintOn] = useState<boolean>(true);
  const [radius, setRadius] = useState<number>(1.8);
  const [dragging, setDragging] = useState<boolean>(false);

  const surface = SURFACES[surfaceId];
  const [x, y] = pt;
  const fVal = surface.f(x, y);
  const [gx, gy] = surface.grad(x, y);
  const gNorm = Math.hypot(gx, gy);

  const rad = (angleDeg * Math.PI) / 180;
  const ux = Math.cos(rad);
  const uy = Math.sin(rad);
  const dirDeriv = gx * ux + gy * uy;

  // Constraint g(x, y) = x^2 + y^2 - r^2 = 0 => grad g = (2x, 2y)
  const cgx = 2 * x;
  const cgy = 2 * y;
  const cgNorm = Math.hypot(cgx, cgy);
  const cosAngle = gNorm > 1e-6 && cgNorm > 1e-6 ? Math.abs(gx * cgx + gy * cgy) / (gNorm * cgNorm) : 1;
  const tangencyDeg = (Math.acos(Math.min(1, Math.max(-1, cosAngle))) * 180) / Math.PI;
  const lambdaEst = cgNorm > 1e-6 ? (gx * cgx + gy * cgy) / (cgNorm * cgNorm) : 0;
  const isLagrangePoint = constraintOn && Math.abs(Math.hypot(x, y) - radius) < 0.12 && tangencyDeg < 6;

  const hInfo = useMemo(() => classifyHessian(surface.hessian(x, y)), [surface, x, y]);
  const contourSets = useMemo(
    () =>
      surface.levels.map((lv) => ({
        lv,
        d: buildContourPaths(surface, lv).join(' '),
      })),
    [surface]
  );

  const activeContourD = useMemo(() => buildContourPaths(surface, fVal).join(' '), [surface, fVal]);

  const snapToLagrange = () => {
    if (surfaceId === 'bowl') {
      setPt([0, radius]);
    } else if (surfaceId === 'ellipse') {
      const c = radius / Math.SQRT2;
      setPt([c, c]);
    } else {
      setPt([radius, 0]);
    }
  };

  const scaleVec = (vx: number, vy: number, maxLen = 1.1) => {
    const n = Math.hypot(vx, vy);
    if (n < 1e-6) return [0, 0] as [number, number];
    const k = Math.min(maxLen, n * 0.34) / n;
    return [vx * k, vy * k] as [number, number];
  };

  const [dvx, dvy] = scaleVec(gx, gy, 1.2);
  const [dcx, dcy] = scaleVec(cgx, cgy, 0.95);

  const rPx = (radius / (WORLD_MAX - WORLD_MIN)) * (SVG_SIZE - 2 * PAD);

  const transitionStyle = reducedMotion ? 'none' : 'all 0.12s ease-out';

  return (
    <CustomLab
      title="Gradient, Directional Derivative, Hessian & Lagrange Tangency Lab"
      badge="Interactive Lab"
      actions={
        <>
          <button type="button" className="step-btn" onClick={snapToLagrange}>
            <Target size={13} /> Snap to ∇f ∥ ∇g
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setSurfaceId('bowl');
              setPt([1.4, 1.0]);
              setAngleDeg(35);
              setConstraintOn(true);
              setRadius(1.8);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
        {(Object.keys(SURFACES) as SurfaceId[]).map((id) => (
          <button
            key={id}
            type="button"
            className={`step-pill ${surfaceId === id ? 'active' : ''}`}
            onClick={() => setSurfaceId(id)}
          >
            {SURFACES[id].label}
          </button>
        ))}
        <button
          type="button"
          className={`step-btn ${constraintOn ? 'active' : ''}`}
          onClick={() => setConstraintOn((v) => !v)}
          style={{ marginLeft: 'auto' }}
        >
          Constraint x² + y² = r²: {constraintOn ? 'ON' : 'OFF'}
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1rem',
          alignItems: 'start',
        }}
      >
        <div
          style={{
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-elevated)',
            padding: '0.5rem',
          }}
        >
          <svg
            viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
            style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'none', cursor: dragging ? 'grabbing' : 'crosshair' }}
            role="img"
            aria-label="Interactive contour plot with gradient vector, directional unit vector, and optional circular constraint"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setDragging(true);
              setPt(fromClient(e.currentTarget, e.clientX, e.clientY));
            }}
            onPointerMove={(e) => {
              if (!dragging) return;
              setPt(fromClient(e.currentTarget, e.clientX, e.clientY));
            }}
            onPointerUp={() => setDragging(false)}
          >
            <defs>
              <marker id="gl-arr-grad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="gl-arr-u" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="gl-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
              </marker>
            </defs>

            {/* Axes */}
            <line x1={PAD} y1={toSvgY(0)} x2={SVG_SIZE - PAD} y2={toSvgY(0)} stroke="var(--border-strong)" strokeWidth="1" />
            <line x1={toSvgX(0)} y1={PAD} x2={toSvgX(0)} y2={SVG_SIZE - PAD} stroke="var(--border-strong)" strokeWidth="1" />
            <text x={SVG_SIZE - PAD - 4} y={toSvgY(0) - 5} textAnchor="end" fontSize="10" fill="var(--text-faint)">
              x
            </text>
            <text x={toSvgX(0) + 6} y={PAD + 10} fontSize="10" fill="var(--text-faint)">
              y
            </text>

            {/* Background level curves */}
            {contourSets.map((c) => (
              <path key={c.lv} d={c.d} fill="none" stroke="var(--border-strong)" strokeWidth="1" opacity="0.65" />
            ))}

            {/* Active level curve through point */}
            <path d={activeContourD} fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 3" opacity="0.85" />

            {/* Constraint circle */}
            {constraintOn && (
              <circle
                cx={toSvgX(0)}
                cy={toSvgY(0)}
                r={rPx}
                fill="none"
                stroke="var(--purple)"
                strokeWidth="2"
                strokeDasharray="6 3"
              />
            )}

            {/* Probe unit vector u */}
            <line
              x1={toSvgX(x)}
              y1={toSvgY(y)}
              x2={toSvgX(x + ux * 0.9)}
              y2={toSvgY(y + uy * 0.9)}
              stroke="var(--ok)"
              strokeWidth="2.2"
              markerEnd="url(#gl-arr-u)"
              style={{ transition: transitionStyle }}
            />

            {/* Constraint gradient ∇g */}
            {constraintOn && cgNorm > 0.05 && (
              <line
                x1={toSvgX(x)}
                y1={toSvgY(y)}
                x2={toSvgX(x + dcx)}
                y2={toSvgY(y + dcy)}
                stroke="var(--purple)"
                strokeWidth="2.2"
                markerEnd="url(#gl-arr-g)"
                style={{ transition: transitionStyle }}
              />
            )}

            {/* Objective gradient ∇f */}
            {gNorm > 0.05 && (
              <line
                x1={toSvgX(x)}
                y1={toSvgY(y)}
                x2={toSvgX(x + dvx)}
                y2={toSvgY(y + dvy)}
                stroke="var(--accent)"
                strokeWidth="2.6"
                markerEnd="url(#gl-arr-grad)"
                style={{ transition: transitionStyle }}
              />
            )}

            {/* Draggable probe point */}
            <circle
              cx={toSvgX(x)}
              cy={toSvgY(y)}
              r={6.5}
              fill={isLagrangePoint ? 'var(--ok)' : 'var(--accent)'}
              stroke="var(--bg-elevated)"
              strokeWidth="2"
            />
          </svg>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '0.25rem' }}>
            Drag anywhere on the contour plane · <span style={{ color: 'var(--accent)', fontWeight: 600 }}>Blue = ∇f</span> ·{' '}
            <span style={{ color: 'var(--ok)', fontWeight: 600 }}>Green = u</span> ·{' '}
            <span style={{ color: 'var(--purple)', fontWeight: 600 }}>Purple = ∇g</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
          <div
            style={{
              padding: '0.65rem 0.8rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border)',
              background: 'var(--bg-subtle)',
              fontSize: '0.82rem',
            }}
          >
            <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>{surface.formula}</div>
            <div className="mono" style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>
              (x, y) = ({x.toFixed(2)}, {y.toFixed(2)}) &nbsp;|&nbsp; f(x, y) = {fVal.toFixed(2)}
            </div>
            <div className="mono" style={{ color: 'var(--accent)', fontSize: '0.78rem', marginTop: '0.18rem' }}>
              ∇f = ({gx.toFixed(2)}, {gy.toFixed(2)}) &nbsp;|&nbsp; ‖∇f‖ = {gNorm.toFixed(2)}
            </div>
          </div>

          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.8rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600 }}>
              <Compass size={14} style={{ color: 'var(--ok)' }} /> Probe direction θ = {angleDeg}° &nbsp;→&nbsp;
              <span className="mono" style={{ color: 'var(--ok)' }}>
                D_u f = {dirDeriv.toFixed(2)}
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={360}
              step={5}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
            />
          </label>

          {constraintOn && (
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.8rem' }}>
              <span style={{ fontWeight: 600 }}>
                Constraint radius r = {radius.toFixed(2)} &nbsp;(‖x‖ = {Math.hypot(x, y).toFixed(2)})
              </span>
              <input
                type="range"
                min={0.8}
                max={2.4}
                step={0.1}
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
              />
            </label>
          )}

          <div
            className={`lab-banner ${
              isLagrangePoint ? 'lab-banner--ok' : constraintOn ? '' : 'lab-banner--ok'
            }`}
            style={{ fontSize: '0.8rem' }}
          >
            {constraintOn ? (
              <div>
                <strong>Lagrange Tangency Check:</strong> angle(∇f, ∇g) ={' '}
                <span className="mono" style={{ fontWeight: 700 }}>
                  {tangencyDeg.toFixed(1)}°
                </span>{' '}
                · shadow price λ ≈{' '}
                <span className="mono" style={{ fontWeight: 700 }}>
                  {lambdaEst.toFixed(2)}
                </span>
                <div style={{ color: 'var(--text-muted)', marginTop: '0.18rem' }}>
                  {isLagrangePoint
                    ? 'Stationary point hit! ∇f is parallel to ∇g on the constraint circle.'
                    : 'Slide along the dashed circle until angle(∇f, ∇g) hits 0° (or click Snap to ∇f ∥ ∇g).'}
                </div>
              </div>
            ) : (
              <div>
                <strong>Unconstrained Steepest Ascent:</strong> D_u f is maximized when u aligns with ∇f (‖∇f‖ ={' '}
                {gNorm.toFixed(2)}) and equals 0 tangent to the dashed level curve.
              </div>
            )}
          </div>

          <div
            style={{
              padding: '0.6rem 0.75rem',
              borderRadius: 'var(--radius-sm)',
              border: `1px solid var(--${hInfo.tone}-border)`,
              background: `var(--${hInfo.tone}-soft)`,
              fontSize: '0.79rem',
            }}
          >
            <div style={{ fontWeight: 700, color: `var(--${hInfo.tone})` }}>Hessian H_f: {hInfo.kind}</div>
            <div className="mono" style={{ marginTop: '0.15rem', color: 'var(--text-secondary)' }}>
              λ₁ = {hInfo.l1.toFixed(2)}, λ₂ = {hInfo.l2.toFixed(2)}, det(H) = {hInfo.det.toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
