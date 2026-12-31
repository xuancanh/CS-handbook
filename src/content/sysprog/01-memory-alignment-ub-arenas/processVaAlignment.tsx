import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';

function UserspaceVaRegionsSvg() {
  return (
    <svg
      viewBox="0 0 820 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Userspace Linux x86-64 virtual address space regions with ASLR randomizations, heap brk vs mmap split, and stack guard page"
    >
      <defs>
        <marker id="vaUp" viewBox="0 0 10 10" refX="5" refY="1" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 9 L 5 1 L 9 9 z" fill="var(--ok)" />
        </marker>
        <marker id="vaDown" viewBox="0 0 10 10" refX="5" refY="9" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 5 9 L 9 1 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Address column */}
      <text x="148" y="18" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        0x0000_7fff_ffff_ffff
      </text>
      <text x="148" y="268" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        0x0000_0000_0000_0000
      </text>

      {/* Stack + Guard Page */}
      <rect x="160" y="8" width="320" height="32" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="320" y="28" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        User Stack [RW, NX] — grows down ↓ (ASLR offset)
      </text>
      <text x="495" y="28" fontSize="10" fill="var(--text-muted)">
        Locals, return addr; default 8 MiB RLIMIT_STACK
      </text>

      <line x1="320" y1="42" x2="320" y2="57" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#vaDown)" />

      <rect x="160" y="60" width="320" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="320" y="74.5" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Stack Guard Page (PROT_NONE) → Stack Overflow = SIGSEGV
      </text>
      <text x="495" y="75" fontSize="10" fill="var(--text-muted)">
        Unmapped 4 KiB sentinel below stack limit
      </text>

      {/* mmap / shared libs */}
      <rect x="160" y="92" width="320" height="34" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="320" y="108" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        mmap() Arena &amp; DSOs (libc.so, vDSO, ≥128 KiB allocs)
      </text>
      <text x="320" y="121" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        glibc M_MMAP_THRESHOLD · thread stacks · MAP_ANONYMOUS
      </text>
      <text x="495" y="113" fontSize="10" fill="var(--text-muted)">
        Independent ASLR base; munmap() returns RAM immediately
      </text>

      {/* brk Heap */}
      <line x1="320" y1="150" x2="320" y2="134" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#vaUp)" />
      <rect x="160" y="152" width="320" height="30" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="320" y="171" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Heap [RW, NX] — brk() / sbrk() grows up ↑
      </text>
      <text x="495" y="171" fontSize="10" fill="var(--text-muted)">
        Randomized start_brk; small malloc arenas
      </text>

      {/* .bss & .data */}
      <rect x="160" y="188" width="320" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="320" y="204" textAnchor="middle" fontSize="9.8" fontWeight="650" fill="var(--warn)">
        .bss (zero-init, 0B on disk) + .data (init globals) [RW, NX]
      </text>
      <text x="495" y="204" fontSize="10" fill="var(--text-muted)">
        Demand-zero anonymous pages for .bss
      </text>

      {/* .text & .rodata */}
      <rect x="160" y="218" width="320" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="320" y="235" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        .text [R-X] + .rodata [R--] (PIE ASLR base)
      </text>
      <text x="495" y="235" fontSize="10" fill="var(--text-muted)">
        Shared across processes; writing → SIGSEGV
      </text>

      {/* NULL guard */}
      <rect x="160" y="250" width="320" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="320" y="264" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Zero Page / vm.mmap_min_addr (typically 64 KiB) → *NULL traps
      </text>
    </svg>
  );
}

