import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
} from '@/primitives';

function DaryHeapCacheSvg() {
  return (
    <svg
      viewBox="0 0 840 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a 2-ary binary heap causing 10 serial cache-line hops for 1,024 elements versus an 8-ary heap packing all 8 sibling children into a single 64-byte cache line"
    >
      <defs>
        <marker id="ds4-bin-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ds4-dary-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Binary Heap (d = 2) */}
      <rect x="12" y="10" width="398" height="222" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="28" y="33" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        A. Binary Heap (d = 2) — Tall Tree, Scattered Hops
      </text>
      <text x="28" y="50" fontSize="9.8" fill="var(--text-muted)">
        Children at 2i+1, 2i+2 · Height = log2(N) = 10 levels for N = 1,024
      </text>

      <rect x="165" y="64" width="92" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="211" y="82" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        h[i] (CL A)
      </text>

      <line x1="188" y1="92" x2="122" y2="122" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#ds4-bin-arr)" />
      <line x1="234" y1="92" x2="300" y2="122" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#ds4-bin-arr)" />

      <rect x="44" y="126" width="144" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="116" y="145" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2i+1..2i+2 (CL B)
      </text>

      <rect x="234" y="126" width="144" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="306" y="145" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        4i+3..4i+6 (CL C)
      </text>

      <rect x="28" y="172" width="366" height="46" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="211" y="191" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Up to 10 dependent cache-line fetches per siftDown
      </text>
      <text x="211" y="207" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Only 2 siblings (16 B) used per 64 B line below depth 3
      </text>

      {/* Right: 8-ary Heap (d = 8) */}
      <rect x="430" y="10" width="398" height="222" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="446" y="33" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. 8-ary Cache-Aligned Heap (d = 8) — Shallow &amp; Dense
      </text>
      <text x="446" y="50" fontSize="9.8" fill="var(--text-muted)">
        Children at 8i+1..8i+8 · Height = log8(N) = 3.3 levels for N = 1,024
      </text>

      <rect x="572" y="64" width="114" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="629" y="82" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        h[i] (Parent)
      </text>

      <line x1="629" y1="92" x2="629" y2="112" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ds4-dary-arr)" />

      {/* 8 children packed into ONE 64 B cache line */}
      <rect x="446" y="116" width="366" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="458" y="132" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ONE 64-Byte Cache Line (8 × 8-byte entries, alignas(64))
      </text>
      {[1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
        <g key={`d8-child-${k}`}>
          <rect
            x={454 + (k - 1) * 44}
            y="138"
            width="40"
            height="20"
            rx="3"
            fill="var(--bg-elevated)"
            stroke="var(--ok-border)"
          />
          <text
            x={474 + (k - 1) * 44}
            y="151"
            textAnchor="middle"
            fontSize="8.6"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            8i+{k}
          </text>
        </g>
      ))}

      <rect x="446" y="172" width="366" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="629" y="191" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Only ~3–4 cache-line fills per siftDown (3× shallower!)
      </text>
      <text x="629" y="207" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Scanning all 8 siblings costs 1 L1D fill instead of 3 binary tree levels
      </text>
    </svg>
  );
}

