import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function AsymptoticAndRamSvg() {
  const classes = [
    { sym: 'o(g)', rel: 'Strictly <', note: 'lim f/g = 0', tone: 'teal' },
    { sym: 'O(g)', rel: 'Upper <=', note: 'f(n) <= c*g(n)', tone: 'accent' },
    { sym: 'Theta(g)', rel: 'Tight =', note: 'c1*g <= f <= c2*g', tone: 'ok' },
    { sym: 'Omega(g)', rel: 'Lower >=', note: 'f(n) >= c*g(n)', tone: 'warn' },
    { sym: 'omega(g)', rel: 'Strictly >', note: 'lim f/g = inf', tone: 'danger' },
  ] as const;

  return (
    <svg
      viewBox="0 0 840 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Landau asymptotic notation hierarchy (little-o, Big-O, Theta, Big-Omega, little-omega) paired with the Word-RAM unit-cost model"
    >
      <rect x="10" y="8" width="820" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Landau Asymptotic Relations (n -&gt; infinity) &amp; Word-RAM Cost Model
      </text>

      {classes.map((c, idx) => {
        const x = 24 + idx * 160;
        const color = `var(--${c.tone})`;
        const soft = `var(--${c.tone}-soft)`;
        const border = `var(--${c.tone}-border)`;
        return (
          <g key={c.sym} transform={`translate(${x}, 46)`}>
            <rect x="0" y="0" width="148" height="84" rx="8" fill={soft} stroke={border} strokeWidth="1.5" />
            <text x="74" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
              {c.sym}
            </text>
            <text x="74" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
              {c.rel}
            </text>
            <text x="74" y="68" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {c.note}
            </text>
          </g>
        );
      })}

      <rect x="24" y="142" width="792" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="420" y="160" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Word Random Access Machine (Word-RAM, w &gt;= log2 n): w-bit ops &amp; array[i] cost O(1)
      </text>
      <text x="420" y="175" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Caveat: hides Central Processing Unit (CPU) Level-1/2/3 cache misses vs. Dynamic Random-Access Memory (DRAM)
      </text>
    </svg>
  );
}

function MergeSortTreeSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="MergeSort divide-and-conquer recursion tree showing O(n) work across each of log2(n) levels"
    >
      <rect x="10" y="8" width="820" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        MergeSort Divide-and-Conquer: log2(n) Levels x Theta(n) Merge Work = Theta(n log n)
      </text>

      {/* Level 0 */}
      <rect x="260" y="44" width="320" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="420" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [38, 27, 43, 3, 9, 82, 10, 1]  (n)
      </text>

      {/* Level 1 */}
      <rect x="120" y="90" width="230" height="26" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="235" y="107" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [38, 27, 43, 3] (n/2)
      </text>
      <rect x="490" y="90" width="230" height="26" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="605" y="107" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [9, 82, 10, 1] (n/2)
      </text>

      {/* Level 2 */}
      {[
        { x: 64, label: '[38, 27]' },
        { x: 256, label: '[43, 3]' },
        { x: 454, label: '[9, 82]' },
        { x: 646, label: '[10, 1]' },
      ].map((b) => (
        <g key={b.label}>
          <rect x={b.x} y="134" width="130" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
          <text x={b.x + 65} y="150" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.label}
          </text>
        </g>
      ))}

      {/* Level cost annotations */}
      <text x="772" y="62" textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        c * n
      </text>
      <text x="772" y="107" textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        2(cn/2) = cn
      </text>

      <rect x="26" y="168" width="788" height="22" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="420" y="183" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Stable invariant: on A[i] == B[j], take left A[i] first | Trade-off: O(n) auxiliary merge buffer
      </text>
    </svg>
  );
}

