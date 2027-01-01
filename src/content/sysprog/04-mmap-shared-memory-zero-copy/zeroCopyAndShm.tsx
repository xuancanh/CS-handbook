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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                className="panel-box"
                style={{ borderLeft: '4px solid var(--accent)', background: 'var(--accent-soft)' }}
              >
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Vocabulary Primer: memfd_create() &amp; SCM_RIGHTS
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text)' }}>
                  <strong><code>memfd_create(name, flags)</code>:</strong> A Linux syscall that allocates an anonymous
                  RAM-backed file (tmpfs inode) returning a file descriptor with <em>no filesystem path</em>—the memory
                  is reclaimed automatically as soon as all FDs and <code>mmap()</code> views close.{' '}
                  <strong><code>SCM_RIGHTS</code>:</strong> A Unix domain socket (<code>AF_UNIX</code>) control-message
                  mechanism that duplicates an open file descriptor across unrelated processes safely in the kernel.
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      POSIX shm_open(&quot;/name&quot;)
                    </div>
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
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Linux memfd_create(&quot;tag&quot;, flags)
                    </div>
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
            </div>
          ),
          terms: ['shm_open', 'shm_unlink', 'memfd_create', 'SCM_RIGHTS', 'MFD_CLOEXEC'],
          notes: (
            <>
              <p>
                Compare the two columns side by side. Classic POSIX <code>shm_open(&quot;/name&quot;)</code> creates a
                real file inside <code>/dev/shm</code> so unrelated processes can look it up by string name. That global
                namespace causes two production headaches: first, if the creator crashes with <code>SIGKILL</code>{' '}
                before calling <code>shm_unlink()</code>, the shared memory stays leaked in RAM until manually deleted;
                second, any same-UID process can open that path and call <code>ftruncate()</code> to shrink it and crash
                peers with <code>SIGBUS</code>.
              </p>
              <p>
                Wayland compositors, Chromium/Electron IPC, and modern container runtimes migrated to{' '}
                <code>memfd_create()</code> because an anonymous FD acts like an unforgeable capability: only processes
                that explicitly receive the descriptor over an <code>AF_UNIX</code> socket via <code>SCM_RIGHTS</code>{' '}
                (or inherit it across fork/exec) can map the memory, and process crashes never orphan ghost files in{' '}
                <code>/dev/shm</code>.
              </p>
            </>
          ),
        },
        {
          id: 'memfd-sealing-walkthrough',
          title: 'File Sealing (F_ADD_SEALS): Securing Untrusted Shared Memory',
          subtitle: 'How a producer or consumer guarantees a peer can never shrink or mutate mapped pages mid-read.',
          tag: 'Security Invariant',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  On-Canvas Primer: fcntl(mfd, F_ADD_SEALS, mask) Flags
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.35rem 0.75rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <div style={{ minWidth: 0 }}>
                    <strong><code>F_ADD_SEALS</code>:</strong> Kernel <code>fcntl()</code> command that permanently locks selected permissions on a <code>memfd</code> inode (once set, a seal can never be removed).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong><code>F_SEAL_SHRINK</code> / <code>F_SEAL_GROW</code>:</strong> Forbids decreasing or increasing file size via <code>ftruncate()</code>—eliminating peer-induced <code>SIGBUS</code>.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong><code>F_SEAL_WRITE</code>:</strong> Rejects all <code>write()</code> and writable shared <code>mmap()</code> mutations (requires zero active writable mappings first).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong><code>F_SEAL_SEAL</code>:</strong> Freezes the seal bitmask itself so no peer can add new seals later (e.g., blocking an attacker from adding <code>F_SEAL_WRITE</code> against you).
                  </div>
                </div>
              </div>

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
            </div>
          ),
          terms: ['F_ADD_SEALS', 'F_GET_SEALS', 'F_SEAL_SHRINK', 'F_SEAL_GROW', 'F_SEAL_WRITE', 'F_SEAL_SEAL'],
          notes: (
            <>
              <p>
                Walk through <code>sealed_ipc.c</code> in order. First, line 8 passes <code>MFD_ALLOW_SEALING</code>{' '}
                because Linux disables sealing by default unless requested at creation time. Next, lines 11–16 size
                the anonymous file with <code>ftruncate()</code>, map it writable, copy the payload, and immediately{' '}
                <code>munmap()</code> the writable view—this step is mandatory because <code>F_SEAL_WRITE</code> returns{' '}
                <code>EBUSY</code> if any writable <code>MAP_SHARED</code> mapping still exists anywhere.
              </p>
              <p>
                Upon receiving the FD over <code>AF_UNIX</code>, the untrusted recipient calls{' '}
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <KernelZeroCopySvg />

              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Syscall Primer: sendfile(), splice(), tee(), copy_file_range() &amp; reflink
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.35rem 0.75rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <div style={{ minWidth: 0 }}>
                    <strong><code>sendfile(out_fd, in_fd, &amp;off, n)</code>:</strong> Streams bytes inside Ring 0 directly from a Page-Cache-backed file <code>in_fd</code> to a socket/file <code>out_fd</code> with zero userspace copies.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong><code>splice(in, &amp;off_in, out, &amp;off_out, n, flags)</code>:</strong> Moves kernel <code>struct page*</code> references between any FD and a Linux <strong>pipe</strong> (at least one FD must be a pipe).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong><code>tee(pipe_in, pipe_out, n, flags)</code>:</strong> Duplicates <code>pipe_buffer</code> page pointers between two pipes <em>without consuming</em> <code>pipe_in</code>—ideal for zero-copy fan-out logging.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong><code>copy_file_range()</code> &amp; <code>reflink</code>:</strong> Copies bytes between two regular files in kernel space; on XFS/Btrfs it creates an O(1) Copy-on-Write <strong>reflink</strong> sharing physical disk extents without copying data blocks.
                  </div>
                </div>
              </div>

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
              <p>
                Walk the pipeline diagram from top-to-bottom and then left-to-right. Look at the top gray box (
                <strong>Userspace Control Plane</strong>): your application merely issues syscalls with file descriptors
                and byte counts—zero payload bytes ever cross the dashed Ring 0 boundary into userspace RAM or pollute
                your CPU L1 data cache.
              </p>
              <p>
                Now trace the three green-arrowed boxes inside <strong>Kernel Space (Ring 0)</strong> left to right:
              </p>
              <ul>
                <li>
                  <strong>1. Left box — File Page Cache (<code>in_fd</code>):</strong> Storage DMA has already filled
                  physical RAM frames <code>p0, p1</code>. Instead of copying 4,096 bytes per page, the kernel simply
                  calls <code>get_page(p0)</code> to increment the physical frame&apos;s reference count.
                </li>
                <li>
                  <strong>2. Middle box — Pipe Ring (<code>pipe_buffer[]</code>):</strong> The first{' '}
                  <code>splice()</code> drops a lightweight descriptor <code>&#123; page=p0, len=4096 &#125;</code> into
                  the pipe&apos;s internal ring. If you need to send the same stream to two consumers (such as a socket
                  and an audit file), <code>tee()</code> clones those descriptor pointers into a second pipe without
                  consuming the first.
                </li>
                <li>
                  <strong>3. Right box — Socket <code>sk_buff / out_fd</code>:</strong> The second <code>splice()</code>{' '}
                  (or a single <code>sendfile()</code> skipping the pipe) attaches <code>p0</code> as an{' '}
                  <code>skb_frag</code> fragment. With scatter-gather DMA enabled, the network card (NIC) reads directly
                  from physical RAM frame <code>p0</code> onto the wire—achieving <strong>0 CPU byte copies</strong>.
                  (Note: userspace cannot inspect or encrypt bytes in flight unless kernel TLS, <code>kTLS</code>, handles
                  crypto in Ring 0.)
                </li>
              </ul>
              <p>
                Finally, look at the bottom bar of the chart: when copying between two regular files on the same
                filesystem, <code>copy_file_range()</code> avoids even disk reads/writes when the filesystem supports{' '}
                <strong>reflinks</strong> (XFS, Btrfs), cloning extent metadata in O(1) Copy-on-Write fashion.
              </p>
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
          id: 'spsc-problem-primer-worked-example',
          title: 'SPSC Ring Problem, Vocabulary & 8-Slot Worked Trace',
          subtitle: 'How two processes exchange millions of messages per second in MAP_SHARED memory without syscalls or mutexes.',
          tag: 'Problem & Primer',
          fragments: 1,
          takeaway: 'Using power-of-two capacity with monotonic uint64_t counters lets (tail - head) distinguish full from empty cleanly, while cache-line padding and shadow caching prevent MESI RFO stalls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                className="panel-box"
                style={{ borderLeft: '4px solid var(--accent)', background: 'var(--accent-soft)' }}
              >
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Motivating Problem: Why Pipes &amp; Mutexes Bottleneck High-Rate IPC
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text)' }}>
                  Sending 10 million small frames per second over a Unix pipe or socket requires 20 million syscall
                  crossings and kernel queue locks. Mapping one <code>memfd_create()</code> buffer with{' '}
                  <code>MAP_SHARED</code> between <strong>one producer</strong> and <strong>one consumer</strong>{' '}
                  (Single-Producer Single-Consumer, <strong>SPSC</strong>) turns IPC into plain memory stores and loads—if
                  you solve three hardware concurrency hazards first.
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      On-Canvas Vocabulary Primer
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <li>
                        <strong>False sharing:</strong> When Producer (Core A) writes <code>tail</code> and Consumer
                        (Core B) writes <code>head</code> inside the <em>same</em> 64-byte cache line, MESI coherence
                        bounces exclusive ownership (RFO) back and forth—stalling every store by 50–100 ns.
                      </li>
                      <li>
                        <strong>Shadow caching:</strong> Each side keeps a private non-atomic copy of the peer&apos;s
                        index (<code>cached_head</code> for producer, <code>cached_tail</code> for consumer) and only
                        reads the peer&apos;s real cache line when the local view appears full or empty.
                      </li>
                      <li>
                        <strong>Acquire / release ordering:</strong> <code>memory_order_release</code> ensures payload
                        writes finish <em>before</em> the new index becomes visible; <code>memory_order_acquire</code>{' '}
                        ensures the consumer reads the index <em>before</em> reading the payload slot.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Worked Example: 8-Slot Monotonic Wrap-Around (CAP = 8)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <div>
                        Mask = <code>CAP - 1 = 7</code> (binary <code>0b0111</code>). Suppose monotonic{' '}
                        <code>tail = 10</code> (<code>0b1010</code>) and <code>head = 7</code> (<code>0b0111</code>):
                      </div>
                      <div className="kv-list">
                        <div className="kv-row">
                          <span>Occupied count (<code>tail - head</code>):</span>
                          <strong className="mono">10 - 7 = 3 slots</strong>
                        </div>
                        <div className="kv-row">
                          <span>Next write slot (<code>tail &amp; 7</code>):</span>
                          <strong className="mono">10 &amp; 7 = 2</strong>
                        </div>
                        <div className="kv-row">
                          <span>Next read slot (<code>head &amp; 7</code>):</span>
                          <strong className="mono">7 &amp; 7 = 7</strong>
                        </div>
                        <div className="kv-row">
                          <span>Empty vs. Full invariant:</span>
                          <strong className="mono">empty: tail == head · full: tail - head == 8</strong>
                        </div>
                      </div>
                      <div>
                        Notice why all 8 slots are usable: because <code>tail</code> and <code>head</code> grow
                        monotonically instead of wrapping at 8, <code>tail == head</code> (diff 0) is uniquely empty and{' '}
                        <code>tail - head == 8</code> is uniquely full—no wasted sentinel slot!
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['SPSC', 'false sharing', 'shadow caching', 'acquire/release', 'monotonic index'],
          notes: (
            <>
              <p>
                Work through the 8-slot arithmetic on the right panel by hand before looking at C code. Why do systems
                engineers store <code>tail = 10</code> instead of resetting <code>tail</code> back to <code>2</code>?
                If indices wrapped at 8, then <code>tail == 2, head == 2</code> would be ambiguous: is the ring
                completely empty (0 items) or completely full (8 items)? Traditional ring buffers waste one slot (holding
                only 7 items in an 8-slot array) to break that tie.
              </p>
              <p>
                By letting <code>tail</code> and <code>head</code> grow monotonically as unsigned 64-bit integers and
                masking <em>only</em> when indexing the array (<code>10 &amp; 7 = 2</code>, <code>7 &amp; 7 = 7</code>),
                the difference <code>tail - head = 10 - 7 = 3</code> directly gives the exact occupancy from{' '}
                <code>0</code> (empty) all the way to <code>8</code> (full). Even if <code>uint64_t</code> eventually
                wraps modulo 2^64 (which takes ~584 years at 1 billion messages per second!), unsigned subtraction{' '}
                <code>tail - head</code> still produces the exact occupancy.
              </p>
            </>
          ),
        },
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
            <>
              <p>
                Walk the memory-layout diagram from top-left to bottom. Look at the blue box on the top-left:{' '}
                <strong>Cache Line 0 (Bytes 0..63)</strong> belongs exclusively to the Producer. It holds{' '}
                <code>_Alignas(64) _Atomic uint64_t tail</code> and the producer&apos;s private{' '}
                <code>cached_head</code>. Because the Consumer never writes to bytes 0..63, Core A keeps Cache Line 0 in
                Modified/Exclusive MESI state for fast local writes.
              </p>
              <p>
                Now move to the green box in the top-middle: <strong>Cache Line 1 (Bytes 64..127)</strong> belongs
                exclusively to the Consumer, holding <code>_Alignas(64) _Atomic uint64_t head</code> and the
                consumer&apos;s private <code>cached_tail</code>. As summarized in the purple{' '}
                <strong>Zero False Sharing!</strong> box on the top-right, Producer and Consumer only touch the
                peer&apos;s cache line when their private <code>cached_*</code> shadow indicates full or empty—dramatically
                cutting cross-core cache-coherency traffic during bursts.
              </p>
              <p>
                Finally, look across the bottom gray bar: <strong>Cache Line 2+ (Bytes 128..)</strong> holds the 8 power-of-two
                payload slots. Here <code>head &amp; 7 = 2</code> (<code>HEAD (read)</code>) and{' '}
                <code>tail &amp; 7 = 5</code> (<code>TAIL (write)</code>), so slots 2, 3, and 4 contain unread payloads
                while slots 5, 6, 7, 0, and 1 are free. On Apple Silicon M-series or Intel spatial-prefetcher cores,
                aligning to 128 bytes prevents adjacent-line prefetch false sharing too.
              </p>
            </>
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
                Step through <code>shm_spsc.c</code> line by line. Notice how each index uses the weakest safe memory
                ordering: when the Producer reads its own <code>tail</code> on line 18, it uses{' '}
                <code>memory_order_relaxed</code> because no other thread or process ever writes <code>tail</code>.
                Only when updating the shared publication point—line 24 (<code>tail</code>) and line 35 (<code>head</code>)—do
                we use <code>memory_order_release</code>, paired with <code>memory_order_acquire</code> when reading the
                peer&apos;s index on lines 20 and 31.
              </p>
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
              Apple Silicon transitions. Because x86-64&apos;s Total Store Order (TSO) hardware memory model already
              preserves store-store and load-load order, missing <code>acquire</code>/<code>release</code> barriers can
              go unnoticed for years until tested on weakly ordered ARM64 or RISC-V cores. Always test lock-free
              shared-memory algorithms under weak-memory model checkers (such as Rust <code>loom</code>) or real ARM64
              hardware.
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
            <>
              <p>
                Walk both cards from left to right. On the left, notice how modern Linux closes classic IPC and
                zero-copy gaps: <code>MFD_NOEXEC_SEAL</code> locks down Write-XOR-Execute on shared buffers from birth;{' '}
                <code>F_SEAL_FUTURE_WRITE</code> lets a trusted producer stream live SPSC ring updates while guaranteeing
                an untrusted consumer can never attach a writable mapping; <code>process_madvise()</code> lets fleet
                supervisors reclaim cold pages remotely; and <code>io_uring</code>&apos;s{' '}
                <code>IORING_OP_SEND_ZC</code> brings zero-copy transmission to asynchronous scatter-gather workloads.
              </p>
              <p>
                On the right, when debugging apparent &quot;memory leaks&quot; in <code>mmap</code>-heavy databases
                (like LMDB or Prometheus TSDB), never panic at high <code>Rss</code> alone—read{' '}
                <code>/proc/&lt;pid&gt;/smaps_rollup</code> and separate <code>Shared_Clean</code> (reclaimable
                file-backed Page Cache shared across processes) from <code>Private_Dirty</code> (actual unswappable
                process heap or Copy-on-Write pages). And if CPU profiling shows stalls inside memory loads, check{' '}
                <code>dTLB-load-misses</code> with <code>perf stat</code> before tuning hugepages.
              </p>
            </>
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
            <>
              <p>
                Explore both modes of this lab hands-on to verify every invariant from Chapter 4:
              </p>
              <ul>
                <li>
                  <strong>1. Zero-Copy &amp; SIGBUS tab:</strong> Switch between <code>Traditional read() + write()</code>,{' '}
                  <code>mmap() + write()</code>, and <code>sendfile() / splice()</code> and click{' '}
                  <strong>Step Pipeline</strong> to watch CPU copy counts drop from 2 → 1 → 0. Next, click{' '}
                  <code>ftruncate(fd, 8K)</code> to shrink the backing file from 4 pages to 2 pages, then click{' '}
                  <strong>Page #2</strong> or <strong>Page #3</strong> under <code>mmap()</code> to observe synchronous{' '}
                  <code>SIGBUS (BUS_ADRERR)</code>—and compare how <code>read()</code> and <code>splice()</code> avoid
                  that crash.
                </li>
                <li>
                  <strong>2. SPSC Ring &amp; memfd Seals tab:</strong> Enqueue and dequeue items to watch monotonic{' '}
                  <code>tail</code> and <code>head</code> wrap modulo 8 via <code>&amp; 7</code>, hit both the empty (
                  <code>tail == head</code>) and full (<code>tail - head == 8</code>) boundaries, toggle{' '}
                  <code>alignas(64)</code> padding to inspect false-sharing status, and test how{' '}
                  <code>F_SEAL_SHRINK</code> blocks an untrusted peer&apos;s <code>ftruncate(fd, 0)</code> attack.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
