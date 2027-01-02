import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, Maximize2 } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface Pt {
  x: number;
  y: number;
}

type HullAlgo = 'monotone' | 'graham' | 'jarvis' | 'chan';

interface HullStep {
  title: string;
  desc: string;
  hull: Pt[];
  probe?: [Pt, Pt];
  rejected?: Pt[];
  groups?: Pt[][];
  orientChecks: number;
  status: 'normal' | 'pop' | 'push' | 'done';
}

function cross(o: Pt, a: Pt, b: Pt): number {
  return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
}

const PRESETS: Record<string, { label: string; pts: Pt[] }> = {
  cloud: {
    label: 'General Cloud (12 pts)',
    pts: [
      { x: 40, y: 120 },
      { x: 75, y: 45 },
      { x: 115, y: 195 },
      { x: 145, y: 95 },
      { x: 185, y: 30 },
      { x: 200, y: 135 },
      { x: 225, y: 180 },
      { x: 265, y: 70 },
      { x: 295, y: 115 },
      { x: 330, y: 45 },
      { x: 360, y: 155 },
      { x: 255, y: 140 },
    ],
  },
  circle: {
    label: 'All-On-Hull Circle (h = n)',
    pts: Array.from({ length: 10 }, (_, i) => {
      const ang = (i / 10) * Math.PI * 2 + 0.18;
      return {
        x: Math.round(205 + 115 * Math.cos(ang)),
        y: Math.round(125 + 88 * Math.sin(ang)),
      };
    }),
  },
  square: {
    label: 'Square + Interior (h = 4)',
    pts: [
      { x: 75, y: 35 },
      { x: 345, y: 35 },
      { x: 345, y: 215 },
      { x: 75, y: 215 },
      { x: 140, y: 95 },
      { x: 210, y: 135 },
      { x: 260, y: 90 },
      { x: 195, y: 170 },
      { x: 280, y: 165 },
      { x: 165, y: 130 },
    ],
  },
};

function buildMonotoneSteps(raw: Pt[]): HullStep[] {
  const pts = [...raw].sort((a, b) => (a.x !== b.x ? a.x - b.x : a.y - b.y));
  const steps: HullStep[] = [];
  let checks = 0;

  const lower: Pt[] = [];
  for (const p of pts) {
    while (lower.length >= 2) {
      checks++;
      const o = lower[lower.length - 2];
      const a = lower[lower.length - 1];
      if (cross(o, a, p) <= 0) {
        steps.push({
          title: `Lower Hull: Pop (${a.x}, ${a.y})`,
          desc: `Right/collinear turn at (${a.x}, ${a.y}) toward (${p.x}, ${p.y}) violates convexity — pop.`,
          hull: [...lower],
          probe: [a, p],
          rejected: [a],
          orientChecks: checks,
          status: 'pop',
        });
        lower.pop();
      } else {
        break;
      }
    }
    lower.push(p);
    steps.push({
      title: `Lower Hull: Push (${p.x}, ${p.y})`,
      desc: `Maintains strict CCW chain. Lower hull now has ${lower.length} vertices.`,
      hull: [...lower],
      orientChecks: checks,
      status: 'push',
    });
  }

  const upper: Pt[] = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2) {
      checks++;
      const o = upper[upper.length - 2];
      const a = upper[upper.length - 1];
      if (cross(o, a, p) <= 0) {
        steps.push({
          title: `Upper Hull: Pop (${a.x}, ${a.y})`,
          desc: `Right/collinear turn on reverse sweep — pop (${a.x}, ${a.y}).`,
          hull: [...lower, ...upper.slice(1)],
          probe: [a, p],
          rejected: [a],
          orientChecks: checks,
          status: 'pop',
        });
        upper.pop();
      } else {
        break;
      }
    }
    upper.push(p);
  }

  const full = [...lower.slice(0, -1), ...upper.slice(0, -1)];
  steps.push({
    title: `Complete Monotone Chain Hull (h = ${full.length})`,
    desc: `Merged lower and upper chains in O(n) after lexicographic sort. Total orient2d checks: ${checks}.`,
    hull: full,
    orientChecks: checks,
    status: 'done',
  });
  return steps;
}