function TimingWheelHierarchySvg() {
  return (
    <svg
      viewBox="0 0 840 286"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="3-level Hierarchical Timing Wheel: Wheel 0 (1 ms slots), Wheel 1 (64 ms slots), and Wheel 2 (4,096 ms slots) cascading expired buckets downward in O(1) amortized time"
    >
      <defs>
        <marker id="ds4-tw-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ds4-tw-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Wheel 2 (Coarsest: Top) */}
      <rect x="24" y="16" width="792" height="64" rx="9" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="40" y="37" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        Level 2 Wheel (64 slots × 4,096 ms = 262.1 s span)
      </text>
      <text x="800" y="37" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        slot = (expiry &gt;&gt; 12) &amp; 63
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((s) => (
        <g key={`w2-${s}`}>
          <rect
            x={40 + s * 95}
            y="46"
            width="88"
            height="24"
            rx="4"
            fill={s === 1 ? 'var(--purple-soft)' : 'var(--bg-subtle)'}
            stroke={s === 1 ? 'var(--purple)' : 'var(--border)'}
          />
          <text
            x={84 + s * 95}
            y="62"
            textAnchor="middle"
            fontSize="9.2"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {s === 1 ? 'S1 [cursor]' : s === 6 ? 'S6..S62' : s === 7 ? 'S63' : `S${s}`}
          </text>
        </g>
      ))}

      {/* Cascade arrow W2 -> W1 with label pill clear of boxes */}
      <line x1="179" y1="80" x2="179" y2="118" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ds4-tw-arr)" />
      <rect x="200" y="88" width="236" height="20" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="318" y="102" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        cascade when W1 wraps (every 4,096 ms)
      </text>

      {/* Wheel 1 (Middle) */}
      <rect x="24" y="122" width="792" height="64" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="40" y="143" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Level 1 Wheel (64 slots × 64 ms = 4,096 ms span)
      </text>
      <text x="800" y="143" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        slot = (expiry &gt;&gt; 6) &amp; 63
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((s) => (
        <g key={`w1-${s}`}>
          <rect
            x={40 + s * 95}
            y="152"
            width="88"
            height="24"
            rx="4"
            fill={s === 2 ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
            stroke={s === 2 ? 'var(--accent)' : 'var(--border)'}
          />
          <text
            x={84 + s * 95}
            y="168"
            textAnchor="middle"
            fontSize="9.2"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {s === 2 ? 'S2 [cascade]' : s === 6 ? 'S6..S62' : s === 7 ? 'S63' : `S${s}`}
          </text>
        </g>
      ))}

      {/* Cascade arrow W1 -> W0 with label pill clear of boxes */}
      <line x1="274" y1="186" x2="274" y2="218" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ds4-tw-ok)" />
      <rect x="294" y="192" width="246" height="20" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="417" y="206" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        re-bucket into W0 on wrap (every 64 ms)
      </text>

      {/* Wheel 0 (Finest: Bottom) */}
      <rect x="24" y="220" width="792" height="56" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="40" y="240" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Level 0 Wheel (64 slots × 1 ms tick) — Fire Expired FIFO List
      </text>
      <text x="800" y="240" textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        slot = expiry &amp; 63 · O(1) insert &amp; O(1) cancel
      </text>
      <rect x="40" y="248" width="760" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="420" y="262" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        slot[0..63] -&gt; intrusive doubly-linked Timer* head/tail (O(1) unlink on TCP ACK / cancel!)
      </text>
    </svg>
  );
}

const TIMING_WHEEL_CODE = `// 3-level Hierarchical Timing Wheel (64 = 2^6 slots per level)
struct TimerNode {
    uint64_t expiry_ms;
    struct TimerNode *prev, *next; // intrusive O(1) cancel
};

void tw_insert(Wheel *w, TimerNode *t) {
    uint64_t delta = (t->expiry_ms > w->now_ms)
                   ? (t->expiry_ms - w->now_ms) : 0;
    if (delta < 64) {
        list_push_back(&w->lvl0[t->expiry_ms & 63], t);
    } else if (delta < 4096) {
        list_push_back(&w->lvl1[(t->expiry_ms >> 6) & 63], t);
    } else if (delta < 262144) {
        list_push_back(&w->lvl2[(t->expiry_ms >> 12) & 63], t);
    } else {
        list_push_back(&w->overflow, t); /* >= 64^3 ms: round counter or 4th wheel level */
    }
}

void tw_tick(Wheel *w) {
    w->now_ms++;
    uint32_t s0 = w->now_ms & 63;
    if (s0 == 0) { // Level 0 wrapped: cascade 1 bucket from Level 1
        uint32_t s1 = (w->now_ms >> 6) & 63;
        if (s1 == 0) cascade_bucket(w, &w->lvl2[(w->now_ms >> 12) & 63]);
        cascade_bucket(w, &w->lvl1[s1]);
    }
    fire_all(&w->lvl0[s0]); // O(1) per fired timer
}`;

