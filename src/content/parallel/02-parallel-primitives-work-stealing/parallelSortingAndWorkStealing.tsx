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
import { ParallelPrefixSortLab } from './labs/ParallelPrefixSortLab';

function RadixVsSampleSortSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Parallel Least Significant Digit Radix Sort versus Parallel Sample Sort"
    >
      {/* Left: Parallel LSD Radix Sort */}
      <rect x="14" y="10" width="388" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Parallel LSD Radix Sort (b-Bit Digit Passes)
      </text>
      <text x="30" y="50" fontSize="9.8" fill="var(--text-muted)">
        Non-comparison: b = 8 bits → 256 buckets, 4 passes for 32-bit keys
      </text>

      {[
        { title: '1. Local Histogram (Span O(n/P))', sub: 'Each core counts 2^b digit frequencies in L1 cache', y: 64 },
        { title: '2. Global Scan on Histograms (Span O(log P))', sub: 'Exclusive scan assigns disjoint bucket write offsets', y: 108 },
        { title: '3. Parallel Scatter (Span O(n/P))', sub: 'Stable write to output array; repeat w / b passes', y: 152 },
      ].map((b) => (
        <g key={b.title}>
          <rect x="30" y={b.y} width="356" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x="42" y={b.y + 15} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.title}
          </text>
          <text x="42" y={b.y + 29} fontSize="9.4" fill="var(--text-secondary)">
            {b.sub}
          </text>
        </g>
      ))}

      {/* Right: Parallel Sample Sort */}
      <rect x="418" y="10" width="388" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="33" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Parallel Sample Sort (1-Pass Distribution)
      </text>
      <text x="434" y="50" fontSize="9.8" fill="var(--text-muted)">
        General comparison keys (strings, structs): O(P log P) pivots
      </text>

      {[
        { title: '1. Oversample & Select P−1 Splitters', sub: 'Sample s·P keys, sort pivots, pick P−1 quantile boundaries', y: 64 },
        { title: '2. Count + Scan + 1 Global Partition', sub: 'Binary-search splitters → route each element once to bucket p', y: 108 },
        { title: '3. Local Cache-Resident Sort on P Buckets', sub: 'Each core sorts its balanced ~n/P bucket independently', y: 152 },
      ].map((b) => (
        <g key={b.title}>
          <rect x="434" y={b.y} width="356" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
          <text x="446" y={b.y + 15} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {b.title}
          </text>
          <text x="446" y={b.y + 29} fontSize="9.4" fill="var(--text-secondary)">
            {b.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

function ForkJoinDagSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Fork-Join computation Directed Acyclic Graph showing spawn edges, continuation edges, sync join barrier, and critical path span"
    >
      <defs>
        <marker id="dag-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dag-arr-crit" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Fork–Join Computation Directed Acyclic Graph (DAG): Work T₁ = Sum of Nodes · Span T∞ = Longest Path
      </text>

      {/* Root spawn node */}
      <rect x="38" y="84" width="116" height="44" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="96" y="103" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Root (spawn)
      </text>
      <text x="96" y="119" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        cost = 2
      </text>

      {/* Spawn edge (top) & Continuation edge (bottom) */}
      <path d="M 154 96 L 236 62" stroke="var(--warn)" strokeWidth="2.1" markerEnd="url(#dag-arr-crit)" />
      <text x="190" y="68" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        spawn edge
      </text>

      <path d="M 154 116 L 236 148" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#dag-arr)" />
      <text x="190" y="148" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        continuation
      </text>

      {/* Left child (heavy critical branch) */}
      <rect x="242" y="42" width="144" height="42" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="314" y="60" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Child Task A
      </text>
      <text x="314" y="75" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        cost = 8 (critical!)
      </text>

      <path d="M 386 63 L 456 63" stroke="var(--warn)" strokeWidth="2.1" markerEnd="url(#dag-arr-crit)" />
      <rect x="462" y="42" width="140" height="42" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="532" y="60" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Sub-leaf A2
      </text>
      <text x="532" y="75" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        cost = 5
      </text>

      {/* Continuation task */}
      <rect x="242" y="130" width="212" height="42" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="348" y="148" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Continuation Task B
      </text>
      <text x="348" y="163" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        cost = 6 (may be stolen!)
      </text>

      {/* Join edges into sync */}
      <path d="M 602 63 L 656 98" stroke="var(--warn)" strokeWidth="2.1" markerEnd="url(#dag-arr-crit)" />
      <path d="M 454 151 L 656 114" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#dag-arr)" />

      {/* Sync node */}
      <rect x="662" y="84" width="124" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="724" y="103" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        sync (Join)
      </text>
      <text x="724" y="119" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        cost = 2
      </text>

      <text x="410" y="194" textAnchor="middle" fontSize="9.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Work T₁ = 2 + 8 + 5 + 6 + 2 = 23 · Critical Path Span T∞ = 2 + 8 + 5 + 2 = 17 · Stealable branch = B
      </text>
    </svg>
  );
}

function ChaseLevDequeSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Chase-Lev circular work-stealing deque separating thief FIFO CAS operations at top from owner LIFO wait-free push and pop at bottom"
    >
      <defs>
        <marker id="cl-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="cl-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Chase–Lev Circular Deque: Cache-Line Isolated top (Thief FIFO) vs. bottom (Owner LIFO)
      </text>

      {/* Thief box */}
      <rect x="28" y="64" width="166" height="84" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="111" y="85" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Thief Workers (FIFO)
      </text>
      <text x="111" y="104" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        steal() at top
      </text>
      <text x="111" y="120" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Takes oldest/largest subtree
      </text>
      <text x="111" y="135" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        1 CAS(&amp;top, t, t+1)
      </text>

      <line x1="194" y1="106" x2="236" y2="106" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#cl-arr-p)" />

      {/* Ring buffer cells */}
      {[
        { idx: 4, val: 'T_old', role: 'top' },
        { idx: 5, val: 'T_mid', role: 'mid' },
        { idx: 6, val: 'T_new', role: 'bot-1' },
        { idx: 7, val: 'free', role: 'bot' },
      ].map((cell, k) => {
        const x = 242 + k * 84;
        const fill =
          cell.role === 'top'
            ? 'var(--purple-soft)'
            : cell.role === 'bot-1'
            ? 'var(--ok-soft)'
            : cell.role === 'mid'
            ? 'var(--accent-soft)'
            : 'var(--bg-subtle)';
        const stroke =
          cell.role === 'top'
            ? 'var(--purple)'
            : cell.role === 'bot-1'
            ? 'var(--ok)'
            : cell.role === 'mid'
            ? 'var(--accent)'
            : 'var(--border-strong)';
        return (
          <g key={`cl-cell-${cell.idx}`}>
            <rect x={x} y="78" width="74" height="52" rx="6" fill={fill} stroke={stroke} strokeWidth="1.6" />
            <text x={x + 37} y="101" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {cell.val}
            </text>
            <text x={x + 37} y="119" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              slot {cell.idx}
            </text>
          </g>
        );
      })}

      {/* top and bottom tags */}
      <rect x="247" y="48" width="64" height="20" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="279" y="62" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        top = 4
      </text>

      <rect x="499" y="138" width="64" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="531" y="152" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        bot = 7
      </text>

      {/* Owner box */}
      <line x1="624" y1="106" x2="578" y2="106" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#cl-arr-ok)" />
      <rect x="626" y="64" width="166" height="84" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="709" y="85" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Owner Thread (LIFO)
      </text>
      <text x="709" y="104" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        push() / pop() at bottom
      </text>
      <text x="709" y="120" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Hot L1 cache locality
      </text>
      <text x="709" y="135" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        0 CAS (except last item!)
      </text>

      <text x="410" y="196" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        top and bottom are padded onto separate 64 B cache lines · Empty iff bot &lt;= top · Last-item race iff top == bot − 1
      </text>
    </svg>
  );
}

