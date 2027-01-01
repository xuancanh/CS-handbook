import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, Pause, RotateCcw, StepForward, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type AlgoId = 'bfs' | 'ucs' | 'dfs' | 'ids';

interface GraphNode {
  id: string;
  x: number;
  y: number;
  role?: string;
}

interface GraphEdge {
  u: string;
  v: string;
  cost: number;
}

const NODES: GraphNode[] = [
  { id: 'S', x: 64, y: 128, role: 'Start' },
  { id: 'A', x: 185, y: 52 },
  { id: 'C', x: 185, y: 204 },
  { id: 'B', x: 315, y: 52 },
  { id: 'D', x: 370, y: 138 },
  { id: 'G', x: 466, y: 196, role: 'Goal' },
];

const EDGES: GraphEdge[] = [
  { u: 'S', v: 'A', cost: 2 },
  { u: 'S', v: 'C', cost: 9 },
  { u: 'A', v: 'B', cost: 2 },
  { u: 'A', v: 'C', cost: 1 },
  { u: 'B', v: 'D', cost: 2 },
  { u: 'C', v: 'G', cost: 9 },
  { u: 'D', v: 'G', cost: 2 },
];

function getNeighbors(nodeId: string): { id: string; cost: number }[] {
  const out: { id: string; cost: number }[] = [];
  for (const e of EDGES) {
    if (e.u === nodeId) out.push({ id: e.v, cost: e.cost });
    else if (e.v === nodeId) out.push({ id: e.u, cost: e.cost });
  }
  return out.sort((a, b) => a.id.localeCompare(b.id));
}

interface FrontierItem {
  node: string;
  g: number;
  depth: number;
  path: string[];
}

interface TraceFrame {
  step: number;
  algo: AlgoId;
  activeNode: string | null;
  frontier: FrontierItem[];
  closed: string[];
  expandedCount: number;
  depthLimit?: number;
  status: 'running' | 'goal' | 'cycle_trap';
  banner: string;
  goalPath: string[] | null;
  goalCost: number | null;
}

