import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { EpollUringMultiplexLab } from './labs/EpollUringMultiplexLab';

function IoUringRingsSvg() {
  return (
    <svg
      viewBox="0 0 800 200"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="io_uring architecture showing userspace and kernel sharing mmap Submission Queue (SQ) and Completion Queue (CQ) ring buffers"
    >
      {/* Userspace Box */}
      <rect x="16" y="14" width="236" height="172" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="134" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Userspace Event Loop
      </text>
      <text x="134" y="58" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Write SQEs to SQ Ring
      </text>
      <text x="134" y="76" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Atomic store-release sq.tail
      </text>
      <text x="134" y="96" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        3. Single io_uring_enter()
      </text>
      <text x="134" y="112" textAnchor="middle" fontSize="8" fill="var(--ok)">
        (or 0 syscalls w/ SQPOLL!)
      </text>
      <text x="134" y="142" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        4. Reap CQEs via cq.head
      </text>
      <text x="134" y="160" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        (zero syscalls to read CQ!)
      </text>

      {/* Shared mmap Rings */}
      <rect x="282" y="14" width="236" height="80" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="400" y="35" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Shared mmap: SQ Ring
      </text>
      <text x="400" y="54" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        [SQE #0] [SQE #1] [SQE #2] ...
      </text>
      <text x="400" y="74" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        User owns tail · Kernel owns head
      </text>

      <rect x="282" y="106" width="236" height="80" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="400" y="127" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Shared mmap: CQ Ring
      </text>
      <text x="400" y="146" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        [CQE #0] [CQE #1] [CQE #2] ...
      </text>
      <text x="400" y="166" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Kernel owns tail · User owns head
      </text>

      {/* Kernel Box */}
      <rect x="548" y="14" width="236" height="172" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="666" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Linux Kernel io_uring
      </text>
      <text x="666" y="58" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Non-blocking inline fast-path
      </text>
      <text x="666" y="75" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        (or io-wq worker thread if blocked)
      </text>
      <rect x="564" y="92" width="204" height="78" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="666" y="112" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Registered SOTA Resources
      </text>
      <text x="666" y="130" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        Pinned Buffers (skip GUP)
      </text>
      <text x="666" y="146" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        Fixed FD Table (skip fdget)
      </text>
      <text x="666" y="162" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        Multishot Accept / Recv
      </text>

      {/* Connector lines */}
      <line x1="252" y1="54" x2="282" y2="54" stroke="var(--purple)" strokeWidth="2" />
      <line x1="518" y1="54" x2="548" y2="54" stroke="var(--purple)" strokeWidth="2" />
      <line x1="548" y1="146" x2="518" y2="146" stroke="var(--ok)" strokeWidth="2" />
      <line x1="282" y1="146" x2="252" y2="146" stroke="var(--ok)" strokeWidth="2" />
    </svg>
  );
}

export const multiplexingAndIoUringTopic: Topic = {
  id: 'multiplexing-and-io-uring',
  number: '8.2',
  title: 'Nonblocking State Machines, epoll/kqueue & io_uring',
  summary:
    'O_NONBLOCK connect/read/write state machines, select 1024-FD cliff vs poll vs epoll LT/ET/ONESHOT vs kqueue, and Linux io_uring SQ/CQ rings with registered resources & multishot ops.',
  status: 'ready',
  sections: [
    {
      id: 'nonblock-select-poll-epoll-kqueue',
      number: '8.2.1',
      title: 'O_NONBLOCK State Machines, select/poll & epoll/kqueue',
      depth: 'internals',
      summary:
        'Handling EINPROGRESS and EAGAIN correctly, why select overflows at FD 1024, how epoll’s ready-list achieves O(1) wakeup, and EPOLLET drain-to-EAGAIN + starvation traps.',
      terms: [
        'O_NONBLOCK',
        'EINPROGRESS',
        'SO_ERROR',
        'EAGAIN',
        'FD_SETSIZE',
        'EPOLLLT',
        'EPOLLET',
        'EPOLLONESHOT',
        'kqueue',
      ],
      slides: [
        {
          id: 'nonblocking-connect-state-machine',
          title: 'O_NONBLOCK State Machine: EINPROGRESS connect() & EAGAIN',
          subtitle: 'Every socket operation on an O_NONBLOCK descriptor becomes a resumable state transition.',
          tag: 'State Machine',
          takeaway: 'A nonblocking connect() returning -1 with errno == EINPROGRESS is NOT an error — wait for EPOLLOUT, then inspect getsockopt(fd, SOL_SOCKET, SO_ERROR, &err, &len) before sending data.',
          visual: (
            <StateTrace
              title="Nonblocking TCP Client Connect + Read/Write State Machine"
              columns={['Socket / App State', 'Kernel / errno', 'Transition']}
              steps={[
                {
                  label: 'socket + SOCK_NONBLOCK',
                  summary: 'Create socket atomically nonblocking (SOCK_NONBLOCK | SOCK_CLOEXEC) to save two fcntl() syscalls.',
                  status: 'normal',
                  state: {
                    fd_flags: 'O_NONBLOCK | FD_CLOEXEC',
                    tcp_state: 'CLOSED',
                    epoll_interest: 'none',
                    action: 'call connect(fd, addr, len)',
                  },
                },
                {
                  label: 'connect() -> EINPROGRESS',
                  summary: 'SYN sent immediately; kernel returns -1 with errno == EINPROGRESS instead of blocking 1+ RTT.',
                  status: 'normal',
                  state: {
                    fd_flags: 'O_NONBLOCK | FD_CLOEXEC',
                    tcp_state: 'SYN_SENT (handshake in flight)',
                    epoll_interest: 'EPOLLOUT | EPOLLERR | EPOLLHUP',
                    action: 'Wait for EPOLLOUT in epoll_wait()',
                  },
                },
                {
                  label: 'EPOLLOUT Fires (Verify SO_ERROR!)',
                  summary: 'CRITICAL: EPOLLOUT fires on BOTH handshake success AND connection refused/timeout! Must query SO_ERROR.',
                  status: 'fault',
                  state: {
                    fd_flags: 'O_NONBLOCK | FD_CLOEXEC',
                    tcp_state: 'ESTABLISHED or FAILED (ECONNREFUSED)',
                    epoll_interest: 'Call getsockopt(SOL_SOCKET, SO_ERROR)',
                    action: 'err == 0 -> Connected; err != 0 -> Fail & close(fd)',
                  },
                },
                {
                  label: 'Connected Read/Write Loop',
                  summary: 'read()/write() consume available kernel buffer and return -1 (EAGAIN/EWOULDBLOCK) when empty/full; EINTR retries immediately.',
                  status: 'ok',
                  state: {
                    fd_flags: 'O_NONBLOCK | FD_CLOEXEC',
                    tcp_state: 'ESTABLISHED',
                    epoll_interest: 'EPOLLIN | EPOLLET (arm EPOLLOUT only if write partial!)',
                    action: 'Drain until EAGAIN',
                  },
                },
              ]}
            />
          ),
          terms: ['O_NONBLOCK', 'SOCK_NONBLOCK', 'EINPROGRESS', 'SO_ERROR', 'EAGAIN', 'EINTR'],
          notes: (
            <>
              <p>
                Notice an important event-loop rule: keep <code>EPOLLOUT</code> <strong>unregistered</strong> while your
                outbound write queue is empty! A connected socket’s send buffer is almost always writable, so leaving{' '}
                <code>EPOLLOUT</code> armed under level-triggered <code>EPOLLLT</code> spins your CPU at 100% waking up
                every iteration with nothing to write. Arm <code>EPOLLOUT</code> only when <code>write()</code> returns a
                short count or <code>EAGAIN</code>, and disarm it once the outbound queue drains.
              </p>
            </>
          ),
        },
        {
          id: 'select-poll-epoll-kqueue-scaling',
          title: 'From select (1024-FD Cliff) & poll to epoll & BSD kqueue',
          subtitle: 'Why select/poll degrade linearly at C10K, while epoll and kqueue maintain an O(1) kernel ready queue.',
          tag: 'Complexity & Internals',
          fragments: 1,
          takeaway: 'select() hard-caps FD_SETSIZE at 1024 (stack-smashing UB above 1023!); poll() copies/scans all N FDs per call; epoll and kqueue register interest once and return only active FDs in O(ready).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    I/O Multiplexer Comparison Across POSIX, Linux &amp; BSD/macOS
                  </div>
                  <table className="state-trace-table">
                    <thead>
                      <tr>
                        <th>API</th>
                        <th>Per-Wait Complexity</th>
                        <th>Data Model &amp; Limits</th>
                        <th>Key Trade-Off / Pitfall</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono">select()</td>
                        <td className="mono">O(max_fd)</td>
                        <td>Fixed 1024-bit <code>fd_set</code> bitmasks</td>
                        <td style={{ color: 'var(--danger)' }}>
                          <code>FD_SET(fd &ge; 1024)</code> corrupts stack memory! Rebuilt before every call.
                        </td>
                      </tr>
                      <tr>
                        <td className="mono">poll()</td>
                        <td className="mono">O(N_fds)</td>
                        <td>Caller <code>struct pollfd[]</code> (no 1024 limit)</td>
                        <td>Still copies entire array user↔kernel and scans all N slots on every wakeup.</td>
                      </tr>
                      <tr>
                        <td className="mono">epoll (Linux)</td>
                        <td className="mono">O(N_ready)</td>
                        <td>Kernel RB-tree + ready list (<code>rdllist</code>)</td>
                        <td>Wait-queue callback inserts active FDs into <code>rdllist</code>; supports <code>EPOLLET</code>, <code>EPOLLONESHOT</code>, <code>EPOLLEXCLUSIVE</code>.</td>
                      </tr>
                      <tr>
                        <td className="mono">kqueue (BSD/macOS)</td>
                        <td className="mono">O(N_ready)</td>
                        <td>Unified <code>struct kevent</code> filter table</td>
                        <td>One <code>kevent()</code> call batches registrations + harvests events; handles sockets, signals, vnodes, and <code>EVFILT_PROC</code> exits natively.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Watch Out for epoll’s Silent `dup()` / `fork()` Trap">
                  <code>epoll_ctl()</code> registers the underlying <strong>Open File Description</strong> (<code>struct file*</code>)
                  keyed with the numeric FD, NOT just the FD integer! If you <code>dup()</code> or <code>fork()</code> a
                  socket, calling <code>close(fd)</code> on one copy removes the FD from the table only when <code>f_count</code>{' '}
                  hits 0 — meaning an unclosed duplicate FD in a child process keeps triggering events (or holding connections
                  open) in the parent’s <code>epoll</code> instance! Always call <code>epoll_ctl(epfd, EPOLL_CTL_DEL, fd, NULL)</code>{' '}
                  <em>before</em> <code>close(fd)</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          terms: ['select', 'FD_SETSIZE', 'poll', 'epoll', 'rdllist', 'kqueue', 'kevent', 'EPOLLEXCLUSIVE'],
          notes: (
            <>
              <p>
                Under Linux, each <code>epoll_create1(EPOLL_CLOEXEC)</code> allocates a kernel <code>struct eventpoll</code>{' '}
                containing a red-black tree (indexing monitored FDs by <code>struct file*</code> + fd) and a doubly-linked
                ready list (<code>rdllist</code>). When a NIC softirq delivers a packet to a socket, the socket’s wake
                callback appends its <code>epitem</code> to <code>rdllist</code> in $O(1)$ time.
              </p>
              <p>
                In multi-process servers sharing one listening socket across <code>fork()</code> (when not using{' '}
                <code>SO_REUSEPORT</code>), pass <code>EPOLLEXCLUSIVE</code> on <code>EPOLL_CTL_ADD</code> (Linux 4.5+)
                so one incoming connection wakes one worker instead of thundering-herding all workers.
              </p>
            </>
          ),
        },
        {
          id: 'epoll-lt-vs-et-oneshot',
          title: 'EPOLLLT vs. EPOLLET: Drain-to-EAGAIN, Starvation & EPOLLONESHOT',
          subtitle: 'Edge-triggered epoll eliminates redundant re-checks, but demands strict EAGAIN draining and fairness budgets.',
          tag: 'Event Loop Pitfalls',
          fragments: 1,
          takeaway: 'With EPOLLET, ALWAYS loop read()/accept() until EAGAIN — but cap bytes/iterations per tick to prevent starving other sockets; use EPOLLONESHOT when dispatching FDs to a thread pool.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                    Two Fatal EPOLLET Failure Modes
                  </div>
                  <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>The Stranded-Buffer Hang:</strong> 2,500 B arrive; handler reads 1,024 B and returns to{' '}
                      <code>epoll_wait()</code>. Because <code>EPOLLET</code> fires ONLY on state transitions (new data
                      arrival), the remaining 1,476 B sit unread forever while client &amp; server deadlock!
                    </li>
                    <li>
                      <strong>Greedy-Reader Starvation:</strong> Fixing #1 with an unbounded <code>while (read() &gt; 0)</code>{' '}
                      loop lets a single 10 Gbps peer hog the event loop forever, starving heartbeats &amp; other FDs.
                      Fix: stop after a byte budget (e.g., 64 KiB) and enqueue the FD on a software ready queue.
                    </li>
                  </ol>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    Why Thread Pools Require EPOLLONESHOT
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>
                      Even with <code>EPOLLET</code>, if Worker Thread 1 is mid-read on <code>fd=9</code> and a new packet
                      arrives on <code>fd=9</code>, <code>epoll_wait()</code> fires AGAIN and hands <code>fd=9</code> to
                      Worker Thread 2 simultaneously!
                    </li>
                    <li>
                      Two threads reading/parsing the same TCP stream concurrently scramble packet framing and cause UAF bugs.
                    </li>
                    <li>
                      <strong>Fix:</strong> Arm <code>EPOLLET | EPOLLONESHOT</code>. Kernel disables <code>fd=9</code> after
                      one wakeup until Worker 1 finishes and explicitly re-arms it via <code>EPOLL_CTL_MOD</code>.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['EPOLLLT', 'EPOLLET', 'EAGAIN', 'EPOLLONESHOT', 'starvation'],
          notes: (
            <>
              <p>
                Don’t assume <code>EPOLLET</code> is always faster than <code>EPOLLLT</code>! In real benchmarks (e.g.
                single-packet request/response services where a single <code>read()</code> consumes the entire message),{' '}
                <code>EPOLLET</code> forces a <em>second</em> wasted <code>read()</code> syscall just to observe{' '}
                <code>-1 (EAGAIN)</code>, whereas <code>EPOLLLT</code> can skip the extra <code>read()</code> if{' '}
                <code>n &lt; buf_len</code>. <code>EPOLLET</code> shines when avoiding repeated{' '}
                <code>epoll_ctl(EPOLL_CTL_MOD)</code> churn on high-concurrency connections with thread pools or partial
                reads/writes.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'io-uring-liburing-sota',
      number: '8.2.2',
      title: 'io_uring (liburing): Rings, Registered Buffers & Multishot Ops',
      depth: 'sota',
      summary:
        'Shared submission/completion rings, SQPOLL kernel polling, registered fixed buffers/files, multishot accept/recv, and hands-on epoll vs io_uring lab.',
      terms: [
        'io_uring',
        'liburing',
        'IORING_SETUP_SQPOLL',
        'io_uring_register_buffers',
        'io_uring_register_files',
        'multishot accept',
        'IORING_CQE_F_MORE',
        'provided buffer ring',
      ],
      slides: [
        {
          id: 'io-uring-architecture-sota',
          title: 'io_uring (liburing): Shared Rings, Registered Resources & Multishot',
          subtitle: 'True async I/O for both sockets and disk — amortizing syscalls, page pinning, and FD refcounting to near zero.',
          tag: '2024–2026 SOTA',
          fragments: 1,
          takeaway: 'io_uring eliminates per-op syscall overhead via shared SQ/CQ rings, eliminates get_user_pages()/fdget() via registered fixed buffers & files, and keeps accept/recv armed continuously via multishot.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight">
                <IoUringRingsSvg />
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
                  <div style={{ minWidth: 0 }}>
                    <CodeWalkthrough
                      title="liburing Multishot Accept + Registered Buffer Write"
                      filename="uring_echo.c"
                      language="c"
                      code={`struct io_uring ring;
io_uring_queue_init(4096, &ring, IORING_SETUP_SINGLE_ISSUER);
io_uring_register_files(&ring, fds, nfds);
io_uring_register_buffers(&ring, iovs, nbufs);

struct io_uring_sqe *sqe = io_uring_get_sqe(&ring);
io_uring_prep_multishot_accept(sqe, listen_fd_idx, NULL, NULL, 0);
sqe->flags |= IOSQE_FIXED_FILE; // index into registered files
io_uring_submit(&ring); // 1 syscall submits; CQE repeats w/ IORING_CQE_F_MORE!`}
                      steps={[
                        {
                          title: 'SINGLE_ISSUER & Resource Registration',
                          lines: [2, 3, 4],
                          tag: 'Fast Path',
                          explanation:
                            'IORING_SETUP_SINGLE_ISSUER (Linux 6.0+) tells the kernel one thread drives the ring, dropping internal ring locking. Registering files & buffers skips atomic fdget() and page pinning per op.',
                        },
                        {
                          title: 'Multishot Accept (One SQE, Many CQEs)',
                          lines: [6, 7, 8, 9],
                          tag: 'Multishot',
                          explanation:
                            'Instead of re-submitting accept() after every client, multishot stays armed and emits one CQE per incoming connection as long as (cqe->flags & IORING_CQE_F_MORE) is set.',
                        },
                      ]}
                    />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <MetricChart
                      title="Syscalls Required to Process 1,000 Ready Socket Ops"
                      defaultScale="log"
                      items={[
                        {
                          label: 'epoll_wait + 1,000 read()/write()',
                          sublabel: '1 wait + 1 syscall per op (Spectre/KPTI crossings)',
                          value: 1001,
                          displayValue: '~1,001 syscalls',
                          tone: 'warn',
                        },
                        {
                          label: 'io_uring Standard Batch',
                          sublabel: 'Single io_uring_enter() submits & waits',
                          value: 1,
                          displayValue: '1 syscall',
                          tone: 'accent',
                        },
                        {
                          label: 'io_uring + IORING_SETUP_SQPOLL',
                          sublabel: 'Kernel poller thread drains SQ ring continuously',
                          value: 0.2,
                          displayValue: '0 syscalls (hot path)',
                          tone: 'ok',
                        },
                      ]}
                      footnote="Also remember io_uring handles buffered/direct disk I/O (O_DIRECT NVMe) asynchronously — whereas epoll reports regular files as always-ready and blocks!"
                    />
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['io_uring', 'liburing', 'IORING_SETUP_SINGLE_ISSUER', 'io_uring_register_buffers', 'io_uring_prep_multishot_accept', 'IORING_CQE_F_MORE'],
          notes: (
            <>
              <p>
                Modern Linux 5.19–6.x <code>io_uring</code> networking adds <strong>provided buffer rings</strong>{' '}
                (<code>io_uring_register_buf_ring</code>) paired with <strong>multishot <code>recv</code></strong>{' '}
                (<code>io_uring_prep_recv_multishot</code>): instead of pinning 10,000 idle 64 KiB read buffers for 10,000
                idle sockets (consuming 640 MiB!), a single shared buffer ring holds only active buffers and the kernel picks
                one on packet arrival!
              </p>
              <Callout kind="pitfall" title="Production Caveat: io_uring Attack Surface & Container Policies">
                Because <code>io_uring</code> executes many operations asynchronously inside kernel context, Docker,
                Kubernetes, and Android seccomp profiles historically restricted <code>io_uring_setup</code> in untrusted
                multi-tenant sandboxes. Always verify your target kernel’s seccomp policy (or provide an{' '}
                <code>epoll</code> fallback) and apply Linux 6.x flags like <code>IORING_SETUP_DEFER_TASKRUN</code> +{' '}
                <code>IORING_SETUP_COOP_TASKRUN</code> for lowest latency in single-threaded event loops.
              </Callout>
            </>
          ),
        },
        {
          id: 'epoll-uring-lab-slide',
          title: 'Interactive Lab: EPOLLET Drain Trap & io_uring Batching',
          subtitle: 'Reproduce the stranded-buffer hang under naive EPOLLET and watch SQ/CQ ring batching in action.',
          tag: 'Interactive Lab',
          visual: <EpollUringMultiplexLab />,
          terms: ['EPOLLLT', 'EPOLLET', 'EAGAIN', 'io_uring', 'SQPOLL'],
          notes: (
            <p>
              In Tab 1, leave the mode on <code>EPOLLET (Naive 1-Read)</code> and click{' '}
              <strong>Run epoll_wait() + read()</strong> twice to observe the permanent hang with 1,476 B stranded in the
              kernel receive buffer; then switch to <code>EPOLLET (Drain-to-EAGAIN)</code>. In Tab 2, stage multiple SQEs
              and toggle <code>IORING_SETUP_SQPOLL</code> to compare syscall batching.
            </p>
          ),
        },
        {
          id: 'check-epoll-uring',
          title: 'Retrieval Check: EPOLLET Traps & io_uring Optimization',
          subtitle: 'Diagnose a stalled edge-triggered event loop and optimize high-IOPS submission.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A proxy using epoll(EPOLLET) reads at most 4 KiB per EPOLLIN event and returns to epoll_wait(). Under pipelined HTTP requests (>4 KiB per burst), connections sporadically stall indefinitely even though wireshark shows all packets arrived. Meanwhile, an io_uring storage worker spends 18% of CPU time inside kernel get_user_pages() and fdget()."
              prompt="Which pair of fixes solves BOTH the stall and the kernel overhead?"
              options={[
                {
                  id: 'a',
                  label: 'Loop read() until EAGAIN (with a fairness budget + re-queue) and register fixed buffers/files via io_uring_register_buffers() + io_uring_register_files()',
                  detail: 'Drains the EPOLLET edge cleanly and pins pages/FDs once up front in io_uring',
                },
                {
                  id: 'b',
                  label: 'Add EPOLLOUT permanently alongside EPOLLET; switch io_uring to select()',
                  detail: 'EPOLLOUT never fires while buffer is writable',
                },
                {
                  id: 'c',
                  label: 'Replace EPOLLET with poll() and set MSG_NOSIGNAL on io_uring_enter()',
                  detail: 'poll() eliminates edge drops and MSG_NOSIGNAL pins pages',
                },
                {
                  id: 'd',
                  label: 'Pass O_NONBLOCK to io_uring_setup() and remove EAGAIN checks from epoll',
                  detail: 'EPOLLET automatically retries when >4 KiB remain',
                },
              ]}
              correctId="a"
              explanation="Under EPOLLET, epoll_wait() only fires when NEW data arrives; stopping after 4 KiB leaves the remaining bytes stranded silently until another packet arrives (which never happens if the client is waiting for a reply!). Looping read() until EAGAIN (with a per-iteration byte cap so one fast peer cannot starve others) eliminates the stall. In io_uring, io_uring_register_buffers() pins memory pages once to eliminate per-op get_user_pages(), and io_uring_register_files() eliminates per-op fdget()/fdput() refcount contention."
            />
          ),
          terms: ['EPOLLET', 'EAGAIN', 'io_uring_register_buffers', 'io_uring_register_files'],
          notes: (
            <p>
              Both optimizations preserve correctness and scalability under bursty production load: draining edges until{' '}
              <code>EAGAIN</code> keeps state machines liveness-safe, while pre-registration removes repeated per-I/O kernel
              bookkeeping.
            </p>
          ),
        },
      ],
    },
  ],
};