export const parallelSortingAndWorkStealingTopic: Topic = {
  id: 'parallel-sorting-dags-work-stealing',
  number: '2.2',
  title: 'Parallel Sorting, Fork–Join DAGs & Work-Stealing Schedulers',
  summary:
    'Break the sequential-merge bottleneck in parallel sorting, formalize Fork–Join computation DAGs, dissect the Chase–Lev lock-free deque under weak memory, and tune task coarsening cutoffs.',
  status: 'ready',
  sections: [
    {
      id: 'parallel-merge-and-radix-sort',
      number: '2.2.1',
      title: 'Parallel Merge Sort, Parallel Merge & Radix / Sample Sort',
      depth: 'mechanism',
      summary:
        'Prove why sequential merge caps Merge Sort parallelism at Θ(log n), drop span to O(log² n) with parallel merge, and eliminate log n merge passes via Parallel Radix and Sample Sort.',
      prerequisites: ['Section 2.1.2 (Stream Compaction & Binary Split)'],
      terms: [
        'Parallel Binary-Search Merge',
        'Co-Ranking Merge',
        'Parallel Radix Sort',
        'Parallel Sample Sort',
      ],
      slides: [
        {
          id: 'parallel-merge-sort-span-derivation',
          title: 'Parallel Merge Sort: Breaking the Θ(n) Sequential Merge Bottleneck',
          subtitle: 'Why parallelizing only recursive calls stalls at O(log n) speedup—and how parallel merge yields O(log² n) span',
          tag: 'Mechanism · Parallel Merge Sort',
          fragments: 0,
          takeaway:
            'Replacing Θ(n)-span sequential merge with parallel rank/co-ranking merge drops Merge Sort’s span from Θ(n) to O(log² n) (or O(log³ n) via simple median split), unlocking Θ(n / log² n) parallelism.',
          visual: (
            <Derivation
              title="Parallel Merge Sort Span T∞(n): Sequential Merge vs. Parallel Merge"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Trap: Parallel Recursion + Sequential Merge',
                  tex: 'T_\\infty(n) = T_\\infty(n/2) + \\Theta(n) = \\Theta(n) \\implies \\text{Parallelism } \\frac{T_1}{T_\\infty} = \\Theta(\\log n)',
                  note: 'Even with infinite Central Processing Unit (CPU) cores, the final root merge of two n/2 halves executes one element at a time in Θ(n) steps—capping speedup at ~log₂ n!',
                },
                {
                  label: 'CLRS Median-Split P-Merge (Work O(n), Span O(log² n))',
                  tex: 'T_\\infty^{\\text{merge}}(n) = T_\\infty^{\\text{merge}}(3n/4) + O(\\log n) = O(\\log^2 n) \\implies T_\\infty^{\\text{sort}}(n) = O(\\log^3 n)',
                  note: 'Binary search the median of the larger array inside the smaller array in O(log n) span, place it directly, and merge both sides in parallel (at least 1/4 of elements drop out per level).',
                },
                {
                  label: 'Parallel Co-Ranking / Block-Rank Merge (O(log n)-Span Merge → O(log² n) Sort)',
                  tex: 'T_\\infty^{\\text{merge}}(n) = O(\\log n) \\implies T_\\infty^{\\text{sort}}(n) = T_\\infty^{\\text{sort}}(n/2) + O(\\log n) = O(\\log^2 n)',
                  note: 'By computing co-ranks at O(n / log n) evenly spaced block boundaries in parallel (each binary-searching in O(log n) time) and merging O(log n)-sized blocks, merge span falls to O(log n) with O(n) work—giving O(log² n) sort span!',
                },
                {
                  label: 'Theoretical Optimum: Cole’s Pipelined Merge Sort (1988)',
                  tex: 'W(n) = \\Theta(n \\log n), \\qquad T_\\infty(n) = O(\\log n)',
                  note: 'Cole’s parallel merge sort pipelines partial lists upward across tree levels without waiting for children to finish, reaching the theoretical O(log n) comparison-sort span lower bound.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the progression of span <MathFormula tex="T_\infty(n)" /> as you fix each bottleneck:
              </p>
              <ul>
                <li>
                  <strong>Naive parallel merge sort:</strong> <MathFormula tex="T_\infty = \Theta(n)" /> (useless past
                  a handful of cores).
                </li>
                <li>
                  <strong>Recursive median-split <code>P-Merge</code> (Cormen et al.):</strong>{' '}
                  <MathFormula tex="T_\infty = O(\log^3 n)" />, work <MathFormula tex="\Theta(n \log n)" />.
                </li>
                <li>
                  <strong>Parallel rank / co-ranking block merge (or Batcher Bitonic Sort):</strong>{' '}
                  <MathFormula tex="T_\infty = O(\log^2 n)" />! Note that Batcher’s Bitonic Sort also achieves{' '}
                  <MathFormula tex="O(\log^2 n)" /> span, at the cost of <MathFormula tex="O(n \log^2 n)" /> work
                  (popular inside fixed-size Graphics Processing Unit (GPU) register/shared-memory tiles), whereas
                  co-ranking block merge keeps work at optimal <MathFormula tex="\Theta(n \log n)" />.
                </li>
                <li>
                  <strong>Cole (1988):</strong> <MathFormula tex="O(\log n)" /> span,{' '}
                  <MathFormula tex="\Theta(n \log n)" /> work—the gold standard in Parallel Random-Access Machine (PRAM)
                  theory, though high constant factors favor Sample Sort and Radix Sort on real cache hierarchies.
                </li>
              </ul>
            </>
          ),
          terms: ['Parallel Binary-Search Merge', 'Co-Ranking Merge'],
          references: [
            {
              label: 'Parallel Merge Sort',
              authors: 'Cole, R.',
              venue: 'SIAM Journal on Computing, 17(4), pp. 770–785',
              year: 1988,
              note: 'Proves O(log n) span with O(n log n) work on EREW PRAM via pipelined cascading merge.',
            },
          ],
        },
        {
          id: 'parallel-radix-and-sample-sort',
          title: 'Parallel Radix Sort & Sample Sort: Escaping Comparison-Merge Traffic',
          subtitle: 'Why production CPU & GPU sorters prefer 1-pass distribution or scan-based radix passes over merge trees',
          tag: 'Mechanism · Production Sorts',
          fragments: 2,
          takeaway:
            'Parallel Least Significant Digit (LSD) Radix Sort achieves O((w/b) log n) span via histogram + exclusive scan + scatter, while Sample Sort routes arbitrary keys in one cache-friendly scatter.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <RadixVsSampleSortSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Parallel Least Significant Digit (LSD) Radix Sort</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Group <MathFormula tex="w" />-bit integer keys into <MathFormula tex="b" />-bit digits (e.g.,{' '}
                      <MathFormula tex="b = 8 \implies 4" /> passes for 32-bit ints). Each pass builds per-thread{' '}
                      <MathFormula tex="2^b" /> histograms in Level-1 (L1) cache, runs an exclusive scan across the{' '}
                      <MathFormula tex="P \cdot 2^b" /> table, and scatters deterministically:{' '}
                      <MathFormula tex="W = O\!\left(\frac{w}{b}(n + P \cdot 2^b)\right)" />,{' '}
                      <MathFormula tex="T_\infty = O\!\left(\frac{w}{b}\log n\right)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Parallel Sample Sort (IPS⁴o / Distributed Sort)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Merge Sort repeatedly re-reads and re-writes all <MathFormula tex="n" /> keys across{' '}
                      <MathFormula tex="\log_2 P" /> Dynamic Random-Access Memory (DRAM) passes. Sample Sort picks{' '}
                      <MathFormula tex="s \cdot P" /> random samples (oversampling factor{' '}
                      <MathFormula tex="s = \Theta(\log n)" /> ensures balanced bucket sizes with high probability),
                      selects <MathFormula tex="P - 1" /> pivots, partitions once via scan offsets, and lets each core
                      run cache-resident Single Instruction, Multiple Data (SIMD) quicksort/mergesort locally!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>memory bandwidth</strong> and <strong>cache locality</strong> determine which sorter
                wins in production:
              </p>
              <ul>
                <li>
                  <strong>GPU (NVIDIA CUB <code>DeviceRadixSort</code>):</strong> Satish, Harris &amp; Garland (2009)
                  showed that 4-bit or 8-bit tile-local radix sort using on-chip shared memory coalesces global memory
                  scatters and avoids comparison branches entirely—sorting billions of 32-bit/64-bit keys per second.
                </li>
                <li>
                  <strong>Multi-core CPU (<code>ips4o</code> — In-Place Parallel Super Scalar Samplesort):</strong> Uses
                  a branchless binary tree of <MathFormula tex="2^k - 1" /> splitters stored in L1 cache and small
                  per-bucket buffers, finishing in roughly <MathFormula tex="1\text{–}2" /> DRAM passes instead of{' '}
                  <MathFormula tex="\log_2 P" /> merge passes.
                </li>
              </ul>
            </>
          ),
          terms: ['Parallel Radix Sort', 'Parallel Sample Sort'],
          references: [
            {
              label: 'Designing Efficient Sorting Algorithms for Manycore GPUs',
              authors: 'Satish, N., Harris, M., & Garland, M.',
              venue: 'IEEE International Symposium on Parallel & Distributed Processing (IPDPS), pp. 1–10',
              year: 2009,
              note: 'Establishes high-throughput split/scan-based GPU radix sort and merge-sort baselines.',
            },
            {
              label: 'A Comparison of Parallel Sorting Algorithms on the Connection Machine CM-2',
              authors: 'Blelloch, G. E., Leiserson, C. E., Maggs, B. M., Plaxton, C. G., Smith, S. J., & Zagha, M.',
              venue: 'ACM SPAA ’91, pp. 3–16',
              year: 1991,
              note: 'Classic empirical & theoretical comparison of bitonic, radix, and sample sort.',
            },
          ],
        },
        {
          id: 'check-parallel-sorting',
          title: 'Diagnostic Check: Parallel Merge Sort Span & Radix Scan',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          fragments: 0,
          takeaway:
            'A sequential root merge traps Merge Sort at Θ(n) span (Θ(log n) parallelism), whereas parallelizing the merge drops span to O(log² n) or O(log³ n).',
          visual: (
            <CheckQuestion
              scenario="An engineer parallelizes Merge Sort using fork/join so left = sort(A[0..n/2)) and right = sort(A[n/2..n)) run concurrently, then calls std::merge() (a standard two-pointer sequential loop) to combine them."
              prompt="On 64 CPU cores for n = 16,777,216 elements, why does speedup plateau around ~4x–6x instead of scaling toward 64x?"
              options={[
                {
                  id: 'a',
                  label: 'Recursive fork/join executes O(n²) total comparisons whenever n is a power of two',
                  detail: 'Work inflates quadratically when both halves run on separate cores.',
                },
                {
                  id: 'b',
                  label: 'Sequential std::merge() puts Θ(n) serial work on the critical path, giving T∞(n) = Θ(n) and Parallelism T₁/T∞ = Θ(log n)',
                  detail: 'The root merge runs on 1 core (50% of work) and its children run on 2 cores (25%), capping Amdahl/span speedup.',
                },
                {
                  id: 'c',
                  label: 'Two-pointer merge requires a Compare-and-Swap lock on every output element',
                  detail: 'Lock contention between the left and right recursive tasks serializes memory writes.',
                },
                {
                  id: 'd',
                  label: 'std::merge() violates associativity, forcing threads to re-sort after joining',
                  detail: 'Comparison sorting cannot be split recursively across threads without radix buckets.',
                },
              ]}
              correctId="b"
              explanation="With a sequential merge, T_∞(n) = T_∞(n/2) + Θ(n) = Θ(n). The final root merge of size n uses only 1 core, the level below uses at most 2 cores, and so on—yielding total parallelism T₁ / T_∞ = Θ(n log n) / Θ(n) = Θ(log n). Substituting parallel co-ranking merge drops merge span to O(log n) and sort span to O(log² n)."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the Work–Span model from Chapter 1 predicts this exact scaling wall before writing a
                single benchmark!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'fork-join-dags-and-chase-lev',
      number: '2.2.2',
      title: 'Fork–Join DAGs, Chase–Lev Work-Stealing & Task Coarsening',
      depth: 'internals',
      summary:
        'Model parallel executions as Fork–Join DAGs, prove the Blumofe–Leiserson work-stealing bound, trace the Chase–Lev circular deque under weak memory models, and derive task coarsening cutoffs.',
      prerequisites: ['Chapter 1 (Work & Span)', 'Section 2.2.1 (Recursive Parallel Divide-and-Conquer)'],
      terms: [
        'Fork–Join DAG',
        'Work-First Principle',
        'Chase–Lev Deque',
        'Last-Item Race (seq_cst Fence)',
        'Task Coarsening Cutoff (K)',
      ],
      slides: [
        {
          id: 'fork-join-dag-model',
          title: 'Fork–Join Directed Acyclic Graphs (DAGs) & The Work-First Principle',
          subtitle: 'Why randomized work-stealing achieves expected time T_P = T₁/P + O(T∞) with bounded O(P · S₁) stack space',
          tag: 'Internals · Work-Stealing Theory',
          fragments: 2,
          takeaway:
            'In a Fork–Join DAG, each worker executes its own spawns depth-first (LIFO) so steals only occur when a worker runs dry—bounding steals to O(P · T∞) and memory to O(P · S₁).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ForkJoinDagSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Blumofe–Leiserson &amp; ABP Theorem</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For any fully strict Fork–Join Directed Acyclic Graph (DAG) scheduled by{' '}
                      <MathFormula tex="P" /> workers stealing uniformly at random (Blumofe–Leiserson 1999;
                      Arora–Blumofe–Plaxton (ABP) 2001):
                      <MathFormula
                        tex="\mathbb{E}[T_P] = \frac{T_1}{P} + O(T_\infty), \qquad \text{Expected Steals} = O(P \cdot T_\infty)"
                        display
                      />
                      Crucially, stealing happens <em>only when a worker’s local deque is empty</em>—never on busy
                      spawns!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Work-First Principle &amp; Space Bound O(P · S₁)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Work-First Principle (Cilk):</strong> Move scheduling overhead onto the <em>steal</em>{' '}
                      path (infrequent, paid by idle thieves) and keep the local <em>spawn/return</em> path nearly as
                      cheap as a normal function call. Because each worker runs depth-first (Last-In, First-Out — LIFO),
                      active stack memory is bounded by <MathFormula tex="O(P \cdot S_1)" /> where{' '}
                      <MathFormula tex="S_1" /> is 1-core sequential stack depth (preventing breadth-first OOM!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why not push spawned tasks into a single shared First-In, First-Out (FIFO) thread-pool queue? Two fatal
                flaws:
              </p>
              <ol>
                <li>
                  <strong>Contention cliff:</strong> Every <code>spawn</code> and <code>pop</code> hits the same global
                  mutex or Compare-and-Swap (CAS) pointer, triggering cache-line bouncing across all{' '}
                  <MathFormula tex="P" /> cores.
                </li>
                <li>
                  <strong>Stack explosion:</strong> A breadth-first global FIFO queue expands all shallow levels of a
                  binary divide-and-conquer tree simultaneously—requiring <MathFormula tex="\Theta(n)" /> live task
                  frames in RAM instead of <MathFormula tex="O(P \log n)" />! Depth-first LIFO execution per worker
                  preserves serial space efficiency up to a factor of <MathFormula tex="P" />.
                </li>
              </ol>
            </>
          ),
          terms: ['Fork–Join DAG', 'Work-First Principle'],
          references: [
            {
              label: 'Scheduling Multithreaded Computations by Work Stealing',
              authors: 'Blumofe, R. D., & Leiserson, C. E.',
              venue: 'Journal of the ACM (JACM), 46(5), pp. 720–748',
              year: 1999,
              note: 'Proves E[T_P] = T_1/P + O(T_∞), O(P·T_∞) total steals, and O(P·S_1) space bound.',
            },
            {
              label: 'Thread Scheduling for Multiprogrammed Multiprocessors',
              authors: 'Arora, N. S., Blumofe, R. D., & Plaxton, C. G.',
              venue: 'Theory of Computing Systems, 34(2), pp. 115–144',
              year: 2001,
              note: 'Introduces the non-blocking ABP fixed-size work-stealing deque using CAS on top.',
            },
          ],
        },
        {
          id: 'chase-lev-deque-mechanics',
          title: 'The Chase–Lev Dynamic Circular Work-Stealing Deque',
          subtitle: 'Separating wait-free owner LIFO push/pop from thief FIFO steal—and why both ends cooperate',
          tag: 'Internals · Chase–Lev Deque',
          fragments: 3,
          takeaway:
            'Owner pushes/pops LIFO at bottom with zero CAS in the common case (hot L1 cache); thieves steal FIFO at top via CAS (stealing the largest subtree to minimize future steals).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ChaseLevDequeSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Owner LIFO (bottom): 0 CAS Fast Path</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Only the owning worker ever modifies <code>bottom</code>. <code>push()</code> writes{' '}
                      <code>buf[b &amp; mask]</code> and increments <code>bottom</code> with zero Compare-and-Swap (CAS).{' '}
                      <code>pop()</code> decrements <code>bottom</code>; if <code>top &lt; bottom</code>, it returns
                      immediately with zero CAS!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Thief FIFO (top): Steal Biggest Work
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In recursive trees, older tasks near <code>top</code> represent high-level subtrees (half the
                      remaining work!), whereas recent tasks near <code>bottom</code> are tiny leaves. Stealing FIFO
                      gives the thief a huge chunk of independent work, cutting future steals!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. Last-Item Race &amp; Dynamic Grow
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      When 1 item remains (<code>top == bottom</code> after owner decrements <code>bottom</code>), owner
                      and thief both execute <code>CAS(&amp;top, t, t + 1)</code>—at most one wins! If full, owner
                      allocates a <MathFormula tex="2\times" /> circular array (retiring old buffer safely).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Observe the brilliant physical synergy of the Chase–Lev deque:
              </p>
              <ul>
                <li>
                  <strong>Cache-line separation:</strong> Place <code>top</code> and <code>bottom</code> on separate
                  64-byte cache lines (<code>alignas(64)</code>). While the owner runs 1,000 local pushes and pops,{' '}
                  <code>bottom</code> stays Modified/Exclusive in the owner’s private Level-1 (L1) cache—never
                  invalidated unless an idle thief actually inspects the deque!
                </li>
                <li>
                  <strong>Circular index wrapping:</strong> Using power-of-2 capacity <MathFormula tex="C = 2^k" /> lets
                  monotonically increasing 64-bit counters <code>top</code> and <code>bottom</code> index via cheap
                  bitwise <code>&amp; (C - 1)</code> (avoiding modulo division and ABA wrap-around on indices for{' '}
                  <MathFormula tex="2^{64}" /> operations).
                </li>
              </ul>
            </>
          ),
          terms: ['Chase–Lev Deque', 'Last-Item Race (seq_cst Fence)'],
          references: [
            {
              label: 'Dynamic Circular Work-Stealing Deque',
              authors: 'Chase, D., & Lev, Y.',
              venue: 'ACM Symposium on Parallelism in Algorithms and Architectures (SPAA), pp. 21–28',
              year: 2005,
              note: 'Extends ABP fixed-size work-stealing deque to unbounded dynamic circular arrays.',
            },
          ],
        },
        {
          id: 'chase-lev-weak-memory-code',
          title: 'Chase–Lev Under Weak Memory: The Critical seq_cst Fence (Lê et al. 2013)',
          subtitle: 'Why omitting one sequential-consistency barrier between bottom store and top load causes lost/double-run tasks',
          tag: 'Internals · Memory Ordering',
          fragments: 0,
          takeaway:
            'In ws_pop(), storing bottom = b − 1 and loading top forms a Dekker store-load pattern; without atomic_thread_fence(memory_order_seq_cst), CPU store buffers let owner and thief both claim the final task.',
          visual: (
            <CodeWalkthrough
              title="Chase–Lev pop() & steal() with Proven C11 Memory Orderings (Lê et al. 2013)"
              filename="chase_lev_deque.c"
              language="c"
              code={`Task *ws_pop(Deque *q) {
    int64_t b = atomic_load_explicit(&q->bottom, memory_order_relaxed) - 1;
    RingBuf *buf = atomic_load_explicit(&q->array, memory_order_relaxed);
    atomic_store_explicit(&q->bottom, b, memory_order_relaxed);
    atomic_thread_fence(memory_order_seq_cst);   // CRITICAL: prevents store-load reorder!
    int64_t t = atomic_load_explicit(&q->top, memory_order_relaxed);

    if (t <= b) {
        Task *x = atomic_load_explicit(&buf->slots[b & buf->mask], memory_order_relaxed);
        if (t == b) { // Last-item race: resolve via CAS(&top, t, t + 1)
            if (!atomic_compare_exchange_strong_explicit(
                    &q->top, &t, t + 1, memory_order_seq_cst, memory_order_relaxed))
                x = NULL; // Thief won the CAS!
            atomic_store_explicit(&q->bottom, b + 1, memory_order_relaxed);
        }
        return x; // Fast path (t < b): ZERO CAS!
    } else {
        atomic_store_explicit(&q->bottom, b + 1, memory_order_relaxed);
        return NULL; // Empty
    }
}

Task *ws_steal(Deque *q) {
    int64_t t = atomic_load_explicit(&q->top, memory_order_acquire);
    atomic_thread_fence(memory_order_seq_cst);   // Synchronizes with owner's bottom store
    int64_t b = atomic_load_explicit(&q->bottom, memory_order_acquire);
    if (t >= b) return NULL;
    RingBuf *buf = atomic_load_explicit(&q->array, memory_order_consume);
    Task *x = atomic_load_explicit(&buf->slots[t & buf->mask], memory_order_relaxed);
    if (!atomic_compare_exchange_strong_explicit(
            &q->top, &t, t + 1, memory_order_seq_cst, memory_order_relaxed))
        return ABORT; // Lost race to another thief or owner's pop()
    return x;
}`}
              steps={[
                {
                  title: '1. Owner Decrements bottom & Issues seq_cst Fence',
                  lines: [2, 4, 5, 6],
                  tag: 'Dekker Store-Load',
                  explanation:
                    'Owner stores bottom = b−1 and then loads top. Even on x86 Total Store Order (TSO), a CPU store buffer delays visibility of stores after subsequent loads! Without the seq_cst fence (MFENCE on x86, DMB ISH on ARM64), owner could read stale top while thief simultaneously reads stale bottom—causing BOTH to grab the last task!',
                },
                {
                  title: '2. Wait-Free Fast Path (t < b) vs. Last-Item CAS (t == b)',
                  lines: [8, 9, 10, 11, 12, 13, 14, 15, 16],
                  tag: 'Zero-CAS Common Case',
                  explanation:
                    'Whenever t < b, at least one item strictly below bottom remains, so no thief can touch slot b. Owner returns x with zero CAS! Only when t == b (1 item left) does owner race thieves with CAS(&top, t, t + 1) and restore bottom = b + 1.',
                },
                {
                  title: '3. Thief Steal Ordering & Acquire–Release Handshake',
                  lines: [24, 25, 26, 28, 29, 30, 31],
                  tag: 'Thief Synchronization',
                  explanation:
                    'Thief loads top (acquire), fences seq_cst, and loads bottom (acquire) so it observes the task pointer written by push() (which used release on bottom). One CAS(&top, t, t + 1) atomically claims slot t.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                In 2013, Lê, Pop, Cohen &amp; Nappa proved the original 2005 Chase–Lev pseudocode subtle under C11/ARM/POWER
                weak memory models and formally verified this exact fence placement (used in Rust’s{' '}
                <code>crossbeam-deque</code> and Rayon).
              </p>
              <Callout kind="invariant" title="Why push() Does NOT Need seq_cst">
                Notice the asymmetry: <code>ws_push()</code> writes the task slot and executes{' '}
                <code>atomic_store_explicit(&amp;q-&gt;bottom, b + 1, memory_order_release)</code>—no{' '}
                <code>seq_cst</code> fence needed on push! Only <code>ws_pop()</code> (when shrinking the deque toward{' '}
                <code>top</code>) and <code>ws_steal()</code> pay the store-load barrier.
              </Callout>
            </>
          ),
          terms: ['Chase–Lev Deque', 'Last-Item Race (seq_cst Fence)'],
          references: [
            {
              label: 'Correct and Efficient Work-Stealing for Weak Memory Models',
              authors: 'Lê, N. M., Pop, A., Cohen, A., & Nappa, F.',
              venue: 'ACM SIGPLAN Symposium on Principles and Practice of Parallel Programming (PPoPP), pp. 69–80',
              year: 2013,
              note: 'Formal proof & C11/ARM/POWER benchmarks for the corrected Chase–Lev memory barriers.',
            },
          ],
        },
        {
          id: 'task-coarsening-granularity',
          title: 'Task Coarsening & Granularity Thresholds (K_cutoff)',
          subtitle: 'Choosing leaf cutoff K so spawn overhead stays < 5% while keeping enough leaves for P-core load balance',
          tag: 'Internals · Granularity Tuning',
          fragments: 0,
          takeaway:
            'Coarsening leaves below cutoff K reduces task-spawn overhead by K× while adding only O(K) to Span—pick K so T_seq(K) ≫ c_spawn AND N/K ≫ P.',
          visual: (
            <Derivation
              title="Deriving the Optimal Task Coarsening Cutoff K_cutoff (Problem Size N, Cores P)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Un-coarsened Fine-Grained Overheads (K = 1)',
                  tex: 'T_1^{\\text{fine}}(N) = N \\cdot t_{\\text{elem}} + N \\cdot c_{\\text{spawn}}',
                  note: 'If t_elem = 2 ns (an integer add or compare) and c_spawn = 40 ns (deque push/pop + closure frame), overhead dominates real work by 20x—making 16 cores SLOWER than 1 sequential core!',
                },
                {
                  label: 'Coarsened Leaf Cutoff (Sequential Loop for n ≤ K)',
                  tex: 'T_1(N, K) = N \\cdot t_{\\text{elem}} + \\frac{N}{K} \\cdot c_{\\text{spawn}}, \\qquad T_\\infty(N, K) = T_\\infty^{\\text{tree}}(N/K) + K \\cdot t_{\\text{elem}}',
                  note: 'Once subarray size drops to ≤ K, stop spawning and execute a tight sequential Single Instruction, Multiple Data (SIMD) loop. Spawn count collapses by factor K!',
                },
                {
                  label: 'Lower Bound on K (Amortize Spawn Overhead < ε)',
                  tex: '\\frac{c_{\\text{spawn}}}{K \\cdot t_{\\text{elem}}} \\le \\varepsilon \\implies K \\ge \\frac{c_{\\text{spawn}}}{\\varepsilon \\cdot t_{\\text{elem}}}',
                  note: 'Target ε ≤ 0.05 (≤ 5% scheduling tax): for c_spawn = 40 ns and t_elem = 2 ns, K ≥ 40 / (0.05 × 2) = 400 elements (~10–50 microseconds per leaf in practice).',
                },
                {
                  label: 'Upper Bound on K (Preserve Parallel Slack ≥ 8P)',
                  tex: '\\frac{N}{K} \\ge 8P \\implies K \\le \\frac{N}{8P}',
                  note: 'Having at least ~8P–16P leaf tasks lets work-stealing smooth over OS jitter and uneven work (e.g., for N = 1M, P = 16, choose K ∈ [512, 4096]).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Real-world runtimes automate or expose coarsening explicitly:
              </p>
              <ul>
                <li>
                  <strong>Rayon (Rust):</strong> Uses <code>with_min_len(K)</code> / adaptive splitting so small slices
                  execute via tight iterator loops without allocating closures on the deque.
                </li>
                <li>
                  <strong>Intel oneAPI Threading Building Blocks (oneTBB) <code>auto_partitioner</code>:</strong> Starts
                  with a small multiple of <MathFormula tex="P" /> chunks and{' '}
                  <strong>splits a chunk only on demand when an idle thief actually steals</strong>—achieving zero
                  excess task creation when all cores are busy, yet splitting dynamically when load imbalance appears!
                </li>
              </ul>
            </>
          ),
          terms: ['Task Coarsening Cutoff (K)'],
        },
      ],
    },
    {
      id: 'parallel-primitives-sota-and-lab',
      number: '2.2.3',
      title: 'Production Work-Stealing Runtimes, Interactive Lab & Diagnostics',
      depth: 'sota',
      summary:
        'Compare modern production schedulers (Rust Rayon, Go GMP, Tokio, oneTBB), experiment interactively in ParallelPrefixSortLab, and verify mastery via diagnostic check.',
      prerequisites: ['Section 2.1 (Blelloch Scan & Compaction)', 'Section 2.2.2 (Chase–Lev & Coarsening)'],
      terms: [
        'Rayon Work-Stealing',
        'Go GMP Scheduler',
        'Steal-Half Policy',
        'Lazy Demand Splitting (oneTBB)',
      ],
      slides: [
        {
          id: 'production-work-stealing-sota',
          title: 'State of the Art (SOTA) Work-Stealing Schedulers & Latency Scale',
          subtitle: 'How Rayon, Go Goroutine–Machine–Processor (GMP), Tokio, and oneTBB adapt Chase–Lev for production fleets',
          tag: 'SOTA · Production Runtimes',
          fragments: 3,
          takeaway:
            'Production schedulers pair LIFO fast-paths with steal-half batching (Go/Tokio) or lazy thief-driven splitting (oneTBB) while bounding coarsening overhead well below microsecond thresholds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Representative Task Scheduling & Stealing Latency Scales (Log₁₀ Nanoseconds)"
                defaultScale="log"
                items={[
                  {
                    label: 'L1 Vector Add (1 elem, SIMD)',
                    sublabel: 'Pure compute baseline without spawn',
                    value: 1,
                    displayValue: '~0.5–1 ns',
                    tone: 'ok',
                  },
                  {
                    label: 'Owner Chase–Lev LIFO Push/Pop',
                    sublabel: '0 CAS fast path in L1 cache',
                    value: 6,
                    displayValue: '~5–8 ns',
                    tone: 'accent',
                  },
                  {
                    label: 'Go runnext / Tokio LIFO Slot',
                    sublabel: '1-slot local fast-path bypassing ring',
                    value: 15,
                    displayValue: '~15–25 ns',
                    tone: 'teal',
                  },
                  {
                    label: 'Cross-Core CAS Steal (Same Socket)',
                    sublabel: 'Cache-line transfer + seq_cst fence',
                    value: 120,
                    displayValue: '~90–150 ns',
                    tone: 'purple',
                  },
                  {
                    label: 'Recommended Coarsened Leaf Task',
                    sublabel: 'Amortizes spawn/steal tax < 1%',
                    value: 20000,
                    displayValue: '~10–50 µs',
                    tone: 'ok',
                  },
                ]}
                footnote="Orders of magnitude matter: a 100 ns cross-core steal is negligible for a 20 µs coarsened leaf, but catastrophic for a 1 ns un-coarsened add."
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Rust Rayon (Chase–Lev)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Uses <code>crossbeam-deque</code> (Lê et al. 2013 Chase–Lev). <code>rayon::join</code> pushes
                      the right closure onto the local deque and executes the left closure inline; idle workers sleep
                      after exponential spin-backoff.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Go GMP &amp; Tokio (Steal-Half)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Go’s Goroutine–Machine–Processor (GMP) and Rust Tokio use fixed 256-slot local queues + a 1-slot
                      LIFO <code>runnext</code> bypass. Thieves steal <strong>half</strong> (<code>n / 2</code>) of a
                      victim’s queue in one CAS batch to amortize steals across producer bursts!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Intel oneTBB (Lazy Splitting)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>tbb::auto_partitioner</code> keeps large iteration ranges unsplit while all workers are
                      busy, splitting a range only when an idle thief signals a steal—zero manual tuning of{' '}
                      <MathFormula tex="K" /> needed in most loops!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice an important Non-Uniform Memory Access (NUMA) nuance in production: stealing across CPU sockets
                (e.g., Socket 0 stealing from Socket 1) incurs ~2–3× higher interconnect latency and pulls cold memory
                pages across UPI/Infinity Fabric. Modern runtimes (such as oneTBB arenas and NUMA-aware schedulers) bias
                random victim selection toward sibling cores sharing the same Last-Level Cache (LLC) before probing remote
                sockets.
              </p>
              <Callout kind="production" title="Observing Work-Stealing Imbalance in Production">
                Use <code>GODEBUG=schedtrace=1000</code> in Go to inspect per-P local runqueue lengths (<code>runqueue=...</code>)
                and global queue spillovers, <code>tokio-console</code> for Rust async task poll durations (spotting
                un-coarsened blocking work starving Tokio workers), and Linux <code>perf stat -e context-switches,cache-misses</code>{' '}
                to verify whether overly fine tasks are thrashing deque cache lines.
              </Callout>
            </>
          ),
          terms: ['Rayon Work-Stealing', 'Go GMP Scheduler', 'Steal-Half Policy', 'Lazy Demand Splitting (oneTBB)'],
        },
        {
          id: 'lab-parallel-prefix-sort',
          title: 'Interactive Trace Lab: Scan, Compaction, Merge & Chase–Lev',
          subtitle: 'Predict → Observe → Explain (POE) across all four Chapter 2 parallel mechanisms',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Blelloch scan, stream compaction, parallel merge, and Chase–Lev work-stealing all trade extra synchronization against Work-efficiency and Span.',
          visual: <ParallelPrefixSortLab />,
          notes: (
            <>
              <p>
                Step through all 4 presets in <strong>Predict → Observe → Explain (POE)</strong> order:
              </p>
              <ol>
                <li>
                  <strong>Blelloch Scan:</strong> Predict the exclusive prefix at index 5, then watch Up-Sweep reduce and
                  Down-Sweep swap+add distribute sums in <MathFormula tex="2\log_2 N" /> steps.
                </li>
                <li>
                  <strong>Stream Compaction:</strong> Trace how predicate flags + exclusive scan compute collision-free
                  scatter slots without a single atomic counter.
                </li>
                <li>
                  <strong>Parallel Merge:</strong> See how binary-search splitting on sorted arrays decouples sub-merges
                  across cores to escape the <MathFormula tex="\Theta(n)" /> sequential merge bottleneck.
                </li>
                <li>
                  <strong>Chase–Lev &amp; Coarsening:</strong> Observe owner LIFO (<code>bottom</code>, 0 CAS) vs. thief
                  FIFO (<code>top</code>, 1 CAS), and toggle granularity <MathFormula tex="K" /> to see spawn overhead
                  vs. core starvation!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-chase-lev-and-coarsening',
          title: 'Diagnostic Check: Chase–Lev Ordering & Task Coarsening',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.3',
          fragments: 0,
          takeaway:
            'Chase–Lev uses LIFO owner pop (wait-free except last-item CAS + seq_cst fence) and FIFO thief steal, while coarsening cutoff K keeps T_seq(K) ≫ c_spawn and N/K ≫ P.',
          visual: (
            <CheckQuestion
              scenario="In a C++ Chase–Lev work-stealing runtime, an engineer removes the atomic_thread_fence(memory_order_seq_cst) in ws_pop() thinking 'x86 TSO never reorders loads and stores' and sets leaf cutoff K = 1 for a 10M-element parallel sum."
              prompt="Which TWO failures occur—one in correctness and one in performance?"
              options={[
                {
                  id: 'a',
                  label: 'Thieves steal LIFO tasks from bottom causing stack overflow; K = 1 increases critical-path span to Θ(n)',
                  detail: 'Removing the fence reverses FIFO to LIFO while K = 1 serializes the recursion tree.',
                },
                {
                  id: 'b',
                  label: 'ws_push() deadlocks on an internal mutex; K = 1 leaves P − 1 cores completely idle',
                  detail: 'Un-coarsened leaves create too few tasks for thieves to steal.',
                },
                {
                  id: 'c',
                  label: 'The circular ring buffer overflows on the first steal; K = 1 turns Blelloch work into Θ(n log n)',
                  detail: 'Missing seq_cst disables dynamic array resizing.',
                },
                {
                  id: 'd',
                  label: 'Store-load reordering lets owner pop() and thief steal() BOTH claim the last task; K = 1 makes spawn overhead dwarf 1-element work',
                  detail: 'Even x86 TSO allows StoreLoad reordering via store buffers; K = 1 creates 10M task frames (~20x slowdown).',
                },
              ]}
              correctId="d"
              explanation="Even x86 Total Store Order (TSO) buffers stores before subsequent loads (Dekker StoreLoad reordering): without the seq_cst fence between storing bottom = b − 1 and loading top in ws_pop(), owner can read stale top while an idle thief simultaneously reads stale bottom—causing BOTH workers to execute the same final task! Meanwhile, setting cutoff K = 1 spawns 10M closures (~40 ns each) for ~1 ns integer adds, blowing up Work T₁ by ~20x–40x."
            />
          ),
          notes: (
            <>
              <p>
                Every single piece of Chapter 2 ties together here: <strong>Work–Span bounds</strong> tell us when an
                algorithm scales (Blelloch vs. Hillis–Steele, Parallel Merge vs. Sequential Merge),{' '}
                <strong>lock-free scan/scatter</strong> eliminates contention in data-parallel kernels, and{' '}
                <strong>Chase–Lev + coarsening</strong> turns theoretical Fork–Join DAGs into fast production schedules.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
