import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, FastForward, Play, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface TreeNodeSpec {
  id: string;
  role: 'MAX' | 'MIN' | 'LEAF';
  children?: string[];
  value?: number;
  x: number;
  y: number;
}

interface AbStep {
  activeNodeId: string;
  action: string;
  bounds: Record<string, { alpha: string; beta: string; val?: number }>;
  visitedNodes: string[];
  prunedNodes: string[];
  leavesEvaluated: number;
  bannerTone: 'default' | 'ok' | 'warn';
}

function fmtBound(v: number): string {
  if (v === -Infinity) return '-∞';
  if (v === Infinity) return '+∞';
  return String(v);
}

function buildAbTrace(order: 'optimal' | 'worst'): {
  nodes: Record<string, TreeNodeSpec>;
  steps: AbStep[];
} {
  const leafVals =
    order === 'optimal'
      ? { L1: 6, L2: 3, L3: 9, L4: 7, L5: 4, L6: 2, L7: 8, L8: 1 }
      : { L1: 1, L2: 8, L3: 2, L4: 4, L5: 7, L6: 9, L7: 3, L8: 6 };

  const nodes: Record<string, TreeNodeSpec> = {
    R: { id: 'R', role: 'MAX', children: ['A', 'B'], x: 330, y: 30 },
    A: { id: 'A', role: 'MIN', children: ['A1', 'A2'], x: 170, y: 92 },
    B: { id: 'B', role: 'MIN', children: ['B1', 'B2'], x: 490, y: 92 },
    A1: { id: 'A1', role: 'MAX', children: ['L1', 'L2'], x: 90, y: 156 },
    A2: { id: 'A2', role: 'MAX', children: ['L3', 'L4'], x: 250, y: 156 },
    B1: { id: 'B1', role: 'MAX', children: ['L5', 'L6'], x: 410, y: 156 },
    B2: { id: 'B2', role: 'MAX', children: ['L7', 'L8'], x: 570, y: 156 },
    L1: { id: 'L1', role: 'LEAF', value: leafVals.L1, x: 52, y: 222 },
    L2: { id: 'L2', role: 'LEAF', value: leafVals.L2, x: 128, y: 222 },
    L3: { id: 'L3', role: 'LEAF', value: leafVals.L3, x: 212, y: 222 },
    L4: { id: 'L4', role: 'LEAF', value: leafVals.L4, x: 288, y: 222 },
    L5: { id: 'L5', role: 'LEAF', value: leafVals.L5, x: 372, y: 222 },
    L6: { id: 'L6', role: 'LEAF', value: leafVals.L6, x: 448, y: 222 },
    L7: { id: 'L7', role: 'LEAF', value: leafVals.L7, x: 532, y: 222 },
    L8: { id: 'L8', role: 'LEAF', value: leafVals.L8, x: 608, y: 222 },
  };

  const steps: AbStep[] = [];
  const bounds: Record<string, { alpha: string; beta: string; val?: number }> = {};
  const visited = new Set<string>();
  const pruned = new Set<string>();
  let leavesEvaluated = 0;

  const markPrunedSubtree = (nid: string) => {
    pruned.add(nid);
    const spec = nodes[nid];
    spec.children?.forEach(markPrunedSubtree);
  };

  const snapshot = (activeNodeId: string, action: string, bannerTone: AbStep['bannerTone'] = 'default') => {
    steps.push({
      activeNodeId,
      action,
      bounds: JSON.parse(JSON.stringify(bounds)),
      visitedNodes: Array.from(visited),
      prunedNodes: Array.from(pruned),
      leavesEvaluated,
      bannerTone,
    });
  };

  const alphabeta = (nid: string, alpha: number, beta: number): number => {
    const spec = nodes[nid];
    visited.add(nid);
    if (spec.role === 'LEAF') {
      leavesEvaluated += 1;
      const v = spec.value ?? 0;
      bounds[nid] = { alpha: fmtBound(alpha), beta: fmtBound(beta), val: v };
      snapshot(nid, `Evaluate leaf ${nid} = ${v} (total leaves evaluated: ${leavesEvaluated}/8).`, 'default');
      return v;
    }

    bounds[nid] = { alpha: fmtBound(alpha), beta: fmtBound(beta) };
    snapshot(nid, `Enter ${spec.role} node ${nid} with window [α=${fmtBound(alpha)}, β=${fmtBound(beta)}].`, 'default');

    const children = spec.children ?? [];
    if (spec.role === 'MAX') {
      let best = -Infinity;
      for (let i = 0; i < children.length; i++) {
        const cid = children[i];
        const childVal = alphabeta(cid, alpha, beta);
        best = Math.max(best, childVal);
        alpha = Math.max(alpha, best);
        bounds[nid] = { alpha: fmtBound(alpha), beta: fmtBound(beta), val: best };
        if (alpha >= beta && i < children.length - 1) {
          for (let j = i + 1; j < children.length; j++) markPrunedSubtree(children[j]);
          snapshot(
            nid,
            `β-cutoff at MAX node ${nid}! α (${fmtBound(alpha)}) ≥ β (${fmtBound(beta)}) → prune remaining branch ${children.slice(i + 1).join(', ')}!`,
            'warn'
          );
          return best;
        }
      }
      snapshot(nid, `MAX node ${nid} backs up value ${best}.`, nid === 'R' ? 'ok' : 'default');
      return best;
    } else {
      let best = Infinity;
      for (let i = 0; i < children.length; i++) {
        const cid = children[i];
        const childVal = alphabeta(cid, alpha, beta);
        best = Math.min(best, childVal);
        beta = Math.min(beta, best);
        bounds[nid] = { alpha: fmtBound(alpha), beta: fmtBound(beta), val: best };
        if (alpha >= beta && i < children.length - 1) {
          for (let j = i + 1; j < children.length; j++) markPrunedSubtree(children[j]);
          snapshot(
            nid,
            `α-cutoff at MIN node ${nid}! α (${fmtBound(alpha)}) ≥ β (${fmtBound(beta)}) → prune remaining branch ${children.slice(i + 1).join(', ')}!`,
            'warn'
          );
          return best;
        }
      }
      snapshot(nid, `MIN node ${nid} backs up value ${best}.`, 'default');
      return best;
    }
  };

  alphabeta('R', -Infinity, Infinity);
  return { nodes, steps };
}

