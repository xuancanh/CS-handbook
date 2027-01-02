import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sparkles, GitBranch } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type PlannerMode = 'rrt' | 'rrt_connect' | 'rrt_star';

interface Pt {
  x: number;
  y: number;
}

interface Node {
  x: number;
  y: number;
  parent: number;
  cost: number;
  tree: 0 | 1; // 0 = start tree, 1 = goal tree (RRT-Connect)
}

interface ObstacleRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

const WORLD_W = 520;
const WORLD_H = 300;
const START: Pt = { x: 48, y: 245 };
const GOAL: Pt = { x: 468, y: 55 };

const RAW_OBSTACLES: ObstacleRect[] = [
  { x: 145, y: 40, w: 36, h: 165 },
  { x: 258, y: 95, w: 38, h: 168 },
  { x: 356, y: 36, w: 34, h: 145 },
];

function dist(a: Pt, b: Pt): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function pointInExpandedObs(p: Pt, inflate: number): boolean {
  if (p.x < inflate || p.x > WORLD_W - inflate || p.y < inflate || p.y > WORLD_H - inflate) {
    return true;
  }
  for (const r of RAW_OBSTACLES) {
    if (
      p.x >= r.x - inflate &&
      p.x <= r.x + r.w + inflate &&
      p.y >= r.y - inflate &&
      p.y <= r.y + r.h + inflate
    ) {
      return true;
    }
  }
  return false;
}

