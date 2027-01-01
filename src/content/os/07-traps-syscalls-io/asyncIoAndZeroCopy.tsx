import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment } from '@/primitives';
import { IoUringLab } from './labs/IoUringLab';

function ReactorProactorRingAnatomyVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
      {/* Reactor vs Proactor Strip */}
      <div className="lab-grid-2">
        <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', padding: '0.48rem 0.6rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>
            Reactor / Readiness Model (<code>epoll</code>, <code>kqueue</code>)
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            Kernel tells you <em>“FD is ready”</em> → your thread still executes a synchronous{' '}
            <code>recv()</code> / <code>send()</code> syscall to move bytes (<strong>1 wait + N I/O syscalls</strong>;
            regular buffered files always report ready and still block on disk misses!).
          </div>
        </div>
        <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.48rem 0.6rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>
            Proactor / Completion Model (<code>io_uring</code>)
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            App writes operation descriptors (<strong>SQEs</strong> — Submission Queue Entries) into shared RAM →
            kernel executes I/O &amp; DMA asynchronously and posts results (<strong>CQEs</strong> — Completion Queue
            Entries) → app reaps completions with <strong>0 syscalls</strong>!
          </div>
        </div>
      </div>

      {/* Shared-Memory SQ/CQ Ring Layout SVG */}
      <div className="panel-box" style={{ padding: '0.48rem 0.65rem' }}>
        <div className="panel-box-title" style={{ marginBottom: '0.28rem' }}>
          <code>io_uring</code> Shared-Memory Ring Anatomy (Single-Producer / Single-Consumer Unidirectional Ownership)
        </div>
        <svg viewBox="0 0 860 156" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <defs>
            <marker id="ur-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
            <marker id="ur-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
            </marker>
          </defs>

          {/* Left: Userspace */}
          <rect x="8" y="10" width="160" height="136" rx="6" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="88" y="30" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="700" fontFamily="monospace">Userspace (Ring 3)</text>
          <text x="88" y="54" textAnchor="middle" fill="var(--text)" fontSize="8.4" fontFamily="monospace">1. Write SQE[tail]</text>
          <text x="88" y="68" textAnchor="middle" fill="var(--accent)" fontSize="8" fontWeight="700" fontFamily="monospace">store_release(sq-&gt;tail)</text>
          <line x1="22" y1="80" x2="154" y2="80" stroke="var(--border)" strokeDasharray="3 3" />
          <text x="88" y="99" textAnchor="middle" fill="var(--ok)" fontSize="8" fontWeight="700" fontFamily="monospace">load_acquire(cq-&gt;tail)</text>
          <text x="88" y="113" textAnchor="middle" fill="var(--text)" fontSize="8.4" fontFamily="monospace">4. Reap CQE (0 traps!)</text>
          <text x="88" y="128" textAnchor="middle" fill="var(--text-muted)" fontSize="7.9" fontFamily="monospace">store_release(cq-&gt;head)</text>

          {/* Center: mmap'd Shared Memory Rings */}
          <rect x="218" y="6" width="424" height="144" rx="6" fill="color-mix(in srgb, var(--purple) 6%, var(--bg-subtle))" stroke="var(--purple)" strokeDasharray="4 3" strokeWidth="1.4" />
          <text x="430" y="22" textAnchor="middle" fill="var(--purple)" fontSize="9.4" fontWeight="700" fontFamily="monospace">
            mmap() Shared Kernel/User Pages (Zero Copy, Lock-Free SPSC)
          </text>

          {/* SQ Ring */}
          <rect x="234" y="30" width="392" height="50" rx="5" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
          <text x="430" y="45" textAnchor="middle" fill="var(--accent)" fontSize="8.8" fontWeight="700" fontFamily="monospace">
            Submission Queue (SQ · 64 B SQEs) — User owns tail, Kernel owns head
          </text>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const sx = 248 + i * 61;
            const active = i >= 1 && i <= 3;
            return (
              <g key={i}>
                <rect x={sx} y="51" width="55" height="22" rx="3" fill={active ? 'color-mix(in srgb, var(--accent) 18%, var(--bg-subtle))' : 'var(--bg-subtle)'} stroke={active ? 'var(--accent)' : 'var(--border)'} />
                <text x={sx + 27} y="65" textAnchor="middle" fill="var(--text)" fontSize="7.6" fontFamily="monospace">
                  {i === 1 ? 'H:SQE1' : i === 2 ? 'SQE2' : i === 3 ? 'SQE3' : i === 4 ? 'T:—' : `slot ${i}`}
                </text>
              </g>
            );
          })}

          {/* CQ Ring */}
          <rect x="234" y="90" width="392" height="50" rx="5" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
          <text x="430" y="105" textAnchor="middle" fill="var(--ok)" fontSize="8.8" fontWeight="700" fontFamily="monospace">
            Completion Queue (CQ · 16 B CQEs) — Kernel owns tail, User owns head
          </text>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const sx = 248 + i * 61;
            const ready = i >= 1 && i <= 2;
            return (
              <g key={i}>
                <rect x={sx} y="111" width="55" height="22" rx="3" fill={ready ? 'color-mix(in srgb, var(--ok) 18%, var(--bg-subtle))' : 'var(--bg-subtle)'} stroke={ready ? 'var(--ok)' : 'var(--border)'} />
                <text x={sx + 27} y="125" textAnchor="middle" fill="var(--text)" fontSize="7.6" fontFamily="monospace">
                  {i === 1 ? 'H:+4K' : i === 2 ? '+16K' : i === 3 ? 'T:—' : `slot ${i}`}
                </text>
              </g>
            );
          })}

          {/* Right: Kernel Engine */}
          <rect x="692" y="10" width="160" height="136" rx="6" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
          <text x="772" y="30" textAnchor="middle" fill="var(--ok)" fontSize="10" fontWeight="700" fontFamily="monospace">Kernel (Ring 0)</text>
          <text x="772" y="54" textAnchor="middle" fill="var(--accent)" fontSize="8" fontWeight="700" fontFamily="monospace">load_acquire(sq-&gt;tail)</text>
          <text x="772" y="68" textAnchor="middle" fill="var(--text)" fontSize="8.4" fontFamily="monospace">2. Dispatch NVMe / Net</text>
          <line x1="706" y1="80" x2="838" y2="80" stroke="var(--border)" strokeDasharray="3 3" />
          <text x="772" y="99" textAnchor="middle" fill="var(--text)" fontSize="8.4" fontFamily="monospace">3. Write CQE[tail]</text>
          <text x="772" y="113" textAnchor="middle" fill="var(--ok)" fontSize="8" fontWeight="700" fontFamily="monospace">store_release(cq-&gt;tail)</text>
          <text x="772" y="128" textAnchor="middle" fill="var(--text-muted)" fontSize="7.4" fontFamily="monospace">1 io_uring_enter (or 0 SQPOLL poll)</text>

          {/* Flow Arrows */}
          <path d="M 168 56 L 230 56" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ur-arr-acc)" />
          <path d="M 626 56 L 688 56" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ur-arr-acc)" />
          <path d="M 692 118 L 630 118" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ur-arr-ok)" />
          <path d="M 234 118 L 172 118" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ur-arr-ok)" />
        </svg>
      </div>
    </div>
  );
}

