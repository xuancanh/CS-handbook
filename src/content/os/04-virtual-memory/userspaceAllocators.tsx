import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MetricChart,
} from '@/primitives';

function MallocChunkAndFreeListSvg() {
  return (
    <svg
      viewBox="0 0 820 278"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Classical malloc chunk layout with header, user payload pointer, and boundary-tag footer enabling O(1) free(ptr) size lookup and bidirectional coalescing, plus First-Fit vs Best-Fit and heap Arenas"
    >
      <defs>
        <marker id="mcArrAcc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="mcArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Panel: Heap Chunk Anatomy & Why free(ptr) Needs No Size */}
      <rect x="12" y="10" width="796" height="106" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="29" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        1. How free(ptr) Knows Object Size Without a Size Argument: Chunk Headers &amp; Boundary Tags
      </text>

      {/* Previous Chunk Footer */}
      <rect x="26" y="48" width="112" height="44" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeDasharray="3 2" />
      <text x="82" y="66" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">Prev Chunk (FREE)</text>
      <text x="82" y="81" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Footer: 64 | F</text>

      {/* Current Chunk Header */}
      <rect x="142" y="48" width="110" height="44" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="197" y="66" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">Header (8 B)</text>
      <text x="197" y="81" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">size=48 | A=1</text>

      {/* Current Chunk Payload */}
      <rect x="254" y="48" width="234" height="44" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="371" y="66" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        User Payload Returned by malloc(32)
      </text>
      <text x="371" y="82" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ptr → here; free(ptr) reads *(ptr - 8)
      </text>

      {/* Pointer arrow down to ptr */}
      <path d="M 254 34 L 254 46" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#mcArrAcc)" />
      <text x="276" y="42" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">ptr</text>

      {/* Current Chunk Footer (Boundary Tag) */}
      <rect x="490" y="48" width="114" height="44" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="547" y="66" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">Boundary Footer</text>
      <text x="547" y="81" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">size=48 | A=1</text>

      {/* Next Chunk */}
      <rect x="608" y="48" width="184" height="44" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeDasharray="3 2" />
      <text x="700" y="66" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">Next Chunk (FREE)</text>
      <text x="700" y="81" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Header: 128 | F → O(1) merge!</text>

      <text x="410" y="108" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        free(ptr): size = *(ptr-8)&amp;~7 · prev = *(ptr-16) · next = *(ptr-8+size) → O(1) coalesce (64+48+128 → 240 B)
      </text>

      {/* Bottom Left: Splitting & Coalescing + Fit Policies */}
      <rect x="12" y="128" width="414" height="140" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="219" y="148" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--text)">
        2. Classical Free-List Operations &amp; Fit Policies
      </text>
      <text x="26" y="169" fontSize="9" fill="var(--text-secondary)">
        • <tspan fontWeight="700" fill="var(--accent)">Splitting:</tspan> Carve a 240 B free block into 48 B allocated + 192 B remainder.
      </text>
      <text x="26" y="187" fontSize="9" fill="var(--text-secondary)">
        • <tspan fontWeight="700" fill="var(--ok)">Coalescing:</tspan> On free(), merge adjacent free neighbors to prevent small holes.
      </text>
      <text x="26" y="207" fontSize="9" fill="var(--text-secondary)">
        • <tspan fontWeight="700" fill="var(--text)">First-Fit:</tspan> Pick first free chunk ≥ size (fast, leaves splinters at head).
      </text>
      <text x="26" y="225" fontSize="9" fill="var(--text-secondary)">
        • <tspan fontWeight="700" fill="var(--text)">Best-Fit:</tspan> Pick tightest chunk ≥ size (less waste, slow O(N) list scan!).
      </text>
      <text x="26" y="251" fontSize="8.7" fontWeight="700" fill="var(--purple)">
        → Modern allocators avoid O(N) scans via O(1) segregated size-class bins!
      </text>

      {/* Bottom Right: What Is an Arena? */}
      <rect x="438" y="128" width="370" height="140" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="623" y="148" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        3. What Is a Heap Arena? (Multi-Core Sharding)
      </text>
      <rect x="452" y="158" width="164" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="534" y="175" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">Arena 0 (Main brk)</text>
      <text x="534" y="191" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">mutex₀ + free lists</text>
      <text x="534" y="206" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Threads 0, 2, 4...</text>

      <rect x="630" y="158" width="164" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="712" y="175" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--purple)">Arena 1 (mmap)</text>
      <text x="712" y="191" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">mutex₁ + free lists</text>
      <text x="712" y="206" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Threads 1, 3, 5...</text>

      <text x="623" y="236" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        An <tspan fontWeight="700" fill="var(--text)">Arena</tspan> is an independent heap shard with its own lock &amp; OS spans.
      </text>
      <text x="623" y="253" textAnchor="middle" fontSize="8.6" fill="var(--warn)" fontWeight="600">
        Trade-off: More arenas cut lock contention — but multiply fragmented RAM!
      </text>
    </svg>
  );
}

function AllocatorCacheTiersSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Three-tier user-space allocator hierarchy comparing per-thread tcache and per-CPU rseq front-ends, central segregated size-class spans, and OS brk/mmap page heap"
    >
      <defs>
        <marker
          id="allocArr"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Tier 1: Front-End Cache */}
      <rect
        x="12"
        y="12"
        width="276"
        height="208"
        rx="8"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="1.5"
      />
      <text x="150" y="33" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Tier 1: Lock-Free Front-End (~12 ns)
      </text>
      <text x="150" y="48" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Zero global mutexes on the hot path
      </text>

      {/* Per-Thread tcache box */}
      <rect x="24" y="58" width="252" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="150" y="75" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Per-Thread Cache (glibc / jemalloc tcache)
      </text>
      <text x="150" y="91" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        TLS (Thread-Local %fs/%gs) → bins[cls]
      </text>
      <text x="150" y="108" textAnchor="middle" fontSize="8.6" fill="var(--warn)">
        Memory scales O(Threads): idle threads hoard RAM
      </text>

      {/* Per-CPU rseq box */}
      <rect x="24" y="136" width="252" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="150" y="153" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Per-CPU Cache (Google tcmalloc + rseq)
      </text>
      <text x="150" y="169" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        slabs[__rseq_abi.cpu_id][cls] → pop()
      </text>
      <text x="150" y="185" textAnchor="middle" fontSize="8.6" fill="var(--ok)">
        0 atomics, 0 locks! RAM scales O(Cores) not threads
      </text>
      <text x="150" y="199" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Kernel restarts RIP on preemption/migration
      </text>

      <path d="M 289 116 L 315 116" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#allocArr)" />

      {/* Tier 2: Mid-Tier Central / Arena */}
      <rect x="319" y="12" width="232" height="208" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="435" y="33" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Tier 2: Central / Arena (~90 ns)
      </text>
      <text x="435" y="48" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Per-size-class locks &amp; batching
      </text>

      <rect x="333" y="58" width="204" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="435" y="75" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Segregated Size-Class Spans
      </text>
      <text x="435" y="92" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        8B | 16B | 24B | 32B | 48B | 64B…
      </text>
      <text x="435" y="109" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        1 span = 1 size class (O(1) lookup, no scan)
      </text>

      <rect x="333" y="136" width="204" height="72" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="435" y="154" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Amortized Batch Refill / Drain
      </text>
      <text x="435" y="170" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Transfers 32–64 objects per lock acquire
      </text>
      <text x="435" y="185" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Handles cross-thread producer→consumer frees
      </text>
      <text x="435" y="200" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Amortizes lock cost to ~2 ns / object
      </text>

      <path d="M 552 116 L 578 116" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#allocArr)" />

      {/* Tier 3: OS Back-End */}
      <rect x="582" y="12" width="226" height="208" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="695" y="33" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        Tier 3: Page Heap / OS (~2 µs+)
      </text>
      <text x="695" y="48" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Syscall &amp; page-granularity boundary
      </text>

      <rect x="596" y="58" width="198" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="695" y="75" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Bulk OS Acquisition
      </text>
      <text x="695" y="92" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        mmap() / brk() (64 KiB – 2 MiB)
      </text>
      <text x="695" y="109" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Large objs (≥128–256 KiB) go straight here
      </text>

      <rect x="596" y="136" width="198" height="72" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="695" y="154" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Empty Span Release to Kernel
      </text>
      <text x="695" y="170" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        madvise(MADV_DONTNEED / FREE)
      </text>
      <text x="695" y="186" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Only possible once span hits 0 live objs!
      </text>
      <text x="695" y="200" textAnchor="middle" fontSize="8.4" fill="var(--danger)">
        Beware 64-core TLB shootdown storms
      </text>
    </svg>
  );
}

function HeapFragmentationSvg() {
  return (
    <svg
      viewBox="0 0 820 248"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Internal heap fragmentation from size-class rounding compared against external heap fragmentation and page pinning where one live 32-byte object per 4 KiB page pins 100% of RSS"
    >
      {/* Left Panel: Internal Fragmentation */}
      <rect x="12" y="12" width="388" height="224" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="206" y="33" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--text)">
        Internal Fragmentation (Inside Allocated Slots)
      </text>
      <text x="206" y="49" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Power-of-2 64 B class serving 36 B requests (28 B slack per slot)
      </text>

      {/* Slab container */}
      <rect x="26" y="60" width="360" height="106" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="36" y="75" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        64 B Size-Class Slab (contiguous 4 KiB page)
      </text>

      {/* Slot 0 */}
      <rect x="36" y="84" width="94" height="32" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="83" y="104" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Live 36 B
      </text>
      <rect
        x="130"
        y="84"
        width="70"
        height="32"
        rx="3"
        fill="var(--warn-soft)"
        stroke="var(--warn)"
        strokeDasharray="3 2"
      />
      <text x="165" y="104" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--warn)">
        28 B slack
      </text>

      {/* Slot 1 */}
      <rect x="208" y="84" width="94" height="32" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="255" y="104" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Live 36 B
      </text>
      <rect
        x="302"
        y="84"
        width="74"
        height="32"
        rx="3"
        fill="var(--warn-soft)"
        stroke="var(--warn)"
        strokeDasharray="3 2"
      />
      <text x="339" y="104" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--warn)">
        28 B slack
      </text>

      {/* Slot 2 */}
      <rect x="36" y="124" width="94" height="32" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="83" y="144" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Live 36 B
      </text>
      <rect
        x="130"
        y="124"
        width="70"
        height="32"
        rx="3"
        fill="var(--warn-soft)"
        stroke="var(--warn)"
        strokeDasharray="3 2"
      />
      <text x="165" y="144" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--warn)">
        28 B slack
      </text>

      {/* Slot 3 */}
      <rect x="208" y="124" width="94" height="32" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="255" y="144" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Live 36 B
      </text>
      <rect
        x="302"
        y="124"
        width="74"
        height="32"
        rx="3"
        fill="var(--warn-soft)"
        stroke="var(--warn)"
        strokeDasharray="3 2"
      />
      <text x="339" y="144" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--warn)">
        28 B slack
      </text>

      {/* Internal summary */}
      <rect x="26" y="176" width="360" height="48" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="206" y="195" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        Power-of-2 classes waste up to ~50% inside live slots
      </text>
      <text x="206" y="212" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Fix: Fine-grained classes (32, 40, 48, 56, 64 B) cap waste ≤ 12.5%
      </text>

      {/* Right Panel: External Fragmentation & Page Pinning */}
      <rect x="414" y="12" width="394" height="224" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="611" y="33" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--text)">
        External Fragmentation (Page Pinning &amp; RSS Blowup)
      </text>
      <text x="611" y="49" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        4 × 4 KiB OS pages: 99% free()’d, but 1 live 32 B object pins each page
      </text>

      {/* Page 0 */}
      <text x="428" y="75" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Page 0 (4 KiB)
      </text>
      <rect
        x="512"
        y="61"
        width="282"
        height="21"
        rx="4"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeDasharray="4 2"
      />
      <rect x="540" y="63" width="28" height="17" rx="2" fill="var(--danger)" />
      <text x="554" y="75" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#ffffff">
        32B
      </text>
      <text x="680" y="75" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        4,064 B freed (cannot unmap!)
      </text>

      {/* Page 1 */}
      <text x="428" y="102" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Page 1 (4 KiB)
      </text>
      <rect
        x="512"
        y="88"
        width="282"
        height="21"
        rx="4"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeDasharray="4 2"
      />
      <rect x="720" y="90" width="28" height="17" rx="2" fill="var(--danger)" />
      <text x="734" y="102" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#ffffff">
        32B
      </text>
      <text x="616" y="102" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        4,064 B freed (pinned)
      </text>

      {/* Page 2 */}
      <text x="428" y="129" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Page 2 (4 KiB)
      </text>
      <rect
        x="512"
        y="115"
        width="282"
        height="21"
        rx="4"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeDasharray="4 2"
      />
      <rect x="612" y="117" width="28" height="17" rx="2" fill="var(--danger)" />
      <text x="626" y="129" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#ffffff">
        32B
      </text>
      <text x="716" y="129" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        4,064 B freed (pinned)
      </text>

      {/* Page 3 */}
      <text x="428" y="156" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Page 3 (4 KiB)
      </text>
      <rect
        x="512"
        y="142"
        width="282"
        height="21"
        rx="4"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeDasharray="4 2"
      />
      <rect x="518" y="144" width="28" height="17" rx="2" fill="var(--danger)" />
      <text x="532" y="156" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#ffffff">
        32B
      </text>
      <text x="670" y="156" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        4,064 B freed (pinned)
      </text>

      {/* External summary */}
      <rect x="428" y="176" width="366" height="48" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="611" y="195" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        Live App Data = 128 B  |  Pinned OS RSS = 16,384 B (128×!)
      </text>
      <text x="611" y="212" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Non-moving C/C++/Rust heaps cannot relocate live pointers → 0 pages freed
      </text>
    </svg>
  );
}