function buildGrahamSteps(raw: Pt[]): HullStep[] {
  const pivot = [...raw].sort((a, b) => (a.y !== b.y ? a.y - b.y : a.x - b.x))[0];
  const rest = raw
    .filter((p) => p !== pivot)
    .sort((a, b) => {
      const angA = Math.atan2(a.y - pivot.y, a.x - pivot.x);
      const angB = Math.atan2(b.y - pivot.y, b.x - pivot.x);
      return angA !== angB ? angA - angB : Math.hypot(a.x - pivot.x, a.y - pivot.y) - Math.hypot(b.x - pivot.x, b.y - pivot.y);
    });
  const sorted = [pivot, ...rest];
  const stack: Pt[] = [sorted[0], sorted[1]];
  const steps: HullStep[] = [
    {
      title: 'Graham Scan: Polar Sort Complete',
      desc: `Anchor p0 = (${pivot.x}, ${pivot.y}) has lowest y. Points sorted CCW by polar angle.`,
      hull: [...stack],
      orientChecks: 0,
      status: 'normal',
    },
  ];
  let checks = 0;

  for (let i = 2; i < sorted.length; i++) {
    const p = sorted[i];
    while (stack.length >= 2) {
      checks++;
      const o = stack[stack.length - 2];
      const a = stack[stack.length - 1];
      if (cross(o, a, p) <= 0) {
        steps.push({
          title: `CW Turn: Pop (${a.x}, ${a.y})`,
          desc: `orient2d(p_prev, p_top, p_${i}) ≤ 0 — inward reflex angle detected.`,
          hull: [...stack],
          probe: [a, p],
          rejected: [a],
          orientChecks: checks,
          status: 'pop',
        });
        stack.pop();
      } else {
        break;
      }
    }
    stack.push(p);
    steps.push({
      title: `Push p_${i} (${p.x}, ${p.y})`,
      desc: `Strict left turn confirmed. Stack size = ${stack.length}.`,
      hull: [...stack],
      orientChecks: checks,
      status: 'push',
    });
  }
  steps.push({
    title: `Graham Scan Complete (h = ${stack.length})`,
    desc: `Every point pushed once and popped at most once → O(n) scan after O(n log n) sort. Checks: ${checks}.`,
    hull: stack,
    orientChecks: checks,
    status: 'done',
  });
  return steps;
}

function buildJarvisSteps(raw: Pt[]): HullStep[] {
  const start = [...raw].sort((a, b) => (a.x !== b.x ? a.x - b.x : a.y - b.y))[0];
  const hull: Pt[] = [];
  const steps: HullStep[] = [];
  let checks = 0;
  let current = start;
  let guard = 0;
  while (guard < raw.length + 2) {
    guard++;
    hull.push(current);
    let next = raw[0] === current ? raw[1] : raw[0];
    for (const cand of raw) {
      if (cand === current) continue;
      checks++;
      const c = cross(current, next, cand);
      if (c < 0 || (c === 0 && Math.hypot(cand.x - current.x, cand.y - current.y) > Math.hypot(next.x - current.x, next.y - current.y))) {
        next = cand;
      }
    }
    steps.push({
      title: `Gift-Wrap Step ${hull.length}: Best Edge → (${next.x}, ${next.y})`,
      desc: `Scanned all ${raw.length} candidates to find most extreme CCW ray from (${current.x}, ${current.y}).`,
      hull: [...hull, next],
      probe: [current, next],
      orientChecks: checks,
      status: next === start ? 'done' : 'push',
    });
    current = next;
    if (current === start) break;
  }
  return steps;
}

function quickHullSet(raw: Pt[]): Pt[] {
  const pts = [...raw].sort((a, b) => (a.x !== b.x ? a.x - b.x : a.y - b.y));
  const lower: Pt[] = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper: Pt[] = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  return [...lower.slice(0, -1), ...upper.slice(0, -1)];
}

function buildChanSteps(raw: Pt[]): HullStep[] {
  const m = 4; // illustrative group size m = 4
  const groups: Pt[][] = [];
  for (let i = 0; i < raw.length; i += m) {
    groups.push(quickHullSet(raw.slice(i, i + m)));
  }
  const full = quickHullSet(raw);
  const steps: HullStep[] = [
    {
      title: `Chan's Phase 1: Partition into ⌈n/m⌉ = ${groups.length} Mini-Hulls (m = ${m})`,
      desc: `Each group of ≤ ${m} points gets its own tiny convex hull in O(m log m). Total Phase 1: O(n log m).`,
      hull: [],
      groups,
      orientChecks: raw.length * 2,
      status: 'normal',
    },
  ];
  let checks = raw.length * 2;
  for (let k = 1; k <= full.length; k++) {
    checks += groups.length * 2;
    steps.push({
      title: `Chan's Phase 2: Tangent Wrap Step ${k}/${full.length}`,
      desc: `Binary-search right tangent on each of ${groups.length} mini-hulls (O(log m) each) and pick the most extreme CCW vertex.`,
      hull: full.slice(0, k + 1),
      groups,
      probe: [full[k - 1], full[k % full.length]],
      orientChecks: checks,
      status: k === full.length ? 'done' : 'push',
    });
  }
  steps[steps.length - 1] = {
    ...steps[steps.length - 1],
    hull: full,
    title: `Chan's Complete Hull (h = ${full.length}, m = ${m})`,
    desc: `If h ≤ m succeeds, total cost is O(n log h) via squaring schedule m = 2^(2^t).`,
  };
  return steps;
}

