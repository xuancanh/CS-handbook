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

function HillisSteeleVsBlellochSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Hillis-Steele O(n log n) work scan versus Blelloch O(n) work-efficient binary-tree scan"
    >
      <defs>
        <marker id="hs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="bl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Hillis-Steele */}
      <rect x="14" y="10" width="388" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.8" fontWeight="700" fill="var(--warn)">
        A. Hillis–Steele Scan (Step-Efficient, NOT Work-Efficient)
      </text>
      <text x="30" y="50" fontSize="9.8" fill="var(--text-muted)">
        Every index adds stride 2^d at every level: O(n log n) total adds
      </text>

      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const x = 32 + i * 44;
        return (
          <g key={`hs-${i}`}>
            <rect x={x} y="68" width="34" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x={x + 17} y="84" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
              x{i}
            </text>
            {/* Stride 1 arrows */}
            {i > 0 && (
              <line x1={x - 10} y1="92" x2={x + 12} y2="112" stroke="var(--warn)" strokeWidth="1.2" markerEnd="url(#hs-arr)" />
            )}
            <rect x={x} y="114" width="34" height="22" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
            <text x={x + 17} y="129" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
              +1
            </text>
            {/* Stride 2 arrows */}
            {i >= 2 && (
              <line x1={x - 70} y1="136" x2={x + 10} y2="156" stroke="var(--warn)" strokeWidth="1.1" strokeDasharray="3 2" markerEnd="url(#hs-arr)" />
            )}
            <rect x={x} y="158" width="34" height="22" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
            <text x={x + 17} y="173" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
              +2
            </text>
          </g>
        );
      })}
      <rect x="30" y="190" width="356" height="26" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="208" y="207" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Span = log₂ n · Work = Θ(n log n) → Slows down at P &lt; log n!
      </text>

      {/* Right: Blelloch */}
      <rect x="418" y="10" width="388" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="434" y="33" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Blelloch Scan (Work-Optimal Balanced Binary Tree)
      </text>
      <text x="434" y="50" fontSize="9.8" fill="var(--text-muted)">
        Active nodes halve at each level: n/2 + n/4 + ... + 1 = n − 1 adds/sweep
      </text>

      {/* Leaves */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const x = 436 + i * 44;
        return (
          <g key={`bl-leaf-${i}`}>
            <rect x={x} y="68" width="34" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x={x + 17} y="84" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
              x{i}
            </text>
          </g>
        );
      })}
      {/* Level 1: 4 active sums */}
      {[0, 1, 2, 3].map((p) => {
        const x = 458 + p * 88;
        return (
          <g key={`bl-l1-${p}`}>
            <line x1={x - 5} y1="92" x2={x + 14} y2="112" stroke="var(--ok)" strokeWidth="1.3" />
            <line x1={x + 39} y1="92" x2={x + 20} y2="112" stroke="var(--ok)" strokeWidth="1.3" />
            <rect x={x} y="114" width="36" height="22" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x={x + 18} y="129" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
              Σ₂
            </text>
          </g>
        );
      })}
      {/* Level 2: 2 active sums */}
      {[0, 1].map((p) => {
        const x = 502 + p * 176;
        return (
          <g key={`bl-l2-${p}`}>
            <line x1={x - 24} y1="136" x2={x + 12} y2="156" stroke="var(--ok)" strokeWidth="1.4" />
            <line x1={x + 60} y1="136" x2={x + 24} y2="156" stroke="var(--ok)" strokeWidth="1.4" />
            <rect x={x} y="158" width="38" height="22" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x={x + 19} y="173" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
              Σ₄
            </text>
          </g>
        );
      })}
      {/* Root badge */}
      <rect x="434" y="190" width="356" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="612" y="207" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Span = 2 log₂ n · Work = 2(n − 1) = Θ(n) → Work-Optimal!
      </text>
    </svg>
  );
}