function StructPaddingComparisonSvg() {
  return (
    <svg
      viewBox="0 0 820 156"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Byte-by-byte comparison between naive C struct order (24 bytes with 8 bytes padding) and descending-alignment order (16 bytes with 0 padding)"
    >
      {/* Row 1: Naive struct { uint8_t a; uint64_t b; uint32_t c; } = 24 bytes */}
      <text x="12" y="22" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Naive Order: struct {'{'} u8 a; u64 b; u32 c; {'}'} → sizeof = 24 B (33% wasted padding!)
      </text>
      {/* a (1B) */}
      <rect x="12" y="32" width="30" height="32" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="27" y="52" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">a</text>
      {/* pad (7B) */}
      <rect x="44" y="32" width="210" height="32" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 2" />
      <text x="149" y="52" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">7 B internal padding</text>
      {/* b (8B) */}
      <rect x="256" y="32" width="240" height="32" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="376" y="52" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">b (u64, offset 8..15)</text>
      {/* c (4B) */}
      <rect x="498" y="32" width="120" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="558" y="52" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">c (u32, 16..19)</text>
      {/* tail pad (4B) */}
      <rect x="620" y="32" width="120" height="32" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="680" y="52" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">4 B tail pad</text>

      {/* Row 2: Reordered struct { uint64_t b; uint32_t c; uint8_t a; } = 16 bytes */}
      <text x="12" y="96" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Sorted Order: struct {'{'} u64 b; u32 c; u8 a; {'}'} → sizeof = 16 B (3 B tail pad; 33% smaller!)
      </text>
      {/* b (8B) */}
      <rect x="12" y="106" width="240" height="32" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="132" y="126" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">b (u64, offset 0..7)</text>
      {/* c (4B) */}
      <rect x="254" y="106" width="120" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="314" y="126" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">c (u32, 8..11)</text>
      {/* a (1B) */}
      <rect x="376" y="106" width="30" height="32" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="391" y="126" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">a</text>
      {/* tail pad (3B) */}
      <rect x="408" y="106" width="90" height="32" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="453" y="126" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">3 B tail</text>
    </svg>
  );
}

