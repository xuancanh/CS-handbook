import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, Pause, RotateCcw, StepForward, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type HeuristicMode = 'zero' | 'consistent' | 'inconsistent' | 'inadmissible';

interface NodeDef {
  id: string;
  x: number;
  y: number;
  hStar: number;
  role?: string;
}

interface EdgeDef {
  u: string;
  v: string;
  cost: number;
}

const NODES: NodeDef[] = [
  { id: 'S', x: 56, y: 126, hStar: 7, role: 'Start' },
  { id: 'A', x: 175, y: 50, hStar: 7 },
  { id: 'B', x: 175, y: 202, hStar: 5 },
  { id: 'C', x: 295, y: 126, hStar: 4 },
  { id: 'D', x: 392, y: 126, hStar: 2 },
  { id: 'G', x: 482, y: 126, hStar: 0, role: 'Goal' },
];

const EDGES: EdgeDef[] = [
  { u: 'S', v: 'A', cost: 1 },
  { u: 'S', v: 'B', cost: 2 },
  { u: 'A', v: 'C', cost: 3 },
  { u: 'B', v: 'C', cost: 1 },
  { u: 'C', v: 'D', cost: 2 },
  { u: 'D', v: 'G', cost: 2 },
];

const HEURISTICS: Record<HeuristicMode, { label: string; values: Record<string, number>; desc: string }> = {
  zero: {
    label: 'Zero (Dijkstra / UCS)',
    values: { S: 0, A: 0, B: 0, C: 0, D: 0, G: 0 },
    desc: 'h(n)=0 everywhere: admissible & consistent, zero guidance.',
  },
  consistent: {
    label: 'Admissible & Consistent',
    values: { S: 6, A: 5, B: 5, C: 4, D: 2, G: 0 },
    desc: 'h <= h* and h(u) <= c(u,v) + h(v) on all edges. Optimal on 1st pop!',
  },
  inconsistent: {
    label: 'Admissible, Inconsistent',
    values: { S: 6, A: 1, B: 4, C: 1, D: 2, G: 0 },
    desc: 'h <= h*, BUT h(B)=4 > c(B,C)+h(C)=2! Closes C early at g=4.',
  },
  inadmissible: {
    label: 'Inadmissible (Overestimates B)',
    values: { S: 6, A: 1, B: 9, C: 1, D: 1, G: 0 },
    desc: 'h(B)=9 > h*(B)=5! Prunes optimal path through B, returns g=8.',
  },
};

interface OpenEntry {
  node: string;
  g: number;
  h: number;
  f: number;
  path: string[];
}

interface TraceFrame {
  step: number;
  activeNode: string | null;
  open: OpenEntry[];
  closed: Record<string, number>;
  expandedCount: number;
  reopenedCount: number;
  fPopped: number | null;
  status: 'running' | 'optimal' | 'suboptimal';
  banner: string;
  goalPath: string[] | null;
  goalCost: number | null;
}

