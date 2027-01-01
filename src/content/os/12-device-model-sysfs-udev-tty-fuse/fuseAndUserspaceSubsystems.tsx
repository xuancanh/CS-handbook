import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { DeviceModelFuseLab } from './labs/DeviceModelFuseLab';

function FuseUpcallRingSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="FUSE kernel-userspace upcall lifecycle through VFS, fuse.ko queues, and /dev/fuse character device"
    >
      <defs>
        <marker id="fuse-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="fuse-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="fuse-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Ring 3 App */}
      <rect x="14" y="16" width="186" height="82" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="107" y="38" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        1. App Process (Ring 3)
      </text>
      <text x="107" y="54" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        read(&quot;/mnt/fuse/a.bin&quot;)
      </text>
      <text x="107" y="70" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        Blocks in Ring 0 waiting on
      </text>
      <text x="107" y="83" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        wait_event(req-&gt;waitq)
      </text>

      <path d="M 202 57 L 242 57" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fuse-arr-acc)" />

      {/* Ring 0 Kernel VFS + fuse.ko */}
      <rect x="246" y="14" width="346" height="190" rx="9" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="419" y="35" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        2. Kernel VFS + fuse.ko (Ring 0)
      </text>

      <rect x="262" y="46" width="148" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="336" y="64" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">VFS &amp; Page Cache</text>
      <text x="336" y="79" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">miss or FOPEN_DIRECT_IO</text>

      <path d="M 412 70 L 434 70" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#fuse-arr-warn)" />

      <rect x="438" y="46" width="138" height="48" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="507" y="64" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--warn)">fuse_iqueue</text>
      <text x="507" y="79" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">pending[unique=42]</text>

      <rect x="262" y="110" width="314" height="42" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="419" y="127" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--purple)">
        fuse_dev Char Driver (/dev/fuse · Major 10, Minor 229)
      </text>
      <text x="419" y="142" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        read() pops pending → fpq-&gt;processing | write() matches unique=42
      </text>

      <rect x="262" y="160" width="314" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="419" y="180" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        /sys/fs/fuse/connections/&lt;id&gt;/waiting (unanswered requests)
      </text>

      {/* Arrows Kernel <-> FUSE Daemon */}
      <path d="M 594 72 L 634 72" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#fuse-arr-warn)" />
      <text x="614" y="64" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--warn)">upcall</text>

      <path d="M 634 132 L 594 132" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fuse-arr-ok)" />
      <text x="614" y="124" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">reply</text>

      {/* Ring 3 FUSE Daemon */}
      <rect x="638" y="16" width="188" height="186" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="732" y="38" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        3. FUSE Daemon (Ring 3)
      </text>
      <text x="732" y="54" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        s3fs · sshfs · gcsfuse
      </text>
      <rect x="652" y="66" width="160" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="732" y="83" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text)">read(/dev/fuse)</text>
      <text x="732" y="98" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">fuse_in_header (FUSE_READ)</text>

      <rect x="652" y="118" width="160" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="732" y="135" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">Fetch S3 / Network / Disk</text>
      <text x="732" y="150" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text)">write(/dev/fuse, out_hdr)</text>

      <text x="732" y="186" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--danger)">
        Stuck here → App sleeps in D-state!
      </text>

      {/* Bottom Left Note Box */}
      <rect x="14" y="110" width="186" height="92" rx="8" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="107" y="131" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Upcall Tax per Uncached Op
      </text>
      <text x="26" y="150" fontSize="7.8" fill="var(--text-secondary)">• 4 user↔kernel crossings</text>
      <text x="26" y="166" fontSize="7.8" fill="var(--text-secondary)">• 2 task context switches</text>
      <text x="26" y="182" fontSize="7.8" fill="var(--text-secondary)">• Payload copy across /dev/fuse</text>
      <text x="26" y="196" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">(unless Page Cache hits!)</text>
    </svg>
  );
}

function FuseSotaBypassSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Classic /dev/fuse, Linux 6.9+ FUSE_PASSTHROUGH, and Linux 6.14+ FUSE-over-io_uring"
    >
      {/* Panel 1: Classic */}
      <rect x="12" y="12" width="262" height="182" rx="8" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="143" y="34" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        A. Classic /dev/fuse (2.6.14+)
      </text>
      <text x="143" y="50" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Single Shared Queue · Global Lock
      </text>
      <rect x="26" y="62" width="234" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="143" y="84" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        All CPUs contend on fc-&gt;lock
      </text>
      <rect x="26" y="106" width="234" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="143" y="128" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--warn)">
        read() + write() syscalls per req
      </text>
      <text x="143" y="166" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Baseline: ~10–30 µs/op + lock wall
      </text>
      <text x="143" y="182" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Cross-core cacheline bouncing
      </text>

      {/* Panel 2: FUSE_PASSTHROUGH */}
      <rect x="289" y="12" width="262" height="182" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="420" y="34" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        B. FUSE_PASSTHROUGH (Linux 6.9+)
      </text>
      <text x="420" y="50" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Backing FD Bypass (Local Files)
      </text>
      <rect x="303" y="62" width="234" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="420" y="84" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        open(): FUSE_DEV_IOC_BACKING_OPEN
      </text>
      <rect x="303" y="106" width="234" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="420" y="128" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)">
        read/write/mmap → Ring 0 direct!
      </text>
      <text x="420" y="166" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Zero userspace bounces on data path
      </text>
      <text x="420" y="182" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Native ext4/XFS/NVMe speed
      </text>

      {/* Panel 3: FUSE-over-io_uring */}
      <rect x="566" y="12" width="262" height="182" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="697" y="34" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        C. FUSE-over-io_uring (Linux 6.14+)
      </text>
      <text x="697" y="50" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Per-CPU Shared SQ/CQ Rings
      </text>
      <rect x="580" y="62" width="234" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="697" y="84" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
        1 Ring per CPU core (0 lock sharing)
      </text>
      <rect x="580" y="106" width="234" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="697" y="128" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        COMMIT_AND_FETCH in 1 io_uring call
      </text>
      <text x="697" y="166" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Scales remote/S3/encrypted FUSE
      </text>
      <text x="697" y="182" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        + BPF-FUSE pre-filter fast paths
      </text>
    </svg>
  );
}

