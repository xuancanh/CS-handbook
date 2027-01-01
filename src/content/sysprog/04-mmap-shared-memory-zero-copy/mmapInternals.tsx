import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function MmapPageCacheSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of read/write copying bytes from kernel page cache to userspace buffer versus mmap aliasing userspace PTEs directly to kernel page cache frames"
    >
      <defs>
        <marker id="mmArrowBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="mmArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: read() / write() */}
      <rect x="12" y="10" width="386" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="205" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        1. Traditional read() / write() (CPU Byte Copy)
      </text>

      <rect x="32" y="48" width="346" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="205" y="69" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Userspace Heap Buffer (char buf[65536])
      </text>
      <text x="205" y="87" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Private physical RAM copy #2 (consumes extra RSS)
      </text>

      <line x1="26" y1="116" x2="384" y2="116" stroke="var(--border-strong)" strokeDasharray="5 3" />
      <text x="205" y="112" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--text-faint)">
        SYSCALL TRAP + copy_to_user() / copy_from_user()
      </text>

      <rect x="32" y="138" width="346" height="68" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="205" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Kernel Page Cache (struct address_space)
      </text>
      <text x="205" y="177" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Physical frames filled via NVMe/storage DMA
      </text>
      <text x="205" y="194" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Every read() copies 4 KiB pages into user buf
      </text>

      <path d="M 145 138 L 145 102" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#mmArrowBlue)" />
      <path d="M 265 100 L 265 136" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#mmArrowBlue)" />

      {/* Right: mmap() */}
      <rect x="422" y="10" width="386" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="615" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        2. mmap() Direct Page-Cache Alias (Zero Copy)
      </text>

      <rect x="442" y="48" width="346" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="615" y="69" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Userspace Virtual Range (vm_area_struct)
      </text>
      <text x="615" y="87" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Direct loads/stores (*ptr) at CPU cache speed
      </text>

      <line x1="436" y1="116" x2="794" y2="116" stroke="var(--border-strong)" strokeDasharray="5 3" />
      <text x="615" y="112" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--ok)">
        NO SYSCALL ON HIT · PTE POINTS TO SAME PFN
      </text>

      <rect x="442" y="138" width="346" height="68" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="615" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Same Kernel Page Cache Physical Frames
      </text>
      <text x="615" y="177" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        1st access minor-faults PTE → subsequent hits 0 syscalls
      </text>
      <text x="615" y="194" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        MAP_SHARED writes mutate page cache directly
      </text>

      <path d="M 615 100 L 615 136" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#mmArrowOk)" />
    </svg>
  );
}

const MSYNC_CODE = `#define _GNU_SOURCE
#include <fcntl.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include <sys/mman.h>
#include <unistd.h>

int write_durable_record(const char *path, const void *rec, size_t len) {
    int fd = open(path, O_RDWR | O_CREAT | O_CLOEXEC, 0644);
    if (fd < 0) return -1;

    // 1. Pre-allocate backing file size BEFORE mmap access (prevents SIGBUS!)
    if (ftruncate(fd, (off_t)len) < 0) { close(fd); return -1; }

    void *map = mmap(NULL, len, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);
    if (map == MAP_FAILED) { close(fd); return -1; }

    // 2. Advise sequential access & copy payload straight into Page Cache
    madvise(map, len, MADV_SEQUENTIAL);
    memcpy(map, rec, len);

    // 3. MS_SYNC blocks until dirty pages reach disk controller; MS_ASYNC only schedules!
    if (msync(map, len, MS_SYNC) < 0) { munmap(map, len); close(fd); return -1; }

    // 4. msync does NOT guarantee directory/inode metadata durability; fsync(fd) does!
    if (fsync(fd) < 0) { munmap(map, len); close(fd); return -1; }

    munmap(map, len);
    close(fd);
    return 0;
}`;

