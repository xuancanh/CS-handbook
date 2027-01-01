import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function SyscallVsUserAllocatorSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of naive mmap kernel system call allocation taking around 1800 nanoseconds versus user-space thread-local cache allocation taking around 15 nanoseconds"
    >
      {/* Left: Naive Kernel Syscall */}
      <rect x="14" y="10" width="386" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Naive brk / mmap Syscall Per Object (~1,800 ns)
      </text>
      <text x="30" y="50" fontSize="9.8" fill="var(--text-muted)">
        Every allocation crosses Ring 3 → Ring 0 kernel boundary
      </text>

      <rect x="30" y="66" width="110" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="85" y="85" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        User Thread
      </text>
      <text x="85" y="100" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        mmap(4 KiB)
      </text>

      <line x1="140" y1="88" x2="174" y2="88" stroke="var(--danger)" strokeWidth="2" />
      <polygon points="174,83 182,88 174,93" fill="var(--danger)" />

      <rect x="184" y="66" width="198" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="283" y="85" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Kernel Virtual Memory (VM) Lock
      </text>
      <text x="283" y="100" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        VMA lock + zero-fill + TLB flush
      </text>

      <rect x="30" y="126" width="352" height="62" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="206" y="146" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        120× slower + 4 KiB minimum granularity waste!
      </text>
      <text x="206" y="163" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        32 B node uses a full 4,096 B page (99.2% wasted!)
      </text>
      <text x="206" y="178" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        munmap() triggers cross-core TLB shootdowns
      </text>

      {/* Right: User-Space Allocator */}
      <rect x="420" y="10" width="386" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. User-Space Allocator Free List (~15 ns)
      </text>
      <text x="436" y="50" fontSize="9.8" fill="var(--text-muted)">
        Amortizes 1 kernel mmap over thousands of small objects
      </text>

      <rect x="436" y="66" width="160" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="516" y="85" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Thread Cache (tcache)
      </text>
      <text x="516" y="100" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        pop 32 B bin head (0 locks)
      </text>

      <line x1="596" y1="88" x2="630" y2="88" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="4 3" />
      <polygon points="630,83 638,88 630,93" fill="var(--accent)" />

      <rect x="640" y="66" width="150" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="715" y="85" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        2 MiB Arena Chunk
      </text>
      <text x="715" y="100" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        rare refill (1 per ~64k ops)
      </text>

      <rect x="436" y="126" width="354" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="146" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Zero syscalls on hot path · 15–25 CPU cycles
      </text>
      <text x="613" y="163" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Size-segregated slabs keep waste low &amp; L1/L2 hot
      </text>
      <text x="613" y="178" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Batch return idle slabs via madvise(MADV_DONTNEED)
      </text>
    </svg>
  );
}

function TieredAllocatorSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three-tier modern user-space allocator hierarchy from thread-local cache to arena slabs to operating system page heap"
    >
      <rect x="12" y="10" width="796" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Three-Tier Modern Allocator Hierarchy (ptmalloc2 / jemalloc / tcmalloc)
      </text>
      <text x="792" y="32" textAnchor="end" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Fast path avoids locks; slow path amortizes batching
      </text>

      {/* Tier 1 */}
      <rect x="28" y="50" width="222" height="126" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="139" y="71" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Tier 1: Thread Cache (tcache)
      </text>
      <text x="139" y="88" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ~12–20 ns · 0 atomic CAS
      </text>
      <rect x="44" y="100" width="190" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="139" y="118" textAnchor="middle" fontSize="9" fill="var(--text)">
        Thread-local / per-CPU (rseq) bins
      </text>
      <text x="139" y="134" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        class[0..N]: head → node → NULL
      </text>
      <text x="139" y="150" textAnchor="middle" fontSize="8.6" fill="var(--ok)">
        Handles ~98% of small alloc/free
      </text>

      <line x1="250" y1="113" x2="292" y2="113" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="292,108 300,113 292,118" fill="var(--accent)" />
      <text x="275" y="104" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        refill
      </text>

      {/* Tier 2 */}
      <rect x="302" y="50" width="224" height="126" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="414" y="71" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Tier 2: Sharded Arena / Slab
      </text>
      <text x="414" y="88" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ~60–140 ns · Fine bin lock / CAS
      </text>
      <rect x="318" y="100" width="192" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="414" y="118" textAnchor="middle" fontSize="9" fill="var(--text)">
        4 KiB–64 KiB homogeneous slabs
      </text>
      <text x="414" y="134" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Batch-transfers 32–64 objects
      </text>
      <text x="414" y="150" textAnchor="middle" fontSize="8.6" fill="var(--accent)">
        Sharded by CPU / NUMA node
      </text>

      <line x1="526" y1="113" x2="568" y2="113" stroke="var(--purple)" strokeWidth="2" />
      <polygon points="568,108 576,113 568,118" fill="var(--purple)" />
      <text x="551" y="104" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        purge
      </text>

      {/* Tier 3 */}
      <rect x="578" y="50" width="214" height="126" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="685" y="71" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        Tier 3: OS Page Heap
      </text>
      <text x="685" y="88" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ~1,500+ ns · Kernel syscall
      </text>
      <rect x="594" y="100" width="182" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="685" y="118" textAnchor="middle" fontSize="9" fill="var(--text)">
        Hugepage (2 MiB) / 4 KiB extents
      </text>
      <text x="685" y="134" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        mmap() / madvise(DONTNEED)
      </text>
      <text x="685" y="150" textAnchor="middle" fontSize="8.6" fill="var(--purple)">
        Decides RSS vs. syscall trade-off
      </text>
    </svg>
  );
}

function TriColorSafepointSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Tri-color mark-sweep invariant with write barrier and Time-to-Safepoint latency tail across worker threads"
    >
      {/* Left: Tri-Color Invariant */}
      <rect x="14" y="10" width="386" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Concurrent Tri-Color Invariant &amp; Write Barrier
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Mutator runs concurrently while GC scans object graph
      </text>

      <rect x="30" y="64" width="102" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--text)" strokeWidth="1.8" />
      <text x="81" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        BLACK
      </text>
      <text x="81" y="102" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Done; 0 Grey refs
      </text>

      <line x1="132" y1="91" x2="164" y2="91" stroke="var(--accent)" strokeWidth="1.8" />
      <polygon points="164,86 172,91 164,96" fill="var(--accent)" />

      <rect x="174" y="64" width="104" height="54" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="226" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        GREY
      </text>
      <text x="226" y="102" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Children pending
      </text>

      <line x1="278" y1="91" x2="306" y2="91" stroke="var(--text-muted)" strokeWidth="1.8" />
      <polygon points="306,86 314,91 306,96" fill="var(--text-muted)" />

      <rect x="316" y="64" width="70" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 3" strokeWidth="1.6" />
      <text x="351" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">
        WHITE
      </text>
      <text x="351" y="102" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Unvisited
      </text>

      <rect x="30" y="132" width="356" height="52" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="208" y="151" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        Write Barrier Rule: NEVER allow BLACK → WHITE directly!
      </text>
      <text x="208" y="168" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        On pointer write *black_slot = white_obj, barrier shades target GREY
      </text>

      {/* Right: Safepoint TTSP */}
      <rect x="420" y="10" width="386" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        B. Time-to-Safepoint (TTSP) Tail Trap
      </text>
      <text x="436" y="48" fontSize="9.2" fill="var(--text-muted)">
        Stop-The-World (STW) waits for the SLOWEST thread to poll
      </text>

      {/* Thread rows */}
      <text x="436" y="76" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        T0..T62
      </text>
      <rect x="498" y="62" width="44" height="18" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" />
      <rect x="544" y="62" width="244" height="18" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="3 2" />
      <text x="666" y="75" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        parked idle waiting on T63 (wasted!)
      </text>

      <text x="436" y="106" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        T63 (slow)
      </text>
      <rect x="498" y="92" width="210" height="18" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="603" y="105" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        uncounted loop / major fault
      </text>
      <rect x="710" y="92" width="78" height="18" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="749" y="105" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--purple)">
        GC STW
      </text>

      <line x1="498" y1="120" x2="710" y2="120" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="604" y="133" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        TTSP Wait = 14 ms (before GC even starts!)
      </text>

      <rect x="436" y="144" width="354" height="40" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="613" y="161" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--warn)">
        Total Pause = TTSP (14 ms) + GC Root Scan (0.8 ms)
      </text>
      <text x="613" y="175" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Fix: loop-strip mining safepoints + avoid mmap page faults
      </text>
    </svg>
  );
}

