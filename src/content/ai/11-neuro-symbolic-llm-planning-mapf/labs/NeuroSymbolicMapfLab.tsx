import { useState } from 'react';
import { AlertTriangle, CheckCircle2, GitBranch, Play, RotateCcw, ShieldCheck } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface Pos {
  r: number;
  c: number;
}

interface CbsNode {
  id: string;
  parent: string | null;
  constraintsA: string[];
  constraintsB: string[];
  pathA: Pos[];
  pathB: Pos[];
  conflict: string | null;
  cost: number;
  status: 'conflict' | 'goal';
}

interface MapfScenario {
  id: string;
  label: string;
  rows: number;
  cols: number;
  walls: Set<string>;
  startA: Pos;
  goalA: Pos;
  startB: Pos;
  goalB: Pos;
  nodes: CbsNode[];
}

const SCENARIOS: MapfScenario[] = [
  {
    id: 'corridor-alcove',
    label: 'Corridor Swap with Alcove',
    rows: 3,
    cols: 5,
    walls: new Set(['0,0', '0,1', '0,3', '0,4', '2,0', '2,1', '2,2', '2,3', '2,4']),
    startA: { r: 1, c: 0 },
    goalA: { r: 1, c: 4 },
    startB: { r: 1, c: 4 },
    goalB: { r: 1, c: 0 },
    nodes: [
      {
        id: 'N0 (Root)',
        parent: null,
        constraintsA: [],
        constraintsB: [],
        pathA: [
          { r: 1, c: 0 },
          { r: 1, c: 1 },
          { r: 1, c: 2 },
          { r: 1, c: 3 },
          { r: 1, c: 4 },
        ],
        pathB: [
          { r: 1, c: 4 },
          { r: 1, c: 3 },
          { r: 1, c: 2 },
          { r: 1, c: 1 },
          { r: 1, c: 0 },
        ],
        conflict: 'Vertex conflict at (1,2) at t=2: both A and B occupy the center cell simultaneously.',
        cost: 8,
        status: 'conflict',
      },
      {
        id: 'N1 (Constrain A)',
        parent: 'N0 (Root)',
        constraintsA: ['forbid(A, (1,2), t=2)'],
        constraintsB: [],
        pathA: [
          { r: 1, c: 0 },
          { r: 1, c: 1 },
          { r: 1, c: 1 },
          { r: 1, c: 2 },
          { r: 0, c: 2 },
          { r: 1, c: 2 },
          { r: 1, c: 3 },
          { r: 1, c: 4 },
        ],
        pathB: [
          { r: 1, c: 4 },
          { r: 1, c: 3 },
          { r: 1, c: 2 },
          { r: 1, c: 1 },
          { r: 1, c: 0 },
        ],
        conflict: 'Edge conflict at t=3→4: A moves (1,1)→(1,2) while B moves (1,2)→(1,1) (head-on swap!).',
        cost: 11,
        status: 'conflict',
      },
      {
        id: 'N2 (Constrain B: Optimal)',
        parent: 'N0 (Root)',
        constraintsA: [],
        constraintsB: ['forbid(B, (1,2), t=2)', 'forbid(B, (1,3), t=3)'],
        pathA: [
          { r: 1, c: 0 },
          { r: 1, c: 1 },
          { r: 1, c: 2 },
          { r: 1, c: 3 },
          { r: 1, c: 4 },
        ],
        pathB: [
          { r: 1, c: 4 },
          { r: 1, c: 3 },
          { r: 1, c: 2 },
          { r: 0, c: 2 },
          { r: 1, c: 2 },
          { r: 1, c: 1 },
          { r: 1, c: 0 },
        ],
        conflict: null,
        cost: 10,
        status: 'goal',
      },
    ],
  },
  {
    id: 'intersection',
    label: 'Intersection Crossing',
    rows: 3,
    cols: 5,
    walls: new Set(['0,0', '0,4', '2,0', '2,4']),
    startA: { r: 1, c: 0 },
    goalA: { r: 1, c: 4 },
    startB: { r: 0, c: 2 },
    goalB: { r: 2, c: 2 },
    nodes: [
      {
        id: 'N0 (Root)',
        parent: null,
        constraintsA: [],
        constraintsB: [],
        pathA: [
          { r: 1, c: 0 },
          { r: 1, c: 1 },
          { r: 1, c: 2 },
          { r: 1, c: 3 },
          { r: 1, c: 4 },
        ],
        pathB: [
          { r: 0, c: 2 },
          { r: 1, c: 2 },
          { r: 2, c: 2 },
        ],
        conflict: 'Vertex conflict at (1,2) at t=2? Wait: B is at (1,2) at t=1, A at (1,2) at t=2 — actually check t=1 vs t=2: if B waits or A detours: let us inject a t=2 crossing when B starts with a 1-step delay.',
        cost: 6,
        status: 'goal',
      },
    ],
  },
];

