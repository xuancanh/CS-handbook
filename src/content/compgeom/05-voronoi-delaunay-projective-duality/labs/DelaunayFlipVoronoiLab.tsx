import { useMemo, useState, type MouseEvent } from 'react';
import { RefreshCw, RotateCcw, Plus, Eye, CircleDot } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface Pt {
  x: number;
  y: number;
  label: string;
}

interface Tri {
  a: number;
  b: number;
  c: number;
}

interface Circle {
  cx: number;
  cy: number;
  r: number;
}

interface EdgeInfo {
  u: number;
  v: number;
  tris: number[];
  opp: number[];
  illegal: boolean;
}

const PRESETS: Record<string, { label: string; desc: string; pts: Pt[] }> = {
  skewed: {
    label: 'Skewed Slivers (needs flips)',
    desc: 'A bad initial triangulation with skinny diagonal edges that Lawson flips repair.',
    pts: [
      { x: 110, y: 70, label: 'P0' },
      { x: 350, y: 55, label: 'P1' },
      { x: 430, y: 175, label: 'P2' },
      { x: 330, y: 270, label: 'P3' },
      { x: 115, y: 255, label: 'P4' },
      { x: 245, y: 155, label: 'P5' },
    ],
  },
  cocircular: {
    label: 'Cocircular Square + Center',
    desc: 'Four points on one circle: diagonal swap yields equal min-angle (ambiguous Delaunay).',
    pts: [
      { x: 145, y: 75, label: 'P0' },
      { x: 345, y: 75, label: 'P1' },
      { x: 345, y: 255, label: 'P2' },
      { x: 145, y: 255, label: 'P3' },
      { x: 245, y: 165, label: 'P4' },
      { x: 435, y: 165, label: 'P5' },
    ],
  },
  cluster: {
    label: 'Dense Cluster + Outlier',
    desc: 'Non-uniform density yields tiny tight Voronoi cells beside wide unbounded regions.',
    pts: [
      { x: 175, y: 120, label: 'P0' },
      { x: 235, y: 115, label: 'P1' },
      { x: 205, y: 178, label: 'P2' },
      { x: 265, y: 165, label: 'P3' },
      { x: 140, y: 215, label: 'P4' },
      { x: 410, y: 90, label: 'P5' },
      { x: 395, y: 250, label: 'P6' },
    ],
  },
};

function orient2d(a: Pt, b: Pt, c: Pt): number {
  return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

function makeCCW(pts: Pt[], a: number, b: number, c: number): Tri {
  if (orient2d(pts[a], pts[b], pts[c]) >= 0) return { a, b, c };
  return { a, b: c, c: b };
}

function circumcircle(a: Pt, b: Pt, c: Pt): Circle | null {
  const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
  if (Math.abs(d) < 1e-6) return null;
  const a2 = a.x * a.x + a.y * a.y;
  const b2 = b.x * b.x + b.y * b.y;
  const c2 = c.x * c.x + c.y * c.y;
  const cx = (a2 * (b.y - c.y) + b2 * (c.y - a.y) + c2 * (a.y - b.y)) / d;
  const cy = (a2 * (c.x - b.x) + b2 * (a.x - c.x) + c2 * (b.x - a.x)) / d;
  const r = Math.hypot(a.x - cx, a.y - cy);
  return { cx, cy, r };
}

function inCircle(a: Pt, b: Pt, c: Pt, d: Pt): boolean {
  const cc = circumcircle(a, b, c);
  if (!cc) return false;
  return Math.hypot(d.x - cc.cx, d.y - cc.cy) < cc.r - 1e-3;
}

function triMinAngleDeg(pts: Pt[], t: Tri): number {
  const p = [pts[t.a], pts[t.b], pts[t.c]];
  const lens = [
    Math.hypot(p[1].x - p[2].x, p[1].y - p[2].y),
    Math.hypot(p[0].x - p[2].x, p[0].y - p[2].y),
    Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y),
  ];
  let minA = 180;
  for (let i = 0; i < 3; i++) {
    const o = lens[i];
    const s1 = lens[(i + 1) % 3];
    const s2 = lens[(i + 2) % 3];
    if (s1 < 1e-6 || s2 < 1e-6) return 0;
    const cos = Math.max(-1, Math.min(1, (s1 * s1 + s2 * s2 - o * o) / (2 * s1 * s2)));
    const deg = (Math.acos(cos) * 180) / Math.PI;
    if (deg < minA) minA = deg;
  }
  return minA;
}

