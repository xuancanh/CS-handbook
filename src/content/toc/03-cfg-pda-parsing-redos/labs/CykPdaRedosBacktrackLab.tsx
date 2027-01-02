import { useMemo, useState } from 'react';
import { RotateCcw, StepForward, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'cyk' | 'pda' | 'redos';

interface CnfRule {
  lhs: string;
  rhs: [string] | [string, string];
}

const ANBN_CNF: CnfRule[] = [
  { lhs: 'S', rhs: ['A', 'X'] },
  { lhs: 'S', rhs: ['A', 'B'] },
  { lhs: 'X', rhs: ['S', 'B'] },
  { lhs: 'A', rhs: ['a'] },
  { lhs: 'B', rhs: ['b'] },
];

const PAREN_CNF: CnfRule[] = [
  { lhs: 'S', rhs: ['L', 'Y'] },
  { lhs: 'S', rhs: ['L', 'R'] },
  { lhs: 'S', rhs: ['S', 'S'] },
  { lhs: 'Y', rhs: ['S', 'R'] },
  { lhs: 'L', rhs: ['('] },
  { lhs: 'R', rhs: [')'] },
];

interface CykResult {
  n: number;
  cells: string[][][]; // cells[i][j] = list of nonterminals deriving w[i..j]
  steps: { l: number; i: number; j: number; found: string[]; reason: string }[];
  accepted: boolean;
}

function runCyk(word: string, rules: CnfRule[]): CykResult {
  const n = word.length;
  const cells: string[][][] = Array.from({ length: n }, () =>
    Array.from({ length: n }, () => [])
  );
  const steps: { l: number; i: number; j: number; found: string[]; reason: string }[] = [];

  for (let i = 0; i < n; i++) {
    const ch = word[i];
    const hits = rules.filter((r) => r.rhs.length === 1 && r.rhs[0] === ch).map((r) => r.lhs);
    cells[i][i] = Array.from(new Set(hits));
    steps.push({
      l: 1,
      i,
      j: i,
      found: cells[i][i],
      reason: `Base cell T[${i},${i}] for '${ch}': ${cells[i][i].length ? cells[i][i].join(', ') : '∅'}`,
    });
  }

  for (let l = 2; l <= n; l++) {
    for (let i = 0; i <= n - l; i++) {
      const j = i + l - 1;
      const foundSet = new Set<string>();
      const notes: string[] = [];
      for (let k = i; k < j; k++) {
        const left = cells[i][k];
        const right = cells[k + 1][j];
        for (const r of rules) {
          if (r.rhs.length === 2 && left.includes(r.rhs[0]) && right.includes(r.rhs[1])) {
            foundSet.add(r.lhs);
            notes.push(`${r.lhs}→${r.rhs[0]}${r.rhs[1]} at k=${k}`);
          }
        }
      }
      const found = Array.from(foundSet);
      cells[i][j] = found;
      steps.push({
        l,
        i,
        j,
        found,
        reason: `Length ${l}, span [${i},${j}] ("${word.slice(i, j + 1)}"): ${
          notes.length ? notes.join('; ') : '∅'
        }`,
      });
    }
  }

  return {
    n,
    cells,
    steps,
    accepted: n > 0 && cells[0][n - 1].includes('S'),
  };
}

interface PdaStep {
  pos: number;
  read: string;
  state: string;
  stack: string;
  note: string;
  status: 'normal' | 'ok' | 'fault';
}

function traceDpdaAnBn(word: string): PdaStep[] {
  const steps: PdaStep[] = [
    { pos: 0, read: 'ε', state: 'q_push', stack: 'Z₀', note: 'Start with bottom marker Z₀.', status: 'normal' },
  ];
  const stack: string[] = ['Z₀'];
  let state = 'q_push';
  let failed = false;

  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    if (state === 'q_push' && ch === 'a') {
      stack.push('A');
      steps.push({
        pos: i + 1,
        read: 'a',
        state,
        stack: stack.join(''),
        note: `Deterministic: saw 'a', push A.`,
        status: 'normal',
      });
    } else if ((state === 'q_push' || state === 'q_pop') && ch === 'b') {
      state = 'q_pop';
      if (stack[stack.length - 1] === 'A') {
        stack.pop();
        steps.push({
          pos: i + 1,
          read: 'b',
          state,
          stack: stack.join(''),
          note: `Pop matching A for 'b'.`,
          status: 'normal',
        });
      } else {
        failed = true;
        steps.push({
          pos: i + 1,
          read: 'b',
          state: 'q_rej',
          stack: stack.join(''),
          note: `Stack underflow (no A to match 'b'). Reject!`,
          status: 'fault',
        });
        break;
      }
    } else {
      failed = true;
      steps.push({
        pos: i + 1,
        read: ch,
        state: 'q_rej',
        stack: stack.join(''),
        note: `Saw '${ch}' after entering q_pop — out of order. Reject!`,
        status: 'fault',
      });
      break;
    }
  }

  if (!failed) {
    const ok = stack.length === 1 && stack[0] === 'Z₀';
    steps.push({
      pos: word.length,
      read: 'EOF',
      state: ok ? 'q_acc' : 'q_rej',
      stack: stack.join(''),
      note: ok ? 'Input consumed & only Z₀ remains — ACCEPTED!' : 'Unmatched A symbols left on stack — REJECTED.',
      status: ok ? 'ok' : 'fault',
    });
  }
  return steps;
}

