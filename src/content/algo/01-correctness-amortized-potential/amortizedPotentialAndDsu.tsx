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
import { AmortizedPotentialLab } from './labs/AmortizedPotentialLab';

function ThreeAmortizedMethodsSvg() {
  const cols = [
    {
      title: '1. Aggregate Method',
      formula: 'c_hat = (1/m) * Sum(c_i)',
      tone: 'accent' as const,
      line1: 'Bound total cost T(m) of',
      line2: 'any m-op sequence directly,',
      line3: 'then divide equally by m.',
    },
    {
      title: '2. Accounting (Banker)',
      formula: 'Sum(c_hat_i) >= Sum(c_i)',
      tone: 'purple' as const,
      line1: 'Overcharge cheap ops to',
      line2: 'store prepaid credits on',
      line3: 'items; credit never < 0.',
    },
    {
      title: '3. Potential Method (Phi)',
      formula: 'c_hat_i = c_i + Phi_i - Phi_{i-1}',
      tone: 'ok' as const,
      line1: 'Attach potential Phi(D_i) to',
      line2: 'entire state; telescoping',
      line3: 'cancels internal terms!',
    },
  ];

  return (
    <svg
      viewBox="0 0 840 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Aggregate, Accounting, and Potential methods proving sum of actual costs is bounded by sum of amortized costs"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="192"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Three Equivalent Lenses on Amortized Complexity (Tarjan, 1985)
      </text>

      {cols.map((col, idx) => {
        const x = 24 + idx * 268;
        const color = `var(--${col.tone})`;
        const soft = `var(--${col.tone}-soft)`;
        const border = `var(--${col.tone}-border)`;
        return (
          <g key={col.title} transform={`translate(${x}, 46)`}>
            <rect x="0" y="0" width="254" height="114" rx="8" fill={soft} stroke={border} strokeWidth="1.5" />
            <text x="14" y="22" fontSize="11.5" fontWeight="700" fill={color}>
              {col.title}
            </text>
            <rect x="12" y="31" width="230" height="22" rx="4" fill="var(--bg-elevated)" stroke={border} />
            <text x="127" y="46" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
              {col.formula}
            </text>
            <text x="14" y="72" fontSize="10" fill="var(--text-secondary)">
              {col.line1}
            </text>
            <text x="14" y="88" fontSize="10" fill="var(--text-secondary)">
              {col.line2}
            </text>
            <text x="14" y="104" fontSize="10" fill="var(--text-secondary)">
              {col.line3}
            </text>
          </g>
        );
      })}

      <text x="420" y="185" textAnchor="middle" fontSize="10.4" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Telescoping Invariant: Sum(c_hat_i) = Sum(c_i) + Phi_m - Phi_0  =&gt;  Phi_m &gt;= Phi_0 guarantees Sum(c_i) &lt;= Sum(c_hat_i)
      </text>
    </svg>
  );
}

function UnionFindForestSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of naive Disjoint-Set Union forming a linear chain of depth n versus Union-by-Rank plus Path Compression flattening trees to near-constant depth"
    >
      <defs>
        <marker id="algo01-uf-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="algo01-uf-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Disjoint-Set Union (DSU): Naive Chain vs. Union-by-Rank + Path Compression
      </text>

      {/* Left: Naive Union Chain */}
      <rect x="24" y="46" width="380" height="148" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="40" y="68" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Naive Union (Arbitrary Root Attachment) -&gt; O(n) Find
      </text>
      {[0, 1, 2, 3].map((id, i) => {
        const cx = 74 + i * 92;
        const cy = 122;
        return (
          <g key={`bad-${id}`}>
            {i > 0 && (
              <line
                x1={cx - 26}
                y1={cy}
                x2={cx - 66}
                y2={cy}
                stroke="var(--danger)"
                strokeWidth="1.8"
                markerEnd="url(#algo01-uf-bad)"
              />
            )}
            <rect x={cx - 26} y={cy - 20} width="52" height="40" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
            <text x={cx} y={cy + 5} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {id}
            </text>
          </g>
        );
      })}
      <text x="214" y="176" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Adversarial union(0,1), union(1,2)... builds height n - 1
      </text>

      {/* Right: Union-by-Rank + Path Compression */}
      <rect x="424" y="46" width="392" height="148" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="440" y="68" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Union-by-Rank + Path Compression -&gt; O(alpha(n))
      </text>

      {/* Root at top */}
      <rect x="590" y="82" width="64" height="32" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="622" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        root 0
      </text>

      {/* 3 flattened children */}
      {[1, 2, 3].map((child, idx) => {
        const cx = 486 + idx * 136;
        const cy = 148;
        return (
          <g key={`good-${child}`}>
            <line
              x1={cx}
              y1={cy - 16}
              x2={622 + (idx - 1) * 16}
              y2={114}
              stroke="var(--ok)"
              strokeWidth="1.8"
              markerEnd="url(#algo01-uf-ok)"
            />
            <rect x={cx - 32} y={cy - 16} width="64" height="32" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
            <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              node {child}
            </text>
          </g>
        );
      })}
      <text x="620" y="185" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        find(3) rewires all visited nodes straight to root 0
      </text>
    </svg>
  );
}