function buildTrace(algo: AlgoId, dfsCycleCheck: boolean): TraceFrame[] {
  const frames: TraceFrame[] = [];
  let expandedCount = 0;

  if (algo === 'bfs') {
    const frontier: FrontierItem[] = [{ node: 'S', g: 0, depth: 0, path: ['S'] }];
    const reached = new Set<string>(['S']);
    const closed: string[] = [];

    frames.push({
      step: 0,
      algo,
      activeNode: null,
      frontier: [...frontier],
      closed: [],
      expandedCount: 0,
      status: 'running',
      banner: 'Init BFS FIFO queue with Start node S (g=0, depth=0). Reached = {S}.',
      goalPath: null,
      goalCost: null,
    });

    while (frontier.length > 0 && frames.length < 30) {
      const curr = frontier.shift()!;
      closed.push(curr.node);
      expandedCount++;

      if (curr.node === 'G') {
        frames.push({
          step: frames.length,
          algo,
          activeNode: 'G',
          frontier: [...frontier],
          closed: [...closed],
          expandedCount,
          status: 'goal',
          banner: `BFS pops G! Path ${curr.path.join(' -> ')} has 2 hops (shallowest depth) but cost g=${curr.g} (suboptimal vs. 8!).`,
          goalPath: curr.path,
          goalCost: curr.g,
        });
        break;
      }

      const added: string[] = [];
      for (const nb of getNeighbors(curr.node)) {
        if (!reached.has(nb.id)) {
          reached.add(nb.id);
          frontier.push({
            node: nb.id,
            g: curr.g + nb.cost,
            depth: curr.depth + 1,
            path: [...curr.path, nb.id],
          });
          added.push(`${nb.id}(g=${curr.g + nb.cost})`);
        }
      }

      frames.push({
        step: frames.length,
        algo,
        activeNode: curr.node,
        frontier: [...frontier],
        closed: [...closed],
        expandedCount,
        status: 'running',
        banner: `Pop ${curr.node} (depth ${curr.depth}). Enqueue unreached neighbors: ${added.length ? added.join(', ') : 'none'}.`,
        goalPath: null,
        goalCost: null,
      });
    }
    return frames;
  }

  if (algo === 'ucs') {
    let frontier: FrontierItem[] = [{ node: 'S', g: 0, depth: 0, path: ['S'] }];
    const bestG: Record<string, number> = { S: 0 };
    const closed: string[] = [];
    const closedSet = new Set<string>();

    frames.push({
      step: 0,
      algo,
      activeNode: null,
      frontier: [...frontier],
      closed: [],
      expandedCount: 0,
      status: 'running',
      banner: 'Init UCS min-heap priority queue ordered by cumulative path cost g(n).',
      goalPath: null,
      goalCost: null,
    });

    while (frontier.length > 0 && frames.length < 30) {
      frontier.sort((a, b) => a.g - b.g || a.node.localeCompare(b.node));
      const curr = frontier.shift()!;
      if (closedSet.has(curr.node)) continue;
      closedSet.add(curr.node);
      closed.push(curr.node);
      expandedCount++;

      if (curr.node === 'G') {
        frames.push({
          step: frames.length,
          algo,
          activeNode: 'G',
          frontier: [...frontier],
          closed: [...closed],
          expandedCount,
          status: 'goal',
          banner: `UCS pops G with g=${curr.g}! Optimal path ${curr.path.join(' -> ')} beats the earlier S->A->C->G candidate (g=12).`,
          goalPath: curr.path,
          goalCost: curr.g,
        });
        break;
      }

      const relaxed: string[] = [];
      for (const nb of getNeighbors(curr.node)) {
        if (closedSet.has(nb.id)) continue;
        const candG = curr.g + nb.cost;
        if (bestG[nb.id] === undefined || candG < bestG[nb.id]) {
          bestG[nb.id] = candG;
          frontier = frontier.filter((item) => item.node !== nb.id);
          frontier.push({
            node: nb.id,
            g: candG,
            depth: curr.depth + 1,
            path: [...curr.path, nb.id],
          });
          relaxed.push(`${nb.id}(g=${candG})`);
        }
      }

      frontier.sort((a, b) => a.g - b.g || a.node.localeCompare(b.node));
      frames.push({
        step: frames.length,
        algo,
        activeNode: curr.node,
        frontier: [...frontier],
        closed: [...closed],
        expandedCount,
        status: 'running',
        banner: `Pop lowest-g node ${curr.node} (g=${curr.g}). Relaxed: ${relaxed.length ? relaxed.join(', ') : 'none'}.`,
        goalPath: null,
        goalCost: null,
      });
    }
    return frames;
  }

  if (algo === 'dfs') {
    const stack: FrontierItem[] = [{ node: 'S', g: 0, depth: 0, path: ['S'] }];
    const visited = new Set<string>();
    const closed: string[] = [];

    frames.push({
      step: 0,
      algo,
      activeNode: null,
      frontier: [...stack],
      closed: [],
      expandedCount: 0,
      status: 'running',
      banner: dfsCycleCheck
        ? 'Init DFS LIFO stack with Graph-Search Visited Set enabled.'
        : 'Init DFS LIFO stack WITHOUT cycle detection (Tree Search mode — watch the loop!).',
      goalPath: null,
      goalCost: null,
    });

    while (stack.length > 0 && frames.length < 14) {
      const curr = stack.pop()!;
      if (dfsCycleCheck && visited.has(curr.node)) continue;
      if (dfsCycleCheck) visited.add(curr.node);
      closed.push(curr.node);
      expandedCount++;

      if (curr.node === 'G') {
        frames.push({
          step: frames.length,
          algo,
          activeNode: 'G',
          frontier: [...stack],
          closed: [...closed],
          expandedCount,
          status: 'goal',
          banner: `DFS pops G via ${curr.path.join(' -> ')} (cost g=${curr.g}, depth=${curr.depth}).`,
          goalPath: curr.path,
          goalCost: curr.g,
        });
        break;
      }

      const nbs = getNeighbors(curr.node).reverse(); // reverse so 'A' lands on top of LIFO stack
      const pushed: string[] = [];
      for (const nb of nbs) {
        if (dfsCycleCheck && visited.has(nb.id)) continue;
        stack.push({
          node: nb.id,
          g: curr.g + nb.cost,
          depth: curr.depth + 1,
          path: [...curr.path, nb.id],
        });
        pushed.push(nb.id);
      }

      const isCycleTrap = !dfsCycleCheck && frames.length >= 7;
      frames.push({
        step: frames.length,
        algo,
        activeNode: curr.node,
        frontier: [...stack],
        closed: [...closed],
        expandedCount,
        status: isCycleTrap ? 'cycle_trap' : 'running',
        banner: isCycleTrap
          ? `Infinite cycle trap! Without a closed set, Tree-Search DFS bounces ${curr.path.slice(-4).join(' -> ')} forever.`
          : `Pop ${curr.node} from stack top. Push neighbors (${pushed.join(', ') || 'none'}) onto stack top.`,
        goalPath: null,
        goalCost: null,
      });

      if (isCycleTrap) break;
    }
    return frames;
  }

  // IDS
  frames.push({
    step: 0,
    algo,
    activeNode: null,
    frontier: [{ node: 'S', g: 0, depth: 0, path: ['S'] }],
    closed: [],
    expandedCount: 0,
    depthLimit: 0,
    status: 'running',
    banner: 'Init Iterative Deepening Search (IDS): runs depth-limited DFS for L = 0, 1, 2...',
    goalPath: null,
    goalCost: null,
  });

  for (let limit = 0; limit <= 3; limit++) {
    const stack: FrontierItem[] = [{ node: 'S', g: 0, depth: 0, path: ['S'] }];
    const iterClosed: string[] = [];
    let found = false;

    while (stack.length > 0 && frames.length < 36) {
      const curr = stack.pop()!;
      iterClosed.push(curr.node);
      expandedCount++;

      if (curr.node === 'G') {
        frames.push({
          step: frames.length,
          algo,
          activeNode: 'G',
          frontier: [...stack],
          closed: [...iterClosed],
          expandedCount,
          depthLimit: limit,
          status: 'goal',
          banner: `IDS depth limit L=${limit} reaches G! Path ${curr.path.join(' -> ')} (2 hops, cost g=${curr.g}).`,
          goalPath: curr.path,
          goalCost: curr.g,
        });
        found = true;
        break;
      }

      if (curr.depth < limit) {
        const nbs = getNeighbors(curr.node).reverse();
        for (const nb of nbs) {
          if (!curr.path.includes(nb.id)) {
            stack.push({
              node: nb.id,
              g: curr.g + nb.cost,
              depth: curr.depth + 1,
              path: [...curr.path, nb.id],
            });
          }
        }
      }

      frames.push({
        step: frames.length,
        algo,
        activeNode: curr.node,
        frontier: [...stack],
        closed: [...iterClosed],
        expandedCount,
        depthLimit: limit,
        status: 'running',
        banner: `Iteration L=${limit}: pop ${curr.node} (depth ${curr.depth}${curr.depth === limit ? ' = cutoff' : ''}).`,
        goalPath: null,
        goalCost: null,
      });
    }
    if (found) break;
  }

  return frames;
}

