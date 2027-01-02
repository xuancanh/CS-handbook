import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, StateTrace } from '@/primitives';

function GraphReductionSvg() {
  return (
    <svg
      viewBox="0 0 800 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Graph reduction diagram showing Call-by-Need sharing a single heap thunk node for 1+2 and updating it in place to 3"
    >
      <defs>
        <marker id="fp04Arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="fp04Ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Before */}
      <rect x="20" y="18" width="350" height="190" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="195" y="44" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">
        Before Force: Shared Pointer Graph
      </text>
      <circle cx="195" cy="92" r="20" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <text x="195" y="97" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--accent)">*</text>
      <path d="M 180 107 Q 130 140 168 158" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fp04Arr)" />
      <path d="M 210 107 Q 260 140 222 158" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fp04Arr)" />
      <rect x="128" y="148" width="134" height="40" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="195" y="172" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        THUNK (1 + 2)
      </text>

      <line x1="376" y1="113" x2="420" y2="113" stroke="var(--ok)" strokeWidth="2.5" markerEnd="url(#fp04Ok)" />
      <text x="398" y="102" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">force</text>

      {/* After */}
      <rect x="430" y="18" width="350" height="190" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="605" y="44" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        After 1st Force: Updated In Place!
      </text>
      <circle cx="605" cy="92" r="20" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
      <text x="605" y="97" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--ok)">*</text>
      <path d="M 590 107 Q 540 140 578 158" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fp04Ok)" />
      <path d="M 620 107 Q 670 140 632 158" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fp04Ok)" />
      <rect x="538" y="148" width="134" height="40" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
      <text x="605" y="172" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        VALUE: 3 (cached)
      </text>
    </svg>
  );
}

