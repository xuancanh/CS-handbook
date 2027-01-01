import { useMemo, useState } from 'react';
import { FastForward, Footprints, Play, RotateCcw, StepForward } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Action = 'U' | 'D' | 'L' | 'R';
const ACTIONS: Action[] = ['U', 'D', 'L', 'R'];
const ARROWS: Record<Action, string> = { U: '↑', D: '↓', L: '←', R: '→' };

const ROWS = 3;
const COLS = 4;

function isWall(r: number, c: number): boolean {
  return r === 1 && c === 1;
}

function isTerminal(r: number, c: number): number | null {
  if (r === 0 && c === 3) return 1.0;
  if (r === 1 && c === 3) return -1.0;
  return null;
}

function stepCoords(r: number, c: number, a: Action): [number, number] {
  const dr = a === 'U' ? -1 : a === 'D' ? 1 : 0;
  const dc = a === 'L' ? -1 : a === 'R' ? 1 : 0;
  const nr = r + dr;
  const nc = c + dc;
  if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS || isWall(nr, nc)) {
    return [r, c];
  }
  return [nr, nc];
}

function perpActions(a: Action): [Action, Action] {
  return a === 'U' || a === 'D' ? ['L', 'R'] : ['U', 'D'];
}

function computeQ(
  V: number[][],
  r: number,
  c: number,
  a: Action,
  gamma: number,
  stepReward: number,
  slipProb: number
): number {
  const intended = 1 - slipProb;
  const halfSlip = slipProb / 2;
  const [p1, p2] = perpActions(a);
  const outcomes: Array<[Action, number]> = [
    [a, intended],
    [p1, halfSlip],
    [p2, halfSlip],
  ];
  let q = 0;
  for (const [act, prob] of outcomes) {
    if (prob === 0) continue;
    const [nr, nc] = stepCoords(r, c, act);
    const term = isTerminal(nr, nc);
    const rew = term !== null ? stepReward + term : stepReward;
    const nextV = term !== null ? 0 : V[nr][nc];
    q += prob * (rew + gamma * nextV);
  }
  return q;
}

function makeEmptyV(): number[][] {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
}

// Cliff-walk 3x6 grid for SARSA vs Q-Learning
const CW_ROWS = 3;
const CW_COLS = 6;

function isCliff(r: number, c: number): boolean {
  return r === 2 && c >= 1 && c <= 4;
}

function runCliffEpisode(
  Q: number[][][],
  mode: 'sarsa' | 'qlearn',
  epsilon = 0.15,
  alpha = 0.35,
  gamma = 0.95
): number {
  const pickAction = (r: number, c: number): number => {
    if (Math.random() < epsilon) return Math.floor(Math.random() * 4);
    let best = 0;
    let bestVal = -Infinity;
    for (let i = 0; i < 4; i++) {
      if (Q[r][c][i] > bestVal) {
        bestVal = Q[r][c][i];
        best = i;
      }
    }
    return best;
  };

  let r = 2;
  let c = 0;
  let a = pickAction(r, c);
  let totalReturn = 0;

  for (let t = 0; t < 60; t++) {
    const act = ACTIONS[a];
    const dr = act === 'U' ? -1 : act === 'D' ? 1 : 0;
    const dc = act === 'L' ? -1 : act === 'R' ? 1 : 0;
    let nr = Math.max(0, Math.min(CW_ROWS - 1, r + dr));
    let nc = Math.max(0, Math.min(CW_COLS - 1, c + dc));

    let reward = -1;
    let done = false;

    if (isCliff(nr, nc)) {
      reward = -50;
      nr = 2;
      nc = 0;
      done = true;
    } else if (nr === 2 && nc === 5) {
      reward = 10;
      done = true;
    }

    totalReturn += reward;

    if (done) {
      Q[r][c][a] += alpha * (reward - Q[r][c][a]);
      break;
    }

    const nextA = pickAction(nr, nc);
    const targetNext =
      mode === 'sarsa'
        ? Q[nr][nc][nextA]
        : Math.max(...Q[nr][nc]);
    Q[r][c][a] += alpha * (reward + gamma * targetNext - Q[r][c][a]);
    r = nr;
    c = nc;
    a = nextA;
  }

  return totalReturn;
}