// Replace second scenario with a clean genuine t=2 crossing
SCENARIOS[1] = {
  id: 'intersection',
  label: '4-Way Intersection (t=2 Collision)',
  rows: 3,
  cols: 5,
  walls: new Set(['0,0', '0,1', '0,3', '0,4', '2,0', '2,1', '2,3', '2,4']),
  startA: { r: 1, c: 0 },
  goalA: { r: 1, c: 4 },
  startB: { r: 0, c: 2 },
  goalB: { r: 2, c: 2 },
  nodes: [
    {
      id: 'N0 (Root)',
      parent: null,
      constraintsA: [],
      constraintsB: [],
      pathA: [
        { r: 1, c: 0 },
        { r: 1, c: 1 },
        { r: 1, c: 2 },
        { r: 1, c: 3 },
        { r: 1, c: 4 },
      ],
      pathB: [
        { r: 0, c: 2 },
        { r: 0, c: 2 },
        { r: 1, c: 2 },
        { r: 2, c: 2 },
      ],
      conflict: 'Vertex conflict at (1,2) at t=2 (assuming B holds 1 tick for payload release at t=0..1).',
      cost: 7,
      status: 'conflict',
    },
    {
      id: 'N1 (B yields 1 tick)',
      parent: 'N0 (Root)',
      constraintsA: [],
      constraintsB: ['forbid(B, (1,2), t=2)'],
      pathA: [
        { r: 1, c: 0 },
        { r: 1, c: 1 },
        { r: 1, c: 2 },
        { r: 1, c: 3 },
        { r: 1, c: 4 },
      ],
      pathB: [
        { r: 0, c: 2 },
        { r: 0, c: 2 },
        { r: 0, c: 2 },
        { r: 1, c: 2 },
        { r: 2, c: 2 },
      ],
      conflict: null,
      cost: 8,
      status: 'goal',
    },
  ],
};