function segmentFree(a: Pt, b: Pt, inflate: number, checksRef: { count: number }): boolean {
  const length = dist(a, b);
  const steps = Math.max(2, Math.ceil(length / 7));
  for (let i = 0; i <= steps; i++) {
    checksRef.count += 1;
    const t = i / steps;
    const p = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    if (pointInExpandedObs(p, inflate)) return false;
  }
  return true;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function steer(from: Pt, to: Pt, stepSize: number): Pt {
  const d = dist(from, to);
  if (d <= stepSize) return { x: to.x, y: to.y };
  return {
    x: from.x + ((to.x - from.x) / d) * stepSize,
    y: from.y + ((to.y - from.y) / d) * stepSize,
  };
}

function runPlanner(
  mode: PlannerMode,
  stepSize: number,
  goalBias: number,
  robotRadius: number,
  maxIters: number,
  seed: number,
  smoothPath: boolean
) {
  const rng = mulberry32(seed);
  const checksRef = { count: 0 };
  const nodes: Node[] = [{ x: START.x, y: START.y, parent: -1, cost: 0, tree: 0 }];
  if (mode === 'rrt_connect') {
    nodes.push({ x: GOAL.x, y: GOAL.y, parent: -1, cost: 0, tree: 1 });
  }

  let goalIdx = -1;
  let connectPair: [number, number] | null = null;
  let rewires = 0;

  const nearestInTree = (target: Pt, tree: 0 | 1): number => {
    let best = -1;
    let bestD = Infinity;
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i].tree !== tree) continue;
      const d = dist(nodes[i], target);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    return best;
  };

  const rewireRadius = Math.max(stepSize * 2.2, 58);

  for (let iter = 0; iter < maxIters; iter++) {
    const sampleGoal = mode !== 'rrt_connect' && rng() < goalBias;
    const qRand: Pt = sampleGoal
      ? { x: GOAL.x, y: GOAL.y }
      : {
          x: robotRadius + rng() * (WORLD_W - 2 * robotRadius),
          y: robotRadius + rng() * (WORLD_H - 2 * robotRadius),
        };

    if (mode === 'rrt_connect') {
      const activeTree: 0 | 1 = iter % 2 === 0 ? 0 : 1;
      const otherTree: 0 | 1 = activeTree === 0 ? 1 : 0;
      const nIdx = nearestInTree(qRand, activeTree);
      if (nIdx < 0) continue;
      const qNew = steer(nodes[nIdx], qRand, stepSize);
      if (!segmentFree(nodes[nIdx], qNew, robotRadius, checksRef)) continue;
      const newIdx = nodes.length;
      nodes.push({
        x: qNew.x,
        y: qNew.y,
        parent: nIdx,
        cost: nodes[nIdx].cost + dist(nodes[nIdx], qNew),
        tree: activeTree,
      });

      const oIdx = nearestInTree(qNew, otherTree);
      if (oIdx >= 0) {
        const qConnect = steer(nodes[oIdx], qNew, stepSize);
        if (segmentFree(nodes[oIdx], qConnect, robotRadius, checksRef)) {
          const cIdx = nodes.length;
          nodes.push({
            x: qConnect.x,
            y: qConnect.y,
            parent: oIdx,
            cost: nodes[oIdx].cost + dist(nodes[oIdx], qConnect),
            tree: otherTree,
          });
          if (dist(qConnect, qNew) < stepSize * 0.55) {
            connectPair = activeTree === 0 ? [newIdx, cIdx] : [cIdx, newIdx];
            break;
          }
        }
      }
      continue;
    }

    const nIdx = nearestInTree(qRand, 0);
    if (nIdx < 0) continue;
    const qNew = steer(nodes[nIdx], qRand, stepSize);
    if (!segmentFree(nodes[nIdx], qNew, robotRadius, checksRef)) continue;

    let bestParent = nIdx;
    let bestCost = nodes[nIdx].cost + dist(nodes[nIdx], qNew);
    const nearIdxs: number[] = [];

    if (mode === 'rrt_star') {
      for (let i = 0; i < nodes.length; i++) {
        const d = dist(nodes[i], qNew);
        if (d <= rewireRadius) {
          nearIdxs.push(i);
          const cand = nodes[i].cost + d;
          if (cand < bestCost && segmentFree(nodes[i], qNew, robotRadius, checksRef)) {
            bestCost = cand;
            bestParent = i;
          }
        }
      }
    }

    const newIdx = nodes.length;
    nodes.push({ x: qNew.x, y: qNew.y, parent: bestParent, cost: bestCost, tree: 0 });

    if (mode === 'rrt_star') {
      for (const j of nearIdxs) {
        if (j === bestParent) continue;
        const cand = bestCost + dist(qNew, nodes[j]);
        if (cand + 1e-4 < nodes[j].cost && segmentFree(qNew, nodes[j], robotRadius, checksRef)) {
          nodes[j].parent = newIdx;
          nodes[j].cost = cand;
          rewires += 1;
        }
      }
    }

    if (dist(qNew, GOAL) <= stepSize * 1.15 && segmentFree(qNew, GOAL, robotRadius, checksRef)) {
      if (goalIdx === -1) {
        goalIdx = nodes.length;
        nodes.push({
          x: GOAL.x,
          y: GOAL.y,
          parent: newIdx,
          cost: bestCost + dist(qNew, GOAL),
          tree: 0,
        });
        if (mode === 'rrt') break;
      } else if (mode === 'rrt_star') {
        const candGoal = bestCost + dist(qNew, GOAL);
        if (candGoal < nodes[goalIdx].cost) {
          nodes[goalIdx].parent = newIdx;
          nodes[goalIdx].cost = candGoal;
          rewires += 1;
        }
      }
    }
  }

  let path: Pt[] = [];
  if (mode === 'rrt_connect' && connectPair) {
    const left: Pt[] = [];
    let cur = connectPair[0];
    while (cur !== -1) {
      left.push({ x: nodes[cur].x, y: nodes[cur].y });
      cur = nodes[cur].parent;
    }
    left.reverse();
    const right: Pt[] = [];
    cur = connectPair[1];
    while (cur !== -1) {
      right.push({ x: nodes[cur].x, y: nodes[cur].y });
      cur = nodes[cur].parent;
    }
    path = [...left, ...right];
  } else if (goalIdx !== -1) {
    let cur = goalIdx;
    let guard = 0;
    while (cur !== -1 && guard < nodes.length + 5) {
      path.push({ x: nodes[cur].x, y: nodes[cur].y });
      cur = nodes[cur].parent;
      guard += 1;
    }
    path.reverse();
  }

  const rawLength = path.reduce((acc, p, i) => (i === 0 ? 0 : acc + dist(path[i - 1], p)), 0);

  let finalPath = path;
  if (smoothPath && path.length > 2) {
    const shortcut = [...path];
    for (let s = 0; s < 40 && shortcut.length > 2; s++) {
      const i = Math.floor(rng() * (shortcut.length - 2));
      const j = i + 2 + Math.floor(rng() * (shortcut.length - i - 2));
      if (j < shortcut.length && segmentFree(shortcut[i], shortcut[j], robotRadius, checksRef)) {
        shortcut.splice(i + 1, j - i - 1);
      }
    }
    finalPath = shortcut;
  }

  const finalLength = finalPath.reduce((acc, p, i) => (i === 0 ? 0 : acc + dist(finalPath[i - 1], p)), 0);

  return {
    nodes,
    path: finalPath,
    rawLength,
    finalLength,
    found: path.length > 1,
    checks: checksRef.count,
    rewires,
  };
}

export function CspaceRrtStarPlanningLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<PlannerMode>('rrt_star');
  const [stepSize, setStepSize] = useState(28);
  const [goalBias, setGoalBias] = useState(0.12);
  const [robotRadius, setRobotRadius] = useState(14);
  const [maxIters, setMaxIters] = useState(260);
  const [seed, setSeed] = useState(42);
  const [smoothPath, setSmoothPath] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9999);
  const timerRef = useRef<number | null>(null);

  const result = useMemo(
    () => runPlanner(mode, stepSize, goalBias, robotRadius, maxIters, seed, smoothPath),
    [mode, stepSize, goalBias, robotRadius, maxIters, seed, smoothPath]
  );

  useEffect(() => {
    if (!playing) {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      timerRef.current = null;
      return;
    }
    if (reducedMotion) {
      setVisibleCount(result.nodes.length);
      setPlaying(false);
      return;
    }
    timerRef.current = window.setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= result.nodes.length) {
          setPlaying(false);
          return result.nodes.length;
        }
        return prev + Math.max(2, Math.ceil(result.nodes.length / 45));
      });
    }, 35);
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [playing, result.nodes.length, reducedMotion]);

  const handleAnimate = () => {
    if (reducedMotion) {
      setVisibleCount(result.nodes.length);
      setPlaying(false);
      return;
    }
    if (playing) {
      setPlaying(false);
    } else {
      setVisibleCount(2);
      setPlaying(true);
    }
  };

  const shownNodes = Math.min(visibleCount, result.nodes.length);
  const showPath = result.found && shownNodes >= result.nodes.length;
  const pathPoints = result.path.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const straightDist = dist(START, GOAL);

  return (
    <CustomLab
      title="2D C-Space Inflation & RRT / RRT-Connect / RRT* Explorer"
      badge="Interactive Lab"
      actions={
        <>
          <button type="button" className="step-btn" onClick={handleAnimate}>
            {playing ? <Pause size={13} /> : <Play size={13} />}
            {playing ? 'Pause' : 'Replay Growth'}
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setSeed((s) => s + 17);
              setVisibleCount(9999);
              setPlaying(false);
            }}
          >
            <Sparkles size={13} /> Resample
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setMode('rrt_star');
              setStepSize(28);
              setGoalBias(0.12);
              setRobotRadius(14);
              setMaxIters(260);
              setSmoothPath(false);
              setSeed(42);
              setVisibleCount(9999);
              setPlaying(false);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div className="lab-grid-2" style={{ alignItems: 'start' }}>
        <div className="panel-box" style={{ padding: '0.65rem' }}>
          <svg
            viewBox={`0 0 ${WORLD_W} ${WORLD_H}`}
            style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 8, background: 'var(--bg-subtle)' }}
            role="img"
            aria-label="2D configuration space with Minkowski-inflated obstacles and sampling-based motion planning tree"
          >
            {/* Grid */}
            {[100, 200, 300, 400].map((gx) => (
              <line key={gx} x1={gx} y1={0} x2={gx} y2={WORLD_H} stroke="var(--border)" strokeDasharray="3 4" />
            ))}
            {[60, 120, 180, 240].map((gy) => (
              <line key={gy} x1={0} y1={gy} x2={WORLD_W} y2={gy} stroke="var(--border)" strokeDasharray="3 4" />
            ))}

            {/* Boundary C_obs strip */}
            <rect
              x={0}
              y={0}
              width={WORLD_W}
              height={WORLD_H}
              fill="none"
              stroke="var(--warn)"
              strokeWidth={robotRadius * 2}
              strokeOpacity="0.16"
            />

            {/* Minkowski-inflated C_obs */}
            {RAW_OBSTACLES.map((r, i) => (
              <g key={i}>
                <rect
                  x={r.x - robotRadius}
                  y={r.y - robotRadius}
                  width={r.w + robotRadius * 2}
                  height={r.h + robotRadius * 2}
                  rx={robotRadius}
                  fill="var(--danger-soft)"
                  stroke="var(--danger)"
                  strokeDasharray="4 3"
                  strokeWidth="1.2"
                />
                <rect
                  x={r.x}
                  y={r.y}
                  width={r.w}
                  height={r.h}
                  rx={3}
                  fill="var(--danger)"
                  fillOpacity="0.32"
                  stroke="var(--danger)"
                  strokeWidth="1.4"
                />
              </g>
            ))}

            {/* Tree edges */}
            {result.nodes.slice(0, shownNodes).map((n, idx) => {
              if (n.parent < 0) return null;
              const p = result.nodes[n.parent];
              return (
                <line
                  key={idx}
                  x1={p.x}
                  y1={p.y}
                  x2={n.x}
                  y2={n.y}
                  stroke={n.tree === 0 ? 'var(--accent)' : 'var(--purple)'}
                  strokeOpacity={0.55}
                  strokeWidth={1.3}
                />
              );
            })}

            {/* Solution path */}
            {showPath && (
              <polyline
                points={pathPoints}
                fill="none"
                stroke="var(--ok)"
                strokeWidth={3.4}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Start & Goal with disk robot footprint */}
            <circle cx={START.x} cy={START.y} r={robotRadius} fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth={1.5} />
            <circle cx={START.x} cy={START.y} r={4.5} fill="var(--ok)" />
            <text x={START.x} y={START.y + robotRadius + 14} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
              q_start
            </text>

            <circle cx={GOAL.x} cy={GOAL.y} r={robotRadius} fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth={1.5} />
            <circle cx={GOAL.x} cy={GOAL.y} r={4.5} fill="var(--purple)" />
            <text x={GOAL.x} y={GOAL.y - robotRadius - 6} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
              q_goal
            </text>

            {/* Legend strip */}
            <rect x={10} y={10} width={220} height={24} rx={5} fill="var(--bg-elevated)" stroke="var(--border)" />
            <circle cx={22} cy={22} r={4} fill="var(--danger)" fillOpacity="0.45" stroke="var(--danger)" />
            <text x={31} y={26} fontSize="10" fill="var(--text-muted)">
              Workspace
            </text>
            <rect x={92} y={17} width={10} height={10} rx={2} fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="2 1" />
            <text x={107} y={26} fontSize="10" fill="var(--text-muted)">
              C_obs (inflated)
            </text>
          </svg>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
          <div className="panel-box">
            <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <GitBranch size={13} /> Planner Algorithm
            </div>
            <div className="step-pills">
              {(
                [
                  ['rrt', 'RRT'],
                  ['rrt_connect', 'RRT-Connect'],
                  ['rrt_star', 'RRT*'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${mode === id ? 'active' : ''}`}
                  onClick={() => {
                    setMode(id);
                    setVisibleCount(9999);
                    setPlaying(false);
                  }}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                className={`step-pill ${smoothPath ? 'active' : ''}`}
                onClick={() => setSmoothPath((v) => !v)}
              >
                Shortcut Smooth: {smoothPath ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <label style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Step size (extend limit)</span>
                <strong>{stepSize} px</strong>
              </span>
              <input
                type="range"
                min={16}
                max={48}
                step={2}
                value={stepSize}
                onChange={(e) => setStepSize(Number(e.target.value))}
              />
            </label>

            <label style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Robot disk radius r (Minkowski sum)</span>
                <strong>{robotRadius} px</strong>
              </span>
              <input
                type="range"
                min={6}
                max={26}
                step={2}
                value={robotRadius}
                onChange={(e) => setRobotRadius(Number(e.target.value))}
              />
            </label>

            <label style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Goal bias probability</span>
                <strong>{Math.round(goalBias * 100)}%</strong>
              </span>
              <input
                type="range"
                min={0.02}
                max={0.35}
                step={0.02}
                value={goalBias}
                onChange={(e) => setGoalBias(Number(e.target.value))}
              />
            </label>

            <label style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Iteration budget</span>
                <strong>{maxIters}</strong>
              </span>
              <input
                type="range"
                min={80}
                max={500}
                step={20}
                value={maxIters}
                onChange={(e) => setMaxIters(Number(e.target.value))}
              />
            </label>
          </div>

          <div className={`lab-banner ${result.found ? 'lab-banner--ok' : 'lab-banner--warn'}`}>
            <div style={{ fontSize: '0.8rem' }}>
              <strong>{result.found ? 'Collision-Free Path Found' : 'Budget Exhausted (Narrow Passage)'}</strong>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                Straight-line lower bound: {straightDist.toFixed(0)} px · Rewires: {result.rewires}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.7rem', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}>
              <span>N={result.nodes.length}</span>
              <span>Chk={result.checks}</span>
              <span>L={result.found ? `${result.finalLength.toFixed(0)}px` : '—'}</span>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
