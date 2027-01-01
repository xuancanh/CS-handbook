import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Layers, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface StripsAction {
  name: string;
  pre: string[];
  add: string[];
  del: string[];
  isNoOp?: boolean;
}

interface PlanningProblem {
  id: 'cargo' | 'tire';
  label: string;
  init: string[];
  goals: string[];
  actions: StripsAction[];
}

const PROBLEMS: PlanningProblem[] = [
  {
    id: 'cargo',
    label: 'Domain A: Shared-Plane Air Cargo (hmax vs. hadd vs. hFF)',
    init: ['At(C1,SFO)', 'At(C2,SFO)', 'At(P1,SFO)'],
    goals: ['At(C1,JFK)', 'At(C2,JFK)'],
    actions: [
      { name: 'Load(C1,P1,SFO)', pre: ['At(C1,SFO)', 'At(P1,SFO)'], add: ['In(C1,P1)'], del: ['At(C1,SFO)'] },
      { name: 'Load(C2,P1,SFO)', pre: ['At(C2,SFO)', 'At(P1,SFO)'], add: ['In(C2,P1)'], del: ['At(C2,SFO)'] },
      { name: 'Fly(P1,SFO,JFK)', pre: ['At(P1,SFO)'], add: ['At(P1,JFK)'], del: ['At(P1,SFO)'] },
      { name: 'Fly(P1,JFK,SFO)', pre: ['At(P1,JFK)'], add: ['At(P1,SFO)'], del: ['At(P1,JFK)'] },
      { name: 'Unload(C1,P1,JFK)', pre: ['In(C1,P1)', 'At(P1,JFK)'], add: ['At(C1,JFK)'], del: ['In(C1,P1)'] },
      { name: 'Unload(C2,P1,JFK)', pre: ['In(C2,P1)', 'At(P1,JFK)'], add: ['At(C2,JFK)'], del: ['In(C2,P1)'] },
    ],
  },
  {
    id: 'tire',
    label: 'Domain B: Flat-Tire Swap (Mutexes & Axle Precondition)',
    init: ['At(Flat,Axle)', 'At(Spare,Trunk)'],
    goals: ['At(Spare,Axle)', 'At(Flat,Ground)'],
    actions: [
      {
        name: 'Remove(Flat,Axle)',
        pre: ['At(Flat,Axle)'],
        add: ['At(Flat,Ground)', 'Clear(Axle)'],
        del: ['At(Flat,Axle)'],
      },
      {
        name: 'PutOn(Spare,Axle)',
        pre: ['At(Spare,Trunk)', 'Clear(Axle)'],
        add: ['At(Spare,Axle)'],
        del: ['At(Spare,Trunk)', 'Clear(Axle)'],
      },
    ],
  },
];

interface LayerSnapshot {
  layerIdx: number;
  facts: string[];
  factMutexes: [string, string][];
  actionsFromPrev: StripsAction[];
  actionMutexes: [string, string][];
  goalsPresent: boolean;
  goalsNonMutex: boolean;
}

function pairKey(a: string, b: string): string {
  return a < b ? `${a}||${b}` : `${b}||${a}`;
}