function makeEmptyCliffQ(): number[][][] {
  return Array.from({ length: CW_ROWS }, () =>
    Array.from({ length: CW_COLS }, () => [0, 0, 0, 0])
  );
}

function greedyCliffPath(Q: number[][][]): Set<string> {
  const path = new Set<string>();
  let r = 2;
  let c = 0;
  for (let step = 0; step < 20; step++) {
    path.add(`${r},${c}`);
    if (r === 2 && c === 5) break;
    let best = 0;
    for (let i = 1; i < 4; i++) {
      if (Q[r][c][i] > Q[r][c][best]) best = i;
    }
    const act = ACTIONS[best];
    const dr = act === 'U' ? -1 : act === 'D' ? 1 : 0;
    const dc = act === 'L' ? -1 : act === 'R' ? 1 : 0;
    r = Math.max(0, Math.min(CW_ROWS - 1, r + dr));
    c = Math.max(0, Math.min(CW_COLS - 1, c + dc));
    if (isCliff(r, c)) break;
  }
  return path;
}

export function MdpValueIterationBellmanLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<'vi' | 'rl'>('vi');
  const [gamma, setGamma] = useState(0.9);
  const [stepReward, setStepReward] = useState(-0.04);
  const [slipProb, setSlipProb] = useState(0.2);

  const [V, setV] = useState<number[][]>(makeEmptyV);
  const [iter, setIter] = useState(0);
  const [deltas, setDeltas] = useState<number[]>([]);
  const [selectedCell, setSelectedCell] = useState<[number, number]>([0, 2]);

  // Tabular RL Cliff state
  const [qSarsa, setQSarsa] = useState<number[][][]>(makeEmptyCliffQ);
  const [qLearn, setQLearn] = useState<number[][][]>(makeEmptyCliffQ);
  const [episodes, setEpisodes] = useState(0);
  const [avgReturns, setAvgReturns] = useState<{ sarsa: number; qlearn: number }>({
    sarsa: 0,
    qlearn: 0,
  });

  const resetVi = () => {
    setV(makeEmptyV());
    setIter(0);
    setDeltas([]);
  };

  const stepVi = (sweeps: number) => {
    let curV = V.map((row) => [...row]);
    const newDeltas = [...deltas];
    for (let k = 0; k < sweeps; k++) {
      const nextV = makeEmptyV();
      let maxDiff = 0;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          if (isWall(r, c) || isTerminal(r, c) !== null) {
            nextV[r][c] = 0;
            continue;
          }
          let bestQ = -Infinity;
          for (const a of ACTIONS) {
            bestQ = Math.max(bestQ, computeQ(curV, r, c, a, gamma, stepReward, slipProb));
          }
          nextV[r][c] = bestQ;
          maxDiff = Math.max(maxDiff, Math.abs(nextV[r][c] - curV[r][c]));
        }
      }
      curV = nextV;
      newDeltas.push(maxDiff);
    }
    setV(curV);
    setIter((i) => i + sweeps);
    setDeltas(newDeltas);
  };

  const runRlEpisodes = (count: number) => {
    const nextS = qSarsa.map((row) => row.map((cell) => [...cell]));
    const nextQ = qLearn.map((row) => row.map((cell) => [...cell]));
    let sumS = 0;
    let sumQ = 0;
    for (let i = 0; i < count; i++) {
      sumS += runCliffEpisode(nextS, 'sarsa');
      sumQ += runCliffEpisode(nextQ, 'qlearn');
    }
    setQSarsa(nextS);
    setQLearn(nextQ);
    setEpisodes((e) => e + count);
    setAvgReturns({ sarsa: sumS / count, qlearn: sumQ / count });
  };

  const resetRl = () => {
    setQSarsa(makeEmptyCliffQ());
    setQLearn(makeEmptyCliffQ());
    setEpisodes(0);
    setAvgReturns({ sarsa: 0, qlearn: 0 });
  };

  const selectedBreakdown = useMemo(() => {
    const [r, c] = selectedCell;
    if (isWall(r, c) || isTerminal(r, c) !== null) return null;
    const qs = ACTIONS.map((a) => ({
      action: a,
      q: computeQ(V, r, c, a, gamma, stepReward, slipProb),
    }));
    const best = qs.reduce((acc, cur) => (cur.q > acc.q ? cur : acc), qs[0]);
    return { r, c, qs, best };
  }, [V, selectedCell, gamma, stepReward, slipProb]);

  const lastDelta = deltas.length > 0 ? deltas[deltas.length - 1] : null;
  const prevDelta = deltas.length > 1 ? deltas[deltas.length - 2] : null;
  const ratio =
    lastDelta !== null && prevDelta !== null && prevDelta > 1e-6
      ? lastDelta / prevDelta
      : null;

  const sarsaPath = useMemo(() => greedyCliffPath(qSarsa), [qSarsa]);
  const qLearnPath = useMemo(() => greedyCliffPath(qLearn), [qLearn]);

  return (
    <CustomLab
      title="MDP Value Iteration, Bellman Contraction & SARSA vs. Q-Learning Lab"
      badge="Interactive Control Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'vi' ? 'active' : ''}`}
            onClick={() => setTab('vi')}
          >
            Value Iteration (3×4)
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'rl' ? 'active' : ''}`}
            onClick={() => setTab('rl')}
          >
            SARSA vs Q-Learning (Cliff)
          </button>
        </div>
      }
    >
      {tab === 'vi' ? (
        <>
          <div className="lab-banner lab-banner--ok">
            <div style={{ fontSize: '0.81rem' }}>
              <strong>Sweep k = {iter}</strong> · Bellman Residual Δₖ ={' '}
              <span className="mono">{lastDelta === null ? '—' : lastDelta.toFixed(4)}</span>
              {ratio !== null && (
                <span>
                  {' '}
                  · Observed contraction Δₖ / Δₖ₋₁ ={' '}
                  <strong className="mono" style={{ color: 'var(--ok)' }}>
                    {ratio.toFixed(3)} ≤ γ ({gamma.toFixed(2)})
                  </strong>
                </span>
              )}
            </div>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              <button type="button" className="step-btn primary" onClick={() => stepVi(1)}>
                <StepForward size={13} /> Step 1 Sweep
              </button>
              <button type="button" className="step-btn" onClick={() => stepVi(5)}>
                <FastForward size={13} /> +5 Sweeps
              </button>
              <button type="button" className="step-btn" onClick={() => stepVi(25)}>
                <Play size={13} /> Converge (+25)
              </button>
              <button type="button" className="step-btn" onClick={resetVi}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>
          </div>

          {/* Sliders */}
          <div className="lab-grid-3">
            <label className="panel-box slider-control">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Discount γ</span>
                <strong className="mono">{gamma.toFixed(2)}</strong>
              </div>
              <input
                type="range"
                min={0.4}
                max={0.99}
                step={0.01}
                value={gamma}
                onChange={(e) => {
                  setGamma(Number(e.target.value));
                  resetVi();
                }}
              />
            </label>
            <label className="panel-box slider-control">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Living Reward R(step)</span>
                <strong className="mono">{stepReward.toFixed(2)}</strong>
              </div>
              <input
                type="range"
                min={-0.4}
                max={0}
                step={0.02}
                value={stepReward}
                onChange={(e) => {
                  setStepReward(Number(e.target.value));
                  resetVi();
                }}
              />
            </label>
            <label className="panel-box slider-control">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Slip Probability p_slip</span>
                <strong className="mono">{slipProb.toFixed(2)}</strong>
              </div>
              <input
                type="range"
                min={0}
                max={0.4}
                step={0.05}
                value={slipProb}
                onChange={(e) => {
                  setSlipProb(Number(e.target.value));
                  resetVi();
                }}
              />
            </label>
          </div>

          <div className="lab-grid-2">
            {/* Gridworld */}
            <div className="panel-box">
              <div className="panel-box-title">
                3×4 Stochastic Gridworld (Click Cell to Inspect Bellman Backup)
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                  gap: '0.45rem',
                }}
              >
                {Array.from({ length: ROWS }).flatMap((_, r) =>
                  Array.from({ length: COLS }).map((__, c) => {
                    const wall = isWall(r, c);
                    const term = isTerminal(r, c);
                    const isSel = selectedCell[0] === r && selectedCell[1] === c;
                    if (wall) {
                      return (
                        <div
                          key={`${r}-${c}`}
                          style={{
                            height: 68,
                            borderRadius: 8,
                            background: 'var(--bg-muted)',
                            border: '1px dashed var(--border-strong)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.75rem',
                            color: 'var(--text-faint)',
                            fontWeight: 600,
                          }}
                        >
                          WALL
                        </div>
                      );
                    }
                    if (term !== null) {
                      const pos = term > 0;
                      return (
                        <div
                          key={`${r}-${c}`}
                          style={{
                            height: 68,
                            borderRadius: 8,
                            background: pos ? 'var(--ok-soft)' : 'var(--danger-soft)',
                            border: `2px solid ${pos ? 'var(--ok)' : 'var(--danger)'}`,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <strong className="mono" style={{ color: pos ? 'var(--ok)' : 'var(--danger)', fontSize: '0.95rem' }}>
                            {pos ? '+1.0' : '-1.0'}
                          </strong>
                          <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Terminal</span>
                        </div>
                      );
                    }

                    const val = V[r][c];
                    let bestAct: Action = 'U';
                    let bestQ = -Infinity;
                    for (const a of ACTIONS) {
                      const q = computeQ(V, r, c, a, gamma, stepReward, slipProb);
                      if (q > bestQ) {
                        bestQ = q;
                        bestAct = a;
                      }
                    }

                    return (
                      <button
                        key={`${r}-${c}`}
                        type="button"
                        onClick={() => setSelectedCell([r, c])}
                        style={{
                          height: 68,
                          borderRadius: 8,
                          background: val > 0 ? 'var(--accent-soft)' : val < 0 ? 'var(--warn-soft)' : 'var(--bg-subtle)',
                          border: isSel ? '2px solid var(--accent)' : '1px solid var(--border-strong)',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.12rem',
                          transition: reducedMotion ? 'none' : 'background 0.2s ease',
                        }}
                      >
                        <span style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--accent)' }}>
                          {iter === 0 ? '·' : ARROWS[bestAct]}
                        </span>
                        <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text)' }}>
                          {val.toFixed(3)}
                        </span>
                        <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-faint)' }}>
                          ({r},{c})
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Backup Inspector */}
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">
                Bellman Optimality Backup for Cell ({selectedCell[0]}, {selectedCell[1]})
              </div>
              {selectedBreakdown ? (
                <>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Intended move succeeds with prob <strong>{(1 - slipProb).toFixed(2)}</strong>; slips 90° left/right with prob{' '}
                    <strong>{(slipProb / 2).toFixed(2)}</strong> each.
                  </div>
                  <div className="kv-list">
                    {selectedBreakdown.qs.map(({ action, q }) => {
                      const isBest = action === selectedBreakdown.best.action;
                      return (
                        <div
                          key={action}
                          className="kv-row"
                          style={{
                            padding: '0.32rem 0.55rem',
                            borderRadius: 6,
                            background: isBest ? 'var(--ok-soft)' : 'var(--bg-subtle)',
                            border: `1px solid ${isBest ? 'var(--ok-border)' : 'var(--border)'}`,
                          }}
                        >
                          <span style={{ fontWeight: isBest ? 700 : 500 }}>
                            Action {ARROWS[action]} ({action})
                          </span>
                          <span className="mono" style={{ fontWeight: 700, color: isBest ? 'var(--ok)' : 'var(--text)' }}>
                            Q = {q.toFixed(4)} {isBest ? '← max' : ''}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border)', paddingTop: '0.45rem' }}>
                    Next sweep sets{' '}
                    <span className="mono">
                      V({selectedBreakdown.r},{selectedBreakdown.c}) ← {selectedBreakdown.best.q.toFixed(4)}
                    </span>
                    . Try dropping <strong>R(step)</strong> to <strong>-0.30</strong> to watch the policy prefer heading straight toward +1.0 even past -1.0!
                  </div>
                </>
              ) : (
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Select a non-terminal, non-wall cell to inspect its Bellman backup.
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="lab-banner lab-banner--warn">
            <div style={{ fontSize: '0.81rem' }}>
              <strong>Episodes: {episodes}</strong> (ε = 0.15) · Last batch avg return —{' '}
              <strong style={{ color: 'var(--ok)' }}>SARSA: {avgReturns.sarsa.toFixed(1)}</strong> vs.{' '}
              <strong style={{ color: 'var(--danger)' }}>Q-Learning: {avgReturns.qlearn.toFixed(1)}</strong>
            </div>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              <button type="button" className="step-btn primary" onClick={() => runRlEpisodes(50)}>
                <Footprints size={13} /> +50 Episodes
              </button>
              <button type="button" className="step-btn" onClick={() => runRlEpisodes(300)}>
                <Play size={13} /> +300 Episodes
              </button>
              <button type="button" className="step-btn" onClick={resetRl}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>
          </div>

          <div className="lab-grid-2">
            {[
              { title: 'On-Policy SARSA (Takes Safe Upper Detour)', Q: qSarsa, path: sarsaPath, color: 'var(--ok)' },
              { title: 'Off-Policy Q-Learning (Hugs Cliff Edge)', Q: qLearn, path: qLearnPath, color: 'var(--accent)' },
            ].map((panel) => (
              <div key={panel.title} className="panel-box">
                <div className="panel-box-title" style={{ color: panel.color }}>
                  {panel.title}
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
                    gap: '0.35rem',
                  }}
                >
                  {Array.from({ length: CW_ROWS }).flatMap((_, r) =>
                    Array.from({ length: CW_COLS }).map((__, c) => {
                      const cliff = isCliff(r, c);
                      const start = r === 2 && c === 0;
                      const goal = r === 2 && c === 5;
                      const onPath = panel.path.has(`${r},${c}`);
                      let best = 0;
                      for (let i = 1; i < 4; i++) {
                        if (panel.Q[r][c][i] > panel.Q[r][c][best]) best = i;
                      }

                      return (
                        <div
                          key={`${r}-${c}`}
                          style={{
                            height: 46,
                            borderRadius: 6,
                            background: cliff
                              ? 'var(--danger-soft)'
                              : goal
                              ? 'var(--ok-soft)'
                              : onPath
                              ? 'var(--accent-soft)'
                              : 'var(--bg-subtle)',
                            border: `1.5px solid ${
                              cliff
                                ? 'var(--danger)'
                                : goal
                                ? 'var(--ok)'
                                : onPath
                                ? panel.color
                                : 'var(--border)'
                            }`,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.72rem',
                          }}
                        >
                          {cliff ? (
                            <span style={{ color: 'var(--danger)', fontWeight: 700 }}>CLIFF</span>
                          ) : goal ? (
                            <span style={{ color: 'var(--ok)', fontWeight: 700 }}>GOAL</span>
                          ) : (
                            <>
                              <strong style={{ fontSize: '0.92rem', color: onPath ? panel.color : 'var(--text-muted)' }}>
                                {episodes === 0 ? '·' : ARROWS[ACTIONS[best]]}
                              </strong>
                              <span style={{ fontSize: '0.62rem', color: 'var(--text-faint)' }}>
                                {start ? 'START' : `${r},${c}`}
                              </span>
                            </>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </CustomLab>
  );
}
