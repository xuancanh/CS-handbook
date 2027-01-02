import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { CacheLineAndBitsetLab } from './labs/CacheLineAndBitsetLab';

function FalseSharingRingSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of an unpadded SPSC ring buffer suffering MESI false sharing between head and tail on the same 64-byte cache line versus alignas(64) padding separating producer and consumer cache lines"
    >
      <defs>
        <marker id="ds-ring-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Unpadded False Sharing */}
      <rect x="12" y="10" width="400" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="28" y="33" fontSize="11.6" fontWeight="700" fill="var(--danger)">
        A. Unpadded Ring Struct — False Sharing Ping-Pong
      </text>
      <text x="28" y="50" fontSize="9.8" fill="var(--text-muted)">
        head (+0) and tail (+8) share ONE 64 B cache line!
      </text>

      {/* Single shared 64 B line */}
      <rect x="28" y="64" width="368" height="50" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="40" y="81" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Shared 64 B Cache Line 0 (Offsets +0..+63)
      </text>
      <rect x="40" y="87" width="84" height="21" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="82" y="101" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        head (8 B)
      </text>
      <rect x="130" y="87" width="84" height="21" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="172" y="101" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        tail (8 B)
      </text>
      <rect x="220" y="87" width="164" height="21" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="302" y="101" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        buf[0..5] (48 B)
      </text>

      {/* Core 0 & Core 1 fighting over Line 0 */}
      <rect x="28" y="140" width="156" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="106" y="156" textAnchor="middle" fontSize="9.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 0 (Producer)
      </text>
      <text x="106" y="170" textAnchor="middle" fontSize="8.9" fill="var(--danger)">
        Writes head → Invalidates!
      </text>

      <rect x="240" y="140" width="156" height="36" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="318" y="156" textAnchor="middle" fontSize="9.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 1 (Consumer)
      </text>
      <text x="318" y="170" textAnchor="middle" fontSize="8.9" fill="var(--danger)">
        Reads/writes tail → Miss!
      </text>

      <line x1="82" y1="140" x2="82" y2="120" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#ds-ring-bad)" />
      <line x1="172" y1="114" x2="290" y2="138" stroke="var(--danger)" strokeWidth="1.7" strokeDasharray="4 3" markerEnd="url(#ds-ring-bad)" />

      <rect x="28" y="186" width="368" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="212" y="205" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        MESI coherence bounces Line 0 across cores (~40–80 ns/op)
      </text>

      {/* Right: alignas(64) Isolated */}
      <rect x="428" y="10" width="400" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="444" y="33" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        B. alignas(64) Padded + Bitmask idx &amp; (N − 1)
      </text>
      <text x="444" y="50" fontSize="9.8" fill="var(--text-muted)">
        Producer &amp; consumer own private Modified (M) cache lines
      </text>

      {/* Line 0: Producer */}
      <rect x="444" y="62" width="368" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="456" y="83" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        CL 0 (+0): head | cached_tail | 48 B pad
      </text>
      <text x="802" y="83" textAnchor="end" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Core 0 M ✓
      </text>

      {/* Line 1: Consumer */}
      <rect x="444" y="102" width="368" height="34" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="456" y="123" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        CL 1 (+64): tail | cached_head | 48 B pad
      </text>
      <text x="802" y="123" textAnchor="end" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Core 1 M ✓
      </text>

      {/* Line 2+: Data slots */}
      <rect x="444" y="142" width="368" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="628" y="163" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        CL 2+ (+128): buf[idx &amp; (N − 1)] (N = 2^k, 1-cycle AND)
      </text>

      <rect x="444" y="186" width="368" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="628" y="205" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Zero false sharing · 10×–30× higher SPSC throughput
      </text>
    </svg>
  );
}