function buildPlanningGraph(problem: PlanningProblem, useMutexes: boolean, maxLayers = 4) {
  const layers: LayerSnapshot[] = [];
  let curFacts = Array.from(new Set(problem.init));
  let curFactMutex = new Set<string>();

  const hasMutexPair = (items: string[], mutexSet: Set<string>) => {
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        if (mutexSet.has(pairKey(items[i], items[j]))) return true;
      }
    }
    return false;
  };

  layers.push({
    layerIdx: 0,
    facts: curFacts,
    factMutexes: [],
    actionsFromPrev: [],
    actionMutexes: [],
    goalsPresent: problem.goals.every((g) => curFacts.includes(g)),
    goalsNonMutex:
      problem.goals.every((g) => curFacts.includes(g)) && !hasMutexPair(problem.goals, curFactMutex),
  });

  for (let k = 0; k < maxLayers; k++) {
    const applicable: StripsAction[] = [];
    // No-Ops for existing facts
    for (const f of curFacts) {
      applicable.push({ name: `NoOp(${f})`, pre: [f], add: [f], del: [], isNoOp: true });
    }
    // Domain actions whose preconditions are all in curFacts and pairwise non-mutex
    for (const act of problem.actions) {
      if (act.pre.every((p) => curFacts.includes(p))) {
        if (!useMutexes || !hasMutexPair(act.pre, curFactMutex)) {
          applicable.push(act);
        }
      }
    }

    // Compute action mutexes if GraphPlan mode
    const actMutexSet = new Set<string>();
    const actMutexPairs: [string, string][] = [];
    if (useMutexes) {
      for (let i = 0; i < applicable.length; i++) {
        for (let j = i + 1; j < applicable.length; j++) {
          const a = applicable[i];
          const b = applicable[j];
          const inconsistentEffects =
            a.del.some((d) => b.add.includes(d)) || b.del.some((d) => a.add.includes(d));
          const interference =
            a.del.some((d) => b.pre.includes(d)) || b.del.some((d) => a.pre.includes(d));
          const competingNeeds = a.pre.some((pa) =>
            b.pre.some((pb) => pa !== pb && curFactMutex.has(pairKey(pa, pb)))
          );
          if (inconsistentEffects || interference || competingNeeds) {
            actMutexSet.add(pairKey(a.name, b.name));
            if (!a.isNoOp || !b.isNoOp) {
              actMutexPairs.push([a.name, b.name]);
            }
          }
        }
      }
    }

    // Next fact layer
    const nextFactsSet = new Set<string>();
    const achievers = new Map<string, StripsAction[]>();
    for (const act of applicable) {
      for (const f of act.add) {
        nextFactsSet.add(f);
        const list = achievers.get(f) ?? [];
        list.push(act);
        achievers.set(f, list);
      }
    }
    const nextFacts = Array.from(nextFactsSet);

    // Next fact mutexes (Inconsistent Support)
    const nextFactMutexSet = new Set<string>();
    const nextFactMutexPairs: [string, string][] = [];
    if (useMutexes) {
      for (let i = 0; i < nextFacts.length; i++) {
        for (let j = i + 1; j < nextFacts.length; j++) {
          const f1 = nextFacts[i];
          const f2 = nextFacts[j];
          const ach1 = achievers.get(f1) ?? [];
          const ach2 = achievers.get(f2) ?? [];
          let hasNonMutexPair = false;
          for (const a1 of ach1) {
            for (const a2 of ach2) {
              if (a1.name === a2.name || !actMutexSet.has(pairKey(a1.name, a2.name))) {
                hasNonMutexPair = true;
                break;
              }
            }
            if (hasNonMutexPair) break;
          }
          if (!hasNonMutexPair) {
            nextFactMutexSet.add(pairKey(f1, f2));
            nextFactMutexPairs.push([f1, f2]);
          }
        }
      }
    }

    curFacts = nextFacts;
    curFactMutex = nextFactMutexSet;

    const goalsPresent = problem.goals.every((g) => curFacts.includes(g));
    const goalsNonMutex = goalsPresent && !hasMutexPair(problem.goals, curFactMutex);

    layers.push({
      layerIdx: k + 1,
      facts: curFacts,
      factMutexes: nextFactMutexPairs,
      actionsFromPrev: applicable,
      actionMutexes: actMutexPairs,
      goalsPresent,
      goalsNonMutex,
    });

    if (goalsNonMutex && k >= 1) break;
  }

  return layers;
}

function computeRelaxedHeuristics(problem: PlanningProblem) {
  // Build pure RPG (no mutexes) until goals are present
  const layers = buildPlanningGraph(problem, false, 6);
  const firstLayerOfFact = new Map<string, number>();
  for (const layer of layers) {
    for (const f of layer.facts) {
      if (!firstLayerOfFact.has(f)) firstLayerOfFact.set(f, layer.layerIdx);
    }
  }

  // h_max
  const hMax = Math.max(...problem.goals.map((g) => firstLayerOfFact.get(g) ?? 99));

  // h_add: recursive additive cost in RPG
  const addCost = new Map<string, number>();
  for (const f of problem.init) addCost.set(f, 0);
  for (let iter = 0; iter < 10; iter++) {
    for (const act of problem.actions) {
      if (act.pre.every((p) => addCost.has(p))) {
        const c = 1 + act.pre.reduce((acc, p) => acc + (addCost.get(p) ?? 99), 0);
        for (const eff of act.add) {
          if (!addCost.has(eff) || c < (addCost.get(eff) ?? 99)) {
            addCost.set(eff, c);
          }
        }
      }
    }
  }
  const hAdd = problem.goals.reduce((acc, g) => acc + (addCost.get(g) ?? 99), 0);

  // h_FF: backward relaxed plan extraction picking earliest-layer achiever
  const goalLayer = hMax;
  const subgoalsByLayer = new Map<number, Set<string>>();
  const ensureSet = (lvl: number) => {
    if (!subgoalsByLayer.has(lvl)) subgoalsByLayer.set(lvl, new Set());
    return subgoalsByLayer.get(lvl)!;
  };
  for (const g of problem.goals) {
    ensureSet(firstLayerOfFact.get(g) ?? goalLayer).add(g);
  }

  const chosenActions: string[] = [];
  const helpfulActions: string[] = [];
  const satisfiedAt = new Set<string>(problem.init);

  for (let lvl = goalLayer; lvl >= 1; lvl--) {
    const goalsHere = Array.from(subgoalsByLayer.get(lvl) ?? []);
    for (const f of goalsHere) {
      if (satisfiedAt.has(f)) continue;
      // Pick earliest-precondition domain action achieving f whose preconditions all appear by lvl - 1
      const bestAct = problem.actions.find(
        (a) =>
          a.add.includes(f) &&
          a.pre.every((p) => (firstLayerOfFact.get(p) ?? 99) <= lvl - 1)
      );
      if (bestAct) {
        if (!chosenActions.includes(bestAct.name)) {
          chosenActions.push(bestAct.name);
          if (lvl === 1) helpfulActions.push(bestAct.name);
        }
        for (const eff of bestAct.add) satisfiedAt.add(eff);
        for (const p of bestAct.pre) {
          const pLvl = firstLayerOfFact.get(p) ?? 0;
          if (pLvl > 0) ensureSet(pLvl).add(p);
        }
      }
    }
  }

  return {
    hMax,
    hAdd,
    hFF: chosenActions.length,
    relaxedPlan: chosenActions.reverse(),
    helpfulActions,
  };
}

