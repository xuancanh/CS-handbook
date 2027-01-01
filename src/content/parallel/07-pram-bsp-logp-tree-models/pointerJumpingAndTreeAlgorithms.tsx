import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { PramBspLogpLab } from './labs/PramBspLogpLab';

function PointerJumpingSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Wyllie pointer jumping doubling hop stride across Rounds 0, 1, and 2 on a 6-node linked list versus Helman-Jaja splitter compression"
    >
      {/* Top: Wyllie */}
      <rect x="12" y="8" width="796" height="122" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="28" fontSize="11" fontWeight="700" fill="var(--accent)">
        Wyllie Pointer Jumping (6-Node List): next[i] ← next[next[i]], rank[i] += rank[next[i]]
      </text>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 38 + i * 128;
        return (
          <g key={`pn-${i}`}>
            <rect x={x} y="48" width="66" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
            <text x={x + 33} y="68" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              N{i} (r={5 - i})
            </text>
            {i < 5 && (
              <line x1={x + 66} y1="64" x2={x + 128} y2="64" stroke="var(--border-strong)" strokeWidth="1.5" />
            )}
            {/* Round 1 jump (2-hop) */}
            {i < 4 && (
              <path
                d={`M ${x + 33} 48 Q ${x + 161} 26 ${x + 289} 48`}
                fill="none"
                stroke="var(--warn)"
                strokeWidth="1.4"
                strokeDasharray="4 2"
              />
            )}
            {/* Round 2 jump (4-hop) */}
            {i < 2 && (
              <path
                d={`M ${x + 33} 80 Q ${x + 289} 112 ${x + 545} 80`}
                fill="none"
                stroke="var(--ok)"
                strokeWidth="1.6"
              />
            )}
          </g>
        );
      })}
      <text x="410" y="118" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Dashed orange = Round 1 (2-hop) · Solid green = Round 2 (4-hop) → completes in ⌈log₂ n⌉ rounds, O(n log n) work
      </text>

      {/* Bottom: Helman-Jaja */}
      <rect x="12" y="140" width="796" height="68" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="26" y="160" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Work-Optimal Helman–JáJá List Ranking: O(n) Work, O(log n) Span
      </text>
      <text x="26" y="179" fontSize="9.4" fill="var(--text-secondary)">
        1. Sample s = n / log n random splitters → walk sequentially between splitters (O(n) total work, cache-local!)
      </text>
      <text x="26" y="196" fontSize="9.4" fill="var(--text-secondary)">
        2. Run Wyllie ONLY on the s-node compressed splitter list: O(s log s) = O(n) work! → 3. Expand prefix ranks in O(n).
      </text>
    </svg>
  );
}

function EulerTourAndContractionSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Euler Tour directed half-edge cycle on a 4-node tree alongside Rake and Compress parallel tree contraction operations"
    >
      {/* Left: Euler Tour */}
      <rect x="12" y="10" width="392" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Euler-Tour Technique (Tarjan–Vishkin)
      </text>
      <text x="28" y="48" fontSize="9.1" fill="var(--text-muted)">
        Replace each undirected edge with 2 directed half-edges → single linked cycle
      </text>

      {/* Tree nodes: R(208,82), A(122,144), B(294,144), C(122,190) */}
      <line x1="208" y1="82" x2="122" y2="144" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="208" y1="82" x2="294" y2="144" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="122" y1="144" x2="122" y2="188" stroke="var(--accent)" strokeWidth="1.6" />

      {[
        { x: 208, y: 82, lbl: 'R' },
        { x: 122, y: 144, lbl: 'A' },
        { x: 294, y: 144, lbl: 'B' },
        { x: 122, y: 188, lbl: 'C' },
      ].map((n) => (
        <g key={`et-${n.lbl}`}>
          <circle cx={n.x} cy={n.y} r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}
      <rect x="208" y="156" width="182" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="299" y="174" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        R→A (+1), A→C (+1), C→A (−1),
      </text>
      <text x="299" y="191" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        A→R (−1), R→B (+1), B→R (−1)
      </text>

      {/* Right: Rake & Compress */}
      <rect x="416" y="10" width="392" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="432" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Tree Contraction: Rake + Compress (Miller–Reif)
      </text>
      <text x="432" y="48" fontSize="9.1" fill="var(--text-muted)">
        Alternating Rake &amp; Compress shrinks ANY n-node tree in O(log n) rounds
      </text>

      {/* Rake card */}
      <rect x="432" y="64" width="174" height="106" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="519" y="83" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1. RAKE (Leaves)
      </text>
      <text x="519" y="102" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Fold odd-indexed leaves
      </text>
      <text x="519" y="117" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        into their parent node.
      </text>
      <text x="519" y="136" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Odd-only avoids sibling
      </text>
      <text x="519" y="150" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        write collisions!
      </text>

      {/* Compress card */}
      <rect x="618" y="64" width="174" height="106" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="705" y="83" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. COMPRESS (Chains)
      </text>
      <text x="705" y="102" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Shortcut degree-2 paths
      </text>
      <text x="705" y="117" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        via pointer jumping /
      </text>
      <text x="705" y="132" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        independent set.
      </text>
      <text x="705" y="150" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fixes caterpillar Ω(n)!
      </text>

      <text x="612" y="196" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Total tree size drops ≥ 25% per round → O(log n) span, O(n) work
      </text>
    </svg>
  );
}

