import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { FftAndDivideConquerLab } from './labs/FftAndDivideConquerLab';

function SelectionArrayWalkthroughSvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Concrete 7-element array [19, 4, 27, 8, 12, 3, 15] partitioned around pivot 12 so elements less than 12 move left and greater move right, immediately revealing rank 4 equals 12"
    >
      <defs>
        <marker
          id="algo2-sel-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect
        x="14"
        y="10"
        width="812"
        height="178"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="32" y="34" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Concrete Example: Find Rank k = 4 (Median) in [19, 4, 27, 8, 12, 3, 15] Without Sorting
      </text>

      {/* Unsorted top row */}
      <text x="32" y="66" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Unsorted input:
      </text>
      {[19, 4, 27, 8, 12, 3, 15].map((val, idx) => {
        const x = 152 + idx * 78;
        const isPivot = val === 12;
        return (
          <g key={`in-${val}`}>
            <rect
              x={x}
              y="46"
              width="62"
              height="32"
              rx="6"
              fill={isPivot ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
              stroke={isPivot ? 'var(--warn)' : 'var(--border-strong)'}
              strokeWidth={isPivot ? '1.8' : '1.1'}
            />
            <text
              x={x + 31}
              y="66"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isPivot ? 'var(--warn)' : 'var(--text)'}
            >
              {val}
            </text>
          </g>
        );
      })}

      {/* Partition arrow */}
      <line x1="420" y1="82" x2="420" y2="108" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo2-sel-arr)" />
      <rect x="432" y="84" width="268" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="566" y="98" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Partition around pivot p = 12 (1 pass)
      </text>

      {/* Partitioned bottom row */}
      <rect x="32" y="116" width="246" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="155" y="135" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [4, 8, 3]  (&lt; 12)
      </text>
      <text x="155" y="151" textAnchor="middle" fontSize="9.0" fill="var(--text-muted)">
        3 elements → ranks 1, 2, 3
      </text>

      <rect x="292" y="116" width="214" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="399" y="135" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        p = 12  (exact!)
      </text>
      <text x="399" y="151" textAnchor="middle" fontSize="9.0" fill="var(--ok)">
        3 items left → rank 4 (done!)
      </text>

      <rect x="520" y="116" width="286" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="663" y="135" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [19, 27, 15]  (&gt; 12)
      </text>
      <text x="663" y="151" textAnchor="middle" fontSize="9.0" fill="var(--text-muted)">
        3 elements → ranks 5, 6, 7 (recurse if k &gt; 4)
      </text>

      <text x="420" y="177" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Sorted order would be [3, 4, 8, 12, 15, 19, 27] — we found rank 4 = 12 without sorting either half!
      </text>
    </svg>
  );
}

function QuickselectPruneSvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Quicksort recursing on both halves for O(n log n) versus Quickselect pruning one side to recurse only on the half containing rank k for expected O(n)"
    >
      <defs>
        <marker
          id="algo2-qsel-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="14"
        y="10"
        width="812"
        height="178"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Quickselect vs. Quicksort: Why One-Sided Recursion Drops Θ(n log n) to Expected Θ(n)
      </text>

      {/* Level 0 array */}
      <rect x="34" y="54" width="240" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="154" y="76" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        L &lt; p (discarded!)
      </text>

      <rect x="280" y="54" width="52" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="306" y="76" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        p
      </text>

      <rect x="338" y="54" width="466" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="571" y="76" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        R &gt; p (target rank k sits here — recurse ONLY right!)
      </text>

      {/* Prune arrow */}
      <line x1="571" y1="90" x2="571" y2="120" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo2-qsel-arr)" />
      <rect x="338" y="124" width="466" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="571" y="145" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Subproblem shrinks geometrically: n → ≤ 3n/4 → (3/4)²n → ...
      </text>

      <rect x="34" y="124" width="290" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="179" y="145" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Quicksort: T(n) = 2T(n/2) + n = Θ(n log n)
      </text>
    </svg>
  );
}