function AsyncIoComparisonVisual() {
  const rows = [
    {
      api: 'epoll / kqueue',
      model: 'Readiness-based',
      files: 'Broken for buffered regular files (always "ready", blocks in read())',
      syscalls: '1 epoll_wait + N read/write syscalls',
      verdict: 'Great for <100k conn sockets; trap-bound at millions of ops/s',
      tone: 'var(--warn)',
    },
    {
      api: 'Linux libaio',
      model: 'Completion-based',
      files: 'Async ONLY for aligned O_DIRECT (unbuffered page-cache bypass) block I/O; blocks on metadata',
      syscalls: '2 syscalls (io_submit + io_getevents)',
      verdict: 'Legacy DB storage only; cannot handle sockets, pipes, or buffered I/O',
      tone: 'var(--danger)',
    },
    {
      api: 'io_uring (Linux 5.1+)',
      model: 'Shared-memory SPSC SQ/CQ Rings',
      files: 'Unified async for files, sockets, timers, openat, accept, sendzc',
      syscalls: '0–1 syscall per batch (0 with SQPOLL kernel polling thread + ring reap)',
      verdict: 'Production SOTA: batching + DEFER_TASKRUN + multishot CQE_F_MORE',
      tone: 'var(--ok)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      <table className="state-trace-table">
        <thead>
          <tr>
            <th>Async I/O API</th>
            <th>Model</th>
            <th>File &amp; Socket Coverage</th>
            <th>Syscall Cost</th>
            <th>Scaling Verdict</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.api}>
              <td>
                <strong style={{ color: r.tone }}>{r.api}</strong>
              </td>
              <td className="mono" style={{ fontSize: '0.75rem' }}>
                {r.model}
              </td>
              <td style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{r.files}</td>
              <td className="mono" style={{ fontSize: '0.74rem' }}>
                {r.syscalls}
              </td>
              <td style={{ fontSize: '0.78rem' }}>{r.verdict}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="lab-grid-3">
        <Fragment index={1}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
            <div className="panel-box-title">IORING_SETUP_DEFER_TASKRUN</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Runs async completion <code>task_work</code> inline on the submitting thread during{' '}
              <code>io_uring_enter()</code> — eliminating cross-core IPIs, lock contention, and cache-line bouncing on
              thread-per-core servers.
            </div>
          </div>
        </Fragment>
        <Fragment index={2}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
            <div className="panel-box-title">Multishot Ops (IORING_CQE_F_MORE)</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              A single armed <code>accept</code> or <code>recv</code> SQE paired with a registered buffer ring posts
              hundreds of CQEs (flagged <code>CQE_F_MORE</code>) without re-submitting an SQE per event.
            </div>
          </div>
        </Fragment>
        <Fragment index={3}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
            <div className="panel-box-title">Registered Files &amp; Fixed Buffers</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Pre-registering FDs and page-pinned DMA buffers avoids per-I/O atomic <code>fget/fput</code> refcount
              bouncing and repeated <code>get_user_pages()</code> overhead.
            </div>
          </div>
        </Fragment>
      </div>
    </div>
  );
}

function ZeroCopyMatrixVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
      {/* Classic Data-Copy Paths SVG Comparison */}
      <div className="panel-box" style={{ padding: '0.45rem 0.65rem' }}>
        <div className="panel-box-title" style={{ marginBottom: '0.26rem' }}>
          Data-Copy Paths: Traditional <code>read()+write()</code> vs. <code>sendfile()</code> vs. <code>MSG_ZEROCOPY</code> vs. Header-Data Split RX
        </div>
        <svg viewBox="0 0 860 132" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Row 1: read() + write() */}
          <text x="6" y="21" fill="var(--danger)" fontSize="8.6" fontWeight="700" fontFamily="monospace">1. read()+write()</text>
          <rect x="132" y="7" width="88" height="22" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="176" y="21" textAnchor="middle" fill="var(--text)" fontSize="7.8" fontFamily="monospace">NVMe Disk</text>
          <text x="242" y="21" textAnchor="middle" fill="var(--accent)" fontSize="7.5" fontFamily="monospace">DMA →</text>
          <rect x="266" y="7" width="96" height="22" rx="3" fill="var(--bg-subtle)" stroke="var(--accent)" />
          <text x="314" y="21" textAnchor="middle" fill="var(--text)" fontSize="7.8" fontFamily="monospace">Page Cache</text>
          <text x="394" y="21" textAnchor="middle" fill="var(--danger)" fontSize="7.5" fontWeight="700" fontFamily="monospace">CPU copy →</text>
          <rect x="426" y="7" width="90" height="22" rx="3" fill="color-mix(in srgb, var(--danger) 14%, var(--bg-subtle))" stroke="var(--danger)" />
          <text x="471" y="21" textAnchor="middle" fill="var(--text)" fontSize="7.8" fontFamily="monospace">User Buf</text>
          <text x="548" y="21" textAnchor="middle" fill="var(--danger)" fontSize="7.5" fontWeight="700" fontFamily="monospace">CPU copy →</text>
          <rect x="580" y="7" width="94" height="22" rx="3" fill="var(--bg-subtle)" stroke="var(--warn)" />
          <text x="627" y="21" textAnchor="middle" fill="var(--text)" fontSize="7.8" fontFamily="monospace">Socket Buf</text>
          <text x="696" y="21" textAnchor="middle" fill="var(--accent)" fontSize="7.5" fontFamily="monospace">DMA →</text>
          <rect x="720" y="7" width="134" height="22" rx="3" fill="color-mix(in srgb, var(--danger) 10%, var(--bg-subtle))" stroke="var(--danger)" />
          <text x="787" y="21" textAnchor="middle" fill="var(--danger)" fontSize="7.6" fontWeight="700" fontFamily="monospace">NIC (4 traps, 2 copies)</text>

          {/* Row 2: sendfile() */}
          <text x="6" y="53" fill="var(--ok)" fontSize="8.6" fontWeight="700" fontFamily="monospace">2. sendfile()</text>
          <rect x="132" y="39" width="88" height="22" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="176" y="53" textAnchor="middle" fill="var(--text)" fontSize="7.8" fontFamily="monospace">NVMe Disk</text>
          <text x="242" y="53" textAnchor="middle" fill="var(--accent)" fontSize="7.5" fontFamily="monospace">DMA →</text>
          <rect x="266" y="39" width="96" height="22" rx="3" fill="color-mix(in srgb, var(--ok) 14%, var(--bg-subtle))" stroke="var(--ok)" />
          <text x="314" y="53" textAnchor="middle" fill="var(--text)" fontSize="7.8" fontFamily="monospace">Page Cache</text>
          <line x1="364" y1="50" x2="716" y2="50" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="5 3" />
          <text x="540" y="46" textAnchor="middle" fill="var(--ok)" fontSize="7.4" fontWeight="700" fontFamily="monospace">Scatter-Gather DMA ptrs (0 CPU copies! + kTLS kernel TLS)</text>
          <rect x="720" y="39" width="134" height="22" rx="3" fill="color-mix(in srgb, var(--ok) 14%, var(--bg-subtle))" stroke="var(--ok)" />
          <text x="787" y="53" textAnchor="middle" fill="var(--ok)" fontSize="7.6" fontWeight="700" fontFamily="monospace">NIC TX (0 user copies)</text>

          {/* Row 3: MSG_ZEROCOPY */}
          <text x="6" y="85" fill="var(--accent)" fontSize="8.6" fontWeight="700" fontFamily="monospace">3. MSG_ZEROCOPY</text>
          <rect x="132" y="71" width="150" height="22" rx="3" fill="color-mix(in srgb, var(--accent) 14%, var(--bg-subtle))" stroke="var(--accent)" />
          <text x="207" y="85" textAnchor="middle" fill="var(--text)" fontSize="7.8" fontFamily="monospace">Pinned User Buf (≥10K)</text>
          <line x1="284" y1="82" x2="716" y2="82" stroke="var(--accent)" strokeWidth="1.8" />
          <text x="500" y="78" textAnchor="middle" fill="var(--accent)" fontSize="7.6" fontWeight="700" fontFamily="monospace">get_user_pages() → NIC DMA → async MSG_ERRQUEUE / CQE</text>
          <rect x="720" y="71" width="134" height="22" rx="3" fill="color-mix(in srgb, var(--accent) 12%, var(--bg-subtle))" stroke="var(--accent)" />
          <text x="787" y="85" textAnchor="middle" fill="var(--accent)" fontSize="7.6" fontWeight="700" fontFamily="monospace">NIC TX (0 CPU copy)</text>

          {/* Row 4: NIC Header-Data Split RX */}
          <text x="6" y="117" fill="var(--purple)" fontSize="8.6" fontWeight="700" fontFamily="monospace">4. HDS Zero-Copy RX</text>
          <rect x="132" y="103" width="106" height="22" rx="3" fill="color-mix(in srgb, var(--purple) 15%, var(--bg-subtle))" stroke="var(--purple)" />
          <text x="185" y="117" textAnchor="middle" fill="var(--purple)" fontSize="7.8" fontWeight="700" fontFamily="monospace">NIC RSS + HDS</text>
          <text x="278" y="117" textAnchor="middle" fill="var(--text-muted)" fontSize="7.4" fontFamily="monospace">Headers →</text>
          <rect x="314" y="103" width="128" height="22" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="378" y="117" textAnchor="middle" fill="var(--text)" fontSize="7.6" fontFamily="monospace">Host Kernel TCP Stack</text>
          <text x="504" y="117" textAnchor="middle" fill="var(--purple)" fontSize="7.5" fontWeight="700" fontFamily="monospace">4K Payload DMA →</text>
          <rect x="562" y="103" width="292" height="22" rx="3" fill="color-mix(in srgb, var(--purple) 14%, var(--bg-subtle))" stroke="var(--purple)" />
          <text x="708" y="117" textAnchor="middle" fill="var(--purple)" fontSize="7.4" fontWeight="700" fontFamily="monospace">User Ring (io_uring ZC Rx) / GPU HBM (High-Bandwidth Mem)</text>
        </svg>
      </div>

      <div className="lab-grid-2">
        <Fragment index={0}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
            <div className="panel-box-title">Zero-Copy Transmit (TX) — Software Knows the Buffer</div>
            <div className="kv-list" style={{ fontSize: '0.76rem' }}>
              <div>
                <strong><code>sendfile()</code> / <code>splice()</code>:</strong> Page cache → NIC scatter-gather DMA (0
                user copies). Pair with <code>kTLS</code> (in-kernel TLS encryption offload) for encrypted CDN/video
                serving.
              </div>
              <div>
                <strong><code>MSG_ZEROCOPY</code> / <code>io_uring SEND_ZC</code>:</strong> Pins user pages via{' '}
                <code>get_user_pages()</code> and notifies reuse via <code>MSG_ERRQUEUE</code> / 2nd CQE — beats{' '}
                <code>memcpy</code> only above <strong>~10 KiB</strong>!
              </div>
            </div>
          </div>
        </Fragment>

        <Fragment index={1}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
            <div className="panel-box-title">Zero-Copy Receive (RX) — Needs NIC Header-Data Split</div>
            <div className="kv-list" style={{ fontSize: '0.76rem' }}>
              <div>
                <strong><code>io_uring</code> ZC Rx vs. <code>TCP_ZEROCOPY_RECEIVE</code>:</strong> Uses NIC{' '}
                <strong>RSS</strong> (Receive Side Scaling flow steering) + <strong>HDS</strong> (Header-Data Split)
                with persistent buffer pools to avoid per-batch <code>mmap</code> TLB shootdowns.{' '}
                <strong><code>AF_XDP</code></strong> redirects raw frames into a userspace <code>UMEM</code> (Userspace
                Memory DMA ring) at DPDK speeds.
              </div>
              <div>
                <strong>DevMem TCP (Linux 6.12+):</strong> NIC HDS keeps TCP headers in host RAM while DMAing payloads
                directly into <strong>GPU / TPU HBM</strong> (High-Bandwidth Memory) over PCIe Peer-to-Peer (P2P)!
              </div>
            </div>
          </div>
        </Fragment>
      </div>
    </div>
  );
}

