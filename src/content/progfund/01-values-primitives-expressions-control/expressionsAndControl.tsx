import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function ShortCircuitFlowSvg() {
  return (
    <svg
      viewBox="0 0 780 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Short-circuit evaluation graph for A && B showing that when A is false, B is never evaluated"
    >
      <defs>
        <marker id="scBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="scOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="scRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="24" y="54" width="176" height="68" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="112" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Evaluate A
      </text>
      <text x="112" y="102" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        e.g. user != null
      </text>

      {/* True path -> B */}
      <line x1="200" y1="88" x2="296" y2="88" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#scOk)" />
      <text x="248" y="79" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">true</text>

      <rect x="302" y="54" width="190" height="68" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="397" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Evaluate B
      </text>
      <text x="397" y="102" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        e.g. user.role == &quot;admin&quot;
      </text>

      <line x1="492" y1="88" x2="578" y2="88" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#scBlue)" />
      <rect x="584" y="58" width="172" height="60" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="670" y="85" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Result = B
      </text>
      <text x="670" y="103" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        (or value of B in JS/Py)
      </text>

      {/* False short-circuit path */}
      <path d="M 112 122 L 112 162 L 578 162" fill="none" stroke="var(--danger)" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#scRed)" />
      <text x="345" y="153" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        false → SHORT-CIRCUIT (B is skipped entirely; side effects do NOT run!)
      </text>
      <rect x="584" y="138" width="172" height="44" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="670" y="164" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Result = false / A
      </text>
    </svg>
  );
}

function LoopInvariantSvg() {
  return (
    <svg
      viewBox="0 0 780 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Three-part proof structure of a loop invariant: Initialization before the loop, Maintenance across each iteration, and Termination implying correctness"
    >
      <rect x="20" y="28" width="222" height="128" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="131" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        1. Initialization
      </text>
      <text x="131" y="78" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Before iteration 1 begins,
      </text>
      <text x="131" y="95" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        invariant I holds true.
      </text>
      <text x="131" y="128" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Base case: I(0) = true
      </text>

      <rect x="279" y="28" width="222" height="128" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="390" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        2. Maintenance
      </text>
      <text x="390" y="78" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        If I holds AND guard cond
      </text>
      <text x="390" y="95" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        is true, loop body keeps I true.
      </text>
      <text x="390" y="128" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        Step: I ∧ cond → body → I
      </text>

      <rect x="538" y="28" width="222" height="128" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="649" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        3. Termination
      </text>
      <text x="649" y="78" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Variant V ≥ 0 strictly drops,
      </text>
      <text x="649" y="95" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        so loop ends with I ∧ ¬cond.
      </text>
      <text x="649" y="128" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        I ∧ ¬cond ⇒ Goal Q
      </text>
    </svg>
  );
}