export const priorityQueuesAndTimingWheelsTopic: Topic = {
  id: 'priority-queues-timing-wheels',
  number: '9.1',
  title: 'Priority Queues, d-ary Heaps & Hierarchical Timing Wheels',
  summary:
    'Why 4-ary and 8-ary contiguous heaps crush pointer-heavy Fibonacci heaps in hardware caches, and how Hierarchical Timing Wheels expire millions of network timers in O(1) amortized time.',
  status: 'ready',
  sections: [
    {
      id: 'd-ary-heaps-cache-lines',
      number: '9.1.1',
      title: 'Cache-Friendly d-ary Heaps (d = 4 / 8) vs. Pointer-Based Heaps',
      depth: 'concept',
      summary:
        'Replacing binary heaps and pointer-chasing Fibonacci heaps with cache-line-aligned d-ary array heaps.',
      prerequisites: ['Ch 2 (ds-01-memory-layout)', 'Ch 7 (ds-03-trees-art)', 'Ch 8 (ds-10-heaps-tries-graphs)'],
      terms: ['d-ary Heap', 'Fibonacci Heap', 'Pairing Heap', 'Cache Line Alignment', 'Lazy Deletion'],
      slides: [
        {
          id: 'd-ary-heap-cache-locality',
          title: 'Cache-Friendly d-ary Heaps (d = 4 or 8)',
          subtitle:
            'Matching Central Processing Unit (CPU) 64-byte Level-1 Data Cache (L1D) lines to cut Dynamic Random-Access Memory (DRAM) stalls during siftDown',
          tag: 'Concept · Cache-Aware Priority Queues',
          fragments: 2,
          takeaway:
            'Packing d = 4 or d = 8 contiguous children into a single 64-byte cache line shrinks heap height by log2(d), cutting DRAM misses 2x–3x vs. binary heaps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderColor: 'var(--border-strong)',
                  background: 'var(--bg-subtle)',
                  padding: '0.52rem 0.78rem',
                }}
              >
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  <strong>Ch 8 recap &amp; concrete d = 4 example:</strong> An implicit heap stores a
                  complete tree in a flat array with zero pointers—for a binary heap (<code>d = 2</code>),
                  node <code>i</code> keeps its two children at <code>2i+1</code> and <code>2i+2</code>.
                  Widening to <code>d = 4</code> places children at <code>4i+1..4i+4</code>: in an
                  8-element heap <code>h[0..7]</code>, root <code>h[0]</code> owns{' '}
                  <code>h[1], h[2], h[3], h[4]</code> and node <code>h[1]</code> owns{' '}
                  <code>h[5], h[6], h[7]</code>. All four children sit side by side in a single
                  64-byte cache line—even for 16-byte key+value pairs—while cutting tree height.
                </p>
              </div>
              <DaryHeapCacheSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why d = 4 or d = 8 Is the Sweet Spot
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With 8-byte keys (or 4-byte key + 4-byte value), 8 siblings span exactly 64
                      bytes—one <strong>L1D cache line</strong>. Scanning 8 sequential slots in
                      registers costs ~3–4 ns, far cheaper than fetching 3 separate binary-heap
                      levels from <strong>Last-Level Cache (LLC)</strong> or DRAM (~70 ns each).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Shift-Arithmetic Indexing &amp; Cache Offset
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For a 0-indexed <code>d = 8</code> heap, parent is{' '}
                      <code>(i - 1) &gt;&gt; 3</code> and children start at{' '}
                      <code>(i &lt;&lt; 3) + 1</code>. Adding a 7-element dummy prefix (or{' '}
                      <code>alignas(64)</code> offset) aligns all 8 sibling children to one 64 B
                      cache line boundary.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 8, a binary heap (<code>d = 2</code>) packed a complete tree into a flat
                array with children at <code>2i+1</code> and <code>2i+2</code>. On modern CPUs,
                however, a single DRAM cache miss stalls for 200+ cycles—enough time to compare
                dozens of contiguous keys sitting in L1D cache.
              </p>
              <p>
                For 1,024 elements, Panel A shows the binary heap climbing 10 levels, chasing up to
                10 cache lines while using only 16 bytes of each 64-byte line. Panel B widens the
                fanout to <code>d = 8</code>: all 8 children share one 64-byte cache line and height
                drops to 3–4 levels. Even better, <code>siftUp</code> touches just one parent per
                level, so inserts speed up too. Beyond <code>d = 8..16</code>, sibling scans cross
                multiple cache lines and branch misses eat the gain.
              </p>
              <Callout kind="production" title="Production d-ary Heaps">
                High-throughput graph engines, A* pathfinders, and priority queues in C++ Boost
                (<code>boost::heap::d_ary_heap</code>) and Rust crates (<code>dary_heap</code>)
                default to <code>d = 4</code> or <code>d = 8</code> for 1.5x–2.5x speedups over{' '}
                <code>std::priority_queue</code>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Influence of Caches on the Performance of Heaps',
              authors: 'Anthony LaMarca, Richard E. Ladner',
              venue: 'ACM Journal of Experimental Algorithmics (JEA), Vol. 1, Article 4',
              year: 1996,
              note: 'Demonstrates cache-aligned d-ary heaps cutting L1/L2 cache misses vs. binary heaps.',
            },
            {
              label: 'Data Structures and Network Algorithms',
              authors: 'Robert E. Tarjan',
              venue: 'SIAM CBMS-NSF Regional Conference Series',
              year: 1983,
              note: 'Analyzes d-ary heap trade-offs for shortest-path and MST algorithms.',
            },
          ],
        },
        {
          id: 'pairing-vs-fibonacci-heaps',
          title: 'Pairing & Fibonacci Heaps vs. Contiguous d-ary Heaps',
          subtitle:
            'Comparing O(1) amortized decrease-key theory in Single-Source Shortest Paths (SSSP) against pointer-chasing reality in Random-Access Memory (RAM)',
          tag: 'Concept · Theory vs. Hardware',
          fragments: 2,
          takeaway:
            'Fibonacci heaps achieve O(1) amortized decrease-key on paper, but 4 pointers per node and DRAM pointer chasing lose in practice to d-ary heaps with lazy duplicate pushes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Per-Node RAM Footprint & Pointer Overhead (16-Byte Key+Payload Workload)"
                defaultScale="linear"
                items={[
                  {
                    label: '8-ary Array Heap (d = 8)',
                    sublabel: '0 pointers/node · contiguous array · O(d log_d N) decrease-key',
                    value: 16,
                    displayValue: '16 B / node',
                    tone: 'ok',
                  },
                  {
                    label: 'Binary Array Heap (d = 2)',
                    sublabel: '0 pointers/node · 3× taller tree than d = 8',
                    value: 16,
                    displayValue: '16 B / node',
                    tone: 'accent',
                  },
                  {
                    label: 'Pairing Heap (two-pass)',
                    sublabel: '3 pointers (child, sibling, prev) · O(1) meld, ~o(log N) dec-key',
                    value: 40,
                    displayValue: '40 B / node',
                    tone: 'warn',
                  },
                  {
                    label: 'Fibonacci Heap (marked trees)',
                    sublabel: '4 pointers (parent, child, left, right) + degree + mark bit',
                    value: 56,
                    displayValue: '56 B / node',
                    tone: 'danger',
                  },
                ]}
                footnote="On 64-bit systems, a Fibonacci heap node spends 32+ bytes on pointers alone—3.5x larger than a flat d-ary heap entry and scattered across allocator slabs."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Pairing Heaps: Simpler Pointer Alternative
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When <code>meld(H1, H2)</code> in <code>O(1)</code> is required, a{' '}
                      <strong>Pairing Heap</strong> replaces Fibonacci’s cascading-cut forest with a
                      single multi-way tree and a two-pass left-to-right/right-to-left pair merge on{' '}
                      <code>extractMin</code>—halving pointer churn.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Lazy Deletion Beats decrease-key in SSSP
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In Dijkstra’s algorithm, pushing a new <code>(newDist, v)</code> pair into a{' '}
                      <code>4-ary</code>/<code>8-ary</code> heap and discarding stale popped entries
                      (<code>if d &gt; dist[v] continue</code>) avoids index back-pointers and
                      beats Fibonacci heaps by 3x–10x on real road networks.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Fibonacci Heaps</strong> (Fredman &amp; Tarjan, 1987) famously improved
                Dijkstra’s worst-case bound from <code>O((V + E) log V)</code> to{' '}
                <code>O(E + V log V)</code> by achieving <code>O(1)</code> amortized{' '}
                <code>decrease-key</code> via circular doubly-linked root lists and cascading cuts.
                In an algorithms textbook that assumes every memory access costs 1 unit of time,
                that looks unbeatable.
              </p>
              <p>
                The footprint chart above reveals why real hardware flips the verdict. Every
                Fibonacci node carries four pointers (<code>parent</code>, <code>child</code>,{' '}
                <code>left</code>, <code>right</code>) plus degree and mark metadata—56 bytes for
                a 16-byte key and payload, 3.5x larger than a flat <code>d = 8</code> array entry.
                During cascading cuts and degree consolidation, the CPU chases individually
                allocated nodes scattered across DRAM, suffering far more cache misses than a
                contiguous heap that simply pushes duplicate <code>(newDist, v)</code> entries and
                skips stale pops.
              </p>
              <p>
                If your workload genuinely requires <code>O(1) meld</code> to merge two independent
                priority queues quickly, reach for a <strong>Pairing Heap</strong> instead. It drops
                the node footprint from 56 bytes to 40 bytes and replaces cascading cuts with a
                much simpler two-pass sibling merge on <code>extractMin</code>.
              </p>
            </>
          ),
          references: [
            {
              label: 'Fibonacci heaps and their uses in improved network optimization algorithms',
              authors: 'Michael L. Fredman, Robert E. Tarjan',
              venue: 'Journal of the ACM (JACM), 34(3):596–615',
              year: 1987,
              note: 'Establishes O(1) amortized decrease-key and O(E + V log V) Dijkstra bound.',
            },
            {
              label: 'The pairing heap: A new form of self-adjusting heap',
              authors: 'Michael L. Fredman, Robert Sedgewick, Daniel D. Sleator, Robert E. Tarjan',
              venue: 'Algorithmica, 1(1):111–129',
              year: 1986,
              note: 'Self-adjusting heap with O(1) meld and low constant factors vs. Fibonacci heaps.',
            },
          ],
        },
        {
          id: 'check-heaps-cache-vs-fib',
          title: 'Diagnostic Check: d-ary Heaps vs. Fibonacci Heaps',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.1',
          fragments: 0,
          takeaway:
            'Contiguous d-ary array heaps (d = 4 or 8) win in real RAM because packing children into 64-byte cache lines avoids Fibonacci pointer-chasing misses.',
          visual: (
            <CheckQuestion
              prompt="On a 5-million-edge road graph running Dijkstra's shortest-path algorithm in RAM, why does a 4-ary or 8-ary array heap with lazy duplicate pushes consistently beat a Fibonacci heap despite worse worst-case decrease-key Big-O?"
              scenario="Workload: E = 5M relaxations, V = 2M vertices, 64-byte L1D cache lines, ~70 ns DRAM miss latency"
              options={[
                {
                  id: 'a',
                  label: 'Fibonacci heaps require O(N) extra heap reallocations on every extract-min',
                },
                {
                  id: 'b',
                  label: 'Four pointers per node cause DRAM cache misses that dwarf O(log_d N) array steps',
                },
                {
                  id: 'c',
                  label: 'Fibonacci heaps cannot support negative edge weights or duplicate priority keys',
                },
                {
                  id: 'd',
                  label: 'CPU branch predictors always mispredict binary-heap siftUp comparisons',
                },
              ]}
              correctId="b"
              explanation="Fibonacci nodes require 4 pointers + metadata (~56 B/node) allocated on the heap, turning consolidations and cascading cuts into serial DRAM cache misses. A contiguous d=4/8 array heap fits 8 siblings in a single 64 B cache line."
            />
          ),
          notes: (
            <p>
              Big-O counts pointer hops and array arithmetic equally, but real CPUs charge ~1 ns
              for L1D hits versus ~70 ns for DRAM misses. Scattered 56-byte Fibonacci nodes overwhelm{' '}
              <code>O(1)</code> decrease-key with cache misses. Option A is false (extract-min is
              amortized <code>O(log N)</code>), option C misstates key constraints, and shallow{' '}
              <code>siftUp</code> loops predict cleanly.
            </p>
          ),
        },
      ],
    },
    {
      id: 'hierarchical-timing-wheels',
      number: '9.1.2',
      title: 'Hierarchical Timing Wheels: O(1) Timer Expiration in Linux, Netty & Kafka',
      depth: 'internals',
      summary:
        'Quantizing timer deadlines into bitmasked circular rings for O(1) insert, O(1) intrusive cancel, and amortized O(1) tick expiration.',
      prerequisites: ['d-ary-heaps-cache-lines'],
      terms: ['Hierarchical Timing Wheel', 'Timer Cascade', 'Intrusive Doubly-Linked List', 'FIFO Slot'],
      slides: [
        {
          id: 'timing-wheel-hierarchy-svg',
          title: 'Hierarchical Timing Wheels: O(1) Timers at Million-Socket Scale',
          subtitle:
            'Quantizing Time-To-Live (TTL) deadlines into First-In First-Out (FIFO) ring slots for Transmission Control Protocol (TCP) timeouts, Netty, and Kafka',
          tag: 'Internals · Network & Kernel Timers',
          fragments: 2,
          takeaway:
            'A Hierarchical Timing Wheel trades infinite sub-tick precision for O(1) insert, O(1) intrusive cancel, and amortized O(1) cascading tick expiration.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <TimingWheelHierarchySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Min-Heaps Bottleneck on Timer Cancel
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Over 95% of TCP retransmit and Remote Procedure Call (RPC) timeout timers are{' '}
                      <strong>cancelled before firing</strong> when an Acknowledgment (ACK) arrives. A min-heap pays{' '}
                      <code>O(log N)</code> on insert and <code>O(log N)</code> on cancel, whereas
                      a timing wheel unlinks an intrusive doubly-linked node in <code>O(1)</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Amortized O(1) Cascading Across Levels
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of one giant flat array covering hours at 1 ms resolution, a{' '}
                      <code>K</code>-level hierarchy uses just <code>K × 64</code> slots. Each
                      timer cascades downward at most <code>K - 1</code> times over its entire
                      lifetime, keeping per-timer work <code>O(1)</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Varghese &amp; Lauck (SOSP 1987)</strong> designed Hierarchical Timing
                Wheels to remove the <code>O(log N)</code> heap bottleneck from network timers. In
                the diagram, Level 0 holds 64 slots of 1 ms, Level 1 holds 64 slots of 64 ms, and
                Level 2 holds 64 slots of 4,096 ms (262.1 s total). Every slot is an intrusive
                doubly-linked list so TCP ACKs cancel timers in two pointer writes.
              </p>
              <p>
                When Level 0 wraps every 64 ticks, one bucket cascades down from Level 1; every
                4,096 ms, one bucket cascades from Level 2. Each timer cascades at most{' '}
                <code>K - 1</code> times, keeping per-timer work amortized <code>O(1)</code>.
              </p>
              <p>
                In practice, Netty uses a single 512-slot ring with round counters, Kafka’s
                Purgatory schedules only non-empty buckets via a <code>DelayQueue</code> to stay
                idle at zero cost, and Linux 4.8+ uses coarser exponential levels to avoid burst
                cascade stalls.
              </p>
            </>
          ),
          references: [
            {
              label: 'Hashed and hierarchical timing wheels: data structures for the efficient implementation of a timer facility',
              authors: 'George Varghese, Anthony Lauck',
              venue: 'Proceedings of the 11th ACM SOSP',
              year: 1987,
              note: 'Foundational O(1) timer facility design used in BSD/Linux kernels, Netty, and Kafka.',
            },
          ],
        },
        {
          id: 'timing-wheel-code-walkthrough',
          title: 'Bitmask Indexing & Cascading Re-Bucketing in C',
          subtitle:
            'Power-of-two slot masking with Least Significant Bits (LSB) and wrap-around cascade logic',
          tag: 'Internals · C Implementation',
          fragments: 0,
          takeaway:
            'Bitshifting expiry_ms by 6 bits per 64-slot level selects exact ring buckets without integer division, while intrusive links keep cancellation O(1).',
          visual: (
            <CodeWalkthrough
              title="3-Level Hierarchical Timing Wheel (64 Slots/Level)"
              filename="timing_wheel.c"
              language="c"
              code={TIMING_WHEEL_CODE}
              steps={[
                {
                  title: 'Intrusive Doubly-Linked Node',
                  lines: [2, 3, 4, 5],
                  tag: 'O(1) Cancel',
                  explanation:
                    'Embedding prev/next pointers inside TimerNode (like Linux struct list_head) lets TCP ACK handlers unlink a cancelled timer in 2 pointer writes with zero heap search.',
                },
                {
                  title: 'Level Selection via Bitshift Horizon',
                  lines: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
                  tag: 'O(1) Insert',
                  explanation:
                    'Timers due within 64 ms land in lvl0 (expiry & 63), <4,096 ms in lvl1, and <262,144 ms (64^3) in lvl2; deltas >= 262,144 ms route to overflow (or a 4th wheel level) so they never wrap early.',
                },
                {
                  title: 'Wrap-Around Cascade & Expiry',
                  lines: [21, 22, 23, 24, 25, 26, 27, 28, 29],
                  tag: 'Amortized O(1)',
                  explanation:
                    'Every 64 ticks (s0 == 0), one bucket from lvl1 cascades into lvl0 via tw_insert. Every 4,096 ticks (s1 == 0), lvl2 cascades into lvl1. Only timers in lvl0[s0] fire.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <code>TimerNode</code> embeds <code>prev</code> and <code>next</code> directly in
                the timer struct (an intrusive list, like Linux’s <code>list_head</code>), letting
                ACK handlers unlink cancelled timers in <code>O(1)</code> with no search or extra
                allocation.
              </p>
              <p>
                In <code>tw_insert</code>, 64 slots per level let simple bitshifts replace division:{' '}
                <code>expiry_ms &amp; 63</code>, <code>&gt;&gt; 6</code>, and <code>&gt;&gt; 12</code>.
                The <code>delta &lt; 262144</code> guard sends far-future deadlines to{' '}
                <code>overflow</code> so they never wrap around Level 2 and fire early. On each{' '}
                <code>tw_tick</code>, only <code>lvl0[s0]</code> fires; whenever <code>s0 == 0</code>,
                cascading <code>lvl1[s1]</code> back through <code>tw_insert</code> finds{' '}
                <code>delta &lt; 64</code> and drops every timer cleanly into Level 0.
              </p>
              <Callout kind="pitfall" title="Avoid Cascade Latency Spikes on Tick 0">
                If 100,000 timers share the exact same coarse Level-2 bucket boundary, cascading them
                all on a single millisecond tick can stall the event loop. Production systems bound
                per-tick cascade work or jitter timeouts across adjacent slots.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-timing-wheel-cascade',
          title: 'Diagnostic Check: Hierarchical Timing Wheels',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.2',
          fragments: 0,
          takeaway:
            'Timing wheels sacrifice arbitrary sub-tick precision to deliver O(1) insert, O(1) cancel, and amortized O(1) expiration across millions of sockets.',
          visual: (
            <CheckQuestion
              prompt="Why does an event loop managing 1,000,000 concurrent socket timeouts (most cancelled before firing) prefer a Hierarchical Timing Wheel over a binary or d-ary min-heap?"
              scenario="System: 1M active connections, 1 ms tick granularity, 95% timers cancelled on ACK before expiry"
              options={[
                {
                  id: 'a',
                  label: 'Sorted min-heaps force O(N) linear scans to locate expired socket timers',
                },
                {
                  id: 'b',
                  label: 'Timing wheels hash every deadline uniformly with zero cascading overhead',
                },
                {
                  id: 'c',
                  label: 'Quantizing deadlines into rings gives O(1) insert, cancel, and tick expiry',
                },
                {
                  id: 'd',
                  label: 'Timing wheels avoid dynamic memory by storing timers in fixed 64-byte registers',
                },
              ]}
              correctId="c"
              explanation="A min-heap pays O(log N) (~20 comparisons/swaps) on both insert and cancel. A Hierarchical Timing Wheel hashes quantized expiry ticks into doubly-linked ring slots for O(1) insert, O(1) intrusive unlink on cancel, and amortized O(1) cascading expiry."
            />
          ),
          notes: (
            <p>
              Timing wheels still store timers in intrusive nodes and cascade between rings—they do
              not remove memory or cascading entirely. What they cut is the <code>O(log N)</code>{' '}
              min-heap cost on every insert and cancel. When 95% of a million socket timeouts are
              cancelled before firing, <code>O(1)</code> bitmask insertion and unlinking win
              decisively.
            </p>
          ),
        },
      ],
    },
  ],
};