function edgeKey(u: number, v: number): string {
  return u < v ? `${u}:${v}` : `${v}:${u}`;
}

function pointInTri(p: Pt, a: Pt, b: Pt, c: Pt): boolean {
  const d1 = orient2d(p, a, b);
  const d2 = orient2d(p, b, c);
  const d3 = orient2d(p, c, a);
  const hasNeg = d1 < 0 || d2 < 0 || d3 < 0;
  const hasPos = d1 > 0 || d2 > 0 || d3 > 0;
  return !(hasNeg && hasPos);
}

/** Simple non-Delaunay initial fan triangulation by sorting points by x and linking visible hull edges. */
function buildInitialTriangulation(pts: Pt[]): Tri[] {
  if (pts.length < 3) return [];
  const order = pts.map((_, i) => i).sort((i, j) => pts[i].x - pts[j].x || pts[i].y - pts[j].y);
  const tris: Tri[] = [makeCCW(pts, order[0], order[1], order[2])];
  const hull: number[] =
    orient2d(pts[order[0]], pts[order[1]], pts[order[2]]) >= 0
      ? [order[0], order[1], order[2]]
      : [order[0], order[2], order[1]];

  for (let k = 3; k < order.length; k++) {
    const idx = order[k];
    const p = pts[idx];
    // Find visible edges from p (since x-sorted, p is outside previous hull)
    const visible: number[] = [];
    for (let i = 0; i < hull.length; i++) {
      const a = hull[i];
      const b = hull[(i + 1) % hull.length];
      if (orient2d(pts[a], pts[b], p) < -1e-6) {
        visible.push(i);
      }
    }
    if (visible.length === 0) {
      // Interior point: split containing triangle
      for (let ti = 0; ti < tris.length; ti++) {
        const t = tris[ti];
        if (pointInTri(p, pts[t.a], pts[t.b], pts[t.c])) {
          tris.splice(
            ti,
            1,
            makeCCW(pts, t.a, t.b, idx),
            makeCCW(pts, t.b, t.c, idx),
            makeCCW(pts, t.c, t.a, idx)
          );
          break;
        }
      }
      continue;
    }
    for (const vi of visible) {
      const a = hull[vi];
      const b = hull[(vi + 1) % hull.length];
      tris.push(makeCCW(pts, a, b, idx));
    }
    // Splice new point into CCW hull
    const visSet = new Set(visible);
    let startIdx = 0;
    for (let i = 0; i < hull.length; i++) {
      const prev = (i - 1 + hull.length) % hull.length;
      if (visSet.has(i) && !visSet.has(prev)) {
        startIdx = i;
        break;
      }
    }
    const newHull: number[] = [];
    let cur = startIdx;
    newHull.push(hull[cur]);
    newHull.push(idx);
    while (visSet.has(cur)) {
      cur = (cur + 1) % hull.length;
    }
    while (cur !== startIdx) {
      newHull.push(hull[cur]);
      cur = (cur + 1) % hull.length;
    }
    hull.length = 0;
    hull.push(...newHull);
  }
  return tris;
}

function isConvexQuad(a: Pt, b: Pt, c: Pt, d: Pt): boolean {
  // Quad a - c - b - d must have strictly positive turns (or negative)
  const o1 = orient2d(a, c, b);
  const o2 = orient2d(c, b, d);
  const o3 = orient2d(b, d, a);
  const o4 = orient2d(d, a, c);
  const pos = o1 > 1e-4 && o2 > 1e-4 && o3 > 1e-4 && o4 > 1e-4;
  const neg = o1 < -1e-4 && o2 < -1e-4 && o3 < -1e-4 && o4 < -1e-4;
  return pos || neg;
}