export const fuseAndUserspaceSubsystemsTopic: Topic = {
  id: 'fuse-and-userspace-subsystems',
  number: '8.3',
  title: 'FUSE Internals, Reclaim Deadlock Theory, 2024–2026 SOTA & Production Triage',
  summary:
    'How Filesystem in Userspace (FUSE) bridges VFS to Ring 3 via /dev/fuse upcalls, the formal memory-reclaim deadlock impossibility and GFP_NOFS/BDI_CAP_STRICTLIMIT invariants, cache coherence vs. direct_io, Linux 6.9+ FUSE_PASSTHROUGH, Linux 6.14+ FUSE-over-io_uring, and live incident forensics.',
  status: 'ready',
  sections: [
    {
      id: 'fuse-architecture-reclaim-deadlock',
      number: '8.3.1',
      title: 'FUSE Upcall Ring, Cache Coherence & The Reclaim Deadlock Impossibility',
      depth: 'mechanism',
      summary:
        'Trace /dev/fuse request queues, prove why naive synchronous userspace filesystems deadlock kernel page reclaim under memory pressure, and analyze page-cache coherence vs. FOPEN_DIRECT_IO and D-state hangs.',
      prerequisites: [
        'Chapter 4 (Page Reclaim, kswapd & PF_MEMALLOC)',
        'Chapter 6 (VFS, Page Cache & Writeback)',
        'Chapter 7 (Syscall Crossings)',
      ],
      terms: [
        'FUSE (Filesystem in Userspace)',
        '/dev/fuse (fuse_dev)',
        'PF_MEMALLOC & GFP_NOFS',
        'BDI_CAP_STRICTLIMIT',
        'FOPEN_DIRECT_IO vs. writeback_cache',
        'D-State Uninterruptible Sleep',
      ],
      slides: [
        {
          id: 'fuse-dev-upcall-architecture',
          title: 'FUSE Internals: /dev/fuse Request Queues & Upcall Cost',
          subtitle: 'Moving filesystem logic out of Ring 0 trades syscall/context-switch overhead for crash isolation and ecosystem velocity',
          tag: 'Mechanism · FUSE Architecture',
          fragments: 0,
          takeaway:
            'Every uncached FUSE VFS operation serializes a fuse_in_header onto /dev/fuse, wakes the Ring-3 daemon via read(), and blocks the calling task until the daemon replies via write().',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                className="panel-box"
                style={{ borderLeft: '3px solid var(--accent)', background: 'var(--bg-subtle)', padding: '0.6rem 0.8rem' }}
              >
                <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                  Why Put a Filesystem in Userspace (<code>s3fs</code>, <code>sshfs</code>, <code>gcsfuse</code>) vs. In-Kernel <code>ext4</code>?
                </div>
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  In-kernel filesystems like <code>ext4</code> run in Ring 0 for raw speed, but a single bug panics the
                  entire kernel—and kernel code cannot link Go/Rust/Python HTTP, TLS, or cloud SDKs.{' '}
                  <strong>FUSE (Filesystem in Userspace)</strong> lets a normal Ring 3 process act as a filesystem
                  plugged into the <strong>VFS (Virtual File System)</strong>. The trade-off: if that userspace daemon
                  stalls, waiting callers can hang in <strong>D-state (<code>TASK_UNINTERRUPTIBLE</code>)</strong>—deep
                  kernel sleep where even <code>kill -9</code> waits until the I/O or lock finishes.
                </p>
              </div>
              <FuseUpcallRingSvg />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through <code>FuseUpcallRingSvg</code> across all three columns and the bottom-left cost box:
              </p>
              <ul>
                <li>
                  <strong>1. App Process (Ring 3, top-left):</strong> An application calls{' '}
                  <code>read(&quot;/mnt/fuse/a.bin&quot;)</code>, enters Ring 0 via the Virtual File System (VFS), and
                  checks the kernel Page Cache. On a cache miss (or when <code>FOPEN_DIRECT_IO</code> is set),{' '}
                  <code>fuse.ko</code> cannot finish the read in-kernel, so it puts the caller to sleep on{' '}
                  <code>wait_event(req-&gt;waitq)</code>.
                </li>
                <li>
                  <strong>2. Kernel VFS + <code>fuse.ko</code> Queues (Ring 0, center):</strong> <code>fuse.ko</code>{' '}
                  allocates a <code>struct fuse_req</code> stamped with a monotonically increasing <code>unique</code>{' '}
                  ID (here <code>unique=42</code>), serializes a <code>fuse_in_header</code>, and appends it to{' '}
                  <code>fuse_iqueue</code> (<code>pending</code>). Unanswered requests are visible live under{' '}
                  <code>/sys/fs/fuse/connections/&lt;id&gt;/waiting</code>.
                </li>
                <li>
                  <strong>3. FUSE Daemon Upcall &amp; Reply (Ring 3, right):</strong> A Ring 3 daemon (e.g.,{' '}
                  <code>s3fs</code>, <code>sshfs</code>, <code>gcsfuse</code>) blocks in <code>read(/dev/fuse)</code>{' '}
                  (character device Major 10, Minor 229). Reading pops the request from <code>pending</code> into{' '}
                  <code>fpq-&gt;processing</code>. The daemon fetches the bytes over S3/SSH/disk and calls{' '}
                  <code>write(/dev/fuse, out_hdr)</code> with matching <code>unique=42</code>, waking the sleeping app.
                  If the daemon hangs here, callers holding folio or VFS locks stall in <code>D</code>-state.
                </li>
                <li>
                  <strong>4. Upcall Tax (bottom-left):</strong> Every uncached FUSE operation pays{' '}
                  <strong>4 Ring 3/0 privilege crossings</strong> (app syscall in, daemon <code>read()</code> out, daemon{' '}
                  <code>write()</code> in, app syscall out), <strong>2 task context switches</strong>, and a payload
                  copy across <code>/dev/fuse</code>—unless satisfied earlier by a kernel Page Cache hit!
                </li>
              </ul>
            </>
          ),
          terms: ['FUSE (Filesystem in Userspace)', '/dev/fuse (fuse_dev)'],
        },
        {
          id: 'fuse-reclaim-deadlock-impossibility',
          title: 'Formal Impossibility: The FUSE Memory-Reclaim Deadlock',
          subtitle: 'Why an unrestricted synchronous userspace filesystem inside PF_MEMALLOC / writeback deadlocks the OS',
          tag: 'Theory · Deadlock Proof',
          fragments: 0,
          takeaway:
            'If kernel page reclaim must write back dirty FUSE pages to free RAM, and the FUSE daemon requires free RAM to service FUSE_WRITE, the system forms a cyclic wait deadlock unless dirty FUSE RAM and reclaim recursion are strictly bounded.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Why Naive FUSE Writeback Deadlocks Page Reclaim (and How Linux Breaks the Cycle)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Step 1 — Unbounded Dirty Page Accumulation',
                    tex: String.raw`\text{App writes } \implies \text{Dirty FUSE pages } P_{\text{dirty}} \to \text{global } \texttt{vm.dirty\_ratio}`,
                    note: 'With writeback caching enabled, apps dirty kernel page-cache frames (folios) at RAM speed (GB/s) far faster than an S3/network FUSE daemon can drain them.',
                  },
                  {
                    label: 'Step 2 — Memory Exhaustion Triggers Reclaim Writeback',
                    tex: String.raw`\text{Free RAM} < W_{\text{low}} \implies \texttt{kswapd} / \text{Direct Reclaim} \xrightarrow{\text{writepage}} \texttt{FUSE\_WRITE}`,
                    note: 'When free RAM drops below W_low, kswapd (kernel background page-reclaim daemon) or Direct Reclaim runs with PF_MEMALLOC (thread-is-reclaiming flag) holding a folio (page-cache frame unit) lock, and must flush dirty FUSE pages via FUSE_WRITE before freeing them.',
                  },
                  {
                    label: 'Step 3 — Cyclic Dependency (Deadlock!)',
                    tex: String.raw`\text{Reclaim} \xrightarrow{\text{waits}} \text{FUSE Daemon} \xrightarrow{\texttt{malloc}/\text{fault}} \text{Alloc Frame} \xrightarrow{\text{waits}} \text{Reclaim}`,
                    note: 'If the FUSE daemon allocates a buffer, triggers a page fault, or opens a socket buffer requiring reclaimable RAM, it blocks in Direct Reclaim waiting for the very FUSE_WRITE it has not answered yet!',
                  },
                  {
                    label: 'Step 4 — Kernel Invariants That Break the Cycle',
                    tex: String.raw`\texttt{BDI\_CAP\_STRICTLIMIT} \;(\text{max\_ratio} \approx 1\%) \;\land\; \texttt{GFP\_NOFS} \;\land\; \text{Pre-alloc Pool}`,
                    note: 'Linux sets BDI_CAP_STRICTLIMIT on FUSE’s Backing Device Info (BDI) to cap dirty FUSE pages at ~1% of total dirty limit, uses GFP_NOFS (Get Free Pages — No Filesystem recursion) / memalloc_nofs_save() so reclaim never recurses into FUSE, and recommends locking daemon buffers in RAM (mlockall).',
                  },
                ]}
              />
              <div
                className="panel-box"
                style={{ borderLeft: '3px solid var(--purple)', background: 'var(--bg-subtle)', padding: '0.5rem 0.75rem' }}
              >
                <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--purple)' }}>Terms on Canvas:</strong>{' '}
                  <code>kswapd</code> = kernel background memory-reclaim daemon · <code>PF_MEMALLOC</code> = task flag
                  marking a thread inside memory reclaim · <code>folio</code> = Linux&rsquo;s modern page-cache frame
                  unit · <code>BDI</code> = Backing Device Info (per-mount dirty-page accounting) ·{' '}
                  <code>GFP_NOFS</code> = allocator flag forbidding recursion into filesystem writeback.
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk Steps 1–4 of the impossibility proof in order to see how an innocent Ring 3 filesystem can freeze
                the entire kernel memory manager:
              </p>
              <ul>
                <li>
                  <strong>Step 1 — Dirty Cache Buildup:</strong> With writeback caching enabled, writers fill kernel
                  page-cache <code>folio</code>s at memory bandwidth (~20+ GB/s), while the FUSE daemon drains them at
                  network/object-store speed (~100 MB/s).
                </li>
                <li>
                  <strong>Step 2 — Reclaim Hits Dirty FUSE Pages:</strong> Once free memory drops below{' '}
                  <code>W_low</code>, <code>kswapd</code> or Direct Reclaim (running under <code>PF_MEMALLOC</code>)
                  cannot simply evict dirty pages without losing data—it locks the <code>folio</code> and submits{' '}
                  <code>FUSE_WRITE</code> upcalls to the daemon.
                </li>
                <li>
                  <strong>Step 3 — Cyclic Wait Deadlock:</strong> Now kernel reclaim is waiting on the FUSE daemon. If
                  the FUSE daemon calls <code>malloc()</code>, takes a page fault, or allocates a TCP socket buffer while
                  handling <code>FUSE_WRITE</code>, that allocation enters Direct Reclaim—which blocks waiting for dirty
                  FUSE pages to finish flushing! Neither side can make progress.
                </li>
                <li>
                  <strong>Step 4 — How Linux Breaks the Cycle:</strong> Three invariants prevent circular wait: (a){' '}
                  <code>BDI_CAP_STRICTLIMIT</code> caps FUSE&rsquo;s share of dirty pages (default{' '}
                  <code>max_ratio = 1%</code>) so writers throttle long before global RAM starves; (b){' '}
                  <code>GFP_NOFS</code> / <code>memalloc_nofs_save()</code> prevents kernel allocations inside the
                  daemon&rsquo;s critical path from re-entering filesystem writeback; and (c) production FUSE daemons
                  pin working buffers with <code>mlockall()</code> and pre-allocated pools.
                </li>
              </ul>
              <Callout kind="invariant" title="Why Untrusted FUSE Cannot Share Global Dirty Limits">
                On a real NVMe SSD, hardware completion uses only pre-allocated kernel DMA descriptors—never userspace{' '}
                <code>malloc()</code>. Because a userspace FUSE daemon is an arbitrary Ring-3 process that might fault or
                allocate memory while cleaning pages, Linux treats FUSE as an untrusted Backing Device Info (BDI) with{' '}
                <code>BDI_CAP_STRICTLIMIT</code> (default <code>max_ratio = 1%</code>), bounding the maximum dirty RAM a
                stalled FUSE mount can pin!
              </Callout>
            </>
          ),
          terms: ['PF_MEMALLOC & GFP_NOFS', 'BDI_CAP_STRICTLIMIT'],
        },
        {
          id: 'fuse-coherence-direct-io-dstate',
          title: 'Page-Cache Coherence vs. FOPEN_DIRECT_IO & Uninterruptible D-State Hangs',
          subtitle: 'Tracing stale reads, writeback amplification, and why kill -9 cannot rescue processes stuck on a wedged FUSE mount',
          tag: 'Mechanism · Trade-Offs & Traps',
          fragments: 0,
          takeaway:
            'Caching FUSE data in the kernel page cache eliminates upcall overhead on hot reads, but risks stale data on distributed backends and amplifies D-state lock/writeback hangs if the daemon stalls.',
          visual: (
            <StateTrace
              title="Tracing FUSE Cache Modes & What Happens When the Userspace Daemon Hangs"
              columns={['Subsystem State', 'Value / Flag', 'Transition']}
              steps={[
                {
                  label: '1. Cached Mode (Default)',
                  status: 'ok',
                  summary:
                    'Repeat read() hits kernel Page Cache in ~200 ns (zero /dev/fuse upcalls). Ideal for immutable or single-writer local files.',
                  state: {
                    'Open Flag': 'FOPEN_KEEP_CACHE',
                    'Read Hit Latency': '~200 ns (RAM Page Cache)',
                    'Remote Modification': 'STALE until inode mtime/size inval or timeout!',
                    'Process State': 'R (Running)',
                  },
                },
                {
                  label: '2. FOPEN_DIRECT_IO',
                  status: 'normal',
                  summary:
                    'Bypasses kernel Page Cache completely: every read()/write() issues a synchronous /dev/fuse upcall, guaranteeing strict coherence for distributed filesystems.',
                  state: {
                    'Open Flag': 'FOPEN_DIRECT_IO',
                    'Read Hit Latency': '~15–40 µs (always upcalls)',
                    'Remote Modification': 'Always coherent (daemon decides)',
                    'Process State': 'S (Interruptible while waiting on network/daemon)',
                  },
                },
                {
                  label: '3. Daemon Stalls Mid-VFS Op',
                  status: 'fault',
                  summary:
                    'FUSE daemon deadlocks or blocks on an unreachable RPC server while an app holds VFS inode_lock during unlink()/rename()/writeback.',
                  state: {
                    'Open Flag': 'writeback_cache + pending FUSE_WRITE',
                    'Read Hit Latency': '∞ (waiting on /dev/fuse)',
                    'Remote Modification': 'Blocked behind VFS i_rwsem lock',
                    'Process State': 'D (TASK_UNINTERRUPTIBLE — kill -9 ignored!)',
                  },
                },
                {
                  label: '4. Operator Fuse-Abort Recovery',
                  status: 'ok',
                  summary:
                    'Writing 1 to /sys/fs/fuse/connections/<id>/abort drains pending/processing queues with -ECONNABORTED, unblocking D-state tasks.',
                  state: {
                    'Open Flag': 'Connection aborted (fc->aborted = 1)',
                    'Read Hit Latency': 'Immediate -ENOTCONN / -ECONNABORTED',
                    'Remote Modification': 'Pending dirty data lost if not flushed',
                    'Process State': 'D → R (Unblocked & cleanable)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4 states of the <code>StateTrace</code> to compare performance, coherence, and failure
                recovery on a FUSE mount:
              </p>
              <ul>
                <li>
                  <strong>Step 1 — Cached Mode (<code>FOPEN_KEEP_CACHE</code>):</strong> Repeat <code>read()</code>s
                  hit the kernel Page Cache in ~200 ns with zero <code>/dev/fuse</code> upcalls. Great for read-only or
                  single-writer files, but remote writes from other machines remain invisible until inode{' '}
                  <code>mtime</code>/size invalidation or attribute timeouts expire.
                </li>
                <li>
                  <strong>Step 2 — <code>FOPEN_DIRECT_IO</code>:</strong> Bypasses the Page Cache entirely so every{' '}
                  <code>read()</code>/<code>write()</code> issues a synchronous <code>/dev/fuse</code> upcall (~15–40 µs
                  plus network RTT). This guarantees strict distributed coherence while keeping waiting callers in
                  interruptible sleep (<code>S</code>) when no VFS folio lock is held.
                </li>
                <li>
                  <strong>Step 3 — Daemon Stalls Mid-VFS Op (<code>D</code>-state):</strong> If the daemon deadlocks
                  while an app holds a dirty folio writeback lock or VFS inode mutex (<code>i_rwsem</code>) during{' '}
                  <code>unlink()</code>/<code>rename()</code>, the caller enters <code>TASK_UNINTERRUPTIBLE</code> (
                  <code>D</code>-state). <code>kill -9</code> is queued and ignored—and unrelated shells running{' '}
                  <code>ls /</code> or <code>df</code> pile up behind the same VFS lock!
                </li>
                <li>
                  <strong>Step 4 — Operator Abort Recovery:</strong> Writing <code>1</code> to{' '}
                  <code>/sys/fs/fuse/connections/&lt;id&gt;/abort</code> sets <code>fc-&gt;aborted = 1</code>, fails all
                  queued <code>pending</code> and <code>processing</code> requests with <code>-ECONNABORTED</code> /{' '}
                  <code>-ENOTCONN</code>, and wakes <code>D</code>-state processes (<code>D → R</code>) so you can
                  cleanly run <code>umount -l</code>.
                </li>
              </ul>
              <Callout kind="pitfall" title="Why kill -9 Does Not Kill a Process in D-State on FUSE">
                Linux marks many FUSE VFS wait sites as <code>TASK_KILLABLE</code> for interruptible syscalls,{' '}
                <strong>but</strong> tasks waiting on dirty folio locks (<code>folio_wait_writeback</code>) or holding
                downstream VFS mutexes enter <code>TASK_UNINTERRUPTIBLE</code> (<code>D</code>-state). Even{' '}
                <code>ls /</code> or <code>df</code> hangs if a parent shell stats the wedged mountpoint! The safe
                recovery is aborting the connection via sysfs (<code>/sys/fs/fuse/connections/*/abort</code>) followed
                by <code>umount -l</code>.
              </Callout>
            </>
          ),
          terms: ['FOPEN_DIRECT_IO vs. writeback_cache', 'D-State Uninterruptible Sleep'],
        },
        {
          id: 'check-fuse-deadlock-coherence',
          title: 'Retrieval Check: FUSE Reclaim Deadlock & Cache Modes',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.3.1',
          fragments: 0,
          takeaway:
            'BDI_CAP_STRICTLIMIT + GFP_NOFS break the memory-reclaim ↔ FUSE_WRITE deadlock cycle; FOPEN_DIRECT_IO trades Page Cache speed for strict coherence.',
          visual: (
            <CheckQuestion
              scenario="A team enables FUSE writeback_cache for an object-storage FUSE daemon running on a memory-constrained node without mlockall() or strict dirty limits. Under heavy write load, the host freezes with dozens of processes stuck in D-state."
              prompt="Which cyclic dependency explains why memory reclaim deadlocked on the FUSE daemon?"
              options={[
                {
                  id: 'a',
                  label: 'FUSE_READ bypasses the VFS inode cache and overflows the x86-64 hardware IDT trap table',
                  detail: 'IDT is a fixed 256-entry CPU table and never overflows due to FUSE reads.',
                },
                {
                  id: 'b',
                  label: 'systemd-udevd emits NETLINK_KOBJECT_UEVENT storms on every FUSE_WRITE until /dev/fuse runs out of major numbers',
                  detail: '/dev/fuse is a single char device (10, 229) and file writes do not trigger udev hotplug events.',
                },
                {
                  id: 'c',
                  label: 'Page reclaim needs to flush dirty FUSE pages via FUSE_WRITE to free frames, while the FUSE daemon allocates memory or faults pages that block inside page reclaim waiting for that same FUSE_WRITE',
                  detail: 'Reclaim → FUSE_WRITE → Daemon Allocation → Reclaim creates an unbreakable circular wait.',
                },
                {
                  id: 'd',
                  label: 'FOPEN_DIRECT_IO locks all page-cache folios in TASK_INTERRUPTIBLE until fsync() runs',
                  detail: 'FOPEN_DIRECT_IO bypasses the page cache rather than pinning dirty folios.',
                },
              ]}
              correctId="c"
              explanation="When reclaim must flush dirty FUSE pages via FUSE_WRITE before freeing RAM, any blocking memory allocation or page fault inside the FUSE daemon re-enters direct reclaim—waiting on the FUSE_WRITE that the daemon itself cannot finish! Linux prevents this via BDI_CAP_STRICTLIMIT (dirty ratio cap ~1%), GFP_NOFS, and daemon buffer pre-allocation."
            />
          ),
          notes: (
            <>
              <p>
                Walk through why <strong>(c)</strong> pinpoints the exact circular wait:
              </p>
              <ul>
                <li>
                  <strong>The Cycle:</strong> Page reclaim holds a dirty folio lock and waits on <code>FUSE_WRITE</code>{' '}
                  to clean RAM; meanwhile the FUSE daemon allocates memory or hits a page fault, entering direct reclaim
                  which waits on that very <code>FUSE_WRITE</code> to complete!
                </li>
                <li>
                  <strong>General Kernel Rule:</strong> Any subsystem that participates in cleaning dirty pages (block
                  drivers, network filesystems like NFS, or FUSE daemons) <strong>must never depend on unbounded
                  reclaimable memory allocations</strong> to complete a writeback request.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'fuse-sota-sizing-production-lab',
      number: '8.3.2',
      title: '2024–2026 SOTA (FUSE_PASSTHROUGH, FUSE-over-io_uring, BPF-FUSE) & Production Lab',
      depth: 'sota',
      summary:
        'Explore Linux 6.9+ FUSE_PASSTHROUGH backing-file bypass, Linux 6.14+ FUSE-over-io_uring per-CPU rings, and BPF-FUSE fast paths, alongside production sizing math, CLI triage playbooks, and the interactive DeviceModelFuseLab.',
      prerequisites: ['Section 8.3.1 (FUSE Internals & Deadlock)', 'Chapter 7 (io_uring SQ/CQ Rings)'],
      terms: [
        'FUSE_PASSTHROUGH (Linux 6.9+)',
        'FUSE-over-io_uring (Linux 6.14+)',
        'BPF-FUSE / ExtFUSE',
        'FUSE Sizing (max_background & Upcall CPU)',
      ],
      slides: [
        {
          id: 'fuse-sota-passthrough-iouring-bpf',
          title: '2024–2026 State of the Art (SOTA): FUSE_PASSTHROUGH (6.9+), FUSE-over-io_uring (6.14+) & BPF-FUSE',
          subtitle: 'Eliminating userspace data-plane bounces for local files and scaling remote FUSE linearly across CPU cores',
          tag: 'SOTA · Modern FUSE (2024–2026)',
          fragments: 3,
          takeaway:
            'Linux 6.9 FUSE_PASSTHROUGH delegates read/write/mmap straight to a registered backing file in Ring 0; Linux 6.14 FUSE-over-io_uring replaces contended /dev/fuse syscalls with per-CPU io_uring rings; BPF-FUSE short-circuits hot metadata in eBPF.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <FuseSotaBypassSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. <code>FUSE_PASSTHROUGH</code> (Linux 6.9+)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Merged in May 2024: the daemon enforces policy on <code>open()</code>, registers a real backing
                      fd via <code>ioctl(FUSE_DEV_IOC_BACKING_OPEN)</code>, and sets <code>FOPEN_PASSTHROUGH</code>.
                      All subsequent <code>read</code>/<code>write</code>/<code>mmap</code> execute directly on the
                      backing kernel inode in Ring 0—critical for Android MediaProvider and local overlay wrappers.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. FUSE-over-<code>io_uring</code> (Linux 6.14+)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Merged in March 2025: when I/O <em>must</em> go to userspace (object stores, encryption, network
                      filesystems), FUSE-over-<code>io_uring</code> creates per-CPU <code>io_uring</code> rings so each
                      core submits/completes FUSE requests via shared memory without <code>fc-&gt;lock</code> spinlock
                      contention or separate <code>/dev/fuse</code> <code>read/write</code> syscalls!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. BPF-FUSE / ExtFUSE Fast Paths
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>ExtFUSE</strong> (an academic/kernel extension framework that offloads FUSE fast paths to
                      eBPF) and Android/upstream BPF-FUSE designs attach verified eBPF handlers inside Ring 0 to
                      intercept hot metadata ops (<code>FUSE_LOOKUP</code>, <code>FUSE_GETATTR</code>) or redirect to
                      backing files without waking the Ring-3 daemon on cache/policy hits.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three architectures in <code>FuseSotaBypassSvg</code> (Panels A, B, and C) plus Fragment 3
                to see how modern Linux closes classic FUSE&rsquo;s performance gap:
              </p>
              <ul>
                <li>
                  <strong>Panel A — Classic <code>/dev/fuse</code> (Linux 2.6.14+):</strong> Every uncached request
                  contends on a single global <code>fc-&gt;lock</code> spinlock and requires separate{' '}
                  <code>read()</code> and <code>write()</code> syscalls (~10–30 µs/op), causing severe cross-core
                  cacheline bouncing on multi-core servers.
                </li>
                <li>
                  <strong>Panel B — <code>FUSE_PASSTHROUGH</code> (Linux 6.9+, May 2024):</strong> When a FUSE mount
                  wraps a <em>local</em> underlying filesystem (e.g., Android MediaProvider or local container overlays),
                  the daemon checks access policy once on <code>open()</code>, registers the real backing fd via{' '}
                  <code>ioctl(FUSE_DEV_IOC_BACKING_OPEN)</code>, and sets <code>FOPEN_PASSTHROUGH</code>. Every
                  subsequent <code>read</code>/<code>write</code>/<code>mmap</code> stays inside Ring 0 at native{' '}
                  <code>ext4</code>/<code>XFS</code>/NVMe speed with zero userspace bounces!
                </li>
                <li>
                  <strong>Panel C — FUSE-over-<code>io_uring</code> (Linux 6.14+, March 2025):</strong> Remote/virtual
                  FUSE filesystems (S3 mounts, distributed caches, userspace encryption) have no local backing fd, so
                  passthrough cannot apply. Linux 6.14 gives each CPU core its own shared Submission/Completion (SQ/CQ){' '}
                  <code>io_uring</code> ring—eliminating <code>fc-&gt;lock</code> contention and fusing reply + next
                  fetch into one <code>COMMIT_AND_FETCH</code> ring operation.
                </li>
                <li>
                  <strong>Fragment 3 — BPF-FUSE / ExtFUSE:</strong> ExtFUSE and BPF-FUSE attach verified eBPF programs in
                  Ring 0 to answer hot metadata requests (<code>FUSE_LOOKUP</code>, <code>FUSE_GETATTR</code>) directly
                  in-kernel, waking the Ring 3 daemon only on misses or slow-path policy checks.
                </li>
              </ul>
              <Callout kind="research" title="Why Both FUSE_PASSTHROUGH and FUSE-over-io_uring Were Needed">
                <code>FUSE_PASSTHROUGH</code> solves the <em>local</em> backing-file problem completely—giving native
                ext4/XFS/NVMe bandwidth once <code>open()</code> authorizes access—but cannot help remote/virtual FUSE
                filesystems (like <code>gcsfuse</code> or distributed caches) that lack a local backing file.{' '}
                <strong>FUSE-over-<code>io_uring</code></strong> in Linux 6.14 closes that second gap by giving
                userspace FUSE servers lock-free, CPU-affine ring queues!
              </Callout>
            </>
          ),
          terms: ['FUSE_PASSTHROUGH (Linux 6.9+)', 'FUSE-over-io_uring (Linux 6.14+)', 'BPF-FUSE / ExtFUSE'],
        },
        {
          id: 'fuse-upcall-latency-chart-and-sizing',
          title: 'Sizing Math: FUSE Upcall CPU Tax & max_background Queue Depth',
          subtitle: 'Back-of-the-envelope capacity math before deploying uncached FUSE on high-IOPS workloads',
          tag: 'Production · Sizing Math',
          fragments: 0,
          takeaway:
            'At 200k uncached 4 KiB IOPS, classic /dev/fuse burns ~4–6 CPU cores purely on Ring-3/0 transitions and context switches, while default max_background=12 bottlenecks remote S3 FUSE concurrency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Estimated Per-Op Overhead on 4 KiB Uncached FUSE Read (x86-64)"
                defaultScale="log"
                items={[
                  {
                    label: 'FUSE Page Cache Hit',
                    sublabel: 'Stays in Ring 0 VFS/Page Cache (0 upcalls)',
                    value: 250,
                    displayValue: '~0.25 µs',
                    tone: 'ok',
                  },
                  {
                    label: 'FUSE_PASSTHROUGH (Linux 6.9+)',
                    sublabel: 'Direct backing inode VFS + NVMe read (0 daemon bounces)',
                    value: 8000,
                    displayValue: '~8 µs (NVMe)',
                    tone: 'teal',
                  },
                  {
                    label: 'FUSE-over-io_uring (Linux 6.14+)',
                    sublabel: 'Per-CPU SQ/CQ ring (batched, no fc->lock)',
                    value: 14000,
                    displayValue: '~14 µs',
                    tone: 'accent',
                  },
                  {
                    label: 'Classic /dev/fuse Upcall',
                    sublabel: '4 boundary crossings + 2 ctx switches + copy + fc->lock',
                    value: 28000,
                    displayValue: '~28 µs',
                    tone: 'warn',
                  },
                ]}
                footnote="Illustrative latency orders of magnitude for 4 KiB I/O; network/object-store RTT dominates remote FUSE backends."
              />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Upcall CPU Core Budget
                  </div>
                  <MathFormula
                    tex="\text{CPU}_{\text{upcall}} = \text{IOPS} \times t_{\text{ctx+copy}} \approx 200\text{k} \times 25\,\mu\text{s} = 5.0\text{ cores}"
                    display
                  />
                  <p style={{ margin: '0.35rem 0 0 0', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                    Even with an infinitely fast backend, classic <code>/dev/fuse</code> melts ~5 CPU cores just bouncing
                    between kernel and daemon at 200k IOPS—enable Page Cache, <code>FUSE_PASSTHROUGH</code>, or batching!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. Little&rsquo;s Law for <code>max_background</code>
                  </div>
                  <MathFormula
                    tex="L_{\text{max}} = \lambda \cdot W = 5{,}000\text{ req/s} \times 20\text{ ms} = 100 \gg 12"
                    display
                  />
                  <p style={{ margin: '0.35rem 0 0 0', fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                    Linux defaults FUSE <code>max_background</code> to <code>12</code>! Over 20 ms cloud object-store
                    RTT, <code>12 / 0.02s = 600 req/s</code> caps throughput unless raised (e.g.{' '}
                    <code>max_background=128+</code>).
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the <code>MetricChart</code> and both sizing formulas to check capacity before deploying
                FUSE in production:
              </p>
              <ul>
                <li>
                  <strong>1. Reading the Log-Scale <code>MetricChart</code>:</strong> A Page Cache hit stays in Ring 0
                  RAM (~0.25 µs). <code>FUSE_PASSTHROUGH</code> skips Ring 3 on data ops and pays only native NVMe/VFS
                  latency (~8 µs). FUSE-over-<code>io_uring</code> (~14 µs) removes global <code>fc-&gt;lock</code> and
                  separate syscall trips compared to Classic <code>/dev/fuse</code> (~28 µs, paying 4 crossings + 2
                  context switches + payload copy).
                </li>
                <li>
                  <strong>2. Upcall CPU Core Budget Formula:</strong> Multiply target IOPS by per-upcall Ring 3/0 CPU
                  overhead: <code>200,000 IOPS × 25 µs = 5.0 CPU cores</code>. Even if the backing store answered in 0
                  ns, classic <code>/dev/fuse</code> burns 5 full cores purely crossing privilege boundaries unless you
                  enable Page Cache, <code>FUSE_PASSTHROUGH</code>, or larger I/O sizes.
                </li>
                <li>
                  <strong>3. Little&rsquo;s Law for <code>max_background</code>:</strong> Concurrency needed is{' '}
                  <code>L = λ × W = 5,000 req/s × 20 ms = 100</code> in-flight requests. Because Linux defaults{' '}
                  <code>max_background = 12</code> (and <code>congestion_threshold = 9</code>), a remote cloud FUSE
                  mount (<code>s3fs</code>, <code>gcsfuse</code>) over 20 ms RTT physically stalls at{' '}
                  <code>12 / 0.02 s = 600 req/s</code> regardless of NIC bandwidth until you raise{' '}
                  <code>max_background=128+</code>!
                </li>
              </ul>
            </>
          ),
          terms: ['FUSE Sizing (max_background & Upcall CPU)'],
        },
        {
          id: 'device-tty-fuse-production-playbook',
          title: 'Staff Production Playbook: udev, termios & Hung FUSE Forensics',
          subtitle: '30-second diagnostic commands across all three userspace/device boundaries',
          tag: 'Production · Incident Triage',
          fragments: 3,
          takeaway:
            'Keep three surgical triage pipelines ready: lsblk + udevadm info/monitor for device/hotplug bugs, stty -a + ps tpgid for TTY hangs, and /sys/fs/fuse/connections/*/waiting + /proc/<pid>/stack for D-state FUSE mounts.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Device &amp; <code>udev</code> Playbook
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.7rem',
                      background: 'var(--bg-subtle)',
                      padding: '0.45rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--border)',
                      lineHeight: 1.45,
                    }}
                  >
                    <div>lsblk -o NAME,MAJ:MIN,UUID,MOUNTPOINT</div>
                    <div>udevadm info -q all -n /dev/nvme0n1</div>
                    <div>udevadm test /sys/block/nvme0n1</div>
                    <div>udevadm monitor --udev --property</div>
                  </div>
                  <p style={{ margin: '0.4rem 0 0 0', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    Verifies major/minor, matches which <code>/etc/udev/rules.d/</code> rule fired, and catches
                    permission/symlink races.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. <code>termios</code> / PTY Playbook
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.7rem',
                      background: 'var(--bg-subtle)',
                      padding: '0.45rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--border)',
                      lineHeight: 1.45,
                    }}
                  >
                    <div>stty -a &lt; /dev/pts/3</div>
                    <div>ps -eo pid,pgid,tpgid,tty,stat,comm</div>
                    <div>kill -WINCH &lt;pid&gt;</div>
                    <div>stty sane &lt; /dev/pts/3</div>
                  </div>
                  <p style={{ margin: '0.4rem 0 0 0', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    Pinpoints stuck raw mode (<code>-icanon -echo</code>), background <code>SIGTTIN/SIGTTOU</code>{' '}
                    stops (<code>T</code>), or stale window sizes.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    3. Hung FUSE Mount Playbook
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.7rem',
                      background: 'var(--bg-subtle)',
                      padding: '0.45rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--border)',
                      lineHeight: 1.45,
                    }}
                  >
                    <div>cat /sys/fs/fuse/connections/*/waiting</div>
                    <div>ps -eo pid,stat,wchan:24,comm | grep D</div>
                    <div>cat /proc/&lt;pid&gt;/stack</div>
                    <div>echo 1 &gt; /sys/fs/fuse/connections/42/abort</div>
                  </div>
                  <p style={{ margin: '0.4rem 0 0 0', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    Confirms unanswered upcalls (<code>waiting &gt; 0</code>), exposes{' '}
                    <code>request_wait_answer</code> / <code>folio_wait_writeback</code>, and safely unblocks{' '}
                    <code>D</code>-state callers.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through all three triage panels from left to right when debugging a live incident across the
                kernel–userspace boundary:
              </p>
              <ul>
                <li>
                  <strong>Panel 1 — Device &amp; <code>udev</code> Playbook:</strong> Start with{' '}
                  <code>lsblk -o NAME,MAJ:MIN,UUID,MOUNTPOINT</code> to verify transient kernel names vs. UUIDs. Use{' '}
                  <code>udevadm info -q all -n /dev/nvme0n1</code> to inspect exported properties,{' '}
                  <code>udevadm test /sys/block/nvme0n1</code> to dry-run matching rules in{' '}
                  <code>/etc/udev/rules.d/</code>, and <code>udevadm monitor --udev --property</code> to catch{' '}
                  <code>KERNEL</code> vs. <code>UDEV</code> permission/symlink races.
                </li>
                <li>
                  <strong>Panel 2 — <code>termios</code> / PTY Playbook:</strong> Run <code>stty -a &lt; /dev/pts/3</code>{' '}
                  to spot wedged Raw mode flags (<code>-icanon -echo</code>) or <code>tostop</code>. Check{' '}
                  <code>ps -eo pid,pgid,tpgid,tty,stat,comm</code> to see whether <code>PGID == TPGID</code> or a
                  background job is stopped (<code>STAT=T</code>) on <code>SIGTTIN</code>/<code>SIGTTOU</code>. Use{' '}
                  <code>kill -WINCH &lt;pid&gt;</code> for garbled line wrapping and <code>stty sane</code> to recover a
                  corrupted terminal.
                </li>
                <li>
                  <strong>Panel 3 — Hung FUSE Mount Playbook:</strong> Check{' '}
                  <code>cat /sys/fs/fuse/connections/*/waiting</code>—any mount with <code>waiting &gt; 0</code> has
                  unanswered upcalls. Find blocked callers via <code>ps ... | grep D</code>, confirm kernel wait site
                  with <code>cat /proc/&lt;pid&gt;/stack</code> (<code>request_wait_answer</code> or{' '}
                  <code>folio_wait_writeback</code>), and write <code>1</code> to{' '}
                  <code>/sys/fs/fuse/connections/&lt;id&gt;/abort</code> to unblock callers immediately.
                </li>
              </ul>
              <Callout kind="production" title="Inspecting the Exact FUSE Connection ID">
                Match a hung mountpoint to its sysfs directory using <code>stat -c &quot;%d&quot; /mnt/fuse</code> (or{' '}
                <code>mountinfo</code> major:minor <code>0:&lt;conn_id&gt;</code>): the minor device number of the
                anonymous FUSE superblock is literally the directory name under{' '}
                <code>/sys/fs/fuse/connections/&lt;conn_id&gt;/</code>!
              </Callout>
            </>
          ),
        },
        {
          id: 'interactive-lab-device-model-fuse',
          title: 'Interactive Lab: Device Model, TTY/PTY & FUSE Simulator',
          subtitle: 'Predict → Observe → Explain across udev Hotplug, n_tty/PTY, FUSE Reclaim Deadlock & Linux 6.9/6.14 SOTA',
          tag: 'Interactive Lab',
          fragments: 0,
          takeaway:
            'Explore how probe ordering races devtmpfs vs udev symlinks, how n_tty switches between canonical and raw PTY modes, how BDI_CAP_STRICTLIMIT prevents FUSE reclaim deadlocks, and how FUSE_PASSTHROUGH & FUSE-over-io_uring scale.',
          visual: <DeviceModelFuseLab />,
          notes: (
            <>
              <p>
                Guide yourself through all four hands-on experiments in <code>DeviceModelFuseLab</code> using the{' '}
                <strong>Predict → Observe → Explain</strong> cycle:
              </p>
              <ul>
                <li>
                  <strong>Experiment 1 — <code>1. sysfs &amp; udev Hotplug</code>:</strong> Lock in your prediction on Step
                  1, then toggle <strong>Boot Probe Race Order</strong> between <em>Boot A (Internal SATA first)</em>{' '}
                  and <em>Boot B (USB Probes Faster)</em> while stepping 1 → 4. Watch <code>/dev/sda</code> and{' '}
                  <code>/dev/sdb</code> swap identities while <code>udev</code>&rsquo;s <code>by-uuid</code> and{' '}
                  <code>by-id</code> symlinks automatically retarget to keep mounts invariant.
                </li>
                <li>
                  <strong>Experiment 2 — <code>2. TTY / PTY &amp; Job Control</code>:</strong> Toggle{' '}
                  <code>termios</code> between <strong>Canonical</strong> (<code>ICANON | ECHO | ISIG</code>) and{' '}
                  <strong>Raw</strong> (<code>~ICANON &amp; ~ISIG</code>) across steps 1 → 4. Watch how byte{' '}
                  <code>0x03</code> (<code>Ctrl-C</code>) is converted into <code>SIGINT</code> in Canonical mode
                  (returning <code>EINTR</code>) vs. passed straight to <code>read(0)</code> in Raw mode.
                </li>
                <li>
                  <strong>Experiment 3 — <code>3. FUSE Reclaim Deadlock</code>:</strong> Compare{' '}
                  <strong>Broken Naive FUSE</strong> against <strong>Linux Kernel Safe</strong> (
                  <code>BDI_CAP_STRICTLIMIT + GFP_NOFS</code>). Step to Steps 3–4 to see how unbounded dirty pages +
                  daemon <code>malloc()</code> freezes reclaim in <code>D</code>-state, whereas ~1% dirty capping +{' '}
                  <code>mlockall()</code> keeps <code>/sys/fs/fuse/.../waiting</code> draining.
                </li>
                <li>
                  <strong>Experiment 4 — <code>4. /dev/fuse vs. 6.9+ &amp; 6.14+</code>:</strong> Switch between{' '}
                  <strong>Classic <code>/dev/fuse</code></strong>, <strong>Linux 6.9+ <code>FUSE_PASSTHROUGH</code></strong>,
                  and <strong>Linux 6.14+ FUSE-over-<code>io_uring</code></strong> to compare Ring 3/0 crossings,{' '}
                  <code>fc-&gt;lock</code> vs. per-CPU SQ/CQ rings, and which workloads each engine targets.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-fuse-sota-triage',
          title: 'Retrieval Check: FUSE SOTA & Production Forensics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.3.2',
          fragments: 0,
          takeaway:
            'FUSE_PASSTHROUGH (6.9+) eliminates userspace bounces for local backing files; FUSE-over-io_uring (6.14+) eliminates global fc->lock and /dev/fuse syscall overhead for remote userspace FUSE; sysfs waiting + abort diagnose and recover D-state mounts.',
          visual: (
            <CheckQuestion
              scenario="On a Linux 6.14 production node, a team runs two workloads: (1) an encrypted remote cloud-object FUSE daemon serving 16-core concurrent reads across a 100 Gbps NIC, and (2) an incident on another host where df hangs in D-state on /mnt/s3 with waiting=84 in /sys/fs/fuse/connections/37/waiting."
              prompt="Which combination of SOTA FUSE mechanism and emergency triage action is right for (1) and (2)?"
              options={[
                {
                  id: 'a',
                  label: '(1) Use FUSE_PASSTHROUGH since it encrypts remote S3 buckets in Ring 0; (2) run kill -9 on df repeatedly',
                  detail: 'FUSE_PASSTHROUGH requires a local backing kernel fd (cannot run userspace crypto/S3), and kill -9 cannot wake TASK_UNINTERRUPTIBLE D-state tasks.',
                },
                {
                  id: 'b',
                  label: '(1) Use FUSE-over-io_uring (Linux 6.14+) for lock-free per-CPU userspace rings; (2) inspect /proc/<pid>/stack and write 1 to /sys/fs/fuse/connections/37/abort to unblock D-state callers',
                  detail: 'Per-CPU io_uring rings eliminate global fc->lock & /dev/fuse read/write syscalls; aborting connection 37 completes stuck requests with -ECONNABORTED.',
                },
                {
                  id: 'c',
                  label: '(1) Enable n_tty ICANON on /dev/fuse; (2) reload systemd-udevd with udevadm control --reload',
                  detail: 'n_tty is for terminals and udevd does not manage FUSE mount request queues.',
                },
                {
                  id: 'd',
                  label: '(1) Lower max_background to 1 to avoid congestion; (2) unmount /dev/ptmx to clear waiting requests',
                  detail: 'Lowering max_background throttles concurrency further, and /dev/ptmx is the PTY multiplexer, unrelated to FUSE.',
                },
              ]}
              correctId="b"
              explanation="Because workload (1) performs userspace encryption and remote object-store I/O (no local backing file), FUSE-over-io_uring (Linux 6.14+) scales it across per-CPU SQ/CQ rings without /dev/fuse lock contention. For (2), aborting connection 37 via /sys/fs/fuse/connections/37/abort immediately fails stuck in-flight upcalls with -ECONNABORTED and unblocks D-state processes."
            />
          ),
          notes: (
            <>
              <p>
                Verify both parts of the answer:
              </p>
              <ul>
                <li>
                  <strong>Workload (1) — Why FUSE-over-<code>io_uring</code> (not <code>FUSE_PASSTHROUGH</code>):</strong>{' '}
                  <code>FUSE_PASSTHROUGH</code> only accelerates reads/writes backed by a local kernel fd; an encrypted
                  remote S3 daemon must process bytes in Ring 3, so Linux 6.14+ per-CPU <code>io_uring</code> queues
                  remove the global <code>fc-&gt;lock</code> bottleneck.
                </li>
                <li>
                  <strong>Workload (2) — Why sysfs <code>abort</code> (not <code>kill -9</code>):</strong> A{' '}
                  <code>D</code>-state process ignores <code>SIGKILL</code> until the kernel wait completes; checking{' '}
                  <code>/proc/&lt;pid&gt;/stack</code> confirms FUSE wait, and writing <code>1</code> to{' '}
                  <code>/sys/fs/fuse/connections/37/abort</code> fails stuck upcalls with <code>-ECONNABORTED</code>.
                </li>
              </ul>
              <p>
                With Chapter 8 complete, you now see the full Linux kernel–userspace boundary across all three major
                subsystems: <strong>Device Model (<code>sysfs</code>/<code>devtmpfs</code>/<code>udev</code>)</strong>,{' '}
                <strong>Terminals (<code>n_tty</code>/PTY/<code>PGID</code>)</strong>, and{' '}
                <strong>Userspace Filesystems (FUSE, Reclaim Deadlock Guards, Passthrough &amp; io_uring)</strong>.
                Next in <strong>Chapter 9</strong>, we synthesize the entire OS into Kernel Architectures, Containers,
                and MicroVMs!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
