import { useMemo, useState } from 'react';
import { GitMerge, RotateCcw, StepForward, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface DfaPreset {
  id: string;
  name: string;
  description: string;
  states: string[];
  start: string;
  accept: string[];
  trans: Record<string, { '0': string; '1': string }>;
}

const PRESETS: DfaPreset[] = [
  {
    id: 'classic6',
    name: '6-State Redundant (Hopcroft Classic)',
    description: 'Two redundant pairs {A,B} and {C,D} collapse down to 3 canonical Myhill–Nerode equivalence classes.',
    states: ['A', 'B', 'C', 'D', 'E', 'F'],
    start: 'A',
    accept: ['C', 'D', 'E'],
    trans: {
      A: { '0': 'B', '1': 'C' },
      B: { '0': 'A', '1': 'D' },
      C: { '0': 'E', '1': 'F' },
      D: { '0': 'E', '1': 'F' },
      E: { '0': 'E', '1': 'F' },
      F: { '0': 'F', '1': 'F' },
    },
  },
  {
    id: 'even-zeros-split',
    name: '4-State Even-0s (Duplicate Parity)',
    description: 'Two copies of even-0s and two copies of odd-0s collapse to the unique 2-state canonical DFA.',
    states: ['q0', 'q1', 'q2', 'q3'],
    start: 'q0',
    accept: ['q0', 'q2'],
    trans: {
      q0: { '0': 'q1', '1': 'q2' },
      q1: { '0': 'q0', '1': 'q3' },
      q2: { '0': 'q3', '1': 'q0' },
      q3: { '0': 'q2', '1': 'q1' },
    },
  },
  {
    id: 'sipser-ex',
    name: '5-State Already-Nearly-Minimal',
    description: 'Only {q1, q3} stay equivalent across every suffix extension z ∈ {0,1}*; yields 4 canonical states.',
    states: ['q0', 'q1', 'q2', 'q3', 'q4'],
    start: 'q0',
    accept: ['q4'],
    trans: {
      q0: { '0': 'q1', '1': 'q2' },
      q1: { '0': 'q4', '1': 'q2' },
      q2: { '0': 'q3', '1': 'q0' },
      q3: { '0': 'q4', '1': 'q2' },
      q4: { '0': 'q4', '1': 'q4' },
    },
  },
];

interface HopcroftSnapshot {
  stepTitle: string;
  detail: string;
  splitterLabel: string;
  symbol: '0' | '1' | null;
  preimage: string[];
  partition: string[][];
  worklist: string[][];
}

function sameBlock(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const setB = new Set(b);
  return a.every((x) => setB.has(x));
}

function runHopcroft(dfa: DfaPreset): HopcroftSnapshot[] {
  const accepting = dfa.states.filter((s) => dfa.accept.includes(s)).sort();
  const nonAccepting = dfa.states.filter((s) => !dfa.accept.includes(s)).sort();

  let P: string[][] = [];
  if (nonAccepting.length > 0) P.push(nonAccepting);
  if (accepting.length > 0) P.push(accepting);

  const initialSmaller =
    accepting.length > 0 && nonAccepting.length > 0
      ? accepting.length <= nonAccepting.length
        ? accepting
        : nonAccepting
      : P[0];
  let W: string[][] = [initialSmaller];

  const snapshots: HopcroftSnapshot[] = [
    {
      stepTitle: 'Initial partition P₀ = {F, Q \\ F}',
      detail: `Split into accepting (${accepting.join(', ')}) and non-accepting (${nonAccepting.join(', ')}). Put the smaller block {${initialSmaller.join(', ')}} into worklist W.`,
      splitterLabel: `{${initialSmaller.join(', ')}}`,
      symbol: null,
      preimage: [],
      partition: P.map((b) => [...b]),
      worklist: W.map((b) => [...b]),
    },
  ];

  let safety = 0;
  while (W.length > 0 && safety < 40) {
    safety++;
    const A = W.shift()!;
    const setA = new Set(A);

    for (const sym of ['0', '1'] as const) {
      const X = dfa.states.filter((s) => setA.has(dfa.trans[s][sym])).sort();
      const setX = new Set(X);
      const nextP: string[][] = [];
      let splitCount = 0;

      for (const Y of P) {
        const inter = Y.filter((s) => setX.has(s));
        const diff = Y.filter((s) => !setX.has(s));
        if (inter.length > 0 && diff.length > 0) {
          splitCount++;
          nextP.push(inter, diff);
          const inWIdx = W.findIndex((b) => sameBlock(b, Y));
          if (inWIdx >= 0) {
            W.splice(inWIdx, 1, inter, diff);
          } else {
            W.push(inter.length <= diff.length ? inter : diff);
          }
        } else {
          nextP.push(Y);
        }
      }

      P = nextP;
      snapshots.push({
        stepTitle: splitCount > 0 ? `Split on ({${A.join(',')}}, '${sym}')` : `Checked ({${A.join(',')}}, '${sym}') — no split`,
        detail:
          splitCount > 0
            ? `Preimage X = δ⁻¹({${A.join(',')}}, '${sym}') = {${X.join(',')}} splits ${splitCount} block(s); push smaller half to W.`
            : `Preimage X = δ⁻¹({${A.join(',')}}, '${sym}') = {${X.join(',') || '∅'}} leaves every block intact.`,
        splitterLabel: `{${A.join(',')}}`,
        symbol: sym,
        preimage: X,
        partition: P.map((b) => [...b]),
        worklist: W.map((b) => [...b]),
      });
    }
  }

  return snapshots;
}

function findDistinguishingWitness(dfa: DfaPreset, s1: string, s2: string): string | null {
  const queue: { a: string; b: string; w: string }[] = [{ a: s1, b: s2, w: '' }];
  const visited = new Set<string>([`${s1}|${s2}`]);
  while (queue.length > 0) {
    const { a, b, w } = queue.shift()!;
    if (dfa.accept.includes(a) !== dfa.accept.includes(b)) {
      return w === '' ? 'ε' : w;
    }
    if (w.length >= 6) continue;
    for (const sym of ['0', '1'] as const) {
      const na = dfa.trans[a][sym];
      const nb = dfa.trans[b][sym];
      const key = `${na}|${nb}`;
      if (!visited.has(key)) {
        visited.add(key);
        queue.push({ a: na, b: nb, w: w + sym });
      }
    }
  }
  return null;
}

export function HopcroftDfaMinimizeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<string>(PRESETS[0].id);
  const [stepIdx, setStepIdx] = useState<number>(0);

  const dfa = useMemo(() => PRESETS.find((p) => p.id === presetId) ?? PRESETS[0], [presetId]);
  const snapshots = useMemo(() => runHopcroft(dfa), [dfa]);
  const safeIdx = Math.min(stepIdx, snapshots.length - 1);
  const snap = snapshots[safeIdx];
  const finalPartition = snapshots[snapshots.length - 1].partition;

  const matrix = useMemo(() => {
    const map: Record<string, string | null> = {};
    for (let i = 0; i < dfa.states.length; i++) {
      for (let j = 0; j < i; j++) {
        map[`${dfa.states[i]}|${dfa.states[j]}`] = findDistinguishingWitness(dfa, dfa.states[i], dfa.states[j]);
      }
    }
    return map;
  }, [dfa]);

  const blockColors = [
    { bg: 'var(--accent-soft)', bd: 'var(--accent-border)', fg: 'var(--accent)' },
    { bg: 'var(--ok-soft)', bd: 'var(--ok-border)', fg: 'var(--ok)' },
    { bg: 'var(--purple-soft)', bd: 'var(--purple-border)', fg: 'var(--purple)' },
    { bg: 'var(--warn-soft)', bd: 'var(--warn-border)', fg: 'var(--warn)' },
    { bg: 'var(--teal-soft)', bd: 'var(--teal-border)', fg: 'var(--teal)' },
  ];

  const switchPreset = (id: string) => {
    setPresetId(id);
    setStepIdx(0);
  };

  return (
    <CustomLab
      title="Hopcroft O(n log n) Partition Refinement & Myhill–Nerode Matrix"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={safeIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
          >
            Prev
          </button>
          <button
            type="button"
            className="step-btn primary"
            disabled={safeIdx >= snapshots.length - 1}
            onClick={() => setStepIdx((i) => Math.min(snapshots.length - 1, i + 1))}
          >
            <StepForward size={13} /> Step Split
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => setStepIdx(snapshots.length - 1)}
            disabled={safeIdx >= snapshots.length - 1}
          >
            <Sparkles size={13} /> Final
          </button>
          <button type="button" className="step-btn" onClick={() => setStepIdx(0)}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div className="step-pills">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`step-pill ${p.id === presetId ? 'active' : ''}`}
            onClick={() => switchPreset(p.id)}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="lab-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.84rem' }}>
          <GitMerge size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
          <span>
            <strong>
              Step {safeIdx + 1}/{snapshots.length} — {snap.stepTitle}:
            </strong>{' '}
            {snap.detail}
          </span>
        </div>
        <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--ok)', fontWeight: 600 }}>
          {dfa.states.length} → {finalPartition.length} states
        </span>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">Current Partition Blocks (P) & Worklist (W)</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
            {snap.partition.map((block, bIdx) => {
              const col = blockColors[bIdx % blockColors.length];
              const isInW = snap.worklist.some((w) => sameBlock(w, block));
              return (
                <div
                  key={block.join('-')}
                  style={{
                    padding: '0.55rem 0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    border: `2px solid ${col.bd}`,
                    background: col.bg,
                    transition: reducedMotion ? 'none' : 'all 0.2s ease',
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: col.fg }}>
                    [{block.join(', ')}]
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    {dfa.accept.includes(block[0]) ? 'Accepting' : 'Non-accept'}
                    {isInW ? ' · in W' : ''}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            <strong>Worklist W:</strong>{' '}
            <span className="mono">
              {snap.worklist.length > 0 ? snap.worklist.map((b) => `{${b.join(',')}}`).join(', ') : '∅ (done!)'}
            </span>
          </div>
          {snap.symbol !== null && (
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
              <strong>Active Splitter:</strong>{' '}
              <span className="mono">
                ({snap.splitterLabel}, &apos;{snap.symbol}&apos;) ⇒ X = {'{'}
                {snap.preimage.join(', ') || '∅'}
                {'}'}
              </span>
            </div>
          )}
        </div>

        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">Myhill–Nerode Witness Table (Shortest z Separating States)</div>
          <div style={{ overflowX: 'auto' }}>
            <table className="state-trace-table">
              <thead>
                <tr>
                  <th />
                  {dfa.states.slice(0, -1).map((colS) => (
                    <th key={colS} style={{ textAlign: 'center' }}>
                      {colS}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dfa.states.slice(1).map((rowS, rIdx) => (
                  <tr key={rowS}>
                    <td className="mono" style={{ fontWeight: 700 }}>
                      {rowS}
                    </td>
                    {dfa.states.slice(0, -1).map((colS, cIdx) => {
                      if (cIdx > rIdx) {
                        return <td key={colS} style={{ background: 'var(--bg-subtle)' }} />;
                      }
                      const witness = matrix[`${rowS}|${colS}`];
                      const isEq = witness === null;
                      return (
                        <td
                          key={colS}
                          className="mono"
                          style={{
                            textAlign: 'center',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            background: isEq ? 'var(--ok-soft)' : 'transparent',
                            color: isEq ? 'var(--ok)' : 'var(--text-secondary)',
                          }}
                          title={isEq ? `${rowS} ≡ ${colS} (equivalent for all suffixes)` : `Separated by "${witness}"`}
                        >
                          {isEq ? '≡' : witness}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
            Cells marked <strong className="mono" style={{ color: 'var(--ok)' }}>≡</strong> have no distinguishing suffix and merge in the canonical minimal DFA.
          </div>
        </div>
      </div>

      {/* Canonical Transition Table */}
      <div className="panel-box">
        <div className="panel-box-title">Resulting Canonical Minimal DFA ({finalPartition.length} Equivalence Classes)</div>
        <table className="state-trace-table">
          <thead>
            <tr>
              <th>Class</th>
              <th>Original States</th>
              <th>On 0</th>
              <th>On 1</th>
              <th>Accepting?</th>
            </tr>
          </thead>
          <tbody>
            {finalPartition.map((block, idx) => {
              const rep = block[0];
              const dest0 = finalPartition.findIndex((b) => b.includes(dfa.trans[rep]['0']));
              const dest1 = finalPartition.findIndex((b) => b.includes(dfa.trans[rep]['1']));
              const isStart = block.includes(dfa.start);
              const isAcc = dfa.accept.includes(rep);
              return (
                <tr key={idx}>
                  <td className="mono" style={{ fontWeight: 700 }}>
                    {isStart ? '→ ' : ''}C{idx}
                  </td>
                  <td className="mono">{`{${block.join(', ')}}`}</td>
                  <td className="mono">C{dest0}</td>
                  <td className="mono">C{dest1}</td>
                  <td>{isAcc ? <strong style={{ color: 'var(--ok)' }}>YES ★</strong> : 'no'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </CustomLab>
  );
}