function computeDiameter(hull: Pt[]): { p: Pt; q: Pt; dist: number } | null {
  if (hull.length < 2) return null;
  let best = { p: hull[0], q: hull[1], dist: Math.hypot(hull[1].x - hull[0].x, hull[1].y - hull[0].y) };
  for (let i = 0; i < hull.length; i++) {
    for (let j = i + 1; j < hull.length; j++) {
      const d = Math.hypot(hull[j].x - hull[i].x, hull[j].y - hull[i].y);
      if (d > best.dist) best = { p: hull[i], q: hull[j], dist: d };
    }
  }
  return best;
}

function computeMinAreaBox(hull: Pt[]): { corners: Pt[]; area: number } | null {
  if (hull.length < 3) return null;
  let bestArea = Infinity;
  let bestCorners: Pt[] = [];
  for (let i = 0; i < hull.length; i++) {
    const a = hull[i];
    const b = hull[(i + 1) % hull.length];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy);
    if (len < 1e-9) continue;
    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy;
    const ny = ux;
    let minU = Infinity;
    let maxU = -Infinity;
    let minV = Infinity;
    let maxV = -Infinity;
    for (const p of hull) {
      const u = p.x * ux + p.y * uy;
      const v = p.x * nx + p.y * ny;
      if (u < minU) minU = u;
      if (u > maxU) maxU = u;
      if (v < minV) minV = v;
      if (v > maxV) maxV = v;
    }
    const area = (maxU - minU) * (maxV - minV);
    if (area < bestArea) {
      bestArea = area;
      bestCorners = [
        { x: minU * ux + minV * nx, y: minU * uy + minV * ny },
        { x: maxU * ux + minV * nx, y: maxU * uy + minV * ny },
        { x: maxU * ux + maxV * nx, y: maxU * uy + maxV * ny },
        { x: minU * ux + maxV * nx, y: minU * uy + maxV * ny },
      ];
    }
  }
  return { corners: bestCorners, area: bestArea };
}

