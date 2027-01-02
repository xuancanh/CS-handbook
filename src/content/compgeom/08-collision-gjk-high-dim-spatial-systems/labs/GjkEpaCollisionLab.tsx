import { useMemo, useState } from 'react';
import { ShieldAlert, CheckCircle2, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface Vec2 {
  x: number;
  y: number;
}

const POLY_A: Vec2[] = [
  { x: -38, y: -28 },
  { x: 42, y: -24 },
  { x: 36, y: 30 },
  { x: -34, y: 26 },
];

const POLY_B_BASE: Vec2[] = [
  { x: -30, y: -22 },
  { x: 34, y: 0 },
  { x: -18, y: 30 },
];

function add(a: Vec2, b: Vec2): Vec2 {
  return { x: a.x + b.x, y: a.y + b.y };
}
function sub(a: Vec2, b: Vec2): Vec2 {
  return { x: a.x - b.x, y: a.y - b.y };
}
function dot(a: Vec2, b: Vec2): number {
  return a.x * b.x + a.y * b.y;
}
function cross(a: Vec2, b: Vec2): number {
  return a.x * b.y - a.y * b.x;
}
function norm(v: Vec2): Vec2 {
  const l = Math.hypot(v.x, v.y) || 1;
  return { x: v.x / l, y: v.y / l };
}

function rotateAndTranslate(poly: Vec2[], deg: number, tx: number, ty: number): Vec2[] {
  const rad = (deg * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return poly.map((p) => ({ x: p.x * c - p.y * s + tx, y: p.x * s + p.y * c + ty }));
}

function support(poly: Vec2[], dir: Vec2): Vec2 {
  let best = poly[0];
  let bestD = dot(poly[0], dir);
  for (let i = 1; i < poly.length; i++) {
    const d = dot(poly[i], dir);
    if (d > bestD) {
      bestD = d;
      best = poly[i];
    }
  }
  return best;
}

function supportDiff(a: Vec2[], b: Vec2[], dir: Vec2): Vec2 {
  return sub(support(a, dir), support(b, { x: -dir.x, y: -dir.y }));
}

function convexHull(pts: Vec2[]): Vec2[] {
  const sorted = [...pts].sort((p, q) => p.x - q.x || p.y - q.y);
  const lower: Vec2[] = [];
  for (const p of sorted) {
    while (lower.length >= 2 && cross(sub(lower[lower.length - 1], lower[lower.length - 2]), sub(p, lower[lower.length - 2])) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }
  const upper: Vec2[] = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const p = sorted[i];
    while (upper.length >= 2 && cross(sub(upper[upper.length - 1], upper[upper.length - 2]), sub(p, upper[upper.length - 2])) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  return [...lower, ...upper];
}

function tripleProduct(a: Vec2, b: Vec2, c: Vec2): Vec2 {
  // (a x b) x c = b(a.c) - a(b.c)
  const ac = dot(a, c);
  const bc = dot(b, c);
  return { x: b.x * ac - a.x * bc, y: b.y * ac - a.y * bc };
}

interface GjkEpaResult {
  colliding: boolean;
  simplex: Vec2[];
  iters: number;
  closestDist: number;
  mtv: Vec2;
  epaEdge: [Vec2, Vec2] | null;
  log: string[];
}

function runGjkAndEpa(a: Vec2[], b: Vec2[]): GjkEpaResult {
  const log: string[] = [];
  let dir: Vec2 = { x: 1, y: 0 };
  const simplex: Vec2[] = [supportDiff(a, b, dir)];
  log.push(`Init: d=(1, 0) -> v0=(${simplex[0].x.toFixed(0)}, ${simplex[0].y.toFixed(0)})`);
  dir = { x: -simplex[0].x, y: -simplex[0].y };
  let colliding = false;
  let iters = 1;

  for (let step = 0; step < 16; step++) {
    iters++;
    if (Math.hypot(dir.x, dir.y) < 1e-6) {
      colliding = true;
      break;
    }
    const p = supportDiff(a, b, dir);
    if (dot(p, dir) < -1e-4) {
      log.push(`Step ${step + 1}: dot(S(d), d)=${dot(p, dir).toFixed(1)} < 0 -> SEPARATED`);
      colliding = false;
      break;
    }
    simplex.push(p);
    log.push(`Step ${step + 1}: add (${p.x.toFixed(0)}, ${p.y.toFixed(0)}), simplex size=${simplex.length}`);

    if (simplex.length === 2) {
      const A = simplex[1];
      const B = simplex[0];
      const ab = sub(B, A);
      const ao = { x: -A.x, y: -A.y };
      dir = tripleProduct(ab, ao, ab);
      if (Math.hypot(dir.x, dir.y) < 1e-5) {
        dir = { x: -ab.y, y: ab.x };
      }
    } else if (simplex.length === 3) {
      const A = simplex[2];
      const B = simplex[1];
      const C = simplex[0];
      const ab = sub(B, A);
      const ac = sub(C, A);
      const ao = { x: -A.x, y: -A.y };
      const abPerp = tripleProduct(ac, ab, ab);
      const acPerp = tripleProduct(ab, ac, ac);
      if (dot(abPerp, ao) > 0) {
        simplex.splice(0, 1); // drop C
        dir = abPerp;
      } else if (dot(acPerp, ao) > 0) {
        simplex.splice(1, 1); // drop B
        dir = acPerp;
      } else {
        colliding = true;
        log.push('Origin enclosed inside triangle simplex -> COLLISION!');
        break;
      }
    }
  }

  if (!colliding) {
    // Compute approximate minimum distance from origin to Minkowski difference hull
    const diffPts: Vec2[] = [];
    for (const pa of a) for (const pb of b) diffPts.push(sub(pa, pb));
    const hull = convexHull(diffPts);
    let bestD = Infinity;
    let bestV: Vec2 = { x: 0, y: 0 };
    for (let i = 0; i < hull.length; i++) {
      const p0 = hull[i];
      const p1 = hull[(i + 1) % hull.length];
      const seg = sub(p1, p0);
      const t = Math.max(0, Math.min(1, -dot(p0, seg) / (dot(seg, seg) || 1)));
      const cp = add(p0, { x: seg.x * t, y: seg.y * t });
      const d = Math.hypot(cp.x, cp.y);
      if (d < bestD) {
        bestD = d;
        bestV = cp;
      }
    }
    return { colliding: false, simplex, iters, closestDist: bestD, mtv: bestV, epaEdge: null, log };
  }

  // EPA on CCW hull of Minkowski difference (exact for small 2D polygons)
  const diffPts: Vec2[] = [];
  for (const pa of a) for (const pb of b) diffPts.push(sub(pa, pb));
  const hull = convexHull(diffPts);
  let bestDist = Infinity;
  let bestNormal: Vec2 = { x: 1, y: 0 };
  let bestEdge: [Vec2, Vec2] = [hull[0], hull[1]];

  for (let i = 0; i < hull.length; i++) {
    const p0 = hull[i];
    const p1 = hull[(i + 1) % hull.length];
    const e = sub(p1, p0);
    // Outward normal for CCW polygon is (e.y, -e.x)
    const n = norm({ x: e.y, y: -e.x });
    const d = dot(n, p0);
    if (d >= 0 && d < bestDist) {
      bestDist = d;
      bestNormal = n;
      bestEdge = [p0, p1];
    }
  }
  log.push(`EPA MTV: depth=${bestDist.toFixed(1)} px along (${bestNormal.x.toFixed(2)}, ${bestNormal.y.toFixed(2)})`);
  return {
    colliding: true,
    simplex,
    iters,
    closestDist: bestDist,
    mtv: { x: bestNormal.x * bestDist, y: bestNormal.y * bestDist },
    epaEdge: bestEdge,
    log,
  };
}

export function GjkEpaCollisionLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tx, setTx] = useState(52);
  const [ty, setTy] = useState(14);
  const [angle, setAngle] = useState(18);

  const polyB = useMemo(() => rotateAndTranslate(POLY_B_BASE, angle, tx, ty), [angle, tx, ty]);
  const minkowskiHull = useMemo(() => {
    const pts: Vec2[] = [];
    for (const pa of POLY_A) for (const pb of polyB) pts.push(sub(pa, pb));
    return convexHull(pts);
  }, [polyB]);

  const res = useMemo(() => runGjkAndEpa(POLY_A, polyB), [polyB]);

  const setPreset = (nx: number, ny: number, na: number) => {
    setTx(nx);
    setTy(ny);
    setAngle(na);
  };

  return (
    <CustomLab
      title="SAT / GJK / EPA Convex Collision & Minkowski Difference Lab"
      badge="Interactive Lab"
      actions={
        <>
          <button type="button" className="step-btn" onClick={() => setPreset(88, -16, 12)}>
            Separated
          </button>
          <button type="button" className="step-btn" onClick={() => setPreset(52, 14, 18)}>
            Shallow Overlap
          </button>
          <button type="button" className="step-btn" onClick={() => setPreset(12, -4, -30)}>
            Deep Penetration
          </button>
          <button type="button" className="step-btn" onClick={() => setPreset(52, 14, 18)}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div className="lab-grid-4" style={{ marginBottom: 10 }}>
        <div className="panel-box" style={{ padding: '8px 10px' }}>
          <div className="panel-box-title">Collision Status</div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              fontFamily: 'var(--font-mono)',
              fontSize: 14,
              fontWeight: 700,
              color: res.colliding ? 'var(--danger)' : 'var(--ok)',
            }}
          >
            {res.colliding ? <ShieldAlert size={14} /> : <CheckCircle2 size={14} />}
            {res.colliding ? 'INTERSECTING' : 'SEPARATED'}
          </div>
        </div>
        <div className="panel-box" style={{ padding: '8px 10px' }}>
          <div className="panel-box-title">{res.colliding ? 'EPA Depth' : 'Min Distance'}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 700, color: 'var(--accent)' }}>
            {res.closestDist.toFixed(1)} px
          </div>
        </div>
        <div className="panel-box" style={{ padding: '8px 10px' }}>
          <div className="panel-box-title">GJK Iterations</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 700, color: 'var(--purple)' }}>
            {res.iters} support calls
          </div>
        </div>
        <div className="panel-box" style={{ padding: '8px 10px' }}>
          <div className="panel-box-title">Simplex Vertices</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 700, color: 'var(--text)' }}>
            {res.simplex.length} ({res.simplex.length === 3 ? 'triangle' : 'segment'})
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, marginBottom: 10 }}>
        <div className="panel-box" style={{ padding: 10, minWidth: 0 }}>
          <div className="panel-box-title" style={{ marginBottom: 6 }}>World Space: Shapes A &amp; B</div>
          <svg
            viewBox="-120 -95 290 190"
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-code)', borderRadius: 6, border: '1px solid var(--border)' }}
            role="img"
            aria-label="World space showing convex polygons A and B and collision overlap"
          >
            <line x1="-115" y1="0" x2="165" y2="0" stroke="var(--border)" strokeDasharray="3 3" />
            <line x1="0" y1="-90" x2="0" y2="90" stroke="var(--border)" strokeDasharray="3 3" />
            <polygon
              points={POLY_A.map((p) => `${p.x},${p.y}`).join(' ')}
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeWidth={2}
            />
            <text x="-8" y="4" fontSize="12" fontWeight="700" fill="var(--accent)">A</text>
            <polygon
              points={polyB.map((p) => `${p.x},${p.y}`).join(' ')}
              fill={res.colliding ? 'var(--danger-soft)' : 'var(--ok-soft)'}
              stroke={res.colliding ? 'var(--danger)' : 'var(--ok)'}
              strokeWidth={2}
              style={{ transition: reducedMotion ? 'none' : 'all 0.1s ease' }}
            />
            <text x={tx} y={ty + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={res.colliding ? 'var(--danger)' : 'var(--ok)'}>
              B
            </text>
            {res.colliding && (
              <line
                x1={tx}
                y1={ty}
                x2={tx + res.mtv.x}
                y2={ty + res.mtv.y}
                stroke="var(--warn)"
                strokeWidth={2.4}
              />
            )}
          </svg>
        </div>

        <div className="panel-box" style={{ padding: 10, minWidth: 0 }}>
          <div className="panel-box-title" style={{ marginBottom: 6 }}>Minkowski Difference A - B &amp; Origin (0,0)</div>
          <svg
            viewBox="-155 -105 310 210"
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-code)', borderRadius: 6, border: '1px solid var(--border)' }}
            role="img"
            aria-label="Minkowski difference polygon A minus B with origin and GJK simplex"
          >
            <line x1="-150" y1="0" x2="150" y2="0" stroke="var(--border-strong)" strokeWidth="0.9" />
            <line x1="0" y1="-100" x2="0" y2="100" stroke="var(--border-strong)" strokeWidth="0.9" />
            <polygon
              points={minkowskiHull.map((p) => `${p.x},${p.y}`).join(' ')}
              fill={res.colliding ? 'var(--danger-soft)' : 'var(--purple-soft)'}
              fillOpacity={0.55}
              stroke={res.colliding ? 'var(--danger)' : 'var(--purple)'}
              strokeWidth={1.6}
            />
            {/* GJK Simplex */}
            {res.simplex.length >= 2 && (
              <polygon
                points={res.simplex.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="var(--accent-soft)"
                fillOpacity={0.65}
                stroke="var(--accent)"
                strokeWidth={2}
              />
            )}
            {/* EPA closest edge */}
            {res.epaEdge && (
              <line
                x1={res.epaEdge[0].x}
                y1={res.epaEdge[0].y}
                x2={res.epaEdge[1].x}
                y2={res.epaEdge[1].y}
                stroke="var(--warn)"
                strokeWidth={3.2}
              />
            )}
            {/* Origin */}
            <circle cx={0} cy={0} r={4.5} fill={res.colliding ? 'var(--danger)' : 'var(--ok)'} stroke="var(--bg-stage)" strokeWidth={1.5} />
            <text x={8} y={-8} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">(0,0)</text>
          </svg>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10, marginBottom: 10, fontSize: 12 }}>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={{ fontFamily: 'var(--font-mono)' }}>B.x: {tx}</span>
          <input type="range" min={-35} max={125} value={tx} onChange={(e) => setTx(Number(e.target.value))} />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={{ fontFamily: 'var(--font-mono)' }}>B.y: {ty}</span>
          <input type="range" min={-55} max={55} value={ty} onChange={(e) => setTy(Number(e.target.value))} />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={{ fontFamily: 'var(--font-mono)' }}>Angle: {angle} deg</span>
          <input type="range" min={-180} max={180} value={angle} onChange={(e) => setAngle(Number(e.target.value))} />
        </label>
      </div>

      <div className="panel-box" style={{ padding: '8px 10px', fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-secondary)' }}>
        {res.log.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
    </CustomLab>
  );
}
