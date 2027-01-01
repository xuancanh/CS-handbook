import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
} from '@/primitives';
import { MemoryArenaAlignmentLab } from './labs/MemoryArenaAlignmentLab';

function AllocatorTaxonomySvg() {
  return (
    <svg
      viewBox="0 0 820 196"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of General-Purpose malloc, Chained Bump Arena, Fixed-Size Intrusive Slab Pool, and Generational Handle Index Array"
    >
      {[
        {
          x: 12,
          w: 190,
          title: '1. Bump / Linear Arena',
          sub: 'ptr += aligned_size',
          allocCost: 'Alloc: ~2-4 CPU cycles',
          freeCost: 'Free: O(1) bulk reset',
          stability: 'Chained slabs = stable ptrs',
          tone: 'ok',
        },
        {
          x: 214,
          w: 190,
          title: '2. Fixed Slab / Pool',
          sub: 'Intrusive free-list',
          allocCost: 'Alloc: O(1) pop head',
          freeCost: 'Free: O(1) per-object!',
          stability: 'Zero fragmentation (same size)',
          tone: 'accent',
        },
        {
          x: 416,
          w: 190,
          title: '3. Generational Handles',
          sub: '{ idx: u32, gen: u32 }',
          allocCost: 'Survives Vec realloc!',
          freeCost: 'Free: bumps slot gen++',
          stability: 'Catches stale UAF / ABA',
          tone: 'purple',
        },
        {
          x: 618,
          w: 190,
          title: '4. General malloc()',
          sub: 'ptmalloc / jemalloc',
          allocCost: 'Size classes + thread caches',
          freeCost: 'Arbitrary sizes & lifetimes',
          stability: '8-16B metadata/fragment risk',
          tone: 'warn',
        },
      ].map((c) => {
        const bg = `var(--${c.tone}-soft)`;
        const bd = `var(--${c.tone})`;
        return (
          <g key={c.title}>
            <rect x={c.x} y="12" width={c.w} height="172" rx="8" fill="var(--bg-subtle)" stroke={bd} strokeWidth="1.6" />
            <rect x={c.x + 10} y="22" width={c.w - 20} height="28" rx="5" fill={bg} stroke={bd} />
            <text x={c.x + c.w / 2} y="40" textAnchor="middle" fontSize="10" fontWeight="700" fill={bd}>
              {c.title}
            </text>
            <text x={c.x + c.w / 2} y="72" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {c.sub}
            </text>
            <line x1={c.x + 14} y1="84" x2={c.x + c.w - 14} y2="84" stroke="var(--border)" />
            <text x={c.x + c.w / 2} y="106" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
              {c.allocCost}
            </text>
            <text x={c.x + c.w / 2} y="130" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
              {c.freeCost}
            </text>
            <text x={c.x + c.w / 2} y="156" textAnchor="middle" fontSize="8.5" fontWeight="650" fill={bd}>
              {c.stability}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const arenaAllocatorsLabTopic: Topic = {
  id: 'arena-slab-pool-allocators',
  number: '1.3',
  title: 'Custom Arena, Slab & Pool Allocators + Interactive Lab',
  summary:
    'Replace fragmented per-object malloc/free lifetimes with O(1) bump arenas, intrusive fixed-size slab pools, realloc-safe chained chunks, generational handle tables, and hands-on layout/slab simulation.',
  status: 'ready',
  sections: [
    {
      id: 'arena-slab-and-handle-stability',
      number: '1.3.1',
      title: 'Bump Arenas, Intrusive Slab Pools & Pointer vs. Handle Stability',
      depth: 'sota',
      summary:
        'Design production C and Rust arenas that eliminate pointer invalidation under growth, integrate with ASan manual poisoning, and replace raw pointers with generational indices.',
      prerequisites: ['Topic 1.1 (Alignment)', 'Topic 1.2 (UB, Provenance & ASan)'],
      terms: ['bump allocator', 'arena', 'slab pool', 'intrusive freelist', 'realloc invalidation', 'generational handle', 'bumpalo', 'SlotMap'],
      slides: [
        {
          id: 'why-arenas-and-slab-pools',
          title: 'Why Systems Engineers Replace malloc() with Arenas & Slab Pools',
          subtitle: 'Group allocations by lifetime instead of paying per-object bookkeeping, cache fragmentation, and recursive teardown.',
          tag: 'Allocator Design',
          fragments: 1,
          takeaway: 'An arena binds 10,000 objects to a single O(1) lifetime reset; an intrusive slab pool supports O(1) individual free() with zero per-object header overhead.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <AllocatorTaxonomySvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Bump Arena + Scratch Mark/Restore
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li>Ideal for HTTP request handlers, compiler ASTs, frame scratchpads, and query planners.</li>
                      <li><strong>Scratch Checkpoint:</strong> Save <code>size_t mark = arena-&gt;cursor;</code> before a nested pass and rewind <code>arena-&gt;cursor = mark;</code> afterward in 1 instruction!</li>
                      <li><strong>Contiguous Cache Locality:</strong> Nodes allocated together sit sequentially in the same 4 KiB pages and 64 B cache lines.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Intrusive Slab Pool (Fixed-Size O(1) Free)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <li>When objects of identical size (e.g., 64B TCP connection states) have mixed lifetimes, a bump arena cannot reclaim freed slots mid-slab.</li>
                      <li><strong>Intrusive Free-List:</strong> Store the <code>next_free</code> pointer directly inside the unused payload bytes of each freed slot (requires <code>slot_size &gt;= sizeof(void*)</code>).</li>
                      <li>Zero per-object header overhead, zero external fragmentation, deterministic ~3-ns alloc/free!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read the 4-allocator comparison diagram (left to right):</strong>
              </p>
              <ol>
                <li>
                  <strong>Column 1 (Bump / Linear Arena):</strong> Allocates by simply aligning and advancing a byte
                  cursor (<code>ptr += aligned_size</code>) inside pre-allocated slabs—costing ~2–4 CPU cycles with zero
                  per-object headers, freed all at once in <code>O(1)</code> when the request or pass finishes.
                </li>
                <li>
                  <strong>Column 2 (Fixed Slab / Pool):</strong> For objects of one identical size with staggered
                  lifetimes, freed slots store the <code>next_free</code> pointer directly inside their own unused bytes
                  (an <em>intrusive freelist</em>), giving <code>O(1)</code> individual <code>free()</code> with zero
                  fragmentation.
                </li>
                <li>
                  <strong>Column 3 (Generational Handles):</strong> Stores objects in a flat array and hands callers a{' '}
                  <code>{'{idx, gen}'}</code> pair instead of a raw pointer—surviving array <code>realloc()</code> moves
                  and catching stale-handle Use-After-Free whenever <code>gen</code> mismatches.
                </li>
                <li>
                  <strong>Column 4 (General <code>malloc()</code>):</strong> Handles arbitrary sizes and lifetimes via
                  size-classed bins and thread caches, paying 8–16 B metadata and fragmentation risk.
                </li>
              </ol>
              <p>
                Think in <strong>lifetimes</strong> rather than individual objects. In a typical RPC server or compiler,
                95% of allocations live only until the current request or translation unit finishes. Replacing 50,000{' '}
                <code>malloc()</code> + <code>free()</code> calls with a single thread-local bump arena shrinks allocator
                CPU time from ~15% of profile samples to near zero and eliminates heap fragmentation leaks.
              </p>
              <Callout kind="production" title="Don't Forget Destructors & ASan Poisoning">
                An <code>O(1)</code> arena reset skips per-element destructors (<code>Drop::drop</code> in Rust). If an
                arena holds objects owning kernel FDs or external <code>malloc</code> buffers, either forbid non-POD types
                in the arena (Rust&apos;s <code>std::mem::needs_drop::&lt;T&gt;()</code> check) or thread an explicit
                cleanup list. Always wrap reset/rewind with <code>ASAN_POISON_MEMORY_REGION</code> in debug builds!
              </Callout>
            </>
          ),
        },
        {
          id: 'realloc-invalidation-vs-handles-c-rust',
          title: 'The realloc() Pointer Invalidation Trap vs. Chained Slabs & Handles',
          subtitle: 'Why growing a single buffer with realloc() breaks every pointer—and how C and Rust solve it cleanly.',
          tag: 'C & Rust Implementation',
          takeaway: 'Never realloc() an arena whose raw pointers are held by callers; chain immutable slabs for pointer stability or hand out {index, generation} handles for reallocatable arrays.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
              <div style={{ minWidth: 0 }}>
                <CodeWalkthrough
                  title="C: Chained Bump Arena (Stable Pointers + ASan)"
                  filename="arena.c"
                  language="c"
                  code={`typedef struct Slab {
    struct Slab *next;
    size_t cap, used;
    alignas(16) uint8_t data[];
} Slab;

void *arena_alloc(Arena *a, size_t size, size_t align) {
    Slab *s = a->head;
    uintptr_t base = (uintptr_t)s->data;
    uintptr_t cur  = base + s->used;
    uintptr_t aln  = (cur + align - 1) & ~(align - 1);
    size_t new_used = (aln - base) + size;
    if (new_used > s->cap) {
        s = slab_new(max(a->default_cap, size + align));
        s->next = a->head; a->head = s; // Old slabs NEVER move!
        return arena_alloc(a, size, align);
    }
    s->used = new_used;
    ASAN_UNPOISON_MEMORY_REGION((void *)aln, size);
    return (void *)aln;
}`}
                  steps={[
                    {
                      title: 'Bitwise alignment on actual virtual address',
                      lines: [9, 10, 11, 12],
                      tag: 'Alignment',
                      explanation:
                        'Aligning the virtual address base + s->used rather than just offset ensures alignments > 16B (e.g. 64B cache line) work if the slab base itself is aligned.',
                    },
                    {
                      title: 'Slab chaining preserves every old pointer',
                      lines: [13, 14, 15, 16],
                      tag: 'Pointer Stability',
                      explanation:
                        'If we called realloc() on a single buffer, moving the buffer would turn every caller pointer into UAF UB! Chaining a new Slab leaves all previous slabs pinned at fixed addresses.',
                    },
                    {
                      title: 'ASan manual unpoisoning',
                      lines: [19],
                      tag: 'Sanitizer Hygiene',
                      explanation:
                        'Slabs start poisoned via ASAN_POISON_MEMORY_REGION; unpoisoning exact [aln, aln + size) turns internal padding and unused tail into redzones that trap OOB writes.',
                    },
                  ]}
                />
              </div>
              <div style={{ minWidth: 0 }}>
                <CodeWalkthrough
                  title="Rust: Arena Lifetime ('a) vs. Generational Handle"
                  filename="arena_handles.rs"
                  language="rust"
                  code={`// Pattern A: Chained arena (e.g., bumpalo::Bump)
struct Node<'a> {
    val: u64,
    next: Option<&'a Cell<Option<&'a Node<'a>>>>,
}

// Pattern B: Reallocatable Vec + Generational Handle
#[derive(Clone, Copy, PartialEq, Eq)]
pub struct Handle { idx: u32, gen: u32 }

struct Slot<T> { gen: u32, val: Option<T> }
pub struct Pool<T>(Vec<Slot<T>>);

impl<T> Pool<T> {
    pub fn get(&self, h: Handle) -> Option<&T> {
        let slot = self.0.get(h.idx as usize)?;
        (slot.gen == h.gen).then_some(slot.val.as_ref()?)
    }
}`}
                  steps={[
                    {
                      title: 'Pattern A: Lifetime-checked cyclic/graph nodes',
                      lines: [2, 3, 4, 5],
                      tag: 'bumpalo / typed-arena',
                      explanation:
                        'All nodes share the invariant arena lifetime \'a. Rust guarantees no &\'a Node can outlive the Bump arena, enabling graphs/ASTs with zero Rc/Arc refcount overhead.',
                    },
                    {
                      title: 'Pattern B: Handle survives Vec::push reallocation',
                      lines: [8, 9, 11, 12],
                      tag: 'SlotMap / ECS',
                      explanation:
                        'Unlike raw pointers, a 64-bit Handle { idx, gen } stays valid when Vec<Slot<T>> reallocates! On removal, slot.gen increments so stale handles return None instead of UAF or ABA.',
                    },
                  ]}
                />
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the profound architectural split between <strong>pointer stability</strong> and{' '}
                <strong>index/handle stability</strong>:
              </p>
              <ul>
                <li>
                  If callers store <strong>raw pointers</strong> (<code>Node*</code> / <code>&amp;&apos;a Node</code>), you
                  MUST use <strong>non-moving chained slabs</strong> (or reserve a huge virtual region via{' '}
                  <code>mmap(PROT_NONE)</code> and commit pages incrementally via <code>mprotect</code>). Calling{' '}
                  <code>realloc()</code> on a live arena is catastrophic.
                </li>
                <li>
                  If callers store <strong>32-bit indices or 64-bit generational handles</strong> (<code>{'{idx, gen}'}</code>),
                  the backing store CAN freely <code>realloc()</code> / <code>Vec::reserve()</code> as a single contiguous
                  array—and 32-bit indices cut struct pointer memory in half on 64-bit CPUs!
                </li>
              </ul>
              <MetricChart
                title="Allocator Latency & Memory Overhead Comparison (1M 32-Byte Nodes)"
                defaultScale="log"
                items={[
                  { label: 'Chained Bump Arena', sublabel: '1M nodes, single O(1) teardown', value: 2, displayValue: '~1.5–2 ns/alloc', tone: 'ok' },
                  { label: 'Intrusive Slab Pool', sublabel: 'Supports O(1) per-node free', value: 3, displayValue: '~3 ns/alloc+free', tone: 'teal' },
                  { label: 'Thread-cached jemalloc/mimalloc', sublabel: 'General-purpose slab bins', value: 18, displayValue: '~15–25 ns/alloc', tone: 'accent' },
                  { label: 'Contended global glibc malloc', sublabel: 'Cross-thread free + arena lock', value: 95, displayValue: '~80–120 ns/op', tone: 'danger' },
                ]}
              />
            </>
          ),
        },
        {
          id: 'memory-arena-alignment-lab-slide',
          title: 'Interactive Lab: Struct Padding, False Sharing & Bump Arena Tracer',
          subtitle: 'Experiment with struct field ordering, __attribute__((packed)), 64B cache lines, chained arena slabs, and generational handle invalidation.',
          tag: 'Interactive Lab',
          visual: <MemoryArenaAlignmentLab />,
          notes: (
            <>
              <p>Use both tabs to build concrete intuition:</p>
              <ol>
                <li>
                  In <strong>Struct Padding &amp; Cache Lines</strong>, compare <em>Naive PacketHdr</em> (32 B) against{' '}
                  <em>Sorted PacketHdr</em> (16 B), then toggle <em>Packed: ON</em> to see misaligned multi-byte field
                  offsets flagged. Inspect <em>Cache-Line Padded Counters</em> to observe the 64-byte boundary.
                </li>
                <li>
                  In <strong>Bump Arena &amp; Generation Handles</strong>, mix 8B, 13B, and 16B allocations to watch
                  bitwise alignment padding inside Slab #0, overflow cleanly into Slab #1 without moving existing
                  allocations, and click <strong>Reset Arena</strong> to watch generational handles reject stale UAF reads.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-arena-realloc-and-handles',
          title: 'Retrieval Check: Arena Growth, realloc() & Stale Handles',
          subtitle: 'Diagnose why an arena-backed AST crashes after crossing its initial 64 KiB buffer.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An engineer writes a C bump allocator backed by a single malloc(65536) buffer. When used + size > cap, it doubles cap using realloc() and returns pointers into the resized buffer. Parsing small files works; parsing a 200 KB file segfaults inside AST traversal."
              prompt="What caused the crash, and which two architectural fixes solve it cleanly?"
              options={[
                {
                  id: 'a',
                  label: 'realloc() zero-initializes the upper half, erasing earlier AST nodes.',
                  detail: 'realloc() preserves existing bytes; it does not zero-erase them.',
                },
                {
                  id: 'b',
                  label: 'The bump cursor forgot tail padding on the whole arena.',
                  detail: 'Alignment padding only affects individual allocations, not crossing 64 KiB.',
                },
                {
                  id: 'c',
                  label: 'glibc realloc() returns NULL above 64 KiB unless MAP_HUGETLB is set.',
                  detail: 'realloc() supports multi-gigabyte allocations routinely.',
                },
                {
                  id: 'd',
                  label: 'When realloc() moves the buffer to a new virtual address, all AST pointers returned before the resize become dangling (UAF UB); fix it by either chaining non-moving slabs or returning stable {slab/slot index, gen} handles instead of raw pointers.',
                  detail: 'Chained slabs (or virtual-reserved mmap pages) preserve raw pointers; handles decouple logical IDs from physical addresses.',
                },
              ]}
              correctId="d"
              explanation="realloc() is permitted to allocate a brand-new virtual block, copy old bytes, and free the old block—immediately turning every previously returned raw AST pointer (like parent->left) into a dangling pointer. Either chain immutable slabs so existing allocations never move, or hand callers offset/generational handles relative to the base buffer."
            />
          ),
          notes: (
            <p>
              Another high-performance C/Linux variant is <strong>virtual memory reservation</strong>: call{' '}
              <code>mmap(NULL, 1 GiB, PROT_NONE, MAP_PRIVATE | MAP_ANONYMOUS, -1, 0)</code> once at startup (consumes 0
              physical RAM), and commit chunks with <code>mprotect(..., PROT_READ | PROT_WRITE)</code> as the bump pointer
              grows—giving contiguous virtual addresses AND permanent pointer stability!
            </p>
          ),
        },
      ],
    },
  ],
};