export const graphReductionAndStreamsTopic: Topic = {
  id: 'graph-reduction-whnf-streams',
  number: '4.1',
  title: 'Call-by-Need Graph Reduction, WHNF & Infinite Streams',
  summary:
    'Understand how lazy evaluation wraps expressions in memoized heap closures (thunks), distinguish Weak Head Normal Form from full Normal Form, and program cleanly with infinite coinductive streams.',
  status: 'ready',
  sections: [
    {
      id: 'sec-fp04-laziness-primer',
      number: '4.1.1',
      title: 'Three Evaluation Strategies & What a Thunk Really Is',
      depth: 'concept',
      summary:
        'Call-by-Value vs. Call-by-Name vs. Call-by-Need, WHNF vs. Normal Form, and infinite streams.',
      terms: [
        'Call-by-Value (strict)',
        'Call-by-Name',
        'Call-by-Need (lazy)',
        'Thunk',
        'WHNF (Weak Head Normal Form)',
        'Coinductive stream',
      ],
      slides: [
        {
          id: 'fp04-s1-eval-primer',
          title: 'When Should a Function Argument Be Evaluated?',
          subtitle: 'Three classic choices — each trading simplicity, work skipped, and heap memory.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Call-by-Need combines the skipping power of Call-by-Name with memoization so every thunk evaluates at most once.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-3" style={{ gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Call-by-Value (Eager)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.45 }}>
                    Evaluate every argument <strong>before</strong> calling the function. Predictable timing &amp; memory (C, Rust, OCaml, JS, Python).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Call-by-Name</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.45 }}>
                    Substitute unevaluated expression directly. Unused args never run — but used args get recomputed every time!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Call-by-Need (Lazy)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.45 }}>
                    Wrap arg in a heap <strong>thunk</strong>; evaluate only when demanded, then overwrite with the result (Haskell, Nix).
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div className="panel-box-title">Why Laziness Unlocks Modular Control Flow</div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.55 }}>{`ifThenElse cond a b = ...  // in Haskell, unused branch NEVER runs!
take 5 (filter isPrime [2..])  // stops immediately after 5th prime: [2, 3, 5, 7, 11]`}</pre>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Only Pure Languages Can Safely Be Lazy">
                  Lazy evaluation delays computation until the consumer forces it — which completely scrambles execution order!
                  That is why Haskell pairs Call-by-Need with strict purity: evaluating a pure thunk early, late, or never
                  can never change its answer.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Ever wonder why you can't write <code className="mono">myIf(cond, thenExpr, elseExpr)</code> as a normal function in
                JavaScript or Python? Because eager Call-by-Value evaluates <em>both</em> branches before entering{' '}
                <code className="mono">myIf</code> — even dividing by zero in the untaken branch!
              </p>
              <p>
                Call-by-Need makes <strong>every</strong> expression behave like a demand-driven promise stored in a heap record called a{' '}
                <strong>thunk</strong> (code pointer + captured free variables). You only pay for the exact slice of a computation that
                your output actually demands.
              </p>
            </div>
          ),
        },
        {
          id: 'fp04-s2-graph-reduction',
          title: 'Call-by-Need Graph Reduction: Evaluate Once, Share Everywhere',
          subtitle: 'Overwriting a thunk node in place turns duplicated work into a single pointer read.',
          tag: 'Visual Diagram',
          visual: <GraphReductionSvg />,
          notes: (
            <div>
              <p>
                Look at the multiplication node <code className="mono">*</code> on the left: both arms point to the <em>same</em>{' '}
                heap box <code className="mono">THUNK (1 + 2)</code>. When the CPU demands the left arm, the GHC STG runtime evaluates{' '}
                <code className="mono">1 + 2</code>, gets <code className="mono">3</code>, and <strong>overwrites the thunk box itself</strong>{' '}
                with an indirection pointing to <code className="mono">3</code>.
              </p>
              <p>
                When the CPU demands the right arm a nanosecond later, it follows the pointer, finds <code className="mono">3</code> already
                sitting there, and skips recomputation completely! (Bonus: while evaluating, GHC temporarily overwrites the thunk with a
                <code className="mono">BLACKHOLE</code> marker to catch infinite self-dependency loops like <code className="mono">let x = x + 1 in x</code>.)
              </p>
            </div>
          ),
        },
        {
          id: 'fp04-s3-whnf-vs-nf',
          title: 'WHNF vs. Normal Form: The Single Most Misunderstood Concept in FP',
          subtitle: 'Lazy runtimes stop evaluating the instant they see an outermost constructor or lambda!',
          tag: 'Core Distinction',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    WHNF — Weak Head Normal Form
                  </div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.82rem', lineHeight: 1.5 }}>
                    Evaluation stops at the <strong>outermost</strong> data constructor (<code className="mono">Just</code>,{' '}
                    <code className="mono">Cons</code>, <code className="mono">(,)</code>) or lambda (<code className="mono">\x -&gt; ...</code>).
                    Inner fields may remain unevaluated thunks!
                  </p>
                  <div className="mono" style={{ fontSize: '0.79rem', background: 'var(--bg-elevated)', padding: '0.4rem 0.55rem', borderRadius: 6 }}>
                    Just (1 + 2) &nbsp;&nbsp;&lt;-- ALREADY WHNF!<br />
                    (1 + 2, 3 + 4) &lt;-- ALREADY WHNF!<br />
                    [1 + 2, 3 + 4] &lt;-- ALREADY WHNF!
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    NF — Full Normal Form
                  </div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.82rem', lineHeight: 1.5 }}>
                    <strong>Every</strong> nested subexpression all the way down to primitive leaves has been reduced — zero remaining
                    thunks anywhere in the value graph.
                  </p>
                  <div className="mono" style={{ fontSize: '0.79rem', background: 'var(--bg-elevated)', padding: '0.4rem 0.55rem', borderRadius: 6 }}>
                    Just 3 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;-- Full NF<br />
                    (3, 7) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;-- Full NF<br />
                    [3, 7] &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;-- Full NF
                  </div>
                </div>
              </div>

              <Callout kind="pitfall" title="Why seq on a Tuple Does NOT Stop a Space Leak">
                Calling <code>seq (sum, count) ...</code> only forces the outer pair constructor <code>(,)</code> to WHNF — it does
                NOT touch the thunks sitting inside <code>sum</code> or <code>count</code>! To force to full NF, use{' '}
                <code>deepseq / rnf</code> (or bang patterns <code>!sum</code>, <code>!count</code> on the inner fields).
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                Pause and burn this distinction into memory — it explains 90% of real-world Haskell space leaks!
                <code className="mono">seq x y</code> evaluates <code className="mono">x</code> only to <strong>WHNF</strong> (peeling off
                only the single outermost wrapper). That is cheap — O(1) — which is why <code className="mono">seq</code> is the default,
                but it means you must annotate inner fields with <code className="mono">!</code> (strictness annotations) whenever a tuple
                or record serves as a loop accumulator!
              </p>
            </div>
          ),
        },
        {
          id: 'fp04-s4-coinductive-streams',
          title: 'Worked Example: Infinite Coinductive Streams (Fibonacci)',
          subtitle: 'Define an infinite sequence in one self-referential line — and compute fib[n] in O(n) time!',
          tag: 'Hand Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Classic Self-Referential Stream (Haskell)</div>
                <pre className="mono" style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.6 }}>{`fibs = 0 : 1 : zipWith (+) fibs (tail fibs)
take 6 fibs  ==  [0, 1, 1, 2, 3, 5]`}</pre>
              </div>
              <StateTrace
                title="Demand-Driven Evaluation of take 6 fibs"
                columns={['Index', 'Expression Demanded', 'Stream Cache']}
                steps={[
                  {
                    label: 'Seed heads',
                    summary: 'First two elements are already in WHNF constants: 0 and 1.',
                    status: 'normal',
                    state: { 'fibs': '0 : 1 : <thunk>', 'tail fibs': '1 : <thunk>', 'emitted': '[0, 1]' },
                  },
                  {
                    label: 'Demand #2',
                    summary: 'zipWith (+) adds head(fibs)=0 and head(tail fibs)=1.',
                    status: 'normal',
                    state: { 'fibs': '0 : 1 : 1 : <thunk>', 'tail fibs': '1 : 1 : <thunk>', 'emitted': '[0, 1, 1]' },
                  },
                  {
                    label: 'Demand #3–#5',
                    summary: 'Each step reads the already-memoized previous two cells in O(1)!',
                    status: 'ok',
                    state: { 'fibs': '0 : 1 : 1 : 2 : 3 : 5 : <thunk>', 'tail fibs': '1 : 1 : 2 : 3 : 5 : <thunk>', 'emitted': '[0, 1, 1, 2, 3, 5]' },
                  },
                ]}
              />
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                Total additions for <MathFormula tex="\text{take } n \text{ fibs}" />: <MathFormula tex="n - 2" /> (O(n) linear time, NOT exponential <MathFormula tex="O(2^n)" />!)
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Here <strong>coinductive</strong> means "defined by how it is <em>observed</em> (guarded by constructors like{' '}
                <code className="mono">:</code>)" rather than by terminating on a base case. Because <code className="mono">fibs</code>{' '}
                shares one memoized linked list in the heap, naive recursive exponential blowup disappears completely — and you can
                even zip <code className="mono">fibs</code> with itself safely!
              </p>
            </div>
          ),
        },
        {
          id: 'fp04-s5-check',
          title: 'Retrieval Check: WHNF vs. Normal Form',
          subtitle: 'Spot what seq actually evaluates before profiling space leaks.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which of the following expressions is ALREADY in Weak Head Normal Form (WHNF) even though it contains unevaluated work inside?"
              options={[
                { id: 'a', label: '1 + 2' },
                { id: 'b', label: 'head [10, 20, 30]' },
                { id: 'c', label: '(10 + 20, 30 + 40)' },
                { id: 'd', label: 'foldr (+) 0 [1, 2, 3]' },
              ]}
              correctId="c"
              explanation="(10 + 20, 30 + 40) has the tuple data constructor (,) at its outermost position, so it is already in WHNF — even though both inner additions remain unevaluated thunks! The other three have function applications at the outside."
            />
          ),
          notes: (
            <div>
              <p>
                Remember the quick rule of thumb: if the outermost thing is a <strong>data constructor</strong> (like{' '}
                <code className="mono">(,)</code>, <code className="mono">Just</code>, <code className="mono">Cons</code>) or a{' '}
                <strong>lambda</strong> (<code className="mono">\x -&gt; ...</code>), it is already in WHNF. If the outermost thing is
                a <strong>function call</strong> (like <code className="mono">+</code>, <code className="mono">head</code>, or{' '}
                <code className="mono">foldr</code>), it is NOT yet in WHNF.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