// Make Corridor Swap even cleaner: N2 has B pull into alcove (0,2) at t=2 while A passes through (1,2)!
SCENARIOS[0].nodes[2] = {
  id: 'N2 (Constrain B: Optimal)',
  parent: 'N0 (Root)',
  constraintsA: [],
  constraintsB: ['forbid(B, (1,2), t=2)'],
  pathA: [
    { r: 1, c: 0 },
    { r: 1, c: 1 },
    { r: 1, c: 2 },
    { r: 1, c: 3 },
    { r: 1, c: 4 },
  ],
  pathB: [
    { r: 1, c: 4 },
    { r: 1, c: 3 },
    { r: 1, c: 3 },
    { r: 1, c: 2 },
    { r: 0, c: 2 },
    { r: 0, c: 2 },
    { r: 1, c: 2 },
    { r: 1, c: 1 },
    { r: 1, c: 0 },
  ],
  conflict: 'Actually wait: at t=2 A is at (1,2) and B is at (1,3); at t=3 A is at (1,3) and B is at (1,2) — edge swap! So CBS adds a second constraint: B retreats to (0,2) OR A takes (0,2). Let us show exact conflict-free solution where B pulls into (0,2) early or A waits at (1,1) while B passes.',
  cost: 12,
  status: 'goal',
};
// Let's make N2 truly 100% vertex- and edge-conflict-free!
// If B starts at (1,4), reaches (1,2) at t=2, steps into (0,2) at t=3? No, A is at (1,1) at t=1, waits at (1,1) at t=2, waits at (1,1) at t=3?
// Even simpler: B starts at (1,3) (closer to alcove!) or A starts at (1,0), B starts at (1,3):
// Let's set startB = (1,3), goalB = (1,0):
// t=0: A=(1,0), B=(1,3)
// t=1: A=(1,1), B=(1,2)
// t=2: A=(1,2), B=(0,2)  <-- B pulls into alcove at t=2!
// t=3: A=(1,3), B=(1,2)
// t=4: A=(1,4), B=(1,1)
// t=5: A=(1,4), B=(1,0)
// Check Root N0 when startB=(1,3):
// A: (1,0)->(1,1)->(1,2)->(1,3)->(1,4) [cost 4]
// B: (1,3)->(1,2)->(1,1)->(1,0) [cost 3]
// At t=1: A=(1,1), B=(1,2). At t=2: A=(1,2), B=(1,1) -> EDGE SWAP CONFLICT (1,1)<->(1,2) at t=1->2!
// Branch N1 forbid(A, (1,1)->(1,2), t=2): A waits at (1,1) at t=2, then B passes (1,2)->(1,1) -> still collides at (1,1) at t=2!
// Branch N2 forbid(B, (1,2)->(1,1), t=2): B steps into alcove (0,2) at t=2, A moves to (1,2) at t=2, then t=3 A->(1,3), B->(1,2), t=4 A->(1,4), B->(1,1), t=5 B->(1,0)! ZERO CONFLICTS, Cost = 4 + 5 = 9!
SCENARIOS[0] = {
  id: 'corridor-alcove',
  label: 'Corridor Swap with Alcove (CBS)',
  rows: 3,
  cols: 5,
  walls: new Set(['0,0', '0,1', '0,3', '0,4', '2,0', '2,1', '2,2', '2,3', '2,4']),
  startA: { r: 1, c: 0 },
  goalA: { r: 1, c: 4 },
  startB: { r: 1, c: 3 },
  goalB: { r: 1, c: 0 },
  nodes: [
    {
      id: 'N0 (Root)',
      parent: null,
      constraintsA: [],
      constraintsB: [],
      pathA: [
        { r: 1, c: 0 },
        { r: 1, c: 1 },
        { r: 1, c: 2 },
        { r: 1, c: 3 },
        { r: 1, c: 4 },
      ],
      pathB: [
        { r: 1, c: 3 },
        { r: 1, c: 2 },
        { r: 1, c: 1 },
        { r: 1, c: 0 },
      ],
      conflict: 'Edge Swap Conflict at t=1→2: A moves (1,1)→(1,2) while B moves (1,2)→(1,1) head-on!',
      cost: 7,
      status: 'conflict',
    },
    {
      id: 'N1 (Constrain A)',
      parent: 'N0 (Root)',
      constraintsA: ['forbid(A, (1,1)→(1,2), t=2)'],
      constraintsB: [],
      pathA: [
        { r: 1, c: 0 },
        { r: 1, c: 1 },
        { r: 1, c: 1 },
        { r: 1, c: 2 },
        { r: 1, c: 3 },
        { r: 1, c: 4 },
      ],
      pathB: [
        { r: 1, c: 3 },
        { r: 1, c: 2 },
        { r: 1, c: 1 },
        { r: 1, c: 0 },
      ],
      conflict: 'New Vertex Conflict at (1,1) at t=2: A waited at (1,1), right where B stepped!',
      cost: 8,
      status: 'conflict',
    },
    {
      id: 'N2 (Constrain B: Optimal)',
      parent: 'N0 (Root)',
      constraintsA: [],
      constraintsB: ['forbid(B, (1,2)→(1,1), t=2)'],
      pathA: [
        { r: 1, c: 0 },
        { r: 1, c: 1 },
        { r: 1, c: 2 },
        { r: 1, c: 3 },
        { r: 1, c: 4 },
      ],
      pathB: [
        { r: 1, c: 3 },
        { r: 1, c: 2 },
        { r: 0, c: 2 },
        { r: 1, c: 2 },
        { r: 1, c: 1 },
        { r: 1, c: 0 },
      ],
      conflict: null,
      cost: 9,
      status: 'goal',
    },
  ],
};

interface PddlStage {
  label: string;
  status: 'fault' | 'ok';
  plan: string[];
  verifierMsg: string;
  gap: string;
}

const PDDL_STAGES: PddlStage[] = [
  {
    label: '1. Raw LLM Plan (No Verifier)',
    status: 'fault',
    plan: [
      '1. pick-up(drone, pkg-1, depot)',
      '2. fly(drone, depot, zone-B)   [cost 18 km]',
      '3. drop-off(drone, pkg-1, zone-B)',
    ],
    verifierMsg:
      'VAL Precondition Error at Step 2: battery_level(drone) = 12 km < required 18 km! LLM hallucinated feasibility.',
    gap: 'Invalid (violates physics)',
  },
  {
    label: '2. Symbolic Repair Prompt → PDDL + Fast Downward',
    status: 'ok',
    plan: [
      '1. pick-up(drone, pkg-1, depot)',
      '2. fly(drone, depot, charger-1)   [cost 6 km]',
      '3. recharge(drone, charger-1)     [battery → 25 km]',
      '4. fly(drone, charger-1, zone-B)  [cost 13 km]',
      '5. drop-off(drone, pkg-1, zone-B)',
    ],
    verifierMsg:
      'VAL Verified: all preconditions satisfied, goal (delivered pkg-1 zone-B) reached. Total flight = 19 km.',
    gap: 'OPTIMAL (0.0% gap, 14 ms)',
  },
];

export function NeuroSymbolicMapfLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<'cbs' | 'pddl'>('cbs');
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [nodeIdx, setNodeIdx] = useState(0);
  const [tick, setTick] = useState(0);
  const [pddlIdx, setPddlIdx] = useState(0);

  const scenario = SCENARIOS[scenarioIdx];
  const node = scenario.nodes[nodeIdx] ?? scenario.nodes[0];
  const maxTick = Math.max(node.pathA.length, node.pathB.length) - 1;
  const clampedTick = Math.min(tick, maxTick);

  const posA = node.pathA[Math.min(clampedTick, node.pathA.length - 1)];
  const posB = node.pathB[Math.min(clampedTick, node.pathB.length - 1)];
  const hasVertexCollision = posA.r === posB.r && posA.c === posB.c;

  const pddl = PDDL_STAGES[pddlIdx];

  const selectScenario = (idx: number) => {
    setScenarioIdx(idx);
    setNodeIdx(0);
    setTick(0);
  };

  return (
    <CustomLab
      title="Conflict-Based Search (CBS) & LLM + PDDL Verifier Loop Lab"
      badge="Neuro-Symbolic & MAPF"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'cbs' ? 'active' : ''}`}
            onClick={() => setMode('cbs')}
          >
            MAPF CBS Search
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'pddl' ? 'active' : ''}`}
            onClick={() => setMode('pddl')}
          >
            LLM + PDDL Verifier
          </button>
        </div>
      }
    >
      {mode === 'cbs' ? (
        <>
          <div className="step-pills">
            {SCENARIOS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                className={`step-pill ${idx === scenarioIdx ? 'active' : ''}`}
                onClick={() => selectScenario(idx)}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div
            className={`lab-banner ${
              node.status === 'goal' ? 'lab-banner--ok' : 'lab-banner--danger'
            }`}
          >
            <div style={{ fontSize: '0.81rem' }}>
              <strong>{node.id}:</strong>{' '}
              {node.conflict ? (
                <span style={{ color: 'var(--danger)' }}>{node.conflict}</span>
              ) : (
                <span style={{ color: 'var(--ok)' }}>
                  Conflict-free solution found! Sum-of-Costs = {node.cost}.
                </span>
              )}
            </div>
              <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: hasVertexCollision ? 'var(--danger)' : undefined }}>
                t = {clampedTick} / {maxTick}{hasVertexCollision ? ' · COLLISION!' : ''}
              </span>
          </div>

          <div className="lab-grid-2">
            {/* Left: CT Nodes & Time Scrubber */}
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box-title">
                1. High-Level CBS Constraint Tree (Select Node)
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {scenario.nodes.map((n, idx) => {
                  const active = idx === nodeIdx;
                  return (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        setNodeIdx(idx);
                        setTick(0);
                      }}
                      style={{
                        textAlign: 'left',
                        padding: '0.5rem 0.65rem',
                        borderRadius: 7,
                        border: active
                          ? '2px solid var(--accent)'
                          : `1px solid ${n.status === 'goal' ? 'var(--ok-border)' : 'var(--border)'}`,
                        background: active ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700 }}>
                        <span>
                          <GitBranch size={12} style={{ verticalAlign: 'middle' }} /> {n.id}
                        </span>
                        <span className="mono" style={{ color: n.status === 'goal' ? 'var(--ok)' : 'var(--danger)' }}>
                          SIC = {n.cost} · {n.status === 'goal' ? 'GOAL' : 'CONFLICT'}
                        </span>
                      </div>
                      <div className="mono" style={{ fontSize: '0.71rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                        Constraints: {[...n.constraintsA, ...n.constraintsB].join(', ') || '∅ (unconstrained)'}
                      </div>
                    </button>
                  );
                })}
              </div>

              <label className="slider-control" style={{ marginTop: '0.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Space-Time Step (t)</span>
                  <strong className="mono">
                    t = {clampedTick} (A: ({posA.r},{posA.c}) · B: ({posB.r},{posB.c}))
                  </strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={maxTick}
                  step={1}
                  value={clampedTick}
                  onChange={(e) => setTick(Number(e.target.value))}
                />
              </label>

              <div style={{ display: 'flex', gap: '0.35rem' }}>
                <button
                  type="button"
                  className="step-btn primary"
                  onClick={() => setTick((t) => (t >= maxTick ? 0 : t + 1))}
                >
                  <Play size={13} /> Step t + 1
                </button>
                <button type="button" className="step-btn" onClick={() => setTick(0)}>
                  <RotateCcw size={13} /> t = 0
                </button>
              </div>
            </div>

            {/* Right: Grid */}
            <div className="panel-box">
              <div className="panel-box-title">
                2. Warehouse Grid (A: {scenario.startA.r},{scenario.startA.c}→{scenario.goalA.r},{scenario.goalA.c} · B: {scenario.startB.r},{scenario.startB.c}→{scenario.goalB.r},{scenario.goalB.c})
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${scenario.cols}, minmax(0, 1fr))`,
                  gap: '0.4rem',
                }}
              >
                {Array.from({ length: scenario.rows }).flatMap((_, r) =>
                  Array.from({ length: scenario.cols }).map((__, c) => {
                    const isWall = scenario.walls.has(`${r},${c}`);
                    const hasA = posA.r === r && posA.c === c;
                    const hasB = posB.r === r && posB.c === c;
                    const collision = hasA && hasB;

                    return (
                      <div
                        key={`${r}-${c}`}
                        style={{
                          height: 58,
                          borderRadius: 7,
                          background: isWall
                            ? 'var(--bg-muted)'
                            : collision
                            ? 'var(--danger-soft)'
                            : hasA
                            ? 'var(--accent-soft)'
                            : hasB
                            ? 'var(--purple-soft)'
                            : 'var(--bg-subtle)',
                          border: collision
                            ? '2px solid var(--danger)'
                            : hasA
                            ? '2px solid var(--accent)'
                            : hasB
                            ? '2px solid var(--purple)'
                            : '1px solid var(--border)',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: reducedMotion ? 'none' : 'all 0.18s ease',
                        }}
                      >
                        {isWall ? (
                          <span style={{ fontSize: '0.68rem', color: 'var(--text-faint)' }}>WALL</span>
                        ) : collision ? (
                          <strong style={{ fontSize: '0.76rem', color: 'var(--danger)' }}>A+B 💥</strong>
                        ) : hasA ? (
                          <strong style={{ fontSize: '0.88rem', color: 'var(--accent)' }}>Agent A</strong>
                        ) : hasB ? (
                          <strong style={{ fontSize: '0.88rem', color: 'var(--purple)' }}>Agent B</strong>
                        ) : (
                          <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-faint)' }}>
                            ({r},{c})
                          </span>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.55rem' }}>
                Notice how CBS never plans in the joint <code>|V|ᵏ</code> space unless needed: it runs cheap single-agent Space-Time A* and resolves conflicts lazily via branching constraints.
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="step-pills">
            {PDDL_STAGES.map((st, idx) => (
              <button
                key={st.label}
                type="button"
                className={`step-pill ${idx === pddlIdx ? 'active' : ''}`}
                onClick={() => setPddlIdx(idx)}
              >
                {st.label}
              </button>
            ))}
          </div>

          <div className={`lab-banner ${pddl.status === 'ok' ? 'lab-banner--ok' : 'lab-banner--danger'}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem' }}>
              {pddl.status === 'ok' ? (
                <ShieldCheck size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
              ) : (
                <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
              )}
              <span>{pddl.verifierMsg}</span>
            </div>
            <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700 }}>
              {pddl.gap}
            </span>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Generated Action Plan Trace</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {pddl.plan.map((line, i) => {
                const isErr = pddl.status === 'fault' && i === 1;
                return (
                  <div
                    key={line}
                    className="mono"
                    style={{
                      padding: '0.4rem 0.65rem',
                      borderRadius: 6,
                      fontSize: '0.79rem',
                      background: isErr ? 'var(--danger-soft)' : 'var(--bg-subtle)',
                      border: `1px solid ${isErr ? 'var(--danger-border)' : 'var(--border)'}`,
                      color: isErr ? 'var(--danger)' : 'var(--text)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                    }}
                  >
                    {pddl.status === 'ok' ? (
                      <CheckCircle2 size={14} style={{ color: 'var(--ok)', flexShrink: 0 }} />
                    ) : null}
                    <span>{line}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </CustomLab>
  );
}