function MadvisePurgeTimelineSvg() {
  return (
    <svg
      viewBox="0 0 820 262"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Timeline comparison of MADV_DONTNEED eager purging with 64-core TLB shootdowns and refaults, versus MADV_FREE lazy purging with zero immediate shootdowns, versus jemalloc time-decayed batched purging"
    >
      {/* Header Row */}
      <text x="112" y="22" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">Strategy</text>
      <text x="292" y="22" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">t₀: Span Empties</text>
      <text x="488" y="22" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">64-Core TLB Impact</text>
      <text x="700" y="22" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">t₁: Reuse Soon vs. RSS</text>
      <line x1="14" y1="30" x2="806" y2="30" stroke="var(--border-strong)" />

      {/* Row 1: MADV_DONTNEED */}
      <rect x="14" y="40" width="792" height="66" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="26" y="64" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">MADV_DONTNEED</text>
      <text x="26" y="81" fontSize="8.6" fill="var(--text-secondary)">Eager synchronous unmap</text>
      <text x="26" y="96" fontSize="8.2" fill="var(--text-muted)">(Default in Go 1.16+)</text>

      <rect x="206" y="49" width="170" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="291" y="69" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">Clears PTEs (P=0)</text>
      <text x="291" y="85" textAnchor="middle" fontSize="8.4" fill="var(--ok)">Frees RAM immediately!</text>

      <rect x="388" y="49" width="198" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="487" y="68" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--danger)">64-Core TLB Shootdown!</text>
      <text x="487" y="84" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">Sync IPIs to all cores (~5–20 µs)</text>

      <rect x="598" y="49" width="196" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="696" y="68" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">Minor #PF + 4K Zero-Fill</text>
      <text x="696" y="84" textAnchor="middle" fontSize="8.3" fill="var(--ok)">VmRSS drops instantly ✓</text>

      {/* Row 2: MADV_FREE */}
      <rect x="14" y="116" width="792" height="66" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="26" y="140" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">MADV_FREE</text>
      <text x="26" y="157" fontSize="8.6" fill="var(--text-secondary)">LazyFree (Linux 4.5+)</text>
      <text x="26" y="172" fontSize="8.2" fill="var(--text-muted)">(Opt-in MADV_FREE)</text>

      <rect x="206" y="125" width="170" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="291" y="145" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">Clears PTE.D (Dirty) Only</text>
      <text x="291" y="161" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">Moves to LazyFree LRU</text>

      <rect x="388" y="125" width="198" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="487" y="144" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--ok)">0 Immediate Shootdowns!</text>
      <text x="487" y="160" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">kswapd drops lazily under pressure</text>

      <rect x="598" y="125" width="196" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="696" y="144" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">0 Faults on Fast Reuse!</text>
      <text x="696" y="160" textAnchor="middle" fontSize="8.3" fill="var(--warn)">VmRSS stays high (confuses alerts!)</text>

      {/* Row 3: jemalloc Time-Decay Batching */}
      <rect x="14" y="192" width="792" height="62" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="26" y="215" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">jemalloc Decay</text>
      <text x="26" y="232" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">dirty_decay_ms:10000</text>
      <text x="26" y="245" fontSize="8.2" fill="var(--text-muted)">(Batched MADV_DONTNEED)</text>

      <rect x="206" y="201" width="170" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="291" y="219" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">Holds Empty Spans ~10 s</text>
      <text x="291" y="235" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">Absorbs bursty alloc/free</text>

      <rect x="388" y="201" width="198" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="487" y="219" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--ok)">Amortized Batched IPIs</text>
      <text x="487" y="235" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">1 shootdown purges MiBs at once</text>

      <rect x="598" y="201" width="196" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="696" y="219" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">Best Balance for K8s!</text>
      <text x="696" y="235" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">True RSS drops smoothly, low CPU</text>
    </svg>
  );
}