export function PddlRelaxedPlanLab() {
  const { reducedMotion } = useSlidePlayback();
  const [problemIdx, setProblemIdx] = useState(0);
  const [mode, setMode] = useState<'relaxed' | 'graphplan'>('relaxed');
  const [layerCursor, setLayerCursor] = useState(1);
  const wrapRef = useRef<HTMLDivElement>(null);

  const problem = PROBLEMS[problemIdx];
  const layers = useMemo(() => buildPlanningGraph(problem, mode === 'graphplan', 4), [problem, mode]);
  const heuristics = useMemo(() => computeRelaxedHeuristics(problem), [problem]);
  const maxCursor = layers.length - 1;
  const safeCursor = Math.min(layerCursor, maxCursor);
  const activeLayer = layers[safeCursor];

  useEffect(() => {
    if (reducedMotion || !wrapRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pddl-layer-card',
        { opacity: 0.65, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, [problemIdx, mode, safeCursor, reducedMotion]);

  return (
    <CustomLab
      title="PDDL / STRIPS Planning Graph & Delete-Relaxation (hFF / hadd / hmax) Lab"
      badge="Interactive Planner Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'relaxed' ? 'active' : ''}`}
            onClick={() => {
              setMode('relaxed');
              setLayerCursor(1);
            }}
          >
            Delete-Relaxation RPG (Del = ∅)
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'graphplan' ? 'active' : ''}`}
            onClick={() => {
              setMode('graphplan');
              setLayerCursor(1);
            }}
          >
            Full GraphPlan (With Mutexes)
          </button>
        </div>
      }
    >
      <div ref={wrapRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        <div className="step-pills">
          {PROBLEMS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              className={`step-pill ${idx === problemIdx ? 'active' : ''}`}
              onClick={() => {
                setProblemIdx(idx);
                setLayerCursor(1);
              }}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="lab-banner" style={{ padding: '0.45rem 0.75rem' }}>
          <div className="mono" style={{ fontSize: '0.78rem' }}>
            <strong>Init (P₀):</strong> {problem.init.join(', ')} · <strong>Goals:</strong>{' '}
            {problem.goals.join(' ∧ ')}
          </div>
          <div className="prim-controls">
            <button
              type="button"
              className="step-btn"
              disabled={safeCursor === 0}
              onClick={() => setLayerCursor((i) => Math.max(0, i - 1))}
            >
              <ChevronLeft size={14} /> Prev Layer
            </button>
            <span className="slide-counter">
              Layer P{safeCursor} / P{maxCursor}
            </span>
            <button
              type="button"
              className="step-btn primary"
              disabled={safeCursor === maxCursor}
              onClick={() => setLayerCursor((i) => Math.min(maxCursor, i + 1))}
            >
              Next Layer <ChevronRight size={14} />
            </button>
            <button type="button" className="step-btn" onClick={() => setLayerCursor(0)}>
              <RotateCcw size={13} />
            </button>
          </div>
        </div>

        {/* Heuristic comparison strip */}
        <div className="lab-grid-3">
          <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)', padding: '0.65rem 0.8rem' }}>
            <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
              hᵐᵃˣ (Admissible Max Level)
            </div>
            <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--accent)' }}>
              {heuristics.hMax}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Optimistic: ignores multiple parallel subgoals.
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)', padding: '0.65rem 0.8rem' }}>
            <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
              hᵃᵈᵈ (Inadmissible Sum)
            </div>
            <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--warn)' }}>
              {heuristics.hAdd}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Double-counts shared Fly / prerequisite costs.
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)', padding: '0.65rem 0.8rem' }}>
            <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
              hᶠᶠ (Relaxed Plan Length)
            </div>
            <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--ok)' }}>
              {heuristics.hFF}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Deduplicates shared actions: {heuristics.relaxedPlan.join(' → ')}
            </div>
          </div>
        </div>

        {/* Layer inspector */}
        <div className="lab-grid-2 pddl-layer-card">
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">
              <Layers size={13} style={{ marginRight: 5, verticalAlign: 'middle' }} />
              Fact Layer P{activeLayer.layerIdx} ({activeLayer.facts.length} fluents)
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.55rem' }}>
              {activeLayer.facts.map((f) => {
                const isGoal = problem.goals.includes(f);
                return (
                  <span
                    key={f}
                    className="mono"
                    style={{
                      fontSize: '0.75rem',
                      padding: '0.2rem 0.48rem',
                      borderRadius: 'var(--radius-xs)',
                      border: `1px solid ${isGoal ? 'var(--ok)' : 'var(--border-strong)'}`,
                      background: isGoal ? 'var(--ok-soft)' : 'var(--bg-subtle)',
                      color: isGoal ? 'var(--ok)' : 'var(--text)',
                      fontWeight: isGoal ? 700 : 500,
                    }}
                  >
                    {f} {isGoal ? '★Goal' : ''}
                  </span>
                );
              })}
            </div>
            <div
              className={`lab-banner ${
                activeLayer.goalsNonMutex
                  ? 'lab-banner--ok'
                  : activeLayer.goalsPresent
                  ? 'lab-banner--warn'
                  : ''
              }`}
              style={{ padding: '0.45rem 0.65rem', fontSize: '0.78rem' }}
            >
              {activeLayer.goalsNonMutex
                ? `Goals ALL present AND pairwise non-mutex at P${activeLayer.layerIdx}!`
                : activeLayer.goalsPresent
                ? `Goals appear at P${activeLayer.layerIdx}, BUT at least one pair is still MUTEX — must expand further!`
                : `Goals not yet reached at P${activeLayer.layerIdx}.`}
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">
              {activeLayer.layerIdx === 0
                ? 'Helpful Actions in A₀ (FF Guidance)'
                : `Actions A${activeLayer.layerIdx - 1} → P${activeLayer.layerIdx} & Mutexes`}
            </div>
            {activeLayer.layerIdx === 0 ? (
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <p style={{ margin: '0 0 0.4rem' }}>
                  <strong>Helpful Actions</strong> are domain actions in <code className="mono">A₀</code> selected by the
                  relaxed plan <code className="mono">Π⁺</code>:
                </p>
                <div className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                  {heuristics.helpfulActions.join(', ')}
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.78rem' }}>
                <div>
                  <strong>Domain Actions Applied:</strong>{' '}
                  <span className="mono" style={{ color: 'var(--accent)' }}>
                    {activeLayer.actionsFromPrev
                      .filter((a) => !a.isNoOp)
                      .map((a) => a.name)
                      .join(', ') || 'None'}
                  </span>
                </div>
                {mode === 'graphplan' ? (
                  <>
                    <div>
                      <strong style={{ color: 'var(--danger)' }}>Action Mutexes (A{activeLayer.layerIdx - 1}):</strong>
                      <div className="mono" style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                        {activeLayer.actionMutexes.length === 0
                          ? 'None'
                          : activeLayer.actionMutexes.slice(0, 6).map(([a, b]) => `${a} ⊗ ${b}`).join(' · ')}
                      </div>
                    </div>
                    <div>
                      <strong style={{ color: 'var(--warn)' }}>Fact Mutexes (P{activeLayer.layerIdx}):</strong>
                      <div className="mono" style={{ color: 'var(--text-secondary)', marginTop: 2 }}>
                        {activeLayer.factMutexes.length === 0
                          ? 'None (all facts compatible!)'
                          : activeLayer.factMutexes.slice(0, 6).map(([a, b]) => `${a} ⊗ ${b}`).join(' · ')}
                      </div>
                    </div>
                  </>
                ) : (
                  <div style={{ color: 'var(--text-muted)' }}>
                    Delete-Relaxation ignores all <code>Del</code> lists, so zero mutexes exist. Switch to{' '}
                    <strong>Full GraphPlan</strong> to watch mutexes block premature unloading!
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