export const pointerJumpingAndTreeAlgorithmsTopic: Topic = {
  id: 'pointer-jumping-and-tree-algorithms',
  number: '3.2',
  title: 'Pointer Jumping, Euler Tours & Parallel Tree Contraction',
  summary:
    'Turn irregular linked lists and unbalanced trees into O(log n)-span parallel computations: Wyllie Pointer Jumping vs. work-optimal Helman–JáJá list ranking, Tarjan–Vishkin Euler Tours, Miller–Reif Rake/Compress tree contraction, parallel prefix-on-trees, and predicting strong-scaling synchronization cliffs.',
  status: 'ready',
  sections: [
    {
      id: 'list-ranking-wyllie-and-helman-jaja',
      number: '3.2.1',
      title: 'List Ranking: Wyllie Pointer Jumping vs. Work-Optimal Helman–JáJá',
      depth: 'mechanism',
      summary:
        'Trace Wyllie’s O(log n)-span pointer-jumping recurrence on a concrete linked list, identify its O(n log n) work inflation, and eliminate the log n factor via Helman–JáJá splitter sampling.',
      prerequisites: ['Topic 3.1 (PRAM EREW/CREW & Brent’s Simulation)'],
      terms: [
        'List Ranking',
        'Wyllie Pointer Jumping',
        'Helman–JáJá Work-Optimal List Ranking',
      ],
      slides: [
        {
          id: 'why-linked-lists-resist-arrays',
          title: 'Why Linked Lists Break Array Indexing & How Pointer Jumping Works',
          subtitle: 'Computing suffix distances in O(log n) span when nodes are scattered arbitrarily in memory',
          tag: 'Concept & Basics · List Ranking',
          fragments: 1,
          takeaway:
            'Wyllie Pointer Jumping doubles hop distance every synchronous round (1 → 2 → 4 → ...), solving list ranking in O(log n) span instead of O(n) sequential pointer chasing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <PointerJumpingSvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.65rem 0.9rem', borderColor: 'var(--warn)' }}>
                  <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--warn)' }}>
                    Why Not Just Index a[i]?{' '}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    In an array, element <MathFormula tex="k" /> is at base + <MathFormula tex="k" /> in{' '}
                    <MathFormula tex="O(1)" />. In a linked list, node <MathFormula tex="i" />’s distance from the tail
                    (its <em>rank</em>) depends on following every pointer chain—which takes <MathFormula tex="\Theta(n)" />{' '}
                    sequential span unless we shortcut pointers geometrically!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through <code>PointerJumpingSvg</code> above from top to bottom:
              </p>
              <ol>
                <li>
                  <strong>Top Panel (6-Node List <code>N0..N5</code>):</strong> In Round 0, each node points 1 hop to its
                  immediate neighbor (<code>N0 → N1 → N2 → N3 → N4 → N5</code>) with initial weight <code>1</code>. In
                  Round 1 (dashed orange arcs), every node jumps 2 hops at once (<code>N0 → N2</code>,{' '}
                  <code>N1 → N3</code>, etc.) and adds its old neighbor’s rank (`1 + 1 = 2`). In Round 2 (solid green
                  arcs), remaining nodes jump 4 hops at once (<code>N0 → N4</code>, <code>N1 → N5</code>), finishing the
                  entire list in <MathFormula tex="\lceil \log_2 6 \rceil = 3" /> synchronous rounds!
                </li>
                <li>
                  <strong>Bottom Panel (Helman–JáJá Work-Optimal Fix):</strong> Because Wyllie updates all{' '}
                  <MathFormula tex="n" /> nodes in every <MathFormula tex="\log_2 n" /> round, it performs{' '}
                  <MathFormula tex="O(n \log n)" /> work. Helman–JáJá samples <MathFormula tex="s = n / \log n" />{' '}
                  random splitters, walks sublists sequentially in <MathFormula tex="O(n)" /> work, runs Wyllie{' '}
                  <em>only</em> on those <MathFormula tex="s" /> splitters (<MathFormula tex="O(s \log s) = O(n)" />),
                  and expands final ranks back in <MathFormula tex="O(n)" />!
                </li>
              </ol>
            </>
          ),
          terms: ['List Ranking', 'Wyllie Pointer Jumping'],
          references: [
            {
              label: 'The Complexity of Parallel Computations',
              authors: 'Wyllie, J. C.',
              venue: 'PhD Thesis, Cornell University (TR 79-387)',
              year: 1979,
            },
          ],
        },
        {
          id: 'wyllie-state-trace-walkthrough',
          title: 'Step-by-Step Trace: Wyllie Pointer Jumping on a 6-Node List',
          subtitle: 'Watch rank[] and next[] mutate in synchronous lockstep across ⌈log₂ 6⌉ = 3 rounds',
          tag: 'Mechanism · Execution Trace',
          fragments: 0,
          takeaway:
            'Wyllie requires synchronous read-before-write barriers between rounds and performs O(n log n) total pointer updates across ⌈log₂ n⌉ steps.',
          visual: (
            <StateTrace
              title="Wyllie Pointer Jumping: List 0 → 1 → 2 → 3 → 4 → 5 → nil (Unit Weights)"
              columns={['Node State', 'next[0..5] / rank[0..5]', 'Step Effect']}
              steps={[
                {
                  label: 'Round 0 (Init)',
                  summary: 'Every non-tail node starts with rank = 1 and next[i] = i + 1; tail node 5 has next = nil, rank = 0.',
                  status: 'normal',
                  state: {
                    'next[0..5]': '[1, 2, 3, 4, 5, nil]',
                    'rank[0..5]': '[1, 1, 1, 1, 1, 0]',
                    'Total Work': '0 ops (initial state)',
                  },
                },
                {
                  label: 'Round 1 (2-hop)',
                  summary: 'Each node reads next[next[i]] and adds rank[next[i]] synchronously (read phase, then write phase).',
                  status: 'normal',
                  state: {
                    'next[0..5]': '[2, 3, 4, 5, nil, nil]',
                    'rank[0..5]': '[2, 2, 2, 2, 1, 0]',
                    'Total Work': '5 ops (nodes 0..4 active)',
                  },
                },
                {
                  label: 'Round 2 (4-hop)',
                  summary: 'Nodes 0..3 jump 4 hops! Node 3 hits nil with rank = 2 + 0 = 2; node 2 hits node 4 with rank = 3.',
                  status: 'normal',
                  state: {
                    'next[0..5]': '[4, 5, nil, nil, nil, nil]',
                    'rank[0..5]': '[4, 4, 3, 2, 1, 0]',
                    'Total Work': '9 ops cumulative',
                  },
                },
                {
                  label: 'Round 3 (Done)',
                  summary: 'Nodes 0 and 1 jump onto [4, 5] and finish: ranks = [5, 4, 3, 2, 1, 0] in 3 rounds!',
                  status: 'ok',
                  state: {
                    'next[0..5]': '[nil, nil, nil, nil, nil, nil]',
                    'rank[0..5]': '[5, 4, 3, 2, 1, 0]',
                    'Total Work': '11 ops (O(n log n) asymptote)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Critical Invariant: Read-Before-Write Barrier!</strong> If node 0 overwrote{' '}
                <code>next[0]</code> and <code>rank[0]</code> before node 1 read them (in a scrambled list where 1
                pointed to 0), node 1 would jump too far and double-count! Under EREW/CREW PRAM (or double-buffered
                <code>next_cur[]</code> / <code>next_nxt[]</code> arrays on real CPUs), every processor reads the old
                generation before any processor writes the new generation.
              </p>
              <Callout kind="pitfall" title="Why O(n log n) Work Hurts on Real Multi-Core CPUs">
                With <MathFormula tex="n = 10^8" /> list nodes, <MathFormula tex="\log_2 n \approx 27" /> rounds of random
                pointer chasing issues <MathFormula tex="2.7 \times 10^9" /> un-prefetchable DRAM loads—running{' '}
                <em>slower</em> on 16 cores than a 1-core sequential traversal! That is why work-optimal Helman–JáJá list
                ranking matters in practice.
              </Callout>
            </>
          ),
          terms: ['Wyllie Pointer Jumping', 'List Ranking'],
          references: [
            {
              label: 'The Complexity of Parallel Computations',
              authors: 'Wyllie, J. C.',
              venue: 'PhD Thesis, Cornell University',
              year: 1979,
            },
          ],
        },
        {
          id: 'helman-jaja-work-optimal-list-ranking',
          title: 'Work-Optimal List Ranking (Helman–JáJá) & NUMA Pointer-Chasing Reality',
          subtitle: 'Shrinking the list to s = n / log n splitters eliminates the O(log n) work penalty and fits SMP/NUMA caches',
          tag: 'Internals & SOTA · Work-Optimal Ranking',
          fragments: 0,
          takeaway:
            'Helman–JáJá samples s = O(n / log n) splitters, walks sublists sequentially in O(n) total work, runs Wyllie on only the compressed s-node list, and expands ranks back in O(n).',
          visual: (
            <CodeWalkthrough
              title="Work-Optimal Helman–JáJá List Ranking Pattern (C / Parallel Runtime)"
              filename="helman_jaja_list_rank.c"
              language="c"
              code={`// Phase 1: Sample s = n / log2(n) splitters (plus list head)
// Each thread walks sequentially from its splitter until hitting next splitter
for_parallel (size_t k = 0; k < s; ++k) {
    int cur = splitters[k], acc = 0;
    while (!is_splitter[next[cur]] && next[cur] != NIL) {
        acc += weight[cur];
        cur = next[cur];
    }
    compressed_next[k] = splitter_id[next[cur]]; // O(n) total work!
    compressed_weight[k] = acc + weight[cur];
}
// Phase 2: Wyllie Pointer Jumping ONLY on s = n / log2(n) nodes
// Work = O(s * log s) = O((n / log n) * log n) = O(n)!
wyllie_rank(compressed_next, compressed_weight, s);
// Phase 3: Expand splitter prefix sums back to local sublist nodes in O(n)
for_parallel (size_t k = 0; k < s; ++k) {
    int cur = splitters[k], base = compressed_rank[k];
    while (!is_splitter[cur] && cur != NIL) {
        final_rank[cur] = base; base -= weight[cur]; cur = next[cur];
    }
}`}
              steps={[
                {
                  title: '1. Splitter Sampling & Local Sequential Walks (O(n) Work)',
                  lines: [1, 3, 4, 5, 6, 7, 8, 9, 10, 11],
                  tag: 'Compression',
                  explanation:
                    'Sampling s = Θ(n / log n) splitters (or deterministic P-way chunks in Helman–JáJá 1999) breaks the list into s independent sublists of expected length O(log n). All s sublists walk sequentially in parallel: total work across all threads is strictly O(n)!',
                },
                {
                  title: '2. Wyllie ONLY on the Compressed s-Node List',
                  lines: [12, 13, 14],
                  tag: 'Work-Optimal Core',
                  explanation:
                    'Running Wyllie on s = n / log n splitters takes O(log s) = O(log n) span and O(s log s) = O((n / log n) · log n) = O(n) work! The O(log n) work inflation disappears.',
                },
                {
                  title: '3. Parallel Expansion Back to All n Nodes',
                  lines: [15, 16, 17, 18, 19, 20],
                  tag: 'O(n) Final Pass',
                  explanation:
                    'Once each splitter knows its exact global rank, every thread walks its short sublist once more to fill final_rank[cur]. On modern multi-core CPUs, choosing s = 8P (8 sublists per core) minimizes cache misses and beats Wyllie by 10×+.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Theoretical vs. Practical Sweet Spot:</strong> In pure PRAM theory, choosing{' '}
                <MathFormula tex="s = n / \log n" /> gives <MathFormula tex="O(\log n)" /> expected span (or{' '}
                <MathFormula tex="O(\log n)" /> deterministic span using Cole–Vishkin 3-coloring / independent-set
                ruling sets) and <MathFormula tex="O(n)" /> total work.
              </p>
              <Callout kind="production" title="Helman–JáJá on Multi-Core CPUs (PBBS / ParlayLib)">
                Helman and JáJá (1999) showed that on real shared-memory SMPs with <MathFormula tex="P \ll n" /> cores,
                picking <MathFormula tex="s \approx 8P\text{–}32P" /> splitters (instead of <MathFormula tex="n / \log n" />)
                turns Phase 1 and Phase 3 into long sequential pointer chains per core, reducing synchronization barriers
                to a single tiny <MathFormula tex="O(P)" /> Wyllie/prefix step while achieving near-linear{' '}
                <MathFormula tex="P\times" /> speedup limited only by DRAM latency-level parallelism (MLP)!
              </Callout>
            </>
          ),
          terms: ['Helman–JáJá Work-Optimal List Ranking'],
          references: [
            {
              label: 'Designing Practical Efficient Algorithms for Symmetric Multiprocessors (List Ranking)',
              authors: 'Helman, D. R. & JáJá, J.',
              venue: 'ACM Journal of Experimental Algorithmics (JEA), 6',
              year: 2001,
            },
          ],
        },
        {
          id: 'check-list-ranking-work-optimality',
          title: 'Diagnostic Check: Wyllie vs. Work-Optimal List Ranking',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 3.2.1',
          fragments: 0,
          takeaway:
            'Wyllie does Θ(n log n) work across O(log n) rounds; Helman–JáJá compresses to n / log n splitters to achieve O(n) total work.',
          visual: (
            <CheckQuestion
              scenario="You need to rank a 64M-node linked list stored in random DRAM order on a 32-core server."
              prompt="Why is Wyllie Pointer Jumping significantly slower in practice than Helman–JáJá splitter compression on 32 cores?"
              options={[
                {
                  id: 'a',
                  label: 'Wyllie is sequential and has Θ(n) span',
                  detail: 'Pointer jumping only executes one node per round.',
                },
                {
                  id: 'b',
                  label: 'Wyllie requires O(n log n) random DRAM accesses (~26× extra cache-line misses and 26 barriers)',
                  detail: 'Compressing into s splitters cuts work to O(n) and collapses barriers to O(1) for the splitter phase.',
                },
                {
                  id: 'c',
                  label: 'Helman–JáJá runs in O(1) span without any pointer dereferences',
                  detail: 'Splitter sampling eliminates pointer dereferencing completely.',
                },
                {
                  id: 'd',
                  label: 'Wyllie violates EREW rules and triggers hardware segfaults',
                  detail: 'Pointer jumping cannot execute on shared-memory CPUs.',
                },
              ]}
              correctId="b"
              explanation="Wyllie has O(log n) span—not Θ(n)—but performs O(n log n) random pointer dereferences across log₂(64M) = 26 global barriers. On 32 cores, 26× inflated random DRAM traffic is much slower than 1 core! Helman–JáJá compresses the list into O(n / log n) (or O(P) in practice) sublists, keeping total random memory walks O(n) with minimal barrier synchronization."
            />
          ),
          notes: (
            <>
              <p>
                Compare the exact Work and Span numbers on <MathFormula tex="n = 64\text{M}" /> nodes and{' '}
                <MathFormula tex="P = 32" /> cores:
              </p>
              <ul>
                <li>
                  <strong>Wyllie:</strong> <MathFormula tex="T_\infty = \log_2(64\text{M}) = 26" /> rounds, but total
                  work is <MathFormula tex="26 \times 64\text{M}" /> random DRAM pointer chases. Even perfectly spread
                  across 32 cores, <MathFormula tex="26 / 32 \approx 0.81\times" /> of 1 core’s work—plus 26 global
                  barriers—makes it slower than 1 core!
                </li>
                <li>
                  <strong>Helman–JáJá:</strong> Compressing to <MathFormula tex="s \approx 8P = 256" /> sublists cuts
                  total pointer chases to <MathFormula tex="1\times 64\text{M} = O(n)" /> with just 1 tiny{' '}
                  <MathFormula tex="O(P)" /> Wyllie step, unlocking true <MathFormula tex="P\times" /> speedup limited only
                  by DRAM memory-level parallelism.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'euler-tour-tree-contraction-and-lab',
      number: '3.2.2',
      title: 'Euler Tours, Rake/Compress Tree Contraction, Prefix-on-Trees & Lab',
      depth: 'internals',
      summary:
        'Reduce arbitrary tree queries (rooting, subtree sizes, depths, preorder/postorder) to list ranking via Tarjan–Vishkin Euler Tours, contract unbalanced caterpillar trees in O(log n) rounds via Miller–Reif Rake/Compress, compute parallel prefix-on-trees, and experiment in the interactive PRAM/BSP/LogGP lab.',
      prerequisites: ['Section 3.2.1 (Wyllie & Helman–JáJá List Ranking)'],
      terms: [
        'Euler-Tour Technique (Tarjan–Vishkin)',
        'Parallel Tree Contraction (Rake & Compress)',
        'Parallel Prefix-on-Trees',
      ],
      slides: [
        {
          id: 'euler-tour-technique',
          title: 'Euler-Tour Technique: Turning Any Tree Into a Parallel Prefix Array',
          subtitle: 'Tarjan–Vishkin (1984) reduces tree rooting, depth, preorder/postorder, and subtree size to O(log n)-span list ranking',
          tag: 'Mechanism · Tree Algorithms',
          fragments: 2,
          takeaway:
            'Replacing every undirected tree edge {u, v} with two directed half-edges (u→v) and (v→u) yields a single Euler cycle; breaking at the root and running parallel prefix sum solves subtree sizes, depths, and traversals in O(n) work and O(log n) span.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <EulerTourAndContractionSvg />
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--accent)' }}>
                    <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)' }}>
                      Successor Rule (Zero Recursion!)
                    </div>
                    <p style={{ margin: '0.2rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Order each vertex <MathFormula tex="v" />’s adjacency list cyclically:{' '}
                      <code>succ(u → v) = (v → next_adj(v, u))</code>. That single <MathFormula tex="O(1)" />-per-edge
                      rule stitches all <MathFormula tex="2(n-1)" /> half-edges into one closed Euler cycle!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--ok)' }}>
                    <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ok)' }}>
                      Prefix Weights on Half-Edges
                    </div>
                    <p style={{ margin: '0.2rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Depth:</strong> down-edge <code>+1</code>, up-edge <code>−1</code>.{' '}
                      <strong>Subtree Size:</strong> down-edge <code>1</code>, up-edge <code>0</code> →{' '}
                      <code>size(v) = prefix[v→parent] − prefix[parent→v]</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace both halves of <code>EulerTourAndContractionSvg</code> above before moving to tree contraction:
              </p>
              <ol>
                <li>
                  <strong>Panel A (Euler Tour on 4-Node Tree <code>R–A–B–C</code>):</strong> Each undirected edge becomes
                  two directed half-edges: down-edges (<code>+1</code>) and up-edges (<code>−1</code>). Follow the
                  directed cycle at the bottom of Panel A: <code>R→A (+1), A→C (+1), C→A (−1), A→R (−1), R→B (+1), B→R (−1)</code>.
                  Running a single parallel prefix scan over those weights immediately yields every node’s depth (
                  <code>R=0, A=1, C=2, B=1</code>)—even if the tree were a skewed 1M-node caterpillar!
                </li>
                <li>
                  <strong>Panel B (Rake + Compress Preview):</strong> When evaluating arithmetic expressions bottom-up,
                  <code>Rake</code> absorbs every other leaf into its parent (avoiding sibling write collisions), while{' '}
                  <code>Compress</code> shortcuts degree-2 chains so unbalanced trees shrink geometrically.
                </li>
              </ol>
            </>
          ),
          terms: ['Euler-Tour Technique (Tarjan–Vishkin)'],
          references: [
            {
              label: 'An Efficient Parallel Biconnectivity Algorithm (Euler Tour Technique)',
              authors: 'Tarjan, R. E. & Vishkin, U.',
              venue: 'SIAM Journal on Computing, 14(4), pp. 862–874',
              year: 1985,
            },
          ],
        },
        {
          id: 'tree-contraction-worked-trace',
          title: 'Worked Trace: Rake + Compress on a Skewed Expression Tree',
          subtitle: 'Step-by-step evaluation of ((3 + 5) * 2) + 4 showing why odd-leaf Rake + Compress beats leaf-only peeling',
          tag: 'Mechanism · Concrete Trace',
          fragments: 2,
          takeaway:
            'Numbering leaves left-to-right via an Euler Tour and raking only odd-indexed leaves (1, 3, ...) prevents sibling write conflicts while simultaneously contracting degree-2 chains in O(log n) rounds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Miller–Reif Contraction on Skewed Expression Tree (((3 + 5) * 2) + 4) — 4 Leaves [L0=3, L1=5, L2=2, L3=4]"
                columns={['Round', 'Active Leaves & Internal Nodes', 'Contraction Result']}
                steps={[
                  {
                    label: 'Init (7 nodes)',
                    summary: 'Leaves ordered left-to-right by Euler Tour: L0=3, L1=5, L2=2, L3=4. Parent ops: p0(+), p1(*), root(+).',
                    state: {
                      'Leaves Array L[]': '[L0:3, L1:5, L2:2, L3:4]',
                      'Tree Shape': 'Deep left-skewed spine (height 3, generalized height n)',
                      'Remaining Ops': '3 internal operators (p0, p1, root)',
                    },
                  },
                  {
                    label: 'Round 1 (Rake odd: L1, L3)',
                    summary: 'Odd leaves L1=5 and L3=4 fold into parents p0(+) and root(+) concurrently with ZERO sibling conflicts!',
                    state: {
                      'L1=5 → p0(+)': 'Sibling L0=3 now gets transfer f(x) = x + 5; p0 removed!',
                      'L3=4 → root(+)': 'Sibling subtree p1(*) now gets transfer g(y) = y + 4; root removed!',
                      'Active Leaves Left': '[L0, L2] (halved 4 → 2 leaves!)',
                    },
                  },
                  {
                    label: 'Round 2 (Rake odd: L2)',
                    summary: 'Re-index remaining leaves [L0, L2] → index 1 is L2=2. Odd leaf L2 folds into p1(*), leaving only root value!',
                    status: 'ok',
                    state: {
                      'L0 evaluates f(3)': '3 + 5 = 8 arrives at left input of p1(*)',
                      'L2=2 → p1(*) + g(y)': 'Evaluates (8 * 2) + 4 = 20 in 2 rounds!',
                      'Active Leaves Left': '1 root value = 20 (Done!)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Odd-Index Raking Is Conflict-Free</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In any binary tree ordered left-to-right, two sibling leaves are consecutive (e.g.,{' '}
                      <code>L0</code> and <code>L1</code>). Raking <em>only</em> odd indices (<code>1, 3, 5, ...</code>)
                      guarantees that a parent is touched by at most one raked child per round—preserving strict{' '}
                      <strong>EREW PRAM</strong> safety!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Affine Transfer Functions Handle Deferred Branches
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Notice in Round 1 how <code>L3 = 4</code> folded into <code>root(+)</code> <em>before</em> the left
                      subtree finished! Storing the linear closure <MathFormula tex="g(y) = 1 \cdot y + 4" /> on the edge
                      lets top and bottom parts of the spine contract simultaneously!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 3 steps of the <code>StateTrace</code> above on the concrete expression{' '}
                <code>((3 + 5) * 2) + 4 = 20</code>:
              </p>
              <ol>
                <li>
                  <strong>Why naive leaf-raking stalls:</strong> If you only delete leaves whose <em>both</em> children
                  are ready, <code>L3=4</code> cannot fold until <code>((3+5)*2)</code> finishes, forcing{' '}
                  <MathFormula tex="O(n)" /> sequential steps on a long left-skewed spine.
                </li>
                <li>
                  <strong>Round 1 (Parallel Odd Rake):</strong> Number the 4 leaves <code>[L0=3, L1=5, L2=2, L3=4]</code>.
                  Odd indices <code>L1=5</code> and <code>L3=4</code> both fold into their parents simultaneously!{' '}
                  <code>L0</code> absorbs <code>+ 5</code>, while <code>p1(*)</code> absorbs <code>+ 4</code> via a
                  linear transfer function <MathFormula tex="g(y) = y + 4" />.
                </li>
                <li>
                  <strong>Round 2 (Halved Leaves):</strong> Only 2 leaves remain (<code>[L0, L2]</code>). Re-indexing makes{' '}
                  <code>L2=2</code> the odd leaf, which folds into <code>p1(*)</code> and composes with{' '}
                  <code>g(y)</code> to output <MathFormula tex="(8 \times 2) + 4 = 20" />! Every round halves the active
                  leaf array, guaranteeing <MathFormula tex="\lceil \log_2 n \rceil" /> span and <MathFormula tex="O(n)" />{' '}
                  total work.
                </li>
              </ol>
            </>
          ),
          terms: ['Parallel Tree Contraction (Rake & Compress)'],
        },
        {
          id: 'tree-contraction-rake-compress-and-prefix',
          title: 'Parallel Tree Contraction (Rake / Compress) & Prefix-on-Trees',
          subtitle: 'Evaluating arbitrary expression trees and upward/downward tree reductions in O(log n) span and O(n) work',
          tag: 'Internals · Tree Contraction',
          fragments: 0,
          takeaway:
            'Miller–Reif Tree Contraction alternates Rake (absorbing non-adjacent leaves) and Compress (short-circuiting degree-2 chains) so any tree shrinks by a constant fraction every round—solving expression evaluation and prefix-on-trees in O(log n) span.',
          visual: (
            <CodeWalkthrough
              title="Miller–Reif Parallel Tree Contraction (Rake + Compress) & Prefix-on-Trees"
              filename="tree_contraction.c"
              language="c"
              code={`// Contract arbitrary binary/general tree to 1 root in O(log n) rounds
// Each node carries linear transfer fn f_v(x) = a_v * x + b_v for upward pass
void parallel_tree_contract(TreeNode *T, int n) {
    // 1. Order leaves left-to-right via Euler Tour (exclude root)
    int *L = euler_tour_leaves(T, n);
    for (int round = 0; active_leaves > 1; ++round) {
        // RAKE (Odd-indexed leaves only -> prevents two siblings raking same parent!)
        for_parallel (int i = 1; i < active_leaves; i += 2) {
            int leaf = L[i], p = parent[leaf], sib = sibling[leaf];
            // Absorb leaf value into parent's edge weight to sib (Rake + Compress combined)
            parent[sib] = parent[p];
            compose_transfer(sib, p, leaf); // f_sib <- f_p(val[leaf], f_sib)
        }
        // Keep only even-indexed leaves -> leaf count halves every round!
        compact_even_leaves(L, &active_leaves);
    }
    // Downward Expansion Pass (Prefix-on-Trees): replay contraction log in reverse
    // Computes prefix sums / root-to-node DP for every vertex in O(log n) span!
}`}
              steps={[
                {
                  title: '1. Why Naive Leaf-Raking Fails on Unbalanced Trees',
                  lines: [1, 2, 3, 4, 5],
                  tag: 'The Caterpillar Trap',
                  explanation:
                    'If you only remove leaves (Rake), a 1M-node linear chain (caterpillar) has only 1 leaf and takes Θ(n) rounds! Adding Compress (or Abramson/Miller–Reif combined Rake+Compress on Euler-ordered leaves) contracts chains geometrically.',
                },
                {
                  title: '2. Odd-Leaf Symmetry Breaking (Conflict-Free EREW Rake)',
                  lines: [7, 8, 9, 10, 11, 12],
                  tag: 'Rake + Compress',
                  explanation:
                    'Numbering leaves 0, 1, 2, ... from an Euler Tour guarantees no two odd-indexed leaves share the same parent unless an even leaf sits between them (or they are separated in the binary tree). Raking odd leaves immediately promotes their siblings, compressing degree-2 chains simultaneously!',
                },
                {
                  title: '3. Halving Active Leaves & Prefix-on-Trees Reverse Pass',
                  lines: [14, 15, 17, 18],
                  tag: 'O(log n) Span, O(n) Work',
                  explanation:
                    'Every round halves the leaf array in O(1) work per remaining leaf: total work = n + n/2 + n/4 + ... = O(n), span = O(log n)! Replaying the contraction stack in reverse propagates root-to-leaf values (parallel prefix-on-trees).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Where Tree Contraction &amp; Euler Tours Appear Today (2024–2026 SOTA):</strong>
              </p>
              <ul>
                <li>
                  <strong>Parallel Batch-Dynamic Trees &amp; Graphs:</strong> Modern parallel frameworks such as{' '}
                  <strong>ParlayLib / PBBS</strong> (Blelloch et al., CMU) and dynamic tree engines (Parallel Rake-Compress
                  Trees / RC-Trees, Acar et al.) maintain dynamic subtree sums, LCA, and path queries under batch
                  insertions/deletions in <MathFormula tex="O(k \log(1 + n/k))" /> work and{' '}
                  <MathFormula tex="O(\log^2 n)" /> span.
                </li>
                <li>
                  <strong>AST &amp; Expression Evaluation:</strong> Parallel compilers and query planners evaluate deep
                  expression DAGs/trees (e.g., arbitrary unbalanced arithmetic or regex parse trees) without stack
                  overflow using Rake/Compress contraction.
                </li>
              </ul>
              <Callout kind="research" title="Linear Transfer Functions Make Associative Contraction Work">
                Notice line 2 in the code: when contracting a degree-2 node <MathFormula tex="p" /> whose one child{' '}
                <MathFormula tex="leaf" /> is known and whose other child <MathFormula tex="sib" /> is unknown, we store
                a compact closure <MathFormula tex="f(x) = a \cdot x + b" /> (for <MathFormula tex="(\text{+}, \times)" />{' '}
                arithmetic trees) on the shortcut edge—because affine functions are closed under composition!
              </Callout>
            </>
          ),
          terms: ['Parallel Tree Contraction (Rake & Compress)', 'Parallel Prefix-on-Trees'],
          references: [
            {
              label: 'Parallel Tree Contraction and Its Application',
              authors: 'Miller, G. L. & Reif, J. H.',
              venue: 'IEEE Symposium on Foundations of Computer Science (FOCS)',
              year: 1985,
            },
            {
              label: 'ParlayLib — A Toolkit for Parallel Algorithms on Shared-Memory Multicore Machines',
              authors: 'Blelloch, G. E., Anderson, D., & Dhulipala, L.',
              venue: 'ACM Symposium on Parallelism in Algorithms and Architectures (SPAA)',
              year: 2020,
            },
          ],
        },
        {
          id: 'lab-pram-bsp-logp',
          title: 'Interactive Lab: PRAM Separation, Wyllie Jumping & BSP/LogGP Cliffs',
          subtitle: 'Step through EREW vs. CRCW, trace Wyllie list ranking, and predict strong-scaling barrier cliffs before coding',
          tag: 'Interactive Lab · Section 3.2.2',
          fragments: 0,
          takeaway:
            'Use LogGP analytical bounds (Compute W/P vs. Barrier 2⌈log₂P⌉(L+2o) + Bulk 2((P−1)/P)mG) to detect strong-scaling cliffs before writing OpenMP, MPI, or CUDA kernels.',
          visual: <PramBspLogpLab />,
          notes: (
            <>
              <p>
                Work through all four lab scenarios using the <strong>Predict → Observe → Explain</strong> steps:
              </p>
              <ol>
                <li>
                  <strong>Preset 1 (EREW vs. CRCW OR):</strong> Confirm why <code>CRCW Common</code> resolves 8-input OR
                  in 1 round while <code>EREW</code> needs 3 rounds.
                </li>
                <li>
                  <strong>Preset 2 (Wyllie List Ranking):</strong> Watch <code>next[]</code> and <code>rank[]</code>{' '}
                  double strides across rounds 0 → 1 → 2 → 3 and note the <MathFormula tex="24" /> work ops (<MathFormula tex="n \log_2 n" />).
                </li>
                <li>
                  <strong>Preset 3 (BSP / LogGP Cliff):</strong> Observe runtime actually <em>worsening</em> from{' '}
                  <MathFormula tex="P = 16" /> to <MathFormula tex="P = 64" /> once barrier latency dominates local compute.
                </li>
                <li>
                  <strong>Preset 4 (Custom Sandbox):</strong> Sweep <MathFormula tex="P, W, m, L, G" /> to verify your
                  own production strong-scaling crossover point <MathFormula tex="P^*" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-euler-tour-and-contraction',
          title: 'Diagnostic Check: Euler Tours & Parallel Tree Contraction',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 3.2.2',
          fragments: 0,
          takeaway:
            'Euler Tours handle unbalanced trees via list ranking + prefix scan; Rake + Compress guarantees O(log n) contraction rounds even on linear caterpillar trees.',
          visual: (
            <CheckQuestion
              scenario="You must evaluate an unbalanced arithmetic expression tree of 1,000,000 nodes (including a 400,000-node deep left-skewed spine) in O(log n) span and O(n) total work."
              prompt="Which technique guarantees O(log n) parallel rounds on this deeply unbalanced tree?"
              options={[
                {
                  id: 'a',
                  label: 'Level-by-level bottom-up leaf raking only (remove all leaves per round)',
                  detail: 'Each round peels off leaves until the root is reached.',
                },
                {
                  id: 'b',
                  label: 'Top-down BFS level traversal starting from the root',
                  detail: 'BFS explores one tree level per parallel step.',
                },
                {
                  id: 'c',
                  label: 'Parallel Tree Contraction combining Rake and Compress (e.g., Miller–Reif odd-leaf rake)',
                  detail: 'Compress shortcuts degree-2 chains geometrically while Rake absorbs leaves, shrinking any tree in O(log n) rounds.',
                },
                {
                  id: 'd',
                  label: 'Lexicographically-first parallel DFS across all leaves',
                  detail: 'DFS evaluates expressions in polylog span.',
                },
              ]}
              correctId="c"
              explanation="On a 400,000-node deep spine, both top-down BFS and leaf-only raking require Θ(n) = 400,000 synchronous rounds! Miller–Reif Parallel Tree Contraction alternates Rake (absorbing non-adjacent leaves) and Compress (short-circuiting degree-2 paths via pointer jumping / affine composition), guaranteeing a constant-fraction node reduction every round and O(log n) total rounds at O(n) work."
            />
          ),
          notes: (
            <p>
              Notice how Chapters 2, 3, and 4 reinforce each other: Work–Span gives the DAG bound, PRAM/Tree Contraction
              shows how to reshape irregular trees into <MathFormula tex="O(\log n)" /> span, and Chapter 4 builds the
              Blelloch scan, radix sort, and Chase–Lev work-stealing primitives that execute them efficiently on real CPUs.
            </p>
          ),
        },
      ],
    },
  ],
};
