import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, RotateCcw, ShieldCheck, AlertTriangle, ArrowRight } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'maybe-either' | 'transformer' | 'laws';

interface StepLog {
  stage: string;
  input: string;
  output: string;
  status: 'ok' | 'short-circuit' | 'state';
  detail: string;
}

const USERS: Record<string, { name: string; role: string; credits: number }> = {
  '42': { name: 'Ada', role: 'staff', credits: 120 },
  '7': { name: 'Grace', role: 'viewer', credits: 0 },
  '99': { name: 'Linus', role: 'admin', credits: 500 },
};

function runMaybeEitherPipeline(rawId: string, charge: number, useEither: boolean): StepLog[] {
  const logs: StepLog[] = [];
  const trimmed = rawId.trim();
  const numeric = /^\d+$/.test(trimmed);

  if (!numeric) {
    logs.push({
      stage: '1. parseId',
      input: `"${rawId}"`,
      output: useEither ? `Left("NonNumericId: ${rawId}")` : 'Nothing',
      status: 'short-circuit',
      detail: 'Kleisli bind stops immediately: downstream functions are never called.',
    });
    logs.push({
      stage: '2. lookupUser (skipped)',
      input: '—',
      output: useEither ? `Left("NonNumericId: ${rawId}")` : 'Nothing',
      status: 'short-circuit',
      detail: 'bind forwards the short-circuit value untouched.',
    });
    logs.push({
      stage: '3. debitCredits (skipped)',
      input: '—',
      output: useEither ? `Left("NonNumericId: ${rawId}")` : 'Nothing',
      status: 'short-circuit',
      detail: 'No null check needed anywhere in the caller.',
    });
    return logs;
  }

  logs.push({
    stage: '1. parseId',
    input: `"${rawId}"`,
    output: useEither ? `Right(${trimmed})` : `Just(${trimmed})`,
    status: 'ok',
    detail: 'Parsed integer ID inside the context.',
  });

  const user = USERS[trimmed];
  if (!user) {
    logs.push({
      stage: '2. lookupUser',
      input: trimmed,
      output: useEither ? `Left("UserNotFound: ${trimmed}")` : 'Nothing',
      status: 'short-circuit',
      detail: useEither
        ? 'Either preserves the exact failure reason.'
        : 'Maybe drops the reason and returns Nothing.',
    });
    logs.push({
      stage: '3. debitCredits (skipped)',
      input: '—',
      output: useEither ? `Left("UserNotFound: ${trimmed}")` : 'Nothing',
      status: 'short-circuit',
      detail: 'Pipeline terminates cleanly with no exception thrown.',
    });
    return logs;
  }

  logs.push({
    stage: '2. lookupUser',
    input: trimmed,
    output: useEither ? `Right(${user.name}, ${user.credits})` : `Just(${user.name}, ${user.credits})`,
    status: 'ok',
    detail: `Loaded user ${user.name} (role: ${user.role}).`,
  });

  if (user.credits < charge) {
    logs.push({
      stage: '3. debitCredits',
      input: `${user.credits} - ${charge}`,
      output: useEither ? `Left("InsufficientCredits: ${user.credits} < ${charge}")` : 'Nothing',
      status: 'short-circuit',
      detail: 'Business rule rejected cleanly as a typed value.',
    });
  } else {
    logs.push({
      stage: '3. debitCredits',
      input: `${user.credits} - ${charge}`,
      output: useEither ? `Right(${user.credits - charge})` : `Just(${user.credits - charge})`,
      status: 'ok',
      detail: `Final balance returned inside ${useEither ? 'Right' : 'Just'}.`,
    });
  }

  return logs;
}