function QuicksortVariantsSvg() {
  const cards = [
    {
      title: '1. Lomuto (1-Way Scan)',
      tone: 'warn' as const,
      layout: '[ <= p | > p | unexamined | p ]',
      pros: 'Simple loop invariant; fewer edge cases',
      cons: '~3x more swaps than Hoare; O(n^2) on all-equal keys',
    },
    {
      title: '2. Hoare (2-Pointer Inward)',
      tone: 'accent' as const,
      layout: '[ <= p | ... unexamined ... | >= p ]',
      pros: 'Minimal swaps; skips equal elements symmetrically',
      cons: 'Pivot not fixed at final index; careful bounds',
    },
    {
      title: '3. 3-Way Dutch National Flag',
      tone: 'ok' as const,
      layout: '[ < p | == p (done) | unexam | > p ]',
      pros: 'Theta(n) when only O(1) distinct keys exist!',
      cons: 'Extra swap overhead if all keys are distinct',
    },
  ];

  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Lomuto, Hoare, and 3-way Dutch National Flag Quicksort partition invariants"
    >
      <rect x="10" y="8" width="820" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Quicksort Partition Schemes: Swap Cost &amp; Duplicate-Key Degeneration
      </text>

      {cards.map((c, idx) => {
        const x = 24 + idx * 268;
        const color = `var(--${c.tone})`;
        const soft = `var(--${c.tone}-soft)`;
        const border = `var(--${c.tone}-border)`;
        return (
          <g key={c.title} transform={`translate(${x}, 46)`}>
            <rect x="0" y="0" width="256" height="128" rx="8" fill={soft} stroke={border} strokeWidth="1.5" />
            <text x="12" y="22" fontSize="11" fontWeight="700" fill={color}>
              {c.title}
            </text>
            <rect x="10" y="32" width="236" height="24" rx="4" fill="var(--bg-elevated)" stroke={border} />
            <text x="128" y="48" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {c.layout}
            </text>
            <text x="12" y="76" fontSize="9.6" fontWeight="600" fill="var(--ok)">
              + {c.pros.slice(0, 38)}
            </text>
            <text x="12" y="90" fontSize="9.6" fontWeight="600" fill="var(--ok)">
              {c.pros.length > 38 ? `  ${c.pros.slice(38)}` : ''}
            </text>
            <text x="12" y="108" fontSize="9.4" fill="var(--text-secondary)">
              - {c.cons.slice(0, 38)}
            </text>
            <text x="12" y="121" fontSize="9.4" fill="var(--text-secondary)">
              {c.cons.length > 38 ? `  ${c.cons.slice(38)}` : ''}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function HeapsortCacheSvg() {
  return (
    <svg
      viewBox="0 0 840 192"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of sequential cache-friendly Quicksort array scans versus strided power-of-two Heapsort memory jumps"
    >
      <rect x="10" y="8" width="820" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Why Heapsort Loses to Quicksort in Real RAM Despite Identical Theta(n log n) Bounds
      </text>

      {/* Left: Quicksort */}
      <rect x="24" y="44" width="386" height="126" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="40" y="66" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        A. Quicksort: Sequential Prefetch + ~1.39n log2 n comps
      </text>
      <rect x="40" y="80" width="354" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="217" y="100" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [i -&gt; i+1 -&gt; i+2] ... linear 64B cache-line stream
      </text>
      <text x="40" y="132" fontSize="9.8" fill="var(--text-secondary)">
        Hardware prefetcher streams sequential cache lines at L1/L2 speed
      </text>
      <text x="40" y="150" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Branch-predicted tight loop; O(log n) stack space
      </text>

      {/* Right: Heapsort */}
      <rect x="430" y="44" width="386" height="126" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="446" y="66" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        B. Heapsort: Strided Heap Jumps + ~2n log2 n comps
      </text>
      <rect x="446" y="80" width="354" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="623" y="100" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        idx 0 -&gt; 2 -&gt; 5 -&gt; 11 ... -&gt; 524k (Translation Lookaside Buffer TLB miss!)
      </text>
      <text x="446" y="132" fontSize="9.8" fill="var(--text-secondary)">
        Sift-down doubles index each step, jumping across cold Random-Access Memory (RAM) pages
      </text>
      <text x="446" y="150" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        True O(1) space &amp; strict worst-case O(n log n) safety net!
      </text>
    </svg>
  );
}

function DecisionTreeSvg() {
  return (
    <svg
      viewBox="0 0 840 166"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Binary comparison decision tree for n = 3 elements with 3! = 6 permutations at leaves and height 3"
    >
      <rect x="10" y="6" width="820" height="154" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="28" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Binary Decision Tree for n = 3 (Must Distinguish All 3! = 6 Permutations)
      </text>

      {/* Root */}
      <rect x="355" y="40" width="130" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="420" y="56" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        a1 &lt;= a2 ?
      </text>

      {/* Level 1 */}
      <line x1="390" y1="64" x2="220" y2="86" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="450" y1="64" x2="620" y2="86" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="155" y="86" width="130" height="24" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="220" y="102" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        a2 &lt;= a3 ?
      </text>
      <rect x="555" y="86" width="130" height="24" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="620" y="102" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        a1 &lt;= a3 ?
      </text>

      {/* Leaves summary */}
      <rect x="46" y="124" width="748" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="420" y="141" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        6 Leaves: [1,2,3], [1,3,2], [3,1,2], [2,1,3], [2,3,1], [3,2,1] =&gt; 2^h &gt;= 3! = 6 =&gt; h &gt;= ceil(log2 6) = 3
      </text>
    </svg>
  );
}

function LinearTimeSortsSvg() {
  const sorts = [
    {
      title: '1. Counting Sort',
      bound: 'Theta(n + k) · Stable',
      tone: 'accent' as const,
      line1: 'Count freq[0..k], prefix-sum',
      line2: 'positions, scan backward to',
      line3: 'preserve original tie order.',
    },
    {
      title: '2. Least/Most Significant Digit (LSD/MSD) Radix',
      bound: 'Theta(d(n + b)) · b = 2^8',
      tone: 'ok' as const,
      line1: 'LSD: 8-bit byte passes from',
      line2: 'right to left (4 passes for',
      line3: 'u32). MSD: top-down trie split.',
    },
    {
      title: '3. Bucket Sort',
      bound: 'O(n) expected (uniform)',
      tone: 'purple' as const,
      line1: 'Scatter keys across n equal',
      line2: 'sub-intervals in [0, 1); sort',
      line3: 'tiny buckets via Insertion.',
    },
  ];

  return (
    <svg
      viewBox="0 0 840 192"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Counting Sort, Least Significant Digit (LSD) and Most Significant Digit (MSD) Radix Sort, and Bucket Sort"
    >
      <rect x="10" y="8" width="820" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Breaking Omega(n log n): Integer Structure &amp; Distribution Assumptions
      </text>

      {sorts.map((s, idx) => {
        const x = 24 + idx * 268;
        const color = `var(--${s.tone})`;
        const soft = `var(--${s.tone}-soft)`;
        const border = `var(--${s.tone}-border)`;
        return (
          <g key={s.title} transform={`translate(${x}, 46)`}>
            <rect x="0" y="0" width="256" height="122" rx="8" fill={soft} stroke={border} strokeWidth="1.5" />
            <text x="14" y="22" fontSize="11.2" fontWeight="700" fill={color}>
              {s.title}
            </text>
            <rect x="12" y="32" width="232" height="22" rx="4" fill="var(--bg-elevated)" stroke={border} />
            <text x="128" y="47" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
              {s.bound}
            </text>
            <text x="14" y="74" fontSize="9.8" fill="var(--text-secondary)">
              {s.line1}
            </text>
            <text x="14" y="90" fontSize="9.8" fill="var(--text-secondary)">
              {s.line2}
            </text>
            <text x="14" y="106" fontSize="9.8" fill="var(--text-secondary)">
              {s.line3}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function ParametricSearchSvg() {
  return (
    <svg
      viewBox="0 0 840 186"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Monotonic boolean predicate F F F T T T over candidate capacities C with half-open binary search finding the minimum feasible C*"
    >
      <rect x="10" y="8" width="820" height="170" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Parametric Search: Binary Search on Monotonic Predicate feasible(C)
      </text>

      {[
        { cap: 'C=10', ok: false },
        { cap: 'C=20', ok: false },
        { cap: 'C=30', ok: false },
        { cap: 'C=40', ok: true, star: true },
        { cap: 'C=50', ok: true },
        { cap: 'C=60', ok: true },
        { cap: 'C=70', ok: true },
      ].map((item, idx) => {
        const x = 32 + idx * 112;
        return (
          <g key={item.cap}>
            <rect
              x={x}
              y="52"
              width="98"
              height="60"
              rx="7"
              fill={item.ok ? 'var(--ok-soft)' : 'var(--danger-soft)'}
              stroke={item.star ? 'var(--ok)' : item.ok ? 'var(--ok-border)' : 'var(--danger-border)'}
              strokeWidth={item.star ? 2.4 : 1.4}
            />
            <text x={x + 49} y="75" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {item.cap}
            </text>
            <text
              x={x + 49}
              y="97"
              textAnchor="middle"
              fontSize="10.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={item.ok ? 'var(--ok)' : 'var(--danger)'}
            >
              {item.ok ? 'TRUE (meets SLO)' : 'FALSE (misses)'}
            </text>
          </g>
        );
      })}

      <rect x="32" y="128" width="770" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="417" y="150" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Invariant: feasible(hi) = true, feasible(lo - 1) = false =&gt; lo = hi converges to first TRUE (C* = 40) in O(N log U)
      </text>
    </svg>
  );
}

const PDQSORT_RUST_CODE = `pub fn pdqsort<T: Ord>(arr: &mut [T], bad_allowed: u32) {
    const INSERTION_CUTOFF: usize = 24;
    let mut slice = arr;
    let mut bad = bad_allowed;
    let mut was_balanced = true;

    loop {
        if slice.len() <= INSERTION_CUTOFF {
            insertion_sort(slice);
            return;
        }
        if bad == 0 {
            heapsort(slice); // O(n log n) worst-case fallback
            return;
        }
        if !was_balanced {
            break_patterns(slice); // shuffle deterministic killer inputs
        }
        let pivot_idx = choose_ninther_or_median3(slice);
        let (mid, all_equal_to_prev) = partition_hoare_or_equal(slice, pivot_idx);
        was_balanced = mid >= slice.len() / 8 && slice.len() - mid >= slice.len() / 8;
        if !was_balanced {
            bad -= 1;
        }
        let (left, right) = slice.split_at_mut(mid);
        pdqsort(left, bad);
        slice = if all_equal_to_prev { &mut right[1..] } else { right };
    }
}`;

const BINARY_SEARCH_C_CODE = `// Half-open [lo, hi) invariant:
// All indices < lo are FALSE; all indices >= hi are TRUE.
size_t lower_bound(const int *a, size_t n, int target) {
    size_t lo = 0;
    size_t hi = n; // Note: hi = n (not n - 1), valid for n = 0!
    while (lo < hi) {
        size_t mid = lo + (hi - lo) / 2; // Prevents (lo + hi) overflow
        if (a[mid] < target) {
            lo = mid + 1; // mid is strictly < target => push lo past mid
        } else {
            hi = mid;     // a[mid] >= target => mid remains a candidate
        }
    }
    return lo; // lo == hi: first index with a[i] >= target (or n)
}`;

export const asymptoticsSortingBinarySearchTopic: Topic = {
  id: 'asymptotics-sorting-binary-search',
  number: '1.1',
  title: 'Asymptotics, Comparison & Linear Sorting, and Binary/Parametric Search',
  summary:
    'Formal asymptotic classes and the Word-RAM model, comparison sorting algorithms (Insertion, MergeSort, Quicksort variants, Heapsort) and their Omega(n log n) decision-tree lower bound, linear-time Counting/Radix/Bucket sorting, Introsort/pdqsort/Timsort hybrids, and overflow-safe Binary & Parametric Search.',
  status: 'ready',
  sections: [
    {
      id: 'asymptotics-word-ram-insertion',
      number: '1.1.1',
      title: 'Asymptotic Hierarchy, Word-RAM Model & Adaptive Insertion Sort',
      depth: 'concept',
      summary:
        'Define O, Omega, Theta, o, and omega formally under the Word-RAM unit-cost model, calibrate growth rates with real nanosecond timings, and trace adaptive O(n + inv) Insertion Sort.',
      terms: ['Big-O / Omega / Theta', 'Word-RAM Model', 'Insertion Sort', 'Inversion Count'],
      slides: [
        {
          id: 'asymptotic-hierarchy-word-ram',
          title: 'Asymptotic Growth Hierarchy & the Word-RAM Unit-Cost Model',
          subtitle: 'Formal Landau bounds (O, Omega, Theta, o, omega) and why array indexing costs O(1) on w-bit words',
          tag: 'Concept · Foundations',
          fragments: 2,
          takeaway:
            'Theta(g) pins growth tightly from above and below, while the Word-RAM model charges O(1) per w-bit word operation (w >= log2 n)—abstractions that hold until cache misses or bignums dominate.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AsymptoticAndRamSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Tight vs. Strict Bounds</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Think of <MathFormula tex="O, \Omega, \Theta, o, \omega" /> as function analogs of{' '}
                      <MathFormula tex="\le, \ge, =, <, >" /> for sufficiently large <MathFormula tex="n" />:
                      specifically <MathFormula tex="f(n) \in o(g(n))" /> iff{' '}
                      <MathFormula tex="\lim_{n\to\infty} f(n)/g(n) = 0" />, so <MathFormula tex="n \in o(n \log n)" />{' '}
                      but <MathFormula tex="2n \log n \notin o(n \log n)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Word Random Access Machine (Word-RAM)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      On a Central Processing Unit (CPU) with word size <MathFormula tex="w \ge \log_2 n" /> bits (e.g.,{' '}
                      <code>64</code>-bit pointers), reading <code>A[i]</code>, adding, or bit-shifting takes{' '}
                      <MathFormula tex="O(1)" />. When keys exceed <MathFormula tex="w" /> bits or spill out of L3 cache
                      into Dynamic Random-Access Memory (DRAM), constant factors diverge sharply.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Two traps frequently trip engineers in interviews and production sizing: confusing{' '}
                <MathFormula tex="O(\cdot)" /> (an upper bound, like <MathFormula tex="n \in O(n^2)" />) with{' '}
                <MathFormula tex="\Theta(\cdot)" /> (a tight bound), and forgetting the Word-RAM assumption that
                indices and keys fit in a machine word of <MathFormula tex="w = \Omega(\log n)" /> bits.
              </p>
            </>
          ),
          terms: ['Big-O / Omega / Theta', 'Word-RAM Model'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed.), Ch. 3: Characterizing Running Times',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
            {
              label: 'Big Omicron and Big Omega and Big Theta',
              authors: 'Knuth, D. E.',
              venue: 'ACM SIGACT News, 8(2), 18–24',
              year: 1976,
            },
          ],
        },
        {
          id: 'growth-rates-nanoseconds',
          title: 'Growth-Rate Intuition: Real Nanosecond Timings at n = 1,000,000',
          subtitle: 'Assuming 1 nanosecond (ns) per primitive step, asymptotic classes separate microseconds from minutes',
          tag: 'Concept · Scale Intuition',
          fragments: 2,
          takeaway:
            'At n = 10^6, O(n log n) takes ~20 ms while O(n^2) explodes to 10^12 ns (~16.7 minutes)—making quadratic algorithms fatal on production request paths.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Estimated Wall-Clock Time at n = 1,000,000 (1 ns / primitive operation)"
                defaultScale="log"
                items={[
                  { label: 'O(1) · Hash/Array Index', sublabel: '1 operation', value: 1, displayValue: '1 ns', tone: 'ok' },
                  { label: 'O(log2 n) · Binary Search', sublabel: '~20 probes', value: 20, displayValue: '20 ns', tone: 'teal' },
                  { label: 'O(n) · Linear Scan / Radix', sublabel: '10^6 ops', value: 1_000_000, displayValue: '1.0 ms', tone: 'accent' },
                  { label: 'O(n log2 n) · Merge / pdqsort', sublabel: '~2 * 10^7 ops', value: 20_000_000, displayValue: '20 ms', tone: 'purple' },
                  { label: 'O(n^2) · Unoptimized Bubble/Insertion', sublabel: '10^12 ops', value: 1_000_000_000_000, displayValue: '16.7 min', tone: 'danger' },
                ]}
                footnote="Note: O(2^n) at just n = 60 already reaches 1.15 * 10^18 ns (~36.5 years). Toggle Log10 vs Linear scale to feel the quadratic cliff."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Linearithmic vs. Quadratic Cliff</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Doubling <MathFormula tex="n" /> in <MathFormula tex="O(n \log n)" /> roughly doubles runtime
                      (~2.05x). Doubling <MathFormula tex="n" /> in <MathFormula tex="O(n^2)" /> quadruples runtime
                      (4x)—turning a harmless 5 ms unit test at <MathFormula tex="n=10^3" /> into a 50-second timeout at{' '}
                      <MathFormula tex="n=10^5" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Constant Factors Matter Inside a Class
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Two <MathFormula tex="\Theta(n \log n)" /> algorithms can differ by 3–10x in wall-clock time due
                      to CPU L1 cache locality, branch mispredictions (~15 cycles penalty), and allocation overhead.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Toggle between Log₁₀ and Linear scale in the chart: on linear scale, every sub-quadratic algorithm
                visually collapses to zero next to <MathFormula tex="O(n^2)" /> at <MathFormula tex="n=10^6" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Programming Pearls (2nd ed.), Column 2 & Back-of-the-Envelope Sizing',
              authors: 'Bentley, J.',
              venue: 'Addison-Wesley',
              year: 2000,
            },
          ],
        },
        {
          id: 'insertion-sort-adaptive',
          title: 'Insertion Sort: Adaptive O(n + inv) Work & Cache-Friendly Small Runs',
          subtitle: 'Every element shift resolves exactly one inversion (i < j with A[i] > A[j])',
          tag: 'Concept · Adaptive Baseline',
          fragments: 0,
          takeaway:
            'Insertion Sort runs in Theta(n + inv) time where inv is the number of inversions—making it linear O(n) on nearly-sorted inputs and the fastest base-case kernel for small runs (n <= 24).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Insertion Sort Trace on [4, 2, 5, 1, 3] (Total Inversions inv = 6)"
                columns={['State Field', 'Snapshot', 'Transition']}
                steps={[
                  {
                    label: 'i=1 (key=2)',
                    summary: 'Sorted prefix [4]. Key 2 < 4 shifts 4 right (1 inversion fixed).',
                    state: {
                      array: '[2, 4, 5, 1, 3]',
                      sortedPrefix: '[0..1]',
                      shiftsThisStep: '1',
                      totalInversionsFixed: '1 / 6',
                    },
                  },
                  {
                    label: 'i=2 (key=5)',
                    summary: 'Key 5 >= 4: 0 shifts! Inner loop exits in 1 comparison.',
                    status: 'ok',
                    state: {
                      array: '[2, 4, 5, 1, 3]',
                      sortedPrefix: '[0..2]',
                      shiftsThisStep: '0',
                      totalInversionsFixed: '1 / 6',
                    },
                  },
                  {
                    label: 'i=3 (key=1)',
                    summary: 'Key 1 < 5, 4, 2 shifts all three elements right (3 inversions fixed).',
                    state: {
                      array: '[1, 2, 4, 5, 3]',
                      sortedPrefix: '[0..3]',
                      shiftsThisStep: '3',
                      totalInversionsFixed: '4 / 6',
                    },
                  },
                  {
                    label: 'i=4 (key=3)',
                    summary: 'Key 3 < 5, 4 shifts two elements right (2 inversions fixed). Fully sorted!',
                    status: 'ok',
                    state: {
                      array: '[1, 2, 3, 4, 5]',
                      sortedPrefix: '[0..4]',
                      shiftsThisStep: '2',
                      totalInversionsFixed: '6 / 6',
                    },
                  },
                ]}
              />
              <Callout kind="production" title="Why Timsort & pdqsort Use Insertion Sort for Small Runs">
                Both CPython’s Timsort (<code>MIN_RUN = 32..64</code>) and Rust’s Pattern-Defeating Quicksort (
                <code>pdqsort</code>, cutoff <code>24</code>) finish tiny partitions with Insertion Sort: the entire
                subarray fits inside one or two 64-byte Level-1 (L1) CPU cache lines, avoiding recursive call frames.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                An <strong>inversion</strong> is any pair <MathFormula tex="(i, j)" /> with <MathFormula tex="i < j" />{' '}
                and <MathFormula tex="A[i] > A[j]" />. Since swapping adjacent out-of-order elements removes
                exactly 1 inversion, Insertion Sort performs <MathFormula tex="\text{inv}" /> shifts plus{' '}
                <MathFormula tex="n - 1" /> outer passes: exact <MathFormula tex="\Theta(n + \text{inv})" /> work.
              </p>
            </>
          ),
          terms: ['Insertion Sort', 'Inversion Count'],
          references: [
            {
              label: 'The Art of Computer Programming, Vol. 3: Sorting and Searching (2nd ed.)',
              authors: 'Knuth, D. E.',
              venue: 'Addison-Wesley',
              year: 1998,
            },
          ],
        },
        {
          id: 'check-asymptotics-insertion',
          title: 'Diagnostic Check: Asymptotic Classes & Inversion-Adaptive Sorting',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.1.1',
          takeaway:
            'When every element starts at most k positions from its sorted rank, total inversions are at most n*k, so Insertion Sort finishes in O(n*k).',
          visual: (
            <CheckQuestion
              scenario="A telemetry stream appends packets mostly in timestamp order, except network jitter can delay any packet by at most k = 4 positions out of n = 500,000 packets."
              prompt="What is the tight worst-case time complexity of running standard Insertion Sort on this jitter-bounded array, and how does it compare to n log n?"
              options={[
                {
                  id: 'a',
                  label: 'Theta(n^2) because worst-case Insertion Sort is always quadratic',
                  detail: 'A few out-of-order packets still force full prefix scans.',
                },
                {
                  id: 'b',
                  label: 'O(n * k) = O(n) and strictly o(n log n) because inv <= 4n',
                  detail: 'Each packet shifts at most k = 4 spots left, bounding total shifts.',
                },
                {
                  id: 'c',
                  label: 'Theta(n log k) = Theta(n) using divide-and-conquer merges',
                  detail: 'Insertion Sort implicitly builds a heap of size k.',
                },
                {
                  id: 'd',
                  label: 'Omega(n log n) by the comparison sorting lower bound',
                  detail: 'No comparison sort can beat n log n on partially sorted inputs.',
                },
              ]}
              correctId="b"
              explanation="Each element is at most k = 4 positions out of place, so the inner loop shifts at most 4 times per element (at most 4n total inversions). Thus Insertion Sort runs in O(n * k) = O(n) time, which is strictly smaller—o(n log n)—than any non-adaptive n log n sort! (The Omega(n log n) lower bound assumes all n! input permutations are possible.)"
            />
          ),
          notes: (
            <>
              <p>
                Notice Option D’s common misconception: the <MathFormula tex="\Omega(n \log n)" /> lower bound applies
                to the worst-case across <em>all</em> <MathFormula tex="n!" /> permutations, not a restricted{' '}
                <MathFormula tex="k" />-nearly-sorted input family.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'comparison-sorting-lower-bound',
      number: '1.1.2',
      title: 'Comparison Sorting & the Ω(n log n) Decision-Tree Lower Bound',
      depth: 'mechanism',
      summary:
        'Analyze MergeSort, Quicksort (Lomuto, Hoare, 3-way Dutch National Flag, randomized pivot), and Heapsort cache/branch behavior, and derive the Omega(n log n) comparison sorting lower bound.',
      prerequisites: ['Section 1.1.1 (Asymptotic Bounds & Word-RAM)'],
      terms: ['MergeSort', 'Lomuto vs. Hoare Partition', '3-Way Dutch National Flag', 'Heapsort', 'Decision-Tree Lower Bound'],
      slides: [
        {
          id: 'mergesort-divide-conquer',
          title: 'MergeSort: Stable Divide-and-Conquer & O(n) Auxiliary Space',
          subtitle: 'Guaranteed Theta(n log n) worst-case comparisons at the cost of a scratch merge buffer',
          tag: 'Mechanism · Divide & Conquer',
          fragments: 2,
          takeaway:
            'MergeSort splits into two halves in O(1) and merges in Theta(n) across log2(n) levels, achieving worst-case Theta(n log n) and stability while needing O(n) auxiliary space.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MergeSortTreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Recurrence &amp; Stability Guarantee</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Recurrence <MathFormula tex="T(n) = 2T(n/2) + \Theta(n)" /> yields{' '}
                      <MathFormula tex="\Theta(n \log n)" /> worst, average, and best-case comparisons. Breaking ties
                      with <code>left[i] &lt;= right[j]</code> preserves original relative order of equal keys (
                      <strong>stability</strong>—critical for multi-column table sorts).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. External Memory &amp; Timsort Connection
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      MergeSort streams sequentially through arrays, making it ideal for linked lists (no random access
                      needed!) and multi-way external disk merges, while Timsort reduces scratch space to{' '}
                      <MathFormula tex="\min(|A|, |B|) \le n/2" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A subtle engineering tip: never allocate a fresh scratch buffer inside each recursive{' '}
                <code>merge()</code> call! Pre-allocate one <MathFormula tex="O(n)" /> buffer upfront and ping-pong
                between input and scratch arrays.
              </p>
            </>
          ),
          terms: ['MergeSort'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed.), Ch. 2.3: Designing Algorithms (Merge Sort)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'quicksort-lomuto-hoare-3way',
          title: 'Quicksort: Lomuto vs. Hoare vs. 3-Way Dutch National Flag Partition',
          subtitle: 'Why partition mechanics determine swap counts and duplicate-key survival',
          tag: 'Mechanism · Partitioning',
          fragments: 3,
          takeaway:
            'Randomized Quicksort averages O(n log n), but 2-way Lomuto degrades to Theta(n^2) on all-equal keys; 3-way Dutch National Flag partitioning collapses duplicate bands in 0 recursive calls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <QuicksortVariantsSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Lomuto Trap</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Places all <code>A[j] &lt;= p</code> on the left: if all <MathFormula tex="n" /> keys are equal,
                      every split leaves an <MathFormula tex="(n-1, 0)" /> partition and triggers{' '}
                      <MathFormula tex="\Theta(n^2)" /> work!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Hoare Advantage</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Inward pointers stop on <code>&gt;= p</code> and <code>&lt;= p</code> and swap: on all-equal
                      keys, pointers meet cleanly at the midpoint <MathFormula tex="n/2" /> (~3x fewer swaps overall).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3-Way &amp; Random Pivot
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Dijkstra’s 3-way partition creates <code>[&lt;p | ==p | &gt;p]</code>, skipping the{' '}
                      <code>==p</code> band completely. Uniform random pivots guarantee{' '}
                      <MathFormula tex="2n \ln n \approx 1.39\,n \log_2 n" /> expected comparisons.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Always recurse on the smaller partition first and tail-call (loop) on the larger partition! That simple
                trick bounds Quicksort’s call-stack depth to <MathFormula tex="O(\log n)" /> even in the worst case,
                preventing stack overflow crashes on adversarial inputs.
              </p>
            </>
          ),
          terms: ['Lomuto vs. Hoare Partition', '3-Way Dutch National Flag'],
          references: [
            {
              label: 'Quicksort',
              authors: 'Hoare, C. A. R.',
              venue: 'The Computer Journal, 5(1), 10–16',
              year: 1962,
            },
            {
              label: 'A Discipline of Programming (Dutch National Flag Problem)',
              authors: 'Dijkstra, E. W.',
              venue: 'Prentice-Hall',
              year: 1976,
            },
          ],
        },
        {
          id: 'heapsort-cache-vs-worstcase',
          title: 'Heapsort: Strict Worst-Case O(n log n) In-Place vs. Cache & Branch Misses',
          subtitle: 'Why asymptotic equality hides a 2–3x hardware wall-clock gap in large arrays',
          tag: 'Mechanism · Hardware Reality',
          fragments: 2,
          takeaway:
            'Heapsort guarantees O(n log n) worst-case time in O(1) extra space, but strided 2i+1/2i+2 tree hops cause cache/TLB misses—making it the safety fallback inside Introsort rather than the primary fast path.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <HeapsortCacheSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Bottom-Up Build + Sift-Down</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Floyd’s <code>build_max_heap</code> runs in linear <MathFormula tex="\Theta(n)" /> time (most
                      nodes sit near the bottom with tiny height), followed by <MathFormula tex="n-1" />{' '}
                      <code>extract_max</code> sift-downs costing <MathFormula tex="\le 2 \log_2 n" /> comparisons each.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="pitfall" title="Translation Lookaside Buffer (TLB) & Cache Penalty">
                    When <MathFormula tex="n" /> exceeds L3 cache, every sift-down hops across unrelated virtual pages (
                    <code>i → 2i+1</code>), defeating hardware stream prefetchers and causing branch mispredictions on
                    left-vs-right child comparisons.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice also that Heapsort is <strong>unstable</strong>: swapping the root with the last heap slot jumps
                elements arbitrarily far across equal keys.
              </p>
            </>
          ),
          terms: ['Heapsort'],
          references: [
            {
              label: 'Algorithm 232: Heapsort',
              authors: 'Williams, J. W. J.',
              venue: 'Communications of the ACM, 7(6), 347–348',
              year: 1964,
            },
            {
              label: 'Introspective Sorting and Selection Algorithms',
              authors: 'Musser, D. R.',
              venue: 'Software: Practice and Experience, 27(8), 983–993',
              year: 1997,
            },
          ],
        },
        {
          id: 'comparison-lower-bound-derivation',
          title: 'The Ω(n log n) Comparison Sorting Lower Bound',
          subtitle: 'Every comparison yields at most 1 bit of order information—proving MergeSort and Heapsort are asymptotically optimal',
          tag: 'Theory · Lower Bound Proof',
          fragments: 0,
          takeaway:
            'Any comparison-based sorting algorithm must distinguish all n! input permutations via a binary decision tree of height h >= log2(n!) = Omega(n log n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DecisionTreeSvg />
              <Derivation
                title="Proof: Decision-Tree Lower Bound for Comparison Sorting"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Model any deterministic comparison sort as a binary tree',
                    tex: 'T \\text{ has internal nodes } a_i \\le a_j \\text{ and leaves = output permutations}',
                    note: 'Each execution path makes binary yes/no comparisons until reaching one leaf.',
                  },
                  {
                    label: 'Count mandatory reachable leaves',
                    tex: '\\text{Leaves}(T) \\ge n!',
                    note: 'Every one of the n! distinct orderings of n distinct keys must map to its own leaf.',
                  },
                  {
                    label: 'Relate binary tree height h to maximum leaf capacity',
                    tex: 'n! \\le \\text{Leaves}(T) \\le 2^h \\implies h \\ge \\lceil \\log_2(n!) \\rceil',
                    note: 'A binary tree of height h has at most 2^h leaves.',
                  },
                  {
                    label: 'Expand log2(n!) via Stirling’s approximation (or half-sum)',
                    tex: '\\log_2(n!) = \\sum_{k=1}^{n} \\log_2 k \\ge \\sum_{k=\\lceil n/2 \\rceil}^{n} \\log_2(n/2) \\ge \\frac{n}{2}\\log_2\\!\\left(\\frac{n}{2}\\right) = \\Omega(n \\log n)',
                    note: 'More tightly via Stirling: log2(n!) = n log2 n - n log2 e + O(log n).',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                By convexity (Jensen’s inequality), the <em>average</em> depth over all <MathFormula tex="n!" />{' '}
                permutations is also at least <MathFormula tex="\log_2(n!) = \Omega(n \log n)" />, and Yao’s minimax
                principle extends this bound to randomized comparison sorts as well.
              </p>
            </>
          ),
          terms: ['Decision-Tree Lower Bound'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed.), Ch. 8.1: Lower Bounds for Sorting',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-comparison-sorting',
          title: 'Diagnostic Check: Partition Schemes & Comparison Lower Bounds',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.1.2',
          takeaway:
            'Lomuto’s 2-way <= boundary shifts every equal element to one side, creating O(n^2) degenerate recursion unless 3-way partitioning isolates equal keys.',
          visual: (
            <CheckQuestion
              scenario="A database query engine uses standard 2-way Lomuto Quicksort (picking the last element as pivot) to sort 1,000,000 rows by status_code, where 99.9% of rows have status_code = 200."
              prompt="What happens to runtime—and which targeted change fixes it without leaving the Quicksort family?"
              options={[
                {
                  id: 'a',
                  label: 'It stays O(n log n) because equal elements split evenly in Lomuto',
                  detail: 'Equal keys alternate sides on every comparison.',
                },
                {
                  id: 'b',
                  label: 'It hits O(n log n) if we switch to deterministic median-of-3 Lomuto',
                  detail: 'Median-of-3 prevents worst-case splits on identical keys.',
                },
                {
                  id: 'c',
                  label: 'It degrades to O(n^2), and only MergeSort can sort duplicate keys faster',
                  detail: 'Quicksort cannot handle duplicate keys in linear time.',
                },
                {
                  id: 'd',
                  label: 'It degrades to Theta(n^2); 3-way Dutch National Flag drops it to Theta(n)',
                  detail: 'Isolating == pivot in a middle band eliminates redundant recursion.',
                },
              ]}
              correctId="d"
              explanation="Standard Lomuto puts every A[j] <= pivot on the left, so when keys equal 200, every partition splits into sizes (n-1) and 0 regardless of pivot choice—yielding Theta(n^2). Switching to 3-way Dutch National Flag partitioning isolates all == 200 keys in 0 recursive calls, sorting constant-cardinality inputs in Theta(n)."
            />
          ),
          notes: (
            <>
              <p>
                Even randomized pivot selection cannot rescue 2-way Lomuto on all-equal keys! Always pair randomized or
                median-of-3/ninther pivot selection with Hoare or 3-way equal-key partitioning.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'linear-sorts-hybrids-parametric-search',
      number: '1.1.3',
      title: 'Linear-Time Non-Comparison Sorts, Production Hybrids & Parametric Search',
      depth: 'internals',
      summary:
        'Bypass Omega(n log n) with Counting Sort, Least Significant Digit (LSD) and Most Significant Digit (MSD) Radix Sort, and Bucket Sort; inspect Introsort, pdqsort, and Timsort internals; and master overflow-safe Binary & Parametric Search.',
      prerequisites: ['Section 1.1.2 (Comparison Sorting & Lower Bound)'],
      terms: ['Counting Sort', 'LSD / MSD Radix Sort', 'Bucket Sort', 'pdqsort & Timsort', 'Parametric Search'],
      slides: [
        {
          id: 'non-comparison-linear-sorts',
          title: 'Breaking Ω(n log n): Counting, LSD/MSD Radix & Bucket Sort',
          subtitle: 'Inspecting bits, digits, or uniform values directly avoids the 1-bit comparison bottleneck',
          tag: 'Internals · Linear-Time Sorting',
          fragments: 3,
          takeaway:
            'Counting Sort achieves Theta(n + k) stability, LSD Radix Sort sorts w-bit keys in Theta((w/b)(n + 2^b)) byte passes, and Bucket Sort achieves expected O(n) on uniform distributions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LinearTimeSortsSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Counting Sort Stability</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      After prefix-summing counts <code>C[v]</code>, iterating input <code>i = n-1 down to 0</code>{' '}
                      writes equal keys into their final slots from right to left—guaranteeing stability. Fails if key
                      universe <MathFormula tex="k \gg n" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">LSD vs. MSD Radix Passes</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Least Significant Digit (<strong>LSD</strong>) sorts fixed-width <code>u32</code>/<code>u64</code>{' '}
                      keys in 4 or 8 byte-sized (<MathFormula tex="b = 8, 2^8 = 256" />) passes. Most Significant Digit (
                      <strong>MSD</strong>) handles variable-length strings top-down in-place.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Bucket Sort Skew Risk
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Bucket Sort assumes keys are uniformly distributed over <MathFormula tex="[0, 1)" />. If a skewed
                      workload drops all keys into one bucket, Insertion Sort degrades to <MathFormula tex="O(n^2)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>base = 256</code> (8-bit bytes) is the sweet spot for LSD Radix Sort on modern CPUs: the
                256-entry count histogram fits cleanly inside 1 KB of L1 data cache, and bit-masking{' '}
                <code>(x &gt;&gt; shift) &amp; 0xFF</code> eliminates expensive integer division!
              </p>
            </>
          ),
          terms: ['Counting Sort', 'LSD / MSD Radix Sort', 'Bucket Sort'],
          references: [
            {
              label: 'Engineering Radix Sort',
              authors: 'McIlroy, P. M., Bostic, K., & McIlroy, M. D.',
              venue: 'Computing Systems, 6(1), 5–27',
              year: 1993,
            },
            {
              label: 'Introduction to Algorithms (4th ed.), Ch. 8.2–8.4: Linear-Time Sorting',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'production-hybrids-pdqsort-timsort',
          title: 'Production Hybrids: Introsort, Pattern-Defeating Quicksort (pdqsort) & Timsort',
          subtitle: 'Combining Quicksort speed, Insertion Sort cache locality, and Heapsort worst-case immunity',
          tag: 'Internals · Standard Libraries',
          fragments: 0,
          takeaway:
            'Production standard libraries never ship textbook single-algorithm sorts: C++ std::sort (Introsort) and Rust slice::sort_unstable (pdqsort) guard Quicksort with Insertion cutoffs and Heapsort fallbacks, while Python/Java Timsort exploits natural runs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Pattern-Defeating Quicksort (pdqsort) Dispatch Architecture (Rust-style)"
                filename="pdqsort.rs"
                language="rust"
                code={PDQSORT_RUST_CODE}
                steps={[
                  {
                    title: 'Small-run Insertion Sort cutoff',
                    lines: [8, 9, 10, 11],
                    tag: 'L1 Cache',
                    explanation:
                      'Subarrays of length <= 24 drop straight into unguarded Insertion Sort—avoiding recursive calls and exploiting sequential L1 cache access.',
                  },
                  {
                    title: 'Introspective Heapsort safety net',
                    lines: [12, 13, 14, 15],
                    tag: 'Worst-Case Guard',
                    explanation:
                      'Once bad unbalanced splits exhaust the budget (~floor(log2 n)), pdqsort switches to Heapsort—guaranteeing strict O(n log n) worst-case time against adversarial inputs.',
                  },
                  {
                    title: 'Pattern-breaking & Ninther pivot',
                    lines: [16, 17, 18, 19],
                    tag: 'Anti-Adversarial',
                    explanation:
                      'If the previous split was skewed (< 1/8 on one side), pdqsort swaps deterministic positions to break pipe-organ or sawtooth patterns, then picks a median-of-3 or Tukey ninther pivot.',
                  },
                  {
                    title: 'Equal-key detection & tail recursion',
                    lines: [20, 21, 22, 23, 24, 25, 26, 27],
                    tag: 'Equal Keys',
                    explanation:
                      'Partitioning separates equal keys when the pivot matches the left boundary, recurses on left, and loops in-place on right.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                When stability is required (Python <code>list.sort()</code>, Java <code>Arrays.sort(Object[])</code>,
                Rust <code>driftsort</code>), Timsort scans for already-sorted ascending or strictly descending{' '}
                <strong>natural runs</strong>, extends short runs with binary Insertion Sort, and merges balanced run
                lengths with a galloping exponential-search optimization.
              </p>
            </>
          ),
          terms: ['pdqsort & Timsort'],
          references: [
            {
              label: 'Pattern-Defeating Quicksort (pdqsort)',
              authors: 'Peters, O.',
              venue: 'GitHub / Boost C++ & Rust std::slice::sort_unstable',
              year: 2021,
            },
            {
              label: 'Timsort Description (listsort.txt)',
              authors: 'Peters, T.',
              venue: 'Python Software Foundation (CPython)',
              year: 2002,
            },
          ],
        },
        {
          id: 'binary-search-half-open',
          title: 'Binary Search Invariants: Half-Open [lo, hi), Overflow-Safe Mid & Bounds',
          subtitle: 'Eliminating off-by-one bugs and signed integer overflow with a single loop invariant',
          tag: 'Internals · Binary Search',
          fragments: 0,
          takeaway:
            'Maintaining the half-open interval [lo, hi) with mid = lo + (hi - lo) / 2 and monotonic predicate P(x) eliminates infinite loops, handles empty arrays (hi = 0), and unifies lower_bound/upper_bound.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Overflow-Safe Half-Open [lo, hi) lower_bound in C"
                filename="lower_bound.c"
                language="c"
                code={BINARY_SEARCH_C_CODE}
                steps={[
                  {
                    title: 'Half-open range [0, n)',
                    lines: [4, 5],
                    tag: 'Boundary',
                    explanation:
                      'Setting hi = n (not n - 1) avoids unsigned underflow when n == 0 and represents the valid insertion index n when target exceeds all elements.',
                  },
                  {
                    title: 'Overflow-safe midpoint',
                    lines: [6, 7],
                    tag: 'Integer Safety',
                    explanation:
                      'Computing lo + (hi - lo) / 2 prevents signed 32-bit INT_MAX overflow that broke JDK Arrays.binarySearch for nearly a decade (Bloch 2006).',
                  },
                  {
                    title: 'Shrink [lo, hi) strictly',
                    lines: [8, 9, 10, 11, 12],
                    tag: 'Termination',
                    explanation:
                      'Because lo <= mid < hi holds whenever lo < hi, setting lo = mid + 1 or hi = mid strictly reduces (hi - lo) every iteration—guaranteeing termination in <= ceil(log2(n+1)) steps.',
                  },
                  {
                    title: 'Converged boundary lo == hi',
                    lines: [14],
                    tag: 'Postcondition',
                    explanation:
                      'At exit lo == hi: every index < lo satisfies a[i] < target, and lo is the first index where a[i] >= target. Switching "<" to "<=" yields upper_bound!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                With <code>lower_bound(target)</code> and <code>upper_bound(target)</code>, counting occurrences of{' '}
                <code>target</code> in a sorted array takes <MathFormula tex="O(\log n)" /> via{' '}
                <code>upper_bound(target) - lower_bound(target)</code>.
              </p>
            </>
          ),
          references: [
            {
              label: 'Extra, Extra - Read All About It: Nearly All Binary Searches and Mergesorts are Broken',
              authors: 'Bloch, J.',
              venue: 'Google Research Blog',
              year: 2006,
            },
          ],
        },
        {
          id: 'parametric-search-staff-sizing',
          title: 'Parametric Search ("Binary Search on the Answer") & Staff Capacity Sizing',
          subtitle: 'Turning minimax optimization and Service-Level Objective (SLO) sizing into a monotonic boolean check',
          tag: 'Internals · Staff Optimization',
          fragments: 2,
          takeaway:
            'Whenever feasibility P(x) transitions monotonically from FALSE to TRUE across a parameter domain [lo, hi), binary searching x finds the exact minimum feasible capacity C* in O(check_cost * log(hi - lo)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ParametricSearchSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Worked Sizing Example</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Suppose <MathFormula tex="N" /> batch shard sizes <code>w[i]</code> must finish within{' '}
                      <MathFormula tex="T_{\max}" /> seconds using minimum worker throughput capacity{' '}
                      <MathFormula tex="C" /> (without splitting a shard across workers). Checking if{' '}
                      <MathFormula tex="W" /> workers of capacity <MathFormula tex="C" /> suffice takes a single{' '}
                      <MathFormula tex="O(N)" /> greedy scan, so binary searching <MathFormula tex="C \in [\max w_i, \sum w_i]" />{' '}
                      solves exact SLO sizing in <MathFormula tex="O(N \log \sum w_i)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="pitfall" title="Floating-Point Binary Search Hang">
                    Never write <code>while (hi - lo &gt; 1e-12)</code> on IEEE-754 floats! If <code>hi ≈ 10^9</code>,
                    the Unit in the Last Place (ULP) exceeds <code>1e-12</code>, so <code>mid == lo</code> loops
                    forever. Run a fixed iteration count (<code>for iter in 0..80</code>) instead.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Parametric search is one of the highest-leverage algorithmic patterns in systems engineering: disk-rate
                throttling, shard-partition minimax balancing, and memory-budgeted query planning all reduce to greedy
                linear feasibility checks wrapped in binary search.
              </p>
            </>
          ),
          terms: ['Parametric Search'],
          references: [
            {
              label: 'Applying Parallel Computation Algorithms in the Design of Serial Algorithms',
              authors: 'Megiddo, N.',
              venue: 'Journal of the ACM, 30(4), 852–865',
              year: 1983,
            },
          ],
        },
        {
          id: 'check-linear-and-parametric-search',
          title: 'Diagnostic Check: Radix Sorting vs. Parametric Binary Search',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.1.3',
          takeaway:
            'Counting/Radix Sort beats comparison n log n when keys are bounded fixed-width integers (e.g., 32-bit IPv4 or timestamps), and fixed-iteration binary search guarantees termination on floats.',
          visual: (
            <CheckQuestion
              scenario="A network telemetry pipeline must sort 20,000,000 32-bit unsigned Internet Protocol version 4 (IPv4) integer addresses per batch using minimal passes and predictable linear runtime."
              prompt="Which sorting strategy achieves the best asymptotic and cache-friendly throughput without falling prey to the Omega(n log n) comparison bound?"
              options={[
                {
                  id: 'a',
                  label: '4-pass Least Significant Digit (LSD) Radix Sort with base 2^8 = 256 byte buckets: O(n)',
                  detail: 'Each 256-entry histogram fits in Level-1 (L1) cache with zero key comparisons.',
                },
                {
                  id: 'b',
                  label: 'Single-pass Counting Sort with an array of size k = 2^32 counters',
                  detail: 'Eliminates all passes by indexing directly into a 16 GB count table.',
                },
                {
                  id: 'c',
                  label: 'Heapsort in-place to stay below Omega(n log n) memory bandwidth',
                  detail: 'O(1) extra space avoids comparison tree limits.',
                },
                {
                  id: 'd',
                  label: 'Bucket Sort with 20 buckets sorted by Lomuto Quicksort',
                  detail: 'IPv4 prefixes are always uniformly distributed across /4 blocks.',
                },
              ]}
              correctId="a"
              explanation="4-pass Least Significant Digit (LSD) Radix Sort with 8-bit digits (base 256) inspects 1 byte per pass in O(4 * (n + 256)) = O(n) time while keeping its 256-element count array inside Level-1 (L1) data cache. Single-pass Counting Sort over 2^32 keys would require 16 GB of RAM just for counters, Heapsort is still Omega(n log n) with poor cache locality, and IPv4 addresses are heavily skewed across allocated Classless Inter-Domain Routing (CIDR) blocks."
            />
          ),
          notes: (
            <>
              <p>
                Real-world systems like <code>ska_sort</code> and ClickHouse integer radix sorts use 8-bit or 11-bit
                radix passes to outperform comparison-based <code>std::sort</code> by 2–4x on large integer columns.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
