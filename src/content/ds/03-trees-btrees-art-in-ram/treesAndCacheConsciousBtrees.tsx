import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
} from '@/primitives';

export function RbtVsInRamBtreeSvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a pointer-chasing Red-Black Tree node consuming one 64-byte cache line per key versus a cache-conscious in-RAM B-Tree packing 11 keys into three contiguous 64-byte cache lines"
    >
      <defs>
        <marker id="ds3-rbt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ds3-bt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Panel A: Red-Black Tree */}
      <rect
        x="12"
        y="8"
        width="400"
        height="232"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--danger-border)"
        strokeWidth="1.6"
      />
      <text x="28" y="31" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        A. Red-Black Tree (RBT) — 1 Key per Cache Line
      </text>
      <text x="28" y="48" fontSize="9.8" fill="var(--text-muted)">
        ~48 B heap node per key: 3 pointers + color + malloc header
      </text>

      {/* Root Cache Line */}
      <rect x="28" y="62" width="368" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="40" y="79" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        CL 0x1080 (Level 0): key=8 B | left* | right* | parent* | color
      </text>
      <text x="40" y="96" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        12.5% key density (8 B / 64 B) · branch if (k &lt; node-&gt;key)
      </text>

      {/* Arrow with pill placed safely to the right of the line */}
      <line x1="120" y1="106" x2="120" y2="128" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ds3-rbt-arr)" />
      <rect x="136" y="109" width="244" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="258" y="121" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Dependent load + ~50% branch mispredict
      </text>

      {/* Child Cache Line */}
      <rect x="28" y="132" width="368" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="40" y="149" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        CL 0x7E40 (Level 1..19): scattered DRAM/L3 miss (~60 ns)
      </text>
      <text x="40" y="166" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Hardware stride prefetcher cannot guess random left/right*
      </text>

      <rect x="28" y="188" width="368" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="212" y="205" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        N = 10^6 keys → ~20 serial cache misses (~400–900 ns)
      </text>
      <text x="212" y="220" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Out-of-Order (OoO) engine stalls waiting on each pointer chain
      </text>

      {/* Panel B: Cache-Conscious In-RAM B-Tree */}
      <rect
        x="428"
        y="8"
        width="400"
        height="232"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok)"
        strokeWidth="1.7"
      />
      <text x="444" y="31" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. In-RAM B-Tree (BTreeMap, B=6) — 11 Keys / Node
      </text>
      <text x="444" y="48" fontSize="9.8" fill="var(--text-muted)">
        Contiguous keys[11] + children[12] across 3 adjacent 64 B lines
      </text>

      {/* Node Box */}
      <rect x="444" y="62" width="368" height="52" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="456" y="79" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Root Node (192 B = 3 CLs): Sorted keys[0..10]
      </text>
      {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
        <g key={`btk-${idx}`}>
          <rect
            x={456 + idx * 49.5}
            y="86"
            width="45"
            height="20"
            rx="3"
            fill="var(--bg-elevated)"
            stroke="var(--ok-border)"
          />
          <text
            x={478.5 + idx * 49.5}
            y="99"
            textAnchor="middle"
            fontSize="8.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {idx < 6 ? `k[${idx}]` : '..k[10]'}
          </text>
        </g>
      ))}

      {/* Arrow + pill safely beside line */}
      <line x1="510" y1="114" x2="510" y2="136" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ds3-bt-arr)" />
      <rect x="526" y="117" width="272" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="662" y="129" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Intra-node scan in L1D (~4 ns) → jumps 3.5 levels at once
      </text>

      {/* Child Node */}
      <rect x="444" y="140" width="368" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="628" y="162" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Level 1..5 Child Node (11 keys, 12 edges · adjacent CLs)
      </text>

      <rect x="444" y="188" width="368" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="628" y="205" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        N = 10^6 keys → ~6 node hops (~90–160 ns, 3×–6× faster)
      </text>
      <text x="628" y="220" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        High fanout trades cheap L1D scans for 3.3× fewer DRAM hops
      </text>
    </svg>
  );
}