interface MctsEdgeState {
  id: string;
  label: string;
  prior: number;
  trueMean: number;
  visits: number;
  totalValue: number;
  lastOutcome?: number;
}

const INITIAL_MCTS_EDGES: MctsEdgeState[] = [
  { id: 'A', label: 'Move A (Tactical Trap)', prior: 0.22, trueMean: 0.48, visits: 0, totalValue: 0 },
  { id: 'B', label: 'Move B (Optimal Line)', prior: 0.65, trueMean: 0.84, visits: 0, totalValue: 0 },
  { id: 'C', label: 'Move C (Blunder)', prior: 0.13, trueMean: 0.22, visits: 0, totalValue: 0 },
];

// Deterministic pseudo-random helper so educational demos behave reproducibly per simulation index
function deterministicSample(mean: number, simIndex: number, armIndex: number): number {
  const wave = Math.sin((simIndex + 1) * 12.9898 + (armIndex + 1) * 78.233) * 43758.5453;
  const u = wave - Math.floor(wave);
  return Math.max(0.05, Math.min(0.98, Number((mean + (u - 0.5) * 0.24).toFixed(2))));
}

export function AlphaBetaMctsTreeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [labMode, setLabMode] = useState<'alphabeta' | 'mcts'>('alphabeta');
  const [order, setOrder] = useState<'optimal' | 'worst'>('optimal');
  const [abStepIdx, setAbStepIdx] = useState(0);

  // MCTS state
  const [policy, setPolicy] = useState<'uct' | 'puct'>('uct');
  const [cParam, setCParam] = useState(1.4);
  const [edges, setEdges] = useState<MctsEdgeState[]>(INITIAL_MCTS_EDGES);
  const [simCount, setSimCount] = useState(0);
  const [lastChosen, setLastChosen] = useState<string | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const abData = useMemo(() => buildAbTrace(order), [order]);
  const safeAbIdx = Math.min(abStepIdx, abData.steps.length - 1);
  const abStep = abData.steps[safeAbIdx];

  useEffect(() => {
    if (reducedMotion || !stageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ab-pulse',
        { scale: 0.95, opacity: 0.7 },
        { scale: 1, opacity: 1, duration: 0.26, ease: 'power2.out', transformOrigin: 'center center' }
      );
    }, stageRef);
    return () => ctx.revert();
  }, [labMode, order, safeAbIdx, simCount, reducedMotion]);

  const computeEdgeScore = (e: MctsEdgeState, totalN: number) => {
    const q = e.visits > 0 ? e.totalValue / e.visits : 0;
    let u = 0;
    if (policy === 'uct') {
      u = e.visits === 0 ? 99.9 : cParam * Math.sqrt(Math.log(Math.max(totalN, 1)) / e.visits);
    } else {
      u = cParam * e.prior * (Math.sqrt(Math.max(totalN, 1)) / (1 + e.visits));
    }
    return { q, u, total: q + u };
  };

  const runSimulations = (count: number) => {
    let curEdges = edges.map((e) => ({ ...e }));
    let curN = simCount;
    let chosenId = lastChosen;

    for (let k = 0; k < count; k++) {
      let bestIdx = 0;
      let bestScore = -Infinity;
      for (let i = 0; i < curEdges.length; i++) {
        const s = computeEdgeScoreForList(curEdges[i], curN, policy, cParam).total;
        if (s > bestScore) {
          bestScore = s;
          bestIdx = i;
        }
      }
      const picked = curEdges[bestIdx];
      const val =
        policy === 'puct'
          ? Number((picked.trueMean * 0.85 + 0.15 * deterministicSample(picked.trueMean, curN, bestIdx)).toFixed(2))
          : deterministicSample(picked.trueMean, curN, bestIdx);
      curEdges[bestIdx] = {
        ...picked,
        visits: picked.visits + 1,
        totalValue: Number((picked.totalValue + val).toFixed(3)),
        lastOutcome: val,
      };
      curN += 1;
      chosenId = picked.id;
    }

    setEdges(curEdges);
    setSimCount(curN);
    setLastChosen(chosenId);
  };

  const resetMcts = () => {
    setEdges(INITIAL_MCTS_EDGES);
    setSimCount(0);
    setLastChosen(null);
  };

  return (
    <CustomLab
      title="Adversarial Search Lab: Alpha–Beta Cutoffs & MCTS (UCT / PUCT)"
      badge="Interactive Game Tree Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${labMode === 'alphabeta' ? 'active' : ''}`}
            onClick={() => setLabMode('alphabeta')}
          >
            Alpha–Beta Pruning
          </button>
          <button
            type="button"
            className={`step-btn ${labMode === 'mcts' ? 'active' : ''}`}
            onClick={() => setLabMode('mcts')}
          >
            MCTS (UCT / PUCT)
          </button>
        </div>
      }
    >
      <div ref={stageRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {labMode === 'alphabeta' ? (
          <>
            <div className="lab-banner" style={{ padding: '0.45rem 0.75rem' }}>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`step-pill ${order === 'optimal' ? 'active' : ''}`}
                  onClick={() => {
                    setOrder('optimal');
                    setAbStepIdx(0);
                  }}
                >
                  Good Ordering (Prunes 3/8 leaves)
                </button>
                <button
                  type="button"
                  className={`step-pill ${order === 'worst' ? 'active' : ''}`}
                  onClick={() => {
                    setOrder('worst');
                    setAbStepIdx(0);
                  }}
                >
                  Worst Ordering (0 prunings: 8/8 leaves)
                </button>
              </div>
              <div className="prim-controls">
                <button
                  type="button"
                  className="step-btn"
                  disabled={safeAbIdx === 0}
                  onClick={() => setAbStepIdx((i) => Math.max(0, i - 1))}
                >
                  <ChevronLeft size={14} /> Prev
                </button>
                <span className="slide-counter">
                  {safeAbIdx + 1} / {abData.steps.length}
                </span>
                <button
                  type="button"
                  className="step-btn primary"
                  disabled={safeAbIdx === abData.steps.length - 1}
                  onClick={() => setAbStepIdx((i) => Math.min(abData.steps.length - 1, i + 1))}
                >
                  Next <ChevronRight size={14} />
                </button>
                <button
                  type="button"
                  className="step-btn"
                  onClick={() => setAbStepIdx(abData.steps.length - 1)}
                >
                  <FastForward size={13} /> End
                </button>
                <button type="button" className="step-btn" onClick={() => setAbStepIdx(0)}>
                  <RotateCcw size={13} />
                </button>
              </div>
            </div>

            <div
              className={`lab-banner ${
                abStep.bannerTone === 'ok'
                  ? 'lab-banner--ok'
                  : abStep.bannerTone === 'warn'
                  ? 'lab-banner--warn'
                  : ''
              }`}
            >
              <div style={{ fontSize: '0.83rem' }}>
                <strong>Trace:</strong> {abStep.action}
              </div>
              <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
                Leaves Visited: {abStep.leavesEvaluated} / 8
              </div>
            </div>

            <div className="panel-box">
              <svg
                viewBox="0 0 660 256"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 680, margin: '0 auto' }}
                role="img"
                aria-label="Interactive Alpha-Beta game tree showing visited nodes, alpha-beta windows, and pruned subtrees"
              >
                {/* Edges */}
                {Object.values(abData.nodes).flatMap((parent) =>
                  (parent.children ?? []).map((cid) => {
                    const child = abData.nodes[cid];
                    const isPruned = abStep.prunedNodes.includes(cid);
                    return (
                      <g key={`${parent.id}-${cid}`}>
                        <line
                          x1={parent.x}
                          y1={parent.y + 18}
                          x2={child.x}
                          y2={child.y - 16}
                          stroke={isPruned ? 'var(--danger)' : 'var(--border-strong)'}
                          strokeWidth={isPruned ? 1.8 : 1.5}
                          strokeDasharray={isPruned ? '4 4' : undefined}
                          opacity={isPruned ? 0.65 : 1}
                        />
                        {isPruned && (
                          <text
                            x={(parent.x + child.x) / 2}
                            y={(parent.y + child.y) / 2 + 2}
                            textAnchor="middle"
                            fontSize="9"
                            fontWeight="700"
                            fill="var(--danger)"
                          >
                            ✂
                          </text>
                        )}
                      </g>
                    );
                  })
                )}

                {/* Nodes */}
                {Object.values(abData.nodes).map((n) => {
                  const isActive = abStep.activeNodeId === n.id;
                  const isVisited = abStep.visitedNodes.includes(n.id);
                  const isPruned = abStep.prunedNodes.includes(n.id);
                  const b = abStep.bounds[n.id];
                  const fill = isPruned
                    ? 'var(--danger-soft)'
                    : n.role === 'MAX'
                    ? 'var(--accent-soft)'
                    : n.role === 'MIN'
                    ? 'var(--purple-soft)'
                    : 'var(--bg-subtle)';
                  const stroke = isActive
                    ? 'var(--warn)'
                    : isPruned
                    ? 'var(--danger)'
                    : n.role === 'MAX'
                    ? 'var(--accent)'
                    : n.role === 'MIN'
                    ? 'var(--purple)'
                    : 'var(--border-strong)';

                  if (n.role === 'LEAF') {
                    return (
                      <g key={n.id} className={isActive ? 'ab-pulse' : undefined} opacity={isPruned ? 0.5 : isVisited ? 1 : 0.6}>
                        <rect
                          x={n.x - 22}
                          y={n.y - 15}
                          width="44"
                          height="30"
                          rx="6"
                          fill={isVisited ? 'var(--ok-soft)' : fill}
                          stroke={isActive ? 'var(--warn)' : isPruned ? 'var(--danger)' : isVisited ? 'var(--ok)' : stroke}
                          strokeWidth={isActive ? 2.4 : 1.5}
                        />
                        <text
                          x={n.x}
                          y={n.y + 4}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill={isPruned ? 'var(--danger)' : 'var(--text)'}
                        >
                          {n.value}
                        </text>
                      </g>
                    );
                  }

                  return (
                    <g key={n.id} className={isActive ? 'ab-pulse' : undefined} opacity={isPruned ? 0.48 : isVisited ? 1 : 0.68}>
                      <rect
                        x={n.x - 46}
                        y={n.y - 18}
                        width="92"
                        height="36"
                        rx="7"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isActive ? 2.5 : 1.5}
                      />
                      <text
                        x={n.x}
                        y={n.y - 2}
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={n.role === 'MAX' ? 'var(--accent)' : 'var(--purple)'}
                      >
                        {n.id} ({n.role}){b?.val !== undefined ? ` = ${b.val}` : ''}
                      </text>
                      <text
                        x={n.x}
                        y={n.y + 11}
                        textAnchor="middle"
                        fontSize="8.2"
                        fontFamily="var(--font-mono)"
                        fill="var(--text-muted)"
                      >
                        {b ? `[${b.alpha}, ${b.beta}]` : isPruned ? 'PRUNED' : 'unvisited'}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </>
        ) : (
          <>
            <div className="lab-banner" style={{ padding: '0.5rem 0.75rem' }}>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  type="button"
                  className={`step-pill ${policy === 'uct' ? 'active' : ''}`}
                  onClick={() => {
                    setPolicy('uct');
                    resetMcts();
                  }}
                >
                  UCT (Uniform Rollouts)
                </button>
                <button
                  type="button"
                  className={`step-pill ${policy === 'puct' ? 'active' : ''}`}
                  onClick={() => {
                    setPolicy('puct');
                    resetMcts();
                  }}
                >
                  AlphaZero PUCT (Neural Prior P + v)
                </button>
                <label className="mono" style={{ fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  c = {cParam.toFixed(1)}
                  <input
                    type="range"
                    min={0.2}
                    max={2.5}
                    step={0.1}
                    value={cParam}
                    onChange={(e) => setCParam(Number(e.target.value))}
                  />
                </label>
              </div>

              <div className="prim-controls">
                <button type="button" className="step-btn primary" onClick={() => runSimulations(1)}>
                  <Play size={13} /> +1 Sim
                </button>
                <button type="button" className="step-btn" onClick={() => runSimulations(10)}>
                  <FastForward size={13} /> +10 Sims
                </button>
                <button type="button" className="step-btn" onClick={resetMcts}>
                  <RotateCcw size={13} /> Reset
                </button>
              </div>
            </div>

            <div className="lab-banner lab-banner--ok" style={{ padding: '0.48rem 0.75rem' }}>
              <div style={{ fontSize: '0.82rem' }}>
                <strong>Total Root Visits N(s) = {simCount}</strong>
                {lastChosen ? ` · Last selected Move ${lastChosen}` : ' · Click +1 Sim to watch Selection → Backup!'}
              </div>
              <div className="mono" style={{ fontSize: '0.76rem' }}>
                {policy === 'uct' ? 'Score = Q + c·√(ln N / n)' : 'Score = Q + c·P·√N / (1 + n)'}
              </div>
            </div>

            <div className="panel-box" style={{ overflowX: 'auto' }}>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Root Action</th>
                    <th>Prior P(s,a)</th>
                    <th>Visits N</th>
                    <th>Exploit Q = W/N</th>
                    <th>Explore Bonus U</th>
                    <th>Total (Q + U)</th>
                  </tr>
                </thead>
                <tbody>
                  {edges.map((e) => {
                    const s = computeEdgeScore(e, simCount);
                    const isPicked = lastChosen === e.id;
                    return (
                      <tr key={e.id} className={`state-trace-row ${isPicked ? 'changed' : ''}`}>
                        <td style={{ fontWeight: 700 }}>{e.label}</td>
                        <td className="mono">{e.prior.toFixed(2)}</td>
                        <td className="mono">{e.visits}</td>
                        <td className="mono">{e.visits > 0 ? s.q.toFixed(3) : '—'}</td>
                        <td className="mono">{s.u > 50 ? '∞ (unvisited)' : s.u.toFixed(3)}</td>
                        <td className="mono" style={{ fontWeight: 700, color: isPicked ? 'var(--accent)' : 'var(--text)' }}>
                          {s.total > 50 ? '∞' : s.total.toFixed(3)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}

function computeEdgeScoreForList(
  e: MctsEdgeState,
  totalN: number,
  policy: 'uct' | 'puct',
  cParam: number
) {
  const q = e.visits > 0 ? e.totalValue / e.visits : 0;
  let u = 0;
  if (policy === 'uct') {
    u = e.visits === 0 ? 99.9 : cParam * Math.sqrt(Math.log(Math.max(totalN, 1)) / e.visits);
  } else {
    u = cParam * e.prior * (Math.sqrt(Math.max(totalN, 1)) / (1 + e.visits));
  }
  return { q, u, total: q + u };
}
