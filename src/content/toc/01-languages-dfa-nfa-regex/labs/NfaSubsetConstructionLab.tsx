import { useMemo, useState } from 'react';
import { Play, RotateCcw, StepForward, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface NfaTransition {
  from: string;
  symbol: '0' | '1' | 'ε';
  to: string[];
}

interface NfaPreset {
  id: string;
  name: string;
  description: string;
  states: { id: string; x: number; y: number }[];
  start: string;
  accept: string[];
  transitions: NfaTransition[];
  defaultInput: string;
  hasEpsilon?: boolean;
}

const PRESETS: NfaPreset[] = [
  {
    id: 'ends01',
    name: 'Ends with 01',
    description: '3-state NFA recognizing Σ*01. Subset construction yields 3 reachable DFA states.',
    states: [
      { id: 'q0', x: 75, y: 105 },
      { id: 'q1', x: 205, y: 105 },
      { id: 'q2', x: 335, y: 105 },
    ],
    start: 'q0',
    accept: ['q2'],
    transitions: [
      { from: 'q0', symbol: '0', to: ['q0', 'q1'] },
      { from: 'q0', symbol: '1', to: ['q0'] },
      { from: 'q1', symbol: '1', to: ['q2'] },
    ],
    defaultInput: '1001',
  },
  {
    id: 'third-last-1',
    name: '1 at 3rd-from-last',
    description: '4-state NFA for Σ*1(0|1)². Deterministic equivalent blows up to 2³ = 8 states.',
    states: [
      { id: 'q0', x: 60, y: 105 },
      { id: 'q1', x: 165, y: 105 },
      { id: 'q2', x: 270, y: 105 },
      { id: 'q3', x: 375, y: 105 },
    ],
    start: 'q0',
    accept: ['q3'],
    transitions: [
      { from: 'q0', symbol: '0', to: ['q0'] },
      { from: 'q0', symbol: '1', to: ['q0', 'q1'] },
      { from: 'q1', symbol: '0', to: ['q2'] },
      { from: 'q1', symbol: '1', to: ['q2'] },
      { from: 'q2', symbol: '0', to: ['q3'] },
      { from: 'q2', symbol: '1', to: ['q3'] },
    ],
    defaultInput: '0101',
  },
  {
    id: 'eps-10',
    name: 'ε-NFA: (0|1)*10',
    description: 'Uses an ε-transition between prefix loop and suffix detector to show ε-closure.',
    states: [
      { id: 'q0', x: 65, y: 105 },
      { id: 'q1', x: 175, y: 105 },
      { id: 'q2', x: 280, y: 105 },
      { id: 'q3', x: 380, y: 105 },
    ],
    start: 'q0',
    accept: ['q3'],
    transitions: [
      { from: 'q0', symbol: '0', to: ['q0'] },
      { from: 'q0', symbol: '1', to: ['q0'] },
      { from: 'q0', symbol: 'ε', to: ['q1'] },
      { from: 'q1', symbol: '1', to: ['q2'] },
      { from: 'q2', symbol: '0', to: ['q3'] },
    ],
    defaultInput: '0110',
    hasEpsilon: true,
  },
];

function stateKey(set: string[]): string {
  return set.length === 0 ? '∅' : `{${set.join(',')}}`;
}

function sortUnique(ids: Iterable<string>): string[] {
  return Array.from(new Set(ids)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

function epsilonClosure(nfa: NfaPreset, seeds: string[]): string[] {
  const visited = new Set<string>(seeds);
  const stack = [...seeds];
  while (stack.length > 0) {
    const cur = stack.pop()!;
    for (const tr of nfa.transitions) {
      if (tr.from === cur && tr.symbol === 'ε') {
        for (const nxt of tr.to) {
          if (!visited.has(nxt)) {
            visited.add(nxt);
            stack.push(nxt);
          }
        }
      }
    }
  }
  return sortUnique(visited);
}

function moveSet(nfa: NfaPreset, states: string[], sym: '0' | '1'): string[] {
  const raw: string[] = [];
  for (const s of states) {
    for (const tr of nfa.transitions) {
      if (tr.from === s && tr.symbol === sym) {
        raw.push(...tr.to);
      }
    }
  }
  return epsilonClosure(nfa, sortUnique(raw));
}

interface DfaRow {
  key: string;
  members: string[];
  accepting: boolean;
  on0: string;
  on1: string;
}

function buildSubsetDfa(nfa: NfaPreset): { startKey: string; rows: DfaRow[] } {
  const startSet = epsilonClosure(nfa, [nfa.start]);
  const startK = stateKey(startSet);
  const seen = new Map<string, string[]>();
  seen.set(startK, startSet);
  const queue: string[][] = [startSet];
  const rows: DfaRow[] = [];

  while (queue.length > 0) {
    const cur = queue.shift()!;
    const k = stateKey(cur);
    const next0 = moveSet(nfa, cur, '0');
    const next1 = moveSet(nfa, cur, '1');
    const k0 = stateKey(next0);
    const k1 = stateKey(next1);
    if (!seen.has(k0)) {
      seen.set(k0, next0);
      queue.push(next0);
    }
    if (!seen.has(k1)) {
      seen.set(k1, next1);
      queue.push(next1);
    }
    rows.push({
      key: k,
      members: cur,
      accepting: cur.some((s) => nfa.accept.includes(s)),
      on0: k0,
      on1: k1,
    });
  }

  return { startKey: startK, rows };
}

export function NfaSubsetConstructionLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<string>(PRESETS[0].id);
  const [revealedCount, setRevealedCount] = useState<number>(1);
  const [inputStr, setInputStr] = useState<string>(PRESETS[0].defaultInput);
  const [traceIdx, setTraceIdx] = useState<number>(0);

  const preset = useMemo(() => PRESETS.find((p) => p.id === presetId) ?? PRESETS[0], [presetId]);
  const dfa = useMemo(() => buildSubsetDfa(preset), [preset]);

  const cleanInput = useMemo(
    () =>
      inputStr
        .split('')
        .filter((c) => c === '0' || c === '1')
        .slice(0, 10)
        .join(''),
    [inputStr]
  );

  const trace = useMemo(() => {
    const steps: { pos: number; sym: string | null; subset: string[]; key: string; accepting: boolean }[] = [];
    let cur = epsilonClosure(preset, [preset.start]);
    steps.push({
      pos: 0,
      sym: null,
      subset: cur,
      key: stateKey(cur),
      accepting: cur.some((s) => preset.accept.includes(s)),
    });
    for (let i = 0; i < cleanInput.length; i++) {
      const sym = cleanInput[i] as '0' | '1';
      cur = moveSet(preset, cur, sym);
      steps.push({
        pos: i + 1,
        sym,
        subset: cur,
        key: stateKey(cur),
        accepting: cur.some((s) => preset.accept.includes(s)),
      });
    }
    return steps;
  }, [preset, cleanInput]);

  const safeTraceIdx = Math.min(traceIdx, trace.length - 1);
  const currentStep = trace[safeTraceIdx];
  const activeSet = new Set(currentStep.subset);
  const visibleRows = dfa.rows.slice(0, Math.min(revealedCount, dfa.rows.length));
  const finalAccepted = trace[trace.length - 1]?.accepting ?? false;

  const switchPreset = (id: string) => {
    const next = PRESETS.find((p) => p.id === id) ?? PRESETS[0];
    setPresetId(id);
    setRevealedCount(1);
    setInputStr(next.defaultInput);
    setTraceIdx(0);
  };

  const transitionStyle = reducedMotion ? 'none' : 'fill 0.2s ease, stroke 0.2s ease';

  return (
    <CustomLab
      title="Rabin–Scott 2^Q Subset Construction & Dual Trace"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            onClick={() => setRevealedCount((c) => Math.min(dfa.rows.length, c + 1))}
            disabled={revealedCount >= dfa.rows.length}
          >
            <StepForward size={13} /> Expand Subset
          </button>
          <button
            type="button"
            className="step-btn primary"
            onClick={() => setRevealedCount(dfa.rows.length)}
            disabled={revealedCount >= dfa.rows.length}
          >
            <Sparkles size={13} /> Build All ({dfa.rows.length})
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setRevealedCount(1);
              setTraceIdx(0);
            }}
          >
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
        <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>{preset.description}</div>
        <div className="mono" style={{ fontSize: '0.77rem', color: 'var(--accent)', fontWeight: 600 }}>
          |Q| = {preset.states.length} · 2^|Q| = {2 ** preset.states.length} · reachable DFA = {dfa.rows.length}
        </div>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">NFA View (Active Subset Highlighted)</div>
          <svg
            viewBox="0 0 435 190"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label={`NFA state diagram for ${preset.name}`}
          >
            <defs>
              <marker id="nfaLabArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
              </marker>
              <marker id="nfaLabEps" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
              </marker>
            </defs>

            {/* Start arrow */}
            <line x1={12} y1={105} x2={preset.states[0].x - 26} y2={105} stroke="var(--accent)" strokeWidth="2" markerEnd="url(#nfaLabArr)" />

            {/* Self loop on q0 */}
            <path
              d={`M ${preset.states[0].x - 14} 84 C ${preset.states[0].x - 28} 32, ${preset.states[0].x + 28} 32, ${preset.states[0].x + 14} 84`}
              fill="none"
              stroke="var(--text-muted)"
              strokeWidth="1.5"
              markerEnd="url(#nfaLabArr)"
            />
            <text x={preset.states[0].x} y={36} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
              0, 1
            </text>

            {/* Forward transitions */}
            {preset.transitions
              .filter((t) => !(t.from === 'q0' && t.to.length === 1 && t.to[0] === 'q0'))
              .map((tr, i) => {
                const fromNode = preset.states.find((s) => s.id === tr.from)!;
                const targets = tr.to.filter((id) => id !== tr.from);
                return targets.map((targetId) => {
                  const toNode = preset.states.find((s) => s.id === targetId)!;
                  const isEps = tr.symbol === 'ε';
                  const yOff = tr.symbol === '0' && tr.from !== 'q2' ? -10 : 0;
                  const labelText =
                    preset.id === 'third-last-1' && tr.from !== 'q0' && tr.symbol === '0'
                      ? '0, 1'
                      : preset.id === 'third-last-1' && tr.from !== 'q0' && tr.symbol === '1'
                      ? ''
                      : tr.symbol;
                  if (!labelText) return null;
                  return (
                    <g key={`${tr.from}-${targetId}-${tr.symbol}-${i}`}>
                      <line
                        x1={fromNode.x + 24}
                        y1={fromNode.y + yOff * 0.1}
                        x2={toNode.x - 26}
                        y2={toNode.y + yOff * 0.1}
                        stroke={isEps ? 'var(--purple)' : 'var(--text-muted)'}
                        strokeWidth={isEps ? 1.8 : 1.5}
                        strokeDasharray={isEps ? '5 3' : undefined}
                        markerEnd={isEps ? 'url(#nfaLabEps)' : 'url(#nfaLabArr)'}
                      />
                      <text
                        x={(fromNode.x + toNode.x) / 2}
                        y={fromNode.y - 12}
                        textAnchor="middle"
                        fontSize="11.5"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={isEps ? 'var(--purple)' : 'var(--accent)'}
                      >
                        {labelText}
                      </text>
                    </g>
                  );
                });
              })}

            {/* State circles */}
            {preset.states.map((s) => {
              const isActive = activeSet.has(s.id);
              const isAcc = preset.accept.includes(s.id);
              return (
                <g key={s.id}>
                  <circle
                    cx={s.x}
                    cy={s.y}
                    r={22}
                    fill={isActive ? (isAcc ? 'var(--ok-soft)' : 'var(--accent-soft)') : 'var(--bg-elevated)'}
                    stroke={isActive ? (isAcc ? 'var(--ok)' : 'var(--accent)') : 'var(--border-strong)'}
                    strokeWidth={isActive ? 2.5 : 1.6}
                    style={{ transition: transitionStyle }}
                  />
                  {isAcc && (
                    <circle
                      cx={s.x}
                      cy={s.y}
                      r={17}
                      fill="none"
                      stroke={isActive ? 'var(--ok)' : 'var(--border-strong)'}
                      strokeWidth="1.4"
                    />
                  )}
                  <text
                    x={s.x}
                    y={s.y + 4}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={isActive ? (isAcc ? 'var(--ok)' : 'var(--accent)') : 'var(--text)'}
                  >
                    {s.id}
                  </text>
                </g>
              );
            })}

            <text x={217} y={168} textAnchor="middle" fontSize="11" fill="var(--text-muted)">
              Active NFA subset at step {safeTraceIdx}: {currentStep.key}
              {preset.hasEpsilon && safeTraceIdx === 0 ? ' (includes ε-closure of q0!)' : ''}
            </text>
          </svg>
        </div>

        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">
            Subset DFA Table ({visibleRows.length} / {dfa.rows.length} rows expanded)
          </div>
          <div style={{ maxHeight: 205, overflowY: 'auto' }}>
            <table className="state-trace-table">
              <thead>
                <tr>
                  <th>DFA Subset State</th>
                  <th>On 0</th>
                  <th>On 1</th>
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((row) => {
                  const isCurrent = row.key === currentStep.key;
                  return (
                    <tr
                      key={row.key}
                      className={`state-trace-row ${isCurrent ? 'changed' : ''}`}
                      style={isCurrent ? { background: row.accepting ? 'var(--ok-soft)' : 'var(--accent-soft)' } : undefined}
                    >
                      <td className="mono" style={{ fontSize: '0.77rem', fontWeight: isCurrent ? 700 : 500 }}>
                        {row.key === dfa.startKey ? '→ ' : ''}
                        {row.key}
                        {row.accepting ? ' ★' : ''}
                      </td>
                      <td className="mono" style={{ fontSize: '0.77rem' }}>{row.on0}</td>
                      <td className="mono" style={{ fontSize: '0.77rem' }}>{row.on1}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* String Tracer */}
      <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <label htmlFor="nfa-lab-input" style={{ fontSize: '0.8rem', fontWeight: 600 }}>
              Binary input:
            </label>
            <input
              id="nfa-lab-input"
              type="text"
              value={inputStr}
              onChange={(e) => {
                setInputStr(e.target.value.replace(/[^01]/g, '').slice(0, 10));
                setTraceIdx(0);
              }}
              className="mono"
              style={{
                padding: '0.3rem 0.55rem',
                borderRadius: 'var(--radius-xs)',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-code)',
                color: 'var(--text)',
                width: 140,
                fontSize: '0.83rem',
              }}
            />
            <span style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>
              ({cleanInput.length} bits, max 10)
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <button
              type="button"
              className="step-btn"
              disabled={safeTraceIdx === 0}
              onClick={() => setTraceIdx((i) => Math.max(0, i - 1))}
            >
              Prev bit
            </button>
            <button
              type="button"
              className="step-btn primary"
              disabled={safeTraceIdx >= trace.length - 1}
              onClick={() => setTraceIdx((i) => Math.min(trace.length - 1, i + 1))}
            >
              <Play size={12} /> Next bit
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={() => setTraceIdx(trace.length - 1)}
              disabled={safeTraceIdx >= trace.length - 1}
            >
              End
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
          {trace.map((st, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setTraceIdx(idx)}
              className={`step-pill ${idx === safeTraceIdx ? 'active' : ''}`}
              style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}
            >
              {st.sym === null ? 'start' : `read ${st.sym}`} → {st.key}
            </button>
          ))}
        </div>

        <div className={`lab-banner ${finalAccepted ? 'lab-banner--ok' : 'lab-banner--danger'}`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.83rem' }}>
            {finalAccepted ? (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
            ) : (
              <XCircle size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
            )}
            <span>
              String <strong className="mono">&quot;{cleanInput || 'ε'}&quot;</strong> is{' '}
              <strong>{finalAccepted ? 'ACCEPTED' : 'REJECTED'}</strong> by both the NFA and the subset DFA. At step{' '}
              <strong>{safeTraceIdx}</strong>, both sit at <strong className="mono">{currentStep.key}</strong>.
            </span>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
