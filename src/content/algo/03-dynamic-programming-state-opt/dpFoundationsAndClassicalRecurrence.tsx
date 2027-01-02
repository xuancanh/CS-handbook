import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function FibonacciOverlapSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Naive recursive Fibonacci repeating fib(2) and fib(1) across 15 calls versus a 6-cell DP table solving each state once"
    >
      <defs>
        <marker id="algo3-fib-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="algo3-fib-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Naive recursive tree */}
      <rect x="12" y="10" width="468" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="28" y="31" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Naive Recursion: fib(5) Repeats the Same Work
      </text>

      {/* Level 0 */}
      <rect x="210" y="42" width="72" height="24" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="246" y="58" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        fib(5)
      </text>

      {/* Edges L0 -> L1 */}
      <line x1="226" y1="66" x2="158" y2="82" stroke="var(--danger)" strokeWidth="1.3" markerEnd="url(#algo3-fib-arr)" />
      <line x1="266" y1="66" x2="334" y2="82" stroke="var(--danger)" strokeWidth="1.3" markerEnd="url(#algo3-fib-arr)" />

      {/* Level 1 */}
      <rect x="114" y="84" width="68" height="24" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="148" y="100" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        fib(4)
      </text>
      <rect x="310" y="84" width="68" height="24" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="344" y="100" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        fib(3)
      </text>

      {/* Edges L1 -> L2 */}
      <line x1="130" y1="108" x2="96" y2="124" stroke="var(--danger)" strokeWidth="1.2" markerEnd="url(#algo3-fib-arr)" />
      <line x1="166" y1="108" x2="196" y2="124" stroke="var(--danger)" strokeWidth="1.2" markerEnd="url(#algo3-fib-arr)" />
      <line x1="326" y1="108" x2="296" y2="124" stroke="var(--danger)" strokeWidth="1.2" markerEnd="url(#algo3-fib-arr)" />
      <line x1="362" y1="108" x2="394" y2="124" stroke="var(--danger)" strokeWidth="1.2" markerEnd="url(#algo3-fib-arr)" />

      {/* Level 2 */}
      <rect x="56" y="126" width="64" height="23" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="88" y="141" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        fib(3)
      </text>
      <rect x="168" y="126" width="64" height="23" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="200" y="141" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        fib(2)
      </text>
      <rect x="262" y="126" width="64" height="23" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="294" y="141" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        fib(2)
      </text>
      <rect x="368" y="126" width="64" height="23" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="400" y="141" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        fib(1)
      </text>

      {/* Level 3 under left fib(3) */}
      <line x1="74" y1="149" x2="62" y2="164" stroke="var(--danger)" strokeWidth="1.1" markerEnd="url(#algo3-fib-arr)" />
      <line x1="102" y1="149" x2="116" y2="164" stroke="var(--danger)" strokeWidth="1.1" markerEnd="url(#algo3-fib-arr)" />
      <rect x="28" y="166" width="58" height="24" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="57" y="182" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        fib(2)
      </text>
      <rect x="94" y="166" width="58" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="123" y="182" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        fib(1)
      </text>

      {/* Summary pill */}
      <rect x="168" y="166" width="296" height="24" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="316" y="182" textAnchor="middle" fontSize="9.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        fib(2) solved 3× · 15 calls total for n=5
      </text>

      {/* Right: Cached DP array */}
      <rect x="496" y="10" width="332" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="512" y="31" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. With a Table: Compute Each Once
      </text>
      <text x="512" y="49" fontSize="9.9" fill="var(--text-muted)">
        Base cases first, then dp[i] = dp[i-1] + dp[i-2]
      </text>

      {[
        { i: 0, v: 0, base: true },
        { i: 1, v: 1, base: true },
        { i: 2, v: 1, base: false },
        { i: 3, v: 2, base: false },
        { i: 4, v: 3, base: false },
        { i: 5, v: 5, base: false },
      ].map((cell, idx) => {
        const cx = 512 + idx * 50;
        return (
          <g key={`fib-cell-${cell.i}`}>
            <text x={cx + 22} y="75" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              [{cell.i}]
            </text>
            <rect
              x={cx}
              y="82"
              width="44"
              height="40"
              rx="7"
              fill={cell.base ? 'var(--accent-soft)' : cell.i === 5 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={cell.base ? 'var(--accent)' : cell.i === 5 ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth={cell.i === 5 ? 1.8 : 1.3}
            />
            <text x={cx + 22} y="107" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {cell.v}
            </text>
          </g>
        );
      })}

      {/* Arrows showing dp[5] reading dp[3] and dp[4] */}
      <path d="M 684 122 C 684 146, 784 146, 784 126" fill="none" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#algo3-fib-ok)" />
      <path d="M 734 122 C 734 136, 774 136, 774 126" fill="none" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#algo3-fib-ok)" />
      <text x="662" y="156" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        dp[5] reads dp[4]=3 and dp[3]=2 → 5
      </text>

      <rect x="512" y="166" width="300" height="24" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="662" y="182" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        6 unique states solved once: O(n) time!
      </text>
    </svg>
  );
}

function DpSubproblemTreeVsDagSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Divide-and-Conquer disjoint subproblem tree versus Dynamic Programming overlapping subproblems collapsed into a Directed Acyclic Graph"
    >
      <defs>
        <marker id="algo3-tree-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo3-dag-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Panel: Divide-and-Conquer Disjoint Tree */}
      <rect x="12" y="10" width="396" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Divide-and-Conquer (D&amp;C) — Disjoint Tree
      </text>
      <text x="28" y="49" fontSize="10" fill="var(--text-muted)">
        Subproblems do NOT overlap (e.g., MergeSort slices)
      </text>

      <rect x="148" y="64" width="124" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="210" y="83" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        solve(0..7)
      </text>

      <line x1="185" y1="94" x2="122" y2="118" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#algo3-tree-arr)" />
      <line x1="235" y1="94" x2="298" y2="118" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#algo3-tree-arr)" />

      <rect x="46" y="122" width="136" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="114" y="140" textAnchor="middle" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--text)">
        solve(0..3)
      </text>
      <rect x="238" y="122" width="136" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="306" y="140" textAnchor="middle" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--text)">
        solve(4..7)
      </text>

      <rect x="28" y="166" width="364" height="38" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="210" y="189" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--accent)">
        Zero shared nodes: caching adds overhead with zero reuse
      </text>

      {/* Right Panel: Dynamic Programming Overlapping DAG */}
      <rect x="432" y="10" width="396" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="448" y="32" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Dynamic Programming (DP) — State DAG
      </text>
      <text x="448" y="49" fontSize="10" fill="var(--text-muted)">
        Overlapping subproblems collapse in a Directed Acyclic Graph (DAG)
      </text>

      <rect x="572" y="62" width="116" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="630" y="80" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        dp[4]
      </text>

      <line x1="608" y1="90" x2="546" y2="114" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#algo3-dag-arr)" />
      <line x1="652" y1="90" x2="714" y2="114" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#algo3-dag-arr)" />

      <rect x="472" y="118" width="116" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="530" y="136" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        dp[3]
      </text>
      <rect x="656" y="118" width="132" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="722" y="136" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        dp[2] (reused!)
      </text>

      <line x1="588" y1="132" x2="650" y2="132" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#algo3-dag-arr)" />

      <rect x="448" y="166" width="364" height="38" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="630" y="189" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--ok)">
        dp[2] computed once &amp; memoized: exponential tree → polynomial DAG
      </text>
    </svg>
  );
}

function StateDagTopologicalSvg() {
  return (
    <svg
      viewBox="0 0 840 164"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Topological ordering of DP states showing bottom-up relaxation from source to sink versus Depth-First Search memoization"
    >
      <defs>
        <marker id="algo3-topo-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="8" width="816" height="148" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Topological Evaluation Order: Bottom-Up Table Sweep vs. Top-Down Depth-First Search (DFS) Memoization
      </text>

      {/* Nodes */}
      {[
        { id: 'v0 (base)', x: 40, val: 'dp=0' },
        { id: 'v1', x: 240, val: 'dp=3' },
        { id: 'v2', x: 440, val: 'dp=5' },
        { id: 'v3 (sink)', x: 640, val: 'dp=9' },
      ].map((n) => (
        <g key={n.id}>
          <rect x={n.x} y="54" width="144" height="48" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x={n.x + 72} y="75" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.id}
          </text>
          <text x={n.x + 72} y="93" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            {n.val}
          </text>
        </g>
      ))}

      {/* Arrows */}
      <line x1="184" y1="78" x2="234" y2="78" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo3-topo-arr)" />
      <line x1="384" y1="78" x2="434" y2="78" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo3-topo-arr)" />
      <line x1="584" y1="78" x2="634" y2="78" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo3-topo-arr)" />
      <path d="M 112 54 C 210 28, 410 28, 512 54" fill="none" stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#algo3-topo-arr)" />

      <text x="420" y="136" textAnchor="middle" fontSize="10.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Every transition u → v goes strictly left-to-right: dp[v] = min/max over predecessors u (no cycles ⇒ well-defined order)
      </text>
    </svg>
  );
}