const EYTZINGER_SEARCH_CODE = `#include <stdint.h>
#include <stddef.h>

/* 1-indexed Breadth-First Search (BFS) Eytzinger array:
 * Root at a[1]; left child at 2*i; right child at 2*i + 1.
 * Returns index in [1..n] of first element >= key (0 if none). */
size_t eytzinger_lower_bound(const int64_t *a, size_t n, int64_t key) {
    uint64_t i = 1;
    while (i <= n) {
        __builtin_prefetch(a + i * 16);   /* Prefetch 4 tree levels ahead */
        i = (2 * i) + (a[i] < key);       /* Compiles to CMP + SETB/CMOVcc */
    }
    /* Walk back up past trailing right-child turns (1-bits in i) */
    i >>= (__builtin_ctzll(~i) + 1);      /* Hardware TZCNT: zero branches */
    return (size_t)i;
}`;

export const treesAndCacheConsciousBtreesTopic: Topic = {
  id: 'trees-and-cache-conscious-btrees',
  number: '6.1',
  title: 'Pointer-Chasing BSTs, In-RAM B-Trees & Eytzinger Search',
  status: 'ready',
  summary:
    'Why pointer-based Binary Search Trees (AVL and Red-Black) stall Out-of-Order CPUs, how cache-line B-Trees (BTreeMap) collapse tree height in Random-Access Memory (RAM), and how Eytzinger arrays eliminate branch mispredictions via conditional move (cmov) and lookahead prefetching.',
  sections: [
    {
      id: 'pointer-bst-avl-rbt-cache-waste',
      number: '6.1.1',
      title: 'Pointer-Based BSTs: AVL vs. Red-Black & Cache Waste',
      depth: 'concept',
      summary:
        'Memory-hierarchy reality of pointer-chasing Binary Search Trees (BSTs) and the rotation-vs.-height trade-off between Adelson-Velsky and Landis (AVL) trees and Red-Black Trees (RBTs).',
      prerequisites: ['Ch 2 (ds-01-memory-layout: 64 B cache lines & pointer-chasing latency)', 'Ch 5 (ds-09-trees-basics: BST, AVL & Red-Black trees)'],
      terms: [
        'Binary Search Tree (BST)',
        'Adelson-Velsky and Landis (AVL) Tree',
        'Red-Black Tree (RBT)',
        'Branch Misprediction',
        'Pointer Chasing',
      ],
      slides: [
        {
          id: 'bst-pointer-chasing-cache-waste',
          title: 'Why Pointer-Chasing Binary Trees Stall Modern CPUs',
          subtitle:
            'Binary Search Trees (BSTs) — Red-Black Trees (RBTs) and Adelson-Velsky and Landis (AVL) trees — suffer serial Level-1/Last-Level Cache (L1D/LLC) misses, Dynamic Random-Access Memory (DRAM) stalls, and ~50% branch mispredictions',
          tag: 'Concept · Hardware Bottleneck',
          fragments: 2,
          takeaway:
            'A pointer-based binary tree node burns an entire 64 B cache line per 8 B key (~12.5% efficiency), serializing ~20 DRAM/LLC hops and ~10 pipeline flushes per lookup at N = 10^6.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <RbtVsInRamBtreeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Serial Pointer Dependencies Defeat OoO &amp; Prefetchers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In a Red-Black Tree node (<code>left*</code>, <code>right*</code>,{' '}
                      <code>parent*</code>, color, key ≈ 40–48 B), the CPU cannot issue the load
                      for level <code>k + 1</code> until level <code>k</code> returns from Last-Level
                      Cache (LLC) or Dynamic Random-Access Memory (DRAM), throttling{' '}
                      <strong>Out-of-Order (OoO)</strong> instruction parallelism to 1 miss at a time.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Unpredictable 50/50 Branches Flush the Pipeline
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Each comparison <code>if (key &lt; node-&gt;key)</code> branches left or right
                      with nearly 50% entropy across upper levels—defeating dynamic branch predictors
                      and incurring ~15–20 cycle pipeline flushes per mispredict on top of cache latency.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Under the uniform-cost Random-Access Machine model taught in introductory courses,
                every pointer dereference costs <code>O(1)</code>. On real silicon, fetching one
                scattered heap node from DRAM takes <strong>60–100 ns</strong> (200–350 CPU clock
                cycles), whereas reading sequential words inside the{' '}
                <strong>Level-1 Data Cache (L1D)</strong> takes ~1 ns.
              </p>
              <ul>
                <li>
                  <strong>Cache-Line Waste (~87.5%):</strong> Each 64 B cache line pulled for a{' '}
                  <code>std::map</code> node holds at most one 8-byte key; the remaining 56 bytes
                  are three 8-byte pointers, allocator metadata, color bit, and adjacent unrelated heap
                  objects.
                </li>
                <li>
                  <strong>Allocator Scatter Over Time:</strong> Even if initial bulk inserts land
                  near one another, interleaved updates and deletes fragment nodes across distinct
                  4 KiB virtual pages—turning LLC misses into Translation Lookaside Buffer (TLB)
                  pressure as well.
                </li>
              </ul>
              <Callout kind="production" title="C++ std::map vs. Abseil / Rust BTreeMap">
                <code>std::map</code> is mandated by C++ iterator-stability rules to keep every
                element at a fixed heap address—forcing node-per-key allocation. Languages/libraries
                without pointer-stability guarantees (like Rust&apos;s{' '}
                <code>std::collections::BTreeMap</code> and Abseil&apos;s <code>absl::btree_map</code>)
                pack 10+ keys per node and run 3×–6× faster in RAM.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Art of Computer Programming, Vol. 3: Sorting and Searching (2nd ed.)',
              authors: 'Donald E. Knuth',
              venue: 'Addison-Wesley',
              year: 1998,
              note: 'Section 6.2.2–6.2.4: Balanced binary search trees and multiway B-trees.',
            },
            {
              label: 'The Ubiquitous B-Tree',
              authors: 'Douglas Comer',
              venue: 'ACM Computing Surveys, 11(2):121–137',
              year: 1979,
              note: 'Foundational analysis of B-tree fanout reducing hierarchy depth.',
            },
          ],
        },
        {
          id: 'avl-vs-red-black-balance',
          title: 'AVL vs. Red-Black Trees: Height Bounds, Rotations & Lookup Depth',
          subtitle:
            'Comparing strict height balance in Adelson-Velsky and Landis (AVL) trees against relaxed black-height balance in Red-Black Trees (RBTs)',
          tag: 'Concept · Balance Trade-Offs',
          fragments: 0,
          takeaway:
            'AVL trees enforce tighter height (≤ 1.44 log2 n vs. ≤ 2 log2 n for Red-Black) for faster read-heavy pointer lookups, while Red-Black trees cap delete rotations at O(1) (≤ 3) for write-heavy workloads.',
          visual: (
            <Derivation
              title="AVL Strict Height Bound vs. Red-Black Worst-Case Bound"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'AVL Minimum Nodes for Height h (Fibonacci Recurrence)',
                  tex: 'N_{\\text{AVL}}(h) = 1 + N_{\\text{AVL}}(h-1) + N_{\\text{AVL}}(h-2) = F_{h+3} - 1',
                  note: 'Because |height(L) - height(R)| <= 1 at every node, the sparsest AVL tree of height h pairs a subtree of height h-1 with one of height h-2.',
                },
                {
                  label: 'Exact AVL Height Upper Bound',
                  tex: 'N_{\\text{AVL}}(h) \\ge \\frac{\\varphi^{h+3}}{\\sqrt{5}} - 1 \\implies h_{\\text{AVL}} < 1.4404\\,\\log_2(n + 2) - 0.328',
                  note: 'At n = 1,048,576 (2^20), worst-case AVL height is <= 28 (average ~20), keeping pointer paths ~30% shallower in the worst case than Red-Black.',
                },
                {
                  label: 'Red-Black Tree Black-Height Invariant',
                  tex: '\\text{Every root-to-leaf path has } bh \\text{ black nodes and no two adjacent reds} \\implies n \\ge 2^{bh} - 1',
                  note: 'A path with alternating red/black nodes can be at most 2× longer than an all-black path of length bh.',
                },
                {
                  label: 'Red-Black Height Bound & Rotation Advantage',
                  tex: 'h_{\\text{RBT}} \\le 2\\,bh \\le 2\\,\\log_2(n + 1), \\quad \\text{rotations: } \\le 2\\text{ (insert)},\\; \\le 3\\text{ (delete)}',
                  note: 'AVL delete can trigger Omega(log n) rotations all the way to the root; Red-Black recolors up the tree and rotates at most 3 times—ideal when mutating under locks.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Both AVL (1962) and Red-Black (Guibas &amp; Sedgewick 1978) trees guarantee{' '}
                <code>O(log n)</code> worst-case lookup, insert, and delete—unlike unbalanced BSTs
                that degenerate to <code>O(n)</code> on sorted input. Their difference lies in the
                read-vs.-write balance knob:
              </p>
              <ul>
                <li>
                  <strong>When AVL Wins (Read-Dominated Pointer Trees):</strong> Strict{' '}
                  <code>1.44 log2 n</code> height saves ~1–2 pointer hops on deep trees and keeps
                  worst-case tail paths tighter.
                </li>
                <li>
                  <strong>When Red-Black Wins (Write-Heavy &amp; Kernel Structures):</strong>{' '}
                  Capping structural rotations at <code>&le; 2</code> (insert) and{' '}
                  <code>&le; 3</code> (delete) minimizes pointer mutations—critical in Linux kernel
                  structures (historical <code>vma_area</code> trees, completely fair scheduler{' '}
                  <code>cfs_rq</code>) before cache-aware Maple Trees arrived.
                </li>
              </ul>
              <Callout kind="invariant" title="Both Still Lose to Wide-Fanout Cache-Line Nodes">
                Whether height is <code>1.44 log2 n</code> or <code>2 log2 n</code>, binary nodes
                with <code>fanout = 2</code> still suffer <code>Theta(log2 n)</code> cache-line
                hops. Raising fanout from <code>2</code> to <code>12–32</code> inside contiguous
                nodes cuts depth by 3.5×–5× immediately!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'An Algorithm for the Organization of Information',
              authors: 'Georgy Adelson-Velsky and Evgenii Landis',
              venue: 'Proceedings of the USSR Academy of Sciences, 146:263–266',
              year: 1962,
              note: 'Introduces height-balanced AVL trees and single/double rotations.',
            },
            {
              label: 'A Dichromatic Framework for Balanced Trees',
              authors: 'Leo J. Guibas and Robert Sedgewick',
              venue: 'IEEE FOCS, pp. 8–21',
              year: 1978,
              note: 'Formalizes Red-Black Trees as balanced 2-3-4 trees with O(1) rotations.',
            },
          ],
        },
        {
          id: 'check-bst-avl-rbt',
          title: 'Diagnostic Check: AVL vs. Red-Black & Pointer-Chasing Stalls',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'Red-Black trees cap rotations at ≤ 2 insert / ≤ 3 delete for faster mutations, yet both AVL and Red-Black trees remain bottlenecked by serial cache misses and 50/50 branch mispredictions.',
          visual: (
            <CheckQuestion
              scenario="A latency-sensitive in-memory index of 1,000,000 8-byte integer keys sees 85% point lookups and 15% inserts/deletes. Profiling shows high Cycles Per Instruction (CPI) and LLC load stalls."
              prompt="Why does switching from a Red-Black Tree to an AVL tree yield only marginal gains, whereas switching to a wide-fanout cache-line node yields a 3×–6× speedup?"
              options={[
                {
                  id: 'a',
                  label: 'AVL requires O(log n) rotations on every lookup; wide nodes eliminate all key comparisons',
                  detail: 'Read-only AVL traversals rebalance paths while B-trees skip comparisons completely.',
                },
                {
                  id: 'b',
                  label: 'Both AVL and RBT chase 1 key per 64 B cache line; wide nodes cut serial misses by 3×+',
                  detail: 'AVL trims height slightly (1.44 vs 2 log2 n), but high fanout slashes DRAM hops.',
                },
                {
                  id: 'c',
                  label: 'Red-Black trees degrade to O(n) height on skewed keys; wide nodes hash keys into buckets',
                  detail: 'Red-Black height is unbounded without AVL balancing; B-trees act like open addressing.',
                },
                {
                  id: 'd',
                  label: 'AVL stores 8 keys per 64 B cache line via red bits; wide nodes disable CPU branch prediction',
                  detail: 'Compact bit-packing keeps AVL dense in L1D while B-trees avoid CMP instructions.',
                },
              ]}
              correctId="b"
              explanation="AVL trims worst-case tree height from 2 log2(n) to 1.44 log2(n), which helps slightly on pure pointer lookups (though AVL deletes can trigger O(log n) rotations vs. ≤ 3 in RBT). However, both remain fanout-2 pointer structures that waste ~87.5% of each 64 B cache line and serialize ~20 L3/DRAM misses. Packing 11–32 keys per contiguous node slashes tree depth from ~20 to ~5–6 cache-line hops."
            />
          ),
          notes: (
            <p>
              Keep the core mental rule handy: on modern CPUs, reducing{' '}
              <em>number of dependent cache-line misses</em> matters far more than shaving 10% off
              binary comparison count.
            </p>
          ),
        },
      ],
    },
    {
      id: 'in-ram-btrees-eytzinger-cmov',
      number: '6.1.2',
      title: 'Cache-Conscious B-Trees in RAM & Eytzinger Branchless Search',
      depth: 'mechanism',
      summary:
        'Sizing B-Tree nodes to 64 B–256 B cache lines (Rust BTreeMap, CSB+-Trees) and replacing pointer chasing + mispredicted branches with 1-indexed Eytzinger arrays, cmov, and explicit prefetching.',
      prerequisites: ['Section 6.1.1 (Pointer-chasing cache stalls & branch penalties)'],
      terms: [
        'In-RAM B-Tree (BTreeMap)',
        'Cache-Sensitive B+-Tree (CSB+-Tree)',
        'Eytzinger Layout',
        'Conditional Move (cmov)',
        'Memory-Level Parallelism (MLP)',
      ],
      slides: [
        {
          id: 'in-ram-btree-fanout',
          title: 'Cache-Conscious In-RAM B-Trees: Matching Nodes to 64 B / 256 B Lines',
          subtitle:
            'Why disk B-Trees pick 4 KiB–16 KiB pages while Random-Access Memory (RAM) B-Trees (Rust BTreeMap, CSB+-Trees) peak at 1–4 cache lines',
          tag: 'Mechanism · Cache-Line Fanout',
          fragments: 0,
          takeaway:
            'In RAM, DRAM latency (~60 ns) is only ~150× L1D key-compare time (~0.4 ns) instead of disk’s 100,000× ratio—making 64 B–256 B nodes (fanout 8–32) optimal over 4 KiB pages.',
          visual: (
            <Derivation
              title="Optimal In-RAM B-Tree Node Size (Cache-Line Fanout f)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Total Lookup Cost Model Across log_f(N) Tree Levels',
                  tex: 'T(f) \\approx \\left(\\log_f N\\right) \\cdot \\left( C_{\\text{node}}(f) + C_{\\text{intra}}(f) \\right)',
                  note: 'C_node(f) is the DRAM/LLC fetch latency for a node of fanout f; C_intra(f) is the L1D time to search f-1 keys inside that loaded node.',
                },
                {
                  label: 'Why 1 Cache Line (64 B) vs. 4 Cache Lines (256 B) Differs from Disk',
                  tex: 'C_{\\text{node}}(f) \\approx C_{\\text{miss}} + \\left\\lceil \\frac{S(f)}{64} - 1 \\right\\rceil C_{\\text{stream}}',
                  note: 'The FIRST 64 B cache line pays full DRAM/LLC latency (~60 ns), while adjacent 64 B lines in the same 128–256 B node stream back-to-back (~2–5 ns via L2 stream buffers).',
                },
                {
                  label: 'Intra-Node Search Cost (Linear/SIMD Scan vs. Binary Search)',
                  tex: 'C_{\\text{intra}}(f) \\approx \\begin{cases} c_{\\text{simd}} \\cdot f & \\text{unrolled / SIMD linear scan} \\\\ c_{\\text{bin}} \\cdot \\log_2 f & \\text{branchless intra-node binary search} \\end{cases}',
                  note: 'For 8..32 keys, a branchless linear or SIMD scan has zero mispredictions and beats intra-node binary search in L1D.',
                },
                {
                  label: 'Sweet Spot in RAM: 1–4 Cache Lines (64 B–256 B)',
                  tex: 'f^* \\in [12, 32] \\implies \\text{e.g. Rust } \\texttt{BTreeMap}\\; (B=6,\\; 11\\text{ keys},\\; 192\\text{ B})',
                  note: 'At 4 KiB pages (f ≈ 256), C_intra and node-split memcpy bloat hurts writes/scans; at 64–256 B, depth for 10^6 keys is ~5–6 hops with minimal split copy cost.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                On NVMe SSDs or spinning disks, a random page fetch costs 50–10,000 microseconds—so
                packing 500 keys into a 4 KiB or 16 KiB page pays off overwhelmingly. In RAM, DRAM
                access is ~60 ns, so oversized 4 KiB nodes waste L1D capacity and force expensive{' '}
                <code>memmove</code> shifts on every insert.
              </p>
              <ul>
                <li>
                  <strong>Rust `std::collections::BTreeMap` (`B = 6`):</strong> Holds 5 to 11 keys
                  and 6 to 12 child pointers per node—fitting cleanly inside 3 cache lines (for 8 B
                  keys + 8 B values) and storing keys/values in separate contiguous arrays (SoA
                  inside the node!) so key scans avoid loading cold values.
                </li>
                <li>
                  <strong>Cache-Sensitive B+-Trees (CSB+-Trees, Rao &amp; Ross 2000):</strong>{' '}
                  Allocate all children of a node contiguously in a node-group and store only ONE
                  pointer to the first child—nearly doubling fanout inside a single 64 B cache line!
                </li>
              </ul>
              <Callout kind="production" title="Node-Internal SoA Layout (Key-Value Separation)">
                Never interleave <code>(key, value)</code> pairs inside a B-Tree inner or leaf
                node if values are large: separate <code>keys[M]</code> from <code>vals[M]</code>{' '}
                and <code>children[M+1]</code> so intra-node search scans pure packed keys in 1–2
                cache lines without touching values until a match hits.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Making B+-Trees Cache Conscious in Main Memory',
              authors: 'Jun Rao and Kenneth A. Ross',
              venue: 'ACM SIGMOD, pp. 475–486',
              year: 2000,
              note: 'Introduces CSB+-Trees, shrinking child-pointer overhead to one pointer per node group.',
            },
            {
              label: 'Modern B-Tree Techniques',
              authors: 'Goetz Graefe',
              venue: 'Foundations and Trends in Databases, 3(4):203–402',
              year: 2011,
              note: 'Covers prefix truncation, poor-man’s normalized keys, and cache-line node sizing.',
            },
          ],
        },
        {
          id: 'eytzinger-branchless-cmov',
          title: 'Eytzinger BFS Layout & Branchless cmov Binary Search',
          subtitle:
            'Packing the top 4 levels of a static sorted set into one 64 B cache line and eliminating pipeline flushes with Conditional Move (cmov) and explicit prefetching',
          tag: 'Mechanism · Branchless & Prefetch',
          fragments: 1,
          takeaway:
            'Eytzinger Breadth-First Search (BFS) layout puts levels 0–3 in a single cache line, compiles branches into CMP + CMOVcc, and uses __builtin_prefetch(a + 16*i) for Memory-Level Parallelism (MLP).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <CodeWalkthrough
                title="1-Indexed Eytzinger lower_bound with Branchless cmov & 4-Level Prefetch"
                filename="eytzinger_search.c"
                language="c"
                code={EYTZINGER_SEARCH_CODE}
                steps={[
                  {
                    title: '1-Indexed BFS Array Eliminates All Pointers',
                    lines: [4, 5, 6, 8],
                    tag: 'LAYOUT',
                    explanation:
                      'Root sits at a[1]; left/right children of a[i] sit at 2*i and 2*i + 1. Top 4 levels (a[1..15]) fit inside 1–2 cache lines so early levels hit L1D immediately with zero pointer storage overhead.',
                  },
                  {
                    title: 'Prefetch 4 Tree Levels Ahead (i * 16)',
                    lines: [9, 10],
                    tag: 'MLP',
                    explanation:
                      'Notice all 16 grandchildren 4 levels below i sit contiguously at a[16*i .. 16*i + 15] (~1–2 cache lines!). Issuing __builtin_prefetch(a + i * 16) initiates Memory-Level Parallelism (MLP) before the CPU even decides left vs. right!',
                  },
                  {
                    title: 'Branchless Step via CMP + CMOVcc / SETB',
                    lines: [11],
                    tag: 'BRANCHLESS',
                    explanation:
                      'Evaluating (2 * i) + (a[i] < key) produces a 0 or 1 boolean without a conditional jump, compiling on x86-64 to CMP + SETB + LEA (or CMOVcc) and on ARM64 to CMP + CINC—reducing branch mispredictions to ZERO.',
                  },
                  {
                    title: 'Recover Exact lower_bound Index via TZCNT',
                    lines: [13, 14, 15],
                    tag: 'RECOVERY',
                    explanation:
                      'Walking past n overshoots along a suffix of right turns (trailing 1-bits in i). Flipping bits (~i) and shifting right by Trailing Zero Count (TZCNT = __builtin_ctzll(~i) + 1) jumps straight back to the last left-turn ancestor—the exact lower_bound!',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Cache-Oblivious van Emde Boas (vEB) Recursive Layout
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A <strong>van Emde Boas (vEB)</strong> layout recursively splits a height-
                      <code>h</code> static tree at depth <code>h / 2</code> into one top subtree
                      of size <code>≈√N</code> followed contiguously by <code>≈√N</code> bottom
                      subtrees—needing no cache-line size parameter <code>B</code>. Every lookup
                      crosses <code>O(log_B N)</code> blocks across L1/L2/LLC simultaneously, though
                      prefetched Eytzinger wins in RAM thanks to simpler <code>2*i</code> math.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Verify Zero Mispredicts with Linux perf stat
                    </div>
                    <pre
                      style={{
                        margin: '0 0 0.35rem',
                        padding: '0.45rem',
                        background: 'var(--bg-code)',
                        borderRadius: 6,
                        fontSize: '0.73rem',
                        overflowX: 'auto',
                      }}
                    >
                      <code>perf stat -e branch-instructions,branch-misses ./bench</code>
                    </pre>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Confirms <code>CMP + CMOVcc</code> drops binary-search branch mispredictions
                      from ~50% (~12 flushes/lookup) down to ~0%.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Even in a flat sorted array <code>sorted[0..n-1]</code>, standard binary search
                suffers two hardware pathologies: (1) unpredictable <code>if (arr[mid] &lt; key)</code>{' '}
                branches mispredict ~50% of the time (~15–20 cycle flush each), and (2) indices jump
                by huge power-of-two strides that cross cache lines and TLB pages until the very last
                3–4 steps.
              </p>
              <ul>
                <li>
                  <strong>Why Eytzinger Prefetching Works:</strong> Unlike standard binary search,
                  where the next address <code>mid</code> depends on the comparison outcome, in
                  Eytzinger layout the 16 possible nodes 4 levels deeper are{' '}
                  <em>contiguous</em> starting at <code>a[16 * i]</code>. One prefetch warms up the
                  exact cache line holding your eventual target 4 steps early!
                </li>
                <li>
                  <strong>Static / Batch Trade-off:</strong> Eytzinger arrays are unbeatable for
                  read-only or periodically rebuilt sorted indexes (e.g., SSTable index blocks, static
                  routing tables), whereas dynamic mutable sets favor B-Trees or Adaptive Radix
                  Trees.
                </li>
              </ul>
              <Callout kind="pitfall" title="Watch Compiler cmov Generation on GCC/Clang">
                Writing <code>if (a[i] &lt; key) i = 2*i + 1; else i = 2*i;</code> can tempt older
                compilers to emit a conditional branch! Always inspect assembly (<code>objdump</code>)
                or write branchless arithmetic <code>i = 2 * i + (a[i] &lt; key)</code> and keep the
                loop body free of memory stores so <code>CMOVcc</code>/<code>SETB</code> is emitted.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Array Layouts for Comparison-Based Searching',
              authors: 'Paul-Virak Khuong and Pat Morin',
              venue: 'ACM Journal of Experimental Algorithmics, 22(1):1–39',
              year: 2017,
              note: 'Benchmarks Eytzinger BFS layout, branchless cmov, and explicit prefetching vs. B-trees and van Emde Boas layouts.',
            },
          ],
        },
        {
          id: 'check-btree-eytzinger',
          title: 'Diagnostic Check: Cache-Conscious B-Trees & Eytzinger Search',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'Eytzinger BFS layout clusters top tree levels in L1D, eliminates branch mispredictions via cmov/setb, and enables lookahead prefetching at a[16*i].',
          visual: (
            <CheckQuestion
              scenario="You maintain a read-only sorted index of 16,777,216 8-byte keys in RAM. Standard binary search shows ~12 branch mispredictions and ~18 LLC misses per query."
              prompt="How does converting the index to a 1-indexed Eytzinger layout with i = 2*i + (a[i] < key) and __builtin_prefetch(a + 16*i) accelerate lookups?"
              options={[
                {
                  id: 'a',
                  label: 'It hashes keys into 16-byte SIMD buckets so lookups finish in one DRAM fetch',
                  detail: 'Buckets replace binary comparisons with parallel byte tags.',
                },
                {
                  id: 'b',
                  label: 'It allocates 4 KiB B-tree pages with parent pointers to cache hot leaves',
                  detail: 'Large pages eliminate comparison steps inside the CPU pipeline.',
                },
                {
                  id: 'c',
                  label: 'It packs early levels in L1D, drops mispredicts via cmov, and overlaps prefetching',
                  detail: 'BFS order + branchless index math + a[16*i] lookahead hide DRAM latency.',
                },
                {
                  id: 'd',
                  label: 'It compresses keys with Run-Length Encoding so all 16M keys fit in L1D cache',
                  detail: 'RLE shrinks 128 MiB of 64-bit integers below 32 KiB.',
                },
              ]}
              correctId="c"
              explanation="1-indexed Eytzinger layout stores the top tree levels contiguously (levels 0–3 in the first 1–2 cache lines), evaluates i = 2*i + (a[i] < key) without conditional branches (eliminating ~12 pipeline flushes), and prefetches the contiguous block a[16*i .. 16*i + 15] 4 levels ahead to overlap DRAM latency via Memory-Level Parallelism (MLP)."
            />
          ),
          notes: (
            <p>
              For static sorted arrays, Khuong &amp; Morin (2017) showed that prefetched branchless
              Eytzinger search routinely beats standard <code>std::lower_bound</code> by{' '}
              <strong>2×–4×</strong> on large in-RAM datasets exceeding LLC size.
            </p>
          ),
        },
      ],
    },
  ],
};
