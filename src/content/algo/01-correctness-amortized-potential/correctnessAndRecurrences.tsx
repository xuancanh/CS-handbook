import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function LoopInvariantCycleSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Loop invariant proof cycle showing Initialization from Precondition P, Maintenance across loop body with decreasing Variant V, and Termination implying Postcondition Q"
    >
      <defs>
        <marker id="algo01-inv-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo01-inv-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="202"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Hoare Triple &#123;P&#125; while (G) do S &#123;Q&#125;: Inductive Proof Structure for Total Correctness
      </text>

      {/* Precondition P */}
      <rect x="26" y="72" width="136" height="64" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="94" y="96" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Precondition P
      </text>
      <text x="94" y="116" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Valid input state
      </text>

      {/* Arrow P -> Init -> Invariant */}
      <line x1="162" y1="104" x2="218" y2="104" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo01-inv-arr)" />
      <text x="190" y="94" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Init
      </text>

      {/* Loop Invariant I */}
      <rect x="224" y="54" width="198" height="100" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="323" y="78" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Invariant I holds
      </text>
      <text x="323" y="98" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        True before 1st iteration
      </text>
      <text x="323" y="115" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        &amp; preserved by every step
      </text>
      <rect x="242" y="126" width="162" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="323" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Variant V &gt;= 0 shrinks
      </text>

      {/* Maintenance Loop Body */}
      <path
        d="M 422 80 C 482 40, 560 40, 560 104 C 560 166, 482 166, 428 130"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        markerEnd="url(#algo01-inv-arr)"
      />
      <rect x="472" y="44" width="136" height="44" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="540" y="62" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        If Guard G true:
      </text>
      <text x="540" y="78" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Run S (V&#39; &lt; V, I stays true)
      </text>

      {/* Arrow Termination -> Postcondition Q */}
      <line x1="422" y1="104" x2="636" y2="104" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo01-inv-ok)" />
      <rect x="466" y="112" width="134" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="533" y="127" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Guard G false (V = 0)
      </text>

      {/* Postcondition Q */}
      <rect x="642" y="64" width="170" height="80" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="727" y="90" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Postcondition Q
      </text>
      <text x="727" y="109" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        I and (not G) =&gt; Q
      </text>
      <text x="727" y="127" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Output proved correct
      </text>

      <text x="420" y="193" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Partial Correctness (Init + Maintenance + Exit) + Decreasing Variant V =&gt; Total Correctness
      </text>
    </svg>
  );
}