function BfprtGridSvg() {
  const cols = [0, 1, 2, 3, 4, 5, 6];
  return (
    <svg
      viewBox="0 0 840 256"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Blum-Floyd-Pratt-Rivest-Tarjan Median-of-Medians grid of columns of 5 elements showing at least 30 percent of elements guaranteed less than or equal to p* and 30 percent greater than or equal to p*"
    >
      <rect
        x="14"
        y="10"
        width="812"
        height="236"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        BFPRT Median-of-Medians: ⌈n/5⌉ Sorted Columns of 5 Guarantee ≥ 30% Elements on Both Sides of p*
      </text>
      <text x="32" y="51" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Sorted top-to-bottom within each group of 5 · Columns ordered left-to-right by their middle median
      </text>

      {/* Upper-left guarantee highlight box */}
      <rect x="30" y="64" width="234" height="104" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="147" y="182" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ≥ (1/2)(n/5)·3 = 3n/10 elements ≤ p*
      </text>

      {/* Lower-right guarantee highlight box */}
      <rect x="268" y="114" width="234" height="102" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="385" y="229" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ≥ (1/2)(n/5)·3 = 3n/10 elements ≥ p*
      </text>

      {/* Grid of 7 columns x 5 elements */}
      {cols.map((c) => {
        const cx = 42 + c * 66;
        return [0, 1, 2, 3, 4].map((r) => {
          const cy = 72 + r * 28;
          const isPivot = c === 3 && r === 2;
          const isMedianRow = r === 2;
          const isLeftGuarantee = c <= 3 && r <= 2;
          const isRightGuarantee = c >= 3 && r >= 2;
          const fill = isPivot
            ? 'var(--warn)'
            : isLeftGuarantee
            ? 'var(--accent-soft)'
            : isRightGuarantee
            ? 'var(--ok-soft)'
            : 'var(--bg-subtle)';
          const stroke = isPivot
            ? 'var(--warn)'
            : isMedianRow
            ? 'var(--border-strong)'
            : 'var(--border)';

          return (
            <g key={`cell-${c}-${r}`}>
              <circle
                cx={cx + 18}
                cy={cy + 9}
                r={isPivot ? 10 : 8}
                fill={fill}
                stroke={stroke}
                strokeWidth={isMedianRow ? 1.7 : 1.1}
              />
              {isPivot && (
                <text
                  x={cx + 18}
                  y={cy + 13}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="#ffffff"
                >
                  p*
                </text>
              )}
            </g>
          );
        });
      })}

      {/* Right Summary Box */}
      <rect x="524" y="64" width="284" height="152" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="666" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Worst-Case Recurrence Budget
      </text>
      <text x="540" y="110" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Sort ⌈n/5⌉ groups of 5:  Θ(n)
      </text>
      <text x="540" y="132" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        2. Recurse for p*:     T(⌈n/5⌉)
      </text>
      <text x="540" y="154" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Prune 3n/10−6:    T(7n/10 + 6)
      </text>
      <rect x="538" y="170" width="256" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="666" y="191" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1/5 + 7/10 = 0.90 &lt; 1 ⇒ O(n)
      </text>
    </svg>
  );
}