function buildAstarTrace(
  mode: HeuristicMode,
  weight: number,
  allowReopen: boolean
): TraceFrame[] {
  const hMap = HEURISTICS[mode].values;
  const fScore = (node: string, g: number) => Number((g + weight * hMap[node]).toFixed(2));

  let open: OpenEntry[] = [
    { node: 'S', g: 0, h: hMap.S, f: fScore('S', 0), path: ['S'] },
  ];
  const closed: Record<string, number> = {};
  const bestG: Record<string, number> = { S: 0 };
  const frames: TraceFrame[] = [];
  let expandedCount = 0;
  let reopenedCount = 0;

  frames.push({
    step: 0,
    activeNode: null,
    open: [...open],
    closed: {},
    expandedCount: 0,
    reopenedCount: 0,
    fPopped: null,
    status: 'running',
    banner: `Init f(n) = g(n) + ${weight.toFixed(1)}·h(n). Start S has g=0, h=${hMap.S}, f=${fScore('S', 0)}.`,
    goalPath: null,
    goalCost: null,
  });

  while (open.length > 0 && frames.length < 30) {
    open.sort((a, b) => a.f - b.f || a.h - b.h || a.node.localeCompare(b.node));
    const curr = open.shift()!;

    // If stale entry in open after an improvement, skip
    if (bestG[curr.node] !== undefined && curr.g > bestG[curr.node]) {
      continue;
    }

    const wasClosed = closed[curr.node] !== undefined;
    if (wasClosed) {
      if (!allowReopen || curr.g >= closed[curr.node]) continue;
      reopenedCount++;
    }

    closed[curr.node] = curr.g;
    expandedCount++;

    if (curr.node === 'G') {
      const isOpt = curr.g === 7;
      frames.push({
        step: frames.length,
        activeNode: 'G',
        open: [...open],
        closed: { ...closed },
        expandedCount,
        reopenedCount,
        fPopped: curr.f,
        status: isOpt ? 'optimal' : 'suboptimal',
        banner: isOpt
          ? `Goal G popped! Optimal path ${curr.path.join(' → ')} with cost g=${curr.g}.`
          : `Goal G popped with SUBOPTIMAL cost g=${curr.g} (optimal is 7)! Path: ${curr.path.join(' → ')}.`,
        goalPath: curr.path,
        goalCost: curr.g,
      });
      break;
    }

    const relaxed: string[] = [];
    const skippedClosed: string[] = [];
    for (const e of EDGES) {
      if (e.u !== curr.node) continue;
      const nb = e.v;
      const candG = curr.g + e.cost;

      if (closed[nb] !== undefined) {
        if (allowReopen && candG < closed[nb]) {
          delete closed[nb];
          bestG[nb] = candG;
          open = open.filter((x) => x.node !== nb);
          open.push({
            node: nb,
            g: candG,
            h: hMap[nb],
            f: fScore(nb, candG),
            path: [...curr.path, nb],
          });
          relaxed.push(`REOPEN ${nb}(g=${candG},f=${fScore(nb, candG)})`);
        } else {
          skippedClosed.push(`${nb}(g=${candG}<closed:${closed[nb]} blocked!)`);
        }
        continue;
      }

      if (bestG[nb] === undefined || candG < bestG[nb]) {
        bestG[nb] = candG;
        open = open.filter((x) => x.node !== nb);
        open.push({
          node: nb,
          g: candG,
          h: hMap[nb],
          f: fScore(nb, candG),
          path: [...curr.path, nb],
        });
        relaxed.push(`${nb}(g=${candG},f=${fScore(nb, candG)})`);
      }
    }

    open.sort((a, b) => a.f - b.f || a.h - b.h || a.node.localeCompare(b.node));
    const notes: string[] = [];
    if (relaxed.length) notes.push(`Push/Update: ${relaxed.join(', ')}`);
    if (skippedClosed.length) notes.push(`Closed-set trap: ${skippedClosed.join(', ')}`);

    frames.push({
      step: frames.length,
      activeNode: curr.node,
      open: [...open],
      closed: { ...closed },
      expandedCount,
      reopenedCount,
      fPopped: curr.f,
      status: 'running',
      banner: `${wasClosed ? 'Re-expand' : 'Pop'} ${curr.node} (g=${curr.g}, f=${curr.f}). ${notes.join(' · ') || 'No updates.'}`,
      goalPath: null,
      goalCost: null,
    });
  }

  return frames;
}

export function AstarHeuristicAdmissibilityLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<HeuristicMode>('inconsistent');
  const [weight, setWeight] = useState(1.0);
  const [allowReopen, setAllowReopen] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const trace = useMemo(
    () => buildAstarTrace(mode, weight, allowReopen),
    [mode, weight, allowReopen]
  );
  const frame = trace[Math.min(stepIdx, trace.length - 1)];
  const hMap = HEURISTICS[mode].values;

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [mode, weight, allowReopen]);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= trace.length - 1) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => setStepIdx((s) => Math.min(trace.length - 1, s + 1)), 900);
    return () => window.clearTimeout(t);
  }, [playing, stepIdx, trace.length]);

  useEffect(() => {
    if (reducedMotion || !svgRef.current || !frame.activeNode) return;
    const el = svgRef.current.querySelector(`[data-node="${frame.activeNode}"]`);
    if (el) {
      gsap.fromTo(
        el,
        { scale: 0.9, transformOrigin: 'center center' },
        { scale: 1, duration: 0.28, ease: 'back.out(1.7)' }
      );
    }
  }, [frame.activeNode, stepIdx, reducedMotion]);

  const openSet = new Set(frame.open.map((o) => o.node));
  const goalEdgeKeys = new Set<string>();
  if (frame.goalPath) {
    for (let i = 0; i < frame.goalPath.length - 1; i++) {
      goalEdgeKeys.add(`${frame.goalPath[i]}-${frame.goalPath[i + 1]}`);
    }
  }

  return (
    <CustomLab
      title="A* Admissibility, Consistency & Weighted Frontier Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className="step-btn" onClick={() => setPlaying((p) => !p)}>
            {playing ? <Pause size={13} /> : <Play size={13} />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            className="step-btn primary"
            disabled={stepIdx >= trace.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(trace.length - 1, s + 1));
            }}
          >
            <StepForward size={13} /> Step
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {/* Heuristic presets */}
      <div className="step-pills">
        {(Object.keys(HEURISTICS) as HeuristicMode[]).map((k) => (
          <button
            key={k}
            type="button"
            className={`step-pill ${mode === k ? 'active' : ''}`}
            onClick={() => setMode(k)}
          >
            {HEURISTICS[k].label}
          </button>
        ))}
      </div>

      {/* Controls row: weight slider + closed-set reopen toggle */}
      <div className="lab-grid-2" style={{ alignItems: 'center' }}>
        <div className="slider-control">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>
              Heuristic Weight <strong className="mono">w</strong> (Weighted A* when w &gt; 1)
            </span>
            <strong className="mono">{weight.toFixed(1)}</strong>
          </div>
          <input
            type="range"
            min={1}
            max={2.5}
            step={0.5}
            value={weight}
            onChange={(e) => setWeight(parseFloat(e.target.value))}
          />
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${allowReopen ? 'active' : ''}`}
            onClick={() => setAllowReopen((v) => !v)}
          >
            Re-open Closed on Better g: {allowReopen ? 'ON (Safe)' : 'OFF (1-Pop Closed Set)'}
          </button>
        </div>
      </div>

      {/* Status banner */}
      <div
        className={`lab-banner ${
          frame.status === 'optimal'
            ? 'lab-banner--ok'
            : frame.status === 'suboptimal'
            ? 'lab-banner--danger'
            : ''
        }`}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.83rem' }}>
          {frame.status === 'suboptimal' && <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />}
          {frame.status === 'optimal' && <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />}
          <span>{frame.banner}</span>
        </div>
        <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          Step {stepIdx + 1}/{trace.length}
        </span>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ padding: '0.6rem' }}>
          <div className="panel-box-title">Directed Search Graph (Optimal Cost = 7)</div>
          <svg
            ref={svgRef}
            viewBox="0 0 540 248"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Directed A* graph showing heuristic h(n) and true remaining cost h*(n) at each node"
          >
            <defs>
              <marker id="astarArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
              </marker>
              <marker id="astarArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="astarArrWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            {EDGES.map((e) => {
              const nu = NODES.find((n) => n.id === e.u)!;
              const nv = NODES.find((n) => n.id === e.v)!;
              const dx = nv.x - nu.x;
              const dy = nv.y - nu.y;
              const len = Math.hypot(dx, dy);
              const r = 22;
              const x1 = nu.x + (dx / len) * r;
              const y1 = nu.y + (dy / len) * r;
              const x2 = nv.x - (dx / len) * (r + 3);
              const y2 = nv.y - (dy / len) * (r + 3);
              const isGoalEdge = goalEdgeKeys.has(`${e.u}-${e.v}`);
              const isOpt = frame.goalCost === 7;
              const mx = (nu.x + nv.x) / 2;
              const my = (nu.y + nv.y) / 2;
              const inconsistentEdge = hMap[e.u] > e.cost + hMap[e.v];

              return (
                <g key={`${e.u}-${e.v}`}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={
                      isGoalEdge
                        ? isOpt
                          ? 'var(--ok)'
                          : 'var(--danger)'
                        : inconsistentEdge
                        ? 'var(--warn)'
                        : 'var(--border-strong)'
                    }
                    strokeWidth={isGoalEdge ? 3.2 : inconsistentEdge ? 2.4 : 1.8}
                    strokeDasharray={inconsistentEdge && !isGoalEdge ? '5 3' : undefined}
                    markerEnd={
                      isGoalEdge
                        ? isOpt
                          ? 'url(#astarArrOk)'
                          : 'url(#astarArrWarn)'
                        : 'url(#astarArr)'
                    }
                  />
                  <rect
                    x={mx - 11}
                    y={my - 9}
                    width={22}
                    height={18}
                    rx={4}
                    fill="var(--bg-elevated)"
                    stroke={inconsistentEdge ? 'var(--warn)' : 'var(--border)'}
                  />
                  <text
                    x={mx}
                    y={my + 4}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {e.cost}
                  </text>
                </g>
              );
            })}

            {NODES.map((n) => {
              const isActive = frame.activeNode === n.id;
              const isClosed = frame.closed[n.id] !== undefined;
              const isOpen = openSet.has(n.id);
              const overestimates = hMap[n.id] > n.hStar;

              let fill = 'var(--bg-elevated)';
              let stroke = 'var(--border-strong)';
              let fg = 'var(--text)';
              if (isActive) {
                fill = 'var(--accent-soft)';
                stroke = 'var(--accent)';
                fg = 'var(--accent)';
              } else if (isClosed) {
                fill = 'var(--ok-soft)';
                stroke = 'var(--ok)';
                fg = 'var(--ok)';
              } else if (isOpen) {
                fill = 'var(--warn-soft)';
                stroke = 'var(--warn)';
                fg = 'var(--warn)';
              }

              return (
                <g key={n.id} data-node={n.id}>
                  <circle cx={n.x} cy={n.y} r={20} fill={fill} stroke={stroke} strokeWidth={isActive ? 3 : 2} />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={fg}
                  >
                    {n.id}
                  </text>
                  <text
                    x={n.x}
                    y={n.y - 25}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={overestimates ? 'var(--danger)' : 'var(--text-muted)'}
                  >
                    h={hMap[n.id]} (h*={n.hStar})
                  </text>
                </g>
              );
            })}
          </svg>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            {HEURISTICS[mode].desc} Dashed orange edges violate consistency h(u) ≤ c(u,v)+h(v).
          </div>
        </div>

        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          <div className="panel-box-title" style={{ marginBottom: 0 }}>
            Open Priority Queue &amp; Metrics
          </div>
          <div className="kv-list" style={{ fontSize: '0.8rem' }}>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Expansions / Re-expansions</span>
              <strong className="mono">
                {frame.expandedCount} / {frame.reopenedCount}
              </strong>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Last Popped f(n)</span>
              <strong className="mono">{frame.fPopped !== null ? frame.fPopped : '—'}</strong>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Closed g(n) Table</span>
              <span className="mono">
                {Object.keys(frame.closed).length
                  ? Object.entries(frame.closed)
                      .map(([k, v]) => `${k}:${v}`)
                      .join(', ')
                  : '∅'}
              </span>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.45rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 650, color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
              Open Set ordered by f = g + {weight.toFixed(1)}·h
            </div>
            {frame.open.length === 0 ? (
              <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-faint)' }}>[ empty ]</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {frame.open.map((entry, idx) => (
                  <div
                    key={`${entry.node}-${idx}`}
                    className="mono"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.74rem',
                      padding: '0.22rem 0.45rem',
                      borderRadius: 4,
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <span>{entry.path.join('→')}</span>
                    <span style={{ color: 'var(--accent)', fontWeight: 700 }}>
                      g={entry.g} h={entry.h} f={entry.f}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