function KnapsackMiniTableSvg() {
  const rows = [
    { label: 'i=0 (none)', vals: [0, 0, 0, 0, 0, 0] },
    { label: 'i=1 (2, $3)', vals: [0, 0, 3, 3, 3, 3] },
    { label: 'i=2 (3, $4)', vals: [0, 0, 3, 4, 4, 7] },
    { label: 'i=3 (4, $5)', vals: [0, 0, 3, 4, 5, 7] },
  ];

  return (
    <svg
      viewBox="0 0 840 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Small 0/1 Knapsack 2D table dp[i][w] for 3 items and capacity W=5 showing the decision at dp[2][5]"
    >
      <defs>
        <marker id="algo3-ks2d-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: 2D numeric table */}
      <rect x="12" y="8" width="516" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
        dp[i][w] = Best value using first i items, weight ≤ w
      </text>

      {/* Column headers */}
      {[0, 1, 2, 3, 4, 5].map((w) => (
        <text
          key={`ks-w-${w}`}
          x={169 + w * 62}
          y="53"
          textAnchor="middle"
          fontSize="10.2"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill="var(--accent)"
        >
          w={w}
        </text>
      ))}

      {/* Rows */}
      {rows.map((row, i) => {
        const ry = 62 + i * 33;
        return (
          <g key={`ks-r-${i}`}>
            <text x="26" y={ry + 19} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {row.label}
            </text>
            {row.vals.map((val, w) => {
              const cx = 142 + w * 62;
              const isTarget = i === 2 && w === 5;
              const isSkipPred = i === 1 && w === 5;
              const isTakePred = i === 1 && w === 2;
              return (
                <g key={`ks-c-${i}-${w}`}>
                  <rect
                    x={cx}
                    y={ry}
                    width="54"
                    height="27"
                    rx="5"
                    fill={
                      isTarget
                        ? 'var(--ok-soft)'
                        : isTakePred
                        ? 'var(--accent-soft)'
                        : isSkipPred
                        ? 'var(--warn-soft)'
                        : 'var(--bg-subtle)'
                    }
                    stroke={
                      isTarget
                        ? 'var(--ok)'
                        : isTakePred
                        ? 'var(--accent)'
                        : isSkipPred
                        ? 'var(--warn)'
                        : 'var(--border-strong)'
                    }
                    strokeWidth={isTarget || isTakePred || isSkipPred ? 1.8 : 1}
                  />
                  <text
                    x={cx + 27}
                    y={ry + 18}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {val}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Arrows into dp[2][5] */}
      <line x1="320" y1="109" x2="450" y2="140" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#algo3-ks2d-arr)" />
      <line x1="479" y1="122" x2="479" y2="127" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#algo3-ks2d-arr)" />

      {/* Right: Explanation card */}
      <rect x="544" y="8" width="284" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="562" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Choice at Cell dp[2][5]
      </text>
      <text x="562" y="56" fontSize="10" fontFamily="var(--font-mono)" fill="var(--warn)">
        Skip item 2: dp[1][5] = 3
      </text>
      <text x="562" y="78" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        Take item 2: dp[1][5-3]+4 = 7
      </text>
      <text x="562" y="100" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Winner: max(3, 7) = 7
      </text>

      <line x1="562" y1="118" x2="810" y2="118" stroke="var(--border)" strokeWidth="1" />

      <text x="562" y="139" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Why 1D Scans Backward (5 → 3)
      </text>
      <text x="562" y="160" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        dp[5] needs OLD dp[2] (row 1).
      </text>
      <text x="562" y="178" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Updating 5→3 keeps dp[2] untouched!
      </text>
    </svg>
  );
}

function EditDistanceGridSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Dynamic Programming cell dependency stencil for Longest Common Subsequence and Levenshtein Edit Distance"
    >
      <defs>
        <marker id="algo3-ed-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="12" y="8" width="816" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        2D Alignment Stencil at (i, j) — Longest Common Subsequence (LCS) &amp; Levenshtein Edit Distance
      </text>

      {/* Predecessor cells */}
      <rect x="64" y="48" width="170" height="50" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="149" y="70" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        dp[i-1][j-1]
      </text>
      <text x="149" y="88" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Match (+0) / Sub (+1)
      </text>

      <rect x="316" y="48" width="170" height="50" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="401" y="70" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        dp[i-1][j]
      </text>
      <text x="401" y="88" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Delete A[i] (+1)
      </text>

      <rect x="64" y="132" width="170" height="50" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="149" y="154" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        dp[i][j-1]
      </text>
      <text x="149" y="172" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        Insert B[j] (+1)
      </text>

      <rect x="316" y="132" width="170" height="50" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="401" y="154" textAnchor="middle" fontSize="11.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        dp[i][j]
      </text>
      <text x="401" y="172" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Current prefix state
      </text>

      {/* Stencil arrows */}
      <line x1="234" y1="86" x2="312" y2="140" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo3-ed-arr)" />
      <line x1="401" y1="98" x2="401" y2="126" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo3-ed-arr)" />
      <line x1="234" y1="157" x2="310" y2="157" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo3-ed-arr)" />

      {/* Right summary card */}
      <rect x="520" y="48" width="292" height="134" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="536" y="72" fontSize="11" fontWeight="700" fill="var(--text)">
        Score-Only vs. Full Traceback
      </text>
      <text x="536" y="96" fontSize="9.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Full matrix: O(nm) time, O(nm) RAM
      </text>
      <text x="536" y="118" fontSize="9.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • 2-row buffer: O(min(n,m)) score only
      </text>
      <text x="536" y="140" fontSize="9.9" fontFamily="var(--font-mono)" fill="var(--ok)">
        • Hirschberg: O(nm) time, O(min(n,m))
      </text>
      <text x="536" y="158" fontSize="9.9" fontFamily="var(--font-mono)" fill="var(--ok)">
          RAM WITH full optimal alignment!
      </text>
    </svg>
  );
}

export const dpFoundationsTopic: Topic = {
  id: 'dp-foundations-classical-recurrences',
  number: '4.1',
  title: 'Optimal Substructure, DAG Formulations & Classical Recurrences',
  summary:
    'Formalize when Dynamic Programming applies, interpret every DP as topological relaxation on a Directed Acyclic Graph, master 0/1 Knapsack rolling arrays, and compress Edit Distance / LCS traceback to linear space via Hirschberg.',
  status: 'ready',
  sections: [
    {
      id: 'dp-axioms-and-dag',
      number: '4.1.1',
      title: 'Optimal Substructure, Overlap & DAG Shortest/Longest Paths',
      depth: 'concept',
      summary:
        'Start from a zero-jargon Fibonacci example, separate Dynamic Programming from Divide-and-Conquer, verify optimal substructure against cyclic failures, and unify memoization with topological DAG relaxation.',
      prerequisites: ['Chapter 2 (algo-01-amortized)', 'Chapter 1 (DAGs)'],
      terms: [
        'Optimal Substructure',
        'Overlapping Subproblems',
        'Directed Acyclic Graph (DAG)',
        'Memoization vs. Tabulation',
      ],
      slides: [
        {
          id: 'dp-zero-jargon-primer',
          title: 'What Is Dynamic Programming? Never Solve the Same Subproblem Twice',
          subtitle: 'From naive recursive Fibonacci to a plain-English glossary of every DP building block',
          tag: 'Primer · Zero-Jargon Opening',
          fragments: 0,
          takeaway:
            'Dynamic Programming is simply careful bookkeeping: define a compact subproblem state, write its base cases and recurrence, and store each answer once so overlapping calls never repeat.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FibonacciOverlapSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Core Recipe (What You Write)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                    <strong>State:</strong> the small label naming a subproblem (e.g., <code>dp[i]</code> = the{' '}
                    <em>i</em>-th Fibonacci number).<br />
                    <strong>Base Case:</strong> trivial starting answers (<code>dp[0]=0, dp[1]=1</code>).<br />
                    <strong>Transition:</strong> the rule combining smaller states into larger ones (
                    <code>dp[i] = dp[i-1] + dp[i-2]</code>).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Key Terms (How &amp; Why It Works)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.48, color: 'var(--text-secondary)' }}>
                    <strong>Optimal Substructure:</strong> best whole answer uses best piece answers.<br />
                    <strong>Overlapping Subproblems:</strong> recursion repeats identical states.<br />
                    <strong>Memoization (Top-Down) vs. Tabulation (Bottom-Up):</strong> recursion plus cache vs.
                    looping a table in <strong>DAG topological order</strong> (dependencies first).
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you compute <code>fib(5)</code> with the plain textbook recursion{' '}
                <code>fib(n) = fib(n-1) + fib(n-2)</code>. Follow the red tree on the left: to answer one small
                question, the function asks for <code>fib(3)</code> twice, <code>fib(2)</code> three separate times,
                and <code>fib(1)</code> five times—15 calls total, and for <code>n = 50</code> it explodes past a
                quadrillion steps.
              </p>
              <p>
                Dynamic Programming fixes that waste with one simple rule: write each subproblem’s answer down the
                first time you compute it, and look it up forever after. On the right, a six-slot array solves{' '}
                <code>dp[0]</code> through <code>dp[5]</code> exactly once, collapsing exponential work into a straight
                linear pass.
              </p>
              <p>
                Read the two glossary boxes before moving on. You can implement that same bookkeeping either top-down
                by caching recursive calls (memoization) or bottom-up by filling an array in dependency order
                (tabulation). Next, we turn that intuition into the two formal tests that tell you when DP actually
                works.
              </p>
            </>
          ),
          terms: ['Optimal Substructure', 'Overlapping Subproblems', 'Memoization vs. Tabulation'],
        },
        {
          id: 'dp-axioms-substructure-overlap',
          title: 'When Dynamic Programming (DP) Applies: Substructure vs. Overlap',
          subtitle: 'Collapsing exponential recursion trees into a polynomial Directed Acyclic Graph (DAG) of states',
          tag: 'Concept · DP Axioms',
          fragments: 2,
          takeaway:
            'Dynamic Programming requires two orthogonal properties: Optimal Substructure (for correctness) and Overlapping Subproblems (for asymptotic speedup over brute force).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DpSubproblemTreeVsDagSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Optimal Substructure (Correctness)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      An optimal global solution must contain optimal solutions to its subproblems, with{' '}
                      <strong>independent</strong> remaining choices. Shortest paths satisfy this;{' '}
                      <em>longest simple paths</em> on cyclic graphs fail because reusing a vertex forbids subpaths
                      from choosing freely.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">2. Overlapping Subproblems (Efficiency)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Recursive expansion hits the exact same state repeatedly. Caching each state in a table converts
                      an exponential recursion tree into a single sweep over{' '}
                      <MathFormula tex="|V_{\text{states}}|" /> unique vertices and{' '}
                      <MathFormula tex="|E_{\text{trans}}|" /> transitions.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Coined by Richard Bellman (1957), Dynamic Programming succeeds only when two separate conditions hold
                at the same time. Optimal substructure guarantees correctness, while overlapping subproblems deliver
                the speedup. Compare Panels A and B above: MergeSort splits an array into completely disjoint halves,
                so it satisfies optimal substructure yet gains nothing from caching.
              </p>
              <p>
                By contrast, Panel B merges repeated calls to <code>dp[2]</code> into a single shared node, turning
                an exponential tree into a compact graph. Whenever you suspect optimal substructure might fail, ask
                whether picking the best prefix restricts which choices remain legal in the suffix. In Longest Simple
                Path on a graph with cycles, visiting vertex <MathFormula tex="x" /> early forbids visiting it again
                later, breaking independence unless the visited set becomes part of the state.
              </p>
              <p>
                Checking both properties up front saves hours of debugging wrong recurrences. Once you know the state
                captures every constraint that matters, the transition graph automatically takes a clean geometric
                shape—a Directed Acyclic Graph—which we examine next.
              </p>
              <Callout kind="invariant" title="Markov State Principle">
                Your DP state tuple must capture every past decision that constrains future transitions—nothing more,
                nothing less. Extra history bloats space; missing history breaks optimal substructure.
              </Callout>
            </>
          ),
          terms: ['Optimal Substructure', 'Overlapping Subproblems', 'Directed Acyclic Graph (DAG)'],
          references: [
            {
              label: 'Dynamic Programming',
              authors: 'Bellman, R.',
              venue: 'Princeton University Press',
              year: 1957,
            },
            {
              label: 'Introduction to Algorithms (4th ed., Chapter 14: Dynamic Programming)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'dp-as-dag-topological',
          title: 'Every Dynamic Program Is a Path Problem on a State DAG',
          subtitle: 'Topological relaxation unifies bottom-up tabulation and top-down Depth-First Search (DFS) memoization',
          tag: 'Concept · State DAG',
          fragments: 0,
          takeaway:
            'A valid DP transition graph must be acyclic; top-down DFS memoization discovers a reverse topological order lazily, whereas bottom-up loops scan a static topological order sequentially.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateDagTopologicalSvg />
              <Derivation
                title="DP Recurrence as DAG Shortest / Longest Path"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Define State Vertices & Transition Edges',
                    tex: 'G = (V, E), \\quad (u \\to v) \\in E \\iff \\text{state } v \\text{ directly depends on } u',
                    note: 'Acyclicity is mandatory: if v depends on u and u depends on v, the recurrence has no well-founded base case.',
                  },
                  {
                    label: 'Topological Relaxation (Bellman Equation)',
                    tex: '\\mathrm{dp}[v] = \\min_{(u \\to v) \\in E} \\bigl(\\mathrm{dp}[u] + w(u, v)\\bigr) \\quad \\text{(or } \\max\\text{)}',
                    note: 'Processing vertices in topological order guarantees every predecessor dp[u] is finalized before dp[v] is computed.',
                  },
                  {
                    label: 'Top-Down Memoization vs. Bottom-Up Tabulation',
                    tex: 'T_{\\text{DP}} = O(|V| + |E|), \\quad \\text{Top-Down visits reachable } V_r \\subseteq V',
                    note: 'Top-down DFS skips unreachable states (great for sparse DAGs) but incurs recursion stack frames; bottom-up enables sequential cache prefetching and rolling-array space drops.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Every valid dynamic program secretly defines a Directed Acyclic Graph where each state is a vertex and
                each dependency is a directed arrow. In the diagram above, every arrow points strictly left to right:
                that guarantees no circular dependency exists, so base case <code>v0</code> settles first, then{' '}
                <code>v1</code>, then <code>v2</code>, and finally <code>v3</code>.
              </p>
              <p>
                Seeing DP as a DAG makes runtime analysis effortless. Each vertex is evaluated once and each transition
                edge is inspected once, yielding <MathFormula tex="\Theta(|V| + |E|)" /> total work regardless of
                whether you pull answers from predecessors or push updates forward to successors.
              </p>
              <p>
                This view also clarifies when to pick top-down versus bottom-up code. Top-down DFS memoization shines
                when only a tiny fraction of states are reachable, because it skips dead regions automatically.
                Bottom-up tabulation wins when almost every state matters, because flat loops stay cache-friendly,
                avoid stack overflows, and let us discard old rows in memory.
              </p>
              <Callout kind="production" title="Cache Locality & Stack Safety">
                In C++/Rust systems code, bottom-up tabulation over contiguous arrays eliminates call-stack overflow
                risk on deep chains (<MathFormula tex="n &gt; 10^5" />) and allows compilers to auto-vectorize inner
                loops or drop old layers from RAM.
              </Callout>
            </>
          ),
          terms: ['Directed Acyclic Graph (DAG)', 'Memoization vs. Tabulation'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed., Ch. 22.2: Single-Source Shortest Paths in DAGs)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'dp-check-substructure',
          title: 'Diagnostic Check: Optimal Substructure & State Cycles',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'Longest simple path fails standard vertex-only DP on cyclic graphs because subproblems are coupled by the forbidden visited-vertex set; DAGs have no cycles so vertex-only state suffices.',
          visual: (
            <CheckQuestion
              scenario="You need the Longest Simple Path (no repeated vertices) from s to t in an unweighted graph G with positive edge weights."
              prompt="Why does dp[v] = max_{(u→v)} (dp[u] + w(u, v)) work on a Directed Acyclic Graph (DAG) yet fail on a general graph with cycles?"
              options={[
                {
                  id: 'a',
                  label: 'Cycles couple subpaths via shared vertices, breaking independence',
                  detail: 'A vertex-only state omits which vertices the prefix already consumed.',
                },
                {
                  id: 'b',
                  label: 'Bottom-up tabulation requires negative weights on every cycle',
                  detail: 'Positive edges prevent DFS memoization from terminating on DAGs.',
                },
                {
                  id: 'c',
                  label: 'Shortest paths and longest paths are both intractable on DAGs',
                  detail: 'Topological sorting cannot order vertices with positive weights.',
                },
                {
                  id: 'd',
                  label: 'DAGs have exponential transition edges unless memoized top-down',
                  detail: 'Bottom-up loops revisit vertices multiple times in acyclic graphs.',
                },
              ]}
              correctId="a"
              explanation="On a general graph with cycles, choosing a longest simple prefix s ⇝ u restricts which vertices remain legal in u ⇝ t, violating optimal substructure unless the visited-vertex mask is added to the state (NP-hard in general). On a DAG, no directed path can ever revisit a vertex, so acyclicity guarantees every topological path is automatically simple."
            />
          ),
          notes: (
            <p>
              Test the Markov State Principle on a graph with a cycle. If your DP only remembers the current vertex{' '}
              <code>v</code>, ask yourself what hidden information from the prefix would stop the suffix from reusing
              an already-visited node. Compare that against an acyclic graph before choosing your answer.
            </p>
          ),
        },
      ],
    },
    {
      id: 'knapsack-lcs-edit-hirschberg',
      number: '4.1.2',
      title: '0/1 Knapsack, LCS, Edit Distance & Hirschberg Linear Space',
      depth: 'mechanism',
      summary:
        'Start from a concrete 2D Knapsack table, compress it into a 1D reverse-scanned rolling array, align sequences via LCS and Levenshtein Edit Distance, and recover full alignments in O(min(n, m)) space with Hirschberg.',
      prerequisites: ['Section 4.1.1 (Optimal Substructure & State DAGs)'],
      terms: [
        '0/1 Knapsack',
        'Rolling Array Optimization',
        'Longest Common Subsequence (LCS)',
        'Levenshtein Edit Distance',
        "Hirschberg's Algorithm",
      ],
      slides: [
        {
          id: 'knapsack-intuition-table',
          title: '0/1 Knapsack Intuition: Reading a 2D Table Before Compressing It',
          subtitle: 'Define dp[i][w] on 3 concrete items and see why every row only reads smaller capacities from the row above',
          tag: 'Primer · 2D Table Walkthrough',
          fragments: 0,
          takeaway:
            'In 0/1 Knapsack, dp[i][w] is the best total value using the first i items with weight at most w; each cell compares skipping item i against taking it from row i−1 at capacity w − wt[i].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <KnapsackMiniTableSvg />
              <div className="panel-box">
                <div className="panel-box-title">Formal Recurrence in Plain English</div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  For each item <MathFormula tex="i" /> with weight <MathFormula tex="wt[i]" /> and value{' '}
                  <MathFormula tex="val[i]" />, either <strong>skip</strong> it (value{' '}
                  <MathFormula tex="\mathrm{dp}[i-1][w]" />) or, if <MathFormula tex="w \ge wt[i]" />,{' '}
                  <strong>take</strong> it once (value{' '}
                  <MathFormula tex="\mathrm{dp}[i-1][w - wt[i]] + val[i]" />), keeping whichever is larger.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before compressing anything into a clever one-dimensional loop, anchor the exact meaning of every
                cell. Here we have three indivisible items—weight 2 worth $3, weight 3 worth $4, and weight 4 worth
                $5—and a backpack holding at most <MathFormula tex="W = 5" />. Row <code>i</code> records the best
                haul possible using only the first <code>i</code> items for each budget <code>w</code> from 0 to 5.
              </p>
              <p>
                Look closely at the green cell <code>dp[2][5] = 7</code>. Item 2 weighs 3 and pays $4. If we skip it,
                we inherit <code>dp[1][5] = 3</code> directly above. If we pack it, we spend 3 units of capacity,
                leaving budget 2, so we add $4 to <code>dp[1][2] = 3</code> and earn 7. Notice both arrows originate
                from row <code>i = 1</code>, never from row <code>i = 2</code> itself.
              </p>
              <p>
                That single observation unlocks the rolling-array trick on the next slide. If we keep only one array{' '}
                <code>dp[0..5]</code> and overwrite it from right to left (<code>w = 5</code> down to 3), then when we
                compute <code>dp[5]</code>, slot <code>dp[2]</code> still holds its untouched value from row 1.
              </p>
            </>
          ),
          terms: ['0/1 Knapsack', 'Rolling Array Optimization'],
        },
        {
          id: 'knapsack-01-rolling-array',
          title: '0/1 Knapsack: 2D Table to Reverse-Loop 1D Rolling Array',
          subtitle: 'Why iterating capacity w downward preserves single-use semantics while forward iteration yields Unbounded Knapsack',
          tag: 'Mechanism · Space Compression',
          fragments: 0,
          takeaway:
            'In 1D Knapsack dp[w], scanning w = W down to wt[i] reads untouched row (i−1) values (0/1 Knapsack); scanning w upward reads newly updated row i values (Unbounded Knapsack).',
          visual: (
            <CodeWalkthrough
              title="0/1 Knapsack in O(nW) Time and O(W) Contiguous Space"
              filename="knapsack_01.c"
              language="c"
              code={`int knapsack_01(int n, int W, const int wt[], const int val[], int dp[]) {
    for (int w = 0; w <= W; w++) dp[w] = 0;

    for (int i = 0; i < n; i++) {
        // CRITICAL: Iterate capacity DOWNWARD from W to wt[i]
        for (int w = W; w >= wt[i]; w--) {
            int take = dp[w - wt[i]] + val[i];
            if (take > dp[w]) dp[w] = take;
        }
    }
    return dp[W];
}`}
              steps={[
                {
                  title: '1. Base State Initialization (Row 0)',
                  lines: [2],
                  tag: 'O(W) Space',
                  explanation:
                    'Allocate a single 1D array dp[0..W] initialized to 0. Instead of an n × W matrix, we overwrite dp in-place across all n items.',
                },
                {
                  title: '2. Reverse Capacity Sweep (w = W down to wt[i])',
                  lines: [6],
                  tag: 'Dependency Invariant',
                  explanation:
                    'dp[i][w] depends only on dp[i-1][w] and dp[i-1][w - wt[i]] (strictly smaller indices). Scanning w downward ensures dp[w - wt[i]] still holds row (i-1) when dp[w] is updated.',
                },
                {
                  title: '3. Contrast: Forward Sweep = Unbounded Knapsack',
                  lines: [7, 8],
                  tag: 'Classic Bug / Variant',
                  explanation:
                    'If you accidentally loop w = wt[i]..W upward, dp[w - wt[i]] may already contain item i—allowing item i to be chosen multiple times (the Unbounded Knapsack recurrence).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the C implementation line by line with our 3-item example fresh in mind. Line 2 sets up
                row 0—zero value when no items are considered. For each new item <code>i</code>, the inner loop on
                line 6 sweeps <code>w</code> strictly downward from <code>W</code> to <code>wt[i]</code>, reading only
                smaller indices to the left that have not yet been touched during iteration <code>i</code>.
              </p>
              <p>
                Flipping that single loop condition to run upward silently solves a completely different problem:
                Unbounded Knapsack, where every item has infinite copies. Once you write <code>dp[wt[i]]</code>, later
                capacities like <code>2 * wt[i]</code> immediately see that updated entry and pack the same item a
                second time.
              </p>
              <p>
                Also watch the complexity label: <MathFormula tex="O(nW)" /> is pseudo-polynomial because it scales
                with the numeric magnitude of <MathFormula tex="W" />, not its bit-length{' '}
                <MathFormula tex="\log_2 W" />. When <MathFormula tex="W" /> reaches <MathFormula tex="10^9" /> but
                item values stay small, swap the state to track minimum weight per achievable value instead.
              </p>
              <Callout kind="pitfall" title="Space Compression Forfeits Direct Traceback">
                Collapsing the 2D table to 1D drops memory from <MathFormula tex="O(nW)" /> to{' '}
                <MathFormula tex="O(W)" />, which breaks standard parent-pointer reconstruction unless you store
                bitsets or apply divide-and-conquer (Hirschberg style).
              </Callout>
            </>
          ),
          terms: ['0/1 Knapsack', 'Rolling Array Optimization'],
          references: [
            {
              label: 'Knapsack Problems',
              authors: 'Kellerer, H., Pferschy, U. & Pisinger, D.',
              venue: 'Springer',
              year: 2004,
            },
          ],
        },
        {
          id: 'lcs-and-levenshtein-grid',
          title: 'Sequence Alignment: Longest Common Subsequence (LCS) & Edit Distance',
          subtitle: 'Two-dimensional grid DAGs comparing prefix alignments in O(nm) time',
          tag: 'Mechanism · String DP',
          fragments: 2,
          takeaway:
            'LCS maximizes common characters via 2D prefix transitions; Levenshtein Edit Distance minimizes single-character insert, delete, and substitution costs over the exact same O(nm) grid DAG.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <EditDistanceGridSvg />
              <div className="panel-box">
                <div className="panel-box-title">State Definition &amp; Tiny Worked Example: &quot;CAT&quot; → &quot;CUT&quot;</div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  <strong>dp[i][j]</strong> compares prefix <code>A[1..i]</code> against prefix <code>B[1..j]</code>.
                  Border row/col start at <code>0,1,2,3</code> (pure deletes or inserts). At <code>(1,1)</code>,{' '}
                  <code>C==C</code> matches diagonally (<strong>Edit=0, LCS=1</strong>). At <code>(2,2)</code>,{' '}
                  <code>A≠U</code> takes substitute cost +1 (<strong>Edit=1, LCS=1</strong>). At <code>(3,3)</code>,{' '}
                  <code>T==T</code> carries diagonally (<strong>Edit=1, LCS=2</strong> = <code>&quot;CT&quot;</code>).
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. LCS vs. Levenshtein Recurrence</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For prefixes <MathFormula tex="A[1..i], B[1..j]" />: <strong>LCS</strong> takes{' '}
                      <MathFormula tex="1 + \mathrm{lcs}[i-1][j-1]" /> on match else{' '}
                      <MathFormula tex="\max(\mathrm{lcs}[i-1][j], \mathrm{lcs}[i][j-1])" />.{' '}
                      <strong>Edit Distance</strong> takes <MathFormula tex="\min" /> of Delete, Insert, and
                      Match/Replace (<MathFormula tex="+0" /> or <MathFormula tex="+1" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">2. Memory Bottleneck on Long Sequences</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Aligning two <MathFormula tex="10^5" />-character files or genomes in a full{' '}
                      <code>int32</code> grid consumes <MathFormula tex="40\text{ GiB}" /> of RAM. Keeping two rolling
                      rows of the shorter string shrinks memory to <MathFormula tex="O(\min(n, m))" />—losing only
                      the traceback path.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Two classic string problems share the exact same three-neighbor grid stencil shown above. Every cell{' '}
                <code>dp[i][j]</code> answers a question purely about the first <code>i</code> characters of string{' '}
                <code>A</code> and the first <code>j</code> characters of string <code>B</code>. Stepping right
                inserts a character from <code>B</code>, stepping down deletes a character from <code>A</code>, and
                stepping diagonally pairs <code>A[i]</code> with <code>B[j]</code> directly.
              </p>
              <p>
                Trace <code>&quot;CAT&quot;</code> to <code>&quot;CUT&quot;</code> to feel how both recurrences behave.
                Matching letters give free diagonal progress for Edit Distance (+0) and score +1 for LCS. When
                substitutions are disallowed—meaning only insertions and deletions of cost 1 are allowed—the two
                metrics lock together via{' '}
                <MathFormula tex="\text{Edit}_{\text{indel}}(A, B) = n + m - 2 \cdot \text{LCS}(A, B)" />.
              </p>
              <p>
                Because each row depends only on itself and the previous row, computing the scalar score needs just two
                short 1D arrays. Recovering the actual edit script without holding the full 40 GiB matrix brings us
                straight to Hirschberg’s clever midpoint trick.
              </p>
              <Callout kind="invariant" title="Loop Over Shorter String for Rolling Rows">
                Always orient the inner column dimension to <MathFormula tex="\min(n, m)" /> (swapping{' '}
                <MathFormula tex="A" /> and <MathFormula tex="B" /> if <MathFormula tex="m &gt; n" />), keeping the
                working buffer inside L1/L2 CPU cache.
              </Callout>
            </>
          ),
          terms: ['Longest Common Subsequence (LCS)', 'Levenshtein Edit Distance'],
          references: [
            {
              label: 'Binary codes capable of correcting deletions, insertions, and reversals',
              authors: 'Levenshtein, V. I.',
              venue: 'Soviet Physics Doklady, 10(8), pp. 707–710',
              year: 1966,
            },
            {
              label: 'The String-to-String Correction Problem',
              authors: 'Wagner, R. A. & Fischer, M. J.',
              venue: 'Journal of the ACM, 21(1), pp. 168–173',
              year: 1974,
            },
          ],
        },
        {
          id: 'hirschberg-linear-space',
          title: 'Hirschberg’s Algorithm: Full Alignment in O(min(n, m)) Space',
          subtitle: 'Combining Divide-and-Conquer with two 1D DP sweeps to reconstruct the optimal path without storing the grid',
          tag: 'Mechanism · Space-Time Trade-Off',
          fragments: 0,
          takeaway:
            'Hirschberg splits string A at mid = n/2, runs forward and reverse 1D DP sweeps to find optimal split k* in B, and recurses—cutting space from O(nm) to O(min(n, m)) at only 2× total work.',
          visual: (
            <Derivation
              title="Hirschberg Divide-and-Conquer Space Reduction"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Split Row Space at Midpoint mid = floor(n / 2)',
                  tex: '\\mathrm{dist}(A[0..n], B[0..m]) = \\min_{0 \\le k \\le m} \\Bigl( \\mathrm{fwd}(A[0..\\text{mid}], B[0..k]) + \\mathrm{bwd}(A[\\text{mid}..n], B[k..m]) \\Bigr)',
                  note: 'Any shortest path from (0, 0) to (n, m) must cross row mid at some column k*. Finding k* only needs two 1D score arrays!',
                },
                {
                  label: '2. Forward & Reverse O(m) Score Sweeps',
                  tex: 'S_{\\text{top}}[k] = \\mathrm{dp}(\\text{prefix } A_L, B[0..k]), \\quad S_{\\text{bot}}[k] = \\mathrm{dp}(\\text{rev}(A_R), \\text{rev}(B[k..m]))',
                  note: 'Compute S_top in O(m) space, compute S_bot in O(m) space, then pick k* = argmin_k (S_top[k] + S_bot[k]). Reuse the same O(m) scratch arrays.',
                },
                {
                  label: '3. Geometric Series Time Bound (Still O(nm)!)',
                  tex: 'T(n, m) = c\\cdot nm + T\\!\\left(\\tfrac{n}{2}, k^*\\right) + T\\!\\left(\\tfrac{n}{2}, m - k^*\\right) \\le c\\cdot nm \\sum_{d=0}^{\\infty} \\left(\\tfrac{1}{2}\\right)^d = 2 c\\cdot nm',
                  note: 'At depth d, subproblems partition B so their column widths still sum to m, while row heights halve: total work is at most 2× a single DP pass!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Two-row rolling arrays seemed to force an unhappy choice: save memory and lose the alignment path, or
                keep the whole grid and blow out RAM. Dan Hirschberg (1975) eliminated that trade-off with a geometric
                insight: any path from the top-left corner <code>(0, 0)</code> to the bottom-right corner{' '}
                <code>(n, m)</code> has to cross the middle row <code>mid = n / 2</code> at some column{' '}
                <code>k*</code>.
              </p>
              <p>
                To discover <code>k*</code>, we run one score-only 1D sweep down the top half to measure the cost from{' '}
                <code>(0, 0)</code> to every <code>(mid, k)</code>, then a reversed 1D sweep up the bottom half to
                measure the cost from <code>(mid, k)</code> to <code>(n, m)</code>. Adding the two vectors finds the
                winning crossing point in <MathFormula tex="O(m)" /> space without storing a single interior cell.
              </p>
              <p>
                Once <code>k*</code> is known, we recurse on the top-left rectangle and bottom-right rectangle
                independently. Because their widths still add up to <code>m</code> while their height halves, total
                area across recursion levels forms <MathFormula tex="nm(1 + 1/2 + 1/4 + \dots) = 2nm" />—no extra log
                factor at all!
              </p>
              <Callout kind="production" title="Base Cases & Cache Reuse">
                When <MathFormula tex="n \le 1" /> or <MathFormula tex="m \le 1" />, emit the trivial alignment directly
                in <MathFormula tex="O(n + m)" />. Reusing two pre-allocated scratch vectors of length{' '}
                <MathFormula tex="m + 1" /> avoids heap allocations inside the recursion.
              </Callout>
            </>
          ),
          terms: ["Hirschberg's Algorithm"],
          references: [
            {
              label: 'A Linear Space Algorithm for Computing Maximal Common Subsequences',
              authors: 'Hirschberg, D. S.',
              venue: 'Communications of the ACM, 18(6), pp. 341–343',
              year: 1975,
            },
          ],
        },
        {
          id: 'dp-check-knapsack-lcs',
          title: 'Diagnostic Check: Rolling-Array Loop Order & Hirschberg Complexity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'Reversing the 1D Knapsack capacity loop avoids reading same-row updates; Hirschberg recovers full Edit Distance traceback in O(nm) time and O(min(n, m)) space.',
          visual: (
            <CheckQuestion
              scenario="An engineer implements 1D 0/1 Knapsack by looping capacity w UPWARD from wt[i] to W, and implements Hirschberg Edit Distance on strings of lengths n and m."
              prompt="What bug occurs in the upward Knapsack loop, and what is the true time/space bound of Hirschberg’s algorithm?"
              options={[
                {
                  id: 'a',
                  label: 'Upward skips items; Hirschberg takes O(nm log n) time and O(nm) space',
                  detail: 'Halving n at each level adds a logarithmic factor to total DP work.',
                },
                {
                  id: 'b',
                  label: 'Upward reuses items (Unbounded); Hirschberg takes O(nm) time and O(min(n, m)) space',
                  detail: 'Reading overwritten dp[w - wt[i]] picks item i repeatedly; geometric sums give 2nm.',
                },
                {
                  id: 'c',
                  label: 'Upward computes 0/1 safely; Hirschberg takes O(n + m) time and O(1) space',
                  detail: 'Forward and reverse 1D scans skip interior grid cells completely.',
                },
                {
                  id: 'd',
                  label: 'Upward crashes at w = 0; Hirschberg takes O(nm) time and O(n + m log m) space',
                  detail: 'Divide-and-conquer recursion stores full midpoint rows at every depth.',
                },
              ]}
              correctId="b"
              explanation="Looping w upward from wt[i] to W means dp[w - wt[i]] already reflects item i, turning 0/1 Knapsack into Unbounded Knapsack. In Hirschberg, subproblem widths at each recursion depth sum to m while heights halve, forming the geometric series nm(1 + 1/2 + 1/4 + ...) = 2nm = O(nm) time and O(min(n, m)) space."
            />
          ),
          notes: (
            <p>
              Trace a tiny capacity step first: when updating <code>dp[2 * wt[i]]</code> during an upward loop, check
              whether <code>dp[wt[i]]</code> still reflects the previous row or the current item. For Hirschberg, add
              up the rectangle areas across consecutive recursion depths rather than multiplying by depth.
            </p>
          ),
        },
      ],
    },
  ],
};
