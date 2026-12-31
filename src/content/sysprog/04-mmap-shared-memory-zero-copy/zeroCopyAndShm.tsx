import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
} from '@/primitives';
import { MmapZeroCopyRingLab } from './labs/MmapZeroCopyRingLab';

function KernelZeroCopySvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Kernel-space zero-copy pipeline showing splice moving struct page pointers from file page cache through a pipe ring buffer to a network socket without crossing into userspace"
    >
      <defs>
        <marker id="zcArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Userspace bar */}
      <rect x="16" y="12" width="788" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Userspace Control Plane (0 Payload Bytes Touch User RAM or L1d!)
      </text>
      <text x="410" y="48" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        splice(in_fd, &amp;off, pipe[1], NULL, 65536, SPLICE_F_MOVE) → splice(pipe[0], NULL, sock_fd, NULL, ...)
      </text>

      {/* Boundary */}
      <line x1="16" y1="74" x2="804" y2="74" stroke="var(--border-strong)" strokeDasharray="5 3" />
      <text x="410" y="70" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--ok)">
        KERNEL SPACE (RING 0) — POINTER HANDOFF ONLY
      </text>

      {/* File Page Cache */}
      <rect x="24" y="94" width="210" height="116" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="129" y="117" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        File Page Cache (in_fd)
      </text>
      <text x="129" y="138" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        struct page *p0, *p1 ...
      </text>
      <text x="129" y="158" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        NVMe DMA fills physical RAM
      </text>
      <text x="129" y="176" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        get_page(p0) bumps refcnt
      </text>

      {/* Pipe Buffer Ring */}
      <rect x="304" y="94" width="212" height="116" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="410" y="117" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Pipe Ring (pipe_buffer[])
      </text>
      <text x="410" y="138" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        buf[i] = &#123; page=p0, len=4096 &#125;
      </text>
      <text x="410" y="158" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        tee() duplicates pipe_buffer*
      </text>
      <text x="410" y="176" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        without consuming producer!
      </text>

      {/* Socket / Out FD */}
      <rect x="586" y="94" width="210" height="116" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="691" y="117" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Socket sk_buff / out_fd
      </text>
      <text x="691" y="138" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        skb_frag = &#123; page=p0 &#125;
      </text>
      <text x="691" y="158" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        NIC Scatter-Gather DMA reads
      </text>
      <text x="691" y="176" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        physical frame p0 directly
      </text>

      <path d="M 234 152 L 302 152" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#zcArrow)" />
      <path d="M 516 152 L 584 152" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#zcArrow)" />
    </svg>
  );
}

function SpscRingCacheLineSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Cache-line-padded SPSC ring buffer in MAP_SHARED memory showing tail on cache line 0, head on cache line 1, and power-of-two payload slots on cache line 2+"
    >
      <rect x="14" y="12" width="246" height="92" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="137" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Cache Line 0 (Bytes 0..63)
      </text>
      <text x="137" y="55" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        _Alignas(64) _Atomic uint64_t tail
      </text>
      <text x="137" y="75" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Written ONLY by Producer (release)
      </text>
      <text x="137" y="92" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        cached_head (producer local)
      </text>

      <rect x="287" y="12" width="246" height="92" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="410" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Cache Line 1 (Bytes 64..127)
      </text>
      <text x="410" y="55" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        _Alignas(64) _Atomic uint64_t head
      </text>
      <text x="410" y="75" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Written ONLY by Consumer (release)
      </text>
      <text x="410" y="92" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        cached_tail (consumer local)
      </text>

      <rect x="560" y="12" width="246" height="92" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="683" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Zero False Sharing!
      </text>
      <text x="683" y="56" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Producer &amp; Consumer never write
      </text>
      <text x="683" y="73" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        to the same 64B MESI cache line.
      </text>
      <text x="683" y="92" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Read cached_* first → reload on miss
      </text>

      {/* Ring Data Slots */}
      <rect x="14" y="122" width="792" height="82" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="142" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Cache Line 2+ (Bytes 128..): Power-of-2 Slots — slot_idx = monotonic_index &amp; (CAPACITY - 1)
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
        const x = 32 + idx * 96;
        const filled = idx >= 2 && idx <= 4;
        return (
          <g key={idx}>
            <rect
              x={x}
              y="153"
              width="86"
              height="38"
              rx="5"
              fill={filled ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
              stroke={filled ? 'var(--accent)' : 'var(--border-strong)'}
            />
            <text x={x + 43} y="169" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              slot[{idx}]
            </text>
            <text x={x + 43} y="183" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
              {idx === 2 ? 'HEAD (read)' : idx === 5 ? 'TAIL (write)' : filled ? 'Payload' : 'Free'}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const MEMFD_SEAL_CODE = `#define _GNU_SOURCE
#include <fcntl.h>
#include <sys/mman.h>
#include <unistd.h>

int create_sealed_shm_for_peer(const void *payload, size_t size) {
    // 1. Anonymous RAM-backed FD (never appears in /dev/shm!)
    int mfd = memfd_create("ipc_frame", MFD_CLOEXEC | MFD_ALLOW_SEALING);
    if (mfd < 0) return -1;

    if (ftruncate(mfd, (off_t)size) < 0) { close(mfd); return -1; }

    void *ptr = mmap(NULL, size, PROT_READ | PROT_WRITE, MAP_SHARED, mfd, 0);
    if (ptr == MAP_FAILED) { close(mfd); return -1; }
    __builtin_memcpy(ptr, payload, size);
    munmap(ptr, size); // Drop our writable mapping BEFORE F_SEAL_WRITE!

    // 2. Lock size + content + seals permanently before passing FD via SCM_RIGHTS
    int seals = F_SEAL_SHRINK | F_SEAL_GROW | F_SEAL_WRITE | F_SEAL_SEAL;
    if (fcntl(mfd, F_ADD_SEALS, seals) < 0) { close(mfd); return -1; }
    return mfd; // Untrusted peer can verify F_GET_SEALS, mmap PROT_READ, never SIGBUS!
}`;

const SPSC_RING_CODE = `#include <stdatomic.h>
#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

#define RING_CAP 1024u /* MUST be power of 2 */
#define RING_MASK (RING_CAP - 1u)

struct ShmSpscRing {
    _Alignas(64) _Atomic uint64_t tail; // Producer-owned (write)
    uint64_t cached_head;               // Producer private shadow
    _Alignas(64) _Atomic uint64_t head; // Consumer-owned (write)
    uint64_t cached_tail;               // Consumer private shadow
    _Alignas(64) uint64_t slots[RING_CAP];
};

bool spsc_push(struct ShmSpscRing *r, uint64_t val) {
    uint64_t t = atomic_load_explicit(&r->tail, memory_order_relaxed);
    if (t - r->cached_head == RING_CAP) {
        r->cached_head = atomic_load_explicit(&r->head, memory_order_acquire);
        if (t - r->cached_head == RING_CAP) return false; // Full
    }
    r->slots[t & RING_MASK] = val; // 1. Write payload BEFORE publishing tail
    atomic_store_explicit(&r->tail, t + 1, memory_order_release); // 2. Release fence
    return true;
}

bool spsc_pop(struct ShmSpscRing *r, uint64_t *out) {
    uint64_t h = atomic_load_explicit(&r->head, memory_order_relaxed);
    if (r->cached_tail == h) {
        r->cached_tail = atomic_load_explicit(&r->tail, memory_order_acquire); // 1. Acquire
        if (r->cached_tail == h) return false; // Empty
    }
    *out = r->slots[h & RING_MASK]; // 2. Read payload AFTER acquire
    atomic_store_explicit(&r->head, h + 1, memory_order_release); // 3. Release slot
    return true;
}`;

export const zeroCopyAndShmTopic: Topic = {
  id: 'zero-copy-memfd-spsc',
  number: '4.2',
  title: 'memfd Sealing, Kernel Zero-Copy & Lock-Free SPSC Rings',
  summary:
    'Replace /dev/shm cleanup hazards with sealed memfd_create regions, route data at wire speed with sendfile/splice/copy_file_range, and build cache-line-padded SPSC ring buffers.',
  status: 'ready',
  sections: [
    {
      id: 'shm-memfd-and-zero-copy-pipes',
      number: '4.2.1',
      title: 'shm_open vs. memfd_create Sealing & Kernel Zero-Copy Pipelines',
      depth: 'mechanism',
      summary:
        'Eliminate /dev/shm leaks and untrusted SIGBUS attacks using memfd_create + fcntl sealing, then compare sendfile, splice, tee, and copy_file_range.',
      terms: ['shm_open', 'memfd_create', 'F_ADD_SEALS', 'F_SEAL_SHRINK', 'F_SEAL_WRITE', 'sendfile', 'splice', 'tee', 'copy_file_range'],
      slides: [
        {
          id: 'shm-open-vs-memfd',
          title: 'Named Shared Memory (shm_open) vs. Anonymous memfd_create()',
          subtitle: 'POSIX shm_open leaves files in /dev/shm after SIGKILL; Linux memfd_create lives only as an FD.',
          tag: 'IPC Memory',
          fragments: 1,
          takeaway: 'Use memfd_create() + Unix SCM_RIGHTS FD passing whenever peers share a trust boundary or supervisor—no global path collisions or stale /dev/shm leaks.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title">POSIX shm_open(&quot;/name&quot;)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    <li>Creates a visible tmpfs file in <code>/dev/shm/name</code> shared by string name.</li>
                    <li>
                      <strong>Leak hazard:</strong> If the owner dies via <code>SIGKILL</code> or OOM before{' '}
                      <code>shm_unlink()</code>, the RAM stays pinned in <code>/dev/shm</code> forever!
                    </li>
                    <li>
                      <strong>Untrusted IPC trap:</strong> Any process with UID permissions can open the name or call{' '}
                      <code>ftruncate()</code> to trigger <code>SIGBUS</code> in peers.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title">Linux memfd_create(&quot;tag&quot;, flags)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    <li>Allocates an anonymous tmpfs inode with <strong>no filesystem path</strong>; reclaimed automatically when the last FD + <code>mmap</code> closes.</li>
                    <li>
                      Passed cleanly to unrelated processes via <code>AF_UNIX</code> <code>SCM_RIGHTS</code> or across{' '}
                      <code>execve()</code> (when <code>MFD_CLOEXEC</code> is omitted).
                    </li>
                    <li>Supports <code>MFD_ALLOW_SEALING</code> + <code>MFD_HUGETLB</code>.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['shm_open', 'shm_unlink', 'memfd_create', 'SCM_RIGHTS', 'MFD_CLOEXEC'],
          notes: (
            <p>
              Wayland compositors, Chromium/Electron IPC, and modern container runtimes migrated away from{' '}
              <code>shm_open()</code> to <code>memfd_create()</code> because an anonymous FD has capability-like
              scoping: only processes that receive the descriptor (or inherit it) can touch the memory, and crashes
              never orphan ghost files in <code>/dev/shm</code>.
            </p>
          ),
        },
        {
          id: 'memfd-sealing-walkthrough',
          title: 'File Sealing (F_ADD_SEALS): Securing Untrusted Shared Memory',
          subtitle: 'How a producer or consumer guarantees a peer can never shrink or mutate mapped pages mid-read.',
          tag: 'Security Invariant',
          visual: (
            <CodeWalkthrough
              title="Immutable Shared-Memory Snapshot via memfd_create + Seals"
              filename="sealed_ipc.c"
              language="c"
              code={MEMFD_SEAL_CODE}
              steps={[
                {
                  title: 'Create sealable memfd with MFD_CLOEXEC',
                  lines: [8],
                  tag: 'Allocation',
                  explanation:
                    'MFD_ALLOW_SEALING opts the inode into fcntl(F_ADD_SEALS). Without this flag, sealing returns EPERM. Always include MFD_CLOEXEC to prevent FD leaks.',
                },
                {
                  title: 'Size, populate, and unmap writable view',
                  lines: [11, 13, 15, 16],
                  tag: 'Prerequisite',
                  explanation:
                    'F_SEAL_WRITE fails with EBUSY if ANY process currently holds a writable shared mapping (PROT_WRITE | MAP_SHARED) on the inode. Unmap first!',
                },
                {
                  title: 'Apply irreversible kernel seals',
                  lines: [19, 20],
                  tag: 'Sealing',
                  explanation:
                    'F_SEAL_SHRINK blocks ftruncate() shrinking (killing SIGBUS attacks). F_SEAL_GROW locks size, F_SEAL_WRITE blocks all writes, and F_SEAL_SEAL freezes the seal mask itself.',
                },
              ]}
            />
          ),
          terms: ['F_ADD_SEALS', 'F_GET_SEALS', 'F_SEAL_SHRINK', 'F_SEAL_GROW', 'F_SEAL_WRITE', 'F_SEAL_SEAL'],
          notes: (
            <>
              <p>
                Upon receiving an FD over <code>AF_UNIX</code>, the recipient calls{' '}
                <code>fcntl(fd, F_GET_SEALS)</code> and verifies that at least{' '}
                <code>F_SEAL_SHRINK | F_SEAL_GROW | F_SEAL_WRITE</code> (or <code>F_SEAL_FUTURE_WRITE</code> for
                live-updating ring buffers where only the trusted writer retains a pre-existing writable mapping) are
                set <em>before</em> calling <code>mmap()</code>.
              </p>
              <Callout kind="invariant" title="TOCTOU Prevention">
                Notice the ordering: the recipient checks <code>F_GET_SEALS</code> <strong>after</strong>{' '}
                <code>F_SEAL_SEAL</code> is verified (or checks immutable seals) and <strong>before</strong> reading
                headers inside the mapped memory—preventing Time-of-Check to Time-of-Use race conditions.
              </Callout>
            </>
          ),
        },
        {
          id: 'kernel-zero-copy-pipelines',
          title: 'Zero-Copy Kernel Pipelines: sendfile, splice, tee & copy_file_range',
          subtitle: 'Move gigabytes between files, pipes, and sockets by passing struct page pointers inside Ring 0.',
          tag: 'Kernel Pipelines',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <KernelZeroCopySvg />
              <MetricChart
                title="CPU Byte Copies & Syscall Crossings per 1 GiB Transfer (Conceptual Cost Profile)"
                defaultScale="linear"
                items={[
                  {
                    label: 'read() + write()',
                    sublabel: '2 CPU copies (page cache ↔ user ↔ socket)',
                    value: 100,
                    displayValue: '2 CPU copies · High L1d thrash',
                    tone: 'danger',
                  },
                  {
                    label: 'mmap() + write()',
                    sublabel: '1 CPU copy + minor faults + TLB shootdown',
                    value: 58,
                    displayValue: '1 CPU copy · SIGBUS risk',
                    tone: 'warn',
                  },
                  {
                    label: 'sendfile() / splice()',
                    sublabel: '0 CPU copies (page pointers + NIC SG-DMA)',
                    value: 14,
                    displayValue: '0 CPU copies · ~7x less CPU',
                    tone: 'ok',
                  },
                  {
                    label: 'copy_file_range() reflink',
                    sublabel: 'Btrfs/XFS metadata CoW extent clone',
                    value: 4,
                    displayValue: '0 data I/O · O(extents)',
                    tone: 'teal',
                  },
                ]}
                footnote="Relative CPU cycle consumption for 1 GiB cached payload transfer on Linux x86-64 with NIC scatter-gather DMA enabled."
              />
            </div>
          ),
          terms: ['sendfile', 'splice', 'tee', 'copy_file_range', 'reflink', 'scatter-gather DMA'],
          notes: (
            <>
              <ul>
                <li>
                  <strong><code>sendfile(out_fd, in_fd, &amp;off, count)</code>:</strong> Moves data directly from an{' '}
                  <code>mmap</code>-capable file <code>in_fd</code> to a socket/file <code>out_fd</code> in one
                  syscall. Caveat: you cannot transform bytes (e.g., TLS encryption in userspace—though{' '}
                  <code>kTLS</code> enables kernel-offloaded TLS + <code>sendfile</code>!).
                </li>
                <li>
                  <strong><code>splice()</code> &amp; <code>tee()</code>:</strong> Generalized zero-copy requiring at
                  least one end to be a <strong>pipe</strong>. <code>splice()</code> transfers page references between
                  an FD and a pipe; <code>tee(fd_in, fd_out, len, 0)</code> duplicates pipe page references between two
                  pipes without consuming <code>fd_in</code> (ideal for fan-out logging!).
                </li>
                <li>
                  <strong><code>copy_file_range(fd_in, ..., fd_out, ...)</code>:</strong> Copies within the kernel and
                  automatically performs <strong>O(1) Copy-on-Write reflinks</strong> on Btrfs/XFS (or server-side
                  copies on NFSv4.2/SMB) when supported by the filesystem.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'shared-memory-spsc-ring',
      number: '4.2.2',
      title: 'Lock-Free SPSC Ring Buffers in Shared Memory',
      depth: 'internals',
      summary:
        'Design sub-microsecond IPC rings across processes using cache-line padding, monotonic wrap-around indexing, and C11 acquire/release fences.',
      terms: ['SPSC ring buffer', 'false sharing', 'alignas(64)', 'memory_order_acquire', 'memory_order_release', 'monotonic index'],
      slides: [
        {
          id: 'spsc-ring-layout',
          title: 'Cache-Line Isolation & Monotonic Wrap-Around Indexing',
          subtitle: 'Sharing a 64-byte cache line between producer tail and consumer head destroys multicore throughput.',
          tag: 'Cache Coherency',
          fragments: 1,
          takeaway: 'Pad head and tail onto separate 64-byte cache lines, keep power-of-two slots, and track monotonic uint64_t counters so (tail - head) distinguishes full from empty cleanly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SpscRingCacheLineSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title">Why Unpadded Rings Stall</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <code>head</code> (8 B) and <code>tail</code> (8 B) share one 64-byte cache line, every store by
                      Producer on Core A invalidates Consumer&apos;s L1d cache line on Core B via MESI RFO (Read For
                      Ownership)—turning 5 ns hits into 50–100 ns cross-core bounces.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title">Shadow Caching &amp; Power-of-2 Wrap</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Keep monotonic <code>uint64_t</code> indices (never wrap at <code>CAPACITY</code>; mask only
                      during slot lookup: <code>idx &amp; (CAP - 1)</code>). Cache the peer&apos;s index locally (
                      <code>cached_head</code> / <code>cached_tail</code>) so you only read the peer&apos;s atomic line
                      when your local view looks full or empty!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['false sharing', 'MESI', 'cache line', 'monotonic index', 'shadow caching'],
          notes: (
            <p>
              Note why 64-bit monotonic unsigned indices work even on wrap-around: with unsigned 64-bit arithmetic,{' '}
              <code>tail - head</code> yields exact occupancy up to <code>2^64 - 1</code> messages (at 1 billion
              messages/sec, <code>uint64_t</code> overflows in ~584 years!).
            </p>
          ),
        },
        {
          id: 'spsc-memory-ordering-code',
          title: 'Exact Acquire/Release Protocol in C11 / Rust Atomics',
          subtitle: 'Without release on producer tail and acquire on consumer tail, weak-memory CPUs (ARM64) read stale payload slots.',
          tag: 'Memory Ordering',
          visual: (
            <CodeWalkthrough
              title="Lock-Free Shared-Memory SPSC Ring (C11 stdatomic.h)"
              filename="shm_spsc.c"
              language="c"
              code={SPSC_RING_CODE}
              steps={[
                {
                  title: 'Isolate producer & consumer cache lines',
                  lines: [10, 11, 12, 13, 14],
                  tag: 'Layout',
                  explanation:
                    '_Alignas(64) puts tail+cached_head in CL 0, head+cached_tail in CL 1, and slots[] in CL 2+ (on Apple Silicon M-series, consider 128B L2 prefetcher lines).',
                },
                {
                  title: 'Producer checks shadow head, refreshes with acquire',
                  lines: [18, 19, 20, 21],
                  tag: 'Backpressure',
                  explanation:
                    'Producer loads its own tail relaxed (only it writes tail). Only if t - cached_head == RING_CAP does it pay an acquire load on consumer head.',
                },
                {
                  title: 'Write payload BEFORE release-storing tail',
                  lines: [23, 24],
                  tag: 'Happens-Before',
                  explanation:
                    'memory_order_release guarantees the write to slots[t & RING_MASK] cannot be reordered after the store to tail—critical on ARM64/RISC-V!',
                },
                {
                  title: 'Consumer acquire-loads tail BEFORE reading payload',
                  lines: [30, 31, 32, 34, 35],
                  tag: 'Happens-Before',
                  explanation:
                    'The acquire load on tail pairs with the producer release store, establishing a formal happens-before edge so slots[h & RING_MASK] is guaranteed visible.',
                },
              ]}
            />
          ),
          terms: ['memory_order_release', 'memory_order_acquire', 'memory_order_relaxed', 'happens-before'],
          notes: (
            <>
              <p>
                Notice we did <strong>not</strong> use heavyweight <code>memory_order_seq_cst</code> (which emits an{' '}
                <code>MFENCE</code> / <code>DMB ISH</code> full barrier on every push/pop). Acquire/release compiles to
                ordinary loads/stores on x86-64 (TSO) and lightweight <code>LDAR</code>/<code>STLR</code> instructions
                on ARM64.
              </p>
              <Callout kind="pitfall" title="Cross-Process Shared Atomics Invariant">
                Lock-free atomics across two processes in <code>mmap(MAP_SHARED)</code> work ONLY if{' '}
                <code>atomic_is_lock_free(&amp;r-&gt;tail)</code> is true (hardware atomic instructions, not hidden
                in-process mutexes!). Always assert <code>_Static_assert</code> or <code>atomic_is_lock_free</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-spsc-memfd',
          title: 'Retrieval Check: SPSC Ring Ordering & Cache-Line Contention',
          subtitle: 'Diagnose why an ARM64 shared-memory ring buffer corrupts payloads intermittently and stalls at 4M msgs/sec.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Two processes share an SPSC ring via memfd_create(). On x86-64 tests pass, but on ARM64 Graviton servers the consumer occasionally reads zeroed/stale bytes in slots[idx]. Meanwhile, profiling shows 60% L1d cache-miss stalls even though the ring is 50% full."
              prompt="Which diagnosis explains BOTH the ARM64 corruption and the cache-miss stalls?"
              options={[
                {
                  id: 'a',
                  label: 'memfd_create() does not support coherency across cores; you must call msync(MS_SYNC) after every spsc_push()',
                  detail: 'msync() flushes CPU L1 caches between cores',
                },
                {
                  id: 'b',
                  label: 'Power-of-2 bitmasking corrupts ARM64 pointers; switch to modulo (%) and use MAP_PRIVATE',
                  detail: 'Modulo avoids hardware reordering',
                },
                {
                  id: 'c',
                  label: 'Producer/consumer used memory_order_relaxed on tail/head (allowing ARM64 store/load reordering past payload writes), AND head/tail sit on the same cache line causing false sharing',
                  detail: 'x86-64 TSO hid the missing acquire/release barrier; shared cache lines cause MESI invalidation ping-pong',
                },
                {
                  id: 'd',
                  label: 'F_SEAL_SHRINK disabled hardware cache snooping between the two page tables',
                  detail: 'Sealing turns off MESI coherence',
                },
              ]}
              correctId="c"
              explanation="x86-64 Total Store Order (TSO) does not reorder normal stores past normal stores, masking missing acquire/release fences. On weakly ordered ARM64, memory_order_relaxed allows the CPU to publish tail before the payload store drains—causing the consumer to read stale slots! Simultaneously, placing head and tail in the same 64B (or 128B) cache line causes constant MESI RFO invalidations (false sharing)."
            />
          ),
          terms: ['ARM64', 'TSO', 'acquire/release', 'false sharing', 'memory_order_relaxed'],
          notes: (
            <p>
              This exact x86-to-ARM64 migration bug hit countless C++ and Rust IPC libraries during AWS Graviton and
              Apple Silicon transitions. Always test lock-free shared-memory algorithms under weak-memory simulators
              (e.g., Rust <code>loom</code>) or real ARM64 hardware.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-mmap-zerocopy-lab',
      number: '4.2.3',
      title: '2024–2026 SOTA, Production Diagnostics & Interactive Lab',
      depth: 'sota',
      summary:
        'Apply modern Linux hardening (MFD_NOEXEC_SEAL, F_SEAL_FUTURE_WRITE), remote process_madvise, io_uring zero-copy, and triage mmap/TLB bottlenecks in production.',
      terms: ['MFD_NOEXEC_SEAL', 'F_SEAL_FUTURE_WRITE', 'process_madvise', 'io_uring', 'smaps', 'dTLB-load-misses'],
      slides: [
        {
          id: 'sota-2024-2026-mmap',
          title: '2024–2026 SOTA & Staff Production Diagnostics',
          subtitle: 'Modern Linux sealing, remote memory hinting, zero-copy network TX, and exact RSS/TLB triage commands.',
          tag: 'SOTA & Triage',
          fragments: 1,
          takeaway: 'Combine MFD_NOEXEC_SEAL / F_SEAL_FUTURE_WRITE for secure IPC, registered io_uring buffers for async zero-copy, and /proc/<pid>/smaps + perf dTLB metrics for production debugging.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title">Verified Linux &amp; Userspace SOTA</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong><code>MFD_NOEXEC_SEAL</code> (Linux 6.3+):</strong> Creates a non-executable sealed{' '}
                      <code>memfd</code> in one syscall (enforcing W^X on anonymous IPC buffers).
                    </li>
                    <li>
                      <strong><code>F_SEAL_FUTURE_WRITE</code> (Linux 5.1+):</strong> Prevents <em>new</em> writable{' '}
                      <code>mmap</code>s or <code>write()</code>s while letting the trusted producer keep its existing
                      writable mapping—ideal for live ring producers!
                    </li>
                    <li>
                      <strong><code>process_madvise()</code> (Linux 5.10+):</strong> Allows a memory-manager daemon
                      (like Android <code>lmkd</code> or <code>systemd-oomd</code>) to apply <code>MADV_COLD</code> /{' '}
                      <code>MADV_PAGEOUT</code> to another process via <code>pidfd</code>.
                    </li>
                    <li>
                      <strong><code>io_uring</code> Zero-Copy:</strong> Pre-register shared buffers via{' '}
                      <code>io_uring_register_buffers()</code> and transmit with <code>IORING_OP_SEND_ZC</code>{' '}
                      (Linux 6.0+), avoiding per-I/O page pinning and CPU copies.
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title">Staff Production Triage Playbook</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>True RSS vs. Page-Cache Sharing:</strong> Run <code>pmap -XX &lt;pid&gt;</code> or read{' '}
                      <code>/proc/&lt;pid&gt;/smaps_rollup</code>. Inspect <code>Pss</code> (Proportional Set Size) vs.{' '}
                      <code>Rss</code> and <code>Shared_Clean</code> / <code>Private_Dirty</code>.
                    </li>
                    <li>
                      <strong>Spotting TLB Thrashing:</strong>{' '}
                      <code>perf stat -e dTLB-load-misses,page-faults -p &lt;pid&gt;</code> — high{' '}
                      <code>dTLB-load-misses</code> points to 4 KiB page fragmentation → switch hot pools to{' '}
                      <code>MADV_HUGETLB</code> (THP) or <code>MAP_HUGETLB</code>.
                    </li>
                    <li>
                      <strong>Tracking SIGBUS Origins:</strong> Catch <code>SA_SIGINFO</code> handler inspecting{' '}
                      <code>si-&gt;si_addr</code> and <code>si-&gt;si_code == BUS_ADRERR</code>, or inspect{' '}
                      <code>strace -e trace=mmap,ftruncate,munmap</code>.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['MFD_NOEXEC_SEAL', 'F_SEAL_FUTURE_WRITE', 'process_madvise', 'IORING_OP_SEND_ZC', 'smaps_rollup', 'Pss'],
          notes: (
            <p>
              When debugging apparent &quot;memory leaks&quot; in <code>mmap</code>-heavy databases (like LMDB or
              Prometheus TSDB), never panic at high <code>RSS</code> alone—check <code>/proc/&lt;pid&gt;/smaps_rollup</code>{' '}
              for <code>Shared_Clean</code> (reclaimable file-backed Page Cache) vs. <code>Anonymous</code> /{' '}
              <code>Private_Dirty</code> (actual unswappable process heap/CoW memory).
            </p>
          ),
        },
        {
          id: 'lab-mmap-zerocopy-spsc',
          title: 'Interactive Lab: Zero-Copy Pipelines, SIGBUS & SPSC Rings',
          subtitle: 'Step through read/write vs. splice, trigger SIGBUS via ftruncate(), and test cache-line-padded SPSC atomics.',
          tag: 'Interactive Lab',
          visual: <MmapZeroCopyRingLab />,
          terms: ['Zero-Copy Lab', 'SIGBUS', 'SPSC Ring', 'F_SEAL_SHRINK'],
          notes: (
            <p>
              Use both modes of the lab: first switch between <code>read/write</code>, <code>mmap+write</code>, and{' '}
              <code>splice</code> while truncating the backing file to observe why <code>mmap()</code> exposes{' '}
              <code>SIGBUS</code>; then switch to the SPSC Ring tab to step producer/consumer monotonic indices and
              test <code>F_SEAL_SHRINK</code> defense.
            </p>
          ),
        },
      ],
    },
  ],
};
