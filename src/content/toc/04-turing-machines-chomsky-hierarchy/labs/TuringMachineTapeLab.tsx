import { useEffect, useMemo, useState } from 'react';
import { Play, Pause, RotateCcw, StepForward } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type MoveDir = 'L' | 'R';

interface TmRule {
  write: string;
  move: MoveDir;
  next: string;
}

interface TmPreset {
  id: string;
  name: string;
  description: string;
  startState: string;
  acceptStates: string[];
  rejectStates: string[];
  blank: string;
  defaultTape: string;
  table: Record<string, Record<string, TmRule>>;
}

const PRESETS: TmPreset[] = [
  {
    id: 'bb3',
    name: 'Busy Beaver BB(3)',
    description: 'Radó’s 3-state champion: starts on an all-blank tape, writes 6 ones, and halts in exactly 14 steps!',
    startState: 'A',
    acceptStates: ['HALT'],
    rejectStates: [],
    blank: '0',
    defaultTape: '000000000',
    table: {
      A: {
        '0': { write: '1', move: 'R', next: 'B' },
        '1': { write: '1', move: 'R', next: 'HALT' },
      },
      B: {
        '0': { write: '0', move: 'R', next: 'C' },
        '1': { write: '1', move: 'R', next: 'B' },
      },
      C: {
        '0': { write: '1', move: 'L', next: 'C' },
        '1': { write: '1', move: 'L', next: 'A' },
      },
    },
  },
  {
    id: 'anbn',
    name: '0ⁿ1ⁿ Decider',
    description: 'Crosses off matching leading 0 (as X) and trailing 1 (as Y) until the tape balances.',
    startState: 'q0',
    acceptStates: ['q_acc'],
    rejectStates: ['q_rej'],
    blank: '_',
    defaultTape: '0011',
    table: {
      q0: {
        '0': { write: 'X', move: 'R', next: 'q1' },
        Y: { write: 'Y', move: 'R', next: 'q3' },
        _: { write: '_', move: 'R', next: 'q_acc' },
        X: { write: 'X', move: 'R', next: 'q_rej' },
        '1': { write: '1', move: 'R', next: 'q_rej' },
      },
      q1: {
        '0': { write: '0', move: 'R', next: 'q1' },
        Y: { write: 'Y', move: 'R', next: 'q1' },
        '1': { write: 'Y', move: 'L', next: 'q2' },
        _: { write: '_', move: 'L', next: 'q_rej' },
        X: { write: 'X', move: 'R', next: 'q_rej' },
      },
      q2: {
        '0': { write: '0', move: 'L', next: 'q2' },
        Y: { write: 'Y', move: 'L', next: 'q2' },
        X: { write: 'X', move: 'R', next: 'q0' },
        '1': { write: '1', move: 'L', next: 'q_rej' },
        _: { write: '_', move: 'R', next: 'q_rej' },
      },
      q3: {
        Y: { write: 'Y', move: 'R', next: 'q3' },
        _: { write: '_', move: 'R', next: 'q_acc' },
        '0': { write: '0', move: 'R', next: 'q_rej' },
        '1': { write: '1', move: 'R', next: 'q_rej' },
        X: { write: 'X', move: 'R', next: 'q_rej' },
      },
    },
  },
  {
    id: 'bin-inc',
    name: 'Binary +1',
    description: 'Seeks to the LSB at right endmarker, propagates carry bits leftward, and halts.',
    startState: 'seek',
    acceptStates: ['HALT'],
    rejectStates: [],
    blank: '_',
    defaultTape: '1011',
    table: {
      seek: {
        '0': { write: '0', move: 'R', next: 'seek' },
        '1': { write: '1', move: 'R', next: 'seek' },
        _: { write: '_', move: 'L', next: 'add' },
      },
      add: {
        '1': { write: '0', move: 'L', next: 'add' },
        '0': { write: '1', move: 'R', next: 'HALT' },
        _: { write: '1', move: 'R', next: 'HALT' },
      },
    },
  },
];