export const asyncIoAndZeroCopyTopic: Topic = {
  id: 'high-throughput-async-io',
  number: '7.5',
  title: 'High-Throughput Async I/O & Zero-Copy',
  summary:
    'Why epoll and libaio bottleneck at millions of IOPS, interactive io_uring SQ/CQ shared-memory rings with release/acquire ordering and SQPOLL, zero-copy TX/RX (sendfile, MSG_ZEROCOPY, io_uring ZC Rx, AF_XDP, DevMem TCP), and 400 Gbps DRAM bandwidth saturation math.',
  status: 'ready',
  sections: [
    {
      id: 'io-uring-shared-rings',
      number: '7.5.1',
      title: 'Limits of epoll/libaio & io_uring Shared-Memory Rings',
      depth: 'mechanism',
      summary:
        'Contrasting readiness-based epoll and O_DIRECT-only libaio against io_uring’s lock-free SQ/CQ rings, batching, SQPOLL, DEFER_TASKRUN, and multishot completions.',
      prerequisites: ['Section 7.1 (Syscall Boundary Cost)', 'Chapter 5 (Release/Acquire Memory Ordering)'],
      terms: ['epoll', 'libaio', 'io_uring', 'SQE', 'CQE', 'SQPOLL', 'DEFER_TASKRUN', 'IORING_CQE_F_MORE', 'smp_store_release', 'smp_load_acquire'],
      slides: [
        {
          id: 'reactor-vs-proactor-io-uring-anatomy',
          title: 'Readiness (Reactor) vs. Completion (Proactor) & io_uring Ring Anatomy',
          subtitle: 'Shifting from “tell me when to call read()” to lock-free shared-memory submission and completion queues.',
          tag: 'Async I/O Foundations',
          takeaway:
            'io_uring replaces readiness notifications with two mmap’d SPSC rings (SQ & CQ) governed by unidirectional head/tail ownership and release/acquire memory barriers.',
          visual: <ReactorProactorRingAnatomyVisual />,
          terms: ['Reactor', 'Proactor', 'io_uring', 'SQE', 'CQE', 'SPSC ring', 'smp_store_release', 'smp_load_acquire'],
          notes: (
            <>
              <p>
                Every asynchronous I/O interface follows one of two fundamental patterns:
              </p>
              <ul>
                <li>
                  <strong>Reactor (Readiness-Based — <code>epoll</code> / <code>kqueue</code>):</strong> You ask the
                  kernel which FDs are ready, then your thread performs the actual data transfer via synchronous{' '}
                  <code>recv()</code>/<code>send()</code> syscalls. Simple, but trap-bound at millions of ops/sec and
                  fundamentally broken for buffered regular disk files (which always report “ready” even on page-cache
                  misses).
                </li>
                <li>
                  <strong>Proactor (Completion-Based — <code>io_uring</code>):</strong> You describe the full I/O
                  operation (opcode, FD, buffer address, length) in a 64-byte <strong>Submission Queue Entry (SQE)</strong>{' '}
                  inside shared memory. The kernel executes the operation asynchronously and writes a 16-byte{' '}
                  <strong>Completion Queue Entry (CQE)</strong> containing the final result (<code>res</code> bytes or{' '}
                  <code>-errno</code>).
                </li>
              </ul>
              <p>
                Because each ring is strictly <strong>Single-Producer / Single-Consumer (SPSC)</strong> across Ring 3 and
                Ring 0, neither side ever takes a mutex: userspace only writes <code>sq-&gt;tail</code> and{' '}
                <code>cq-&gt;head</code>, while the kernel only writes <code>sq-&gt;head</code> and{' '}
                <code>cq-&gt;tail</code> — synchronized purely via <code>smp_store_release</code> /{' '}
                <code>smp_load_acquire</code> pairs (Chapter 5).
              </p>
            </>
          ),
        },
        {
          id: 'epoll-libaio-to-io-uring',
          title: 'Why epoll & libaio Hit a Wall — and How io_uring Unifies Async I/O',
          subtitle: 'Replacing per-op readiness traps with lock-free shared-memory submission and completion rings.',
          tag: 'Async Architecture',
          fragments: 3,
          takeaway:
            'io_uring replaces per-operation syscalls with a unified completion-based SPSC ring protocol, amortizing traps to 0–1 per batch across both storage and networking.',
          visual: <AsyncIoComparisonVisual />,
          terms: ['epoll', 'libaio', 'io_uring', 'DEFER_TASKRUN', 'IORING_CQE_F_MORE', 'registered buffers'],
          notes: (
            <>
              <p>
                For two decades, Linux high-concurrency servers split into two awkward worlds: <code>epoll</code> for
                sockets and <code>libaio</code> (or thread pools) for disk files. Both hit severe scaling limits once
                NVMe drives reached 1–3 million IOPS and NICs crossed 100 Gbps:
              </p>
              <ul>
                <li>
                  <strong><code>epoll</code> is readiness-based:</strong> It only tells you an FD is ready — you still
                  pay a separate <code>read()</code> or <code>write()</code> syscall for every active connection (2
                  syscalls per op). Worse, regular buffered files in the page cache always report “ready” to{' '}
                  <code>epoll</code>, so calling <code>read()</code> on a cache miss still blocks the event-loop thread!
                </li>
                <li>
                  <strong><code>libaio</code> is brittle:</strong> It requires strict <code>O_DIRECT</code> block-aligned
                  buffers, silently falls back to synchronous blocking on filesystem metadata or extent allocation, and
                  cannot touch sockets or buffered files.
                </li>
              </ul>
              <p>
                <strong><code>io_uring</code></strong> (introduced by Jens Axboe in Linux 5.1) solves both via a pair of
                shared-memory single-producer/single-consumer (SPSC) ring buffers mapped between userspace and the
                kernel: a <strong>Submission Queue (SQ)</strong> of 64-byte SQEs and a{' '}
                <strong>Completion Queue (CQ)</strong> of 16-byte CQEs. Operations that can finish non-blockingly execute
                inline on the fast path; anything that would block (e.g., page-cache miss or socket backpressure) is
                seamlessly handed off to kernel async poll/<strong><code>io-wq</code></strong> (kernel async worker
                threads) or deferred per-thread <strong><code>task_work</code></strong> callbacks without ever stalling
                the caller. Pre-registering FDs and buffers eliminates per-I/O atomic <code>fget/fput</code> file
                refcount bouncing and repeated <code>get_user_pages()</code> page-pinning walks.
              </p>
              <Callout kind="production" title="Database Storage Engines: Buffered io-wq vs. O_DIRECT + IOPOLL">
                Storage engines (<strong>ScyllaDB</strong>, <strong>RocksDB</strong>, <strong>Ceph Crimson</strong>,{' '}
                <strong>TigerBeetle</strong>, PostgreSQL 18) distinguish two <code>io_uring</code> storage paths:
                <br />• <strong>Buffered <code>io_uring</code>:</strong> Uses the OS page cache; cache hits finish inline
                in nanoseconds, while misses offload to <code>io-wq</code> kernel worker threads (unbounded bursts can
                spawn excessive kernel workers — cap via <code>IORING_REGISTER_IOWQ_MAX_WORKERS</code>).
                <br />• <strong><code>O_DIRECT</code> + <code>IORING_SETUP_IOPOLL</code> + Registered Buffers:</strong>{' '}
                Bypasses the page cache and polls NVMe <strong><code>blk-mq</code></strong> hardware completion queues
                directly (tying back to Chapter 6 NVMe queues!) with zero IRQs, zero <code>io-wq</code> hops, and zero
                per-I/O page pinning — sustaining multi-million IOPS per core. Inspect live rings via{' '}
                <code>cat /proc/&lt;pid&gt;/fdinfo/&lt;fd&gt;</code> (<code>SqHead/Tail</code>, <code>CqHead/Tail</code>,{' '}
                <code>UserBufs</code>), and beware pre-Linux 5.12 <code>RLIMIT_MEMLOCK</code> (<code>ENOMEM</code>)
                failures when pinning fixed buffers in containers!
              </Callout>
              <Callout kind="pitfall" title="Attack Surface & Container Security (seccomp-bpf Visibility Gap)">
                Because <code>io_uring</code> multiplexes dozens of file, network, and process operations inside a single{' '}
                <code>io_uring_enter()</code> syscall, traditional syscall-number <strong><code>seccomp-bpf</code></strong>{' '}
                filters (Section 7.1.2) cannot inspect individual SQE opcodes living in shared memory! Cloud container
                platforms (e.g., Docker default profile, Google production hardening) therefore disable{' '}
                <code>io_uring</code> in untrusted multi-tenant sandboxes or enforce{' '}
                <code>IORING_REGISTER_RESTRICTIONS</code> opcode allowlists.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Efficient IO with io_uring',
              authors: 'Jens Axboe',
              venue: 'Linux Kernel Design Document (kernel.dk)',
              year: 2019,
            },
          ],
        },
        {
          id: 'io-uring-interactive-lab',
          title: 'Interactive Lab: io_uring SQ/CQ Rings, Memory Barriers & SQPOLL',
          subtitle: 'Stage batched SQEs with 0 syscalls, observe exact release/acquire barriers, and toggle SQPOLL for true 0-syscall I/O.',
          tag: 'Interactive Lab',
          takeaway:
            'Batching N SQEs amortizes trap cost to 1/N syscalls per op; SQPOLL eliminates submission syscalls completely while userspace always reaps CQEs with 0 syscalls.',
          visual: <IoUringLab />,
          terms: ['SQ ring', 'CQ ring', 'sq_head', 'sq_tail', 'cq_head', 'cq_tail', 'smp_store_release', 'smp_load_acquire', 'SQPOLL'],
          notes: (
            <>
              <p>
                Try running two experiments in the simulator above:
              </p>
              <ol>
                <li>
                  <strong>Batch Amortization (SQPOLL OFF):</strong> Click <strong>Batch +4 SQEs</strong> (0 syscalls),
                  then <strong>Submit Batch</strong> (1 <code>io_uring_enter()</code> syscall), then{' '}
                  <strong>Kernel Complete</strong> and <strong>Reap CQE</strong> (0 syscalls). Notice amortized cost
                  drops immediately to <strong>0.25 syscalls/op</strong> — vs. 1.0–2.0 syscalls/op in{' '}
                  <code>epoll</code> + <code>read()</code>. In production batches of 32–64 ops, syscall overhead
                  vanishes below 2% of total CPU!
                </li>
                <li>
                  <strong>True Zero-Syscall I/O (SQPOLL ON):</strong> Toggle <strong>SQPOLL: ON</strong>, push SQEs,
                  click <strong>SQPOLL Pick Up</strong>, complete, and reap. Because the dedicated kernel{' '}
                  <code>io_sq_thread</code> polls <code>sq-&gt;tail</code> directly in shared RAM, total syscalls stay at{' '}
                  <strong>0</strong>! (If the ring stays idle past <code>sq_thread_idle</code> ms, the kthread sleeps and
                  sets <code>IORING_SQ_NEED_WAKEUP</code> in shared ring flags so userspace knows to execute a single
                  wakeup <code>io_uring_enter()</code>.)
                </li>
              </ol>
              <Callout kind="invariant" title="Release/Acquire SPSC Ring Contract">
                Lock-free communication across Ring 3 and Ring 0 requires strict unidirectional index ownership and
                release/acquire pairs:
                <br />• <strong>SQ Ring:</strong> User writes <code>SQE[tail]</code> →{' '}
                <code>smp_store_release(&amp;sq-&gt;tail, tail + n)</code>; Kernel reads{' '}
                <code>smp_load_acquire(&amp;sq-&gt;tail)</code> before reading SQEs.
                <br />• <strong>CQ Ring:</strong> Kernel writes <code>CQE[tail]</code> →{' '}
                <code>smp_store_release(&amp;cq-&gt;tail, tail + n)</code>; User reads{' '}
                <code>smp_load_acquire(&amp;cq-&gt;tail)</code> before reading CQEs, then advances{' '}
                <code>cq-&gt;head</code> with a release store.
              </Callout>
            </>
          ),
        },
        {
          id: 'io-uring-barriers-seccomp-check',
          title: 'Prediction Check: io_uring Ring Memory Ordering & SQPOLL Visibility',
          subtitle: 'Verify the exact release/acquire synchronization invariant across shared user/kernel rings.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineer writes a custom Rust/C io_uring wrapper for an ARM64 server with IORING_SETUP_SQPOLL enabled. To submit a READ operation, the wrapper writes the fields into sqes[tail & mask] and then updates *sq->tail = tail + 1 using a plain non-atomic C store (NO smp_store_release barrier)."
              prompt="What intermittent failure can happen under SQPOLL on ARM64, and why?"
              options={[
                {
                  id: 'a',
                  label: 'The compiler or weakly-ordered ARM64 CPU can make the incremented sq->tail visible to the kernel SQPOLL thread BEFORE the SQE fields reach shared memory, causing the kernel to execute a half-written/stale SQE!',
                  detail: 'Just like dma_wmb() for NICs, SPSC ring publication requires smp_store_release(&sq->tail) paired with kernel smp_load_acquire(&sq->tail)',
                },
                {
                  id: 'b',
                  label: 'The kernel refuses to map the SQ ring unless userspace holds a pthread_mutex around every SQE write',
                  detail: 'io_uring SPSC rings are intentionally lock-free and never share a mutex with Ring 0',
                },
                {
                  id: 'c',
                  label: 'SQPOLL forces an automatic io_uring_enter() syscall on every SQE anyway, which acts as a full barrier',
                  detail: 'The entire point of active SQPOLL is polling sq->tail directly from a kernel thread with ZERO syscalls!',
                },
                {
                  id: 'd',
                  label: 'Nothing breaks because mmap() shared pages are always uncached strongly-ordered device memory',
                  detail: 'io_uring rings live in normal write-back cacheable DRAM, fully subject to ARM64 store-store reordering',
                },
              ]}
              correctId="a"
              explanation="With IORING_SETUP_SQPOLL, the kernel io_sq_thread runs concurrently on another core polling sq->tail with smp_load_acquire — with NO syscall in between! On weakly ordered CPUs like ARM64 (and under aggressive C/Rust compiler reordering on x86), a plain *sq->tail = tail + 1 can be reordered ahead of the stores populating sqes[tail & mask]. The kernel sees the new tail and immediately dispatches garbage or a stale previous SQE! Always publish ring tails/heads via liburing helpers (smp_store_release / smp_load_acquire)."
            />
          ),
          terms: ['io_uring', 'SQPOLL', 'smp_store_release', 'smp_load_acquire', 'ARM64', 'seccomp-bpf'],
          notes: (
            <>
              <p>
                Because <code>io_uring</code> rings live in normal write-back cacheable DRAM (not uncached device memory),
                an active <code>SQPOLL</code> kernel thread running on another core behaves exactly like a PCIe NIC
                polling a DMA ring: without a release barrier (<code>smp_store_release(&amp;sq-&gt;tail, ...)</code>)
                paired with the kernel’s <code>smp_load_acquire(&amp;sq-&gt;tail)</code>, ARM64 store-store reordering
                can publish the new tail index before the 64-byte SQE payload lands in shared RAM.
              </p>
              <p>
                <strong>Security companion check:</strong> Remember also why Docker/Kubernetes sandboxes restrict{' '}
                <code>io_uring_setup</code> by default — because SQEs live in shared memory rather than syscall
                registers, a classic <code>seccomp-bpf</code> filter inspecting only syscall numbers cannot see whether
                an <code>io_uring_enter()</code> batch contains benign <code>READ</code>s or forbidden{' '}
                <code>OPENAT</code>/<code>CONNECT</code>/<code>UNLINKAT</code> opcodes unless{' '}
                <code>IORING_REGISTER_RESTRICTIONS</code> is enforced!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'zero-copy-400g-math',
      number: '7.5.2',
      title: 'Zero-Copy Dataplanes (MSG_ZEROCOPY, AF_XDP, DevMem TCP) & 400 Gbps Math',
      depth: 'sota',
      summary:
        'sendfile/splice vs. MSG_ZEROCOPY crossover, why Zero-Copy RX needs NIC RSS + Header-Data Split (io_uring ZC Rx, AF_XDP, DevMem TCP), and deriving why 400 Gbps networking saturates server DRAM channels.',
      prerequisites: ['Section 7.3.2 (Bus-Master DMA & DDIO)', 'Section 7.5.1 (io_uring)'],
      terms: ['sendfile', 'splice', 'MSG_ZEROCOPY', 'MSG_ERRQUEUE', 'Header-Data Split', 'RSS', 'io_uring ZC Rx', 'AF_XDP', 'DevMem TCP', '400 Gbps', 'DDIO'],
      slides: [
        {
          id: 'zero-copy-tx-rx-mechanisms',
          title: 'Zero-Copy Transmit & Receive: From sendfile() to AF_XDP & DevMem TCP',
          subtitle: 'Why Zero-Copy TX has a ~10 KiB crossover — and why Zero-Copy RX demands NIC Header-Data Split.',
          tag: 'Production SOTA',
          fragments: 1,
          takeaway:
            'Zero-copy TX amortizes page-pinning only above ~10 KiB; Zero-copy RX requires NIC RSS + Header-Data Split to separate headers from 4 KiB-aligned payloads before DMA.',
          visual: <ZeroCopyMatrixVisual />,
          terms: ['sendfile', 'splice', 'MSG_ZEROCOPY', 'Header-Data Split', 'RSS', 'io_uring ZC Rx', 'AF_XDP', 'DevMem TCP'],
          notes: (
            <>
              <p>
                Eliminating CPU data copies differs dramatically between transmit and receive:
              </p>
              <ul>
                <li>
                  <strong>Transmit (TX) is software-initiated:</strong> The application already knows the exact memory
                  address and length of its payload. <code>sendfile()</code> (page-cache → socket, optionally paired with{' '}
                  <strong><code>kTLS</code></strong> in-kernel TLS encryption) and <code>MSG_ZEROCOPY</code> /{' '}
                  <code>io_uring IORING_OP_SEND_ZC</code> (user buffer → NIC <strong>scatter-gather DMA</strong>, which
                  stitches non-contiguous physical pages together in hardware) simply reference existing physical pages in
                  the NIC’s TX descriptor ring. However, <code>MSG_ZEROCOPY</code> must pin pages (
                  <code>get_user_pages()</code>), hold references until the NIC finishes transmitting and TCP receives the
                  ACK (or local TX completion), and notify userspace via the socket error queue (
                  <code>recvmsg(..., MSG_ERRQUEUE)</code>) so the app knows it can safely overwrite the buffer. Below ~10
                  KiB, copying bytes inside L1/L2 cache is faster than paying page-pinning + notification overhead!
                </li>
                <li>
                  <strong>Receive (RX) is hardware-initiated:</strong> When a packet hits a 400G NIC, the NIC does not
                  yet know which user buffer belongs to it, and the packet starts with variable-length Ethernet + IP +
                  TCP headers (54–66 bytes) that misalign the payload. Modern NICs solve this with{' '}
                  <strong>RSS / Flow Steering</strong> (routing a specific flow to a dedicated RX queue) combined with{' '}
                  <strong>Header-Data Split (HDS)</strong>: the NIC DMAs the TCP/IP headers into a small kernel buffer
                  and DMAs the payload starting at offset 0 of a clean, 4 KiB-aligned page — enabling{' '}
                  <code>io_uring</code> Zero-Copy Rx (unlike legacy <code>TCP_ZEROCOPY_RECEIVE</code> which triggered
                  costly <code>mmap</code> TLB shootdowns), <code>AF_XDP</code> (redirecting raw frames into a userspace{' '}
                  <strong><code>UMEM</code></strong> DMA ring), and <strong>Device Memory TCP (DevMem TCP)</strong> to
                  drop payloads directly into application RAM or <strong>GPU HBM</strong> (High-Bandwidth Memory) over{' '}
                  <strong>PCIe P2P</strong> (Peer-to-Peer) without the CPU ever reading a single payload byte!
                </li>
              </ul>
              <Callout kind="production" title="Cloud Proxies, HFT & AI Training Clusters at 100–400 Gbps">
                • <strong>CDN / Storage / L7 Proxies:</strong> Combine <code>kTLS</code> + <code>sendfile()</code> or{' '}
                <code>io_uring SEND_ZC</code> to stream terabits of encrypted video/object storage with minimal CPU.<br />
                • <strong>HFT &amp; Edge DDoS Mitigation (Cloudflare / Meta):</strong> Use <strong><code>AF_XDP</code></strong>{' '}
                or kernel-bypass NICs (DPDK / Solarflare) to process tens of millions of packets per second per core.<br />
                • <strong>Distributed AI Training (Google / Meta):</strong> Deploy <strong>DevMem TCP</strong> (Linux
                6.12+) so 400G NICs DMA tensor payloads straight into GPU/TPU HBM while the standard Linux TCP stack
                handles congestion control and retransmissions on headers in host DRAM!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: MSG_ZEROCOPY & Device Memory TCP (Documentation/networking/msg_zerocopy.rst, devmem.rst)',
              authors: 'Willem de Bruijn, Eric Dumazet, Mina Almasry et al.',
              venue: 'kernel.org',
              year: 2024,
            },
            {
              label: 'The Path to DPDK Speeds for AF XDP',
              authors: 'Magnus Karlsson, Björn Töpel',
              venue: 'Linux Plumbers Conference',
              year: 2018,
            },
          ],
        },
        {
          id: 'dram-bandwidth-400g-derivation',
          title: 'First-Principles Derivation: Why 400 Gbps Networking Saturates DRAM',
          subtitle: 'At 50 GB/s per direction, copying packets 2–3 times exhausts an entire server socket’s memory channels.',
          tag: 'Bandwidth Math',
          takeaway:
            'A 400 Gbps link moves 50 GB/s per direction (100 GB/s full-duplex); a single user/kernel copy multiplies DRAM traffic 3× to 150–300 GB/s, saturating an 8-channel DDR5 socket.',
          visual: (
            <Derivation
              title="400 Gbps Wire Rate vs. Server Memory & PCIe Bandwidth"
              steps={[
                {
                  label: 'Unidirectional & Full-Duplex Wire Rate',
                  tex: `R_{\\text{wire}} = \\frac{400 \\times 10^9\\text{ bit/s}}{8\\text{ bit/B}} = 50\\text{ GB/s} \\quad (100\\text{ GB/s full-duplex})`,
                  note: 'PCIe Gen5 x16 provides ~63 GB/s unidirectional usable payload bandwidth — a single 400 Gbps NIC already fills ~80% of an entire x16 PCIe Gen5 slot.',
                },
                {
                  label: 'Per-Packet Time Budget (1500 B MTU vs. 64 B Min Frames)',
                  tex: `t_{1500\\text{B}} \\approx \\frac{1538\\text{ B}}{50\\text{ GB/s}} \\approx 30.8\\text{ ns/pkt} \\;(32.5\\text{ Mpps}), \\qquad t_{64\\text{B}} \\approx \\frac{84\\text{ B}}{50\\text{ GB/s}} \\approx 1.68\\text{ ns/pkt} \\;(595\\text{ Mpps})`,
                  note: 'Wire frame overhead: 1538 B = 1500 B MTU + 18 B Ethernet header/FCS + 20 B Preamble/IFG; 84 B = 64 B min frame + 20 B Preamble/IFG. At 30.8 ns/pkt, a single ~150 ns syscall or ~80 ns DRAM miss exceeds the entire wire interval — forcing batching, GRO, and RSS.',
                },
                {
                  label: 'DRAM Traffic Amplification Under Standard Copy-Based recv()',
                  tex: `B_{\\text{DRAM,copy}} = \\underbrace{1\\times}_{\\text{NIC DMA write}} + \\underbrace{1\\times}_{\\text{copy\\_to\\_user read}} + \\underbrace{1\\times}_{\\text{user buf write}} = 3\\times R_{\\text{wire}} = 150\\text{ GB/s (uni)} \\;/\\; 300\\text{ GB/s (duplex)}`,
                  note: 'If the application then reads the buffer to parse/serialize it, total DRAM traffic hits 4×–5× wire rate (200–250 GB/s unidirectional!). And at 50 GB/s, incoming DMA overflows Intel DDIO’s ~10–20% LLC ways ("leaky DMA"), spilling straight to DRAM.',
                },
                {
                  label: 'Compare Against an 8-Channel DDR5-4800 Server Socket',
                  tex: `B_{\\text{DDR5,peak}} = 8 \\times 38.4\\text{ GB/s} = 307.2\\text{ GB/s} \\implies B_{\\text{sustainable}} \\approx 220\\text{--}240\\text{ GB/s}`,
                  note: 'Copy-based 400G full-duplex I/O (300 GB/s) literally EXCEEDS sustainable single-socket DRAM bandwidth before the application runs a single line of business logic! Zero-copy RX/TX cuts traffic back toward 1×–2× (50–100 GB/s), saving the host memory bus.',
                },
              ]}
            />
          ),
          terms: ['400 Gbps', 'DRAM bandwidth', 'DDR5', 'PCIe Gen5', 'leaky DMA', 'DDIO', 'packet budget'],
          notes: (
            <>
              <p>
                This back-of-the-envelope calculation explains why the center of gravity in systems performance shifted
                over the last decade from <strong>CPU cycles</strong> to <strong>DRAM bandwidth and LLC capacity</strong>
                (as documented by Cai et al., ACM SIGCOMM 2021, <em>Understanding Host Network Stack Overheads</em>).
              </p>
              <p>
                Even when Intel DDIO (Data Direct I/O) attempts to inject incoming NIC DMA writes directly into the Last
                Level Cache (LLC) to avoid DRAM writes, DDIO is typically capped at ~10–20% of LLC ways (e.g., ~10–30 MiB
                on a modern Xeon). At 50 GB/s, a 10 MiB DDIO slice fills and evicts in just{' '}
                <strong>200 microseconds</strong>! If a consumer thread takes longer than 200 µs to read an{' '}
                <code>sk_buff</code>, the cache lines get evicted to DRAM before the CPU touches them (“leaky DMA”),
                forcing full DRAM write + DRAM read + DRAM write amplification. Zero-copy rings and DevMem TCP are
                therefore not micro-optimizations at 400–800 Gbps — they are physically mandatory.
              </p>
            </>
          ),
          references: [
            {
              label: 'Understanding Host Network Stack Overheads',
              authors: 'Qizhe Cai, Shubham Chaudhary, Midhul Vuppalapati, Jaehyun Hwang, Rachit Agarwal',
              venue: 'ACM SIGCOMM',
              year: 2021,
            },
            {
              label: 'Reexamining Direct Cache Access to Optimize I/O Intensive Applications for Multi-hundred-gigabit Networks',
              authors: 'Alireza Farshin, Amir Roozbeh, Gerald Q. Maguire Jr., Dejan Kostić',
              venue: 'USENIX ATC',
              year: 2020,
            },
          ],
        },
        {
          id: 'zerocopy-crossover-check',
          title: 'Prediction Check: Why Zero-Copy RX Needs Header-Data Split (and When MSG_ZEROCOPY Loses)',
          subtitle: 'Verify the exact systems engineering trade-off behind modern zero-copy networking.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An RPC microservice sends 512-byte protobuf responses over TCP. An engineer turns on MSG_ZEROCOPY expecting a big throughput win, but CPU usage rises by 25% and throughput drops."
              prompt="Why did MSG_ZEROCOPY hurt performance for 512-byte messages?"
              options={[
                {
                  id: 'a',
                  label: 'Per-send page pinning (get_user_pages), page refcount updates, and async MSG_ERRQUEUE completion notifications cost more CPU than copying 512 bytes in L1/L2 cache',
                  detail: 'MSG_ZEROCOPY has a fixed per-call setup/completion overhead that only beats memcpy above ~10 KiB',
                },
                {
                  id: 'b',
                  label: 'TCP cannot transmit zero-copy packets smaller than 4096 bytes because Ethernet MTU is 4 KiB',
                  detail: 'Protocol restriction on frame sizes',
                },
                {
                  id: 'c',
                  label: 'MSG_ZEROCOPY forces the NIC to drop back from DMA to legacy CPU Programmed I/O (PIO)',
                  detail: 'Hardware disables DMA mode',
                },
                {
                  id: 'd',
                  label: 'The kernel automatically disables NAPI and switches to pure interrupts when MSG_ZEROCOPY is set',
                  detail: 'Zero-copy breaks NAPI polling',
                },
              ]}
              correctId="a"
              explanation="Copying 512 bytes that are already hot in L1/L2 cache takes only ~15–25 ns via AVX/rep movsb. By contrast, MSG_ZEROCOPY must walk page tables to pin user pages, atomically increment/decrement page refcounts across cores, prevent buffer reuse until NIC TX completion, and deliver a completion notification via MSG_ERRQUEUE (an extra syscall unless batched in io_uring SEND_ZC). Consequently, Linux documentation explicitly notes MSG_ZEROCOPY typically pays off only for sends ≥ ~10 KiB."
            />
          ),
          terms: ['MSG_ZEROCOPY', 'get_user_pages', 'MSG_ERRQUEUE', 'crossover point'],
          notes: (
            <>
              <p>
                Always benchmark the <strong>crossover point</strong> of zero-copy mechanisms on both transmit and
                receive:
              </p>
              <ul>
                <li>
                  <strong>TX crossover (~10 KiB):</strong> For small messages (512 B), an AVX/<code>rep movsb</code>{' '}
                  <code>memcpy</code> inside hot L1/L2 cache takes ~15–25 ns, far cheaper than{' '}
                  <code>MSG_ZEROCOPY</code>’s page-table pinning (<code>get_user_pages()</code>), cross-core page
                  refcount atomics, and async <code>MSG_ERRQUEUE</code> completion tracking.
                </li>
                <li>
                  <strong>RX crossover (TLB shootdowns vs. persistent pools):</strong> Enabling legacy{' '}
                  <code>TCP_ZEROCOPY_RECEIVE</code> for small reads remaps pages into user VMAs and triggers expensive
                  cross-core <strong>TLB shootdowns</strong> (Chapter 4), which is why modern Linux moved to NIC
                  Header-Data Split (HDS) backed by persistent memory-pool rings like <code>io_uring</code> Zero-Copy Rx,{' '}
                  <code>AF_XDP</code> UMEM, and DevMem TCP into GPU HBM.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