export const processVaAlignmentTopic: Topic = {
  id: 'process-va-alignment-endianness',
  number: '1.1',
  title: 'Userspace Virtual Memory, Alignment & Endianness',
  summary:
    'Master userspace virtual address regions (text/rodata/data/bss/brk/mmap/stack guard + ASLR), formal struct alignment and tail padding, cache-line false sharing, and endianness serialization without UB.',
  status: 'ready',
  sections: [
    {
      id: 'userspace-va-layout-aslr',
      number: '1.1.1',
      title: 'Userspace Virtual Memory Regions, Guard Pages & ASLR',
      depth: 'concept',
      summary:
        'Build an accurate userspace mental model of every virtual address region a C or Rust pointer can reference, why writing .rodata faults, and how malloc splits brk() vs mmap().',
      terms: ['virtual address space', '.text', '.rodata', '.data', '.bss', 'brk', 'mmap', 'guard page', 'ASLR', 'PIE'],
      slides: [
        {
          id: 'va-regions-userspace-map',
          title: 'What Every Pointer Actually Points To: The 6 Userspace VA Regions',
          subtitle: 'Before dereferencing or casting a pointer, know which virtual region owns it and what permissions (R/W/X) the MMU enforces.',
          tag: 'First Principles',
          fragments: 1,
          takeaway: 'Every valid userspace pointer targets one of six regions (.text, .rodata, .data/.bss, brk heap, mmap arena, or stack) separated by unmapped guard pages that turn out-of-bounds bugs into SIGSEGV.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <UserspaceVaRegionsSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Static Binary Segments vs. Dynamic Arenas
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li><strong><code>.text</code> (R-X) &amp; <code>.rodata</code> (R--):</strong> Machine code and string literals (<code>&quot;hello&quot;</code>). Mutating a string literal in C writes to a read-only page → instant <code>SIGSEGV</code>.</li>
                      <li><strong><code>.data</code> vs. <code>.bss</code> (RW-):</strong> Both hold globals, but <code>.bss</code> stores zero-initialized arrays (e.g. <code>static char buf[1&lt;&lt;20]</code>) taking <strong>0 bytes on disk</strong> and faulted in lazily as zero pages.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Heap Split (brk vs. mmap), Stack Guard &amp; ASLR
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li><strong><code>brk()</code> vs. <code>mmap()</code>:</strong> Small <code>malloc()</code> chunks carve the contiguous <code>brk</code> heap; large requests (≥ 128 KiB by default in glibc) get private <code>mmap(MAP_ANONYMOUS)</code> mappings returned directly on <code>free()</code>.</li>
                      <li><strong>Stack Guard &amp; ASLR:</strong> A <code>PROT_NONE</code> guard page catches stack recursion before corrupting heap/mmap; <strong>ASLR</strong> (<code>/proc/sys/kernel/randomize_va_space=2</code>) randomizes stack, <code>mmap</code>, <code>brk</code>, and PIE bases on every <code>execve()</code>.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In C and Rust, a pointer is just a 64-bit virtual address (on x86-64/ARM64, 48-bit or 57-bit canonical
                userspace addresses below <code>0x0000_8000_0000_0000</code>). While the OS book covers hardware page tables
                (Chapter 4), as a <strong>userspace systems programmer</strong> you inspect your own process map directly via{' '}
                <code>/proc/self/maps</code>:
              </p>
              <ul>
                <li>
                  <strong>Why uninitialized globals don&apos;t bloat binaries:</strong> A 100 MiB global buffer{' '}
                  <code>uint8_t ring[100 * 1024 * 1024];</code> lives in <code>.bss</code> (<code>SHT_NOBITS</code>). The
                  ELF file records only its size; physical RAM is allocated page-by-page (4 KiB) on first write.
                </li>
                <li>
                  <strong>Why freeing memory doesn&apos;t always shrink RSS:</strong> Small allocations from the{' '}
                  <code>brk()</code> heap stay inside glibc/jemalloc freelists until top-of-heap shrinks (<code>M_TRIM_THRESHOLD</code>),
                  whereas large <code>mmap()</code> allocations call <code>munmap()</code> immediately on <code>free()</code>.
                </li>
                <li>
                  <strong>Rust <code>const</code> vs <code>static</code>:</strong> <code>const</code> values are inlined at
                  compile time; <code>static</code> items occupy a fixed address in <code>.rodata</code> (immutable) or{' '}
                  <code>.data</code>/<code>.bss</code>.
                </li>
              </ul>
              <Callout kind="production" title="Inspecting Any Live Process Map">
                Run <code>cat /proc/&lt;pid&gt;/maps</code> or <code>pmap -x &lt;pid&gt;</code> in production to verify W^X
                permissions, spot thread-stack bloat (8 MiB virtual / touched RSS per pthread), and distinguish leaked{' '}
                <code>[heap]</code> allocations from anonymous <code>mmap</code> regions.
              </Callout>
            </>
          ),
        },
        {
          id: 'worked-pointer-region-trace',
          title: 'Worked Example: Mapping C & Rust Declarations to Virtual Regions',
          subtitle: 'Hand-trace where five declarations live in RAM and why returning a stack pointer corrupts state silently.',
          tag: 'Worked Trace',
          takeaway: 'Stack frames evaporate on return without unmapping pages, making dangling stack pointers silent data corruptors until overwritten by the next call.',
          visual: (
            <CodeWalkthrough
              title="Where Variables Live in Userspace Virtual Memory"
              filename="va_regions.c"
              language="c"
              code={`#include <stdlib.h>
#include <stdint.h>

const char *BANNER = "sysprog";   // ptr in .data; literal in .rodata
static uint8_t zero_pool[1 << 20]; // .bss (0 B in ELF file)

uint8_t *make_buf(size_t n) {
    uint8_t local_tag = 42;        // Stack frame (RW, NX)
    uint8_t *p = malloc(n);        // n<128K -> brk heap; n>=128K -> mmap
    if (p) p[0] = local_tag;
    return p;                      // Safe: heap outlives stack frame
}`}
              steps={[
                {
                  title: 'String literal vs pointer variable',
                  lines: [4],
                  tag: '.rodata + .data',
                  explanation:
                    'The 8 bytes "sysprog\\0" live in read-only .rodata. The pointer variable BANNER itself is mutable so it sits in .data (unless declared `const char *const BANNER`, which moves the pointer into .rodata/.data.rel.ro too).',
                },
                {
                  title: 'Large zero-initialized static array',
                  lines: [5],
                  tag: '.bss',
                  explanation:
                    'zero_pool occupies 1 MiB of virtual address space in .bss, consuming 0 bytes inside the compiled executable and 0 physical frames until pages are touched.',
                },
                {
                  title: 'Stack variable lifetime',
                  lines: [8],
                  tag: 'Stack Frame',
                  explanation:
                    'local_tag lives at [rsp + offset] on the thread stack. When make_buf returns, rsp simply pops upward—the physical page remains mapped RW, so returning &local_tag creates a silent dangling pointer!',
                },
                {
                  title: 'Dynamic allocation threshold',
                  lines: [9, 10, 11],
                  tag: 'brk / mmap',
                  explanation:
                    'For small n, malloc carves a chunk from a brk/mmap arena; for n ≥ 128 KiB (or dynamic threshold), glibc calls mmap(PROT_READ|PROT_WRITE, MAP_PRIVATE|MAP_ANONYMOUS).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why stack use-after-return is so treacherous in C: unlike <code>munmap()</code>, returning from a
                function does <strong>not</strong> unmap the stack page. The stale address still points to valid RW memory
                until the next function call overwrites that stack slot with unrelated locals or return addresses.
              </p>
              <p>
                Rust eliminates this entire class of bugs at compile time via lifetime checking (<code>&apos;a</code>): a
                reference to a local stack variable cannot outlive its lexical block.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'alignment-padding-false-sharing',
      number: '1.1.2',
      title: 'Natural Alignment, Struct Packing ABI & Cache-Line False Sharing',
      depth: 'mechanism',
      summary:
        'Derive exact struct offset, internal padding, and tail-padding invariants; compare __attribute__((packed)) traps against Rust #[repr(C)]/#[repr(Rust)]; and prevent 64B cache-line false sharing.',
      prerequisites: ['Section 1.1.1 (Userspace Virtual Memory)'],
      terms: ['sizeof', 'alignof', 'natural alignment', 'tail padding', '__attribute__((packed))', '#[repr(C)]', 'false sharing', 'cache line'],
      slides: [
        {
          id: 'formal-alignment-padding-derivation',
          title: 'Formal Rules of Natural Alignment, Internal Padding & Tail Padding',
          subtitle: 'Exact algebraic invariants governing C11/C23 and Rust #[repr(C)] struct layout.',
          tag: 'Formal Theory',
          takeaway: 'Struct alignment equals max(field alignments), and sizeof(S) is rounded up to a multiple of alignof(S) so every element in S arr[N] satisfies natural alignment.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StructPaddingComparisonSvg />
              <Derivation
                title="Exact C / #[repr(C)] Struct Layout Equations"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Natural Alignment Invariant',
                    tex: '\\text{addr}(x) \\bmod \\text{alignof}(T) = 0, \\quad \\text{alignof}(T) = 2^k',
                    note: 'Hardware loads/stores (and atomics/SIMD) require addresses to be multiples of the type alignment (typically sizeof(T) for scalars: 1, 2, 4, 8, 16).',
                  },
                  {
                    label: 'Field Offset & Internal Padding',
                    tex: '\\text{off}_i = \\lceil c_i / a_i \\rceil \\cdot a_i = (c_i + a_i - 1) \\;\\&\\; \\sim(a_i - 1)',
                    note: 'Given current byte cursor c_i and field alignment a_i (a power of 2), bitwise rounding inserts (off_i - c_i) padding bytes before field i.',
                  },
                  {
                    label: 'Struct Alignment & Tail Padding',
                    tex: '\\text{alignof}(S) = \\max_i a_i, \\quad \\text{sizeof}(S) = \\lceil c_{\\text{end}} / \\text{alignof}(S) \\rceil \\cdot \\text{alignof}(S)',
                    note: 'Tail padding guarantees that in an array S arr[N], element arr[1] at offset sizeof(S) is still aligned to alignof(S)!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                A frequent interview mistake is forgetting <strong>tail padding</strong>. Consider{' '}
                <code>struct {'{'} uint64_t b; uint32_t c; uint8_t a; {'}'}</code>: the raw fields end at byte{' '}
                <code>8 + 4 + 1 = 13</code>, yet <code>sizeof(S)</code> is <strong>16</strong>, not 13! Why? Because{' '}
                <code>alignof(S) = 8</code>; if <code>sizeof(S)</code> were 13, then <code>arr[1].b</code> would land at
                byte offset 13 — violating 8-byte alignment.
              </p>
              <Callout kind="invariant" title="C23 & Rust Alignment Keywords">
                C11 introduced <code>_Alignof</code> / <code>_Alignas</code> (and C23 promotes <code>alignof</code> /{' '}
                <code>alignas</code> to core keywords). In Rust, <code>std::mem::align_of::&lt;T&gt;()</code> and{' '}
                <code>#[repr(align(64))]</code> enforce the same power-of-two invariants.
              </Callout>
            </>
          ),
        },
        {
          id: 'packed-abi-traps-and-false-sharing',
          title: 'Two Costly Extremes: __attribute__((packed)) UB vs. 64B False Sharing',
          subtitle: 'Stripping padding carelessly triggers unaligned pointer UB; packing hot atomics together triggers MESI cache-line ping-pong.',
          tag: 'Deep Trade-Offs',
          fragments: 1,
          takeaway: 'Never take &s.field on a packed struct (use memcpy or ptr::read_unaligned), and isolate contended per-core atomics onto distinct 64-byte cache lines.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Trap 1: __attribute__((packed)) / #[repr(packed)]
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li>Forces <code>alignof(S) = 1</code> and eliminates padding—even when misaligned!</li>
                      <li><strong>The Trap:</strong> Passing <code>&amp;pkt.seq_id</code> to a function expecting <code>uint64_t*</code> is <strong>Undefined Behavior</strong> in both C and Rust (<code>E0793</code> borrow error in modern Rust!).</li>
                      <li>On strict-alignment architectures (SPARC, older ARM, or x86-64 AVX aligned loads), unaligned deref raises <code>SIGBUS</code>/<code>SIGSEGV</code>; atomics on unaligned addresses fail or tear across cache lines.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Trap 2: Cache-Line False Sharing (64B MESI)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li>CPUs transfer coherence ownership in <strong>64-byte cache lines</strong> (128B on Apple Silicon M-series), not individual 8-byte words.</li>
                      <li>Two threads incrementing adjacent <code>uint64_t counters[0]</code> and <code>counters[1]</code> bounce the same cache line between L1 caches via MESI Read-For-Ownership (RFO) messages (~40–100 ns/op vs ~1 ns local!).</li>
                      <li><strong>Fix:</strong> Pad each hot counter with <code>alignas(64)</code> (C/C++) or <code>#[repr(align(64))]</code> (Rust).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <MetricChart
                title="8-Thread Increment Throughput Impact (64B False Sharing vs. Padded)"
                defaultScale="log"
                items={[
                  {
                    label: 'Local register / uncontended L1',
                    sublabel: 'Private 64B cache line in Modified state',
                    value: 1,
                    displayValue: '~1.0 ns/op',
                    tone: 'ok',
                  },
                  {
                    label: 'alignas(64) per-thread counters',
                    sublabel: 'Zero RFO traffic across cores',
                    value: 1.5,
                    displayValue: '~1.5 ns/op',
                    tone: 'teal',
                  },
                  {
                    label: 'Adjacent atomic_u64[8] (False Sharing)',
                    sublabel: 'All 8 cores invalidate the same 64B line',
                    value: 75,
                    displayValue: '~75 ns/op (50x slower)',
                    tone: 'danger',
                  },
                ]}
                footnote="Illustrative multi-core MESI coherence penalty on x86-64/ARM64 SMP systems."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle tension: for cold/bulk data arrays, <strong>shrinking</strong> structs by sorting fields
                by descending alignment improves L1/L2 cache density; for hot multi-writer atomics, <strong>expanding</strong>{' '}
                each element to 64 bytes (or 128 bytes on Apple Silicon / paired prefetcher lines) prevents false sharing.
              </p>
              <Callout kind="pitfall" title="Rust #[repr(Rust)] vs #[repr(C)] ABI Stability">
                By default, Rust uses <code>#[repr(Rust)]</code>, which automatically reorders struct fields to minimize
                padding—and offers <strong>no ABI stability guarantee</strong> across compiler versions. Whenever a struct
                crosses FFI, shared memory, or disk/network boundaries, annotate it with <code>#[repr(C)]</code> and
                explicitly order fields from largest alignment to smallest.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'endianness-safe-serialization',
      number: '1.1.3',
      title: 'Host vs. Network Endianness & Zero-UB Serialization',
      depth: 'internals',
      summary:
        'Serialize and parse multi-byte wire protocols safely across little-endian and big-endian hosts using memcpy and Rust byte-array primitives without unaligned pointer casts or strict-aliasing violations.',
      prerequisites: ['Section 1.1.2 (Natural Alignment)'],
      terms: ['little-endian', 'big-endian', 'network byte order', 'memcpy', 'ntohl', 'from_be_bytes', 'ptr::read_unaligned'],
      slides: [
        {
          id: 'endianness-memcpy-serialization',
          title: 'Parsing Wire Buffers Without Unaligned or Strict-Aliasing Casts',
          subtitle: 'Why *(uint32_t*)(buf + 1) is double-UB in C—and why memcpy compiles to a single CPU instruction.',
          tag: 'Serialization Internals',
          takeaway: 'Never cast a raw uint8_t* wire buffer to uint32_t*; copy bytes via memcpy (or Rust u32::from_be_bytes) so LLVM emits one bswap/movbe instruction with zero UB.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
              <div style={{ minWidth: 0 }}>
                <CodeWalkthrough
                  title="C: UB Cast vs. Safe memcpy + be32toh"
                  filename="wire_parse.c"
                  language="c"
                  code={`#include <stdint.h>
#include <string.h>
#include <arpa/inet.h>

// BUG: Double UB (alignment + strict aliasing)!
uint32_t bad_read_u32(const uint8_t *p) {
    return ntohl(*(const uint32_t *)p);
}

// SAFE: Compiles to mov + bswap (or movbe) at -O2
uint32_t safe_read_be32(const uint8_t *p) {
    uint32_t net;
    memcpy(&net, p, sizeof(net));
    return ntohl(net);
}`}
                  steps={[
                    {
                      title: 'Why the direct pointer cast is illegal',
                      lines: [6, 7],
                      tag: 'Double UB',
                      explanation:
                        'If p is at an odd byte offset (e.g., frame header + 1), dereferencing (const uint32_t *)p violates alignment UB AND violates C strict aliasing rules (reading uint8_t storage through a uint32_t lvalue).',
                    },
                    {
                      title: 'Why memcpy + ntohl is zero-cost and legal',
                      lines: [11, 12, 13, 14],
                      tag: 'Optimal ASM',
                      explanation:
                        'memcpy copies raw bytes into an aligned stack/register temporary without aliasing violation. Clang/GCC recognize fixed-size memcpy + ntohl and optimize out the call completely into `mov eax, [rdi]; bswap eax`.',
                    },
                  ]}
                />
              </div>
              <div style={{ minWidth: 0 }}>
                <CodeWalkthrough
                  title="Rust: Slice Byte Constructors (Zero Unsafe)"
                  filename="wire_parse.rs"
                  language="rust"
                  code={`pub fn read_be_u32(buf: &[u8]) -> Option<u32> {
    let bytes: [u8; 4] = buf.get(..4)?.try_into().ok()?;
    Some(u32::from_be_bytes(bytes))
}

pub fn write_be_u64(out: &mut [u8], val: u64) -> Option<()> {
    let slot = out.get_mut(..8)?;
    slot.copy_from_slice(&val.to_be_bytes());
    Some(())
}`}
                  steps={[
                    {
                      title: 'Bounds-checked 4-byte array extraction',
                      lines: [1, 2],
                      tag: 'Safe Rust',
                      explanation:
                        'buf.get(..4)? checks length once without panicking; try_into() produces [u8; 4] with alignment 1.',
                    },
                    {
                      title: 'Explicit endian conversion',
                      lines: [3, 8],
                      tag: 'from_be_bytes',
                      explanation:
                        'u32::from_be_bytes and u64::to_be_bytes make wire endianness explicit in the type system and lower to a single bswap on x86-64 / rev on ARM64.',
                    },
                  ]}
                />
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                x86-64 and standard ARM64 Linux are <strong>little-endian</strong> (LSB at lowest byte address):{' '}
                <code>0x12345678</code> sits in memory as <code>78 56 34 12</code>. Network protocols (TCP/IP, DNS,
                PostgreSQL wire protocol) traditionally use <strong>big-endian</strong> (MSB first: <code>12 34 56 78</code>),
                while binary storage formats like Protobuf/SQLite/Cap&apos;n Proto specify fixed endianness explicitly.
              </p>
              <Callout kind="invariant" title="Checking Host Endianness at Compile Time">
                In C++20 use <code>std::endian::native == std::endian::little</code>; in Rust use{' '}
                <code>#[cfg(target_endian = &quot;little&quot;)]</code>; in Linux glibc <code>&lt;endian.h&gt;</code>{' '}
                provides <code>htobe64</code> / <code>be64toh</code> cleanly for 64-bit integers (which POSIX{' '}
                <code>htonl</code> lacks!).
              </Callout>
            </>
          ),
        },
        {
          id: 'check-va-alignment-endianness',
          title: 'Retrieval Check: Struct Padding, Tail Alignment & Safe Serialization',
          subtitle: 'Apply natural alignment rules and safe wire parsing to diagnose a real binary-protocol bug.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario={`struct Frame {\n    uint16_t magic;   // 2 B, align 2\n    uint64_t tx_id;   // 8 B, align 8\n    uint8_t  status;  // 1 B, align 1\n};`}
              prompt="On standard 64-bit Linux (SysV ABI), what is sizeof(struct Frame) and why is casting a raw network buffer `const struct Frame *f = (const struct Frame *)rx_buf` broken even if `rx_buf` matches the wire bytes?"
              options={[
                {
                  id: 'a',
                  label: 'sizeof is 11 B; the cast fails only because of big-endian byte order.',
                  detail: 'Ignores internal and tail padding added by the compiler.',
                },
                {
                  id: 'b',
                  label: 'sizeof is 24 B (6 B internal pad + 7 B tail pad); casting rx_buf causes UB via misalignment & strict aliasing and reads padding offsets instead of packed wire bytes.',
                  detail: '2B magic + 6B pad -> tx_id at +8 (8B) -> status at +16 (1B) -> 7B tail pad = 24B.',
                },
                {
                  id: 'c',
                  label: 'sizeof is 17 B (6 B internal pad, 0 B tail pad); casting works if rx_buf is heap-allocated.',
                  detail: 'Forgets that arrays require trailing alignment to alignof(Frame) = 8.',
                },
                {
                  id: 'd',
                  label: 'sizeof is 16 B because the C compiler automatically reorders fields by descending alignment.',
                  detail: 'C guarantees field order is preserved; only Rust #[repr(Rust)] reorders fields.',
                },
              ]}
              correctId="b"
              explanation="The C compiler preserves field order: magic occupies [0..2), 6 bytes of internal padding align tx_id to [8..16), status sits at [16..17), and 7 bytes of tail padding round sizeof(struct Frame) to 24 (a multiple of alignof = 8). Casting a raw network buffer directly violates strict aliasing, risks unaligned UB, and misaligns wire fields against compiler padding."
            />
          ),
          notes: (
            <p>
              To decode an 11-byte packed wire frame safely, always parse field-by-field with <code>memcpy</code> +{' '}
              <code>be16toh</code>/<code>be64toh</code> (or Rust <code>from_be_bytes</code>) into a naturally aligned
              in-memory struct.
            </p>
          ),
        },
      ],
    },
  ],
};