function TailLatencyVsDeamortizedSvg() {
  return (
    <svg
      viewBox="0 0 840 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of stop-the-world amortized resizing causing a p99 tail latency spike versus incremental dual-table de-amortization keeping every operation O(1) worst-case"
    >
      <rect x="10" y="8" width="820" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Amortized O(1) vs. Worst-Case O(1): Eliminating 99th-Percentile (p99) Tail Spikes
      </text>

      {/* Left: Stop-the-world spike */}
      <rect x="24" y="46" width="386" height="144" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="40" y="68" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        A. Standard Amortized O(1) (Stop-the-World Rehash)
      </text>
      <line x1="48" y1="158" x2="390" y2="158" stroke="var(--border-strong)" strokeWidth="1.3" />
      {[12, 12, 12, 12, 74, 12, 12, 12].map((h, i) => (
        <rect
          key={`spk-${i}`}
          x={58 + i * 40}
          y={158 - h}
          width="24"
          height={h}
          rx="3"
          fill={h > 20 ? 'var(--danger)' : 'var(--accent)'}
        />
      ))}
      <text x="230" y="92" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        O(n) pause stalls 1 lucky request!
      </text>
      <text x="217" y="178" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Mean latency low, but p99/p99.9 spikes break tight latency targets
      </text>

      {/* Right: Incremental De-amortization */}
      <rect x="430" y="46" width="386" height="144" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="446" y="68" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. De-Amortized Worst-Case O(1) (Redis Dual-Dict)
      </text>
      <line x1="454" y1="158" x2="796" y2="158" stroke="var(--border-strong)" strokeWidth="1.3" />
      {[18, 18, 18, 18, 18, 18, 18, 18].map((h, i) => (
        <rect
          key={`flat-${i}`}
          x={464 + i * 40}
          y={158 - h}
          width="24"
          height={h}
          rx="3"
          fill="var(--ok)"
        />
      ))}
      <text x="623" y="114" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Migrate k = 1..2 buckets per lookup/insert
      </text>
      <text x="623" y="178" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Old + New table coexist until empty =&gt; bounded O(1)
      </text>
    </svg>
  );
}