function analyzeEdges(pts: Pt[], tris: Tri[]): EdgeInfo[] {
  const map = new Map<string, EdgeInfo>();
  tris.forEach((t, ti) => {
    const pairs: [number, number, number][] = [
      [t.a, t.b, t.c],
      [t.b, t.c, t.a],
      [t.c, t.a, t.b],
    ];
    for (const [u, v, o] of pairs) {
      const k = edgeKey(u, v);
      const existing = map.get(k);
      if (!existing) {
        map.set(k, { u: Math.min(u, v), v: Math.max(u, v), tris: [ti], opp: [o], illegal: false });
      } else {
        existing.tris.push(ti);
        existing.opp.push(o);
      }
    }
  });
  const list = Array.from(map.values());
  for (const e of list) {
    if (e.tris.length === 2) {
      const t0 = tris[e.tris[0]];
      const d = pts[e.opp[1]];
      if (
        isConvexQuad(pts[e.u], pts[e.v], pts[e.opp[0]], d) &&
        inCircle(pts[t0.a], pts[t0.b], pts[t0.c], d)
      ) {
        e.illegal = true;
      }
    }
  }
  return list;
}

export function DelaunayFlipVoronoiLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetKey, setPresetKey] = useState<string>('skewed');
  const [pts, setPts] = useState<Pt[]>(PRESETS.skewed.pts);
  const [tris, setTris] = useState<Tri[]>(() => buildInitialTriangulation(PRESETS.skewed.pts));
  const [flips, setFlips] = useState<number>(0);
  const [selectedTri, setSelectedTri] = useState<number | null>(0);
  const [showVoronoi, setShowVoronoi] = useState<boolean>(true);
  const [showCircles, setShowCircles] = useState<boolean>(true);
  const [lastMsg, setLastMsg] = useState<string>(
    'Initial x-sorted triangulation built. Red dashed diagonals violate the empty-circle rule.'
  );

  const edges = useMemo(() => analyzeEdges(pts, tris), [pts, tris]);
  const illegalEdges = useMemo(() => edges.filter((e) => e.illegal), [edges]);

  const circumcenters = useMemo(
    () => tris.map((t) => circumcircle(pts[t.a], pts[t.b], pts[t.c])),
    [pts, tris]
  );

  const minAngle = useMemo(() => {
    if (tris.length === 0) return 0;
    return Math.min(...tris.map((t) => triMinAngleDeg(pts, t)));
  }, [pts, tris]);

  const loadPreset = (key: string) => {
    const nextPts = PRESETS[key].pts;
    setPresetKey(key);
    setPts(nextPts);
    setTris(buildInitialTriangulation(nextPts));
    setFlips(0);
    setSelectedTri(0);
    setLastMsg(`Loaded "${PRESETS[key].label}". Click "Flip 1 Illegal Edge" or "Run Lawson to Delaunay".`);
  };

  const doOneFlip = () => {
    const target = illegalEdges[0];
    if (!target) {
      setLastMsg('All interior edges satisfy the empty-circle predicate — triangulation is Delaunay optimal.');
      return;
    }
    const [tIdx0, tIdx1] = target.tris;
    const o0 = target.opp[0];
    const o1 = target.opp[1];
    const next = [...tris];
    next[tIdx0] = makeCCW(pts, o0, o1, target.u);
    next[tIdx1] = makeCCW(pts, o0, o1, target.v);
    setTris(next);
    setFlips((f) => f + 1);
    setSelectedTri(tIdx0);
    setLastMsg(
      `Flipped illegal diagonal ${pts[target.u].label}-${pts[target.v].label} to ${pts[o0].label}-${pts[o1].label}.`
    );
  };

  const runAllFlips = () => {
    let cur = tris.map((t) => ({ ...t }));
    let count = 0;
    for (let guard = 0; guard < 80; guard++) {
      const es = analyzeEdges(pts, cur);
      const bad = es.find((e) => e.illegal);
      if (!bad) break;
      const [i0, i1] = bad.tris;
      const o0 = bad.opp[0];
      const o1 = bad.opp[1];
      cur[i0] = makeCCW(pts, o0, o1, bad.u);
      cur[i1] = makeCCW(pts, o0, o1, bad.v);
      count++;
    }
    setTris(cur);
    setFlips((f) => f + count);
    setSelectedTri(0);
    setLastMsg(
      count > 0
        ? `Lawson flipping converged in ${count} flip${count === 1 ? '' : 's'}. Minimum angle maximized!`
        : 'Already a valid Delaunay triangulation — 0 flips needed.'
    );
  };

  const handleSvgClick = (e: MouseEvent<SVGSVGElement>) => {
    if (pts.length >= 14) {
      setLastMsg('Point cap (14) reached for clarity. Reset a preset to experiment with a fresh set.');
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 560;
    const y = ((e.clientY - rect.top) / rect.height) * 320;
    if (x < 28 || x > 532 || y < 24 || y > 296) return;
    if (pts.some((p) => Math.hypot(p.x - x, p.y - y) < 22)) return;
    const nextPts = [...pts, { x: Math.round(x), y: Math.round(y), label: `P${pts.length}` }];
    setPts(nextPts);
    setTris(buildInitialTriangulation(nextPts));
    setFlips(0);
    setSelectedTri(0);
    setLastMsg(`Added site P${pts.length} at (${Math.round(x)}, ${Math.round(y)}). Check for new red illegal diagonals!`);
  };

  // Build Voronoi segments & unbounded rays
  const voronoiSegs = useMemo(() => {
    const segs: { x1: number; y1: number; x2: number; y2: number; unbounded: boolean }[] = [];
    for (const e of edges) {
      if (e.tris.length === 2) {
        const c0 = circumcenters[e.tris[0]];
        const c1 = circumcenters[e.tris[1]];
        if (c0 && c1) {
          segs.push({ x1: c0.cx, y1: c0.cy, x2: c1.cx, y2: c1.cy, unbounded: false });
        }
      } else if (e.tris.length === 1) {
        const c0 = circumcenters[e.tris[0]];
        if (!c0) continue;
        const pu = pts[e.u];
        const pv = pts[e.v];
        const po = pts[e.opp[0]];
        const mx = (pu.x + pv.x) / 2;
        const my = (pu.y + pv.y) / 2;
        let nx = -(pv.y - pu.y);
        let ny = pv.x - pu.x;
        // Point outward (away from opposite vertex po)
        if (nx * (po.x - mx) + ny * (po.y - my) > 0) {
          nx = -nx;
          ny = -ny;
        }
        const len = Math.hypot(nx, ny) || 1;
        segs.push({
          x1: c0.cx,
          y1: c0.cy,
          x2: c0.cx + (nx / len) * 520,
          y2: c0.cy + (ny / len) * 520,
          unbounded: true,
        });
      }
    }
    return segs;
  }, [edges, circumcenters, pts]);

  const activeCircle = selectedTri !== null ? circumcenters[selectedTri] : null;
  const activeTriViolated = useMemo(() => {
    if (selectedTri === null || !activeCircle) return false;
    const t = tris[selectedTri];
    if (!t) return false;
    return pts.some(
      (p, idx) => idx !== t.a && idx !== t.b && idx !== t.c && Math.hypot(p.x - activeCircle.cx, p.y - activeCircle.cy) < activeCircle.r - 1e-2
    );
  }, [selectedTri, activeCircle, tris, pts]);

  return (
    <CustomLab
      title="Delaunay Edge-Flip & Voronoi Dual Sandbox"
      badge="Interactive Geometry"
      actions={
        <>
          <button type="button" className="step-btn primary" onClick={doOneFlip} disabled={illegalEdges.length === 0}>
            <RefreshCw size={13} /> Flip 1 Illegal Edge
          </button>
          <button type="button" className="step-btn" onClick={runAllFlips} disabled={illegalEdges.length === 0}>
            Run Lawson
          </button>
          <button type="button" className="step-btn" onClick={() => loadPreset(presetKey)}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10, alignItems: 'center' }}>
        {Object.entries(PRESETS).map(([k, p]) => (
          <button
            key={k}
            type="button"
            className={`step-btn ${presetKey === k ? 'active' : ''}`}
            onClick={() => loadPreset(k)}
          >
            {p.label}
          </button>
        ))}
        <button
          type="button"
          className={`step-btn ${showVoronoi ? 'active' : ''}`}
          onClick={() => setShowVoronoi((v) => !v)}
        >
          <Eye size={13} /> Voronoi Dual
        </button>
        <button
          type="button"
          className={`step-btn ${showCircles ? 'active' : ''}`}
          onClick={() => setShowCircles((v) => !v)}
        >
          <CircleDot size={13} /> Circumcircle
        </button>
      </div>

      <div className="lab-grid-4" style={{ marginBottom: 10 }}>
        <div className="panel-box" style={{ padding: '8px 10px' }}>
          <div className="panel-box-title">Sites / Triangles</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 700, color: 'var(--text)' }}>
            n={pts.length} / T={tris.length}
          </div>
        </div>
        <div className="panel-box" style={{ padding: '8px 10px' }}>
          <div className="panel-box-title">Illegal Edges</div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 15,
              fontWeight: 700,
              color: illegalEdges.length > 0 ? 'var(--danger)' : 'var(--ok)',
            }}
          >
            {illegalEdges.length} {illegalEdges.length === 0 ? '(Delaunay)' : '(violates)'}
          </div>
        </div>
        <div className="panel-box" style={{ padding: '8px 10px' }}>
          <div className="panel-box-title">Min Triangle Angle</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 700, color: 'var(--accent)' }}>
            {minAngle.toFixed(1)} deg
          </div>
        </div>
        <div className="panel-box" style={{ padding: '8px 10px' }}>
          <div className="panel-box-title">Edge Flips Applied</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 700, color: 'var(--purple)' }}>
            {flips}
          </div>
        </div>
      </div>

      <div className={`lab-banner ${illegalEdges.length === 0 ? 'lab-banner--ok' : 'lab-banner--warn'}`} style={{ marginBottom: 10 }}>
        <span>{lastMsg}</span>
      </div>

      <div className="panel-box" style={{ padding: 10 }}>
        <svg
          viewBox="0 0 560 320"
          onClick={handleSvgClick}
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            background: 'var(--bg-code)',
            borderRadius: 8,
            border: '1px solid var(--border)',
            cursor: 'crosshair',
          }}
          role="img"
          aria-label="Interactive Delaunay triangulation and Voronoi dual canvas"
        >
          <defs>
            <clipPath id="voronoiLabClip">
              <rect x="0" y="0" width="560" height="320" />
            </clipPath>
          </defs>
          <g clipPath="url(#voronoiLabClip)">
            {/* Triangles */}
            {tris.map((t, ti) => {
              const a = pts[t.a];
              const b = pts[t.b];
              const c = pts[t.c];
              const isSel = selectedTri === ti;
              return (
                <polygon
                  key={`tri-${ti}`}
                  points={`${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y}`}
                  fill={isSel ? 'var(--accent-soft)' : 'transparent'}
                  stroke="none"
                  style={{ transition: reducedMotion ? 'none' : 'fill 0.18s ease', cursor: 'pointer' }}
                  onClick={(ev) => {
                    ev.stopPropagation();
                    setSelectedTri(ti);
                    const cc = circumcenters[ti];
                    setLastMsg(
                      cc
                        ? `Inspecting triangle ${a.label}-${b.label}-${c.label} (min angle ${triMinAngleDeg(pts, t).toFixed(1)} deg, circumradius ${cc.r.toFixed(1)} px).`
                        : `Inspecting nearly collinear triangle ${a.label}-${b.label}-${c.label}.`
                    );
                  }}
                />
              );
            })}

            {/* Voronoi Dual Edges */}
            {showVoronoi &&
              voronoiSegs.map((s, idx) => (
                <line
                  key={`vor-${idx}`}
                  x1={s.x1}
                  y1={s.y1}
                  x2={s.x2}
                  y2={s.y2}
                  stroke="var(--purple)"
                  strokeWidth={s.unbounded ? 1.4 : 1.8}
                  strokeDasharray={s.unbounded ? '5 4' : undefined}
                  opacity={0.78}
                />
              ))}

            {/* Voronoi vertices (circumcenters) */}
            {showVoronoi &&
              circumcenters.map((cc, idx) =>
                cc ? (
                  <circle
                    key={`vc-${idx}`}
                    cx={cc.cx}
                    cy={cc.cy}
                    r={3.2}
                    fill="var(--purple)"
                    stroke="var(--bg-stage)"
                    strokeWidth={1}
                  />
                ) : null
              )}

            {/* Selected circumcircle */}
            {showCircles && activeCircle && (
              <circle
                cx={activeCircle.cx}
                cy={activeCircle.cy}
                r={activeCircle.r}
                fill={activeTriViolated ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                fillOpacity={0.28}
                stroke={activeTriViolated ? 'var(--danger)' : 'var(--ok)'}
                strokeWidth={1.75}
                strokeDasharray="6 3"
              />
            )}

            {/* Triangulation edges */}
            {edges.map((e, idx) => (
              <line
                key={`e-${idx}`}
                x1={pts[e.u].x}
                y1={pts[e.u].y}
                x2={pts[e.v].x}
                y2={pts[e.v].y}
                stroke={e.illegal ? 'var(--danger)' : 'var(--accent)'}
                strokeWidth={e.illegal ? 2.6 : 1.6}
                strokeDasharray={e.illegal ? '6 4' : undefined}
                style={{ transition: reducedMotion ? 'none' : 'stroke 0.18s ease' }}
              />
            ))}

            {/* Sites */}
            {pts.map((p, idx) => (
              <g key={`p-${idx}`}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={6.5}
                  fill="var(--bg-stage)"
                  stroke="var(--accent)"
                  strokeWidth={2.4}
                />
                <text
                  x={p.x + 10}
                  y={p.y - 8}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--text)"
                >
                  {p.label}
                </text>
              </g>
            ))}

            {/* Legend */}
            <g transform="translate(12, 12)">
              <rect x="0" y="0" width="215" height="44" rx="6" fill="var(--bg-stage)" stroke="var(--border)" />
              <line x1="12" y1="15" x2="32" y2="15" stroke="var(--accent)" strokeWidth="2" />
              <text x="40" y="19" fontSize="10.5" fill="var(--text-secondary)">Delaunay edge</text>
              <line x1="122" y1="15" x2="142" y2="15" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="4 3" />
              <text x="150" y="19" fontSize="10.5" fill="var(--danger)">Illegal edge</text>
              <line x1="12" y1="33" x2="32" y2="33" stroke="var(--purple)" strokeWidth="1.8" />
              <text x="40" y="37" fontSize="10.5" fill="var(--purple)">Voronoi dual</text>
              <circle cx="132" cy="33" r="4" fill="none" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="2 1" />
              <text x="150" y="37" fontSize="10.5" fill="var(--text-secondary)">Empty circle</text>
            </g>
          </g>
        </svg>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, fontSize: 12, color: 'var(--text-muted)' }}>
          <Plus size={13} /> Click any empty spot inside the canvas to insert a new site (up to 14), or click any triangle to inspect its circumcircle.
        </div>
      </div>
    </CustomLab>
  );
}