export const expressionsAndControlTopic: Topic = {
  id: 'expressions-and-control',
  number: '1.2',
  title: 'Expressions, Short-Circuit Logic & Loop Invariants',
  summary:
    'Master short-circuit evaluation, truthiness pitfalls, branching and loop boundaries, and mathematical induction disguised as loop invariants.',
  status: 'ready',
  sections: [
    {
      id: 'short-circuit-logic',
      number: '1.2.1',
      title: 'Expressions, Truthiness & Short-Circuit Logic',
      depth: 'concept',
      summary: 'Why && and || double as control flow, when bitwise operators differ, and how De Morgan’s laws clarify negated conditions.',
      terms: ['short-circuit', 'truthiness', 'side effect', 'bitwise', 'De Morgan'],
      slides: [
        {
          id: 'pf-1-2-1-flow',
          title: 'Short-Circuit Logic Is Control Flow in Disguise',
          subtitle: 'Logical && and || stop evaluating as soon as the final outcome is determined.',
          tag: 'Visual Diagram',
          fragments: 1,
          takeaway: 'Use && / || to guard null pointers or zero divisors — never confuse them with eager bitwise & / |.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ShortCircuitFlowSvg />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Value-Returning vs. Boolean Operators">
                  In <strong>JavaScript</strong> and <strong>Python</strong>, <code>&&</code>/<code>and</code> and <code>||</code>/<code>or</code> return the <em>deciding operand itself</em>, not necessarily a boolean. For example, <code>0 || 42</code> yields <code>42</code> — which breaks configs where <code>0</code> is a valid value (prefer nullish coalescing <code>0 ?? 42 === 0</code>!).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Trace the dashed red arrow: if <code>A</code> is false in <code>A &amp;&amp; B</code>, the whole expression can never become true regardless of <code>B</code>. So the runtime skips <code>B</code> completely! That single guarantee makes guard patterns like <code>if (idx &lt; len &amp;&amp; arr[idx] == target)</code> memory-safe. By contrast, a single ampersand <code>&amp;</code> (bitwise AND) always evaluates <em>both</em> sides — crashing immediately on <code>arr[len]</code> or <code>100 / 0</code>.
            </p>
          ),
        },
        {
          id: 'pf-1-2-1-worked',
          title: 'Truthiness Differences & De Morgan’s Simplification',
          subtitle: 'Languages wildly disagree on what counts as false inside an if-condition.',
          tag: 'Worked Example',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box">
                <p className="panel-box-title">Is This Value Falsy?</p>
                <div className="kv-list">
                  <div className="kv-row"><span><code>0</code></span><span>JS/Py/C: <strong>false</strong> · Ruby/Rust/Go: type error or true</span></div>
                  <div className="kv-row"><span><code>""</code> (empty string)</span><span>JS/Py: <strong>false</strong> · Ruby: <strong>true</strong></span></div>
                  <div className="kv-row"><span><code>[]</code> (empty array)</span><span>Py: <strong>false</strong> · JS/Ruby: <strong>true!</strong></span></div>
                  <div className="kv-row"><span><code>NaN</code></span><span>JS: <strong>false</strong> · Py: <strong>true!</strong></span></div>
                </div>
              </div>
              <div className="panel-box">
                <p className="panel-box-title">De Morgan’s Laws (Clean Refactors)</p>
                <MathFormula tex="\neg(A \land B) \equiv (\neg A) \lor (\neg B)" display />
                <MathFormula tex="\neg(A \lor B) \equiv (\neg A) \land (\neg B)" display />
                <p style={{ margin: '0.4rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Example: <code>!(isAdmin || isOwner)</code> simplifies to <code>!isAdmin &amp;&amp; !isOwner</code> — far easier to read during code review.
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Watch the empty-array row: in Python, <code>if items:</code> skips when the list is empty; in JavaScript, <code>if (items)</code> is <em>always true</em> because arrays are objects! Explicit checks like <code>items.length &gt; 0</code> prevent cross-language bugs. And whenever you stare at a tangled <code>!(a &amp;&amp; !b)</code>, push the negation inward with De Morgan’s laws to expose the real business rule.
            </p>
          ),
        },
        {
          id: 'pf-1-2-1-check',
          title: 'Quick Check: Short-Circuit Side Effects',
          subtitle: 'Predict the exact final state before clicking.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="In C/JS/Java, what is the value of count after running: int count = 0; bool ok = (true || (++count > 0));"
              options={[
                { id: 'a', label: '0 (right-hand side is never evaluated)' },
                { id: 'b', label: '1 (both sides always run)' },
                { id: 'c', label: '2 (evaluated twice)' },
                { id: 'd', label: 'Undefined behavior' },
              ]}
              correctId="a"
              explanation="Because the left operand of || is true, the entire logical OR is guaranteed true. Short-circuit evaluation skips (++count > 0), leaving count at 0."
            />
          ),
          notes: (
            <p>
              Avoid hiding state mutations like <code>++count</code> or DB writes inside the right half of <code>&amp;&amp;</code> or <code>||</code>. Separating side effects onto their own lines makes control flow obvious and debuggable.
            </p>
          ),
        },
      ],
    },
    {
      id: 'branching-loops-paths',
      number: '1.2.2',
      title: 'Branching, Loops & Execution Boundaries',
      depth: 'mechanism',
      summary: 'Choosing half-open intervals [lo, hi), spotting off-by-one errors, and tracing break/continue state transitions.',
      terms: ['half-open interval', 'off-by-one', 'fencepost error', 'switch fallthrough'],
      slides: [
        {
          id: 'pf-1-2-2-code',
          title: 'Off-by-One Bugs & Half-Open Intervals [lo, hi)',
          subtitle: 'Edsger Dijkstra’s classic argument for zero-based half-open ranges eliminates fencepost errors.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Off-by-One Fencepost Bug vs. Half-Open Loop (C)"
              filename="bounds.c"
              language="c"
              code={`// BUG: Reads arr[n] (one past the end!) — UB / heap overflow.
int sum_buggy(const int *arr, int n) {
    int total = 0;
    for (int i = 0; i <= n; i++) {   // '<=' instead of '<'
        total += arr[i];
    }
    return total;
}

// CLEAN: Half-open range [0, n) executes exactly (n - 0) = n times.
int sum_safe(const int *arr, int n) {
    int total = 0;
    for (int i = 0; i < n; i++) {
        total += arr[i];
    }
    return total;
}`}
              steps={[
                {
                  title: 'The <= fencepost error',
                  lines: [4, 5],
                  explanation: 'When n = 4, valid indices are 0, 1, 2, 3. Using i <= n runs 5 iterations and reads out-of-bounds memory at arr[4].',
                  tag: 'Bug',
                },
                {
                  title: 'Why [lo, hi) composes cleanly',
                  lines: [13, 14],
                  explanation: 'Length is simply hi - lo. Empty range is lo == hi. Adjacent ranges [0, mid) and [mid, n) share mid without overlapping or skipping.',
                  tag: 'Invariant',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Half-open intervals <code>[lo, hi)</code> are one of the highest-leverage habits in all of programming: Python <code>range(lo, hi)</code>, Go/Rust slices <code>a[lo..hi]</code>, and C++ iterators <code>[begin, end)</code> all use them because (1) count = <code>hi − lo</code>, (2) empty = <code>lo == hi</code>, and (3) splitting at <code>mid</code> gives <code>[lo, mid)</code> and <code>[mid, hi)</code> with zero off-by-one arithmetic.
            </p>
          ),
        },
        {
          id: 'pf-1-2-2-trace',
          title: 'Tracing continue vs. break & Loop Progress',
          subtitle: 'Watch out for while loops where continue accidentally skips the increment.',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="Infinite Loop Trap: continue Before i++ in a while Loop"
              columns={['Variable / Event', 'Value', 'Change']}
              steps={[
                {
                  label: 'Iter 1 (odd)',
                  summary: 'i = 0, skips nothing, increments to 1',
                  status: 'normal',
                  state: { i: '0 → 1', Branch: 'normal body', Progress: 'advances' },
                },
                {
                  label: 'Iter 2 (even)',
                  summary: 'continue jumps straight to loop condition check!',
                  status: 'fault',
                  state: { i: '1 (UNCHANGED!)', Branch: 'if (i == 1) continue;', Progress: 'STALLED — infinite loop!' },
                },
                {
                  label: 'Safe fix',
                  summary: 'Use for-loop header increment (or increment before continue)',
                  status: 'ok',
                  state: { i: '1 → 2', Branch: 'for (i=0; i<n; i++)', Progress: 'strictly decreasing variant' },
                },
              ]}
            />
          ),
          notes: (
            <p>
              In a <code>for (init; cond; step)</code> loop, <code>continue</code> still runs <code>step</code> before re-checking <code>cond</code>. In a <code>while</code> loop, <code>continue</code> jumps straight back to <code>cond</code> — so if your counter update sits at the bottom of the loop body, your service hangs at 100% CPU forever.
            </p>
          ),
        },
      ],
    },
    {
      id: 'loop-invariants',
      number: '1.2.3',
      title: 'Loop Invariants, Termination & Variants',
      depth: 'internals',
      summary: 'A loop invariant is a single sentence that stays true before and after every iteration — turning guesswork into proof.',
      terms: ['loop invariant', 'Hoare triple', 'variant', 'termination', 'binary search'],
      slides: [
        {
          id: 'pf-1-2-3-primer',
          title: 'Proving Loops Correct With Three Simple Questions',
          subtitle: 'Loop invariants are mathematical induction dressed in everyday code.',
          tag: 'Visual Diagram',
          takeaway: 'If you cannot state your loop invariant in one crisp sentence, you probably do not yet know why your loop works.',
          visual: <LoopInvariantSvg />,
          notes: (
            <p>
              Whenever you write a non-trivial loop (binary search, partitioning, sliding window, merge), ask three questions: (1) <strong>Initialization</strong> — is my invariant true right before the first check? (2) <strong>Maintenance</strong> — assuming it holds entering the body, does the body restore it before exiting the body? (3) <strong>Termination</strong> — does a non-negative integer <em>variant</em> (like <code>hi − lo</code>) strictly shrink on every iteration so the loop cannot run forever? Together, <code>Invariant ∧ ¬Condition</code> must directly imply your desired answer.
            </p>
          ),
        },
        {
          id: 'pf-1-2-3-worked',
          title: 'Worked Proof: Overflow-Free Binary Search',
          subtitle: 'Even textbooks got mid = (lo + hi) / 2 wrong for 20 years until Java’s Collections.binarySearch bug.',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Binary Search Invariant & Overflow-Safe Midpoint"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. State Invariant I',
                  tex: '\\text{If } t \\in A[0..n),\\text{ then } t \\in A[lo..hi)',
                  note: 'Initially lo = 0, hi = n, so A[0..n) holds t if t exists anywhere.',
                },
                {
                  label: '2. Safe Midpoint (no int overflow!)',
                  tex: 'mid = lo + \\lfloor (hi - lo) / 2 \\rfloor',
                  note: 'Since 0 <= lo < hi <= n, (hi - lo) cannot overflow signed int. Note: (lo + hi) / 2 overflows when lo + hi > INT_MAX!',
                },
                {
                  label: '3. Variant strictly decreases',
                  tex: 'V = hi - lo \\ge 1 \\implies V_{\\text{next}} \\le \\lfloor V / 2 \\rfloor < V',
                  note: 'If A[mid] < t we set lo = mid + 1 (drops left half including mid). If A[mid] > t we set hi = mid (drops right half including mid).',
                },
                {
                  label: '4. Termination implies correctness',
                  tex: 'lo = hi \\implies A[lo..hi) = \\emptyset \\implies t \\notin A',
                  note: 'Loop ends in at most ceil(log2(n)) + 1 steps with exact answer.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Josh Bloch famously revealed in 2006 that nearly every textbook and the JDK itself had a latent overflow bug in <code>int mid = (lo + hi) / 2</code>. Once arrays exceed ~1.07 billion elements, <code>lo + hi</code> wraps negative and throws <code>ArrayIndexOutOfBoundsException</code>. Writing <code>lo + (hi - lo) / 2</code> (or unsigned shift <code>(lo + hi) &gt;&gt;&gt; 1</code> in Java/JS) fixes it permanently.
            </p>
          ),
        },
        {
          id: 'pf-1-2-3-check',
          title: 'Quick Check: Binary Search Termination',
          subtitle: 'Spot the infinite-loop bug caused by breaking the variant.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="In half-open binary search while (lo < hi), suppose the branch for A[mid] < target wrongly writes lo = mid instead of lo = mid + 1. What happens when hi = lo + 1 and A[lo] < target?"
              options={[
                { id: 'a', label: 'It finds the element one step slower' },
                { id: 'b', label: 'It returns -1 correctly' },
                { id: 'c', label: 'It crashes with division by zero' },
                { id: 'd', label: 'Infinite loop: mid equals lo, so lo never advances' },
              ]}
              correctId="d"
              explanation="When hi = lo + 1, floor((hi - lo) / 2) = 0, so mid = lo. Setting lo = mid leaves the variant V = hi - lo stuck at 1 forever."
            />
          ),
          notes: (
            <p>
              That is why tracking the <strong>variant</strong> is just as vital as tracking the invariant. Whenever you assign <code>lo = mid</code> or <code>hi = mid</code>, prove that the interval width strictly shrinks even when <code>hi − lo == 1</code>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'branch-triage-sota',
      number: '1.2.4',
      title: 'Branch Prediction & Staff Production Triage',
      depth: 'sota',
      summary: 'Why predictable branches run near free while random 50/50 branches cost ~15 CPU cycles per mispredict.',
      terms: ['branch predictor', 'branchless', 'CMOV', 'triage'],
      slides: [
        {
          id: 'pf-1-2-4-triage',
          title: 'Staff Engineer Production Checklist: Values & Control Flow',
          subtitle: 'Fast triage symptoms when numeric or control-flow bugs hit production.',
          tag: 'Production Triage',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box">
                <p className="panel-box-title">High-Frequency Bug Signatures</p>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>Negative size / giant alloc</strong></span><span>Signed/unsigned overflow wrap</span></div>
                  <div className="kv-row"><span><strong>Cent drift in billing</strong></span><span>Binary float used for money</span></div>
                  <div className="kv-row"><span><strong>Corrupted 64-bit IDs</strong></span><span>JSON parsed to JS FP64 (53 bits)</span></div>
                  <div className="kv-row"><span><strong>CPU pegged at 100%</strong></span><span>Non-shrinking loop variant / continue bug</span></div>
                </div>
              </div>
              <div className="panel-box">
                <p className="panel-box-title">Hardware Reality: Branchless Hot Loops</p>
                <p style={{ margin: '0 0 0.5rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Modern CPUs speculate past predictable <code>if</code> statements nearly for free (99%+ accuracy), but a 50/50 data-dependent branch inside a tight loop costs ~15–20 cycles per flush. Compilers often replace simple ternary expressions with conditional move (<code>CMOV</code>) or SIMD masks.
                </p>
                <Callout kind="research" title="Rule of Thumb">
                  Write clear branches first; switch to branchless arithmetic only after a profiler shows elevated <code>branch-misses</code>.
                </Callout>
              </div>
            </div>
          ),
          notes: (
            <p>
              This concludes Chapter 1. You now have a hardware-faithful mental model of bits, endianness, two’s-complement signed vs. unsigned arithmetic, IEEE 754 binary64 rounding, short-circuit logic, half-open intervals, and loop invariants. In Chapter 2, we apply these byte-level instincts to one of the most bug-prone abstractions in all of software: Unicode and UTF-8 text.
            </p>
          ),
        },
      ],
    },
  ],
};