export const allocatorsAndGcCliffsTopic: Topic = {
  id: 'allocators-and-gc-cliffs',
  number: '4.1',
  title: 'User-Space Allocators & Garbage Collector Cliffs',
  summary:
    'Trace why user-space allocators replace expensive brk/mmap syscalls with segregated free lists and thread-local caches, compare ptmalloc2, jemalloc, tcmalloc, and mimalloc under cross-thread workloads, and diagnose managed runtime GC cliffs (Go GOGC/GOMEMLIMIT, JVM G1/ZGC).',
  status: 'ready',
  sections: [
    {
      id: 'syscall-avoidance-size-classes',
      number: '4.1.1',
      title: 'Why Naive Syscalls Fail: Free Lists, Fragmentation & Size Classes',
      depth: 'concept',
      summary:
        'Understand why per-object brk/mmap system calls destroy CPU throughput, derive internal and external fragmentation bounds for segregated size classes, and compare power-of-two vs. geometric spacing.',
      terms: [
        'Virtual Memory (VM)',
        'System Call (syscall)',
        'Translation Lookaside Buffer (TLB)',
        'Thread-Local Cache (tcache)',
        'Resident Set Size (RSS)',
        'Segregated Free List (SFL)',
      ],
      slides: [
        {
          id: 'why-naive-syscalls-kill-throughput',
          title: 'Basics: Why Per-Object brk / mmap Syscalls Destroy Throughput',
          subtitle:
            'Moving from kernel Virtual Memory (VM) system calls (syscalls) and Translation Lookaside Buffer (TLB) shootdowns to user-space Thread-Local Cache (tcache) free lists',
          tag: 'Concept · Syscall Avoidance',
          fragments: 2,
          takeaway:
            'User-space allocators turn a ~1,800 ns kernel syscall + page-table lock + TLB shootdown into a ~15 ns pointer pop inside a thread-local free list.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SyscallVsUserAllocatorSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. What Happens Inside a Naive mmap / munmap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every <code>mmap()</code> traps from user mode into the Operating System (OS) kernel, acquires the
                      process Virtual Memory Area (VMA) lock, reserves <code>4 KiB</code>-aligned virtual pages, triggers
                      a zero-fill page fault on first write, and on <code>munmap()</code> sends inter-processor
                      interrupts (TLB shootdowns) to flush stale translations across cores—costing{' '}
                      <code>1,500–3,000 ns</code> per cycle.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Worked Cost Example: 100k Requests Per Second (RPS)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Suppose an API handles <code>100,000 RPS</code> and allocates <code>20</code> small objects per
                      request (<code>2,000,000 allocs/s</code>). At <code>2,000 ns</code> per kernel{' '}
                      <code>mmap</code>/<code>munmap</code>, allocation alone burns <code>4.0 seconds/s</code> (4 full
                      CPU cores!) plus massive Resident Set Size (RSS) bloat. A user-space <code>tcache</code> at{' '}
                      <code>15 ns</code> uses just <code>30 ms/s</code> (<code>3%</code> of 1 core).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two panels in the diagram above: in <strong>Panel A</strong>, asking the Operating
                System (OS) kernel directly for every small object via <code>mmap()</code> traps across the Ring 3 →
                Ring 0 boundary, locks the process Virtual Memory Area (VMA) tree, zeroes a full <code>4,096 B</code>{' '}
                page (wasting 99.2% of memory for a 32-byte node), and triggers cross-core Translation Lookaside Buffer
                (TLB) shootdown interrupts when freed.
              </p>
              <p>
                In <strong>Panel B</strong>, a user-space allocator like <code>jemalloc</code> or <code>tcmalloc</code>{' '}
                calls <code>mmap()</code> once for a <code>2 MiB</code> arena chunk and slices it into size-segregated
                slabs cached per thread (<code>tcache</code>)—turning 2 million allocations/sec from 4 full CPU cores into
                3% of one core! Historically, early C allocators moved the single heap break via <code>brk()</code>/
                <code>sbrk()</code> behind one global lock; modern allocators use per-thread and per-CPU caches so
                threads rarely contend.
              </p>
            </>
          ),
        },
        {
          id: 'fragmentation-and-size-classes',
          title: 'Formal Theory: Internal vs. External Fragmentation & Size Classes',
          subtitle:
            'Bounding Resident Set Size (RSS) waste with Segregated Free Lists (SFL) and geometric size-class spacing across Central Processing Unit (CPU) workloads',
          tag: 'Mechanism · Formal Bounds',
          fragments: 2,
          takeaway:
            'Geometric size classes (e.g., 4 sub-classes per power-of-two doubling) give O(1) lookup while capping worst-case internal fragmentation at <= 20%.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Bounding Internal & External Fragmentation with Segregated Size Classes"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Internal Fragmentation (Rounding Waste Inside a Slot)',
                    tex: 'f_{\\text{int}} = \\frac{S_{\\text{class}} - S_{\\text{req}}}{S_{\\text{class}}}',
                    note: 'Unused trailing bytes between the requested size S_req and the fixed slab slot S_class.',
                  },
                  {
                    label: 'External Fragmentation (Holes Between Live Allocations)',
                    tex: 'f_{\\text{ext}} = 1 - \\frac{L_{\\max}}{F_{\\text{total}}}',
                    note: 'Fraction of free heap bytes F_total unusable for a contiguous request larger than the largest free block L_max.',
                  },
                  {
                    label: 'Geometric Size-Class Schedule (m Sub-Classes Per Doubling)',
                    tex: 'S_{k,j} = 2^k \\left(1 + \\frac{j}{m}\\right), \\quad j \\in \\{0, 1, \\dots, m-1\\}',
                    note: 'jemalloc and tcmalloc split each power-of-two octave [2^k, 2^{k+1}) into m=4 (or 8) evenly spaced classes.',
                  },
                  {
                    label: 'Worst-Case Internal Waste Bound (m = 4)',
                    tex: '\\max f_{\\text{int}} = \\frac{\\Delta S}{S_{k,0} + \\Delta S} = \\frac{1/m}{1 + 1/m} = \\frac{1}{m + 1} \\xrightarrow{m=4} 20\\%',
                    note: 'Unlike pure powers of two (worst-case 50% waste), m=4 sub-classes cap rounding waste at 20% with ~40 tiny lookup bins.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Worked Example: 20 B Request</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Allocating a <code>20 B</code> struct: a pure power-of-two allocator rounds up to <code>32 B</code>{' '}
                      (<code>12 / 32 = 37.5%</code> wasted). With <code>m = 4</code> sub-classes in{' '}
                      <code>[16, 32)</code> (<code>16, 20, 24, 28</code>), <code>20 B</code> hits an exact slot (
                      <code>0%</code> waste), and <code>21 B</code> rounds to <code>24 B</code> (<code>12.5%</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Why Homogeneous Slabs Beat Coalescing Free Lists
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Variable-size best-fit allocators need boundary tags (<code>8–16 B</code> per-object headers) and
                      tree searches, and still suffer severe external fragmentation. Grouping identical{' '}
                      <code>S_k</code> slots onto one <code>4 KiB</code>–<code>64 KiB</code> slab needs zero per-object
                      headers and maps <code>S_req → bin</code> in <code>O(1)</code> via bit-scan (<code>CLZ</code>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the classic Robson bound (1971): for arbitrary size sequences and non-moving allocators, worst-case
                external fragmentation can grow logarithmically with the ratio of largest-to-smallest object size (
                <code>Ω(log(M/m))</code>). Segregating small size classes onto fixed homogeneous pages prevents small
                short-lived allocations from fragmenting large multi-megabyte buffers!
              </p>
            </>
          ),
          references: [
            {
              label: 'Dynamic Storage Allocation: A Survey and Critical Review',
              authors: 'Wilson, P. R., Johnstone, M. S., Neely, M., & Boles, D.',
              venue: 'International Workshop on Memory Management (IWMM)',
              year: 1995,
            },
            {
              label: 'A Scalable Concurrent malloc(3) Implementation for FreeBSD',
              authors: 'Evans, J.',
              venue: 'BSDCan',
              year: 2006,
            },
          ],
        },
        {
          id: 'check-size-class-fragmentation',
          title: 'Retrieval Check: Size-Class Fragmentation & Syscall Cost',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'Geometric size classes with m=4 sub-classes per power-of-two doubling cap worst-case internal fragmentation at 1/(m+1) = 20% while eliminating boundary-tag searches.',
          visual: (
            <CheckQuestion
              scenario="A high-throughput telemetry collector allocates 80 million 68-byte event structs in RAM. Allocator A uses pure power-of-two size classes (64 B, 128 B, 256 B...), while Allocator B uses jemalloc-style geometric size classes with m = 4 sub-classes per doubling (64, 80, 96, 112, 128 B)."
              prompt="How much memory does Allocator A waste internally compared to Allocator B for those 68-byte objects (ignoring page metadata)?"
              options={[
                {
                  id: 'a',
                  label: 'Allocator A uses 64 B slots (truncating 4 B); Allocator B wastes 50%',
                  detail: 'Allocators round down to the nearest power of two.',
                },
                {
                  id: 'b',
                  label: 'Allocator A rounds 68 B → 128 B (46.9% internal waste); Allocator B rounds 68 B → 80 B (15.0% waste)',
                  detail: 'On 80M objects, Allocator B saves (128 − 80) × 80M ≈ 3.84 GB of RAM.',
                },
                {
                  id: 'c',
                  label: 'Both allocators suffer identical external fragmentation because 68 B is unaligned',
                  detail: 'Size-class segregation cannot reduce rounding waste below 50%.',
                },
                {
                  id: 'd',
                  label: 'Allocator B must call mmap() per 68 B object to achieve 15% waste',
                  detail: 'Sub-classes require kernel page alignment.',
                },
              ]}
              correctId="b"
              explanation="With pure powers of two, 68 B exceeds 64 B and falls into the 128 B bin, wasting (128 − 68)/128 = 46.875% internally. With m = 4 sub-classes per doubling, the [64, 128) octave has bins at 64, 80, 96, and 112 B, so 68 B fits in 80 B—only (80 − 68)/80 = 15.0% waste, saving ~3.84 GB across 80M objects."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the math step by step:</strong> With pure power-of-two bins (64 B, 128 B, 256 B), a{' '}
                <code>68 B</code> struct overflows the <code>64 B</code> bin and lands in <code>128 B</code>, leaving{' '}
                <code>128 − 68 = 60 B</code> unused per object (<code>60 / 128 = 46.9%</code> internal fragmentation).
              </p>
              <p>
                With <code>m = 4</code> geometric sub-classes inside the <code>[64, 128)</code> octave (spaced by{' '}
                <code>64 / 4 = 16 B</code>: <code>64, 80, 96, 112 B</code>), <code>68 B</code> fits inside{' '}
                <code>80 B</code>—wasting only <code>12 / 80 = 15.0%</code>, below the worst-case{' '}
                <code>1 / (m + 1) = 20%</code> bound and saving <code>3.84 GB</code> across 80M structs!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'ptmalloc-jemalloc-tcmalloc-internals',
      number: '4.1.2',
      title: 'Allocator Internals: ptmalloc2, jemalloc, tcmalloc & Cross-Thread Traps',
      depth: 'internals',
      summary:
        'Trace the three-tier Thread-Local Cache (tcache) → Arena Slab → OS Page Heap fast/slow paths, compare glibc ptmalloc2, jemalloc, tcmalloc, and mimalloc, and diagnose false sharing and cross-thread RSS bloat.',
      prerequisites: ['Section 4.1.1 (Segregated Size Classes)'],
      terms: [
        'Thread-Local Cache (tcache)',
        'GNU C Library (glibc) ptmalloc2',
        'MALLOC_ARENA_MAX',
        'jemalloc dirty_decay_ms',
        'Restartable Sequences (rseq)',
        'False Sharing',
      ],
      slides: [
        {
          id: 'tiered-allocator-tcache-arenas',
          title: 'Internals: Thread-Local Caches (tcache), Sharded Arenas & Page Heaps',
          subtitle:
            'How GNU C Library (glibc) ptmalloc2, jemalloc, and tcmalloc avoid Compare-And-Swap (CAS) atomics on the fast path while managing Non-Uniform Memory Access (NUMA), Operating System (OS) page heaps, and Resident Set Size (RSS)',
          tag: 'Internals · Allocator Hierarchy',
          fragments: 2,
          takeaway:
            'Modern allocators split allocation into a lock-free Thread-Local Cache (tcache) fast path (~15 ns), sharded slab arenas (~80 ns), and batched OS page reclamation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TieredAllocatorSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Thread-Local Caching Eliminates CAS</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Even an uncontended atomic <code>LOCK CMPXCHG</code> (CAS) costs <code>~6–10 ns</code>, and under
                      multi-core contention spikes past <code>100 ns</code>. Keeping a small per-thread singly-linked
                      freelist per size class lets <code>malloc(32)</code> pop 1 pointer in thread-local storage with{' '}
                      <strong>zero atomic instructions</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. The Hidden Price: Memory Hoarding &amp; Cross-Thread Frees
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Per-thread caches trade RAM for speed: 500 idle threads × <code>1 MiB</code> cached slabs ={' '}
                      <code>500 MiB</code> stranded RSS. Worse, if Thread A allocates and Thread B frees in a
                      producer-consumer pipeline, Thread B either locks A’s arena or hoards A’s pages in B’s cache!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 3 tiers in the diagram from left to right: <strong>Tier 1 (tcache)</strong> serves ~98%
                of allocations in <code>12–20 ns</code> by popping a thread-local linked list with zero locks or atomic
                Compare-And-Swap (CAS) instructions. When a bin runs empty, <strong>Tier 2 (Sharded Arena)</strong>{' '}
                acquires a fine-grained bin lock to transfer a batch of 32–64 slots in <code>~60–140 ns</code>. Only when
                arenas run out of slabs or purge idle memory does <strong>Tier 3 (OS Page Heap)</strong> issue{' '}
                <code>mmap()</code> or <code>madvise(MADV_DONTNEED)</code>.
              </p>
              <p>
                To cure the Tier 1 idle-memory bloat across 500+ threads, modern Google <code>tcmalloc</code> replaces{' '}
                <em>per-thread</em> caches with <em>per-CPU</em> caches using Linux{' '}
                <strong>Restartable Sequences (<code>rseq</code>)</strong>—keeping one freelist per physical CPU core
                (e.g., 64 cores instead of 2,000 goroutines/threads) and shrinking idle cache RAM by <code>30×</code>!
              </p>
            </>
          ),
        },
        {
          id: 'tcache-fastpath-and-remote-free-code',
          title: 'Fast-Path tcache Pop vs. Remote Cross-Thread Free Contention',
          subtitle:
            'Walking the C pointer mechanics of lock-free thread-local allocation and why producer-consumer queues blow up naive arenas',
          tag: 'Internals · C Fast Path',
          fragments: 0,
          takeaway:
            'Local tcache_alloc() is 3 instructions (read head, dereference next, store head); cross-thread free() forces remote arena locking or atomic MPSC queues.',
          visual: (
            <CodeWalkthrough
              title="Simplified Thread-Local Cache (tcache) & Remote Free Semantics"
              filename="tcache_allocator.c"
              language="c"
              code={`typedef struct FreeNode { struct FreeNode *next; } FreeNode;
__thread FreeNode *tcache_bins[NUM_CLASSES];
__thread uint16_t  tcache_counts[NUM_CLASSES];

void *fast_alloc(size_t size) {
    uint32_t cls = size_to_class(size);       // O(1) bit-scan lookup
    FreeNode *head = tcache_bins[cls];
    if (__builtin_expect(head != NULL, 1)) {
        tcache_bins[cls] = head->next;        // 0 atomics, 0 syscalls!
        tcache_counts[cls]--;
        return (void *)head;
    }
    return refill_from_arena(cls);            // Slow path: batch 32 slots
}

void fast_free(void *ptr, size_t size) {
    uint32_t cls = size_to_class(size);
    Arena *owner = ptr_to_slab_arena(ptr);    // Page-aligned bitmask lookup
    if (owner == my_thread_arena && tcache_counts[cls] < MAX_BIN) {
        FreeNode *node = (FreeNode *)ptr;
        node->next = tcache_bins[cls];
        tcache_bins[cls] = node;
        tcache_counts[cls]++;
        return;
    }
    remote_free_to_arena(owner, ptr, cls);    // Lock / atomic remote queue!
}`}
              steps={[
                {
                  title: 'O(1) Thread-Local Pop (Zero Atomics)',
                  lines: [5, 6, 7, 8, 9, 10, 11, 12],
                  tag: 'FAST PATH (~15 ns)',
                  explanation:
                    'When tcache_bins[cls] is non-empty, allocation simply reads the embedded freelist pointer inside the unused block itself—requiring zero locks, zero CAS instructions, and zero object headers.',
                },
                {
                  title: 'Batched Arena Slab Refill',
                  lines: [13],
                  tag: 'SLOW PATH (~90 ns)',
                  explanation:
                    'On an empty bin, refill_from_arena acquires one fine-grained bin lock (or pops a slab page) and moves 32–64 objects at once so the lock cost is amortized across 32 future allocations.',
                },
                {
                  title: 'Local Return vs. Cross-Thread Remote Free Trap',
                  lines: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26],
                  tag: 'REMOTE TRAP',
                  explanation:
                    'If a consumer thread frees memory allocated on another thread’s arena, returning it directly into the consumer’s tcache causes RSS blowup across arenas, while remote_free_to_arena incurs cross-core lock or atomic MPSC queue contention.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through lines 5–26 carefully: in <code>fast_alloc()</code> (lines 5–13), the hot path checks{' '}
                <code>tcache_bins[cls]</code>, pops <code>head = head-&gt;next</code> in ~3 machine instructions, and
                never touches a mutex or atomic instruction.
              </p>
              <p>
                Now look at <code>fast_free()</code> (line 18): <code>ptr_to_slab_arena(ptr)</code> aligns the pointer
                down to a slab boundary (e.g., <code>ptr &amp; ~(64 KiB - 1)</code> in <code>mimalloc</code>, or
                page-map radix lookup in <code>jemalloc</code>/<code>tcmalloc</code>) so <code>free(ptr)</code> locates
                its owning slab metadata in <code>O(1)</code> without storing an 8-byte header before every object. If
                the freeing thread differs from the allocating thread (producer-consumer pattern), line 26 routes the
                pointer back to the owner’s remote queue—avoiding unbounded per-thread RSS hoarding.
              </p>
            </>
          ),
          references: [
            {
              label: 'Hoard: A Scalable Memory Allocator for Multithreaded Applications',
              authors: 'Berger, E. D., McKinley, K. S., Blumofe, R. D., & Wilson, P. R.',
              venue: 'ACM ASPLOS',
              year: 2000,
            },
            {
              label: 'Mimalloc: Free List Sharding in Action',
              authors: 'Leijen, D., Zorn, B., & de Moura, L.',
              venue: 'Asian Symposium on Programming Languages and Systems (APLAS)',
              year: 2019,
            },
          ],
        },
        {
          id: 'ptmalloc-jemalloc-tcmalloc-mimalloc-tradeoffs',
          title: 'Trade-Offs: ptmalloc2 vs. jemalloc vs. tcmalloc / mimalloc',
          subtitle:
            'Comparing GNU C Library (glibc) MALLOC_ARENA_MAX RSS bloat, jemalloc decay-based purging + built-in profiling, tcmalloc per-CPU Restartable Sequences (rseq) + Transparent Huge Pages (THP), and 64 B false sharing',
          tag: 'Trade-Offs & SOTA · Allocator Comparison',
          fragments: 2,
          takeaway:
            'ptmalloc2 scales RSS linearly with thread arenas; jemalloc bounds RSS via time-decay madvise purging and built-in profiling; tcmalloc minimizes TLB misses via per-CPU rseq + hugepages.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Measured RSS Footprint on 64-Thread Producer-Consumer Microservice (Live Heap = 1.0 GiB)"
                defaultScale="linear"
                items={[
                  {
                    label: 'glibc ptmalloc2 (default)',
                    sublabel: 'Up to 8 × cores = 512 MiB–64 MiB arenas, lazy trim',
                    value: 3.4,
                    displayValue: '3.4 GiB RSS',
                    tone: 'danger',
                  },
                  {
                    label: 'glibc (MALLOC_ARENA_MAX=2)',
                    sublabel: 'Caps arena count (less RSS, higher lock contention)',
                    value: 1.5,
                    displayValue: '1.5 GiB RSS',
                    tone: 'warn',
                  },
                  {
                    label: 'jemalloc (dirty_decay_ms=1000)',
                    sublabel: 'Time-decay madvise(MADV_DONTNEED) + prof:true',
                    value: 1.18,
                    displayValue: '1.18 GiB RSS',
                    tone: 'ok',
                  },
                  {
                    label: 'tcmalloc / mimalloc',
                    sublabel: 'Per-CPU rseq / 64 KiB sharded slabs + hugepage pageheap',
                    value: 1.14,
                    displayValue: '1.14 GiB RSS',
                    tone: 'teal',
                  },
                ]}
                footnote="Illustrative 64-thread producer-consumer allocation profile showing Resident Set Size (RSS) amplification above 1.0 GiB live objects."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. glibc ptmalloc2 vs. jemalloc Decay &amp; Profiling</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>ptmalloc2</code> creates up to <code>8 × cores</code> arenas (<code>64 MiB</code> virtual
                      chunks each) and rarely returns fragmented arenas to Linux, causing multi-GiB RSS creep in
                      JVM/Python/C++ thread-heavy services unless capped via <code>MALLOC_ARENA_MAX=2</code>.{' '}
                      <code>jemalloc</code> uses smooth time-decay purging (<code>dirty_decay_ms</code> /{' '}
                      <code>muzzy_decay_ms</code>) plus built-in statistical heap profiling (<code>prof:true</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. tcmalloc (rseq + Hugepages), mimalloc &amp; False Sharing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Modern <code>tcmalloc</code> (Temeraire) pairs per-CPU <code>rseq</code> caches with a
                      hugepage-aware page heap (cutting Translation Lookaside Buffer (TLB) misses by 2×+), while{' '}
                      <code>mimalloc</code> shards freelists per <code>64 KiB</code> page for tight cache locality.
                      Watch out: if two threads allocate adjacent <code>32 B</code> structs from one slab and write
                      concurrently, they trigger <strong>false sharing</strong> on the same <code>64 B</code> cache line!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <Callout kind="pitfall" title="False Sharing & Cross-Thread Producer-Consumer Bloat">
                Even if a lock-free queue avoids mutexes, allocating <code>32 B</code> worker-state structs sequentially
                and handing odd/even items to different CPU cores places both items on the same <code>64 B</code> L1
                cache line—turning every write into a <code>40–80 ns</code> cache-coherence invalidation storm (exposed
                in <code>perf c2c</code> as high <code>HITM</code> loads). Pad shared per-thread objects to{' '}
                <code>alignas(64)</code>!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Beyond malloc efficiency to fleet efficiency: a hugepage-aware memory allocator',
              authors: 'Hunter, A. H., Kennelly, C., Turner, P., Gove, D., Moseley, T., & Ranganathan, P.',
              venue: 'USENIX OSDI (Google TCMalloc Temeraire)',
              year: 2021,
            },
          ],
        },
      ],
    },
    {
      id: 'gc-cliffs-and-barriers',
      number: '4.1.3',
      title: 'Managed Runtimes: Tri-Color GC, Safepoints, GOGC/GOMEMLIMIT & ZGC',
      depth: 'internals',
      summary:
        'Master tri-color concurrent mark-sweep, write/read barriers, Stop-The-World Time-to-Safepoint (TTSP) stalls, Go GOGC vs. GOMEMLIMIT Mark-Assist thrash cliffs, and 2024–2026 Generational ZGC vs. G1.',
      prerequisites: ['Section 4.1.2 (Allocator Internals)'],
      terms: [
        'Garbage Collector (GC)',
        'Stop-The-World (STW)',
        'Time-to-Safepoint (TTSP)',
        'Thread-Local Allocation Buffer (TLAB)',
        'Go GOGC / GOMEMLIMIT',
        'Generational ZGC / G1',
      ],
      slides: [
        {
          id: 'tricolor-gc-and-safepoint-ttsp',
          title: 'Managed Runtime Internals: Tri-Color Mark-Sweep & Safepoint Latency',
          subtitle:
            'How Thread-Local Allocation Buffers (TLABs), generational collection, concurrent write barriers, and Stop-The-World (STW) Time-to-Safepoint (TTSP) shape tail latency',
          tag: 'Internals · Tri-Color GC & Safepoints',
          fragments: 2,
          takeaway:
            'Bump-pointer TLAB allocation is even faster than tcache (~5 ns), but concurrent collectors rely on write/read barriers and safepoint polling where one lagging thread stalls the entire fleet.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TriColorSafepointSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Generational Hypothesis &amp; Bump-Pointer TLABs</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Most objects die young (<code>80–98%</code> within milliseconds). Java Virtual Machine (JVM) / V8
                      young generations hand each thread a contiguous Thread-Local Allocation Buffer (<code>TLAB</code>),
                      turning allocation into <code>ptr += size</code> (faster than free-list pops!), then compact only
                      the tiny surviving set.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Write Barriers &amp; The Time-to-Safepoint (TTSP) Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Concurrent markers enforce the tri-color invariant via a tiny <strong>write barrier</strong> on
                      pointer stores (marking overwritten or inserted edges Grey). Still, every thread must pause
                      briefly at a compiler-emitted <strong>safepoint</strong> for stack-root scanning: one thread
                      inside a long uncounted loop or page fault inflates <code>TTSP</code> for all 64 cores!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through Panels A and B of the diagram above: in <strong>Panel A (Tri-Color Invariant)</strong>,
                live objects start <strong>WHITE</strong> (unvisited), enter <strong>GREY</strong> when queued for
                scanning, and turn <strong>BLACK</strong> once all outgoing pointers are scanned. If application code
                mutates a BLACK object to point to a WHITE object while the collector runs concurrently, the GC could
                miss the WHITE object and free live memory—so a compiler-inserted <strong>write barrier</strong> shades
                that WHITE target GREY immediately.
              </p>
              <p>
                In <strong>Panel B (Time-to-Safepoint, TTSP)</strong>, even concurrent collectors must briefly pause all
                application threads to scan thread stacks. Because <code>T0..T62</code> wait idle until the single
                slowest thread <code>T63</code> reaches a safepoint poll, an uncounted loop or a major page fault on a{' '}
                <code>MappedByteBuffer</code> stalls all 64 cores for <code>14 ms</code> before GC work even begins!
              </p>
            </>
          ),
        },
        {
          id: 'gogc-gomemlimit-and-sota-zgc',
          title: 'GC Cliffs & SOTA: Go GOGC/GOMEMLIMIT vs. JVM G1 & Generational ZGC',
          subtitle:
            'Deriving the Go Garbage Collection (GC) allocation-rate thrashing cliff under Out-Of-Memory (OOM) caps and comparing 2024–2026 Java Development Kit (JDK) Generational Z Garbage Collector (ZGC) vs. Garbage-First (G1)',
          tag: 'Trade-Offs & 2024–2026 SOTA · Managed GC',
          fragments: 2,
          takeaway:
            'Clamping GOMEMLIMIT too close to live heap collapses GC headroom ΔH and forces Go Mark Assist mutator throttling; 2024–2026 Generational ZGC achieves sub-millisecond pauses via colored load barriers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Go GC Pacing & The GOMEMLIMIT Allocation-Rate Thrashing Cliff"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Go Soft-Cap Heap Target Equation',
                    tex: 'H_{\\text{target}} = \\min\\!\\left(H_{\\text{live}} \\cdot \\left(1 + \\frac{\\text{GOGC}}{100}\\right),\\; \\text{GOMEMLIMIT}\\right)',
                    note: 'With GOGC=100, Go targets 2× live heap unless constrained by GOMEMLIMIT (soft memory limit).',
                  },
                  {
                    label: 'GC Cycle Interval vs. Allocation Rate R_alloc',
                    tex: 'T_{\\text{cycle}} = \\frac{\\Delta H}{R_{\\text{alloc}}} = \\frac{H_{\\text{target}} - H_{\\text{live}}}{R_{\\text{alloc}}}',
                    note: 'When H_live rises toward GOMEMLIMIT, headroom ΔH → 0, driving cycle frequency 1/T_cycle → ∞.',
                  },
                  {
                    label: 'GC CPU Share & Mark-Assist Throttling',
                    tex: 'U_{\\text{GC}} \\approx \\frac{C_{\\text{mark}}(H_{\\text{live}})}{T_{\\text{cycle}}} \\propto \\frac{H_{\\text{live}} \\cdot R_{\\text{alloc}}}{\\text{GOMEMLIMIT} - H_{\\text{live}}}',
                    note: 'If background workers cannot finish marking before hitting H_target, Go forces allocating goroutines into Mark Assist—directly throttling request P99!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Go GOGC / GOMEMLIMIT Trap (Soft Limit ≠ Free RAM)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>GOMEMLIMIT</code> prevents container <code>OOM</code> kills, but setting it within{' '}
                      <code>&lt; 20%</code> of <code>H_live</code> creates a <strong>GC thrash cliff</strong>: Go runs
                      back-to-back cycles with minimal STW pause (<code>&lt; 0.5 ms</code>), yet steals{' '}
                      <code>50–80%</code> of request CPU in Mark Assist (Go 1.19–1.24 mitigates sudden spikes via a 50%
                      GC CPU cap, though extreme live-heap pressure still collapses throughput).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. 2024–2026 SOTA: JVM G1 vs. Generational ZGC
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>G1</code> optimizes throughput via regional STW evacuation pauses (typically{' '}
                      <code>5–50 ms</code>). <strong>Generational ZGC</strong> (JDK 21 JEP 439; default in JDK 23 JEP
                      474) splits young/old heaps using <strong>colored pointers &amp; load barriers</strong> so
                      compaction runs concurrently with mutators—holding STW pauses under <code>0.2 ms</code> even on{' '}
                      <code>100+ GiB</code> heaps at ~5–10% extra CPU/barrier cost.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the 3-step derivation above with concrete numbers: suppose <code>H_live = 1.5 GiB</code> and{' '}
                <code>GOMEMLIMIT = 3.6 GiB</code>. Normally <code>GOGC=100</code> gives <code>H_target = 3.0 GiB</code>{' '}
                (<code>1.5 GiB</code> headroom). When <code>H_live</code> climbs to <code>3.3 GiB</code>,{' '}
                <code>GOMEMLIMIT</code> clamps <code>H_target</code> to <code>3.6 GiB</code>, shrinking headroom{' '}
                <MathFormula tex="\Delta H" /> from <code>1.5 GiB</code> down to <code>0.3 GiB</code>—triggering GC
                cycles <code>5×</code> more often and forcing request goroutines into inline <strong>Mark Assist</strong>!
              </p>
              <p>
                In Go 1.24+ and recent runtime improvements, reducing small-object scanning overhead and capping sudden
                background spikes helps, yet no collector can beat the hyperbolic{' '}
                <MathFormula tex="1 / (\text{GOMEMLIMIT} - H_{\text{live}})" /> wall. Meanwhile, JVM{' '}
                <strong>Generational ZGC</strong> avoids multi-millisecond evacuation pauses via colored pointers and
                concurrent load barriers—holding pauses under <code>0.2 ms</code> at ~5–10% extra CPU cost.
              </p>
            </>
          ),
          references: [
            {
              label: 'A Guide to the Go Garbage Collector',
              authors: 'Knyszek, M. (Go Team)',
              venue: 'go.dev/doc/gc-guide',
              year: 2024,
            },
            {
              label: 'JEP 439 & JEP 474: Generational ZGC',
              authors: 'Karlsson, P. & Österlund, E. (OpenJDK)',
              venue: 'openjdk.org/jeps/474',
              year: 2024,
            },
          ],
        },
        {
          id: 'staff-allocator-gc-diagnostics',
          title: 'Staff/Principal Diagnostics: Allocator & GC CLI Playbook',
          subtitle:
            'Production Command-Line Interface (CLI) flags, Resident Set Size (RSS) vs. heap profiling, and Garbage Collection (GC) sizing math for Service Level Objective (SLO) protection',
          tag: 'Staff Application · Diagnostics & Sizing',
          fragments: 2,
          takeaway:
            'Never guess why RSS or P99 jumped: capture a statistical jemalloc/pprof allocation profile and read GC Mark-Assist / Safepoint logs before changing flags.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Native C/C++/Rust CLI Triage
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.38rem' }}>
                    <div>
                      <strong>Arena bloat check:</strong> Inspect <code>/proc/&lt;pid&gt;/smaps_rollup</code> for dozens
                      of <code>64 MiB</code> anonymous mappings; test <code>MALLOC_ARENA_MAX=2</code> or switch to{' '}
                      <code>jemalloc</code>.
                    </div>
                    <div>
                      <strong>Live heap profile:</strong> Run with{' '}
                      <code>MALLOC_CONF=&quot;prof:true,lg_prof_interval:30&quot;</code> and render flame graphs via{' '}
                      <code>jeprof --svg ./bin heap.*.heap</code>.
                    </div>
                    <div>
                      <strong>False sharing:</strong> Run <code>perf c2c record -F 60000 -p &lt;pid&gt;</code> and{' '}
                      <code>perf c2c report</code> to pinpoint <code>HITM</code> cache lines.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. Managed Runtime CLI &amp; Sizing Math
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.38rem' }}>
                    <div>
                      <strong>Go trace:</strong> <code>GODEBUG=gctrace=1</code> prints{' '}
                      <code>clock (STW + mark + assist)</code> and heap live goal; pair with{' '}
                      <code>go tool pprof -alloc_space</code> to find hot allocations.
                    </div>
                    <div>
                      <strong>JVM logs:</strong> Enable <code>-Xlog:gc*,safepoint:stdout</code> to separate{' '}
                      <code>TTSP</code> (&ldquo;Reaching safepoint&rdquo;) from actual GC pause work.
                    </div>
                    <div>
                      <strong>Headroom rule:</strong> Size <code>GOMEMLIMIT &ge; 1.4 &times; H_live</code> (or{' '}
                      <code>H_target &ge; H_live + R_alloc &times; T_cycle</code>) so Mark Assist stays near 0%.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Pair the native and managed CLI checklists side by side during live incidents: for C/C++/Rust services,
                always verify whether RSS growth comes from leaked objects or stranded <code>ptmalloc2</code> arenas (
                <code>/proc/&lt;pid&gt;/smaps_rollup</code> + <code>jeprof</code>); for Go/JVM services, inspect GC
                logs before tuning flags so you distinguish <code>TTSP</code> stalls from Mark Assist CPU throttling.
              </p>
              <Callout kind="production" title="Watch alloc_space vs. inuse_space in pprof">
                A Go or JVM service can have tiny <code>inuse_space</code> (say <code>150 MiB</code>) while thrashing
                P99 latency via huge <code>alloc_space</code> (<code>2 GiB/s</code> of short-lived JSON/protobuf
                buffers). Always inspect <code>-alloc_space</code> / <code>Allocation Flame Graphs</code> when GC CPU is
                high!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-gc-gomemlimit-cliff',
          title: 'Retrieval Check: Diagnosing a Go GOMEMLIMIT Latency Cliff',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.3',
          fragments: 0,
          takeaway:
            'When live heap approaches GOMEMLIMIT, STW pauses remain sub-millisecond while Mark Assist mutator throttling steals CPU and explodes request P99.',
          visual: (
            <CheckQuestion
              scenario="A Go microservice runs in a 4 GiB container with GOGC=100 and GOMEMLIMIT=3600MiB. After a cache feature raises steady-state live heap H_live from 1.5 GiB to 3.3 GiB at 400 MiB/s allocation rate, GODEBUG=gctrace=1 shows STW pauses are still 0.35 ms, yet request P99 jumped from 12 ms to 340 ms and CPU is 100%."
              prompt="Why did P99 explode by 28× even though Stop-The-World (STW) pauses stayed at 0.35 ms?"
              options={[
                {
                  id: 'a',
                  label: 'GOGC=100 doubled the heap to 6.6 GiB and forced Linux swap I/O',
                  detail: 'GOMEMLIMIT is ignored whenever GOGC=100 is set.',
                },
                {
                  id: 'b',
                  label: 'The Linux kernel killed worker threads via OOM and restarted them every 340 ms',
                  detail: 'GOMEMLIMIT is a hard kernel cgroup limit that sends SIGKILL.',
                },
                {
                  id: 'c',
                  label: 'Headroom (GOMEMLIMIT − H_live) collapsed to 300 MiB, causing continuous GC cycles and Mark Assist mutator throttling inside request goroutines',
                  detail: 'Allocating goroutines are forced to perform heap marking work inline (~300+ ms latency) instead of serving requests.',
                },
                {
                  id: 'd',
                  label: 'Tri-color write barriers caused 340 ms of L1d cache-line false sharing',
                  detail: 'Write barriers stall single pointer stores for hundreds of milliseconds.',
                },
              ]}
              correctId="c"
              explanation="GOMEMLIMIT clamps H_target down from 6.6 GiB to 3,600 MiB, leaving only 300 MiB of headroom above H_live = 3.3 GiB. At 400 MiB/s allocation rate, a new GC cycle must finish every ~0.75 seconds—forcing request goroutines into inline Mark Assist work whenever background markers fall behind. Raising container RAM / GOMEMLIMIT (e.g., >= 5 GiB) or cutting R_alloc restores P99 immediately."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walk through the pacing numbers:</strong> With <code>H_live = 3.3 GiB</code> and{' '}
                <code>GOMEMLIMIT = 3.6 GiB</code>, headroom <MathFormula tex="\Delta H" /> is just <code>300 MiB</code>.
                At <code>400 MiB/s</code> allocation rate, Go must complete a full heap mark every{' '}
                <code>300 / 400 = 0.75 s</code>—forcing request goroutines to pause and perform heap marking inline (
                <strong>Mark Assist</strong>) before they are allowed to allocate!
              </p>
              <p>
                This is why engineers looking only at sub-millisecond STW pauses (<code>0.35 ms</code>) miss the cliff:
                Mark Assist charges GC CPU directly onto request goroutines without raising STW pause metrics, ruling out
                Linux swap (Option A), OOM kills (Option B), and write-barrier cache misses (Option D).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