export function MonadKleisliStackLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('maybe-either');
  const [rawId, setRawId] = useState<string>('42');
  const [charge, setCharge] = useState<number>(50);
  const [useEither, setUseEither] = useState<boolean>(true);
  const [stackOrder, setStackOrder] = useState<'except-over-state' | 'state-over-except'>('except-over-state');
  const [stepCount, setStepCount] = useState<number>(3);
  const [brokenBind, setBrokenBind] = useState<boolean>(false);
  const [lawInput, setLawInput] = useState<number>(5);
  const listRef = useRef<HTMLDivElement>(null);

  const logs = runMaybeEitherPipeline(rawId, charge, useEither);

  useEffect(() => {
    if (reducedMotion || !listRef.current) return;
    gsap.fromTo(
      listRef.current.children,
      { opacity: 0.3, y: 6 },
      { opacity: 1, y: 0, duration: 0.22, stagger: 0.04, ease: 'power2.out', clearProps: 'transform' }
    );
  }, [mode, rawId, charge, useEither, stackOrder, brokenBind, lawInput, reducedMotion]);

  // Monad Law check on a simple (value, logCount) Writer-like monad
  const f = (x: number): [number, number] => [x + 3, brokenBind ? 2 : 1];
  const g = (x: number): [number, number] => [x * 2, brokenBind ? 2 : 1];
  const pure = (x: number): [number, number] => [x, 0];
  const bind = (m: [number, number], fn: (x: number) => [number, number]): [number, number] => {
    const [val, count1] = m;
    const [nextVal, count2] = fn(val);
    // Broken bind adds an extra hidden +1 step count, violating Left/Right Identity
    return [nextVal, count1 + count2 + (brokenBind ? 1 : 0)];
  };
  const eq = (a: [number, number], b: [number, number]) => a[0] === b[0] && a[1] === b[1];

  const leftIdLhs = bind(pure(lawInput), f);
  const leftIdRhs = f(lawInput);
  const rightIdLhs = bind(f(lawInput), pure);
  const rightIdRhs = f(lawInput);
  const assocLhs = bind(bind(pure(lawInput), f), g);
  const assocRhs = bind(pure(lawInput), (x) => bind(f(x), g));

  const stackResult =
    stackOrder === 'except-over-state'
      ? {
          typeSig: 'State S (Either E A)',
          finalState: 'S = 1 (preserved!)',
          finalOutcome: 'Left("boom")',
          note: 'Inner Either failed, but outer State still recorded the counter increment before the failure.',
          tone: 'warn' as const,
        }
      : {
          typeSig: 'Either E (A, S)',
          finalState: 'ROLLED BACK (state discarded)',
          finalOutcome: 'Left("boom")',
          note: 'Outer Either short-circuited the whole tuple (A, S), so the partial state S = 1 vanishes atomically.',
          tone: 'accent' as const,
        };

  return (
    <CustomLab
      title="Monad, Kleisli & Transformer Stack Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'maybe-either' ? 'active' : ''}`}
            onClick={() => setMode('maybe-either')}
          >
            Kleisli Pipeline
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'transformer' ? 'active' : ''}`}
            onClick={() => setMode('transformer')}
          >
            Transformer Order
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'laws' ? 'active' : ''}`}
            onClick={() => setMode('laws')}
          >
            Monad Law Verifier
          </button>
        </div>
      }
    >
      <div style={{ padding: 14, display: 'grid', gap: 12 }}>
        {mode === 'maybe-either' && (
          <>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <label style={{ fontSize: 12.5, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                Raw ID:
                <select
                  value={rawId}
                  onChange={(e) => {
                    setRawId(e.target.value);
                    setStepCount(3);
                  }}
                  style={{
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: 6,
                    padding: '4px 8px',
                    color: 'var(--text)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                  }}
                >
                  <option value="42">&quot;42&quot; (Ada, 120 credits)</option>
                  <option value="7">&quot;7&quot; (Grace, 0 credits)</option>
                  <option value="99">&quot;99&quot; (Linus, 500 credits)</option>
                  <option value="abc">&quot;abc&quot; (invalid integer)</option>
                  <option value="404">&quot;404&quot; (missing user)</option>
                </select>
              </label>

              <label style={{ fontSize: 12.5, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                Charge: <strong style={{ fontFamily: 'var(--font-mono)' }}>{charge}</strong>
                <input
                  type="range"
                  min={10}
                  max={200}
                  step={10}
                  value={charge}
                  onChange={(e) => setCharge(Number(e.target.value))}
                />
              </label>

              <button
                type="button"
                className={`step-btn ${useEither ? 'active' : ''}`}
                onClick={() => setUseEither((v) => !v)}
              >
                Context: {useEither ? 'Either Error Int' : 'Maybe Int'}
              </button>

              <button
                type="button"
                className="step-btn"
                onClick={() => setStepCount((c) => (c >= 3 ? 1 : c + 1))}
              >
                <Play size={13} /> Step ({stepCount}/3)
              </button>
              <button type="button" className="step-btn" onClick={() => { setRawId('42'); setCharge(50); setStepCount(3); }}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div ref={listRef} style={{ display: 'grid', gap: 8 }}>
              {logs.slice(0, stepCount).map((entry) => (
                <div
                  key={entry.stage}
                  style={{
                    border: `1px solid ${entry.status === 'ok' ? 'var(--ok-border)' : 'var(--danger-border)'}`,
                    background: entry.status === 'ok' ? 'var(--ok-soft)' : 'var(--danger-soft)',
                    borderRadius: 8,
                    padding: '10px 12px',
                    display: 'grid',
                    gridTemplateColumns: 'minmax(160px, 210px) 1fr',
                    gap: 10,
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text)' }}>{entry.stage}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      in: {entry.input}
                    </div>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 12.5,
                        fontWeight: 700,
                        fontFamily: 'var(--font-mono)',
                        color: entry.status === 'ok' ? 'var(--ok)' : 'var(--danger)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        flexWrap: 'wrap',
                      }}
                    >
                      <ArrowRight size={13} />
                      <span>{entry.output}</span>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>{entry.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {mode === 'transformer' && (
          <>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                type="button"
                className={`step-btn ${stackOrder === 'except-over-state' ? 'active' : ''}`}
                onClick={() => setStackOrder('except-over-state')}
              >
                ExceptT E (State S) A
              </button>
              <button
                type="button"
                className={`step-btn ${stackOrder === 'state-over-except' ? 'active' : ''}`}
                onClick={() => setStackOrder('state-over-except')}
              >
                StateT S (Either E) A
              </button>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
              Program: <code>modify (+1) &gt;&gt; throwError &quot;boom&quot;</code> starting from <code>S = 0</code>.
            </div>
            <div ref={listRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
              <div style={{ border: '1px solid var(--border)', borderRadius: 8, padding: 12, background: 'var(--bg-subtle)', minWidth: 0 }}>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-faint)' }}>Unwrapped Result Type</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, color: 'var(--accent)', marginTop: 4 }}>
                  {stackResult.typeSig}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
                  Outer transformer layer determines which effect controls abort vs. state visibility.
                </div>
              </div>
              <div
                style={{
                  border: `1px solid ${stackResult.tone === 'warn' ? 'var(--warn-border)' : 'var(--accent-border)'}`,
                  borderRadius: 8,
                  padding: 12,
                  background: stackResult.tone === 'warn' ? 'var(--warn-soft)' : 'var(--accent-soft)',
                  minWidth: 0,
                }}
              >
                <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-faint)' }}>Observed Outcome</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13.5, fontWeight: 700, color: 'var(--text)', marginTop: 4 }}>
                  {stackResult.finalOutcome} | {stackResult.finalState}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 6 }}>{stackResult.note}</div>
              </div>
            </div>
          </>
        )}

        {mode === 'laws' && (
          <>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <label style={{ fontSize: 12.5, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                Input x = <strong style={{ fontFamily: 'var(--font-mono)' }}>{lawInput}</strong>
                <input
                  type="range"
                  min={1}
                  max={12}
                  value={lawInput}
                  onChange={(e) => setLawInput(Number(e.target.value))}
                />
              </label>
              <button
                type="button"
                className={`step-btn ${brokenBind ? 'active' : ''}`}
                onClick={() => setBrokenBind((b) => !b)}
              >
                {brokenBind ? 'Using Broken bind (+1 hidden tick)' : 'Using Lawful bind (pure count)'}
              </button>
            </div>
            <div ref={listRef} style={{ display: 'grid', gap: 8 }}>
              {[
                { name: 'Left Identity: pure x >>= f  ≡  f x', lhs: leftIdLhs, rhs: leftIdRhs },
                { name: 'Right Identity: m >>= pure  ≡  m', lhs: rightIdLhs, rhs: rightIdRhs },
                { name: 'Associativity: (m >>= f) >>= g  ≡  m >>= (\\x -> f x >>= g)', lhs: assocLhs, rhs: assocRhs },
              ].map((law) => {
                const ok = eq(law.lhs, law.rhs);
                return (
                  <div
                    key={law.name}
                    style={{
                      border: `1px solid ${ok ? 'var(--ok-border)' : 'var(--danger-border)'}`,
                      background: ok ? 'var(--ok-soft)' : 'var(--danger-soft)',
                      borderRadius: 8,
                      padding: '10px 12px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                      flexWrap: 'wrap',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 12.5, fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text)' }}>
                        {law.name}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>
                        LHS = ({law.lhs[0]}, ticks={law.lhs[1]}) &nbsp;vs.&nbsp; RHS = ({law.rhs[0]}, ticks={law.rhs[1]})
                      </div>
                    </div>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        fontSize: 12,
                        fontWeight: 700,
                        color: ok ? 'var(--ok)' : 'var(--danger)',
                      }}
                    >
                      {ok ? <ShieldCheck size={14} /> : <AlertTriangle size={14} />}
                      {ok ? 'HOLDS' : 'VIOLATED'}
                    </span>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