export function RoaringContainerSvg() {
  return (
    <svg
      viewBox="0 0 840 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Roaring Bitmap architecture splitting a 32-bit unsigned integer into high 16-bit chunk key and low 16-bit value, dynamically choosing among Array Container, Bitmap Container, and Run Container"
    >
      <defs>
        <marker id="ds-roar-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Top 32-bit split banner */}
      <rect x="14" y="8" width="812" height="58" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="27" fontSize="11.3" fontWeight="700" fill="var(--text)">
        32-Bit Key Partitioning: uint32_t x → (high 16, low 16) = 65,536-Integer Chunks
      </text>
      <rect x="28" y="34" width="360" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="208" y="50" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        high 16 = x &gt;&gt; 16 (Sorted Chunk Directory)
      </text>
      <rect x="404" y="34" width="408" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="608" y="50" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        low 16 = x &amp; 0xFFFF (Value 0..65,535 Inside Container)
      </text>

      {/* Connector arrows down to 3 containers */}
      <line x1="208" y1="66" x2="143" y2="86" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ds-roar-arr)" />
      <line x1="420" y1="66" x2="420" y2="86" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ds-roar-arr)" />
      <line x1="632" y1="66" x2="697" y2="86" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#ds-roar-arr)" />

      {/* 1. Array Container */}
      <rect x="14" y="90" width="258" height="150" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="143" y="112" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. Array Container
      </text>
      <text x="143" y="129" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Cardinality k &lt; 4,096
      </text>
      <rect x="28" y="140" width="230" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="143" y="156" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Sorted uint16_t vals[k]
      </text>
      <text x="143" y="170" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Size = 2 × k bytes (&lt; 8,192 B)
      </text>
      <text x="143" y="198" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        SIMD merge / galloping binary search
      </text>
      <text x="143" y="216" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Promotes to Bitmap at k = 4,096
      </text>

      {/* 2. Bitmap Container */}
      <rect x="291" y="90" width="258" height="150" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="420" y="112" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. Bitmap Container
      </text>
      <text x="420" y="129" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Cardinality k ≥ 4,096
      </text>
      <rect x="305" y="140" width="230" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="420" y="156" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1,024 × uint64_t (65,536 bits)
      </text>
      <text x="420" y="170" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Size = fixed 8,192 B (8 KiB)
      </text>
      <text x="420" y="198" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        1,024 word AND + hardware POPCNT
      </text>
      <text x="420" y="216" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Fits inside 32 KiB L1D cache!
      </text>

      {/* 3. Run Container */}
      <rect x="568" y="90" width="258" height="150" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="697" y="112" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        3. Run Container (RLE)
      </text>
      <text x="697" y="129" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        r contiguous intervals
      </text>
      <rect x="582" y="140" width="230" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="697" y="156" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        (uint16_t start, len − 1) × r
      </text>
      <text x="697" y="170" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        Size = 2 + 4 × r bytes
      </text>
      <text x="697" y="198" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Selected when 2+4r &lt; min(2k, 8192)
      </text>
      <text x="697" y="216" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Compresses sorted/clustered IDs
      </text>
    </svg>
  );
}

const SPSC_RING_CODE = `#include <stdatomic.h>
#include <stdbool.h>
#include <stdalign.h>
#include <stdint.h>

#define RING_CAP  1024u                 /* Must be power of two */
#define RING_MASK (RING_CAP - 1u)       /* 0x03FF bitmask wrap  */

struct spsc_ring {
    alignas(64) _Atomic uint64_t head;  /* Producer cache line 0 */
    uint64_t cached_tail;               /* Producer-private copy */
    alignas(64) _Atomic uint64_t tail;  /* Consumer cache line 1 */
    uint64_t cached_head;               /* Consumer-private copy */
    alignas(64) uint64_t buf[RING_CAP]; /* Slot buffer: line 2+  */
};

bool spsc_push(struct spsc_ring *q, uint64_t val) {
    uint64_t h = atomic_load_explicit(&q->head, memory_order_relaxed);
    if (h - q->cached_tail == RING_CAP) {
        q->cached_tail = atomic_load_explicit(&q->tail, memory_order_acquire);
        if (h - q->cached_tail == RING_CAP) return false; /* Full */
    }
    q->buf[h & RING_MASK] = val;        /* 1-cycle AND wraparound */
    atomic_store_explicit(&q->head, h + 1, memory_order_release);
    return true;
}`;