function simulateBacktrackSteps(n: number): { backtrackSteps: number; nfaSteps: number; capped: boolean } {
  // Exact backtracking work for regex /^(a+)+$/ against "a".repeat(n) + "!"
  // Every composition of n positive integers splits 'a^n' into groups of a+ before failing on '!'
  // Total failure branches = 2^(n-1) when n >= 1, with linear scan overhead per branch.
  const maxCap = 500000;
  let backtrackSteps = 1;
  let capped = false;
  if (n >= 1) {
    const exact = Math.pow(2, n);
    if (exact > maxCap) {
      backtrackSteps = maxCap;
      capped = true;
    } else {
      backtrackSteps = Math.round(exact * 1.5 - 1);
    }
  }
  // Thompson NFA tracks at most m=3 states across n+1 chars
  const nfaSteps = (n + 1) * 3;
  return { backtrackSteps, nfaSteps, capped };
}

export function CykPdaRedosBacktrackLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('cyk');

  // CYK state
  const [grammarMode, setGrammarMode] = useState<'anbn' | 'paren'>('anbn');
  const [cykInput, setCykInput] = useState<string>('aabb');
  const [cykStep, setCykStep] = useState<number>(999);

  // PDA state
  const [pdaInput, setPdaInput] = useState<string>('aaabbb');
  const [pdaStep, setPdaStep] = useState<number>(0);

  // ReDoS state
  const [redosN, setRedosN] = useState<number>(12);

  const rules = grammarMode === 'anbn' ? ANBN_CNF : PAREN_CNF;
  const cleanCyk = useMemo(() => {
    const allowed = grammarMode === 'anbn' ? /[^ab]/g : /[^()]/g;
    return cykInput.replace(allowed, '').slice(0, 6);
  }, [cykInput, grammarMode]);

  const cyk = useMemo(() => runCyk(cleanCyk, rules), [cleanCyk, rules]);
  const safeCykStep = Math.min(cykStep, Math.max(0, cyk.steps.length - 1));
  const activeCyk = cyk.steps[safeCykStep];

  const cleanPda = useMemo(() => pdaInput.replace(/[^ab]/g, '').slice(0, 10), [pdaInput]);
  const pdaSteps = useMemo(() => traceDpdaAnBn(cleanPda), [cleanPda]);
  const safePdaStep = Math.min(pdaStep, pdaSteps.length - 1);
  const currentPda = pdaSteps[safePdaStep];

  const redos = useMemo(() => simulateBacktrackSteps(redosN), [redosN]);

  const barMax = Math.max(redos.backtrackSteps, redos.nfaSteps, 1);

  return (
    <CustomLab
      title="CYK O(n³) Table, Deterministic PDA & ReDoS Backtracking Trap"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'cyk' ? 'active' : ''}`}
            onClick={() => setTab('cyk')}
          >
            CYK DP
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'pda' ? 'active' : ''}`}
            onClick={() => setTab('pda')}
          >
            PDA Stack
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'redos' ? 'danger-active' : ''}`}
            onClick={() => setTab('redos')}
          >
            ReDoS Trap
          </button>
        </div>
      }
    >
      {tab === 'cyk' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="step-pills">
              <button
                type="button"
                className={`step-pill ${grammarMode === 'anbn' ? 'active' : ''}`}
                onClick={() => {
                  setGrammarMode('anbn');
                  setCykInput('aabb');
                  setCykStep(0);
                }}
              >
                aⁿbⁿ (n≥1)
              </button>
              <button
                type="button"
                className={`step-pill ${grammarMode === 'paren' ? 'active' : ''}`}
                onClick={() => {
                  setGrammarMode('paren');
                  setCykInput('(())()');
                  setCykStep(0);
                }}
              >
                Balanced ( )
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
              <input
                type="text"
                className="mono"
                value={cykInput}
                onChange={(e) => {
                  setCykInput(e.target.value.slice(0, 6));
                  setCykStep(999);
                }}
                style={{
                  width: 110,
                  padding: '0.28rem 0.5rem',
                  borderRadius: 'var(--radius-xs)',
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg-code)',
                  color: 'var(--text)',
                  fontSize: '0.82rem',
                }}
              />
              <button
                type="button"
                className="step-btn"
                onClick={() => setCykStep((s) => Math.max(0, Math.min(s, cyk.steps.length - 1) - 1))}
              >
                Prev
              </button>
              <button
                type="button"
                className="step-btn primary"
                onClick={() => setCykStep((s) => Math.min(cyk.steps.length - 1, s + 1))}
              >
                <StepForward size={13} /> Step
              </button>
              <button type="button" className="step-btn" onClick={() => setCykStep(0)}>
                <RotateCcw size={13} />
              </button>
            </div>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">CNF Rules</div>
              <div className="mono" style={{ fontSize: '0.8rem', lineHeight: 1.7 }}>
                {rules.map((r, idx) => (
                  <div key={idx}>
                    {r.lhs} → {r.rhs.join(' ')}
                  </div>
                ))}
              </div>
              {activeCyk && (
                <div className="state-step-summary" style={{ marginTop: '0.65rem', fontSize: '0.78rem' }}>
                  <strong>Step {safeCykStep + 1}/{cyk.steps.length}:</strong> {activeCyk.reason}
                </div>
              )}
            </div>

            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">CYK Triangular Table T[i, j]</div>
              {cleanCyk.length === 0 ? (
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Enter symbols to parse.</div>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table className="state-trace-table">
                    <tbody>
                      {Array.from({ length: cyk.n }, (_, rowInv) => {
                        const len = cyk.n - rowInv;
                        return (
                          <tr key={len}>
                            <td className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-faint)', width: 34 }}>
                              l={len}
                            </td>
                            {Array.from({ length: cyk.n - len + 1 }, (_, i) => {
                              const j = i + len - 1;
                              const stepOrder = cyk.steps.findIndex((st) => st.i === i && st.j === j);
                              const isVisible = stepOrder <= safeCykStep;
                              const isActive = stepOrder === safeCykStep;
                              const vals = isVisible ? cyk.cells[i][j] : [];
                              const isTopS = len === cyk.n && isVisible && vals.includes('S');
                              return (
                                <td
                                  key={`${i}-${j}`}
                                  className="mono"
                                  style={{
                                    textAlign: 'center',
                                    fontSize: '0.76rem',
                                    fontWeight: isActive || isTopS ? 700 : 500,
                                    background: isTopS
                                      ? 'var(--ok-soft)'
                                      : isActive
                                      ? 'var(--accent-soft)'
                                      : 'transparent',
                                    transition: reducedMotion ? 'none' : 'background 0.15s ease',
                                  }}
                                >
                                  {isVisible ? (vals.length ? `{${vals.join(',')}}` : '∅') : '·'}
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                      <tr>
                        <td />
                        {cleanCyk.split('').map((ch, idx) => (
                          <td key={idx} className="mono" style={{ textAlign: 'center', fontWeight: 700, color: 'var(--accent)' }}>
                            {ch}
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <div className={`lab-banner ${cyk.accepted ? 'lab-banner--ok' : 'lab-banner--danger'}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.83rem' }}>
              {cyk.accepted ? (
                <CheckCircle2 size={16} style={{ color: 'var(--ok)' }} />
              ) : (
                <XCircle size={16} style={{ color: 'var(--danger)' }} />
              )}
              <span>
                <strong className="mono">&quot;{cleanCyk}&quot;</strong> is{' '}
                <strong>{cyk.accepted ? 'IN the language (S ∈ T[0, n-1])' : 'REJECTED (S ∉ T[0, n-1])'}</strong>.
              </span>
            </div>
          </div>
        </div>
      )}

      {tab === 'pda' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <label htmlFor="pda-input" style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                Input over {'{a,b}'}:
              </label>
              <input
                id="pda-input"
                type="text"
                className="mono"
                value={pdaInput}
                onChange={(e) => {
                  setPdaInput(e.target.value.replace(/[^ab]/g, '').slice(0, 10));
                  setPdaStep(0);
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
            </div>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <button
                type="button"
                className="step-btn"
                disabled={safePdaStep === 0}
                onClick={() => setPdaStep((s) => Math.max(0, s - 1))}
              >
                Prev
              </button>
              <button
                type="button"
                className="step-btn primary"
                disabled={safePdaStep >= pdaSteps.length - 1}
                onClick={() => setPdaStep((s) => Math.min(pdaSteps.length - 1, s + 1))}
              >
                Next Step
              </button>
              <button type="button" className="step-btn" onClick={() => setPdaStep(0)}>
                Reset
              </button>
            </div>
          </div>

          <div className={`lab-banner ${currentPda.status === 'ok' ? 'lab-banner--ok' : currentPda.status === 'fault' ? 'lab-banner--danger' : ''}`}>
            <span style={{ fontSize: '0.83rem' }}>
              <strong>State {currentPda.state}</strong> · read <strong className="mono">{currentPda.read}</strong> — {currentPda.note}
            </span>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">Input Tape Head</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                {(cleanPda || 'ε').split('').map((ch, idx) => (
                  <div
                    key={idx}
                    className="mono"
                    style={{
                      width: 30,
                      height: 30,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: 'var(--radius-xs)',
                      border: `2px solid ${idx === currentPda.pos - 1 ? 'var(--accent)' : 'var(--border-strong)'}`,
                      background: idx < currentPda.pos ? 'var(--accent-soft)' : 'var(--bg-code)',
                      fontWeight: 700,
                    }}
                  >
                    {ch}
                  </div>
                ))}
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">LIFO Stack Contents (Top on Right)</div>
              <div className="mono" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--purple)' }}>
                [{currentPda.stack.split('').join(' | ')}] ← TOP
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'redos' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          <div className="lab-banner lab-banner--danger">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.83rem' }}>
              <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
              <span>
                Regex <strong className="mono">/^(a+)+$/</strong> tested against failing input{' '}
                <strong className="mono">&quot;{'a'.repeat(Math.min(redosN, 12))}{redosN > 12 ? `…(${redosN})` : ''}&#33;&quot;</strong>
              </span>
            </div>
          </div>

          <div className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Input length n (number of trailing &apos;a&apos; before &apos;!&apos;)</span>
              <strong className="mono">n = {redosN}</strong>
            </div>
            <input
              type="range"
              min={4}
              max={20}
              value={redosN}
              onChange={(e) => setRedosN(Number(e.target.value))}
            />
          </div>

          <div className="metric-bars">
            <div className="metric-row">
              <div>
                <div className="metric-label">Backtracking (PCRE-style)</div>
                <div className="metric-sub">O(2ⁿ) exponential failure paths</div>
              </div>
              <div className="metric-track">
                <div
                  className="metric-fill"
                  style={{
                    width: `${Math.max(4, (redos.backtrackSteps / barMax) * 100)}%`,
                    background: 'var(--danger)',
                    transition: reducedMotion ? 'none' : 'width 0.2s ease',
                  }}
                />
              </div>
              <div className="metric-value">
                {redos.capped ? '>500k' : redos.backtrackSteps.toLocaleString()}
              </div>
            </div>

            <div className="metric-row">
              <div>
                <div className="metric-label">Thompson NFA (RE2 / Rust regex)</div>
                <div className="metric-sub">O(n · m) linear lockstep scan</div>
              </div>
              <div className="metric-track">
                <div
                  className="metric-fill"
                  style={{
                    width: `${Math.max(2, (redos.nfaSteps / barMax) * 100)}%`,
                    background: 'var(--ok)',
                    transition: reducedMotion ? 'none' : 'width 0.2s ease',
                  }}
                />
              </div>
              <div className="metric-value">{redos.nfaSteps}</div>
            </div>
          </div>

          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Adding just <strong>1 extra &apos;a&apos;</strong> doubles the backtracking engine&apos;s retry tree (at n=28, it exceeds 250 million steps and freezes a single-threaded event loop). RE2 and Rust&apos;s <code className="mono">regex</code> crate avoid backtracking entirely, guaranteeing linear time by disallowing backreferences.
          </div>
        </div>
      )}
    </CustomLab>
  );
}