interface TmState {
  tape: Record<number, string>;
  head: number;
  state: string;
  steps: number;
  halted: boolean;
  status: 'running' | 'accept' | 'reject';
  lastRule: string;
}

function initTm(preset: TmPreset, rawInput: string): TmState {
  const tape: Record<number, string> = {};
  const str = preset.id === 'bb3' ? '' : rawInput;
  for (let i = 0; i < str.length; i++) {
    tape[i] = str[i];
  }
  return {
    tape,
    head: 0,
    state: preset.startState,
    steps: 0,
    halted: false,
    status: 'running',
    lastRule: 'Ready — press Step or Run.',
  };
}

function stepTm(preset: TmPreset, cur: TmState): TmState {
  if (cur.halted) return cur;
  const sym = cur.tape[cur.head] ?? preset.blank;
  const rule = preset.table[cur.state]?.[sym];
  if (!rule) {
    return {
      ...cur,
      halted: true,
      status: 'reject',
      lastRule: `No rule for (${cur.state}, '${sym}') — halted & rejected.`,
    };
  }
  const nextTape = { ...cur.tape, [cur.head]: rule.write };
  const nextHead = cur.head + (rule.move === 'R' ? 1 : -1);
  const nextSteps = cur.steps + 1;
  const isAcc = preset.acceptStates.includes(rule.next);
  const isRej = preset.rejectStates.includes(rule.next);
  return {
    tape: nextTape,
    head: nextHead,
    state: rule.next,
    steps: nextSteps,
    halted: isAcc || isRej || nextSteps >= 200,
    status: isAcc ? 'accept' : isRej ? 'reject' : 'running',
    lastRule: `δ(${cur.state}, '${sym}') → (${rule.write}, ${rule.move}, ${rule.next})`,
  };
}