export const ringsIntrusiveAndBitmapsTopic: Topic = {
  id: 'rings-intrusive-and-bitmaps',
  number: '2.2',
  title: 'Ring Buffers, Intrusive Layouts & Compressed Bitmaps',
  summary:
    'Power-of-two ring buffers with alignas(64) isolation against false sharing, Linux container_of intrusive lists vs. slab arenas, Roaring Bitmaps (Array/Bitmap/Run), POPCNT/TZCNT bit-parallelism, and perf stat L1D/LLC diagnostics.',
  status: 'ready',
  sections: [
    {
      id: 'ring-buffers-false-sharing-intrusive',
      number: '2.2.1',
      title: 'Power-of-Two Ring Buffers, False Sharing & Intrusive Chunking',
      depth: 'internals',
      summary:
        'Eliminate integer division and MESI coherence ping-pong in SPSC rings via bitmask wrapping and alignas(64) padding, and contrast intrusive container_of pointers against chunked arenas.',
      prerequisites: ['Topic 2.1 (64-Byte Cache Lines, AoS/SoA, & Growth Amortization)'],
      terms: [
        'Bitmask Wrapping',
        'False Sharing',
        'alignas(64)',
        'Intrusive List (container_of)',
      ],
      slides: [
        {
          id: 'power-of-two-ring-false-sharing',
          title: 'Power-of-Two Ring Buffers & False Sharing (alignas(64))',
          subtitle:
            'Bitmask wrap idx & (N − 1) and isolating Single-Producer Single-Consumer (SPSC) indices under MESI cache coherence',
          tag: 'Internals · Cache Coherence',
          fragments: 2,
          takeaway:
            'Power-of-two capacities replace 20-cycle division with 1-cycle AND, while alignas(64) plus cached shadow indices prevent MESI false sharing between producer and consumer cores.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', background: 'var(--bg-subtle)', borderColor: 'var(--border-strong)' }}
              >
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>Key terms:</strong> A <strong>ring buffer</strong> is a fixed-size array
                  whose write index (<code>head</code>) and read index (<code>tail</code>) wrap
                  around when they reach the end. In <strong>SPSC</strong> (one producer thread, one
                  consumer thread), <strong>false sharing</strong> happens when two cores update{' '}
                  <em>separate</em> fields (<code>head</code> and <code>tail</code>) that sit in the
                  same 64 B cache line. Under <strong>MESI</strong> (Modified / Exclusive / Shared /
                  Invalid) coherence, each write invalidates the other core’s copy—causing{' '}
                  <strong>cache-line ping-pong</strong>. <code>alignas(64)</code> forces a field to
                  start on its own fresh 64-byte line.
                </p>
              </div>
              <FalseSharingRingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Bitmask Wrap vs. Hardware Division (IDIV)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Choosing capacity <code>N = 2^k</code> makes{' '}
                      <code>idx &amp; (N - 1)</code> exact for monotonic unsigned{' '}
                      <code>uint64_t</code> counters—replacing a ~20–40 cycle{' '}
                      <strong>integer division (IDIV)</strong> <code>idx % N</code> with a 1-cycle
                      bitwise <code>AND</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Shadow Indices Cut Cross-Core Traffic
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Keeping a producer-local <code>cached_tail</code> on Cache Line 0 means Core 0
                      only touches Core 1’s line when the queue <em>looks</em> full—keeping both
                      lines privately Modified (M) on almost every operation.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A fixed-size circular queue—a <strong>ring buffer</strong>—is the workhorse behind
                audio pipelines, network drivers, and lock-free message queues. Even with a single
                producer on Core 0 and a single consumer on Core 1, a naive struct placing{' '}
                <code>head</code> and <code>tail</code> side by side suffers terrible slowdowns.
                Because cache coherence works on whole 64-byte lines rather than individual 8-byte
                integers, writing <code>head</code> kicks <code>tail</code> out of Core 1’s cache!
              </p>
              <p>
                In the diagram, panel A shows that <strong>MESI cache-line ping-pong</strong>: the
                single line bounces back and forth between Core 0 and Core 1 roughly every 40–80 ns,
                even though the two threads never logically touch the same variable. Adding{' '}
                <code>alignas(64)</code> in panel B puts <code>head</code> on line 0,{' '}
                <code>tail</code> on line 1, and the buffer slots on line 2 onward.
              </p>
              <p>
                Also notice a subtle win from monotonic <code>uint64_t</code> counters: you never
                reset <code>head</code> or <code>tail</code> back to zero. All <code>N</code> slots
                stay usable because <code>head - tail == 0</code> unambiguously means empty and{' '}
                <code>head - tail == N</code> means full—even across 64-bit unsigned wraparound.
              </p>
              <Callout kind="production" title="LMAX Disruptor &amp; Linux kfifo">
                Both the LMAX Disruptor (Java) and Linux kernel <code>kfifo</code> combine
                power-of-two bitmask wrapping with monotonic indices and cache-line padding so
                producers/consumers touch shared atomics only when cached bounds run dry.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'LMAX Disruptor: High Performance Alternative to Bounded Queues',
              authors: 'Martin Thompson, Dave Farley, Michael Barker, Patricia Gee, Andrew Stewart',
              venue: 'LMAX Technical Whitepaper',
              year: 2011,
              note: 'Power-of-two ring buffer, cache-line padding, and mechanical sympathy.',
            },
            {
              label: 'Intel 64 and IA-32 Architectures Optimization Reference Manual',
              authors: 'Intel Corporation',
              year: 2024,
              note: 'Preventing false sharing by aligning independent per-thread variables to 64 B.',
            },
          ],
        },
        {
          id: 'ring-buffer-code-walkthrough',
          title: 'C11 SPSC Ring Buffer: Bitmask Wrap & alignas(64)',
          subtitle: 'Step-by-step inspection of cache-line isolation, cached_tail batching, and release publication',
          tag: 'Internals · C11 Implementation',
          fragments: 0,
          takeaway:
            'Caching tail in producer-local line 0 avoids reading consumer line 1 on the common non-full path, while memory_order_release publishes buf[h & MASK] safely.',
          visual: (
            <CodeWalkthrough
              title="Padded Power-of-Two SPSC Ring Buffer"
              filename="spsc_ring.c"
              language="c"
              code={SPSC_RING_CODE}
              steps={[
                {
                  title: 'Power-of-Two Bitmask',
                  lines: [6, 7, 23],
                  tag: '1-cycle AND',
                  explanation:
                    'RING_CAP = 1024 lets RING_MASK = 1023 (0x03FF) map monotonic uint64_t h into [0..1023] in one bitwise AND instead of 20–40 cycle integer division.',
                },
                {
                  title: 'alignas(64) Cache-Line Partitioning',
                  lines: [10, 11, 12, 13, 14],
                  tag: 'Zero False Sharing',
                  explanation:
                    'Producer fields (head, cached_tail) sit on Cache Line 0; consumer fields (tail, cached_head) sit on Cache Line 1; buf[] starts on Cache Line 2.',
                },
                {
                  title: 'Shadow Tail Fast Path',
                  lines: [18, 19, 20, 21],
                  tag: 'Avoid Cross-Core Read',
                  explanation:
                    'Producer checks its own cached_tail first. Only when the ring looks full does it issue an acquire load of consumer tail—keeping Line 1 out of Shared state on 99%+ of pushes.',
                },
                {
                  title: 'Slot Write & Release Publish',
                  lines: [23, 24],
                  tag: 'Acquire/Release',
                  explanation:
                    'Writes val to buf[h & RING_MASK], then publishes h + 1 with memory_order_release so the consumer acquire-load observes the completed slot write.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through <code>spsc_push</code> from top to bottom and watch how every single
                line protects a hardware invariant. In lines 10–14, <code>alignas(64)</code> places
                the producer’s <code>head</code> and <code>cached_tail</code> together on Cache Line
                0, isolates the consumer’s <code>tail</code> and <code>cached_head</code> on Cache
                Line 1, and starts <code>buf[]</code> cleanly on Cache Line 2.
              </p>
              <p>
                On line 18, <code>memory_order_relaxed</code> is completely safe when loading{' '}
                <code>head</code> because in an SPSC queue only the producer ever writes to{' '}
                <code>head</code>; a thread always sees its own latest write in program order. Line
                19 compares <code>h - q-&gt;cached_tail</code> against <code>RING_CAP</code> using
                the producer-local shadow copy first, so on almost every push Core 0 never even
                peeks at Core 1’s cache line.
              </p>
              <p>
                Only when the ring appears full does line 20 refresh <code>cached_tail</code> with{' '}
                <code>memory_order_acquire</code>. Finally, line 23 writes the value into{' '}
                <code>buf[h &amp; RING_MASK]</code> in one bitwise <code>AND</code>, and line 24
                publishes <code>h + 1</code> with <code>memory_order_release</code> so the consumer
                never reads a half-written slot.
              </p>
              <Callout kind="invariant" title="Power-of-Two Precondition">
                Always enforce <code>_Static_assert((RING_CAP &amp; (RING_CAP - 1)) == 0)</code>. A
                non-power-of-two capacity silently corrupts indices under{' '}
                <code>h &amp; (RING_CAP - 1)</code>!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'ISO/IEC 9899:2011 (C11 Standard) — Atomics & Alignment',
              venue: 'ISO/IEC JTC1/SC22/WG14',
              year: 2011,
              note: 'Defines _Alignas / alignas(64) and <stdatomic.h> acquire-release ordering.',
            },
          ],
        },
        {
          id: 'intrusive-container-of-vs-arenas',
          title: 'Intrusive Lists (container_of) vs. Slab & Chunked Arenas',
          subtitle:
            'Linux struct list_head pointer recovery versus contiguous block slabs for cache-friendly scanning',
          tag: 'Internals · Embedded Links & Arenas',
          fragments: 2,
          takeaway:
            'Intrusive links eliminate wrapper allocations and enable O(1) unlink, while chunked arenas replace scattered per-node mallocs with contiguous slab iteration.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', background: 'var(--bg-subtle)', borderColor: 'var(--accent-border)' }}
              >
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>Intrusive link vs. arena:</strong> Instead of wrapping your struct inside a
                  separate heap node, an <strong>intrusive list</strong> embeds the{' '}
                  <code>prev/next</code> pointers (<code>list_head</code>) directly inside your
                  struct. Given a pointer <code>p</code> to that embedded link, Linux’s{' '}
                  <code>container_of(p, type, member)</code> macro computes{' '}
                  <code>(type *)((char *)p - offsetof(type, member))</code> to recover the enclosing
                  struct in 1 subtract instruction. A <strong>chunked arena (slab)</strong> instead
                  packs objects into contiguous 4 KiB arrays for fast sequential scans.
                </p>
              </div>
              <StateTrace
                title="Tracing Linux container_of(ptr, struct Task, link) Pointer Recovery"
                columns={['Pointer / Field', 'Address / Value', 'Effect']}
                steps={[
                  {
                    label: 'Wrapper-Node Anti-Pattern',
                    summary:
                      'A standard std::list<Task*> allocates a separate 24 B heap node pointing to Task—2 mallocs and 2 cache-line hops to read Task.id.',
                    status: 'fault',
                    state: {
                      'Node wrapper alloc': '0x2400 (24 B + 16 B malloc hdr)',
                      'node->data ptr': '0x1000 (extra hop to Task)',
                      'Task struct': '0x1000 (separate 64 B line)',
                    },
                  },
                  {
                    label: 'Embed list_head Inside Task',
                    summary:
                      'Linux embeds struct list_head link at byte offset +0x28 inside struct Task (base 0x1000), cutting allocations from 2 to 1.',
                    status: 'normal',
                    state: {
                      'Task base addr': '0x1000 (single allocation)',
                      'offsetof(Task, link)': '0x28 (40 bytes compile-time)',
                      'link ptr (p)': '0x1028 (shared cache line!)',
                    },
                  },
                  {
                    label: 'container_of Recovery',
                    summary:
                      'Subtracting compile-time offsetof(Task, link) from link ptr recovers Task* in 1 SUB instruction with zero memory reads.',
                    status: 'ok',
                    state: {
                      'Task base addr': '0x1000 (recovered: 0x1028 - 0x28)',
                      'offsetof(Task, link)': '0x28',
                      'Extra dereference': '0 hops (same 64 B line!)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">When Intrusive Links Win</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Operating System (<strong>OS</strong>) kernels and async runtimes embed{' '}
                      <code>list_head</code> directly inside structs so an object can join
                      multiple queues simultaneously, unlink in <code>O(1)</code> given only its own
                      pointer, and never fail <code>malloc</code> on enqueue.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Chunked Arenas Beat Per-Node Heap Lists
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If you iterate or filter thousands of items, even intrusive lists chase
                      pointers across pages. A <strong>chunked arena / slab</strong> (fixed 4 KiB
                      arrays of items) restores sequential Central Processing Unit (<strong>CPU</strong>)
                      prefetching and frees an entire phase in one <code>O(1)</code> bulk reset.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A textbook <code>std::list&lt;Task*&gt;</code> pays twice for every element: once to
                allocate the <code>Task</code> struct itself, and a second time to allocate a tiny
                wrapper node holding <code>prev</code>, <code>next</code>, and a pointer to the{' '}
                <code>Task</code>. Reading one field forces two separate cache-line hops across the
                heap.
              </p>
              <p>
                Follow the three steps in the trace above to see how the Linux kernel removes that
                wrapper completely. By placing <code>struct list_head link</code> right inside{' '}
                <code>struct Task</code> at byte offset <code>+0x28</code> (40 bytes), one{' '}
                <code>malloc</code> holds both the task data and its list pointers. The{' '}
                <code>container_of</code> macro simply casts the link pointer to{' '}
                <code>char *</code> and subtracts the compile-time constant{' '}
                <code>offsetof(struct Task, link)</code>—one CPU <code>SUB</code> instruction and
                zero extra memory reads.
              </p>
              <p>
                Just remember the boundary: intrusive lists shine when objects jump between queues
                in <code>O(1)</code> (like OS scheduler run queues). When your primary workload is
                scanning thousands of items in order, reach for a <strong>chunked arena</strong> or
                slab so neighbors share contiguous 64-byte cache lines again.
              </p>
              <Callout kind="invariant" title="Arena Bulk Lifetime vs. Per-Object Free">
                Region/arena allocators trade individual <code>free(obj)</code> calls for bump-pointer
                allocation and bulk reclamation—ideal for compilers, query-execution batches, and
                per-request state.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Development (3rd ed.) — Ch. 6: Kernel Data Structures',
              authors: 'Robert Love',
              venue: 'Addison-Wesley',
              year: 2010,
              note: 'Explains struct list_head intrusive doubly linked lists and container_of.',
            },
            {
              label: 'Reconsidering Custom Memory Allocation',
              authors: 'Emery D. Berger, Benjamin G. Zorn, Kathryn S. McKinley',
              venue: 'OOPSLA 2002',
              year: 2002,
              note: 'Empirical analysis of region/arena vs. general-purpose heap allocation.',
            },
          ],
        },
        {
          id: 'check-ring-false-sharing-intrusive',
          title: 'Diagnostic Check: SPSC False Sharing & Cache-Line Padding',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          fragments: 0,
          takeaway:
            'Consecutive head and tail fields share one 64-byte cache line, triggering MESI invalidation ping-pong; alignas(64) isolates producer and consumer lines cleanly.',
          visual: (
            <CheckQuestion
              scenario="A 2-core Single-Producer Single-Consumer (SPSC) queue uses a power-of-two array of 4,096 8-byte pointers. Struct fields head (8 B) and tail (8 B) sit consecutively at offset 0 and offset 8. Throughput collapses under load."
              prompt="What causes the throughput collapse, and which structural change eliminates it without changing queue capacity?"
              options={[
                {
                  id: 'a',
                  label: 'Bitmask wrap idx & 4095 overflows; replacing it with modulo % 4096 fixes alignment',
                  detail: 'Power-of-two masking wraps incorrectly once 64-bit indices pass 4,096.',
                },
                {
                  id: 'b',
                  label: 'The 8-byte elements exceed 64 bytes; padding each slot to 64 bytes eliminates stalls',
                  detail: 'Each pointer entry must occupy an entire cache line for atomic stores.',
                },
                {
                  id: 'c',
                  label: 'Wrapping at 4,096 triggers page faults; doubling capacity to 8,192 pins the TLB',
                  detail: 'Ring buffers smaller than two 4 KiB OS pages force constant kernel traps.',
                },
                {
                  id: 'd',
                  label: 'head and tail share one 64-byte line; alignas(64) stops MESI invalidation ping-pong',
                  detail: 'Separating head and tail onto distinct 64 B lines removes false sharing.',
                },
              ]}
              correctId="d"
              explanation="At offsets +0 and +8, head and tail occupy the exact same 64-byte cache line. Every producer write to head invalidates the consumer core's cached copy of tail (and vice versa) under MESI coherence. Adding alignas(64) places head and tail on independent cache lines, eliminating false sharing without changing the 4,096-slot capacity."
            />
          ),
          notes: (
            <>
              <p>
                Each distractor fails quickly: <code>idx &amp; 4095</code> is exact for unsigned
                64-bit counters (ruling out a), 8-byte pointers fit easily in a 64-byte line (b),
                and index wrapping never triggers page faults (c).
              </p>
              <p>
                Offsets <code>+0</code> and <code>+8</code> share one 64-byte line. Adding{' '}
                <code>alignas(64)</code> separates <code>head</code> and <code>tail</code> onto
                private cache lines and stops MESI ping-pong.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'roaring-bitmaps-and-perf-diagnostics',
      number: '2.2.2',
      title: 'Roaring Bitmaps, POPCNT / TZCNT & perf stat Diagnostics',
      depth: 'sota',
      summary:
        'Compress sparse, dense, and contiguous 32-bit integer sets with Roaring Bitmaps (Array / 65,536-bit Bitmap / Run RLE containers), execute branchless bit-parallel scans via POPCNT and TZCNT, and diagnose L1D/LLC misses with perf stat.',
      prerequisites: ['Section 2.2.1 (Power-of-Two Rings, Cache-Line Alignment & Chunked Layouts)'],
      terms: [
        'Roaring Bitmap',
        'Array / Bitmap / Run Container',
        'POPCNT / TZCNT',
        'perf stat L1D / LLC',
      ],
      slides: [
        {
          id: 'roaring-bitmaps-three-containers',
          title: 'Roaring Bitmaps: Hybrid 16-Bit Containers (Array / Bitmap / Run)',
          subtitle:
            'Splitting 32-bit keys into high 16 and low 16 bits, and picking Array, 65,536-bit Bitmap, or Run-Length Encoding (RLE)',
          tag: 'SOTA · Compressed Bitsets',
          fragments: 2,
          takeaway:
            'Roaring partitions 32-bit sets into 65,536-value chunks and dynamically switches at 4,096 elements (8 KiB crossover) or RLE runs—delivering SIMD speed without dense memory waste.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.45rem 0.7rem', background: 'var(--bg-subtle)', borderColor: 'var(--border-strong)' }}
              >
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>What is a Roaring Bitmap?</strong> A hybrid compressed set for 32-bit
                  unsigned integers (such as user IDs or matching document IDs). A flat bitset
                  wastes megabytes when data is sparse, while older compressed bitsets decode slowly.
                  Roaring splits each 32-bit ID into a <strong>high 16-bit chunk key</strong>{' '}
                  (choosing one 65,536-ID bucket) and a <strong>low 16-bit offset</strong>, storing
                  each bucket as an <em>Array</em>, <em>Bitmap</em>, or <em>Run</em>—whichever is smallest.
                </p>
              </div>
              <RoaringContainerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why 4,096 Elements &amp; 8 KiB Is the Magic Crossover
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Each low-16 offset fits in <code>2 B</code> (<code>uint16_t</code>). A full{' '}
                      <code>65,536</code>-bit bitmap costs <code>65,536 / 8 = 8,192 B</code> (8 KiB,
                      one quarter of a 32 KiB L1D cache). At <code>k = 4,096</code>,{' '}
                      <code>4,096 × 2 B = 8,192 B</code>—the exact break-even point!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Run-Length Encoding (RLE) &amp; Hybrid Intersections
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Contiguous spans become <code>(start, len − 1)</code> pairs (<code>2 + 4r B</code>).
                      Querying <code>A ∩ B</code> matches high-16 chunks and dispatches specialized{' '}
                      <strong>SIMD</strong> kernels: Bitmap∩Bitmap bitwise <code>AND</code>,
                      Array∩Bitmap bit-test, or Array∩Array galloping merge.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose you want to track which documents out of 100 million match a search filter.
                A flat uncompressed bitset allocates 12.5 MB even if only ten documents match. Older
                compressed bitsets (like WAH and Concise) saved space, but forced the CPU to decode
                variable-length bit runs serially before it could even answer a simple membership
                check.
              </p>
              <p>
                Roaring Bitmaps solve both problems with one elegant 16-bit split. Look at the
                three container boxes in the diagram: every chunk covers 65,536 consecutive
                integers. When a chunk has fewer than 4,096 elements, storing sorted{' '}
                <code>uint16_t</code> offsets takes less than 8 KiB. Once a chunk reaches 4,096
                elements, it flips to a fixed 8 KiB <strong>Bitmap Container</strong>—small enough
                to fit comfortably inside a typical 32 KiB L1D cache.
              </p>
              <p>
                When IDs arrive in long contiguous ranges (like sequential timestamps or auto-increment
                keys), a <strong>Run Container</strong> collapses an entire interval into one
                4-byte <code>(start, len - 1)</code> pair plus a 2-byte count header. Best of all,
                there is zero decompression step during reads or intersections.
              </p>
              <Callout kind="production" title="Where Roaring Runs in Production">
                Apache Lucene, Elasticsearch, ClickHouse, Apache Pinot, Druid, DuckDB, Spark, and
                Redis Bitmaps use Roaring Bitmaps for inverted-index posting lists and fast{' '}
                <code>AND</code>/<code>OR</code>/<code>COUNT</code> query filtering.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Better bitmap performance with Roaring bitmaps',
              authors: 'Samy Chambi, Daniel Lemire, Owen Kaser, Robert Godin',
              venue: 'Software: Practice and Experience, 46(5):709–719',
              year: 2016,
              note: 'Introduces hybrid Array + 65,536-bit Bitmap containers and 4,096 crossover.',
            },
            {
              label: 'Roaring bitmaps: Implementation of an optimized software library',
              authors: 'Daniel Lemire, Owen Kaser, Nathan Kurz, Luca Deri, Chris O’Hara, François Saint-Jacques, Gregory Ssi-Yan-Kai',
              venue: 'Software: Practice and Experience, 48(4):867–895',
              year: 2018,
              note: 'Adds Run (RLE) containers, SIMD array intersections, and AVX2 POPCNT loops.',
            },
          ],
        },
        {
          id: 'hardware-popcnt-tzcnt-perf-stat',
          title: 'Hardware POPCNT / TZCNT Bit-Parallelism & perf stat Diagnostics',
          subtitle:
            'Counting 64 bits per cycle with POPCNT, extracting set bits via TZCNT, and profiling L1D / LLC misses',
          tag: 'SOTA · Silicon & Profiling',
          fragments: 2,
          takeaway:
            'POPCNT + TZCNT extract and count bitsets branch-free at hardware speed, while perf stat L1D and LLC miss counters expose pointer-chasing and AoS cache-line waste.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Footprint for 10,000 Sorted 32-Bit IDs in [0, 10^8) (Clustered in 100 × 65k Chunks)"
                defaultScale="log"
                items={[
                  {
                    label: 'Flat Uncompressed Bitset',
                    sublabel: '10^8 bits / 8 = 12.5 MB regardless of density',
                    value: 12207,
                    displayValue: '12,207 KiB',
                    tone: 'danger',
                  },
                  {
                    label: 'Heap Linked List (malloc)',
                    sublabel: '24 B node + 8 B allocator header = 32 B/ID + pointer misses',
                    value: 313,
                    displayValue: '313 KiB',
                    tone: 'warn',
                  },
                  {
                    label: 'Flat uint32_t[] Array',
                    sublabel: '10,000 × 4 B contiguous sorted ints',
                    value: 39.1,
                    displayValue: '39.1 KiB',
                    tone: 'accent',
                  },
                  {
                    label: 'Roaring Bitmap (Array chunks)',
                    sublabel: '100 chunk headers (~1.2 KiB) + 10,000 × 2 B uint16_t',
                    value: 21.2,
                    displayValue: '21.2 KiB',
                    tone: 'ok',
                  },
                ]}
                footnote="Roaring stores 16-bit low keys (2 B/ID) inside clustered chunks—beating even raw uint32_t[] by 1.84× and flat bitsets by 575×."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      POPCNT, TZCNT &amp; BLSR Hardware Instructions
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <strong>POPCNT</strong> (Population Count) counts how many <code>1</code>-bits
                      sit inside a 64-bit word in 1 instruction (e.g., <code>0b10110 → 3</code>; up
                      to 512 bits/cycle with AVX-512 <code>VPOPCNTDQ</code>).{' '}
                      <strong>TZCNT</strong> (Trailing Zero Count) finds the lowest set bit’s index
                      (<code>0b10100 → 2</code>), and <code>w &amp;= w - 1</code> (x86{' '}
                      <strong>BLSR</strong>) clears that exact bit with zero branches on zeros.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Linux perf stat &amp; perf c2c Cache Diagnostics
                    </div>
                    <pre
                      style={{
                        margin: '0 0 0.35rem',
                        padding: '0.45rem',
                        background: 'var(--bg-code)',
                        borderRadius: 6,
                        fontSize: '0.72rem',
                        overflowX: 'auto',
                        maxWidth: '100%',
                      }}
                    >
                      <code>{`perf stat -e cycles,instructions,L1-dcache-loads,\\
  L1-dcache-load-misses,LLC-loads,LLC-load-misses ./bench
perf c2c record -F 60000 --all-user ./bench && perf c2c report --stdio`}</code>
                    </pre>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      <code>perf stat</code> reads hardware performance counters: high{' '}
                      <strong>L1D</strong> or <strong>LLC</strong> (Last-Level Cache) misses per
                      1,000 instructions (<strong>MPKI</strong>) flag pointer chasing or AoS waste.{' '}
                      <code>perf c2c</code> finds false-sharing <strong>HITM</strong> (Hit-Modified)
                      lines bounced between cores.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the log-scale footprint chart above first. For 10,000 sorted 32-bit IDs
                clustered across 100 chunks, Roaring takes just 21.2 KiB—nearly half the size of a
                raw <code>uint32_t[]</code> array because each chunk shares its high 16 bits once
                and stores only 2-byte low offsets!
              </p>
              <p>
                On the CPU side, two tiny hardware instructions turn bitmaps into speed demons.{' '}
                <strong>POPCNT</strong> lets you count matching elements across two 8 KiB Bitmap
                containers with 1,024 iterations of{' '}
                <code>total += __builtin_popcountll(a[i] &amp; b[i])</code>—scanning 65,536
                candidates in a few hundred nanoseconds inside L1D. To emit the actual matching
                IDs, the loop{' '}
                <code>while (w != 0) &#123; emit(base + __builtin_ctzll(w)); w &amp;= w - 1; &#125;</code>{' '}
                uses <strong>TZCNT</strong> and <strong>BLSR</strong> to jump straight from one set{' '}
                <code>1</code>-bit to the next without wasting a branch on any zero bit.
              </p>
              <p>
                Finally, never guess whether a change improved cache locality—measure it with{' '}
                <code>perf stat</code>. Normalize <code>L1-dcache-load-misses</code> and{' '}
                <code>LLC-load-misses</code> per 1,000 instructions (<strong>MPKI</strong>) so you
                can compare AoS versus SoA, or linked lists versus arenas, on a fair scale.
              </p>
              <Callout kind="production" title="Don’t Misread Hardware Prefetcher Effects in perf stat">
                In sequential SoA scans, the hardware L1/L2 stride prefetcher pulls lines ahead of
                demand loads—keeping <code>LLC-load-misses</code> near zero even while streaming
                gigabytes per second. Measure memory bandwidth alongside MPKI!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Roaring bitmaps: Implementation of an optimized software library',
              authors: 'Daniel Lemire et al.',
              venue: 'Software: Practice and Experience, 48(4):867–895',
              year: 2018,
              note: 'Benchmarks TZCNT/BLSR bit-extraction and vectorized POPCNT intersections.',
            },
            {
              label: 'Systems Performance: Enterprise and the Cloud (2nd ed.)',
              authors: 'Brendan Gregg',
              venue: 'Addison-Wesley',
              year: 2020,
              note: 'Ch. 6: Hardware PMU cache profiling with perf stat (L1-dcache-load-misses, LLC-load-misses).',
            },
          ],
        },
        {
          id: 'cache-line-and-bitset-lab',
          title: 'Interactive Lab: 64-Byte Cache Lines & Roaring Containers',
          subtitle:
            'Predict → Observe → Explain (POE) across AoS / SoA / AoSoA cache fills and Roaring Array / Bitmap / Run containers',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Inspecting byte-level 64 B line fills and 65,536-value chunk budgets turns abstract locality and bitmap compression rules into concrete hardware predictions.',
          visual: <CacheLineAndBitsetLab />,
          notes: (
            <>
              <p>
                Use this simulator to lock in both mental models from Chapter 2. Start in{' '}
                <strong>Mode A</strong> at Step 0, pick a prediction button before hitting Next,
                and watch which 64-byte cache lines actually light up across{' '}
                <code>AoS</code> (8 lines at 12.5%), <code>SoA</code> (1 line at 100%), and{' '}
                <code>AoSoA-8</code> (2 lines at 100% for both <code>x</code> and <code>y</code>).
              </p>
              <p>
                Then switch to <strong>Mode B</strong> and test all three Roaring presets:{' '}
                <em>Sparse</em> (Array wins at 256 B), <em>Dense Random</em> (Bitmap wins at
                8,192 B), and <em>Contiguous Runs</em> (Run collapses 20,000 IDs into just 18 bytes—a
                455× win over Bitmap).
              </p>
            </>
          ),
        },
        {
          id: 'check-roaring-popcnt-perf',
          title: 'Diagnostic Check: Roaring Containers & Hardware Bit-Parallelism',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.2',
          fragments: 0,
          takeaway:
            'Run containers encode contiguous spans in 2 + 4r bytes, while Bitmap containers leverage word-wide AND + POPCNT and branchless TZCNT + BLSR iteration inside L1D.',
          visual: (
            <CheckQuestion
              scenario="A 65,536-integer Roaring chunk holds 5,000 IDs grouped into 5 contiguous runs (each length 1,000). A query intersects two such dense chunks and counts matching elements."
              prompt="Which container uses the least memory for 5,000 IDs in 5 runs, and why do Bitmap containers rely on POPCNT and TZCNT during queries?"
              options={[
                {
                  id: 'a',
                  label: 'Array container (10,000 B); POPCNT and TZCNT decompress sorted arrays into bitsets',
                  detail: '5,000 uint16_t keys beat a Bitmap; hardware bit ops materialize bitmasks.',
                },
                {
                  id: 'b',
                  label: 'Bitmap container (8,192 B); POPCNT and TZCNT bypass L1D cache-line fetch limits',
                  detail: 'Fixed 8 KiB bitmaps always minimize memory once cardinality passes 4,096.',
                },
                {
                  id: 'c',
                  label: 'Run container (22 B); POPCNT counts 64 set bits/op and TZCNT extracts bits branchless',
                  detail: '5 RLE pairs take 2 + 4×5 = 22 B; POPCNT/TZCNT scan 64-bit words at HW speed.',
                },
                {
                  id: 'd',
                  label: 'Array container (5,000 B); POPCNT and TZCNT sort runs in O(1) hardware clock cycles',
                  detail: '1-byte delta-encoded arrays pair with POPCNT for branchless run merging.',
                },
              ]}
              correctId="c"
              explanation="For 5 contiguous runs of 1,000 IDs each (k = 5,000, r = 5), an Array container needs 10,000 B and a Bitmap container needs 8,192 B, whereas a Run container encodes (start, len−1) in just 2 + 4 × 5 = 22 bytes! On random dense Bitmap chunks (k ≥ 4,096 without runs), POPCNT counts 64 intersected bits per instruction and TZCNT + (w &= w − 1) extracts set IDs without branching on zero bits."
            />
          ),
          notes: (
            <>
              <p>
                Compare the three sizes: Array uses <code>2 × 5,000 = 10,000 B</code>, Bitmap uses{' '}
                <code>8,192 B</code>, and Run uses just <code>2 + 4 × 5 = 22 B</code>. The
                4,096-item rule separates Array from Bitmap—runs beat both!
              </p>
              <p>
                Every Roaring container stays at or below 8 KiB (one fourth of a 32 KiB L1D cache),
                keeping <code>POPCNT</code> and <code>TZCNT</code> scans hot inside L1D.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