export const selectionIntroselectAndSotaTopic: Topic = {
  id: 'linear-time-selection-and-internals',
  number: '3.2',
  title: 'Linear-Time Selection, Introselect & Production Internals',
  summary:
    'Find exact k-th order statistics in linear time—from Randomized Quickselect and Blum–Floyd–Pratt–Rivest–Tarjan (BFPRT) Median-of-Medians to Musser Introselect and vectorized FFT/NTT pipelines.',
  status: 'ready',
  sections: [
    {
      id: 'quickselect-and-median-of-medians',
      number: '3.2.1',
      title: 'Order Statistics: Quickselect vs. Median-of-Medians (BFPRT)',
      depth: 'mechanism',
      summary:
        'Why one-sided recursion yields expected O(n) selection, how adversarial inputs force Θ(n²) without pivot guarantees, and how group-of-5 BFPRT proves worst-case O(n).',
      prerequisites: ['Section 3.1 (Divide & Conquer recurrences)'],
      terms: [
        'Quickselect',
        'Median-of-Medians (BFPRT)',
      ],
      slides: [
        {
          id: 'selection-order-stats-primer',
          title: 'Plain-English Primer: Order Statistics, Rank k & Selection',
          subtitle:
            'Answering “what is the k-th smallest value?” in one linear scan per shrink step—without paying to sort everything',
          tag: 'Primer · Intuitive On-Ramp',
          fragments: 0,
          takeaway:
            'Partitioning an unsorted array around a pivot immediately pins the pivot’s exact sorted rank k and lets us throw away the entire irrelevant side of the array.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SelectionArrayWalkthroughSvg />
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">1. Order Statistics &amp; Rank k</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    The <strong><MathFormula tex="k" />-th order statistic</strong> is the item that sits at position{' '}
                    <MathFormula tex="k" /> if the array were sorted. Using 1-based rank, rank 1 is the minimum, rank{' '}
                    <MathFormula tex="n" /> is the maximum, and rank <MathFormula tex="\lceil n/2 \rceil" /> is the
                    median. (Zero-based code like C++ <code>nth_element</code> uses <code>k − 1</code>.)
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">2. Pivot Pruning (Not Full Sorting)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Suppose you want rank 6 in our example after partitioning around 12: there are 4 values at or below
                    12, so rank 6 <em>must</em> live in <code>[19, 27, 15]</code>. You throw away the entire left side
                    and search only for the 2nd smallest element on the right (<code>19</code>).
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">3. Expected vs. Worst-Case Selection</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <strong>Expected <MathFormula tex="O(n)" /></strong> means a random pivot shrinks the array quickly
                    on average—great in everyday workloads, though unlucky splits remain possible.{' '}
                    <strong>Worst-case <MathFormula tex="O(n)" /></strong> guarantees linear speed on <em>every</em>{' '}
                    possible input, even one crafted by an adversary.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    4. BFPRT Groups of 5 (Preview)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    How can we pick a guaranteed-central pivot cheaply? Chop the array into tiny groups of 5, find each
                    group’s middle number (takes constant work!), then recursively find the middle of those middle
                    numbers. That single pivot guarantees at least 30% of items lie on each side!
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Imagine a monitoring dashboard holding seven unsorted response-time samples:{' '}
                <code>[19, 4, 27, 8, 12, 3, 15]</code>. If all you want is the median (rank 4) or the 99th percentile,
                sorting all seven elements wastes work putting the left and right halves into exact order when you never
                asked for that order.
              </p>
              <p>
                Trace the single partition pass above around pivot <code>12</code>. In one quick scan, smaller values
                move left (<code>[4, 8, 3]</code>) and larger values move right (<code>[19, 27, 15]</code>). Notice we
                did <em>not</em> sort either side—yet we know for a fact that 3 values are smaller than <code>12</code>,
                which locks <code>12</code> directly into rank 4! And if we had wanted rank 6 instead, we would drop{' '}
                <code>[4, 8, 3, 12]</code> forever and search only inside the three items on the right.
              </p>
              <p>
                Everything in Chapter 3.2 revolves around one question: how do we pick the pivot so we consistently
                throw away a big chunk of the array? First we analyze random pivots (Quickselect), and then we build a
                bulletproof pivot picker using groups of 5 (Median-of-Medians).
              </p>
            </>
          ),
        },
        {
          id: 'quickselect-expected-linear',
          title: 'Order Statistics & Randomized Quickselect (Expected O(n))',
          subtitle:
            'Finding the k-th smallest key without paying O(n log n) for a full sort—and where deterministic pivots break',
          tag: 'Mechanism · Selection',
          fragments: 2,
          takeaway:
            'Quickselect recurses into only the single partition containing rank k, yielding expected O(n) time with a random pivot while risking Θ(n²) on unguarded deterministic pivots.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <QuickselectPruneSvg />
              <Derivation
                title="Expected O(n) Work Under Uniform Random Pivot"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Define a "good" central pivot',
                    tex: '\\text{Pivot } p \\in \\left[\\frac{n}{4}, \\frac{3n}{4}\\right] \\text{ occurs with probability } \\frac{1}{2}',
                    note: 'Half of all candidate pivots land in the middle 50%, shrinking the surviving array to at most 3n/4.',
                  },
                  {
                    label: 'Expected steps between good pivots',
                    tex: '\\mathbb{E}[\\text{trials}] = 2 \\implies \\text{expected } \\Theta(n) \\text{ work per } \\tfrac{3}{4}\\text{-shrinkage phase}',
                    note: 'Each phase performs ~2n partition comparisons before achieving a ≤ 3n/4 size drop.',
                  },
                  {
                    label: 'Sum the geometric series',
                    tex: '\\mathbb{E}[T(n)] \\le \\sum_{i=0}^{\\infty} 2c \\left(\\frac{3}{4}\\right)^i n = 8cn = \\Theta(n)',
                    note: 'More tightly, exact harmonic analysis gives ~3.39n comparisons for median selection.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Zero Extra Memory &amp; Cache Streaming</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Hoare’s in-place two-pointer partition scans linearly from both ends of the array, hitting near-100%
                      hardware prefetcher efficiency with <MathFormula tex="O(1)" /> auxiliary heap allocation.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Adversarial Θ(n²) Pivot Tail
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Picking a fixed pivot (first, last, or naive median-of-3 without randomization) lets a crafted
                      input peel off 1 element per pass: <MathFormula tex="n + (n-1) + \dots + 1 = \Theta(n^2)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Tony Hoare introduced Quickselect (originally named <em>Algorithm 65: Find</em>) in 1961 alongside
                Quicksort. Look at the diagram above to see the single difference between the two algorithms: Quicksort
                must recurse into <em>both</em> halves to order the entire array, paying{' '}
                <MathFormula tex="\Theta(n \log n)" />, whereas Quickselect discards the irrelevant side and recurses
                only once.
              </p>
              <p>
                Walk through the derivation below to see why randomizing the pivot makes that single branch run in
                expected linear time. Half of all values in any array sit between the 25th and 75th percentiles—a
                “good” central pivot that wipes out at least 25% of the remaining array in one pass. On average you hit
                a good pivot every two tries, so the surviving array shrinks geometrically like{' '}
                <MathFormula tex="n, \tfrac{3}{4}n, (\tfrac{3}{4})^2 n, \dots" />, whose total work sums to a constant
                multiple of <MathFormula tex="n" />.
              </p>
              <p>
                The danger appears in the second card below: if a deterministic pivot rule lets an adversary hand you
                the minimum or maximum element every pass, you peel off just one item per scan and collapse to{' '}
                <MathFormula tex="\Theta(n^2)" />. Next, we defeat even an all-knowing adversary permanently with
                BFPRT Median-of-Medians.
              </p>
              <Callout kind="pitfall" title="Equal-Key Degeneracy">
                On arrays with many duplicate keys (e.g., all zeros), classic 2-way Lomuto partitioning places all
                equal keys on one side and degrades to <MathFormula tex="\Theta(n^2)" /> even with random pivots!
                Production implementations use Hoare symmetric partitioning or 3-way Dutch National Flag splitting.
              </Callout>
            </>
          ),
          terms: ['Quickselect'],
          references: [
            {
              label: 'Algorithm 65: Find',
              authors: 'Hoare, C. A. R.',
              venue: 'Communications of the ACM, 4(7), pp. 321–322',
              year: 1961,
            },
          ],
        },
        {
          id: 'median-of-medians-bfprt',
          title: 'Deterministic O(n) Selection: Blum–Floyd–Pratt–Rivest–Tarjan (BFPRT)',
          subtitle:
            'Choosing a guaranteed-central pivot via Median-of-Medians eliminates worst-case Θ(n²) permanently',
          tag: 'Mechanism · Worst-Case O(n)',
          fragments: 2,
          takeaway:
            'Partitioning into groups of 5 forces ≥ 3n/10 − 6 elements on each side of the Median-of-Medians p*, yielding T(n) ≤ T(⌈n/5⌉) + T(7n/10 + 6) + Θ(n) = O(n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BfprtGridSvg />
              <Derivation
                title="Why Group Size 5 Yields Worst-Case O(n) Time"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Count groups strictly guaranteed ≤ p* (and ≥ p*)',
                    tex: '\\text{At least } \\left\\lceil \\frac{1}{2} \\left\\lceil \\frac{n}{5} \\right\\rceil \\right\\rceil \\text{ group medians are } \\le p^*',
                    note: 'Exclude the group containing p* and at most one partial (< 5) group, leaving ≥ ⌈n/5⌉/2 − 2 full groups.',
                  },
                  {
                    label: 'Multiply by 3 elements per qualifying group',
                    tex: '\\ge 3 \\left( \\frac{n}{10} - 2 \\right) = \\frac{3n}{10} - 6 \\text{ elements guaranteed } \\le p^* \\text{ (and } \\ge p^*\\text{)}',
                    note: 'Therefore the single partition call sees at most n − (3n/10 − 6) = 7n/10 + 6 elements.',
                  },
                  {
                    label: 'Sum total recursion work via induction / Akra–Bazzi',
                    tex: 'T(n) \\le T(\\lceil n/5 \\rceil) + T(7n/10 + 6) + cn \\implies \\frac{1}{5} + \\frac{7}{10} = \\frac{9}{10} < 1 \\implies T(n) = O(n)',
                    note: 'Because subproblem sizes sum to 0.90n < n, total work decays geometrically across levels.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Why Group Size 5 (or 7, 9, ...) Works
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Any odd group size <MathFormula tex="g \ge 5" /> satisfies{' '}
                      <MathFormula tex="\frac{1}{g} + \left(1 - \frac{g+1}{4g}\right) < 1" />. Specifically for{' '}
                      <MathFormula tex="g=5" />, <MathFormula tex="0.2 + 0.7 = 0.9 < 1" />, capping total work around{' '}
                      <MathFormula tex="20cn" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Group Size 3 Fails Linear Time
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With groups of 3, each half-median group guarantees only 2 elements, giving{' '}
                      <MathFormula tex="3n/6 = n/3" /> pruned and <MathFormula tex="T(n/3) + T(2n/3) + \Theta(n)" />.
                      Since <MathFormula tex="\frac{1}{3} + \frac{2}{3} = 1" />, work stays <MathFormula tex="\Theta(n)" />{' '}
                      at every depth → <MathFormula tex="\Theta(n \log n)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                To read the grid of dots above, picture lining up all <MathFormula tex="n" /> elements into vertical
                columns of 5, sorting each tiny column from smallest (top) to largest (bottom), and then sorting the
                columns left-to-right by their middle dots. Notice we never actually pay to sort the columns globally—we
                just imagine them sorted so we can count guarantees around the Median-of-Medians{' '}
                <MathFormula tex="p^*" />!
              </p>
              <p>
                Look at the blue dashed rectangle in the top-left corner. Every column to the left of{' '}
                <MathFormula tex="p^*" /> has a middle dot smaller than <MathFormula tex="p^*" />, and the two dots
                above that middle dot are even smaller. Together, those columns guarantee roughly{' '}
                <MathFormula tex="3n/10" /> elements are <MathFormula tex="\le p^*" />. By symmetry, the green
                bottom-right rectangle guarantees roughly <MathFormula tex="3n/10" /> elements are{' '}
                <MathFormula tex="\ge p^*" />.
              </p>
              <p>
                Even when an adversary picks the target rank on the larger side, at most{' '}
                <MathFormula tex="7n/10 + 6" /> elements survive into the partition call. Add the{' '}
                <MathFormula tex="\lceil n/5 \rceil" /> elements from the recursive call that found{' '}
                <MathFormula tex="p^*" />: <MathFormula tex="0.2n + 0.7n = 0.9n < n" />! Because total subproblem size
                shrinks strictly below 100% at every level, the whole algorithm finishes in guaranteed worst-case{' '}
                <MathFormula tex="O(n)" />.
              </p>
              <Callout kind="invariant" title="Repeated-Group Trick (Floyd–Rivest / Median-of-Medians-of-3)">
                Can you get <MathFormula tex="O(n)" /> with smaller groups using two rounds? Yes: Chen &amp; Dumitrescu
                and Alexandrescu’s <em>median-of-ninthers</em> take the median of 3 medians of 3 (an asymmetric 9-element
                step) to shrink constant factors while preserving worst-case <MathFormula tex="O(n)" />!
              </Callout>
            </>
          ),
          terms: ['Median-of-Medians (BFPRT)'],
          references: [
            {
              label: 'Time Bounds for Selection',
              authors: 'Blum, M., Floyd, R. W., Pratt, V., Rivest, R. L., & Tarjan, R. E.',
              venue: 'Journal of Computer and System Sciences, 7(4), pp. 448–461',
              year: 1973,
            },
          ],
        },
        {
          id: 'check-bfprt-group-size',
          title: 'Diagnostic Check: BFPRT Group Size & Subproblem Fraction Sum',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.1',
          fragments: 0,
          takeaway:
            'Deterministic O(n) selection requires the sum of recursive subproblem fractions to be strictly less than 1, which fails for group size 3 (1/3 + 2/3 = 1) and succeeds for group size 5 (1/5 + 7/10 = 9/10).',
          visual: (
            <CheckQuestion
              scenario="A teammate modifies the Blum–Floyd–Pratt–Rivest–Tarjan (BFPRT) algorithm to use groups of 3 instead of groups of 5, arguing that sorting 3 elements takes fewer comparisons per group."
              prompt="What happens to the worst-case asymptotic runtime when BFPRT uses groups of 3, and why does that happen?"
              options={[
                {
                  id: 'a',
                  label: 'Runtime drops to O(n) with smaller constants; 3-element medians preserve 7n/10',
                  detail: 'Sorting 3 items cuts comparisons while still discarding 30% of array keys.',
                },
                {
                  id: 'b',
                  label: 'Runtime degrades to Θ(n²); 3-element medians fail to prune duplicate values',
                  detail: 'Tiny groups collapse into degenerate 1-element partitions on every pass.',
                },
                {
                  id: 'c',
                  label: 'Runtime degrades to Θ(n log n); 1/3 + 2/3 = 1 keeps work Θ(n) per level',
                  detail: 'Subproblem sizes sum to n instead of shrinking geometrically across levels.',
                },
                {
                  id: 'd',
                  label: 'Runtime stays O(n) only for powers of three; odd sizes cause stack overflow',
                  detail: 'Recursion depth exceeds 3n unless array length divides evenly by 3.',
                },
              ]}
              correctId="c"
              explanation="With groups of 3, at least (1/2)(n/3)·2 = n/3 elements are guaranteed on each side of p*, leaving up to 2n/3 elements in the partition recursion. The recurrence T(n) ≤ T(n/3) + T(2n/3) + Θ(n) has subproblem fractions summing to 1/3 + 2/3 = 1, so every level of the Θ(log n)-deep recursion tree pays Θ(n) work—degrading worst-case time to Θ(n log n)."
            />
          ),
          notes: (
            <p>
              Sketch the exact same column-and-rectangle argument for groups of 3 instead of groups of 5. Count how
              many elements sit in the top-left rectangle guaranteed <MathFormula tex="\le p^*" />, compute the size of
              the surviving partition call, and add the two recursive fractions together to see whether total work
              shrinks below <MathFormula tex="n" />.
            </p>
          ),
        },
      ],
    },
    {
      id: 'production-introselect-simd-and-lab',
      number: '3.2.2',
      title: 'Production Introselect, Vectorized FFT & Interactive Lab',
      depth: 'sota',
      summary:
        'Bridge asymptotic theory to real C++/Rust standard libraries (Introselect, Pattern-Defeating Quicksort), cache-oblivious SIMD FFTW codelets, NTT cryptographic pipelines, and the interactive POE lab.',
      prerequisites: [
        'Section 3.1 (Karatsuba, Strassen, FFT, Bit-Reversal, NTT)',
        'Section 3.2.1 (Quickselect & BFPRT)',
      ],
      terms: ['Introselect', 'Pattern-Defeating Quicksort (PDQ)'],
      slides: [
        {
          id: 'introselect-and-simd-selection',
          title: 'Introselect (std::nth_element) & Vectorized FFT / NTT State of the Art',
          subtitle:
            'Why pure BFPRT loses in hot loops, how Musser’s Introselect merges Quickselect speed with worst-case guards, and how FFTW/NTT run on modern CPUs',
          tag: 'SOTA · Production Libraries',
          fragments: 2,
          takeaway:
            'Production libraries pair fast average-case Quickselect with a depth-budgeted deterministic fallback (Introselect) and run FFT/NTT via cache-aware SIMD butterfly codelets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Typical Selection Work on n = 10⁶ 64-Bit Integers (Median Query, Relative Comparison Cost)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Quickselect (Median-of-3)',
                    sublabel: 'Fastest common case (~2.8M comps), but Θ(n²) worst-case risk',
                    value: 2.8,
                    displayValue: '~2.8M ops',
                    tone: 'accent',
                  },
                  {
                    label: 'Introselect (std::nth_element)',
                    sublabel: 'Quickselect fast path + fallback after 2⌊log₂ n⌋ skewed splits',
                    value: 2.9,
                    displayValue: '~2.9M ops (O(n) guard)',
                    tone: 'ok',
                  },
                  {
                    label: 'BFPRT Median-of-Medians (g = 5)',
                    sublabel: 'Guaranteed O(n) worst case, but ~6–10× more comparisons & writes',
                    value: 18.5,
                    displayValue: '~18.5M ops',
                    tone: 'warn',
                  },
                  {
                    label: 'Full Sort (std::sort)',
                    sublabel: 'O(n log n) ≈ 20M comparisons + full array permutation',
                    value: 20.0,
                    displayValue: '~20.0M ops',
                    tone: 'danger',
                  },
                ]}
                footnote="On normal inputs, Introselect matches Quickselect within ~3%; on adversarial killer sequences, its depth guard prevents O(n²) tail blowup."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. C++ Introselect &amp; Rust PDQ Selection</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Musser’s <strong>Introselect</strong> (1997, powering C++ <code>std::nth_element</code>) runs
                      median-of-3 Quickselect until recursion depth hits <MathFormula tex="2 \lfloor \log_2 n \rfloor" />,
                      then falls back to worst-case linear <strong>BFPRT</strong> (or heapsort). Rust’s{' '}
                      <code>select_nth_unstable</code> adapts <strong>Pattern-Defeating Quicksort (PDQ)</strong>{' '}
                      pseudo-median-of-9 shuffling on bad partitions.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Vectorized FFTW &amp; Cryptographic NTT
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The <strong>Fastest Fourier Transform in the West (FFTW)</strong> plans cache-oblivious split-radix
                      decompositions into <strong>Single Instruction, Multiple Data (SIMD)</strong> codelets for{' '}
                      <strong>Advanced Vector Extensions 2 (AVX2)</strong> and <strong>AVX-512</strong>. Meanwhile,{' '}
                      <strong>Zero-Knowledge Proof (ZKP)</strong> provers and <strong>Post-Quantum Cryptography (PQC)</strong>{' '}
                      <strong>Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM)</strong> engines accelerate{' '}
                      <strong>Number Theoretic Transform (NTT)</strong> butterflies via Montgomery reduction and vector lanes.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the four bars in the chart above and notice the dramatic gap between theory and everyday
                hardware performance. Pure BFPRT proves worst-case <MathFormula tex="O(n)" />, yet sorting{' '}
                <MathFormula tex="\lceil n/5 \rceil" /> tiny arrays and running two recursive passes on <em>every</em>{' '}
                level creates ~6–10× more memory writes and branches than Quickselect—almost as slow as doing a full{' '}
                <code>std::sort</code>!
              </p>
              <p>
                That is why real standard libraries never run pure BFPRT on the hot path. Musser’s{' '}
                <strong>Introselect</strong> (inside C++ <code>std::nth_element</code>) runs fast median-of-3
                Quickselect while counting bad recursion steps with a single integer counter. Only if an adversarial
                input blows past <MathFormula tex="2\lfloor \log_2 n \rfloor" /> skewed splits does it trigger the safe
                worst-case fallback.
              </p>
              <p>
                The exact same philosophy powers production FFT and NTT engines on the right card: keep memory access
                contiguous, eliminate pointer chasing and separate permutation passes, and pack butterflies into wide
                SIMD vector registers. On the next slide, you will test every mechanism in this chapter hands-on inside
                the interactive lab.
              </p>
              <Callout kind="research" title="Cache-Oblivious & Vectorized FFT">
                Standard bit-reversed iterative FFT suffers cache-line conflicts at large power-of-two strides (hitting
                the same L1 cache set). High-throughput libraries such as <strong>FFTW</strong> and{' '}
                <strong>Stockham auto-sort FFT</strong> eliminate the separate bit-reversal pass and process blocks of size{' '}
                <MathFormula tex="\sqrt{N}" /> (Bailey’s four-step FFT) so every butterfly stage streams sequentially inside
                L1/L2 cache!
              </Callout>
            </>
          ),
          terms: ['Introselect', 'Pattern-Defeating Quicksort (PDQ)'],
          references: [
            {
              label: 'Introspective Sorting and Selection Algorithms',
              authors: 'Musser, D. R.',
              venue: 'Software: Practice and Experience, 27(8), pp. 983–993',
              year: 1997,
            },
            {
              label: 'The Design and Implementation of FFTW3',
              authors: 'Frigo, M. & Johnson, S. G.',
              venue: 'Proceedings of the IEEE, 93(2), pp. 216–231',
              year: 2005,
            },
          ],
        },
        {
          id: 'fft-and-divide-conquer-lab',
          title: 'Interactive Lab: FFT Butterfly, NTT & Divide-and-Conquer Bounds',
          subtitle:
            'Predict → Observe → Explain (POE) across N = 8 bit-reversal, exact mod-17 NTT convolution, Karatsuba leaves, BFPRT group sizing, and Introselect fallbacks',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Testing concrete N = 8 bit-reversals, mod-17 NTT arithmetic, and BFPRT partition fractions solidifies how algebraic reuse and geometric decay power sub-quadratic and linear-time algorithms.',
          visual: <FftAndDivideConquerLab />,
          notes: (
            <p>
              Try every preset using the three-step loop: start at <strong>0. Predict</strong>, commit to an option
              before peeking, then click <strong>1. Observe Trace</strong> to watch the concrete data move and{' '}
              <strong>2. Explain</strong> to check the underlying bound. In <strong>Mode A</strong>, trace bit-reversed
              slot 6 and the exact mod-17 NTT convolution; in <strong>Mode B</strong>, compare Karatsuba leaf counts,
              BFPRT group-of-5 vs. group-of-3 bounds, and the Introselect depth trigger.
            </p>
          ),
        },
        {
          id: 'check-introselect-and-ntt-sota',
          title: 'Diagnostic Check: Production Introselect vs. Pure BFPRT & Exact NTT',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.2',
          fragments: 0,
          takeaway:
            'Introselect keeps Quickselect speed for 99.9%+ inputs while guaranteeing O(n) worst-case safety via a logarithmic depth guard, avoiding BFPRT’s ~10× constant-factor penalty on normal workloads.',
          visual: (
            <CheckQuestion
              scenario="A latency-critical telemetry aggregator computes the 99th percentile across 5 million unsorted latency samples every second. Replacing std::nth_element (Introselect) with pure BFPRT Median-of-Medians triples p50 computation time."
              prompt="Why did pure BFPRT slow down the normal workload, and how does Introselect preserve both fast common-case latency and adversarial safety?"
              options={[
                {
                  id: 'a',
                  label: 'BFPRT requires O(n log n) swaps; Introselect switches to AVX2 FFT convolution',
                  detail: 'Spectral sorting avoids partition comparisons by using complex roots of unity.',
                },
                {
                  id: 'b',
                  label: 'BFPRT degrades to Θ(n²) on duplicates; Introselect sorts the array with mergesort',
                  detail: 'Mergesort auxiliary buffers prevent duplicate-key recursion blowup.',
                },
                {
                  id: 'c',
                  label: 'BFPRT uses random pivots with high variance; Introselect locks to first element',
                  detail: 'Deterministic first-element pivots eliminate random number generator overhead.',
                },
                {
                  id: 'd',
                  label: 'BFPRT pays high constant overhead every step; Introselect falls back only on skew',
                  detail: 'Median-of-3 Quickselect handles normal inputs and triggers BFPRT past depth budget.',
                },
              ]}
              correctId="d"
              explanation="Pure BFPRT Median-of-Medians sorts ⌈n/5⌉ groups of 5 and recurses twice at every level, paying a ~6–10× constant-factor penalty in comparisons, branches, and memory writes. Musser's Introselect runs low-overhead median-of-3 Quickselect on the fast path and triggers its deterministic fallback (BFPRT) only when recursion depth exceeds ~2⌊log₂ n⌋ on adversarial inputs."
            />
          ),
          notes: (
            <p>
              Think back to the comparison chart on the first slide of this section. Weigh how often an adversarial
              input happens in real telemetry workloads against what extra per-level work a deterministic pivot rule
              forces you to pay on every normal input.
            </p>
          ),
        },
      ],
    },
  ],
};