function StreamCompactionPipelineSvg() {
  const vals = [17, 4, 22, 9, 31, 6, 14, 2];
  const flags = [1, 0, 1, 0, 1, 0, 1, 0];
  const addrs = [0, 1, 1, 2, 2, 3, 3, 4];
  const out = [17, 22, 31, 14];

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Stream compaction pipeline mapping predicate to flags, running exclusive prefix scan for scatter indices, and writing compacted output in parallel"
    >
      <defs>
        <marker id="comp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <text x="16" y="34" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Input in[0..7]
      </text>
      <text x="16" y="74" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. pred(x &gt; 10)
      </text>
      <text x="16" y="116" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        2. Excl. Scan
      </text>
      <text x="16" y="196" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Scatter out[]
      </text>

      {vals.map((v, i) => {
        const x = 166 + i * 79;
        const keep = flags[i] === 1;
        return (
          <g key={`sc-col-${i}`}>
            <rect
              x={x}
              y="14"
              width="62"
              height="28"
              rx="5"
              fill={keep ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
              stroke={keep ? 'var(--accent)' : 'var(--border-strong)'}
            />
            <text x={x + 31} y="32" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {v}
            </text>

            <rect
              x={x}
              y="55"
              width="62"
              height="26"
              rx="5"
              fill={keep ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
              stroke={keep ? 'var(--ok)' : 'var(--border)'}
            />
            <text x={x + 31} y="72" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={keep ? 'var(--ok)' : 'var(--text-muted)'}>
              {flags[i]}
            </text>

            <rect
              x={x}
              y="95"
              width="62"
              height="26"
              rx="5"
              fill={keep ? 'var(--purple-soft)' : 'var(--bg-subtle)'}
              stroke={keep ? 'var(--purple)' : 'var(--border)'}
            />
            <text x={x + 31} y="112" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={keep ? 'var(--purple)' : 'var(--text-faint)'}>
              {addrs[i]}
            </text>
          </g>
        );
      })}

      {out.map((v, k) => {
        const srcIdx = [0, 2, 4, 6][k];
        const sx = 166 + srcIdx * 79 + 31;
        const dx = 186 + k * 140;
        return (
          <g key={`sc-out-${k}`}>
            <path
              d={`M ${sx} 121 C ${sx} 150, ${dx + 42} 148, ${dx + 42} 172`}
              fill="none"
              stroke="var(--ok)"
              strokeWidth="1.7"
              markerEnd="url(#comp-arr)"
            />
            <rect x={dx} y="176" width="84" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
            <text x={dx + 42} y="196" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              out[{k}] = {v}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function DecoupledLookbackSvg() {
  const tiles = [
    { id: 'Tile 0', status: 'P (Prefix Ready)', agg: 'agg=14', pfx: 'incl=14', tone: 'ok' as const },
    { id: 'Tile 1', status: 'P (Prefix Ready)', agg: 'agg=21', pfx: 'incl=35', tone: 'ok' as const },
    { id: 'Tile 2', status: 'A (Agg Ready)', agg: 'agg=19', pfx: 'looks back → 35', tone: 'purple' as const },
    { id: 'Tile 3', status: 'X (Scanning)', agg: 'computing...', pfx: 'blocks on A/P', tone: 'warn' as const },
  ];

  return (
    <svg
      viewBox="0 0 820 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Single-pass chained prefix scan with decoupled look-back tile descriptors X, A, and P"
    >
      <defs>
        <marker id="dlb-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="170" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="33" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Decoupled Look-Back Single-Pass Scan (Merrill &amp; Garland 2016): Tile State Machine (X → A → P)
      </text>

      {tiles.map((t, idx) => {
        const x = 30 + idx * 194;
        const fill = t.tone === 'ok' ? 'var(--ok-soft)' : t.tone === 'purple' ? 'var(--purple-soft)' : 'var(--warn-soft)';
        const stroke = t.tone === 'ok' ? 'var(--ok)' : t.tone === 'purple' ? 'var(--purple)' : 'var(--warn)';
        return (
          <g key={t.id}>
            <rect x={x} y="50" width="176" height="84" rx="8" fill={fill} stroke={stroke} strokeWidth="1.6" />
            <text x={x + 88} y="70" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
              {t.id}
            </text>
            <text x={x + 88} y="89" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {t.status}
            </text>
            <text x={x + 88} y="107" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {t.agg}
            </text>
            <text x={x + 88} y="123" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
              {t.pfx}
            </text>
          </g>
        );
      })}

      {/* Look-back arrow from Tile 2 to Tile 1 */}
      <path
        d="M 418 50 C 418 26, 312 26, 312 46"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="2"
        markerEnd="url(#dlb-arr)"
      />
      <text x="410" y="162" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Tile 2 sees Tile 1 status = P (inclusive prefix 35 ready), stops look-back immediately, publishes P(54), and writes outputs in 1 global pass!
      </text>
    </svg>
  );
}

export const prefixScanAndCompactionTopic: Topic = {
  id: 'parallel-scan-and-compaction',
  number: '4.1',
  title: 'Parallel Prefix Scan & Stream Compaction',
  summary:
    'Turn sequential loop-carried accumulations into O(log n)-span associative trees with Blelloch scan, and build lock-free parallel filter, split, and single-pass decoupled look-back.',
  status: 'ready',
  sections: [
    {
      id: 'parallel-scan-concept-blelloch',
      number: '4.1.1',
      title: 'Data-Parallel Thinking & Blelloch Prefix Scan',
      depth: 'concept',
      summary:
        'Break loop-carried dependencies via associativity, compare Hillis–Steele vs. Blelloch work efficiency, derive exact O(n) work and O(log n) span bounds, and trace in-place up-sweep/down-sweep.',
      prerequisites: ['Chapter 2 (parallel-01-work-span): Work T₁, Span T∞, Brent’s Scheduling Theorem'],
      terms: [
        'Prefix Scan (Prefix Sum)',
        'Exclusive vs. Inclusive Scan',
        'Hillis–Steele Scan',
        'Blelloch Scan',
        'Work-Efficiency',
      ],
      slides: [
        {
          id: 'scan-loop-carried-illusion',
          title: 'Breaking Loop-Carried Dependencies: Parallel Prefix Scan',
          subtitle: 'Why an apparently sequential accumulator out[i] = out[i−1] ⊕ in[i] drops from Θ(n) span to O(log n)',
          tag: 'Concept · Prefix Scan',
          fragments: 2,
          takeaway:
            'Any associative operator ⊕ turns a Θ(n) sequential accumulator into an O(log n)-span scan—and Blelloch’s balanced tree keeps total work at Θ(n) unlike Hillis–Steele’s Θ(n log n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <HillisSteeleVsBlellochSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Associativity Unlocks Tree Reassociation</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="(a \oplus b) \oplus c = a \oplus (b \oplus c)" />, any associative binary
                      operator (<MathFormula tex="+, \times, \min, \max" />, matrix multiply, affine recurrences) lets
                      independent pairs combine simultaneously in a binary tree instead of chaining left-to-right.
                      <strong> Exclusive scan</strong> inserts identity <MathFormula tex="I" /> at slot 0:{' '}
                      <MathFormula tex="[I,\, x_0,\, x_0 \oplus x_1,\, \dots]" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Work-Efficiency Decides Real Speedup
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Under Brent’s Theorem (<MathFormula tex="T_P \le T_1 / P + T_\infty" />), Hillis–Steele executes{' '}
                      <MathFormula tex="\Theta(n \log n)" /> additions—meaning on <MathFormula tex="P = 8" /> Central
                      Processing Unit (CPU) cores or Single Instruction, Multiple Data (SIMD) lanes at{' '}
                      <MathFormula tex="n = 2^{20}" />, it performs <MathFormula tex="20\times" /> more work than
                      sequential code! Blelloch’s two-sweep algorithm performs <MathFormula tex="2(n - 1)" /> additions,
                      staying strictly <strong>work-efficient</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two 8-element trees in <code>HillisSteeleVsBlellochSvg</code> above:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Hillis–Steele):</strong> At level 1 (stride +1), 7 elements add; at level 2 (stride +2),
                  6 elements add; at level 3 (stride +4), 4 elements add. Every element stays active at almost every level,
                  costing <MathFormula tex="\Theta(n \log n)" /> additions even though span is only{' '}
                  <MathFormula tex="\log_2 n = 3" />!
                </li>
                <li>
                  <strong>Panel B (Blelloch):</strong> Notice how active nodes <em>halve</em> at each level (
                  <code>4 → 2 → 1</code> = <MathFormula tex="n - 1 = 7" /> additions in Up-Sweep, plus 7 in Down-Sweep),
                  keeping total work strictly linear at <MathFormula tex="2(n - 1) = \Theta(n)" />!
                </li>
                <li>
                  <strong>Inclusive vs. Exclusive Scan:</strong> Inclusive scan produces{' '}
                  <code>out[i] = x₀ ⊕ ... ⊕ xᵢ</code>; exclusive scan produces{' '}
                  <code>out[i] = I ⊕ x₀ ⊕ ... ⊕ xᵢ₋₁</code> (shifted right by 1 with identity <code>I</code> at index
                  0). Converting between them is <MathFormula tex="O(1)" /> span:{' '}
                  <code>incl[i] = excl[i] ⊕ in[i]</code>.
                </li>
                <li>
                  <strong>When Hillis–Steele Still Wins:</strong> Inside a single 32-lane Graphics Processing Unit (GPU)
                  warp where all 32 threads execute in lockstep anyway and exchange values directly between registers via
                  warp shuffle instructions (<code>__shfl_up_sync</code>, covered in Chapter 8),{' '}
                  <MathFormula tex="\log_2 32 = 5" /> steps complete in registers with zero extra hardware cost. Across
                  large arrays (<MathFormula tex="n \gg P" />), Blelloch wins overwhelmingly.
                </li>
              </ul>
              <Callout kind="pitfall" title="Floating-Point Non-Associativity">
                IEEE-754 floating-point addition is <em>not</em> strictly associative:{' '}
                <code>(1e16 + -1e16) + 1.0 = 1.0</code>, whereas <code>1e16 + (-1e16 + 1.0) = 0.0</code>. Parallel
                tree scans change summation order relative to left-to-right accumulation; use Kahan/compensated terms or
                fixed-point accumulators when bit-exact reproducibility across core counts is required.
              </Callout>
            </>
          ),
          terms: ['Prefix Scan (Prefix Sum)', 'Exclusive vs. Inclusive Scan', 'Hillis–Steele Scan', 'Blelloch Scan', 'Work-Efficiency'],
          references: [
            {
              label: 'Parallel Prefix Computation',
              authors: 'Ladner, R. E., & Fischer, M. J.',
              venue: 'Journal of the ACM (JACM), 27(4), pp. 831–838',
              year: 1980,
              note: 'First work-optimal O(n) work, O(log n) span parallel prefix circuit family.',
            },
            {
              label: 'Data Parallel Algorithms',
              authors: 'Steele, G. L., Jr., & Hillis, W. D.',
              venue: 'Communications of the ACM, 29(12), pp. 1170–1183',
              year: 1986,
              note: 'Introduces the O(n log n) work, O(log n) span pointer-jumping scan for Connection Machine.',
            },
            {
              label: 'Prefix Sums and Their Applications',
              authors: 'Blelloch, G. E.',
              venue: 'Technical Report CMU-CS-90-190, Carnegie Mellon University',
              year: 1990,
              note: 'Canonical formulation of up-sweep/down-sweep exclusive scan and parallel primitives.',
            },
          ],
        },
        {
          id: 'blelloch-upsweep-downsweep-derivation',
          title: 'Deriving Blelloch’s Up-Sweep & Down-Sweep Work and Span',
          subtitle: 'Exact operation counts and why zeroing the root turns a reduction tree into all exclusive prefixes',
          tag: 'Concept · Cost Analysis',
          fragments: 0,
          takeaway:
            'Blelloch scan executes exactly (n − 1) additions in Up-Sweep and (n − 1) additions + swaps in Down-Sweep: W(n) = 2(n − 1) = Θ(n) and D(n) = 2 log₂ n = Θ(log n).',
          visual: (
            <Derivation
              title="Blelloch Exclusive Scan: Work W(n) & Span D(n) (for n = 2^k)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Up-Sweep (Parallel Reduce) Work & Span',
                  tex: 'W_{\\text{up}}(n) = \\sum_{d=0}^{\\log_2 n - 1} \\frac{n}{2^{d+1}} = n - 1, \\qquad D_{\\text{up}}(n) = \\log_2 n',
                  note: 'At level d (stride 2^d), only n / 2^(d+1) pairs execute in parallel. Each node stores the sum of its right subtree + left subtree; root A[n−1] holds the total array sum.',
                },
                {
                  label: 'Root Identity Invariant (Before Down-Sweep)',
                  tex: 'A[n - 1] \\leftarrow I \\quad (\\text{where } I = 0 \\text{ for } +)',
                  note: 'Invariant for every internal node v during Down-Sweep: v holds the exclusive sum of all array elements strictly to the LEFT of v’s entire subtree. For the root, nothing is to its left, so its value is identity I.',
                },
                {
                  label: 'Down-Sweep Distribute Transition',
                  tex: '(\\text{left},\\, \\text{right}) \\leftarrow (\\text{parent},\\; \\text{parent} \\oplus \\text{old\\_left})',
                  note: 'Left child inherits exactly the elements left of parent (= parent). Right child sits to the right of parent AND all of left child’s subtree (= parent ⊕ old_left), preserving the invariant recursively!',
                },
                {
                  label: 'Total Work, Span & Parallelism',
                  tex: 'W(n) = 2(n - 1) = \\Theta(n), \\quad D(n) = 2\\log_2 n = \\Theta(\\log n), \\quad \\frac{W(n)}{D(n)} = \\Theta\\!\\left(\\frac{n}{\\log n}\\right)',
                  note: 'Down-Sweep mirrors Up-Sweep in reverse (log₂ n levels, n−1 additions). By Brent’s Theorem, on P ≤ n / log n cores, speedup is linear: T_P = Θ(n / P)!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the crystal-clear inductive invariant that makes Blelloch’s Down-Sweep work: at every node{' '}
                <code>v</code> in the binary tree, the value stored into <code>v</code> during Down-Sweep equals the
                associative sum of <em>all leaves strictly to the left of <code>v</code>’s subtree</em>.
              </p>
              <ul>
                <li>
                  <strong>Base case (root):</strong> Zero leaves lie to the left of the whole array, so{' '}
                  <code>root ← 0</code>.
                </li>
                <li>
                  <strong>Inductive step:</strong> Suppose node <code>p</code> holds the sum of everything left of{' '}
                  <code>p</code>. Nothing in <code>p</code>’s subtree is left of <code>p.left</code>, so{' '}
                  <code>p.left</code> receives <code>p</code>. Meanwhile, everything in <code>p.left</code>’s subtree
                  lies immediately to the left of <code>p.right</code>—and Up-Sweep conveniently left that exact subtree
                  sum parked in <code>p.left</code>! So saving <code>tmp = p.left</code> and setting{' '}
                  <code>p.right ← p + tmp</code> restores the invariant down to the leaves!
                </li>
              </ul>
            </>
          ),
          terms: ['Blelloch Scan', 'Work-Efficiency'],
          references: [
            {
              label: 'Scans as Primitive Parallel Operations',
              authors: 'Blelloch, G. E.',
              venue: 'IEEE Transactions on Computers, 38(11), pp. 1526–1538',
              year: 1989,
              note: 'Establishes the scan-vector PRAM model and proves Θ(n) work / Θ(log n) span bounds.',
            },
          ],
        },
        {
          id: 'blelloch-code-walkthrough',
          title: 'In-Place Blelloch Exclusive Scan in C',
          subtitle: 'Index arithmetic stride = 1, 2, 4, ... without allocating a second tree array',
          tag: 'Concept · Implementation',
          fragments: 0,
          takeaway:
            'In-place Blelloch scan overwrites only right-child slots at offset (2d − 1), keeping auxiliary memory at O(1) while executing disjoint parallel iterations at every depth.',
          visual: (
            <CodeWalkthrough
              title="In-Place Blelloch Exclusive Scan (n = power of 2)"
              filename="blelloch_scan.c"
              language="c"
              code={`// Precondition: n is a power of 2, array a[0..n-1]
void blelloch_exclusive_scan(int *a, int n) {
    // 1. UP-SWEEP (Reduce): stride d doubles 1, 2, 4, ..., n/2
    for (int d = 1; d < n; d <<= 1) {
        // Every iteration i in [0, n) step 2*d is 100% independent!
        parallel_for (int i = 0; i < n; i += 2 * d) {
            a[i + 2 * d - 1] += a[i + d - 1];
        }
    }

    // 2. CLEAR ROOT: insert additive identity 0
    a[n - 1] = 0;

    // 3. DOWN-SWEEP (Distribute): stride d halves n/2, ..., 2, 1
    for (int d = n >> 1; d >= 1; d >>= 1) {
        parallel_for (int i = 0; i < n; i += 2 * d) {
            int tmp = a[i + d - 1];              // save old left-subtree sum
            a[i + d - 1] = a[i + 2 * d - 1];     // left  <- parent
            a[i + 2 * d - 1] += tmp;             // right <- parent + old_left
        }
    }
}`}
              steps={[
                {
                  title: '1. Up-Sweep Stride Doubling',
                  lines: [4, 6, 7],
                  tag: 'Reduce Phase',
                  explanation:
                    'At stride d = 1, pairs (0,1), (2,3), (4,5), (6,7) add into indices 1, 3, 5, 7. At d = 2, indices 1 and 3 add into 3, and 5 and 7 add into 7. All iterations inside parallel_for touch disjoint indices—zero data races!',
                },
                {
                  title: '2. Zero the Root (Exclusive Identity)',
                  lines: [12],
                  tag: 'Invariant Setup',
                  explanation:
                    'At the end of Up-Sweep, a[n-1] holds the total reduction sum. Overwriting a[n-1] = 0 discards the grand total (save it first if you also need the total!) and seeds the exclusive-left invariant.',
                },
                {
                  title: '3. Down-Sweep Swap & Accumulate',
                  lines: [15, 16, 17, 18, 19],
                  tag: 'Distribute Phase',
                  explanation:
                    'Starting at d = n/2, each node pairs its left slot (i + d − 1) with its right/parent slot (i + 2d − 1). Saving tmp = old_left before overwriting left allows right to receive parent + old_left cleanly in parallel.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Two practical details to watch when moving Blelloch scan from textbook pseudo-code to silicon:
              </p>
              <ul>
                <li>
                  <strong>Bank Conflicts in Shared Static Random-Access Memory (SRAM):</strong> On a Graphics Processing
                  Unit (GPU), consecutive threads in <code>parallel_for</code> access stride <code>2d</code> addresses.
                  When <code>2d</code> hits multiples of 32 (the number of shared-memory banks), all threads hit Bank 0
                  simultaneously! Inserting padding <code>idx + (idx &gt;&gt; 5)</code> (explored in Chapter 8) removes
                  all 32-way bank conflicts.
                </li>
                <li>
                  <strong>Non-Power-of-Two Lengths:</strong> Pad the final incomplete block up to the next multiple of the
                  tile width with identity elements <code>0</code>—padding at most doubles the tiny boundary tile while
                  keeping work <MathFormula tex="\Theta(n)" />.
                </li>
              </ul>
            </>
          ),
          terms: ['Blelloch Scan'],
        },
        {
          id: 'blelloch-state-trace',
          title: 'Step-by-Step Mutation Trace: Blelloch Scan on 8 Elements',
          subtitle: 'Watch every array slot evolve across Up-Sweep (d = 1, 2, 4), Root = 0, and Down-Sweep (d = 4, 2, 1)',
          tag: 'Concept · State Trace',
          fragments: 0,
          takeaway:
            'Tracing [3, 1, 7, 0, 4, 1, 6, 3] confirms how old subtree sums remain safely parked in left-child slots until Down-Sweep swaps and adds them.',
          visual: (
            <StateTrace
              title="Blelloch In-Place Exclusive Scan Trace: a = [3, 1, 7, 0, 4, 1, 6, 3]"
              columns={['Array Slot', 'Current Value', 'Mutation']}
              steps={[
                {
                  label: 'Initial Input',
                  summary: '8 input integers loaded into a[0..7]. Expected exclusive prefix sums: [0, 3, 4, 11, 11, 15, 16, 22].',
                  state: {
                    'a[0]': '3',
                    'a[1]': '1',
                    'a[2]': '7',
                    'a[3]': '0',
                    'a[4]': '4',
                    'a[5]': '1',
                    'a[6]': '6',
                    'a[7]': '3',
                  },
                },
                {
                  label: 'Up-Sweep d=1',
                  summary: '4 parallel adds: a[1]+=a[0] (4), a[3]+=a[2] (7), a[5]+=a[4] (5), a[7]+=a[6] (9).',
                  state: {
                    'a[0]': '3',
                    'a[1]': '4',
                    'a[2]': '7',
                    'a[3]': '7',
                    'a[4]': '4',
                    'a[5]': '5',
                    'a[6]': '6',
                    'a[7]': '9',
                  },
                },
                {
                  label: 'Up-Sweep d=2',
                  summary: '2 parallel adds: a[3]+=a[1] (7+4=11), a[7]+=a[5] (9+5=14).',
                  state: {
                    'a[0]': '3',
                    'a[1]': '4',
                    'a[2]': '7',
                    'a[3]': '11',
                    'a[4]': '4',
                    'a[5]': '5',
                    'a[6]': '6',
                    'a[7]': '14',
                  },
                },
                {
                  label: 'Up-Sweep d=4 & Root=0',
                  summary: 'a[7]+=a[3] produces total 25; then Root Zero sets a[7] = 0 (total 25 saved if needed).',
                  state: {
                    'a[0]': '3',
                    'a[1]': '4',
                    'a[2]': '7',
                    'a[3]': '11',
                    'a[4]': '4',
                    'a[5]': '5',
                    'a[6]': '6',
                    'a[7]': '0',
                  },
                },
                {
                  label: 'Down-Sweep d=4',
                  summary: 'Swap+add (a[3], a[7]): tmp=11, a[3]=0, a[7]=0+11=11.',
                  state: {
                    'a[0]': '3',
                    'a[1]': '4',
                    'a[2]': '7',
                    'a[3]': '0',
                    'a[4]': '4',
                    'a[5]': '5',
                    'a[6]': '6',
                    'a[7]': '11',
                  },
                },
                {
                  label: 'Down-Sweep d=2',
                  summary: '2 parallel swap+adds: (a[1],a[3]) -> (0, 4) and (a[5],a[7]) -> (11, 16).',
                  state: {
                    'a[0]': '3',
                    'a[1]': '0',
                    'a[2]': '7',
                    'a[3]': '4',
                    'a[4]': '4',
                    'a[5]': '11',
                    'a[6]': '6',
                    'a[7]': '16',
                  },
                },
                {
                  label: 'Down-Sweep d=1 (Done)',
                  status: 'ok',
                  summary: '4 parallel leaf swap+adds yield final exclusive scan [0, 3, 4, 11, 11, 15, 16, 22]!',
                  state: {
                    'a[0]': '0',
                    'a[1]': '3',
                    'a[2]': '4',
                    'a[3]': '11',
                    'a[4]': '11',
                    'a[5]': '15',
                    'a[6]': '16',
                    'a[7]': '22',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the Down-Sweep at <code>d = 2</code> delivers <code>11</code> to <code>a[5]</code>{' '}
                (which represents the sum of <code>[3, 1, 7, 0]</code>) and <code>11 + 5 = 16</code> to <code>a[7]</code>{' '}
                (which represents the sum of <code>[3, 1, 7, 0, 4, 1]</code>). Then at <code>d = 1</code>,{' '}
                <code>a[5]</code> passes <code>11</code> to <code>a[4]</code> and adds <code>old_a[4] = 4</code> to
                produce <code>a[5] = 15</code>!
              </p>
            </>
          ),
          terms: ['Blelloch Scan'],
        },
        {
          id: 'check-blelloch-vs-hillis',
          title: 'Diagnostic Check: Blelloch vs. Hillis–Steele Work-Efficiency',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'Hillis–Steele does Θ(n log n) work so it loses to sequential code when P < log n, whereas Blelloch does Θ(n) work with Θ(log n) span.',
          visual: (
            <CheckQuestion
              scenario="You need to compute an exclusive prefix sum over n = 2^24 (16.7 million) 64-bit integers on a 16-core CPU. Team A implements Hillis–Steele scan; Team B implements Blelloch scan."
              prompt="Assuming zero memory-bandwidth limits, why does Team A's Hillis–Steele scan perform worse than a SINGLE-CORE sequential loop, while Team B achieves near-16x speedup?"
              options={[
                {
                  id: 'a',
                  label: 'Hillis–Steele has Θ(n) span; Blelloch reduces span to Θ(1)',
                  detail: 'Both do O(n) work, but Hillis–Steele serializes on critical path.',
                },
                {
                  id: 'b',
                  label: 'Hillis–Steele requires an atomic CAS per element; Blelloch is lock-free',
                  detail: 'Atomic retries cause cache-line bouncing across all 16 CPU cores.',
                },
                {
                  id: 'c',
                  label: 'Hillis–Steele performs Θ(n log n) = 24n additions (24/16 = 1.5x slower than 1 core); Blelloch does 2n = Θ(n) additions',
                  detail: 'Brent’s bound T_P ≥ T₁/P means 24n/16 = 1.5n > 1n sequential work!',
                },
                {
                  id: 'd',
                  label: 'Hillis–Steele only computes inclusive scans and cannot support exclusive identity 0',
                  detail: 'Shifting an inclusive scan requires an extra O(n log n) pass.',
                },
              ]}
              correctId="c"
              explanation="Hillis–Steele has O(log n) span, but it is NOT work-efficient: every element participates in log₂(2²⁴) = 24 addition levels, totaling Θ(n log n) = 24n work. Even with perfect parallelization across 16 cores, Brent's lower bound gives T₁₆ ≥ 24n / 16 = 1.5n—slower than a 1-core sequential loop (n additions)! Blelloch executes 2(n − 1) = Θ(n) additions in 2 log₂ n = 48 span steps, achieving linear speedup."
            />
          ),
          notes: (
            <>
              <p>
                Plug the numbers into Brent’s Work Law (<MathFormula tex="T_P \ge T_1 / P" />) to see why Team A loses:
              </p>
              <ol>
                <li>
                  <strong>Sequential baseline:</strong> <MathFormula tex="T_{\text{seq}} = n" /> additions on 1 core.
                </li>
                <li>
                  <strong>Team A (Hillis–Steele on 16 cores):</strong> Does <MathFormula tex="n \log_2(2^{24}) = 24n" />{' '}
                  additions; dividing by 16 cores leaves <MathFormula tex="24n / 16 = 1.5n" /> work per core—already{' '}
                  <MathFormula tex="1.5\times" /> slower than 1 core!
                </li>
                <li>
                  <strong>Team B (Blelloch on 16 cores):</strong> Does <MathFormula tex="2n" /> additions total; dividing
                  by 16 cores gives <MathFormula tex="0.125n" /> work per core in just 48 tree levels!
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'stream-compaction-and-scan-primitives',
      number: '4.1.2',
      title: 'Parallel Filter, Stream Compaction & Decoupled Look-Back',
      depth: 'mechanism',
      summary:
        'Eliminate atomic output-counter bottlenecks in parallel filtering via Map–Scan–Scatter, extend compaction to 1-bit radix split and segmented scans, and examine Merrill–Garland single-pass decoupled look-back.',
      prerequisites: ['Section 4.1.1 (Blelloch Exclusive Scan)'],
      terms: [
        'Stream Compaction',
        'Parallel Split (Partition)',
        'Segmented Scan',
        'Decoupled Look-Back',
      ],
      slides: [
        {
          id: 'stream-compaction-mechanism',
          title: 'Stream Compaction (Parallel Filter): Map Predicate → Scan → Scatter',
          subtitle: 'Why naive atomic Fetch-and-Add (FAA) counters serialize parallel filtering—and how exclusive scan removes all contention',
          tag: 'Mechanism · Parallel Filter',
          fragments: 3,
          takeaway:
            'Stream Compaction replaces a contended atomic output counter with Map (flags) → Exclusive Scan (addresses) → Parallel Masked Scatter, keeping Work O(n) and Span O(log n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StreamCompactionPipelineSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Map Predicate (Span O(1))</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Evaluate <code>flag[i] = pred(in[i]) ? 1 : 0</code> across all <MathFormula tex="n" /> elements
                      independently. Zero cross-lane communication.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Exclusive Scan (Span O(log n))
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Run Blelloch exclusive scan on <code>flag[]</code> to compute <code>addr[i]</code> = count of kept
                      items strictly before index <code>i</code>, plus total kept count{' '}
                      <code>m = addr[n−1] + flag[n−1]</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Disjoint Scatter (Span O(1))
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every lane with <code>flag[i] == 1</code> writes <code>out[addr[i]] = in[i]</code>. Because all
                      active <code>addr[i]</code> values are strictly increasing, every write hits a unique slot with{' '}
                      <strong>zero atomic Fetch-and-Add (FAA)</strong> or Compare-and-Swap (CAS) contention!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace every row of <code>StreamCompactionPipelineSvg</code> on the concrete 8-element input{' '}
                <code>[17, 4, 22, 9, 31, 6, 14, 2]</code>:
              </p>
              <ol>
                <li>
                  <strong>Row 1 (Predicate <code>x &gt; 10</code>):</strong> Every element checks independently whether it
                  survives, producing bit flags <code>[1, 0, 1, 0, 1, 0, 1, 0]</code>.
                </li>
                <li>
                  <strong>Row 2 (Exclusive Scan):</strong> Running Blelloch exclusive scan on those 0/1 flags yields{' '}
                  <code>[0, 1, 1, 2, 2, 3, 3, 4]</code>. Look at the kept elements (<code>17, 22, 31, 14</code>): their
                  scanned values are <code>0, 1, 2, 3</code>—exact 0-based destination indices!
                </li>
                <li>
                  <strong>Row 3 (Disjoint Scatter):</strong> Following the green arrows, every element with{' '}
                  <code>flag == 1</code> writes directly to <code>out[addr[i]]</code> with zero collisions and zero
                  atomic Fetch-and-Add contention—unlike naive shared atomic counters that serialize across 64 CPU cores
                  or thousands of GPU threads!
                </li>
              </ol>
            </>
          ),
          terms: ['Stream Compaction'],
          references: [
            {
              label: 'Prefix Sums and Their Applications',
              authors: 'Blelloch, G. E.',
              venue: 'Technical Report CMU-CS-90-190, Carnegie Mellon University',
              year: 1990,
              note: 'Derives parallel pack/filter, split, and segmented scans from exclusive prefix sum.',
            },
          ],
        },
        {
          id: 'radix-split-and-segmented-scan',
          title: 'Binary Split (1-Bit Partition) & Segmented Scan',
          subtitle: 'Building Parallel Radix Sort, Quicksort Partition, and Ragged Sparse Matrix ops directly from scan',
          tag: 'Mechanism · Scan Combinators',
          fragments: 2,
          takeaway:
            'Binary Split packs 0-bits before 1-bits using one scan of (~flag), while Segmented Scan packs arbitrary variable-length sub-arrays into one flat O(log n)-span sweep.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Parallel Binary Split (1-Bit Partition)</div>
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Given bit array <code>b[0..n−1]</code> (e.g., bit <code>k</code> of each integer for Radix Sort, or{' '}
                    <code>x &gt; pivot</code> for Quicksort):
                  </p>
                  <MathFormula
                    tex="\begin{aligned}
e[i] &= \text{excl\_scan}(\neg b)[i], \quad T_0 = e[n-1] + (1 - b[n-1]) \\
d[i] &= \begin{cases} e[i] & \text{if } b[i] = 0 \\ (i - e[i]) + T_0 & \text{if } b[i] = 1 \end{cases}
\end{aligned}"
                    display
                  />
                  <p style={{ margin: '0.45rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    All <code>0</code>-elements pack stably into <code>out[0..T₀−1]</code> and all <code>1</code>-elements
                    pack stably into <code>out[T₀..n−1]</code> in <strong>one</strong> scan!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. Segmented Scan on Irregular / Ragged Arrays
                  </div>
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    How do you scan 10,000 variable-length rows (e.g., Compressed Sparse Row matrix rows) without core
                    imbalance? Tag each element with a segment-start bit <code>(hᵢ, vᵢ)</code> and run one flat scan
                    with the <strong>associative segmented operator</strong>:
                  </p>
                  <MathFormula
                    tex="(h_a, v_a) \otimes (h_b, v_b) = \bigl(h_a \lor h_b,\;\; h_b \,?\, v_b : (v_a \oplus v_b)\bigr)"
                    display
                  />
                  <p style={{ margin: '0.45rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Whenever <code>h_b = 1</code>, a new segment begins so left-hand history <code>v_a</code> resets!
                    Every element across all segments finishes in uniform <MathFormula tex="O(\log n)" /> span.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify that <MathFormula tex="\otimes" /> on <code>(head_flag, value)</code> pairs is genuinely{' '}
                <strong>associative</strong>! Check both cases for <code>((h_a, v_a) ⊗ (h_b, v_b)) ⊗ (h_c, v_c)</code>{' '}
                versus <code>(h_a, v_a) ⊗ ((h_b, v_b) ⊗ (h_c, v_c))</code>:
              </p>
              <ul>
                <li>
                  If <code>h_c = 1</code>, both parenthesizations output <code>(h_a ∨ h_b ∨ 1, v_c)</code>.
                </li>
                <li>
                  If <code>h_c = 0</code> and <code>h_b = 1</code>, both output <code>(h_a ∨ 1, v_b ⊕ v_c)</code>.
                </li>
                <li>
                  If <code>h_c = 0</code> and <code>h_b = 0</code>, both output{' '}
                  <code>(h_a, (v_a ⊕ v_b) ⊕ v_c)</code> (using associativity of <MathFormula tex="\oplus" />).
                </li>
              </ul>
              <p>
                Because <MathFormula tex="\otimes" /> is associative, Blelloch scan works unmodified on flat arrays of
                irregular trees, graphs, and sparse matrix rows—eliminating tail-core stragglers!
              </p>
            </>
          ),
          terms: ['Parallel Split (Partition)', 'Segmented Scan'],
        },
        {
          id: 'decoupled-lookback-sota-scan',
          title: 'Memory-Bound Reality: Single-Pass Scan with Decoupled Look-Back',
          subtitle: 'Cutting global DRAM traffic from 3×–4× passes down to 1× read + 1× write per element',
          tag: 'Mechanism · Production Scan',
          fragments: 2,
          takeaway:
            'Classic multi-block Blelloch hits DRAM 3–4 times per element; Merrill & Garland’s Decoupled Look-Back pipelines tile aggregates X→A→P so each tile reads and writes global DRAM exactly once.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DecoupledLookbackSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Textbook Blelloch Hits a DRAM Wall</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="n = 10^8" /> elements, the whole array does not fit in fast on-chip SRAM.
                      Classic "Reduce-then-Scan" requires: (1) read array &amp; write per-block totals, (2) scan block
                      totals, (3) re-read entire array &amp; write final sums = <strong>3 global Dynamic Random-Access
                      Memory (DRAM) passes</strong> (~1.2 GB traffic for 400 MB input)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Single-Pass Look-Back (NVIDIA CUB / Thrust)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Each Compute Unified Device Architecture (CUDA) thread block (tile) computes its local sum in SRAM
                      and atomically publishes descriptor <code>A</code> (aggregate). It then walks backward across
                      predecessor descriptors until hitting the first <code>P</code> (inclusive prefix), computes its
                      own <code>P</code>, and writes final outputs in <strong>1 DRAM read + 1 DRAM write</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Scan has tiny arithmetic intensity (roughly 1–2 integer additions per 4–8 bytes loaded), so on modern CPUs
                and GPUs it is overwhelmingly <strong>memory-bandwidth bound</strong>, not Arithmetic Logic Unit (ALU)
                bound.
              </p>
              <Callout kind="production" title="Production Scan Kernels: CUB DeviceScan & CPU Thread-Local Prefix">
                In NVIDIA’s <strong>CUDA UnBound (CUB)</strong> library (<code>cub::DeviceScan::ExclusiveSum</code>),
                Merrill–Garland Decoupled Look-Back saturates over 85–90% of peak High Bandwidth Memory (HBM) bandwidth by executing in a single
                kernel launch with <MathFormula tex="2n" /> global memory transactions instead of <MathFormula tex="3n" />{' '}
                or <MathFormula tex="4n" />. On multi-core CPUs (<code>std::exclusive_scan</code> with parallel
                execution policy), a 2-pass coarse chunked scan (each core reduces its L2-sized chunk, tiny{' '}
                <MathFormula tex="P" />-element scan on core totals, each core scans its chunk in-cache) similarly keeps
                DRAM traffic to ~2 passes while avoiding cross-socket cache coherence stalls.
              </Callout>
            </>
          ),
          terms: ['Decoupled Look-Back'],
          references: [
            {
              label: 'Single-pass Parallel Prefix Scan with Decoupled Look-back',
              authors: 'Merrill, D., & Garland, M.',
              venue: 'NVIDIA Technical Report NVR-2016-002',
              year: 2016,
              note: 'Introduces the X/A/P tile state machine used in NVIDIA CUB and modern GPU scan primitives.',
            },
          ],
        },
        {
          id: 'check-compaction-and-lookback',
          title: 'Diagnostic Check: Stream Compaction Scatter & Scan Passes',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'In Stream Compaction, element i with flag[i] = 1 writes to out[excl_scan(flag)[i]] without atomics, and Decoupled Look-Back cuts global DRAM passes to 1 read + 1 write.',
          visual: (
            <CheckQuestion
              scenario="An input array in = [5, 12, 3, 19, 8, 25, 14] is filtered in parallel with predicate (x >= 10), yielding flag = [0, 1, 0, 1, 0, 1, 1]."
              prompt="Using Stream Compaction (Map → Exclusive Scan → Scatter), what exact output slot does element 25 (at index 5) write to, and why are zero atomic operations required?"
              options={[
                {
                  id: 'a',
                  label: 'out[2]; exclusive scan gives [0, 0, 1, 1, 2, 2, 3], giving each kept element a unique index',
                  detail: 'Only two kept items (12 and 19) precede index 5, so scatter destinations never collide.',
                },
                {
                  id: 'b',
                  label: 'out[3]; inclusive scan gives [0, 1, 1, 2, 2, 3, 4], so index 5 writes to out[3]',
                  detail: 'Inclusive scan directly assigns 0-based destination indices without shifting.',
                },
                {
                  id: 'c',
                  label: 'out[2]; an atomic Fetch-and-Add counter assigns slot 2 once index 5 acquires the lock',
                  detail: 'Atomic FAA ensures deterministic order across concurrent threads.',
                },
                {
                  id: 'd',
                  label: 'out[4]; binary split moves zeros to the front and kept items to the tail',
                  detail: 'Partitioning reverses the kept elements relative to their input indices.',
                },
              ]}
              correctId="a"
              explanation="With flag = [0, 1, 0, 1, 0, 1, 1], the exclusive prefix scan of flag is [0, 0, 1, 1, 2, 2, 3]. Element 25 at index 5 has flag[5] = 1 and excl_scan[5] = 2, so it writes directly to out[2]. Because every index i with flag[i] = 1 has a strictly larger prefix sum than all earlier kept indices, all scatter addresses are guaranteed disjoint—zero atomics or locks needed."
            />
          ),
          notes: (
            <>
              <p>
                Contrast option (a) and (b): inclusive scan gives 1-based counts (<code>[0, 1, 1, 2, 2, 3, 4]</code>), so
                you would have to subtract 1 (<code>incl[i] - 1</code>) for 0-based arrays—whereas exclusive scan yields
                exact 0-based destination indices directly!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