export function TuringMachineTapeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<string>(PRESETS[0].id);
  const [customTape, setCustomTape] = useState<string>(PRESETS[0].defaultTape);
  const [tm, setTm] = useState<TmState>(() => initTm(PRESETS[0], PRESETS[0].defaultTape));
  const [running, setRunning] = useState<boolean>(false);

  const preset = useMemo(() => PRESETS.find((p) => p.id === presetId) ?? PRESETS[0], [presetId]);

  useEffect(() => {
    if (!running || tm.halted) {
      if (tm.halted && running) setRunning(false);
      return;
    }
    const id = window.setInterval(() => {
      setTm((prev) => stepTm(preset, prev));
    }, reducedMotion ? 160 : 320);
    return () => window.clearInterval(id);
  }, [running, tm.halted, preset, reducedMotion]);

  const switchPreset = (id: string) => {
    const p = PRESETS.find((x) => x.id === id) ?? PRESETS[0];
    setRunning(false);
    setPresetId(id);
    setCustomTape(p.defaultTape);
    setTm(initTm(p, p.defaultTape));
  };

  const reset = () => {
    setRunning(false);
    setTm(initTm(preset, customTape));
  };

  const windowCells = useMemo(() => {
    const min = Math.min(-3, tm.head - 4);
    const max = Math.max(6, tm.head + 4);
    const arr: number[] = [];
    for (let i = min; i <= max; i++) arr.push(i);
    return arr;
  }, [tm.head]);

  const onesCount = useMemo(
    () => Object.values(tm.tape).filter((c) => c === '1').length,
    [tm.tape]
  );

  const activeSym = tm.tape[tm.head] ?? preset.blank;

  return (
    <CustomLab
      title="Single-Tape Turing Machine Simulator (with BB(3) Champion)"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={tm.halted}
            onClick={() => {
              setRunning(false);
              setTm((prev) => stepTm(preset, prev));
            }}
          >
            <StepForward size={13} /> Step
          </button>
          <button
            type="button"
            className="step-btn primary"
            disabled={tm.halted}
            onClick={() => setRunning((r) => !r)}
          >
            {running ? <Pause size={13} /> : <Play size={13} />} {running ? 'Pause' : 'Run'}
          </button>
          <button type="button" className="step-btn" onClick={reset}>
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

      <div
        className={`lab-banner ${
          tm.status === 'accept' ? 'lab-banner--ok' : tm.status === 'reject' ? 'lab-banner--danger' : ''
        }`}
      >
        <div style={{ fontSize: '0.83rem' }}>
          <strong>{preset.name}:</strong> {preset.description}
        </div>
        <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)' }}>
          steps = {tm.steps} · state = {tm.state}
          {preset.id === 'bb3' ? ` · 1s = ${onesCount}` : ''}
        </div>
      </div>

      {preset.id !== 'bb3' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <label htmlFor="tm-tape-in" style={{ fontSize: '0.8rem', fontWeight: 600 }}>
            Initial tape:
          </label>
          <input
            id="tm-tape-in"
            type="text"
            className="mono"
            value={customTape}
            onChange={(e) => {
              const v = e.target.value.replace(/[^01]/g, '').slice(0, 8);
              setCustomTape(v);
              setRunning(false);
              setTm(initTm(preset, v));
            }}
            style={{
              width: 130,
              padding: '0.28rem 0.5rem',
              borderRadius: 'var(--radius-xs)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-code)',
              color: 'var(--text)',
            }}
          />
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Binary symbols (0/1), max 8 chars</span>
        </div>
      )}

      {/* Animated Tape */}
      <div className="panel-box" style={{ overflowX: 'auto' }}>
        <div className="panel-box-title">Infinite Tape Window (Blank = &apos;{preset.blank}&apos;)</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem', minWidth: 'max-content', padding: '0.4rem 0' }}>
          {windowCells.map((idx) => {
            const val = tm.tape[idx] ?? preset.blank;
            const isHead = idx === tm.head;
            return (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2rem' }}>
                <div style={{ height: 14, fontSize: '0.68rem', fontWeight: 700, color: 'var(--accent)' }}>
                  {isHead ? '▼' : ''}
                </div>
                <div
                  className="mono"
                  style={{
                    width: 34,
                    height: 36,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 'var(--radius-xs)',
                    border: `2px solid ${isHead ? 'var(--accent)' : 'var(--border-strong)'}`,
                    background: isHead
                      ? 'var(--accent-soft)'
                      : val === '1' && preset.id === 'bb3'
                      ? 'var(--ok-soft)'
                      : 'var(--bg-code)',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    transition: reducedMotion ? 'none' : 'all 0.16s ease',
                  }}
                >
                  {val}
                </div>
                <div className="mono" style={{ fontSize: '0.65rem', color: 'var(--text-faint)' }}>
                  {idx}
                </div>
              </div>
            );
          })}
        </div>
        <div className="mono" style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          {tm.lastRule}
        </div>
      </div>

      {/* Transition Table */}
      <div className="panel-box">
        <div className="panel-box-title">Transition Function δ(state, symbol) → (write, move, next)</div>
        <div style={{ overflowX: 'auto' }}>
          <table className="state-trace-table">
            <thead>
              <tr>
                <th>State</th>
                {Object.keys(Object.values(preset.table)[0]).map((sym) => (
                  <th key={sym} style={{ textAlign: 'center' }}>
                    {sym}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(preset.table).map(([st, row]) => (
                <tr key={st}>
                  <td className="mono" style={{ fontWeight: 700 }}>
                    {st}
                  </td>
                  {Object.keys(Object.values(preset.table)[0]).map((sym) => {
                    const rule = row[sym];
                    const isActive = !tm.halted && tm.state === st && activeSym === sym;
                    return (
                      <td
                        key={sym}
                        className="mono"
                        style={{
                          textAlign: 'center',
                          fontSize: '0.76rem',
                          fontWeight: isActive ? 700 : 400,
                          background: isActive ? 'var(--accent-soft)' : 'transparent',
                          color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                        }}
                      >
                        {rule ? `${rule.write}, ${rule.move}, ${rule.next}` : '—'}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </CustomLab>
  );
}