export const amortizedPotentialAndDsuTopic: Topic = {
  id: 'amortized-potential-and-dsu',
  number: '2.2',
  title: 'Amortized Analysis, Potential Functions & Disjoint-Set Union',
  summary:
    'Master Aggregate, Accounting, and Potential (Phi) proofs for dynamic array resizing and Disjoint-Set Union, then bridge amortized theory to production tail-latency engineering.',
  status: 'ready',
  sections: [
    {
      id: 'amortized-methods-and-resizing',
      number: '2.2.1',
      title: 'The Three Amortized Methods & Dynamic Array Resizing',
      depth: 'mechanism',
      summary:
        'Prove O(1) amortized bounds with Aggregate, Accounting, and Potential (Phi) functions, trace dynamic array resizing and shrink thrashing, and derive the golden-ratio reuse bound.',
      prerequisites: ['Section 2.1.1 (Amortized Cost Models)'],
      terms: [
        'Aggregate Method',
        'Accounting Method',
        'Potential Method',
        'Shrink Thrashing',
        'Golden Ratio Growth',
      ],
      slides: [
        {
          id: 'three-amortized-methods',
          title: 'Aggregate, Accounting & Potential Methods (Phi_i)',
          subtitle: 'Three equivalent proof strategies showing sum(c_i) <= sum(c_hat_i) for every valid sequence',
          tag: 'Mechanism · Amortized Proofs',
          fragments: 3,
          takeaway:
            'Whenever a state potential satisfies Phi(D_i) >= Phi(D_0), the telescoping identity guarantees total actual work never exceeds total amortized charges.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ThreeAmortizedMethodsSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Aggregate Method</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Sum the cost of all <MathFormula tex="m" /> operations globally and divide by <MathFormula tex="m" />.
                      Great when every operation has the same amortized bound (e.g., binary counter increments costing{' '}
                      <MathFormula tex="\le 2m" /> bit flips).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Accounting (Banker’s) Method
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Assign different amortized fees <MathFormula tex="\hat{c}_i" /> per op type and store surplus{' '}
                      <MathFormula tex="\hat{c}_i - c_i" /> on specific elements as prepaid credit that never goes
                      negative.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Potential Method (<MathFormula tex="\Phi_i" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Define potential <MathFormula tex="\Phi(D_i) \ge \Phi(D_0)" /> over the whole structure. Expensive
                      operations release stored energy (<MathFormula tex="\Delta\Phi &lt; 0" />) so{' '}
                      <MathFormula tex="\hat{c}_i = c_i + \Phi_i - \Phi_{i-1}" /> stays <MathFormula tex="O(1)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did Robert Tarjan (1985) formalize the <strong>Potential Method</strong>? Because on tree and graph
                structures (like Splay Trees, Fibonacci Heaps, and Disjoint-Set Union), tracking local coins on
                individual objects becomes messy when pointers rewire globally—whereas a single scalar potential{' '}
                <MathFormula tex="\Phi(D_i)" /> cleanly telescopes across all <MathFormula tex="m" /> steps:
              </p>
              <MathFormula
                tex="\sum_{i=1}^{m} \hat{c}_i = \sum_{i=1}^{m} \bigl(c_i + \Phi_i - \Phi_{i-1}\bigr) = \Bigl(\sum_{i=1}^{m} c_i\Bigr) + \Phi_m - \Phi_0."
                display
              />
              <p>
                As long as <MathFormula tex="\Phi_m \ge \Phi_0" /> holds for every reachable state,{' '}
                <MathFormula tex="\sum c_i \le \sum \hat{c}_i" /> is airtight.
              </p>
            </>
          ),
          terms: ['Aggregate Method', 'Accounting Method', 'Potential Method'],
          references: [
            {
              label: 'Amortized Computational Complexity',
              authors: 'Tarjan, R. E.',
              venue: 'SIAM Journal on Algebraic and Discrete Methods, 6(2), pp. 306–318',
              year: 1985,
            },
          ],
        },
        {
          id: 'dynamic-array-potential-trace',
          title: 'Dynamic Array Doubling & Shrinking: Tracing Potential Phi_i',
          subtitle: 'Watch Phi_i = |2*size - cap| absorb O(n) resizes and prevent pop() thrashing',
          tag: 'Mechanism · State Trace',
          takeaway:
            'Setting Phi_i = |2s_i - c_i| with 2x grow at s = c and 1/2 shrink at s = c/4 keeps every push and pop at c_hat <= 3.',
          visual: (
            <StateTrace
              title="Dynamic Array Trace Under Phi = |2s - c| (Grow 2x at s=c, Shrink 1/2 at s=c/4)"
              columns={['Operation / Metric', 'State & Cost', 'Potential Balance']}
              steps={[
                {
                  label: 'Init -> push(A)',
                  summary: 'Empty buffer (s=0, c=0) allocates 1 slot and writes A.',
                  state: {
                    'size s / cap c': 's = 1, c = 1',
                    'actual cost c_i': '1 (alloc + write A)',
                    'Phi_before -> Phi_after': '0 -> |2(1)-1| = 1',
                    'amortized c_hat': '1 + (1 - 0) = 2',
                  },
                },
                {
                  label: 'push(B) [1->2]',
                  summary: 'Full at s=1, c=1: doubles capacity to 2, copies A, writes B.',
                  state: {
                    'size s / cap c': 's = 2, c = 2',
                    'actual cost c_i': '2 (copy A + write B)',
                    'Phi_before -> Phi_after': '1 -> |2(2)-2| = 2',
                    'amortized c_hat': '2 + (2 - 1) = 3',
                  },
                },
                {
                  label: 'push(C) [2->4]',
                  summary: 'Full at s=2, c=2: doubles capacity to 4, copies A,B, writes C.',
                  state: {
                    'size s / cap c': 's = 3, c = 4',
                    'actual cost c_i': '3 (copy 2 + write C)',
                    'Phi_before -> Phi_after': '2 -> |2(3)-4| = 2',
                    'amortized c_hat': '3 + (2 - 2) = 3',
                  },
                },
                {
                  label: 'push(D) [3->4]',
                  summary: 'Fits in free slot 3! Actual cost is 1, Phi rises from 2 to 4.',
                  status: 'ok',
                  state: {
                    'size s / cap c': 's = 4, c = 4',
                    'actual cost c_i': '1 (write D)',
                    'Phi_before -> Phi_after': '2 -> |2(4)-4| = 4',
                    'amortized c_hat': '1 + (4 - 2) = 3',
                  },
                },
                {
                  label: 'push(E) [4->8]',
                  summary: 'Doubles 4 -> 8 (cost 5), while Phi drops 4 -> |10-8| = 2 (Delta = -2)!',
                  status: 'ok',
                  state: {
                    'size s / cap c': 's = 5, c = 8',
                    'actual cost c_i': '5 (copy 4 + write E)',
                    'Phi_before -> Phi_after': '4 -> 2 (releases 2)',
                    'amortized c_hat': '5 + (2 - 4) = 3',
                  },
                },
                {
                  label: 'pop() at c/2 vs c/4',
                  summary: 'At s=4, c=8 (half full), c/4 rule does NOT shrink! Wait until s=2, c=8 so Phi = |4-8| = 4 pays the 2-item shrink copy.',
                  status: 'fault',
                  state: {
                    'size s / cap c': 's = 4, c = 8 (stay!)',
                    'actual cost c_i': '1 (pop E) [vs 5 if naive c/2 shrink]',
                    'Phi_before -> Phi_after': '2 -> |2(4)-8| = 0',
                    'amortized c_hat': '1 + (0 - 2) = -1 <= 3',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why <MathFormula tex="\Phi_i = |2s_i - c_i|" /> is so clean when supporting both{' '}
                <code>push()</code> and <code>pop()</code>:
              </p>
              <ul>
                <li>
                  Above half capacity (<MathFormula tex="s_i \ge c_i / 2" />), <MathFormula tex="\Phi_i = 2s_i - c_i" />{' '}
                  climbs toward <MathFormula tex="c_i" /> as the array fills, reaching <MathFormula tex="c_i" /> right
                  before doubling.
                </li>
                <li>
                  Below half capacity (<MathFormula tex="s_i &lt; c_i / 2" />), <MathFormula tex="\Phi_i = c_i - 2s_i" />{' '}
                  climbs toward <MathFormula tex="c_i / 2" /> as the array empties, reaching <MathFormula tex="c_i / 2" />{' '}
                  right at <MathFormula tex="s_i = c_i / 4" />—which pays for copying all <MathFormula tex="c_i / 4" />{' '}
                  remaining elements into a <MathFormula tex="c_i / 2" /> buffer and leaves{' '}
                  <MathFormula tex="\Phi_{after} = |2(c_i/4) - c_i/2| = 0" />!
                </li>
              </ul>
            </>
          ),
          terms: ['Shrink Thrashing'],
        },
        {
          id: 'growth-factor-golden-ratio',
          title: 'Derivation: Why Growth Factors r < phi (~1.618) Enable Memory Reuse',
          subtitle: 'Comparing 2x growth (libstdc++ std::vector) vs. 1.5x growth (folly::fbvector) allocator fragmentation',
          tag: 'Mechanism · Growth Factor Derivation',
          takeaway:
            'With 2x growth, every new block exceeds the sum of ALL prior freed blocks combined; choosing 1 < r < phi = (1 + sqrt(5))/2 lets the allocator coalesce prior buffers.',
          visual: (
            <Derivation
              title="Allocator Coalescing Condition for Geometric Growth Factor r"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Allocation History Under Growth Factor r > 1',
                  tex: 'C_0 = 1,\\; C_1 = r,\\; C_2 = r^2,\\; \\dots,\\; C_k = r^k',
                  note: 'Suppose every prior contiguous allocation C_0 .. C_{k-1} is freed adjacent to each other as the array grows.',
                },
                {
                  label: 'Why r = 2 Never Reuses Prior Freed Blocks',
                  tex: '\\sum_{j=0}^{k-1} 2^j = 2^k - 1 < 2^k = C_k',
                  note: 'Even if the memory allocator coalesces ALL k previous blocks into one contiguous hole, 2^k - 1 is always at least 1 unit too small for 2^k!',
                },
                {
                  label: 'Reuse Inequality: Sum of Last (k) Blocks >= Next Block',
                  tex: '\\sum_{j=0}^{k-1} r^j = \\frac{r^k - 1}{r - 1} \\ge r^k \\quad (\\text{for } k \\ge 2 \\text{ asymptotically: } r^2 - r - 1 \\le 0)',
                  note: 'Taking k -> infinity (or requiring C_{k-2} + C_{k-1} >= C_k for immediate 2-block reuse): 1 + r >= r^2.',
                },
                {
                  label: 'Golden Ratio Upper Bound phi = (1 + sqrt(5)) / 2',
                  tex: 'r^2 - r - 1 < 0 \\implies 1 < r < \\varphi \\approx 1.618',
                  note: 'Choosing r = 1.5 (e.g., Facebook folly::fbvector, MSVC vector) satisfies 1.5^2 = 2.25 < 1 + 1.5 = 2.5, letting the allocator reuse freed memory holes!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Real memory allocators (<code>jemalloc</code>, <code>tcmalloc</code>, <code>glibc ptmalloc</code>)
                place adjacent freed blocks back onto free lists. With <MathFormula tex="2\times" /> growth (used by
                GCC <code>libstdc++</code> <code>std::vector</code> and Rust <code>Vec</code>), the new buffer is
                strictly larger than the sum of all prior buffers combined, preventing immediate address reuse in
                arena/bump scenarios.
              </p>
              <Callout kind="production" title="2x vs. 1.5x Engineering Trade-Off">
                <MathFormula tex="2\times" /> minimizes copy count (<MathFormula tex="\approx 2n" /> total copies vs.{' '}
                <MathFormula tex="\approx 3n" /> for <MathFormula tex="1.5\times" />) and keeps capacity power-of-two
                aligned; <MathFormula tex="1.5\times" /> caps wasted slack at 33% instead of 50% and enables coalesced
                buffer reuse below <MathFormula tex="\varphi \approx 1.618" />.
              </Callout>
            </>
          ),
          terms: ['Golden Ratio Growth'],
        },
        {
          id: 'check-potential-and-shrinking',
          title: 'Diagnostic Check: Potential Functions & Shrink Thresholds',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.2.1',
          takeaway:
            'A potential function must cover expensive rebuild costs via negative Delta Phi, which fails if shrink triggers at s = c/2 with zero buffered credits.',
          visual: (
            <CheckQuestion
              scenario="An engineer implements a dynamic array that doubles capacity (c -> 2c) when s == c, and halves capacity (c -> c/2) whenever s <= c/2. Starting from s = 8, c = 8, an adversary performs alternating push() and pop() calls."
              prompt="Why does the amortized O(1) guarantee collapse—and what change restores O(1) amortized push/pop?"
              options={[
                {
                  id: 'a',
                  label: 'Shrink triggers with Phi = 0 at s = c/2; wait until s <= c/4',
                  detail: 'Shrinking at c/4 accumulates c/2 potential credits to pay copies.',
                },
                {
                  id: 'b',
                  label: 'Doubling copies too many items; switch growth to factor 1.5x',
                  detail: 'Growth below the golden ratio eliminates all pop copy overhead.',
                },
                {
                  id: 'c',
                  label: 'Potential Phi = 2s - c becomes negative; start Phi_0 at n',
                  detail: 'Initializing potential at capacity n bounds every shrink to O(1).',
                },
                {
                  id: 'd',
                  label: 'Amortized analysis assumes random ops; adversarial ops break it',
                  detail: 'Dynamic arrays only achieve O(1) expected time on random inputs.',
                },
              ]}
              correctId="a"
              explanation="At s = c, push() doubles capacity to 2c, leaving the array half full (s = c_new / 2) where Phi = |2s - c_new| = 0. If pop() immediately shrinks at s <= c/2, there is zero potential credit stored to pay the c/2 copy, causing Theta(n) thrashing on alternating push/pop. Deferring shrink until s <= c/4 allows Phi = |2s - c| to climb back to c/2 before shrinking."
            />
          ),
          notes: (
            <>
              <p>
                Option D states a common misconception: amortized <MathFormula tex="O(1)" /> is a <em>worst-case</em>{' '}
                adversarial guarantee over sequences, not a probabilistic average-case assumption—when the shrink
                threshold is fixed to <MathFormula tex="s \le c/4" />!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'disjoint-set-union-and-inverse-ackermann',
      number: '2.2.2',
      title: 'Disjoint-Set Union (Union–Find): Rank, Path Compression & alpha(n)',
      depth: 'internals',
      summary:
        'Bound forest height with Union-by-Rank, flatten lookup paths with iterative Path Compression, inspect cache-compact C internals, and grasp the inverse Ackermann alpha(n) bound.',
      prerequisites: ['Section 2.2.1 (Potential Method)'],
      terms: [
        'Disjoint-Set Union (DSU)',
        'Union-by-Rank',
        'Path Compression',
        'Inverse Ackermann Function',
      ],
      slides: [
        {
          id: 'dsu-rank-and-path-compression',
          title: 'Disjoint-Set Union (DSU): Union-by-Rank & Path Compression',
          subtitle: 'Turning O(n) skewed pointer chains into near-constant O(alpha(n)) inverse Ackermann lookups',
          tag: 'Internals · Disjoint-Set Union',
          fragments: 2,
          takeaway:
            'Union-by-Rank caps tree height at floor(log2 n), while Path Compression rewires every visited node straight to its root so future finds run in O(1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <UnionFindForestSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Union-by-Rank Invariant (<MathFormula tex="\le \lfloor \log_2 n \rfloor" />)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Always attach the smaller-rank root under the larger-rank root; increment rank by 1{' '}
                      <em>only on a tie</em>. By induction, any root of rank <MathFormula tex="r" /> has at least{' '}
                      <MathFormula tex="2^r" /> nodes, forcing <MathFormula tex="r \le \lfloor \log_2 n \rfloor" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Path Compression (Self-Flattening)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      During <code>find(x)</code>, once root <MathFormula tex="R" /> is found, set{' '}
                      <code>parent[v] = R</code> for every node <MathFormula tex="v" /> along the path. Note:{' '}
                      <code>rank[R]</code> becomes an <em>upper bound</em> on height (never decremented).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Disjoint-Set Union (also called Union–Find) powers Kruskal’s Minimum Spanning Tree, dynamic connected
                components, equivalence-class unification in Hindley–Milner type inference, and compiler alias analysis.
              </p>
              <p>
                Why keep both heuristics? With Union-by-Rank alone, repeated <code>find()</code> calls on a leaf still
                cost <MathFormula tex="\Theta(\log n)" /> each. With Path Compression alone (linking arbitrarily), an
                adversary can still force <MathFormula tex="\Theta(m \log_{1+m/n} n)" /> total work. Combining both
                drops amortized cost to <MathFormula tex="O(\alpha(n))" />!
              </p>
            </>
          ),
          terms: ['Disjoint-Set Union (DSU)', 'Union-by-Rank', 'Path Compression'],
          references: [
            {
              label: 'Efficiency of a Good But Not Linear Set Union Algorithm',
              authors: 'Tarjan, R. E.',
              venue: 'Journal of the ACM (JACM), 22(2), pp. 215–225',
              year: 1975,
            },
          ],
        },
        {
          id: 'dsu-c-internals-walkthrough',
          title: 'Production DSU Internals: Iterative Two-Pass Find & Rank Arrays',
          subtitle: 'Avoiding call-stack overflow on deep graphs while preserving full path compression',
          tag: 'Internals · C Implementation',
          takeaway:
            'Iterative two-pass find() (or single-pass path halving) avoids O(n) call-stack frames and keeps parent/rank lookups cache-friendly.',
          visual: (
            <CodeWalkthrough
              title="Iterative Disjoint-Set Union with Union-by-Rank & Full Path Compression"
              filename="dsu.c"
              language="c"
              code={`typedef struct { int *parent; uint8_t *rank; } Dsu;

int dsu_find(Dsu *d, int x) {
    int root = x;
    while (d->parent[root] != root)   // Pass 1: locate root
        root = d->parent[root];
    while (d->parent[x] != root) {    // Pass 2: compress path
        int next = d->parent[x];
        d->parent[x] = root;
        x = next;
    }
    return root;
}

bool dsu_union(Dsu *d, int a, int b) {
    int ra = dsu_find(d, a), rb = dsu_find(d, b);
    if (ra == rb) return false;
    if (d->rank[ra] < d->rank[rb]) { int tmp = ra; ra = rb; rb = tmp; }
    d->parent[rb] = ra;
    if (d->rank[ra] == d->rank[rb]) d->rank[ra]++;
    return true;
}`}
              steps={[
                {
                  title: '1. Pass 1: Iterative Root Discovery (Zero Stack Risk)',
                  lines: [4, 5, 6],
                  tag: 'Safety',
                  explanation:
                    'Recursive find() uses O(height) stack frames. Even with height <= log2(n), iterative traversal eliminates recursion overhead and compiles to a tight pointer-chasing loop.',
                },
                {
                  title: '2. Pass 2: Full Path Compression',
                  lines: [7, 8, 9, 10, 11],
                  tag: 'Amortized Speedup',
                  explanation:
                    'Re-walks from x to root, rewiring every intermediate parent[x] = root. Single-pass Path Halving (parent[x] = parent[parent[x]]) achieves the exact same O(alpha(n)) bound in one loop with half the branches!',
                },
                {
                  title: '3. Union-by-Rank Using Only 1 Byte (uint8_t)',
                  lines: [1, 18, 19, 20],
                  tag: 'Memory Packing',
                  explanation:
                    'Since rank <= log2(n) <= 64 even for 2^64 elements, rank fits in uint8_t (1 byte). Alternatively, encoding negative size/rank inside parent[root] < 0 cuts memory to one 4-byte int array.',
                },
                {
                  title: '4. Tie-Only Rank Increment',
                  lines: [16, 17, 20],
                  tag: 'Rank Invariant',
                  explanation:
                    'Rank only increases when two equal-rank roots merge. Merging a smaller rank into a larger rank leaves rank[ra] unchanged, preserving size(ra) >= 2^(rank[ra]).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                In performance-critical Rust/C++ graph engines, two micro-optimizations matter:
              </p>
              <ul>
                <li>
                  <strong>Single-Array Negative Size/Rank:</strong> Store <code>parent[root] = -size</code> (or{' '}
                  <code>-rank - 1</code>) and <code>parent[child] &gt;= 0</code> to halve cache-line footprint and keep
                  both root flag and size in one <code>int32_t</code> load.
                </li>
                <li>
                  <strong>Path Halving / Splitting:</strong> Tarjan &amp; van Leeuwen (1984) proved single-pass path
                  halving (<code>p[x] = p[p[x]]; x = p[x];</code>) achieves the exact same{' '}
                  <MathFormula tex="O(\alpha(n))" /> bound with one traversal instead of two!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'derivation-inverse-ackermann',
          title: 'Derivation: Why Rank + Path Compression Hits O(alpha(n))',
          subtitle: 'Ackermann growth towers A_k(j) and why alpha(n) <= 4 for every conceivable dataset',
          tag: 'Internals · Inverse Ackermann Proof',
          takeaway:
            'Because rank strictly increases along every parent pointer, path compression pushes nodes across Ackermann rank tiers A_k(j) at most O(alpha(n)) times total.',
          visual: (
            <Derivation
              title="Intuition Behind Tarjan (1975) & Seidel–Sharir (2005) O(alpha(n)) Bound"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Ackermann Function A_k(j) Tower',
                  tex: 'A_0(j) = j + 1, \\quad A_{k}(j) = A_{k-1}^{(j+1)}(j) \\implies A_1(j)=2j+1,\\; A_2(j) \\ge 2^j,\\; A_3(1) \\ge 2^{2^{2^{2}}}',
                  note: 'Each level k iterates level k-1 (j+1) times: A_1 doubles, A_2 exponentiates, A_3 tetrates, A_4(1) = 2^2^...^2 (65,536 twos)!',
                },
                {
                  label: 'Inverse Ackermann Function alpha(n)',
                  tex: '\\alpha(n) = \\min\\{k \\ge 1 : A_k(1) \\ge n\\} \\implies \\alpha(n) \\le 4 \\text{ for all } n \\le 2^{65536^{\\cdot^{\\cdot}}}',
                  note: 'For every dataset smaller than the number of atoms in the observable universe (~10^80), alpha(n) <= 4.',
                },
                {
                  label: 'Level Potential: Tiering Nodes by Rank Jump',
                  tex: '\\text{level}(x) = \\max\\{k : \\text{rank}(p[x]) \\ge A_k(\\text{rank}(x))\\}',
                  note: 'Every non-root edge strictly satisfies rank(p[x]) > rank(x). Define Phi(x) based on how many times rank(x) must pass through A_k tiers before hitting parent rank.',
                },
                {
                  label: 'Charging Compressed Hops to Rank-Tier Upgrades',
                  tex: '\\sum \\text{cost} = \\Theta\\bigl(m \\cdot \\alpha(m, n)\\bigr) \\quad (\\text{tight! } \\Omega(m\\alpha(m,n)) \\text{ lower bound exists})',
                  note: 'Along a find() path, at most alpha(n) nodes can fail to climb a tier-gap; every other compressed node advances its level/index credit permanently. Note: NOT O(1)!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice a subtle theoretical gem: Union–Find is famously <strong>not</strong> <MathFormula tex="O(1)" />{' '}
                amortized! Tarjan (1975) proved an <MathFormula tex="\Omega(m \cdot \alpha(m, n))" /> lower bound in the
                cell-probe / pointer-separation model—yet because <MathFormula tex="\alpha(n) \le 4" /> for all physical
                inputs, it behaves like <MathFormula tex="O(1)" /> in practice.
              </p>
            </>
          ),
          terms: ['Inverse Ackermann Function'],
          references: [
            {
              label: 'Top-Down Analysis of Path Compression',
              authors: 'Seidel, R., & Sharir, M.',
              venue: 'SIAM Journal on Computing, 34(3), pp. 515–525',
              year: 2005,
            },
            {
              label: 'Worst-Case Analysis of Set Union Algorithms',
              authors: 'Tarjan, R. E., & van Leeuwen, J.',
              venue: 'Journal of the ACM (JACM), 31(2), pp. 245–281',
              year: 1984,
            },
          ],
        },
        {
          id: 'check-dsu-rank-compression',
          title: 'Diagnostic Check: DSU Rank Invariant & Path Compression',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.2.2',
          takeaway:
            'Path compression flattens child pointers without decrementing root rank, keeping rank[r] a valid upper bound and delivering O(alpha(n)) amortized cost.',
          visual: (
            <CheckQuestion
              scenario="A Disjoint-Set Union structure tracks 1,000,000 elements using Union-by-Rank and iterative Path Compression. After many unions, node u sits at depth 4 below root r (rank[r] = 12), and find(u) executes."
              prompt="What happens to parent pointers and rank values after find(u)—and why is rank[r] still valid?"
              options={[
                {
                  id: 'a',
                  label: 'All nodes on u..r point to r; rank[r] drops to 1 to match height',
                  detail: 'Maintaining exact tree height avoids wasted comparisons in union.',
                },
                {
                  id: 'b',
                  label: 'Only u points to r; intermediate nodes wait until queried directly',
                  detail: 'Rewiring intermediates would violate the rank >= log2(size) bound.',
                },
                {
                  id: 'c',
                  label: 'All nodes on u..r point to r; rank[r] bounds exact O(1) depth',
                  detail: 'Path compression guarantees worst-case O(1) cost per find call.',
                },
                {
                  id: 'd',
                  label: 'All nodes on u..r point to r; rank[r] stays 12 as an upper bound',
                  detail: 'Size >= 2^rank still holds, keeping O(alpha(n)) amortized time.',
                },
              ]}
              correctId="d"
              explanation="Full path compression rewires every visited node along the path from u up to r so parent[v] = r. Recomputing exact height after compression would take O(n) work, so rank[r] is intentionally left at 12 as an upper bound on height. The subtree-size invariant size(r) >= 2^rank[r] remains intact, yielding O(alpha(n)) amortized complexity."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Option A fails: updating exact heights after path compression could require scanning all
                sibling subtrees under <code>r</code>, destroying the <MathFormula tex="O(\alpha(n))" /> bound.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'production-amortized-and-lab',
      number: '2.2.3',
      title: 'Production Tail Latency, Interactive Potential Lab & SOTA Frontier',
      depth: 'sota',
      summary:
        'Connect amortized bounds to 99th-percentile (p99) tail-latency spikes and incremental de-amortization, explore the Step-0 POE Potential & DSU Lab, and synthesize the chapter.',
      prerequisites: [
        'Section 2.2.1 (Potential Method & Dynamic Arrays)',
        'Section 2.2.2 (Disjoint-Set Union)',
      ],
      terms: ['De-Amortization', 'Incremental Rehashing'],
      slides: [
        {
          id: 'tail-latency-and-deamortization',
          title: 'Production Reality: Amortized O(1) Cliffs & Incremental De-Amortization',
          subtitle: 'Why O(1) amortized structures still stall 99th-percentile (p99) latency—and how production engines fix them',
          tag: 'SOTA · De-Amortization',
          fragments: 2,
          takeaway:
            'Amortized O(1) allows occasional O(n) pauses; incremental dual-structure migration (Overmars global rebuilding, Redis dict) converts amortized O(1) into strict worst-case O(1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TailLatencyVsDeamortizedSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Incremental Rehashing &amp; Global Rebuilding</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of freezing the event loop to rehash 10M keys at once, Overmars’s{' '}
                      <strong>de-amortization</strong> technique keeps old and new tables live simultaneously: each
                      lookup/insert migrates <MathFormula tex="k" /> buckets from old to new, bounding every single
                      request to strict <MathFormula tex="O(1)" /> worst-case latency (e.g., Redis incremental{' '}
                      <code>dict</code> rehashing).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Pre-Allocation &amp; Read-Copy-Update (RCU)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In tight hot paths, engineers avoid dynamic resizing via upfront capacity reservation (
                      <code>Vec::with_capacity</code>, arena allocators) or offload resizing to background threads
                      using <strong>Read-Copy-Update (RCU)</strong> in the Linux kernel so readers never observe a
                      rehash stall.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Amortized <MathFormula tex="O(1)" /> optimizes <em>total throughput</em> over a batch, whereas modern
                low-latency services (in-memory caches, trading engines, kernel networking) optimize{' '}
                <strong>tail latency</strong> (p99 / p99.9). Understanding both sides lets you choose when an amortized
                dynamic array is ideal (offline batch pipelines, graph algorithms) versus when de-amortization or pre-sizing is
                mandatory.
              </p>
            </>
          ),
          terms: ['De-Amortization', 'Incremental Rehashing'],
          references: [
            {
              label: 'The Design of Dynamic Data Structures (Global Rebuilding)',
              authors: 'Overmars, M. H.',
              venue: 'Lecture Notes in Computer Science (LNCS 156), Springer',
              year: 1983,
            },
          ],
        },
        {
          id: 'amortized-potential-lab-slide',
          title: 'Interactive Lab: Amortized Potential & Disjoint-Set Union Analyzer',
          subtitle: 'Predict the bound at Step 0, then trace potential Phi_i, shrink thrashing, and DSU path compression',
          tag: 'Interactive Lab · Potential & DSU',
          takeaway:
            'Stored potential Phi absorbs O(n) resizes and deep DSU path walks only when structural invariants (s <= c/4 shrink, union-by-rank + compression) hold.',
          visual: <AmortizedPotentialLab />,
          notes: (
            <>
              <p>
                Step through all four scenarios starting at Step 0 (Predict first, then advance):
              </p>
              <ol>
                <li>
                  <strong>Array 2x Doubling:</strong> Watch <MathFormula tex="\Phi = 2s - c = 4" /> drop by{' '}
                  <MathFormula tex="-2" /> during the 4→8 copy so <MathFormula tex="\hat{c} = 5 - 2 = 3" />.
                </li>
                <li>
                  <strong>Shrink-at-1/2 Thrashing:</strong> See why triggering shrink immediately at{' '}
                  <MathFormula tex="s = c/2" /> leaves <MathFormula tex="\Phi = 0" /> and explodes to{' '}
                  <MathFormula tex="\Theta(n)" /> per op.
                </li>
                <li>
                  <strong>DSU Rank Only:</strong> Observe repeated 3-hop walks paying <MathFormula tex="\Theta(\log n)" />{' '}
                  every time because pointers stay uncompressed.
                </li>
                <li>
                  <strong>DSU Rank + Path Compression:</strong> Watch <code>find(3)</code> spend potential once to
                  rewire nodes 2 and 3 directly to root 0, dropping future lookups to 1 hop.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-sota-amortized-deamortization',
          title: 'Diagnostic Check: Amortized Bounds vs. Real-Time Tail Latency',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.2.3',
          takeaway:
            'Amortized O(1) bounds aggregate work over m operations but permits O(n) pauses; incremental migration bounds every individual request to worst-case O(1).',
          visual: (
            <CheckQuestion
              scenario="A single-threaded in-memory key-value server stores 8 million keys in an open-addressed hash table with amortized O(1) insert. Suddenly, p99.9 latency spikes from 40 microseconds to 180 milliseconds during normal writes."
              prompt="What caused the latency spike under an amortized O(1) structure—and how does de-amortization fix it?"
              options={[
                {
                  id: 'a',
                  label: 'Amortized O(1) ignores collisions; switch to balanced trees',
                  detail: 'Tree buckets guarantee logarithmic worst-case cost per lookup.',
                },
                {
                  id: 'b',
                  label: 'Union-by-rank exceeded log2(n); trigger full path compression',
                  detail: 'Flattening bucket chains eliminates pointer hops on every write.',
                },
                {
                  id: 'c',
                  label: 'An O(n) resize stalled one write; migrate buckets incrementally',
                  detail: 'Dual-table incremental rehashing ensures worst-case O(1) writes.',
                },
                {
                  id: 'd',
                  label: 'Shrink thrashing triggered at c/4; disable all table shrinking',
                  detail: 'Keeping old table capacity constant prevents any rehash pauses.',
                },
              ]}
              correctId="c"
              explanation="An amortized O(1) hash table only bounds the average over a sequence—individual resize events still perform O(n) work in one synchronous pause, spiking tail latency (p99.9). Keeping both old and new tables live and migrating k buckets per operation (incremental rehashing / Overmars de-amortization) bounds every single operation to strict worst-case O(1)."
            />
          ),
          notes: (
            <>
              <p>
                With Chapter 2 complete, you now have the full proof toolkit used throughout Chapters 3–12: loop
                invariants for correctness, Master Theorem and Akra–Bazzi for divide-and-conquer recurrences, and
                Potential functions (<MathFormula tex="\Phi_i" />) + de-amortization for stateful algorithms.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