export const mmapInternalsTopic: Topic = {
  id: 'mmap-internals-sigbus-durability',
  number: '4.1',
  title: 'Memory-Mapped Files (mmap), SIGBUS & Durability',
  summary:
    'Map files and anonymous regions directly into virtual address space, derive the syscall-vs-fault crossover, prevent SIGBUS truncation crashes, and enforce msync + fsync durability.',
  status: 'ready',
  sections: [
    {
      id: 'mmap-copy-collapse-and-flags',
      number: '4.1.1',
      title: 'Why mmap Collapses Copies, Mapping Flags & Cost Model',
      depth: 'concept',
      summary:
        'See how mmap aliases userspace page-table entries to the kernel page cache, master MAP_SHARED vs. MAP_PRIVATE CoW and hugepages, and derive when mmap beats read/write.',
      prerequisites: ['Chapter 1 (Virtual Memory, Alignment)', 'Chapter 3 (File Descriptors, Page Cache)'],
      terms: ['mmap', 'MAP_SHARED', 'MAP_PRIVATE', 'Copy-on-Write', 'MAP_ANONYMOUS', 'MAP_POPULATE', 'MAP_HUGETLB', 'minor page fault'],
      slides: [
        {
          id: 'mmap-problem-vocab-primer',
          title: 'The Double-Copy Problem & Virtual-Memory Vocabulary',
          subtitle: 'Why does reading a 16 MiB file with read() touch memory twice, and how does mmap() eliminate that copy?',
          tag: 'Problem & Primer',
          fragments: 1,
          takeaway: 'Every byte read via read() travels from storage into the kernel Page Cache and is then copied again into a user buffer; mmap() skips the second copy by pointing your Page Table Entries directly at the Page Cache.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '4px solid var(--accent)',
                  background: 'var(--accent-soft)',
                }}
              >
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Motivating Problem: Why Does read() Touch a 16 MiB File Twice in RAM?
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text)' }}>
                  Suppose a database engine scans a 16 MiB index file using <code>read(fd, buf, 4096)</code>. Even when
                  the file is already cached in RAM, the kernel holds physical frames in the <strong>Page Cache</strong>{' '}
                  and must run 4,096 syscall traps plus CPU copy loops (<code>copy_to_user</code>) into your private
                  heap buffer <code>buf</code>—doubling physical RAM usage and thrashing L1/L2 CPU caches.{' '}
                  <code>mmap()</code> eliminates that second copy by letting your CPU load directly from the Page
                  Cache frames.
                </p>
              </div>

              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Kernel Structures: Page Cache, VMA &amp; PTE
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <li>
                        <strong>Kernel Page Cache (<code>struct address_space</code>):</strong> The kernel-managed pool
                        of 4 KiB physical RAM frames that caches file blocks read from NVMe/SSD so repeated reads avoid
                        disk I/O.
                      </li>
                      <li>
                        <strong>Virtual Memory Area (<code>VMA</code> / <code>vm_area_struct</code>):</strong> A kernel
                        bookkeeping record describing one contiguous virtual address range in a process (for example,
                        where an <code>mmap()</code> region starts, its length, permissions, and backing file).
                      </li>
                      <li>
                        <strong>Page Table Entry (<code>PTE</code>):</strong> The per-page hardware translation entry
                        that maps one virtual page address in your process to one physical frame number (<code>PFN</code>)
                        in RAM.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Hardware &amp; Fault Terms: copy_to_user, Minor Fault &amp; TLB
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <li>
                        <strong><code>copy_to_user</code>:</strong> The kernel helper invoked by <code>read()</code> to
                        copy bytes safely across the Ring 0 / Ring 3 privilege boundary from the Page Cache into your
                        userspace buffer.
                      </li>
                      <li>
                        <strong>Minor page fault:</strong> A fast (~1–2 μs) CPU trap on first access to a mapped page
                        whose frame is <em>already</em> in the Page Cache—the kernel simply wires the <code>PTE</code>{' '}
                        with zero disk I/O.
                      </li>
                      <li>
                        <strong>TLB &amp; TLB shootdown IPI:</strong> The <strong>Translation Lookaside Buffer</strong>{' '}
                        caches recent virtual-to-physical translations on each CPU core. When <code>munmap()</code>{' '}
                        removes a mapping, the kernel sends an Inter-Processor Interrupt (<strong>TLB shootdown IPI</strong>)
                        to flush stale TLB entries on other cores.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['struct address_space', 'PTE', 'vm_area_struct', 'minor page fault', 'copy_to_user', 'TLB shootdown IPI'],
          notes: (
            <>
              <p>
                Before tracing <code>mmap()</code>, make sure every term on this canvas feels concrete. When a process
                runs in userspace (Ring 3), it only ever sees <strong>virtual addresses</strong>. Hardware translation
                turns each 4 KiB virtual page into a physical RAM frame via a <strong>Page Table Entry (PTE)</strong>,
                and each CPU core keeps the hottest translations in its private <strong>TLB</strong> so memory loads
                do not walk four levels of page tables on every instruction.
              </p>
              <p>
                Meanwhile, the kernel keeps file contents in the <strong>Kernel Page Cache</strong> (organized per
                inode inside <code>struct address_space</code>). Classic <code>read()</code> leaves those physical
                frames invisible to your process and copies bytes out with <code>copy_to_user()</code>. By contrast,{' '}
                <code>mmap()</code> creates a <strong>VMA</strong> (<code>vm_area_struct</code>) and lazily fills your
                PTEs via <strong>minor page faults</strong> so your virtual addresses alias the exact same physical RAM
                frames as the Page Cache.
              </p>
            </>
          ),
        },
        {
          id: 'read-write-vs-mmap',
          title: 'First Principles: Collapsing the Userspace–Kernel Copy',
          subtitle: 'read() copies bytes out of the kernel page cache; mmap() lets the CPU load directly from those physical frames.',
          tag: 'Core Intuition',
          fragments: 1,
          takeaway: 'mmap() trades per-I/O syscall traps and CPU memcpy() overhead for virtual memory page-table setup and minor page faults.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MmapPageCacheSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title">Worked Example: 16 MiB Index Scan</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Using 4 KiB <code>read()</code> requires <strong>4,096 syscalls</strong> and copies 16 MiB
                      twice in memory (page cache → user buffer, polluting L1/L2 caches). Mapping 16 MiB with{' '}
                      <code>mmap()</code> aliases those 4,096 frames directly into your process address space.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Closing the FD After mmap()
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      <code>mmap()</code> increments the kernel <code>struct file</code> reference count inside the
                      VMA. Calling <code>close(fd)</code> immediately after <code>mmap()</code> is completely valid
                      and prevents FD leaks—the mapping stays alive until <code>munmap()</code> or process exit.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['mmap', 'page cache', 'copy_to_user', 'VMA'],
          notes: (
            <>
              <p>
                Walk the diagram from left to right. Start on the <strong>left panel</strong> (
                <code>1. Traditional read() / write()</code>): look at the bottom blue box representing the{' '}
                <strong>Kernel Page Cache</strong>, whose physical frames were filled from NVMe storage via DMA. When
                your program calls <code>read(fd, buf, 65536)</code>, execution traps across the dashed horizontal Ring
                0 / Ring 3 boundary and follows the upward blue arrow: the CPU runs <code>copy_to_user()</code> to copy
                every byte into the top box (<code>Userspace Heap Buffer</code>). Writing back follows the downward
                arrow via <code>copy_from_user()</code>. Two distinct copies of the same bytes now occupy physical RAM.
              </p>
              <p>
                Now move to the <strong>right panel</strong> (<code>2. mmap() Direct Page-Cache Alias</code>). Look at
                the bottom green box: those are the <em>exact same</em> Kernel Page Cache physical frames. Instead of
                allocating a second buffer, <code>mmap(NULL, len, PROT_READ, MAP_SHARED, fd, 0)</code> registers the
                top box (<code>Userspace Virtual Range</code>, backed by a <code>vm_area_struct</code>). On your first
                load from each 4 KiB page, a single fast minor page fault wires the PTE straight down the solid green
                arrow to the Page Cache PFN. Every subsequent load or store (<code>*ptr</code>) runs as a bare CPU
                memory instruction at L1/L2/L3 speed with zero syscalls.
              </p>
              <p>
                Notice the two concrete payoffs underneath: in the <strong>16 MiB Index Scan</strong> (16 MiB = 4,096 ×
                4 KiB pages), 4 KiB <code>read()</code> pays 4,096 Ring 3↔Ring 0 crossings plus 16 MiB of CPU copying,
                whereas <code>mmap()</code> aliases those 4,096 frames directly. And because the VMA holds its own
                reference on the kernel <code>struct file</code>, you can safely call <code>close(fd)</code> right
                after <code>mmap()</code> without tearing down the mapping.
              </p>
              <Callout kind="invariant" title="Page-Aligned Offset Rule">
                In POSIX/Linux, the <code>offset</code> argument to <code>mmap()</code> MUST be an exact multiple of{' '}
                <code>sysconf(_SC_PAGESIZE)</code> (4096 on x86-64, 4096 or 65536 on ARM64, 16384 on Apple Silicon).
                Passing a non-aligned offset fails with <code>EINVAL</code>; round down with{' '}
                <code>off &amp; ~(page_sz - 1)</code> and add the remainder to the returned pointer.
              </Callout>
            </>
          ),
        },
        {
          id: 'mmap-flags-semantics',
          title: 'Core Flags: MAP_SHARED vs. MAP_PRIVATE, Anonymous & Hugepages',
          subtitle: 'Choosing the wrong visibility or backing flag turns a shared buffer into private Copy-on-Write or exhausts TLB reach.',
          tag: 'Syscall ABI',
          fragments: 2,
          takeaway: 'Every mmap() call requires exactly one sharing mode (MAP_SHARED or MAP_PRIVATE) combined with optional allocation and TLB hints.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title">Sharing Visibility (Pick One)</div>
                  <div className="kv-list">
                    <div>
                      <strong className="mono" style={{ color: 'var(--ok)' }}>MAP_SHARED</strong>
                      <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                        Stores mutate the kernel Page Cache directly; visible immediately to other processes and
                        written back to disk. Required for IPC &amp; file persistence.
                      </div>
                    </div>
                    <div>
                      <strong className="mono" style={{ color: 'var(--accent)' }}>MAP_PRIVATE</strong>
                      <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                        Reads share the Page Cache, but the first write triggers <strong>Copy-on-Write (CoW)</strong>{' '}
                        into an anonymous private frame. Never reaches disk or peers.
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title">Backing &amp; Pre-Faulting</div>
                  <div className="kv-list">
                    <div>
                      <strong className="mono" style={{ color: 'var(--purple)' }}>MAP_ANONYMOUS</strong>
                      <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                        Zero-filled RAM not backed by any file (pass <code>fd = -1, offset = 0</code>). Used by{' '}
                        <code>malloc()</code> (glibc <code>MMAP_THRESHOLD</code> ≥ 128 KiB) and arena allocators.
                      </div>
                    </div>
                    <div>
                      <strong className="mono" style={{ color: 'var(--warn)' }}>MAP_POPULATE</strong>
                      <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                        Eagerly pre-faults PTEs (and triggers file read-ahead) inside <code>mmap()</code> so the hot
                        path never suffers page-fault latency spikes.
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                  <div className="panel-box-title">TLB &amp; Memory Guard Flags</div>
                  <div className="kv-list">
                    <div>
                      <strong className="mono" style={{ color: 'var(--teal)' }}>MAP_HUGETLB</strong>
                      <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                        Backs the mapping with 2 MiB (or 1 GiB) HugeTLB pages—cutting PTEs by 512× and eliminating
                        dTLB thrashing for multi-GB DB buffer pools (requires pre-reserved pool).
                      </div>
                    </div>
                    <div>
                      <strong className="mono">MAP_FIXED_NOREPLACE</strong>
                      <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                        Places mapping at exact <code>addr</code> or fails with <code>EEXIST</code> (unlike dangerous{' '}
                        <code>MAP_FIXED</code>, which silently unmaps existing stack/heap!).
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['MAP_SHARED', 'MAP_PRIVATE', 'MAP_ANONYMOUS', 'MAP_POPULATE', 'MAP_HUGETLB', 'MAP_FIXED_NOREPLACE'],
          notes: (
            <>
              <p>
                Every <code>mmap()</code> call begins with the two columns on the left. First pick the{' '}
                <strong>visibility mode</strong>: <code>MAP_SHARED</code> lets your stores directly update the shared
                Page Cache frames (essential for shared-memory IPC or persisting file edits), whereas{' '}
                <code>MAP_PRIVATE</code> keeps reads shared until your very first store, at which point a Copy-on-Write
                fault allocates a private RAM page so neither disk nor peer processes ever see your writes.
              </p>
              <p>
                A classic subtle bug is opening a file <code>O_RDONLY</code> and calling{' '}
                <code>mmap(..., PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0)</code>—this fails with{' '}
                <code>EACCES</code> because <code>MAP_SHARED</code> writes back to the file. Conversely,{' '}
                <code>MAP_PRIVATE</code> with <code>PROT_READ | PROT_WRITE</code> succeeds on an{' '}
                <code>O_RDONLY</code> FD because writes only copy into private anonymous RAM! Similarly, combining{' '}
                <code>MAP_ANONYMOUS | MAP_PRIVATE</code> gives allocators clean zero-filled memory, while adding{' '}
                <code>MAP_POPULATE</code> moves minor page-fault latency out of the request hot path and{' '}
                <code>MAP_HUGETLB</code> expands TLB coverage by 512× using 2 MiB pages.
              </p>
              <Callout kind="pitfall" title="Never Use Plain MAP_FIXED">
                Classic <code>MAP_FIXED</code> forcefully tears down whatever already lives at <code>addr</code> (even
                libc or thread stacks). On Linux 4.17+, always use <code>MAP_FIXED_NOREPLACE</code> so collisions
                return <code>EEXIST</code> instead of silent memory corruption.
              </Callout>
            </>
          ),
        },
        {
          id: 'mmap-cost-derivation',
          title: 'Formal Cost Model: Syscall Copy vs. Page Fault & TLB Shootdown',
          subtitle: 'mmap is NOT always faster than read()—derive the exact breakeven where TLB shootdowns dominate.',
          tag: 'Cost Model',
          takeaway: 'mmap wins on repeated/random in-memory reads over cached data; pread()/read() wins for one-shot small sequential reads or frequent short-lived mappings across many cores.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Amortized Per-Page Cost: read() vs. mmap() + munmap()"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Buffered read() cost for N bytes (B-byte buffer)',
                    tex: 'C_{\\text{read}}(N) \\approx \\left\\lceil \\frac{N}{B} \\right\\rceil T_{\\text{sys}} + N \\cdot c_{\\text{copy}}',
                    note: 'Every syscall pays trap overhead T_sys (~100-300 ns), plus linear copy_to_user cost c_copy (~0.05-0.1 ns/byte).',
                  },
                  {
                    label: '2. mmap() + k accesses + munmap() cost over P = N / 4096 pages',
                    tex: 'C_{\\text{mmap}}(N, k) \\approx T_{\\text{mmap}} + P \\cdot T_{\\text{minor\\_fault}} + T_{\\text{munmap}} + P_{\\text{cores}} \\cdot T_{\\text{TLB\\_IPI}} + k \\cdot T_{\\text{L1/TLB}}',
                    note: 'First touch per 4 KiB page pays T_minor_fault (~1-2 us). Tear-down pays T_munmap plus cross-core TLB shootdown IPIs across P_cores cores.',
                  },
                  {
                    label: '3. Crossover Criterion (Amortized Reuse k >> 1)',
                    tex: 'k \\cdot \\left(T_{\\text{sys}} + B_{\\text{item}} c_{\\text{copy}}\\right) > T_{\\text{mmap}} + P \\cdot T_{\\text{minor\\_fault}} + T_{\\text{munmap}} + P_{\\text{cores}} \\cdot T_{\\text{TLB\\_IPI}}',
                    note: 'mmap() wins once repeated k probes amortize initial page faults and TLB tear-down against repeated pread() syscalls.',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Inline Variable Definitions (All Symbols)
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.3rem 0.6rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    <div style={{ minWidth: 0 }}><MathFormula tex="N" />: total file/region bytes</div>
                    <div style={{ minWidth: 0 }}><MathFormula tex="B" />: user <code>read()</code> buffer bytes</div>
                    <div style={{ minWidth: 0 }}><MathFormula tex="T_{\text{sys}}" />: syscall trap (~200 ns)</div>
                    <div style={{ minWidth: 0 }}><MathFormula tex="c_{\text{copy}}" />: copy cost (~0.08 ns/B)</div>
                    <div style={{ minWidth: 0 }}><MathFormula tex="P" />: 4 KiB pages (<MathFormula tex="\lceil N/4096\rceil" />)</div>
                    <div style={{ minWidth: 0 }}><MathFormula tex="T_{\text{mmap}}" />: VMA setup (~0.5 μs)</div>
                    <div style={{ minWidth: 0 }}><MathFormula tex="T_{\text{minor\_fault}}" />: 1st-touch fault (~1.5 μs)</div>
                    <div style={{ minWidth: 0 }}><MathFormula tex="T_{\text{munmap}}" />: VMA teardown (~0.5 μs)</div>
                    <div style={{ minWidth: 0 }}><MathFormula tex="P_{\text{cores}}" />: CPU cores holding TLB</div>
                    <div style={{ minWidth: 0 }}><MathFormula tex="T_{\text{TLB\_IPI}}" />: shootdown IPI (~4 μs/core)</div>
                    <div style={{ minWidth: 0 }}><MathFormula tex="k" />: random/repeated probe count</div>
                    <div style={{ minWidth: 0 }}><MathFormula tex="T_{\text{L1/TLB}}" />: cached load (~2 ns)</div>
                    <div style={{ minWidth: 0 }}><MathFormula tex="B_{\text{item}}" />: bytes per probe (e.g. 64 B)</div>
                  </div>
                </div>

                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Small-Number Worked Calculation
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    <div>
                      <strong>Case A — 1-shot 4 KiB read (N = 4096, P = 1, P_cores = 4):</strong><br />
                      <code>read()</code>: <span className="mono">200 ns + 4096 × 0.08 ns ≈ 0.53 μs</span>.<br />
                      <code>mmap()+read+munmap()</code>: <span className="mono">0.5 + 1.5 + 0.5 + 4 × 4 = 18.5 μs</span> →{' '}
                      <strong style={{ color: 'var(--danger)' }}>read() is ~35× faster!</strong>
                    </div>
                    <div>
                      <strong>Case B — 10,000 random 64 B probes over 16 MiB (P = 4096, long-lived map):</strong><br />
                      10,000 <code>pread()</code> calls: <span className="mono">10,000 × (200 + 5.1) ns ≈ 2,051 μs</span>.<br />
                      Long-lived <code>mmap()</code> (faults amortized or pre-touched):{' '}
                      <span className="mono">10,000 × 2 ns = 20 μs</span> →{' '}
                      <strong style={{ color: 'var(--ok)' }}>mmap() is ~100× faster!</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['TLB shootdown', 'IPI', 'minor page fault', 'copy_to_user'],
          notes: (
            <>
              <p>
                Step through the derivation carefully and check the variable legend on the lower-left. Equation 1 models
                classic buffered I/O: you pay <MathFormula tex="\lceil N/B \rceil" /> syscall traps of cost{' '}
                <MathFormula tex="T_{\text{sys}}" /> plus linear memory copy work <MathFormula tex="N \cdot c_{\text{copy}}" />.
                Equation 2 models the full lifecycle of a mapped region: setting up the VMA (<MathFormula tex="T_{\text{mmap}}" />),
                paying one minor page fault (<MathFormula tex="T_{\text{minor\_fault}}" />) per touched 4 KiB page{' '}
                <MathFormula tex="P" />, tearing down the VMA (<MathFormula tex="T_{\text{munmap}}" />), sending
                cross-core TLB shootdown interrupts across <MathFormula tex="P_{\text{cores}}" /> active CPU cores, and
                finally executing <MathFormula tex="k" /> cached memory loads (<MathFormula tex="k \cdot T_{\text{L1/TLB}}" />).
              </p>
              <p>
                Now verify the two worked calculations on the lower-right with a calculator. For a{' '}
                <strong>one-shot 4 KiB file read</strong> (Case A), <code>read()</code> finishes in about{' '}
                <strong>0.53 μs</strong>, while mapping, faulting once, unmapping, and interrupting 4 cores to flush
                stale TLB entries burns <strong>18.5 μs</strong>—making <code>read()</code> roughly 35× faster! By
                contrast, when a long-lived database engine (such as LMDB, RocksDB read-only SSTables, or ClickHouse
                dictionaries) maps a 16 MiB index once and runs <strong>k = 10,000 random 64-byte binary-search probes</strong>{' '}
                (Case B), 10,000 <code>pread()</code> syscalls spend over <strong>2,051 μs</strong> trapping into Ring 0,
                whereas cached <code>mmap()</code> loads finish in ~<strong>20 μs</strong> once pages are faulted in.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sigbus-msync-madvise',
      number: '4.1.2',
      title: 'SIGBUS Truncation Traps, msync Durability & madvise',
      depth: 'internals',
      summary:
        'Trace the exact virtual-vs-file boundary that raises SIGBUS, avoid MS_ASYNC durability illusions, and distinguish MAP_SHARED vs. MAP_PRIVATE MADV_DONTNEED semantics.',
      terms: ['SIGBUS', 'BUS_ADRERR', 'ftruncate', 'msync', 'MS_SYNC', 'MS_ASYNC', 'madvise', 'MADV_DONTNEED', 'MADV_SEQUENTIAL', 'MADV_WILLNEED'],
      slides: [
        {
          id: 'sigbus-ftruncate-trace',
          title: 'The SIGBUS Boundary: When Backing Files Shrink Mid-Access',
          subtitle: 'Accessing unmapped virtual memory raises SIGSEGV; accessing a mapped page past EOF raises SIGBUS.',
          tag: 'Fault Mechanics',
          takeaway: 'Virtual pages >= round_up(file_size, PAGE_SIZE) belong to a valid VMA yet have no backing file blocks—touching them delivers synchronous SIGBUS (BUS_ADRERR).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    SIGSEGV vs. SIGBUS (BUS_ADRERR)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong><code>SIGSEGV</code>:</strong> Address has <em>no VMA</em> (null/dangling pointer) or
                    violates VMA permissions (writing to a <code>PROT_READ</code> page).<br />
                    <strong><code>SIGBUS</code> (<code>BUS_ADRERR</code>):</strong> Address IS inside a valid{' '}
                    <code>mmap()</code> VMA, but the backing file (<code>inode.i_size</code>) has no physical block for
                    that page offset.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    ftruncate() &amp; The Page-Granularity Rule
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <code>ftruncate(fd, new_len)</code> updates <code>inode.i_size</code>. Any mapped page whose start
                    offset is <code>&lt; round_up(i_size, 4096)</code> still resolves (tail bytes past{' '}
                    <code>i_size</code> read as <code>0x00</code>); touching pages at{' '}
                    <code>&gt;= round_up(i_size, 4096)</code> raises <code>SIGBUS</code>.
                  </p>
                </div>
              </div>

              <StateTrace
                title="Tracing ftruncate() Shrink Beneath an Active mmap() Region"
                columns={['Kernel / Process State', 'Current Value', 'Transition']}
                steps={[
                  {
                    label: '1. Initial ftruncate + mmap(16 KiB)',
                    summary: 'File size is 16,384 B (4 pages). Process maps 16 KiB at 0x7f00_1000_0000.',
                    status: 'normal',
                    state: {
                      'inode.i_size': '16,384 B (Pages 0..3 backed)',
                      'VMA range': '0x7f00_1000_0000 .. +16 KiB',
                      'Access ptr[8192] (Page 2)': 'Valid (Page Cache PFN 0x1a4)',
                      'Signal status': 'None',
                    },
                  },
                  {
                    label: '2. External Peer Calls ftruncate(fd, 5000)',
                    summary: 'Another process truncates the file to 5,000 B. Page 0 (0..4095) and Page 1 (4096..8191) still hold file bytes; Pages 2 & 3 are invalidated.',
                    status: 'normal',
                    state: {
                      'inode.i_size': '5,000 B (Only Pages 0..1 backed)',
                      'VMA range': '0x7f00_1000_0000 .. +16 KiB',
                      'Access ptr[8192] (Page 2)': 'PTE unmapped & page truncated',
                      'Signal status': 'None (until fault)',
                    },
                  },
                  {
                    label: '3. Load from ptr[6000] (Page 1)',
                    summary: 'Byte 6000 is past EOF (5000), YET Page 1 spans 4096..8191 which still overlaps i_size. Reads return zero-padded tail bytes—no signal!',
                    status: 'ok',
                    state: {
                      'inode.i_size': '5,000 B (Only Pages 0..1 backed)',
                      'VMA range': '0x7f00_1000_0000 .. +16 KiB',
                      'Access ptr[6000] (Page 1)': 'Returns 0x00 (same partial tail page)',
                      'Signal status': 'None (POSIX page-granularity rule)',
                    },
                  },
                  {
                    label: '4. Load from ptr[8192] (Page 2)',
                    summary: 'Page 2 starts at offset 8192 >= round_up(5000, 4096). VMA exists (not SIGSEGV), but inode has no block -> kernel delivers SIGBUS!',
                    status: 'fault',
                    state: {
                      'inode.i_size': '5,000 B (Only Pages 0..1 backed)',
                      'VMA range': '0x7f00_1000_0000 .. +16 KiB',
                      'Access ptr[8192] (Page 2)': 'FAULT: offset >= page_align(i_size)',
                      'Signal status': 'SIGBUS (si_code = BUS_ADRERR)',
                    },
                  },
                ]}
              />
            </div>
          ),
          terms: ['SIGBUS', 'BUS_ADRERR', 'SIGSEGV', 'ftruncate', 'i_size'],
          notes: (
            <>
              <p>
                Walk through the 4-step trace above to see why <code>SIGBUS</code> surprises even experienced systems
                engineers. In <strong>Step 1</strong>, <code>inode.i_size</code> is 16,384 bytes (4 full 4 KiB pages)
                and the process holds a 16 KiB VMA, so <code>ptr[8192]</code> on Page 2 maps cleanly to a Page Cache
                frame. In <strong>Step 2</strong>, a peer calls <code>ftruncate(fd, 5000)</code>: notice that the
                reader&apos;s VMA range does <em>not</em> shrink, because <code>ftruncate()</code> mutates the inode,
                not the process&apos;s virtual address space—instead, the kernel invalidates PTEs for Pages 2 and 3.
              </p>
              <p>
                Now compare <strong>Step 3</strong> and <strong>Step 4</strong>: reading <code>ptr[6000]</code> in
                Step 3 is past EOF (5,000), yet it succeeds and returns <code>0x00</code> because Page 1 covers bytes
                4,096..8,191 and partially overlaps the file! Only in <strong>Step 4</strong>, when the CPU touches{' '}
                <code>ptr[8192]</code> at the start of Page 2 (where <code>8192 &gt;= round_up(5000, 4096)</code>),
                does the page-fault handler find a valid VMA with zero backing file blocks and fire{' '}
                <code>SIGBUS (BUS_ADRERR)</code>.
              </p>
              <Callout kind="invariant" title="Preventing SIGBUS in Production">
                Always replace mapped files atomically via <code>write temp → fsync → rename()</code> (so existing{' '}
                <code>mmap</code> holders keep the unlinked inode intact until <code>munmap()</code>), or extend files
                with <code>posix_fallocate()</code> / <code>ftruncate()</code> <em>before</em> writing via{' '}
                <code>mmap()</code>. For untrusted IPC over <code>memfd_create</code>, apply{' '}
                <code>F_SEAL_SHRINK</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'msync-and-fsync-code',
          title: 'Durability Invariants: msync(MS_SYNC | MS_ASYNC) + fsync(fd)',
          subtitle: 'MS_ASYNC is a no-op on modern Linux kernels, and even MS_SYNC does not flush directory entries.',
          tag: 'Crash Safety',
          takeaway: 'Use msync(..., MS_SYNC) to flush mapped dirty pages to stable storage, followed by fsync(fd) if file length or inode metadata changed.',
          visual: (
            <CodeWalkthrough
              title="Crash-Safe File Extension, mmap Write & Durability Flush"
              filename="durable_mmap.c"
              language="c"
              code={MSYNC_CODE}
              steps={[
                {
                  title: 'Pre-size backing file with ftruncate()',
                  lines: [13, 14],
                  tag: 'SIGBUS Guard',
                  explanation:
                    'Writing to an mmap beyond EOF does NOT auto-extend a file—it raises SIGBUS. Always call ftruncate() or fallocate() first to reserve the backing blocks.',
                },
                {
                  title: 'Create MAP_SHARED writable mapping',
                  lines: [16, 17],
                  tag: 'Shared Cache',
                  explanation:
                    'MAP_SHARED binds stores directly into the kernel Page Cache. Using MAP_PRIVATE here would silently discard every byte written on munmap()!',
                },
                {
                  title: 'Hint sequential write & copy payload',
                  lines: [20, 21],
                  tag: 'Page Faults',
                  explanation:
                    'MADV_SEQUENTIAL cues kernel readahead and aggressive page-behind release. memcpy() faults pages in and marks their PTE dirty bits.',
                },
                {
                  title: 'Flush dirty pages synchronously with MS_SYNC',
                  lines: [24],
                  tag: 'Data Flush',
                  explanation:
                    'MS_ASYNC only marks pages for background pdflush (virtually a no-op on Linux 2.6.19+ since dirty PTEs are already tracked). MS_SYNC blocks until disk write completes.',
                },
                {
                  title: 'Persist inode/size metadata with fsync(fd)',
                  lines: [27],
                  tag: 'Metadata Flush',
                  explanation:
                    'msync() flushes data pages in the VMA range, but newly extended file size (i_size) or directory links require fsync(fd) + fsync(dir_fd) to survive power loss.',
                },
              ]}
            />
          ),
          terms: ['msync', 'MS_SYNC', 'MS_ASYNC', 'fsync', 'O_TRUNC'],
          notes: (
            <>
              <p>
                Step through <code>durable_mmap.c</code> to see why durability with <code>mmap()</code> takes two
                separate steps. First, stores into a <code>MAP_SHARED</code> mapping only flip dirty bits on Page Cache
                frames in RAM—if the host loses power before kernel writeback runs, your writes vanish. Calling{' '}
                <code>msync(map, len, MS_SYNC)</code> blocks until the storage device acknowledges every dirty data
                page in that virtual range. (<code>MS_ASYNC</code> returns immediately without waiting for any I/O and
                is essentially a no-op on modern Linux because dirty PTEs are already tracked.)
              </p>
              <p>
                Second, <code>msync()</code> does <strong>not</strong> guarantee that newly extended file size (
                <code>inode.i_size</code>) or parent directory entries are persisted—you must still call{' '}
                <code>fsync(fd)</code> (and <code>fsync(dir_fd)</code> for newly created files). Also note that if an
                asynchronous NVMe/SSD writeback error happens earlier, Linux records it via <code>errseq_t</code> on
                the open file description, so always check the return value of both <code>msync()</code> and{' '}
                <code>fsync()</code>. Passing <code>MS_INVALIDATE</code> asks the kernel to discard cached views of
                other mappings so updates written via <code>write()</code> become visible.
              </p>
            </>
          ),
        },
        {
          id: 'madvise-semantics',
          title: 'Advisory Hints: madvise() & The MADV_DONTNEED Footgun',
          subtitle: 'MADV_DONTNEED means "free my RAM"—but its semantic effect differs wildly between MAP_PRIVATE and MAP_SHARED.',
          tag: 'Memory Tuning',
          fragments: 2,
          takeaway: 'On MAP_PRIVATE, MADV_DONTNEED permanently discards modified pages (re-faulting zeros/file); on MAP_SHARED, it only drops page-table mappings while preserving dirty Page Cache data.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Prefetch &amp; Access Pattern
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <code>MADV_SEQUENTIAL</code>: Doubles kernel readahead window and drops read pages behind the cursor.
                    </li>
                    <li>
                      <code>MADV_RANDOM</code>: Disables readahead completely (saves I/O amplification on B-tree/hash lookups).
                    </li>
                    <li>
                      <code>MADV_WILLNEED</code>: Asynchronously triggers non-blocking readahead into Page Cache right now.
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    MADV_DONTNEED (Private vs. Shared!)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    On <code>MAP_ANONYMOUS | MAP_PRIVATE</code>, <code>MADV_DONTNEED</code> immediately zaps PTEs and
                    frees physical RAM—the next read returns <strong>all zeros</strong> (used by jemalloc/tcmalloc). On
                    file-backed <code>MAP_PRIVATE</code>, CoW edits are <strong>wiped</strong> and revert to the file.
                    On <code>MAP_SHARED</code>, it only unmaps PTEs—the underlying Page Cache data is{' '}
                    <strong>preserved</strong>!
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    MADV_FREE &amp; MADV_REMOVE
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <code>MADV_FREE</code> (Linux 4.5+) lazily marks anonymous pages reclaimable under memory pressure
                    without immediate zero-fill cost. To actually punch a hole and free disk/RAM blocks on a{' '}
                    <code>MAP_SHARED</code> file or <code>memfd</code>, you need <code>MADV_REMOVE</code> (or{' '}
                    <code>fallocate(FALLOC_FL_PUNCH_HOLE)</code>).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['madvise', 'MADV_SEQUENTIAL', 'MADV_RANDOM', 'MADV_WILLNEED', 'MADV_DONTNEED', 'MADV_FREE', 'MADV_REMOVE'],
          notes: (
            <>
              <p>
                <code>madvise(addr, len, advice)</code> lets a process tell the kernel how it plans to touch a virtual
                region so the kernel can tune readahead or reclaim physical frames without waiting for <code>munmap()</code>.
                Use the left card for I/O pattern hints: databases scanning a cold file sequentially pass{' '}
                <code>MADV_SEQUENTIAL</code>, B-tree engines doing random key lookups pass <code>MADV_RANDOM</code> to
                stop wasted readahead pages, and startup warmers pass <code>MADV_WILLNEED</code> to kick off background
                readahead asynchronously.
              </p>
              <p>
                Watch out for the middle card&apos;s semantic split on <code>MADV_DONTNEED</code>. User-space
                allocators like <code>jemalloc</code> and <code>mimalloc</code> rely on <code>MADV_DONTNEED</code> (and
                lazy <code>MADV_FREE</code> on the right card) over <code>MAP_PRIVATE | MAP_ANONYMOUS</code> arenas to
                shrink RSS immediately while keeping virtual addresses reserved—re-touching those pages returns fresh
                zeros. On <code>MAP_SHARED</code> files or shared memory, however, <code>MADV_DONTNEED</code> will{' '}
                <em>not</em> free the underlying shared data; you must call <code>MADV_REMOVE</code> to punch a hole
                and reclaim the shared backing blocks.
              </p>
            </>
          ),
        },
        {
          id: 'check-mmap-sigbus-msync',
          title: 'Retrieval Check: mmap Durability & Truncation Faults',
          subtitle: 'Diagnose why an mmap-backed write-ahead log loses tail records and crashes readers.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A telemetry daemon opens a 4 KiB WAL file, extends it to 64 KiB via ftruncate(), writes records via MAP_SHARED mmap(), and calls msync(addr, 65536, MS_ASYNC). Meanwhile, a log-rotator runs 'truncate -s 0 wal.log' in-place while readers still have wal.log mapped."
              prompt="What are the two exact bugs in this system?"
              options={[
                {
                  id: 'a',
                  label: 'MS_ASYNC guarantees disk durability only if MAP_PRIVATE is set; truncate -s 0 raises SIGSEGV in readers',
                  detail: 'MAP_PRIVATE writes directly to disk blocks without Page Cache',
                },
                {
                  id: 'b',
                  label: 'MS_ASYNC does not wait for disk writeback (needs MS_SYNC + fsync(fd)); in-place truncation drops i_size below mapped VMA pages, raising SIGBUS (BUS_ADRERR) in readers',
                  detail: 'MS_ASYNC returns immediately; shrinking a mapped file past accessed pages triggers synchronous SIGBUS',
                },
                {
                  id: 'c',
                  label: 'ftruncate() shrinks files only when MADV_DONTNEED is active; MS_ASYNC triggers an immediate kernel panic on NVMe',
                  detail: 'MADV_DONTNEED is required before ftruncate()',
                },
                {
                  id: 'd',
                  label: 'Closing fd right after mmap() immediately unmaps the memory region and invalidates msync()',
                  detail: 'VMA does not hold a reference on struct file',
                },
              ]}
              correctId="b"
              explanation="MS_ASYNC merely schedules dirty pages without blocking for storage controller completion—crash-safe WALs require msync(..., MS_SYNC) plus fsync(fd) for metadata/i_size durability. Meanwhile, running 'truncate -s 0' in-place shrinks inode i_size to 0 while readers still hold a 64 KiB VMA; any reader load touching those unbacked pages triggers SIGBUS (BUS_ADRERR). Use atomic temp-file + rename() rotation instead."
            />
          ),
          terms: ['MS_ASYNC', 'MS_SYNC', 'fsync', 'SIGBUS', 'ftruncate'],
          notes: (
            <p>
              Always distinguish <code>SIGSEGV</code> (no VMA at that address, or a permission violation such as writing
              a <code>PROT_READ</code> page) from <code>SIGBUS</code> (a valid VMA exists, but the backing file at that
              offset has been truncated past <code>round_up(i_size, PAGE_SIZE)</code> and cannot provide a physical
              frame).
            </p>
          ),
        },
      ],
    },
  ],
};