export function ConvexHullCalipersLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetKey, setPresetKey] = useState<string>('cloud');
  const [points, setPoints] = useState<Pt[]>(PRESETS.cloud.pts);
  const [algo, setAlgo] = useState<HullAlgo>('monotone');
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(false);
  const [showCalipers, setShowCalipers] = useState<boolean>(true);

  const steps = useMemo(() => {
    if (points.length < 3) return [];
    if (algo === 'monotone') return buildMonotoneSteps(points);
    if (algo === 'graham') return buildGrahamSteps(points);
    if (algo === 'jarvis') return buildJarvisSteps(points);
    return buildChanSteps(points);
  }, [points, algo]);

  const safeIdx = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const current = steps[safeIdx];
  const finalHull = useMemo(() => quickHullSet(points), [points]);
  const diameter = useMemo(() => computeDiameter(finalHull), [finalHull]);
  const minBox = useMemo(() => computeMinAreaBox(finalHull), [finalHull]);

  useEffect(() => {
    if (!playing || reducedMotion) return;
    if (safeIdx >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStepIdx((i) => Math.min(steps.length - 1, i + 1)), 650);
    return () => window.clearTimeout(timer);
  }, [playing, safeIdx, steps.length, reducedMotion]);

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (points.length >= 24) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 410);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 250);
    if (x < 18 || x > 392 || y < 18 || y > 232) return;
    setPoints((prev) => [...prev, { x, y }]);
    setStepIdx(0);
    setPlaying(false);
  };

  return (
    <CustomLab
      title="2D Convex Hull & Rotating Calipers Lab"
      badge="Interactive"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${showCalipers ? 'active' : ''}`}
            onClick={() => setShowCalipers((v) => !v)}
          >
            <Maximize2 size={13} /> Calipers
          </button>
          <button
            type="button"
            className="step-btn"
            disabled={safeIdx === 0}
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.max(0, i - 1));
            }}
          >
            <ChevronLeft size={13} /> Prev
          </button>
          <button
            type="button"
            className="step-btn primary"
            onClick={() => {
              if (safeIdx >= steps.length - 1) setStepIdx(0);
              setPlaying((v) => !v);
            }}
          >
            {playing ? <Pause size={13} /> : <Play size={13} />} {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            className="step-btn"
            disabled={safeIdx >= steps.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.min(steps.length - 1, i + 1));
            }}
          >
            Next <ChevronRight size={13} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setPoints(PRESETS[presetKey].pts);
              setStepIdx(0);
              setPlaying(false);
            }}
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
        <div className="step-pills">
          {([
            ['monotone', 'Andrew Monotone'],
            ['graham', 'Graham Scan'],
            ['jarvis', 'Jarvis March'],
            ['chan', "Chan's O(n log h)"],
          ] as [HullAlgo, string][]).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              className={`step-pill ${algo === k ? 'active' : ''}`}
              onClick={() => {
                setAlgo(k);
                setStepIdx(0);
                setPlaying(false);
              }}
            >
              {lbl}
            </button>
          ))}
        </div>
        <div className="step-pills">
          {Object.entries(PRESETS).map(([k, p]) => (
            <button
              key={k}
              type="button"
              className={`step-pill ${presetKey === k ? 'active' : ''}`}
              onClick={() => {
                setPresetKey(k);
                setPoints(p.pts);
                setStepIdx(0);
                setPlaying(false);
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ padding: '0.5rem' }}>
          <svg
            viewBox="0 0 410 250"
            onClick={handleSvgClick}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              background: 'var(--bg-subtle)',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              cursor: 'crosshair',
            }}
            role="img"
            aria-label="Interactive convex hull and rotating calipers canvas"
          >
            {/* Chan mini-hulls */}
            {current?.groups?.map((g, gi) => (
              <polygon
                key={gi}
                points={g.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="var(--purple-soft)"
                stroke="var(--purple)"
                strokeWidth="1.25"
                strokeDasharray="3 2"
                opacity="0.7"
              />
            ))}

            {/* Min-area bounding box (Rotating Calipers) */}
            {showCalipers && minBox && (
              <polygon
                points={minBox.corners.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke="var(--teal)"
                strokeWidth="1.6"
                strokeDasharray="5 3"
              />
            )}

            {/* Active hull polyline or closed polygon */}
            {current && current.hull.length >= 2 && (
              current.status === 'done' ? (
                <polygon
                  points={current.hull.map((p) => `${p.x},${p.y}`).join(' ')}
                  fill="var(--accent-soft)"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                />
              ) : (
                <polyline
                  points={current.hull.map((p) => `${p.x},${p.y}`).join(' ')}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                />
              )
            )}

            {/* Diameter segment */}
            {showCalipers && diameter && (
              <line
                x1={diameter.p.x}
                y1={diameter.p.y}
                x2={diameter.q.x}
                y2={diameter.q.y}
                stroke="var(--warn)"
                strokeWidth="2"
                strokeDasharray="4 2"
              />
            )}

            {/* Probe segment */}
            {current?.probe && (
              <line
                x1={current.probe[0].x}
                y1={current.probe[0].y}
                x2={current.probe[1].x}
                y2={current.probe[1].y}
                stroke={current.status === 'pop' ? 'var(--danger)' : 'var(--ok)'}
                strokeWidth="2"
                strokeDasharray="4 3"
              />
            )}

            {/* Points */}
            {points.map((p, i) => {
              const isRejected = current?.rejected?.includes(p);
              const inHull = current?.hull.includes(p);
              return (
                <circle
                  key={`${i}-${p.x}-${p.y}`}
                  cx={p.x}
                  cy={p.y}
                  r={isRejected ? 6 : inHull ? 5 : 3.8}
                  fill={isRejected ? 'var(--danger)' : inHull ? 'var(--accent)' : 'var(--text-muted)'}
                  stroke="var(--bg-elevated)"
                  strokeWidth="1.5"
                />
              );
            })}
            <text x="12" y="242" fontSize="10" fill="var(--text-faint)" fontFamily="var(--font-mono)">
              Click canvas to add point (max 24)
            </text>
          </svg>
        </div>

        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div className="panel-box-title">
            Step {safeIdx + 1} / {steps.length}
          </div>
          <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text)' }}>
            {current?.title}
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            {current?.desc}
          </div>
          <div className="kv-list" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.55rem' }}>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Input size (n) / Hull size (h)</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>n = {points.length}, h = {finalHull.length}</strong>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>orient2d checks so far</span>
              <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>{current?.orientChecks ?? 0}</strong>
            </div>
            {diameter && (
              <div className="kv-row">
                <span style={{ color: 'var(--warn)' }}>Hull Diameter (dashed amber)</span>
                <strong style={{ fontFamily: 'var(--font-mono)' }}>{diameter.dist.toFixed(1)} px</strong>
              </div>
            )}
            {minBox && (
              <div className="kv-row">
                <span style={{ color: 'var(--teal)' }}>Min-Area Box (dashed teal)</span>
                <strong style={{ fontFamily: 'var(--font-mono)' }}>{Math.round(minBox.area).toLocaleString()} px²</strong>
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