function MasterTheoremRegimesSvg() {
  const regimes = [
    {
      title: 'Case 1: Leaf-Heavy',
      cond: 'f(n) = O(n^(log_b a - eps))',
      bound: 'Theta(n^(log_b a))',
      bars: [22, 48, 92],
      tone: 'accent' as const,
      desc: 'Work explodes downward; leaves dominate sum',
    },
    {
      title: 'Case 2: Balanced',
      cond: 'f(n) = Theta(n^(log_b a) log^k n)',
      bound: 'Theta(n^(log_b a) log^(k+1) n)',
      bars: [64, 64, 64],
      tone: 'purple' as const,
      desc: 'Every level does equal work; multiply by depth',
    },
    {
      title: 'Case 3: Root-Heavy',
      cond: 'f(n) = Omega(n^(log_b a + eps))',
      bound: 'Theta(f(n)) (+ regularity)',
      bars: [96, 46, 18],
      tone: 'ok' as const,
      desc: 'Root work f(n) shrinks geometrically per level',
    },
  ];

  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Master Theorem three regimes showing level-by-level work distribution for Leaf-Heavy Case 1, Balanced Case 2, and Root-Heavy Case 3"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="210"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        T(n) = aT(n/b) + f(n): Level-by-Level Work Profile Across the Recursion Tree
      </text>

      {regimes.map((r, idx) => {
        const x = 24 + idx * 268;
        const color = `var(--${r.tone})`;
        const soft = `var(--${r.tone}-soft)`;
        const border = `var(--${r.tone}-border)`;
        return (
          <g key={r.title} transform={`translate(${x}, 46)`}>
            <rect x="0" y="0" width="252" height="156" rx="8" fill={soft} stroke={border} strokeWidth="1.5" />
            <text x="14" y="22" fontSize="11.5" fontWeight="700" fill={color}>
              {r.title}
            </text>
            <text x="14" y="39" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {r.cond}
            </text>

            {/* 3 recursion depth bars: Root, Mid, Leaves */}
            {['Root', 'Mid', 'Leaf'].map((lvl, bIdx) => {
              const by = 52 + bIdx * 23;
              const bw = r.bars[bIdx] * 1.45;
              return (
                <g key={lvl}>
                  <text x="14" y={by + 12} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {lvl}
                  </text>
                  <rect x="52" y={by + 2} width="150" height="13" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
                  <rect x="52" y={by + 2} width={bw} height="13" rx="3" fill={color} opacity={0.85} />
                </g>
              );
            })}

            <rect x="12" y="124" width="228" height="22" rx="4" fill="var(--bg-elevated)" stroke={border} />
            <text x="126" y="139" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
              T(n) = {r.bound}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function AkraBazziBalanceSvg() {
  return (
    <svg
      viewBox="0 0 840 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Akra-Bazzi asymmetric recursion tree comparison for T(n/3) + T(2n/3) + n versus Median-of-Medians T(n/5) + T(7n/10) + n"
    >
      <defs>
        <marker id="algo01-ab-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo01-ab-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Akra–Bazzi Balancing Equation: Sum(a_i * b_i^p) = 1 Handles Asymmetric Splits
      </text>

      {/* Left: Asymmetric Balanced (1/3 + 2/3 = 1 -> p = 1) */}
      <rect x="24" y="46" width="386" height="144" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="40" y="68" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. T(n) = T(n/3) + T(2n/3) + n  (p = 1)
      </text>
      <rect x="172" y="82" width="90" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="217" y="99" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        cost = n
      </text>
      <line x1="194" y1="108" x2="128" y2="132" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#algo01-ab-arr)" />
      <line x1="240" y1="108" x2="308" y2="132" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#algo01-ab-arr)" />
      <rect x="64" y="136" width="112" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="120" y="153" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        T(n/3) depth log3
      </text>
      <rect x="248" y="136" width="132" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="314" y="153" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        T(2n/3) depth log3/2
      </text>
      <text x="217" y="180" textAnchor="middle" fontSize="9.8" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--accent)">
        (1/3)^1 + (2/3)^1 = 1 =&gt; Theta(n log n)
      </text>

      {/* Right: Median of Medians (1/5 + 7/10 = 9/10 < 1 -> p < 1) */}
      <rect x="430" y="46" width="386" height="144" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="446" y="68" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Median-of-Medians: T(n/5) + T(7n/10) + n
      </text>
      <rect x="578" y="82" width="90" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="623" y="99" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        cost = n
      </text>
      <line x1="600" y1="108" x2="534" y2="132" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#algo01-ab-ok)" />
      <line x1="646" y1="108" x2="714" y2="132" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#algo01-ab-ok)" />
      <rect x="470" y="136" width="112" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="526" y="153" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        T(n/5): 20%
      </text>
      <rect x="654" y="136" width="132" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="720" y="153" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        T(7n/10): 70%
      </text>
      <text x="623" y="180" textAnchor="middle" fontSize="9.8" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--ok)">
        1/5 + 7/10 = 0.9 &lt; 1 =&gt; p &lt; 1 =&gt; Theta(n)
      </text>
    </svg>
  );
}

export const correctnessAndRecurrencesTopic: Topic = {
  id: 'correctness-and-recurrence-bounds',
  number: '2.1',
  title: 'Formal Correctness Proofs & Recurrence Analysis',
  summary:
    'Prove loops terminate with exact outputs using Hoare invariants and variants, then bound divide-and-conquer recurrences with Master Theorem and Akra–Bazzi.',
  status: 'ready',
  sections: [
    {
      id: 'loop-invariants-and-asymptotics',
      number: '2.1.1',
      title: 'Loop Invariants, Termination Variants & Asymptotic Cost Models',
      depth: 'concept',
      summary:
        'Replace hand-waving tests with inductive loop invariants and decreasing integer variants, then distinguish per-operation worst-case bounds from sequence-wide amortized bounds.',
      prerequisites: ['Chapter 1 (algo-11-sorting-graphs-basics): Asymptotics & Binary Search'],
      terms: [
        'Loop Invariant',
        'Total Correctness',
        'Loop Variant',
        'Amortized Cost',
      ],
      slides: [
        {
          id: 'loop-invariants-total-correctness',
          title: 'Loop Invariants & Total Correctness: Why Testing Is Not Proof',
          subtitle: 'Proving correctness for all inputs via Initialization, Maintenance, Termination, and a Variant Function',
          tag: 'Concept · Formal Correctness',
          fragments: 3,
          takeaway:
            'Partial correctness proves an output is right IF the loop halts; pairing a Loop Invariant with a strictly decreasing natural-number Variant proves Total Correctness.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LoopInvariantCycleSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Initialization &amp; Maintenance</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Show invariant <MathFormula tex="I" /> holds under Precondition <MathFormula tex="P" /> before
                      iteration 1, and that any iteration with Guard <MathFormula tex="G" /> true preserves{' '}
                      <MathFormula tex="I" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Termination (Exit Condition)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When Guard <MathFormula tex="G" /> becomes false, <MathFormula tex="I \land \neg G" /> must
                      logically entail Postcondition <MathFormula tex="Q" /> across every boundary case.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Decreasing Variant Function
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Map state to an integer <MathFormula tex="V \ge 0" /> that strictly drops each iteration (
                      <MathFormula tex="V' &lt; V" />), ruling out infinite loops by well-ordering.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Unit tests exercise a handful of inputs, leaving edge-case off-by-one bugs dormant until production.
                Hoare-style inductive proofs verify <em>all</em> valid inputs simultaneously in three steps:
              </p>
              <ul>
                <li>
                  <strong>Initialization:</strong> <MathFormula tex="I" /> holds immediately before the loop starts.
                </li>
                <li>
                  <strong>Maintenance:</strong> If <MathFormula tex="I \land G" /> holds at the top of an iteration,{' '}
                  <MathFormula tex="I" /> holds again at the bottom.
                </li>
                <li>
                  <strong>Termination + Variant:</strong> A bounded integer measure <MathFormula tex="V \in \mathbb{N}" />{' '}
                  strictly decreases each step, guaranteeing <MathFormula tex="\neg G" /> is eventually reached so{' '}
                  <MathFormula tex="I \land \neg G \implies Q" />.
                </li>
              </ul>
            </>
          ),
          terms: ['Loop Invariant', 'Total Correctness', 'Loop Variant'],
          references: [
            {
              label: 'An Axiomatic Basis for Computer Programming',
              authors: 'Hoare, C. A. R.',
              venue: 'Communications of the ACM, 12(10), pp. 576–580',
              year: 1969,
            },
          ],
        },
        {
          id: 'binary-search-invariant-walkthrough',
          title: 'Binary Search Under the Microscope: Half-Open [lo, hi) Proofs',
          subtitle: 'Eliminating off-by-one infinite loops and midpoint integer overflow with a strict loop invariant',
          tag: 'Concept · Proof Walkthrough',
          takeaway:
            'Half-open intervals [lo, hi) make lo == hi the clean termination boundary and guarantee hi - lo strictly shrinks on every branch.',
          visual: (
            <CodeWalkthrough
              title="Lower-Bound Binary Search on Sorted Array a[0..n-1]"
              filename="lower_bound.c"
              language="c"
              code={`size_t lower_bound(const int *a, size_t n, int target) {
    size_t lo = 0, hi = n;
    // Invariant I: all indices < lo have a[i] < target;
    //              all indices >= hi have a[i] >= target.
    while (lo < hi) {
        size_t mid = lo + (hi - lo) / 2;
        if (a[mid] < target) {
            lo = mid + 1;
        } else {
            hi = mid;
        }
    }
    return lo;
}`}
              steps={[
                {
                  title: '1. Initialization on Half-Open [0, n)',
                  lines: [2, 3, 4],
                  tag: 'Initialization',
                  explanation:
                    'At entry, lo = 0 and hi = n. Both outer regions [0, 0) and [n, n) are empty, so the universal invariant I holds vacuously—even when n = 0.',
                },
                {
                  title: '2. Overflow-Safe Midpoint Inside [lo, hi)',
                  lines: [5, 6],
                  tag: 'Bounds & Overflow',
                  explanation:
                    'Because lo < hi, integer division yields lo <= mid < hi, so a[mid] is always in bounds. Computing lo + (hi - lo) / 2 prevents unsigned/signed overflow in (lo + hi) / 2 when n > SIZE_MAX / 2.',
                },
                {
                  title: '3. Maintenance & Strict Variant V = hi - lo',
                  lines: [7, 8, 9, 10, 11],
                  tag: 'Maintenance & Variant',
                  explanation:
                    'If a[mid] < target, lo becomes mid + 1 (since mid >= lo, hi - lo strictly drops). Otherwise a[mid] >= target, so setting hi = mid preserves I and drops hi - lo because mid < hi.',
                },
                {
                  title: '4. Termination at lo == hi Yields Exact Answer',
                  lines: [13],
                  tag: 'Termination',
                  explanation:
                    'When the guard fails, lo == hi (cannot overshoot because mid < hi and mid + 1 <= hi). By I, every index < lo is < target and every index >= lo is >= target—so lo is the exact lower bound.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Jon Bentley famously observed in <em>Programming Pearls</em> (1986) that over 90% of professional
                programmers mis-write binary search on their first attempt—and even textbook implementations carried
                the <code>(lo + hi) / 2</code> signed 32-bit overflow bug for decades until Joshua Bloch documented it
                in 2006.
              </p>
              <Callout kind="invariant" title="Why Half-Open [lo, hi) Beats Closed [lo, hi]">
                With half-open intervals, <code>hi - lo</code> equals the exact candidate count, empty ranges have{' '}
                <code>lo == hi</code> (handling <code>n = 0</code> without special cases), and <code>hi = mid</code>{' '}
                never needs <code>mid - 1</code> underflow protection for unsigned <code>size_t</code>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Programming Pearls (Column 4: Writing Correct Programs)',
              authors: 'Bentley, J. L.',
              venue: 'Addison-Wesley (2nd ed., 2000)',
              year: 1986,
            },
          ],
        },
        {
          id: 'asymptotics-worst-case-vs-amortized',
          title: 'Asymptotic Cost Models: Worst-Case Per-Op vs. Amortized Bounds',
          subtitle: 'Why a single O(n) resize inside n appends does not make the sequence quadratic',
          tag: 'Concept · Cost Models',
          fragments: 2,
          takeaway:
            'Worst-case analysis bounds the single slowest operation; amortized analysis bounds the average cost across any worst-case sequence of m operations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Total Element Writes for n = 10,000 Dynamic Appends (Log₁₀ Scale)"
                defaultScale="log"
                items={[
                  {
                    label: 'Naive +1 Realloc',
                    sublabel: 'Copies i items on i-th push -> Theta(n^2)',
                    value: 50005000,
                    displayValue: '50,005,000 writes',
                    tone: 'danger',
                  },
                  {
                    label: '2x Doubling Array',
                    sublabel: 'Copies at powers of 2 -> < 3n writes',
                    value: 26383,
                    displayValue: '26,383 writes (2.64/op)',
                    tone: 'ok',
                  },
                  {
                    label: 'Pre-Sized Buffer',
                    sublabel: 'Exact capacity upfront -> n writes',
                    value: 10000,
                    displayValue: '10,000 writes (1.00/op)',
                    tone: 'accent',
                  },
                ]}
                footnote="Doubling reaches 16,384 capacity via copies 1+2+4+...+8192 = 16,383 plus 10,000 appends = 26,383 total writes."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Worst-Case vs. Amortized (Not Average-Case!)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Average-case assumes a <em>random input distribution</em>.{' '}
                      <strong>Amortized analysis</strong> assumes an <em>adversarial worst-case sequence</em> of{' '}
                      <MathFormula tex="m" /> operations and bounds <MathFormula tex="\frac{1}{m}\sum_{i=1}^m c_i" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Where Amortized Guarantees Can Still Hurt
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Amortized <MathFormula tex="O(1)" /> allows occasional <MathFormula tex="O(n)" /> spikes. In
                      hard real-time loops or strict 99th-percentile (p99) latency budgets, you must pre-reserve or
                      de-amortize (Section 2.2.3).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the crucial distinction between three asymptotic tools used throughout computer science:
              </p>
              <ul>
                <li>
                  <strong>Worst-Case Per-Op:</strong> <MathFormula tex="\max_x T(x)" /> — guarantees every individual
                  call finishes fast, even in hard real-time systems.
                </li>
                <li>
                  <strong>Expected / Average-Case:</strong> <MathFormula tex="\mathbb{E}[T(x)]" /> — relies on random
                  choices inside the algorithm (like Randomized Quicksort) or probabilistic inputs.
                </li>
                <li>
                  <strong>Amortized Worst-Case:</strong> Zero probability involved! Guarantees total sequence cost{' '}
                  <MathFormula tex="\sum_{i=1}^m c_i \le m \cdot \hat{c}" /> against any adversary.
                </li>
              </ul>
            </>
          ),
          terms: ['Amortized Cost'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed., Ch. 2 & Ch. 16)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
      ],
    },
    {
      id: 'recurrences-master-akra-bazzi',
      number: '2.1.2',
      title: 'Solving Recurrences: Recursion Trees, Master Theorem & Akra–Bazzi',
      depth: 'mechanism',
      summary:
        'Compute tight asymptotic bounds for divide-and-conquer algorithms using the three Master Theorem regimes, then generalize to unequal splits via the Akra–Bazzi critical exponent.',
      prerequisites: ['Section 2.1.1 (Loop Invariants & Asymptotics)'],
      terms: ['Master Theorem', 'Akra–Bazzi Theorem', 'Critical Exponent'],
      slides: [
        {
          id: 'master-theorem-three-regimes',
          title: 'The Master Theorem: Leaf-Heavy, Balanced & Root-Heavy Trees',
          subtitle: 'Comparing combine work f(n) against critical leaf-growth power n^(log_b a)',
          tag: 'Mechanism · Master Theorem',
          fragments: 3,
          takeaway:
            'In T(n) = aT(n/b) + f(n), compare f(n) to the leaf count n^(log_b a): whichever grows polynomially faster wins, or a tie multiplies by an extra log n factor.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MasterTheoremRegimesSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Leaf-Heavy (Case 1)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="f(n) = O(n^{\log_b a - \epsilon})" /> for some <MathFormula tex="\epsilon &gt; 0" />,
                      branching outpaces combine work (e.g., Strassen <MathFormula tex="7T(n/2)+n^2 \implies \Theta(n^{\log_2 7})" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Balanced Levels (Case 2)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="f(n) = \Theta(n^{\log_b a} \log^k n)" /> (<MathFormula tex="k \ge 0" />),
                      all <MathFormula tex="\log_b n" /> levels contribute evenly: multiply by{' '}
                      <MathFormula tex="\log n" /> to get <MathFormula tex="\Theta(n^{\log_b a}\log^{k+1} n)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Root-Heavy (Case 3)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="f(n) = \Omega(n^{\log_b a + \epsilon})" /> <em>and</em> regularity{' '}
                      <MathFormula tex="af(n/b) \le c f(n)" /> (<MathFormula tex="c &lt; 1" />) holds, root work
                      dominates: <MathFormula tex="\Theta(f(n))" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every Master Theorem case comes straight from a geometric series! At tree depth <MathFormula tex="i" />,
                there are <MathFormula tex="a^i" /> subproblems of size <MathFormula tex="n / b^i" />, and the base
                level <MathFormula tex="i = \log_b n" /> has <MathFormula tex="a^{\log_b n} = n^{\log_b a}" /> leaves.
              </p>
              <Callout kind="pitfall" title="Watch the Polynomial Gap Requirement">
                Master Theorem Case 1 and Case 3 require a <strong>polynomial</strong> factor{' '}
                <MathFormula tex="n^\epsilon" /> gap between <MathFormula tex="f(n)" /> and{' '}
                <MathFormula tex="n^{\log_b a}" />. For <MathFormula tex="T(n) = 2T(n/2) + n / \log n" />,{' '}
                <MathFormula tex="n / \log n" /> is smaller than <MathFormula tex="n" /> but NOT polynomially smaller—so
                Master Theorem does not apply (direct summation gives <MathFormula tex="\Theta(n \log \log n)" />).
              </Callout>
            </>
          ),
          terms: ['Master Theorem'],
          references: [
            {
              label: 'A General Method for Solving Divide-and-Conquer Recurrences',
              authors: 'Bentley, J. L., Haken, D., & Saxe, J. B.',
              venue: 'ACM SIGACT News, 12(3), pp. 36–44',
              year: 1980,
            },
          ],
        },
        {
          id: 'derivation-recursion-tree-and-gap',
          title: 'Derivation: Summing the Recursion Tree & Master Theorem’s Blind Spot',
          subtitle: 'Expanding T(n) = aT(n/b) + f(n) level by level—and seeing where equal-split assumptions fail',
          tag: 'Mechanism · Derivation',
          takeaway:
            'Summing a^i * f(n/b^i) turns recurrences into a geometric series; unequal subproblems break the single-depth formula.',
          visual: (
            <Derivation
              title="From Recursion Tree Sum to Master Theorem & Unequal-Split Failure"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Level-by-Level Work Expansion',
                  tex: 'T(n) = \\Theta(n^{\\log_b a}) + \\sum_{i=0}^{\\log_b n - 1} a^i f\\!\\left(\\frac{n}{b^i}\\right)',
                  note: 'Depth i has a^i nodes, each doing f(n / b^i) combine work. At depth log_b(n), leaves contribute Theta(n^(log_b a)).',
                },
                {
                  label: 'Factor Out Leaf Capacity n^(log_b a)',
                  tex: 'a^i f\\!\\left(\\frac{n}{b^i}\\right) = n^{\\log_b a} \\cdot \\frac{f(n / b^i)}{(n / b^i)^{\\log_b a}}',
                  note: 'Comparing f(m) against m^(log_b a) tells us whether level sums shrink (Case 3), stay flat (Case 2), or grow (Case 1).',
                },
                {
                  label: 'Example: Merge Sort (a = 2, b = 2, f(n) = n)',
                  tex: 'n^{\\log_2 2} = n^1 = n \\implies \\sum_{i=0}^{\\log_2 n - 1} 2^i \\frac{n}{2^i} = n \\log_2 n = \\Theta(n \\log n)',
                  note: 'Each level sums to exact cost n across log_2(n) levels (Case 2 with k = 0).',
                },
                {
                  label: 'Where Master Theorem Fails: Unequal Splits',
                  tex: 'T(n) = T(n/3) + T(2n/3) + n \\quad \\text{or} \\quad T(n) = T(n/5) + T(7n/10) + n',
                  note: 'Branches reach leaves at different depths (log_3 n vs. log_{3/2} n), so a single a*T(n/b) level index no longer exists!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Whenever a divide-and-conquer algorithm splits into unequal subproblems—such as deterministic{' '}
                <strong>Median-of-Medians</strong> selection (<MathFormula tex="T(n/5) + T(7n/10) + \Theta(n)" />) or
                asymmetric tree partitioning—Master Theorem cannot be applied directly. That is precisely what the
                Akra–Bazzi theorem solves.
              </p>
            </>
          ),
        },
        {
          id: 'akra-bazzi-unequal-splits',
          title: 'Akra–Bazzi Theorem: Solving Arbitrary Unequal Splits',
          subtitle: 'Finding the unique critical exponent p that balances heterogeneous recursion branches',
          tag: 'Mechanism · Akra–Bazzi',
          fragments: 2,
          takeaway:
            'Solve sum(a_i * b_i^p) = 1 for critical exponent p, then integrate g(u) / u^(p+1) from 1 to n: if sum(a_i * b_i) < 1 on linear g(n) = n, p < 1 immediately yields Theta(n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AkraBazziBalanceSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Critical Exponent Equation</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="T(x) = g(x) + \sum_{i=1}^k a_i T(b_i x)" /> (<MathFormula tex="0 &lt; b_i &lt; 1" />),
                      find the unique <MathFormula tex="p" /> satisfying <MathFormula tex="\sum_{i=1}^k a_i b_i^p = 1" />.
                      Notice <MathFormula tex="1/3 + 2/3 = 1 \implies p = 1" />, whereas{' '}
                      <MathFormula tex="1/5 + 7/10 = 0.9 &lt; 1 \implies p &lt; 1" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. The Akra–Bazzi Integral Bound
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="T(x) = \Theta\!\left(x^p\left(1 + \int_1^x \frac{g(u)}{u^{p+1}}\,du\right)\right)" />.
                      When <MathFormula tex="g(u) = u" /> and <MathFormula tex="p = 1" />, the integral of{' '}
                      <MathFormula tex="1/u" /> gives <MathFormula tex="\Theta(x \log x)" />; when{' '}
                      <MathFormula tex="p &lt; 1" />, <MathFormula tex="u^{-p}" /> integrates to{' '}
                      <MathFormula tex="x^{1-p}" />, giving <MathFormula tex="\Theta(x)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Akra–Bazzi subsumes the Master Theorem (even handling small perturbations like{' '}
                <MathFormula tex="T(\lfloor n/3 \rfloor)" /> or <MathFormula tex="T(n/2 + \sqrt{n})" /> as long as
                shifts <MathFormula tex="|h_i(x)| = O(x / \log^2 x)" />) AND handles logarithmic gaps like{' '}
                <MathFormula tex="g(u) = u / \log u" />!
              </p>
              <p>
                Quick check for <MathFormula tex="T(n) = 2T(n/2) + n/\log n" />: <MathFormula tex="2(1/2)^p = 1 \implies p = 1" />,
                and <MathFormula tex="\int_2^n \frac{du}{u \ln u} = \ln \ln n" />, giving{' '}
                <MathFormula tex="\Theta(n \log \log n)" /> cleanly in two lines.
              </p>
            </>
          ),
          terms: ['Akra–Bazzi Theorem', 'Critical Exponent'],
          references: [
            {
              label: 'On the Solution of Linear Recurrence Equations',
              authors: 'Akra, M., & Bazzi, L.',
              venue: 'Computational Optimization and Applications, 10(2), pp. 195–210',
              year: 1998,
            },
          ],
        },
        {
          id: 'check-recurrences-master-akra',
          title: 'Diagnostic Check: Master Theorem & Akra–Bazzi Bounds',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.1.2',
          takeaway:
            'When recursive subproblem fractions sum strictly below 1 (with linear combine work), Akra–Bazzi yields p < 1 and a linear Theta(n) total bound.',
          visual: (
            <CheckQuestion
              scenario="Consider two recurrences: (R1) T(n) = 4T(n/2) + n^2, and (R2) T(n) = T(n/4) + T(2n/3) + n."
              prompt="What are the tight asymptotic bounds for R1 and R2—and why does R2 run in linear time?"
              options={[
                {
                  id: 'a',
                  label: 'R1 is Theta(n^2) via Case 3; R2 is Theta(n log n) via depth',
                  detail: 'Tree depth in R2 reaches log_{3/2}(n) levels of cost n.',
                },
                {
                  id: 'b',
                  label: 'R1 is Theta(n^2 log n) via Case 2; R2 is Theta(n) via p < 1',
                  detail: 'Fractions 1/4 + 2/3 = 11/12 < 1 shrink work geometrically.',
                },
                {
                  id: 'c',
                  label: 'R1 is Theta(n^2 log^2 n) via Case 2; R2 is Theta(n^2) total',
                  detail: 'Four branches of size n/2 double combine cost twice.',
                },
                {
                  id: 'd',
                  label: 'R1 is Theta(n^3) via Case 1; R2 is Theta(n log log n) total',
                  detail: 'Leaf count n^(log_2 4) outgrows quadratic combine work.',
                },
              ]}
              correctId="b"
              explanation="For R1, leaf growth is n^(log_2 4) = n^2, which matches f(n) = n^2 exactly—putting R1 in Master Theorem Case 2 (k = 0), yielding Theta(n^2 log n). For R2, 1/4 + 2/3 = 11/12 < 1, so the Akra-Bazzi critical exponent satisfies p < 1 and the work across levels decays geometrically as (11/12)^i * n, summing to Theta(n)."
            />
          ),
          notes: (
            <>
              <p>
                Notice Option A's classic trap: even though the longest path in <MathFormula tex="R2" /> has depth{' '}
                <MathFormula tex="\log_{3/2} n" />, the sum of work at level <MathFormula tex="i" /> is bounded by{' '}
                <MathFormula tex="(11/12)^i n" /> (most levels are incomplete!), so the geometric series converges to{' '}
                <MathFormula tex="12n = \Theta(n)" />.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