export function UninformedSearchFrontierLab() {
  const { reducedMotion } = useSlidePlayback();
  const [algo, setAlgo] = useState<AlgoId>('ucs');
  const [dfsCycleCheck, setDfsCycleCheck] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const trace = useMemo(() => buildTrace(algo, dfsCycleCheck), [algo, dfsCycleCheck]);
  const frame = trace[Math.min(stepIdx, trace.length - 1)];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [algo, dfsCycleCheck]);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= trace.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((s) => Math.min(trace.length - 1, s + 1));
    }, 850);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx, trace.length]);

  useEffect(() => {
    if (reducedMotion || !svgRef.current || !frame.activeNode) return;
    const nodeEl = svgRef.current.querySelector(`[data-node="${frame.activeNode}"]`);
    if (nodeEl) {
      gsap.fromTo(
        nodeEl,
        { scale: 0.9, transformOrigin: 'center center' },
        { scale: 1, duration: 0.28, ease: 'back.out(1.8)' }
      );
    }
  }, [frame.activeNode, stepIdx, reducedMotion]);

  const frontierNodes = new Set(frame.frontier.map((f) => f.node));
  const closedNodes = new Set(frame.closed);
  const goalEdgeKeys = new Set<string>();
  if (frame.goalPath) {
    for (let i = 0; i < frame.goalPath.length - 1; i++) {
      const a = frame.goalPath[i];
      const b = frame.goalPath[i + 1];
      goalEdgeKeys.add(`${a}-${b}`);
      goalEdgeKeys.add(`${b}-${a}`);
    }
  }

  return (
    <CustomLab
      title="Uninformed Search Frontier & Cycle-Trap Simulator"
      badge="Interactive Trace"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="step-btn"
            onClick={() => setPlaying((p) => !p)}
          >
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
      {/* Algorithm selector */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div className="step-pills">
          {(
            [
              { id: 'bfs', label: 'BFS (FIFO Queue)' },
              { id: 'ucs', label: 'UCS (Min-Heap g)' },
              { id: 'dfs', label: 'DFS (LIFO Stack)' },
              { id: 'ids', label: 'IDS (Iterative Deepening)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              className={`step-pill ${algo === item.id ? 'active' : ''}`}
              onClick={() => setAlgo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {algo === 'dfs' && (
          <button
            type="button"
            className={`step-btn ${dfsCycleCheck ? 'active' : 'danger-active'}`}
            onClick={() => setDfsCycleCheck((v) => !v)}
          >
            Cycle Detection: {dfsCycleCheck ? 'ON (Graph Search)' : 'OFF (Tree Search Trap)'}
          </button>
        )}
      </div>

      {/* Status banner */}
      <div
        className={`lab-banner ${
          frame.status === 'goal'
            ? frame.goalCost === 8
              ? 'lab-banner--ok'
              : 'lab-banner--warn'
            : frame.status === 'cycle_trap'
            ? 'lab-banner--danger'
            : ''
        }`}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
          {frame.status === 'cycle_trap' && <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />}
          {frame.status === 'goal' && (
            <CheckCircle2
              size={16}
              style={{ color: frame.goalCost === 8 ? 'var(--ok)' : 'var(--warn)', flexShrink: 0 }}
            />
          )}
          <span>{frame.banner}</span>
        </div>
        <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          Step {stepIdx + 1}/{trace.length}
        </span>
      </div>

      {/* Main 2-col view: Graph + Queue Inspector */}
      <div className="lab-grid-2">
        <div className="panel-box" style={{ padding: '0.6rem' }}>
          <div className="panel-box-title">6-Node Weighted Graph (Start S → Goal G)</div>
          <svg
            ref={svgRef}
            viewBox="0 0 530 250"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="6-node weighted search graph with start S and goal G"
          >
            {EDGES.map((e) => {
              const nu = NODES.find((n) => n.id === e.u)!;
              const nv = NODES.find((n) => n.id === e.v)!;
              const isGoalEdge = goalEdgeKeys.has(`${e.u}-${e.v}`);
              const mx = (nu.x + nv.x) / 2;
              const my = (nu.y + nv.y) / 2;
              return (
                <g key={`${e.u}-${e.v}`}>
                  <line
                    x1={nu.x}
                    y1={nu.y}
                    x2={nv.x}
                    y2={nv.y}
                    stroke={
                      isGoalEdge
                        ? frame.goalCost === 8
                          ? 'var(--ok)'
                          : 'var(--warn)'
                        : 'var(--border-strong)'
                    }
                    strokeWidth={isGoalEdge ? 3.5 : 2}
                  />
                  <rect
                    x={mx - 12}
                    y={my - 10}
                    width={24}
                    height={19}
                    rx={4}
                    fill="var(--bg-elevated)"
                    stroke={isGoalEdge ? 'var(--accent)' : 'var(--border)'}
                  />
                  <text
                    x={mx}
                    y={my + 3}
                    textAnchor="middle"
                    fontSize="10.5"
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
              const isClosed = closedNodes.has(n.id);
              const isFrontier = frontierNodes.has(n.id);
              let fill = 'var(--bg-elevated)';
              let stroke = 'var(--border-strong)';
              let textColor = 'var(--text)';
              if (isActive) {
                fill = 'var(--accent-soft)';
                stroke = 'var(--accent)';
                textColor = 'var(--accent)';
              } else if (isClosed) {
                fill = 'var(--ok-soft)';
                stroke = 'var(--ok)';
                textColor = 'var(--ok)';
              } else if (isFrontier) {
                fill = 'var(--warn-soft)';
                stroke = 'var(--warn)';
                textColor = 'var(--warn)';
              }
              return (
                <g key={n.id} data-node={n.id}>
                  <circle cx={n.x} cy={n.y} r={21} fill={fill} stroke={stroke} strokeWidth={isActive ? 3 : 2} />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={textColor}
                  >
                    {n.id}
                  </text>
                  {n.role && (
                    <text
                      x={n.x}
                      y={n.y + 34}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="650"
                      fill="var(--text-muted)"
                    >
                      {n.role}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
            <span><strong style={{ color: 'var(--accent)' }}>●</strong> Active Pop</span>
            <span><strong style={{ color: 'var(--warn)' }}>●</strong> In Frontier</span>
            <span><strong style={{ color: 'var(--ok)' }}>●</strong> Closed / Expanded</span>
          </div>
        </div>

        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div className="panel-box-title" style={{ marginBottom: 0 }}>
            Frontier &amp; Closed State
          </div>

          <div className="kv-list" style={{ fontSize: '0.8rem' }}>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Nodes Expanded</span>
              <strong className="mono">{frame.expandedCount}</strong>
            </div>
            {frame.depthLimit !== undefined && (
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Current Depth Limit L</span>
                <strong className="mono">{frame.depthLimit}</strong>
              </div>
            )}
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Closed / Reached</span>
              <span className="mono">{frame.closed.length ? frame.closed.join(' → ') : '∅'}</span>
            </div>
            <div className="kv-row">
              <span style={{ color: 'var(--text-muted)' }}>Result Cost vs. Optimal (8)</span>
              <strong className="mono" style={{ color: frame.goalCost === 8 ? 'var(--ok)' : frame.goalCost ? 'var(--warn)' : 'var(--text-muted)' }}>
                {frame.goalCost !== null ? `g=${frame.goalCost} (${frame.goalCost === 8 ? 'Optimal' : 'Suboptimal!'})` : 'Searching…'}
              </strong>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 650, color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Frontier ({algo === 'bfs' ? 'FIFO front→back' : algo === 'ucs' ? 'Min-Heap lowest g first' : 'LIFO bottom→top'})
            </div>
            {frame.frontier.length === 0 ? (
              <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-faint)' }}>[ empty ]</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem', maxHeight: 145, overflowY: 'auto' }}>
                {frame.frontier.map((item, idx) => (
                  <div
                    key={`${item.node}-${idx}-${item.g}`}
                    className="mono"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.75rem',
                      padding: '0.22rem 0.45rem',
                      borderRadius: 4,
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <span>{item.path.join('→')}</span>
                    <span style={{ color: 'var(--accent)', fontWeight: 700 }}>
                      g={item.g} · d={item.depth}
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