export const userspaceAllocatorsTopic: Topic = {
  id: 'userspace-allocators',
  number: '4.5',
  title: 'User-Space Memory Allocators (ptmalloc2, jemalloc, tcmalloc, mimalloc)',
  summary:
    'Amortizing brk()/mmap() syscalls & 4 KiB page granularity, segregated size classes, per-thread tcache vs. per-CPU rseq caches, internal vs. external heap fragmentation, deep production comparison (ptmalloc2, jemalloc, tcmalloc, mimalloc), the MADV_DONTNEED vs. MADV_FREE 64-core TLB shootdown cliff, and Kubernetes MALLOC_ARENA_MAX diagnosis.',
  status: 'ready',
  sections: [
    {
      id: 'allocator-architecture-mechanism',
      number: '4.5.1',
      title: 'Why User-Space Allocators Exist: Size Classes, Thread Caches & Heap Fragmentation',
      depth: 'mechanism',
      summary:
        'How user-space allocators amortize kernel brk()/mmap() syscalls and 4 KiB page minimums via segregated size classes, eliminate global lock contention with per-thread tcache or Linux rseq per-CPU slabs, and confront internal vs. external heap fragmentation.',
      prerequisites: [
        'Section 4.2.1 (Demand Paging & VMA Faults)',
        'Section 4.3.2 (SLUB Per-CPU Slab Architecture)',
      ],
      terms: [
        'brk',
        'mmap',
        'size class',
        'segregated free list',
        'tcache',
        'rseq',
        'internal fragmentation',
        'external fragmentation',
        'page pinning',
      ],
      slides: [
        {
          id: 'how-malloc-free-work',
          title: 'How malloc() & free() Work Under the Hood: Free Lists, Boundary Tags & Arenas',
          subtitle: 'Before exploring segregated size classes and production allocators, build the classical heap mental model: chunk headers, splitting/coalescing, and arenas.',
          tag: 'First Principles',
          takeaway: 'Every classical heap chunk carries an 8-byte header (so free(ptr) knows the size without a size argument) and boundary tags for O(1) bidirectional coalescing; Arenas shard heaps across cores.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <MallocChunkAndFreeListSvg />
              <div className="panel-box" style={{ padding: '0.45rem 0.75rem', background: 'var(--bg-subtle)', borderLeft: '3px solid var(--warn)', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text)' }}>Why <code>free(ptr)</code> takes no size:</strong> It reads its 8 B chunk header at <code>*(ptr - 8)</code>, checks the previous footer at <code>ptr - 16</code> and next header at <code>(ptr - 8) + size</code>, and coalesces free neighbors in O(1).
              </div>
            </div>
          ),
          terms: ['malloc', 'free', 'chunk header', 'boundary tags', 'coalescing', 'First-Fit', 'Best-Fit', 'arena'],
          notes: (
            <>
              <p>
                A classic introductory question that trips up rusty engineers: <em>“How does{' '}
                <code>free(ptr)</code> know whether to release 16 bytes or 16 megabytes when C’s{' '}
                <code>free()</code> doesn’t take a size parameter?”</em>
              </p>
              <ul>
                <li>
                  <strong>Chunk Headers &amp; Boundary Tags (Knuth):</strong> Classical allocators store a hidden
                  8-byte <strong>header</strong> right before <code>ptr</code> encoding the chunk’s total size
                  and an allocated/free bit (in the unused low alignment bits). Calling <code>free(ptr)</code>{' '}
                  reads <code>*(ptr - 8)</code> to discover the size! Adding a matching <strong>footer (boundary
                  tag)</strong> at the end of free chunks lets <code>free()</code> check BOTH the previous and next
                  physical chunks in <strong>O(1)</strong> and coalesce adjacent free blocks immediately.
                </li>
                <li>
                  <strong>Splitting &amp; Search Policies:</strong> When <code>malloc(32)</code> finds a 240-byte
                  free chunk, it <strong>splits</strong> off 48 bytes (payload + metadata) and leaves a 192-byte
                  free remainder. Searching a single linked free list via <strong>First-Fit</strong> (fast,
                  leaves tiny splinters near the front) or <strong>Best-Fit</strong> (less waste, slow O(N) scan)
                  does not scale — which is why modern allocators replace variable-size free lists with{' '}
                  <strong>segregated size classes</strong> (next slide)!
                </li>
                <li>
                  <strong>Arenas:</strong> A single global heap protected by one mutex collapses beyond 4 CPU
                  cores. An <strong>arena</strong> is an independent heap partition with its own mutex, free
                  lists, and OS <code>mmap()</code> spans — cutting lock contention at the cost of extra memory
                  fragmentation across arenas.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'syscall-amortization-and-size-classes',
          title: 'Amortizing brk()/mmap() & Segregated Size Classes',
          subtitle:
            'Why malloc() sits above the kernel virtual memory ABI — and how geometric size classes turn microsecond syscalls into ~12 ns pointer pops.',
          tag: 'Layering & Fast Path',
          fragments: 2,
          takeaway:
            'User-space allocators acquire bulk 64 KiB–2 MiB OS mappings and carve them into fine-grained segregated size classes, cutting allocation latency by 150× and capping internal waste to ≤12.5%.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Allocation Cost: User-Space Fast Path vs. Kernel Syscall Boundary"
                defaultScale="log"
                allowScaleToggle={true}
                items={[
                  {
                    label: 'Per-CPU / tcache Fast Path',
                    sublabel: 'Local freelist pop — 0 syscalls, 0 locks',
                    value: 12,
                    displayValue: '~12 ns',
                    tone: 'ok',
                  },
                  {
                    label: 'Central Freelist / Arena Lock',
                    sublabel: 'Batch refill under per-class or arena mutex',
                    value: 95,
                    displayValue: '~95 ns',
                    tone: 'accent',
                  },
                  {
                    label: 'mmap() + First-Touch Minor Fault',
                    sublabel: 'Syscall + mmap_lock + 4 KiB zero-fill (minimum 4,096 B!)',
                    value: 1800,
                    displayValue: '~1,800 ns',
                    tone: 'warn',
                  },
                  {
                    label: 'munmap() + 64-Core TLB Shootdown',
                    sublabel: 'Synchronous cross-core IPIs to flush stale PTEs',
                    value: 12000,
                    displayValue: '~12,000 ns',
                    tone: 'danger',
                  },
                ]}
                footnote="Production pitfall: Elasticsearch, OpenSearch, and ClickHouse hit ENOMEM with 50%+ free RAM at Linux's default vm.max_map_count=65530 VMA limit — fix via sysctl -w vm.max_map_count=262144."
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title">Why Kernel brk() &amp; mmap() Alone Cannot Serve malloc()</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Page granularity &amp; VMA cliff:</strong> <code>mmap()</code> allocates whole 4 KiB
                        frames (99.4% waste for 24 B) and creates a kernel VMA — hitting{' '}
                        <code>vm.max_map_count = 65530</code> causes <code>ENOMEM</code> crashes even with free RAM!
                      </li>
                      <li>
                        <strong>Syscall &amp; lock tax:</strong> Every <code>mmap()</code>/<code>munmap()</code> crosses
                        ring 3→0, contends on the process-wide <code>mmap_lock</code>, and triggers demand-zero page
                        faults.
                      </li>
                      <li>
                        <strong><code>brk()</code> top-of-heap trap:</strong> The POSIX program break is a single linear
                        watermark — one live object at the top blocks shrinking gigabytes of free memory below it.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title">Segregated Size Classes &amp; Slab Spans</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>O(1) segregated bins:</strong> Requests round up to ~40–80 fixed size classes (e.g. 8,
                        16, 24, 32, 48, 64, 80, 96, 112, 128 B… — 4 sub-steps per power of 2).
                      </li>
                      <li>
                        <strong>Homogeneous spans:</strong> Each 4 KiB–64 KiB span serves <em>exactly one</em> size
                        class — eliminating variable-size boundary-tag coalescing and search scans on the hot path.
                      </li>
                      <li>
                        <strong>Large-object bypass:</strong> Allocations above a threshold (e.g. ≥ 128 KiB glibc{' '}
                        <code>M_MMAP_THRESHOLD</code>, ≥ 256 KiB tcmalloc) bypass small bins and map directly from the
                        page heap / OS.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: [
            'brk',
            'mmap',
            'vm.max_map_count',
            'mmap_lock',
            'segregated free list',
            'size class',
            'M_MMAP_THRESHOLD',
          ],
          notes: (
            <>
              <p>
                A user-space memory allocator is effectively a <strong>user-space SLUB allocator</strong> built on top
                of the kernel’s coarse-grained virtual memory interface (<code>brk()</code> and{' '}
                <code>mmap(MAP_PRIVATE | MAP_ANONYMOUS)</code>). By requesting large contiguous extents (64 KiB to 2 MiB
                at a time) and subdividing them into fixed-size slots, the allocator amortizes one kernel transition
                across thousands of <code>malloc()</code>/<code>free()</code> calls.
              </p>
              <p>
                <strong>Why sub-exponential size classes beat powers of 2:</strong> Pure power-of-2 classes (32, 64,
                128, 256 B) suffer up to <strong>50% worst-case internal fragmentation</strong> (a 65-byte object lands
                in a 128-byte slot). Modern allocators (<code>jemalloc</code>, <code>tcmalloc</code>,{' '}
                <code>mimalloc</code>) insert 4 evenly spaced sub-classes between every power of 2 (e.g., 64, 80, 96,
                112, 128 B), bounding worst-case rounding waste to <strong>12.5%</strong> while keeping lookup a single
                L1-cached table index (<code>size_to_class[n]</code>).
              </p>
              <Callout kind="pitfall" title="Production Cliff: vm.max_map_count=65530 ENOMEM Outages">
                Linux caps per-process VMAs in the Maple Tree at <code>vm.max_map_count = 65530</code> by default.
                mmap-heavy engines (Elasticsearch/OpenSearch, ClickHouse, JVM heaps, RocksDB) fail startup or crash
                mid-run with <code>ENOMEM</code> despite 50%+ free RAM; fix via{' '}
                <code>sysctl -w vm.max_map_count=262144</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'per-thread-and-rseq-caches',
          title: 'Eliminating Lock Contention: Per-Thread tcache vs. Per-CPU rseq Caches',
          subtitle:
            'A global heap lock collapses beyond 4 cores; modern allocators push the hot path into lock-free thread-local or CPU-local caches.',
          tag: 'Multicore Scaling',
          takeaway:
            'Per-thread TLS (Thread-Local Storage) caches remove lock contention at O(threads) RAM cost; Google tcmalloc uses Linux rseq restartable sequences to index caches by CPU core, slashing stranded cache memory to O(cores).',
          visual: <AllocatorCacheTiersSvg />,
          terms: ['tcache', 'TLS', 'rseq', 'restartable sequences', 'batch refill', 'remote free', 'cache-line bouncing'],
          notes: (
            <>
              <p>
                Early <code>dlmalloc</code> used a single global mutex: on a 64-core server running a high-QPS RPC
                service, threads spent over 90% of CPU time spinning on cache-line bouncing for that one lock. Every
                modern production allocator therefore adopts a <strong>3-tier caching hierarchy</strong>:
              </p>
              <ul>
                <li>
                  <strong>Per-Thread Cache (<code>tcache</code> in glibc 2.26+ &amp; jemalloc):</strong> Each thread
                  owns a small <strong>TLS (Thread-Local Storage — addressed via x86-64 <code>%fs</code> /{' '}
                  <code>%gs</code> segment base registers)</strong> array of singly linked free lists (one per size
                  class). Allocations pop from TLS with <em>zero locks and zero atomic instructions</em> (~10–15 ns).
                  The downside: in services with 2,000–10,000 threads (e.g. JVM/gRPC thread pools), each idle thread
                  traps megabytes of unshared cached objects — <strong>O(threads) memory overhead</strong>.
                </li>
                <li>
                  <strong>Per-CPU Cache via Linux <code>rseq</code> (Google <code>tcmalloc</code>):</strong> Added in
                  Linux 4.18, <strong>Restartable Sequences (<code>rseq</code>)</strong> let user space register a tiny
                  assembly critical section keyed by the kernel-updated <code>__rseq_abi.cpu_id</code>. Conceptually:
                  {' '}<code>cpu = __rseq_abi.cpu_id; pop(slabs[cpu][size_class]);</code> — with{' '}
                  <strong>zero mutexes and zero atomic read-modify-write (RMW) instructions</strong> (no expensive
                  cross-core <code>LOCK CMPXCHG</code>, Ch 5!). If the kernel preempts or migrates the thread
                  mid-sequence, it rewinds <code>RIP</code> to an abort label that retries on the new CPU. Memory now
                  scales with <strong>O(logical cores)</strong> instead of O(threads) — saving gigabytes per machine
                  at Google.
                </li>
              </ul>
              <Callout kind="pitfall" title="The Producer–Consumer Cross-Thread Free Hazard">
                When Thread A (network I/O) allocates every request buffer and Thread B (worker pool) frees them, Thread
                B’s local cache continuously overflows while Thread A’s cache continuously starves — forcing constant
                central-lock transfers and cross-core cache-line invalidations. Allocators mitigate this via{' '}
                <strong>batch transfers</strong> (moving 32–64 pointers per lock acquire) or{' '}
                <code>mimalloc</code>’s lock-free per-page <code>thread_free</code> stack.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Beyond malloc Efficiency to Fleet Efficiency: A Hugepage-Aware Memory Allocator (Temeraire / tcmalloc)',
              authors: 'A. H. Hunter, Chris Kennelly, Paul Turner, Darryl Gove, Tipp Moseley, Parthasarathy Ranganathan',
              venue: 'USENIX OSDI',
              year: 2021,
            },
          ],
        },
        {
          id: 'heap-fragmentation-svg',
          title: 'Internal vs. External Heap Fragmentation (And Why RSS Never Drops)',
          subtitle:
            'Even after free() returns 99% of objects, one surviving 32-byte pointer per 4 KiB page keeps 100% of physical RAM pinned.',
          tag: 'Fragmentation Mechanics',
          takeaway:
            'Non-moving C/C++/Rust heaps cannot compact live pointers; mixing short-lived and long-lived objects on the same 4 KiB page causes severe external blowup where RSS stays flat despite zero leaks.',
          visual: <HeapFragmentationSvg />,
          terms: [
            'internal fragmentation',
            'external fragmentation',
            'page pinning',
            'blowup',
            'lowest-address-first',
            'lifetime mixing',
          ],
          notes: (
            <>
              <p>
                A classic Staff interview trap is explaining why a C++, Rust, or Python service’s <strong>RSS keeps
                climbing</strong> even when an object profiler proves live heap bytes are flat:
              </p>
              <ul>
                <li>
                  <strong>Internal fragmentation</strong> is bounded and predictable (typically 8%–15% with
                  fine-grained size classes + minimal metadata).
                </li>
                <li>
                  <strong>External fragmentation (page pinning / blowup)</strong> is unbounded! Because native
                  allocators hand out raw virtual pointers, they <em>cannot relocate live objects</em> the way a
                  compacting GC (Java ZGC / G1) moves references. If a traffic spike allocates 10 million transient
                  request objects interleaved with 10,000 long-lived session tokens, each 4 KiB page ends up pinned by
                  one surviving 32-byte token — trapping 40 MiB+ of physical RAM that <code>madvise()</code> cannot
                  reclaim until that last object dies.
                </li>
              </ul>
              <Callout kind="invariant" title="How Modern Allocators Fight Page Pinning">
                To concentrate long-lived survivors onto dense pages and let sparse pages drain completely to zero,{' '}
                <code>jemalloc</code> and <code>mimalloc</code> allocate preferentially from the{' '}
                <strong>lowest-address / fullest non-empty span</strong> (rather than LIFO-recycling freshly freed
                pages). Over time, long-lived objects naturally pack into lower addresses while tail pages empty out
                cleanly for OS purging.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'production-allocators-sota',
      number: '4.5.2',
      title: 'Production Allocators (ptmalloc2, jemalloc, tcmalloc, mimalloc) & The madvise TLB Cliff',
      depth: 'sota',
      summary:
        'Deep production comparison of glibc ptmalloc2, jemalloc, tcmalloc, and mimalloc; why madvise(MADV_DONTNEED) triggers a 64-core TLB shootdown cliff vs. MADV_FREE; and diagnosing Kubernetes RSS creep with MALLOC_ARENA_MAX.',
      prerequisites: [
        'Section 4.5.1 (Size Classes & Per-CPU Caches)',
        'Section 4.1.3 (TLB Shootdowns & Cross-Core IPIs)',
      ],
      terms: [
        'ptmalloc2',
        'MALLOC_ARENA_MAX',
        'jemalloc',
        'dirty_decay_ms',
        'jeprof',
        'tcmalloc',
        'rseq',
        'mimalloc',
        'free-list sharding',
        'MADV_DONTNEED',
        'MADV_FREE',
        'TLB shootdown',
      ],
      slides: [
        {
          id: 'production-allocators-matrix',
          title: 'Production Allocators: ptmalloc2 vs. jemalloc vs. tcmalloc vs. mimalloc',
          subtitle:
            'How glibc, Meta/Redis/Rust, Google, and Microsoft engineer different points on the latency–RSS–observability Pareto frontier.',
          tag: 'Production SOTA',
          fragments: 3,
          takeaway:
            'glibc ptmalloc2 suffers arena sprawl & sticky RSS; jemalloc excels at tight RSS + live heap profiling; tcmalloc minimizes RAM at huge thread counts via rseq per-CPU slabs; mimalloc maximizes locality via per-page sharded free lists.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title">glibc ptmalloc2 (Default Linux)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Design:</strong> Up to <code>8 × host_vCPUs</code> independent 64 MiB{' '}
                      <strong>arenas</strong> + per-thread <code>tcache</code> (64 bins × 7 chunks) + boundary-tag
                      coalescing free-list tiers (<code>fast</code> [no coalesce], <code>unsorted</code> [staging],{' '}
                      <code>small/large</code> bins).
                    </li>
                    <li>
                      <strong>Production pitfall:</strong> Thread contention spawns dozens of arenas that{' '}
                      <strong>hoard freed non-top chunks</strong> forever → 3×–8× RSS inflation in containers!
                    </li>
                    <li>
                      <strong>Mitigation:</strong> Cap <code>MALLOC_ARENA_MAX=2..4</code> or swap via{' '}
                      <code>LD_PRELOAD</code>.
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title">jemalloc (Meta, Redis, FreeBSD, Rust)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Design:</strong> Per-thread <code>tcache</code> + extent-managed arenas +{' '}
                      <strong>lowest-address-first</strong> packing to crush long-running fragmentation.
                    </li>
                    <li>
                      <strong>Decay-based purging:</strong> Time-smoothed <code>dirty_decay_ms</code> /{' '}
                      <code>muzzy_decay_ms</code> return idle pages gradually instead of thrashing{' '}
                      <code>madvise()</code>.
                    </li>
                    <li>
                      <strong>Superpower:</strong> Built-in statistical <strong><code>prof</code> heap profiler</strong>{' '}
                      (<code>jeprof</code>) captures live allocation flamegraphs in production at &lt;1% CPU!
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title">tcmalloc (Google Fleet / Abseil)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Design:</strong> <strong>Per-CPU slab caches via Linux <code>rseq</code></strong>{' '}
                      (restartable sequences) — zero atomics on fast path, cache memory scales{' '}
                      <strong>O(cores)</strong> even with 10,000+ threads!
                    </li>
                    <li>
                      <strong>Hugepage-Aware (HPAA):</strong> Packs small objects inside 2 MiB hugepages (cutting fleet
                      dTLB misses) while sub-releasing cold 4 KiB tails under pressure.
                    </li>
                    <li>
                      <strong>Sweet spot:</strong> Massive thread-pool C++ services on modern Linux (≥4.18).
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title">mimalloc (Microsoft Research)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Design:</strong> <strong>Free-list sharding per 64 KiB page</strong> (not one list per
                      size class!). Each page owns 3 lists: <code>free</code>, <code>local_free</code>, and atomic{' '}
                      <code>thread_free</code> for remote frees.
                    </li>
                    <li>
                      <strong>Why it’s fast:</strong> Allocations stay tightly packed inside one hot 64 KiB page
                      (elite L1/L2 locality), and cross-thread frees never lock the owner’s hot path.
                    </li>
                    <li>
                      <strong>Bonus:</strong> Hardened <code>MI_SECURE</code> build mode adds <code>PROT_NONE</code>{' '}
                      guard pages &amp; randomized XOR-encoded freelist pointers against heap exploits.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: [
            'ptmalloc2',
            'jemalloc',
            'dirty_decay_ms',
            'jeprof',
            'tcmalloc',
            'HPAA',
            'rseq',
            'mimalloc',
            'free-list sharding',
            'MI_SECURE',
          ],
          notes: (
            <>
              <table>
                <thead>
                  <tr>
                    <th>Allocator</th>
                    <th>Fast-Path Scope</th>
                    <th>Anti-Fragmentation</th>
                    <th>OS Page Return</th>
                    <th>Prod Profiling</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>glibc ptmalloc2</strong></td>
                    <td>Per-thread <code>tcache</code> + <code>8×CPU</code> arenas</td>
                    <td>Boundary-tag coalescing (prone to arena bloat)</td>
                    <td><code>MADV_DONTNEED</code> only on contiguous arena top / <code>malloc_trim</code></td>
                    <td>Minimal (<code>malloc_info</code>)</td>
                  </tr>
                  <tr>
                    <td><strong>jemalloc</strong></td>
                    <td>Per-thread <code>tcache</code> + <code>4×CPU</code> arenas</td>
                    <td>Lowest-address-first packing + segregated extents</td>
                    <td>Smooth decay curves (<code>dirty_decay_ms</code> / <code>muzzy_decay_ms</code>)</td>
                    <td>Best-in-class built-in (<code>prof</code> / <code>jeprof</code>)</td>
                  </tr>
                  <tr>
                    <td><strong>tcmalloc</strong></td>
                    <td><strong>Per-CPU <code>rseq</code></strong> slabs (O(cores))</td>
                    <td>2 MiB Hugepage-Aware Allocator (HPAA) + subrelease</td>
                    <td>Background release + <code>MADV_DONTNEED</code></td>
                    <td>Built-in sampling (<code>MallocExtension</code>)</td>
                  </tr>
                  <tr>
                    <td><strong>mimalloc</strong></td>
                    <td>Per-thread <strong>64 KiB page-sharded</strong> lists</td>
                    <td>Page-local sharding + full/empty page retirement</td>
                    <td>Eager or delayed <code>MADV_DONTNEED</code> / <code>MADV_FREE</code></td>
                    <td>Stats API (<code>mi_stats_print</code>)</td>
                  </tr>
                </tbody>
              </table>
              <Callout kind="production" title="Drop-In Benchmarking via LD_PRELOAD">
                Because all four implement the POSIX <code>malloc/calloc/realloc/free</code> ABI, SREs routinely test
                allocators without recompiling via{' '}
                <code>LD_PRELOAD=/usr/lib/x86_64-linux-gnu/libjemalloc.so.2 MALLOC_CONF="prof:true" ./service</code>.
                Redis famously defaults to <code>jemalloc</code> specifically because <code>ptmalloc2</code> caused
                severe RSS fragmentation under eviction-heavy workloads.
              </Callout>
              <Callout kind="production" title="Staff+ Pattern: Custom Arena / Bump Allocators (Zero Individual free())">
                General-purpose allocators must support arbitrary out-of-order <code>free()</code>. Whenever object
                lifetimes share a clear phase (an HTTP request, SQL query, RPC parse, or HFT order tick), production
                systems bypass <code>malloc()</code> with a <strong>bump / region arena allocator</strong>:
                allocation is a 2-instruction pointer increment (<code>ptr += n</code>, ~1 ns), individual{' '}
                <code>free()</code> is a no-op, and the entire request’s memory resets in <strong>O(1)</strong> when
                the request ends — zero fragmentation and perfect L1 locality (used in <strong>Nginx memory pools</strong>,{' '}
                <strong>PostgreSQL <code>MemoryContext</code></strong>, <strong>Google Protobuf Arenas</strong>, and
                HFT engines).
              </Callout>
              <Callout kind="research" title="Connecting Virtual Memory to Fleet Heap Security (GWP-ASan, Safe-Linking & MTE)">
                Modern allocators weaponize virtual memory protection directly to catch C/C++ memory corruption in
                production fleets:
                <ul>
                  <li>
                    <strong>GWP-ASan (Google/Chrome/Android/LLVM):</strong> Samples ~0.01% of live allocations onto
                    dedicated 4 KiB pages flanked by unmapped <code>PROT_NONE</code> guard pages — catching heap
                    buffer overflows and use-after-free bugs in real fleet traffic via hardware <code>#PF</code> at
                    &lt;1% CPU/RAM overhead!
                  </li>
                  <li>
                    <strong>glibc Safe-Linking (2.32+):</strong> XOR-mangles singly linked <code>tcache</code> and
                    fastbin pointers with shifted ASLR heap address bits (<code>next ^ (pos &gt;&gt; 12)</code>) to
                    defeat heap-overflow pointer hijacking.
                  </li>
                  <li>
                    <strong>HWASan / ARM MTE (§4.1.4):</strong> Assigns 4-bit hardware color tags to every 16-byte
                    heap granule and pointer so dangling use-after-free dereferences trap immediately in silicon.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'mimalloc: Free List Sharding in Action',
              authors: 'Daan Leijen, Benjamin Zorn, Leonardo de Moura',
              venue: 'Microsoft Research Technical Report MSR-TR-2019-18 / APLAS',
              year: 2019,
            },
            {
              label: 'Scalable Memory Allocation Using jemalloc',
              authors: 'Jason Evans',
              venue: 'Facebook Engineering / BSDCan',
              year: 2011,
            },
          ],
        },
        {
          id: 'madvise-dontneed-vs-free-tlb-cliff',
          title: 'Returning RAM: madvise(MADV_DONTNEED) vs. MADV_FREE & The 64-Core TLB Cliff',
          subtitle:
            'How the boundary between user-space page purging and kernel TLB invalidation creates silent tail-latency cliffs on large multicore boxes.',
          tag: 'Kernel/Allocator Boundary',
          takeaway:
            'MADV_DONTNEED immediately shrinks RSS but blasts synchronous TLB shootdown IPIs (Inter-Processor Interrupts) across all 64 cores; MADV_FREE avoids shootdowns and re-faults via lazy reclaim, at the cost of higher nominal VmRSS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MadvisePurgeTimelineSvg />
              <div className="panel-box" style={{ padding: '0.55rem 0.8rem', background: 'var(--bg-subtle)', borderLeft: '3px solid var(--ok)' }}>
                <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <div><strong style={{ color: 'var(--danger)' }}>Eager:</strong> <code>madvise(span, len, MADV_DONTNEED)</code> → instant PTE zap + 64-core <code>smp_call_function_many</code> IPI (Inter-Processor Interrupt)</div>
                  <div><strong style={{ color: 'var(--accent)' }}>Lazy:</strong>  <code>madvise(span, len, MADV_FREE)</code>     → clears <code>PTE.D</code> only (<code>LazyFree</code>); 0 immediate IPIs, 0 refaults on reuse</div>
                  <div><strong style={{ color: 'var(--ok)' }}>Decay:</strong> <code>MALLOC_CONF="dirty_decay_ms:10000,muzzy_decay_ms:10000"</code> → batches purges smoothly across seconds</div>
                </div>
              </div>
            </div>
          ),
          terms: [
            'MADV_DONTNEED',
            'MADV_FREE',
            'LazyFree',
            'TLB shootdown',
            'smp_call_function_many',
            'IPI',
            'dirty_decay_ms',
            'muzzy_decay_ms',
          ],
          notes: (
            <>
              <p>
                <strong>The 64-Core TLB Shootdown Cliff:</strong> On a 4-core laptop, calling{' '}
                <code>madvise(MADV_DONTNEED)</code> takes ~1.5 µs and is barely noticeable. On a 64-core or 128-core
                production server running a single multi-threaded process (e.g., Envoy, RocksDB, ClickHouse, or an ML
                inference server), <code>MADV_DONTNEED</code> must acquire page-table locks and wait for{' '}
                <strong>every other core executing that <code>mm_struct</code></strong> to acknowledge an Inter-Processor
                Interrupt (IPI) executing <code>INVLPG</code>. Under high churn, frequent eager purging can burn{' '}
                <strong>20%–40% of total fleet CPU</strong> inside <code>native_flush_tlb_others</code> and spike p99
                tail latency by orders of magnitude!
              </p>
              <Callout kind="pitfall" title="Why MADV_FREE Confuses Kubernetes & SRE Dashboards">
                Pages released via <code>MADV_FREE</code> remain counted inside traditional <code>VmRSS</code> and{' '}
                <code>top</code> <code>RES</code> until the kernel actually reclaims them under memory pressure (they
                appear separately as <code>LazyFree</code> in <code>/proc/&lt;pid&gt;/smaps_rollup</code> and{' '}
                <code>lazyfree</code> in cgroup v2 <code>memory.stat</code>). Because naive monitoring alerts and
                legacy cgroup v1 OOM dashboards sometimes misinterpret <code>LazyFree</code> as real leaked RAM, both{' '}
                <code>Go</code> (since Go 1.16) and <code>jemalloc</code> (<code>muzzy_decay_ms:0</code> default on
                newer builds) switched back to batched/decayed <code>MADV_DONTNEED</code> by default while keeping{' '}
                <code>MADV_FREE</code> opt-in!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux madvise(2) Manual — MADV_DONTNEED vs. MADV_FREE Semantics',
              venue: 'Linux man-pages / Kernel mm/madvise.c',
              year: 2024,
            },
          ],
        },
        {
          id: 'k8s-rss-arena-check',
          title: 'Retrieval Check: Kubernetes RSS Creep & glibc MALLOC_ARENA_MAX',
          subtitle:
            'Diagnose a real-world container OOMKill (exit code 137) caused by allocator arena proliferation rather than an application leak.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A multi-threaded C++/Python/Ruby gRPC microservice runs in a Kubernetes pod (memory limit = 4 GiB, CPU limit = 2 cores) scheduled on a 64-vCPU host node. Under bursty traffic, 128 worker threads allocate and free transient 4 KiB–32 KiB protobuf buffers. Heap profiling confirms live application objects remain flat at ~450 MiB, yet pod RSS climbs steadily to 3.95 GiB and Kubernetes OOMKills the container (exit code 137). Inspecting /proc/<pid>/smaps right before death reveals dozens of 64 MiB anonymous heap mappings."
              prompt="What caused this ~8× RSS inflation despite zero live-object leak, and what are the two most effective production mitigations?"
              options={[
                {
                  id: 'a',
                  label: 'Linux cgroup v2 cannot reclaim MADV_FREE pages before invoking the OOM killer',
                  detail: 'cgroup v2 reclaims LazyFree pages under memory pressure prior to triggering OOM',
                },
                {
                  id: 'b',
                  label: 'glibc ptmalloc2 spawns up to 8×host-vCPU 64 MiB arenas; fix via MALLOC_ARENA_MAX or jemalloc',
                  detail: 'ptmalloc2 sizes max arenas from host CPU count (ignoring Kubernetes CPU quota) and rarely trims non-top fragmented chunks',
                },
                {
                  id: 'c',
                  label: 'Per-thread tcache holds an unbounded cache of freed buffers until thread exit',
                  detail: 'glibc tcache is strictly bounded (default 7 chunks × 64 bins ≈ a few hundred KiB per thread), not 3.5 GiB',
                },
                {
                  id: 'd',
                  label: 'The kernel brk() pointer exceeded vm.max_map_count and leaked kernel page tables',
                  detail: 'Hitting vm.max_map_count causes mmap() to fail with ENOMEM, not silent RSS growth across 64 MiB arenas',
                },
              ]}
              correctId="b"
              explanation="On 64-bit Linux, glibc ptmalloc2 defaults to creating up to 8 × N_host_vCPUs arenas — reading the underlying 64-vCPU host count rather than the pod's 2-core Kubernetes CPU limit! Under bursty thread contention, ptmalloc2 spawns dozens of separate 64 MiB mmap arenas; a single pinned live object near an arena's top prevents returning freed chunks below it to the OS, stranding gigabytes of RSS. Setting MALLOC_ARENA_MAX=2 (or 4) curbs arena sprawl immediately, while deploying jemalloc (decay-based purging + lowest-address packing) or tcmalloc (rseq per-CPU caches) eliminates both RSS bloat and lock contention."
            />
          ),
          terms: ['MALLOC_ARENA_MAX', 'ptmalloc2', 'arena proliferation', 'OOMKill', 'exit code 137', 'jemalloc', 'tcmalloc'],
          notes: (
            <p>
              <strong>Production triage checklist for mysterious container RSS growth:</strong> (1) Run{' '}
              <code>pmap -x &lt;pid&gt;</code> or inspect <code>/proc/&lt;pid&gt;/smaps_rollup</code> — seeing dozens of
              ~64 MiB anonymous <code>rw-p</code> blocks is the unmistakable fingerprint of{' '}
              <strong>glibc arena proliferation</strong>; (2) check <code>LazyFree</code> vs. <code>Anonymous</code> to
              distinguish reclaimable <code>MADV_FREE</code> pages from truly pinned RAM; (3) test{' '}
              <code>MALLOC_ARENA_MAX=2</code> as an immediate env-var hotfix, then migrate memory-sensitive services to{' '}
              <code>jemalloc</code> (with <code>MALLOC_CONF=prof:true</code>) or <code>tcmalloc</code> for bounded RSS
              and live allocation flamegraphs.
            </p>
          ),
        },
      ],
    },
  ],
};
