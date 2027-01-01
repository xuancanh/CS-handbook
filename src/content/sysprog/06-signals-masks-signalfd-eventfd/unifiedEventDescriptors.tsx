import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
} from '@/primitives';
import { SignalMaskEventfdLab } from './labs/SignalMaskEventfdLab';

const UNIFIED_EPOLL_CODE = `#define _GNU_SOURCE
#include <errno.h>
#include <signal.h>
#include <stdint.h>
#include <sys/epoll.h>
#include <sys/eventfd.h>
#include <sys/signalfd.h>
#include <sys/timerfd.h>
#include <unistd.h>

int setup_unified_loop(int *out_sfd, int *out_efd, int *out_tfd) {
    sigset_t mask;
    sigemptyset(&mask);
    sigaddset(&mask, SIGTERM);
    sigaddset(&mask, SIGINT);
    // 1. MUST block signals via pthread_sigmask BEFORE signalfd() & thread spawn!
    if (pthread_sigmask(SIG_BLOCK, &mask, NULL) != 0) return -1;

    int sfd = signalfd(-1, &mask, SFD_NONBLOCK | SFD_CLOEXEC);
    int efd = eventfd(0, EFD_NONBLOCK | EFD_CLOEXEC); // 8-byte counter wakeup
    int tfd = timerfd_create(CLOCK_MONOTONIC, TFD_NONBLOCK | TFD_CLOEXEC);

    struct itimerspec its = { .it_interval = {1, 0}, .it_value = {1, 0} };
    timerfd_settime(tfd, 0, &its, NULL);

    int ep = epoll_create1(EPOLL_CLOEXEC);
    int fds[3] = { sfd, efd, tfd };
    for (int i = 0; i < 3; i++) {
        struct epoll_event ev = { .events = EPOLLIN, .data.fd = fds[i] };
        epoll_ctl(ep, EPOLL_CTL_ADD, fds[i], &ev);
    }
    *out_sfd = sfd; *out_efd = efd; *out_tfd = tfd;
    return ep; // Drain signalfd_siginfo, uint64_t eventfd, uint64_t expirations cleanly!
}`;

export const unifiedEventDescriptorsTopic: Topic = {
  id: 'self-pipe-signalfd-eventfd-timerfd',
  number: '6.2',
  title: 'Self-Pipe Trick & Unified Event Descriptors (signalfd, eventfd, timerfd)',
  summary:
    'Bridge signals into poll/epoll with the portable self-pipe trick, then replace async handlers entirely on Linux using signalfd, eventfd, and timerfd inside one epoll event loop.',
  status: 'ready',
  sections: [
    {
      id: 'self-pipe-and-linux-fds',
      number: '6.2.1',
      title: 'The Self-Pipe Trick vs. signalfd, eventfd & timerfd',
      depth: 'mechanism',
      summary:
        'Master the portable self-pipe trick for BSD/macOS/Linux, avoid signalfd inheritance traps, and combine signalfd, eventfd (default vs. EFD_SEMAPHORE), and timerfd inside epoll.',
      terms: ['self-pipe trick', 'signalfd', 'signalfd_siginfo', 'eventfd', 'EFD_SEMAPHORE', 'timerfd', 'epoll'],
      slides: [
        {
          id: 'self-pipe-vs-signalfd',
          title: 'Self-Pipe Trick (Portable) vs. Linux signalfd()',
          subtitle: 'Turn asynchronous signal delivery into ordinary readable file descriptors inside poll/epoll/kqueue.',
          tag: 'Event-Loop Design',
          fragments: 1,
          takeaway: 'The Self-Pipe Trick works on every POSIX OS via write() inside a tiny handler; Linux signalfd() eliminates async signal handlers completely—just remember to block the signals first and reset masks on spawn!',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    1. Portable Self-Pipe Trick (All POSIX)
                  </div>
                  <ol style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>Create <code>pipe2(pfd, O_NONBLOCK | O_CLOEXEC)</code> and register <code>pfd[0]</code> in <code>epoll</code>/<code>poll</code>.</li>
                    <li>
                      Inside a minimal handler, save <code>errno</code>, call async-signal-safe{' '}
                      <code>write(pfd[1], &amp;sig_byte, 1)</code> (ignoring <code>EAGAIN</code> if the pipe is already
                      full—wakeup is already queued!), restore <code>errno</code>.
                    </li>
                    <li>Main loop drains <code>pfd[0]</code> and runs arbitrary <code>malloc</code>/logging safely!</li>
                  </ol>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    2. Linux signalfd() (Zero Async Handlers!)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      Call <code>pthread_sigmask(SIG_BLOCK, &amp;mask, NULL)</code> first, then{' '}
                      <code>signalfd(-1, &amp;mask, SFD_NONBLOCK | SFD_CLOEXEC)</code>.
                    </li>
                    <li>
                      <code>read(sfd, &amp;si, sizeof(si))</code> returns exact <code>struct signalfd_siginfo</code>{' '}
                      records (<code>ssi_signo</code>, <code>ssi_pid</code>, <code>ssi_uid</code>,{' '}
                      <code>ssi_status</code>) synchronously!
                    </li>
                    <li>
                      <strong>Pitfall:</strong> Blocked signal masks are inherited across <code>fork</code>+<code>execve</code>!
                      Reset masks in children via <code>POSIX_SPAWN_SETSIGMASK</code> or children will silently ignore{' '}
                      <code>SIGTERM</code>/<code>SIGINT</code>!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['self-pipe trick', 'signalfd', 'signalfd_siginfo', 'SFD_NONBLOCK', 'SFD_CLOEXEC'],
          notes: (
            <>
              <p>
                Think from first principles about why both patterns exist. Event loops like <code>epoll_wait()</code> or{' '}
                <code>kqueue()</code> are built to wait on <strong>file descriptors</strong>, not asynchronous CPU
                interrupts. The <strong>self-pipe trick</strong> bridges those two worlds portably across Linux, macOS,
                and BSD: a tiny async handler writes 1 byte (e.g., the signal number) into a non-blocking pipe, turning
                an out-of-band signal into a normal readable FD event. Why is ignoring <code>EAGAIN</code> on{' '}
                <code>write(pfd[1])</code> safe? Because <code>EAGAIN</code> only happens when the 64 KiB pipe buffer is
                already full of unread wakeup bytes—meaning the event loop is already guaranteed to wake up and drain it!
              </p>
              <p>
                Linux <code>signalfd()</code> takes the next step: instead of pushing a signal frame onto your stack just
                to write 1 byte into a pipe, you block the signals with <code>pthread_sigmask(SIG_BLOCK)</code> and let
                the kernel hand you <code>struct signalfd_siginfo</code> directly when your event loop calls{' '}
                <code>read(sfd)</code>. Just remember: if <em>any</em> thread in the process leaves a signal unblocked,
                the kernel can still deliver a process-wide <code>SIGTERM</code> asynchronously to that unblocked thread
                instead of queuing it for <code>signalfd</code>—so always block the mask in <code>main()</code> before
                spawning worker threads.
              </p>
              <Callout kind="pitfall" title="signalfd() + fork/execve() Mask Inheritance">
                Blocked signal masks survive <code>execve()</code>! If you block <code>SIGTERM</code> in your daemon
                for <code>signalfd()</code> and later spawn child helpers, those children will ignore{' '}
                <code>SIGTERM</code> unless you unblock signals via <code>POSIX_SPAWN_SETSIGMASK</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'eventfd-and-timerfd',
          title: 'eventfd (Counter / Semaphore Wakeups) & timerfd',
          subtitle: 'Replace heavyweight 4 KiB notification pipes and SIGALRM timers with 8-byte kernel descriptors.',
          tag: 'Unified Descriptors',
          fragments: 1,
          takeaway: 'eventfd tracks a single 64-bit counter in kernel memory (10x lighter than a pipe) for worker-to-epoll wakeups; timerfd delivers missed timer expirations as a uint64_t count.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    eventfd(initval, flags)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      Stores a single kernel <code>uint64_t</code> counter (not a 4–64 KiB pipe ring buffer).
                    </li>
                    <li>
                      <strong>Default Mode:</strong> Writer writes <code>uint64_t val = 1</code> (adds to counter).
                      Reader&apos;s <code>read(efd, &amp;cnt, 8)</code> returns the <em>entire</em> accumulated sum and
                      resets the kernel counter to <code>0</code> atomically.
                    </li>
                    <li>
                      <strong><code>EFD_SEMAPHORE</code> Mode:</strong> Each <code>read()</code> returns{' '}
                      <code>1</code> and decrements the kernel counter by <code>1</code>—ideal for work-queue tokens!
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    timerfd_create(clockid, flags)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      Replaces process-global <code>alarm()</code> / <code>SIGALRM</code> (which collide across
                      libraries!).
                    </li>
                    <li>
                      Use <code>CLOCK_MONOTONIC</code> (immune to NTP wall-clock jumps) or <code>CLOCK_BOOTTIME</code>{' '}
                      (includes system suspend time).
                    </li>
                    <li>
                      <code>read(tfd, &amp;expirations, 8)</code> returns the exact number of missed ticks since the last
                      read—preserving overrun counts under CPU stalls.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['eventfd', 'EFD_SEMAPHORE', 'EFD_NONBLOCK', 'timerfd_create', 'CLOCK_MONOTONIC', 'CLOCK_BOOTTIME'],
          notes: (
            <>
              <p>
                Why did Linux introduce <code>eventfd</code> when pipes already existed? Suppose a worker thread pushes
                an item onto a lock-free queue and just needs to poke an <code>epoll_wait()</code> loop awake. A pipe
                allocates two file descriptors and a kernel ring buffer of 4–64 KiB—and if the worker writes 1,000
                wakeups before the loop wakes up, a pipe forces multiple buffer reads, whereas <code>eventfd</code>{' '}
                stores only a single 8-byte <code>uint64_t</code> integer in kernel memory! In default mode, 5 worker
                writes of <code>1</code> sum to <code>5</code>, and a single 8-byte <code>read()</code> returns{' '}
                <code>5</code> and resets the counter to <code>0</code>. Pass <code>EFD_SEMAPHORE</code> when multiple
                consumers share an <code>eventfd</code> and each consumer should pop exactly <code>1</code> work token
                per <code>read()</code>.
              </p>
              <p>
                Similarly, <code>timerfd</code> solves the classic problem with <code>alarm()</code> and{' '}
                <code>SIGALRM</code>: a process only has one <code>SIGALRM</code> disposition, so two libraries using{' '}
                <code>alarm()</code> overwrite each other—and coalesced <code>SIGALRM</code>s hide missed ticks. With{' '}
                <code>timerfd_create()</code>, every subsystem gets its own file descriptor, and <code>read()</code>{' '}
                returns an exact 8-byte <code>uint64_t</code> overrun count. Note the strict buffer rule for both{' '}
                <code>eventfd</code> and <code>timerfd</code>: <code>read()</code> and <code>write()</code>{' '}
                <strong>must</strong> pass an 8-byte (<code>sizeof(uint64_t)</code>) buffer, or the syscall fails with{' '}
                <code>EINVAL</code>! Also, writing <code>UINT64_MAX</code> to an <code>eventfd</code> is rejected with{' '}
                <code>EINVAL</code>; overflow above <code>0xfffffffffffffffe</code> blocks or returns{' '}
                <code>EAGAIN</code>.
              </p>
            </>
          ),
        },
        {
          id: 'unified-epoll-code',
          title: 'Single-Loop Architecture: signalfd + eventfd + timerfd in epoll',
          subtitle: 'One epoll_wait() handles network I/O, signals, thread-pool wakeups, and periodic heartbeats with zero async callbacks.',
          tag: 'Production Pattern',
          visual: (
            <CodeWalkthrough
              title="Unifying Signals, Wakeups, and Timers into One epoll Instance"
              filename="unified_epoll.c"
              language="c"
              code={UNIFIED_EPOLL_CODE}
              steps={[
                {
                  title: 'Block target signals in main thread before spawning workers',
                  lines: [12, 13, 14, 15, 17],
                  tag: 'Invariant',
                  explanation:
                    'pthread_sigmask(SIG_BLOCK) ensures signals stay queued for signalfd rather than interrupting random threads. Spawned threads inherit this mask automatically.',
                },
                {
                  title: 'Create signalfd, eventfd, and timerfd non-blocking + CLOEXEC',
                  lines: [19, 20, 21],
                  tag: 'Descriptors',
                  explanation:
                    'Always set *_NONBLOCK and *_CLOEXEC atomically at creation time so child execve() calls never inherit internal event-loop descriptors.',
                },
                {
                  title: 'Arm periodic timerfd with itimerspec',
                  lines: [23, 24],
                  tag: 'Timers',
                  explanation:
                    'Setting it_value={1,0} and it_interval={1,0} fires an initial tick at 1s and repeats every 1s on CLOCK_MONOTONIC.',
                },
                {
                  title: 'Register all three descriptors with epoll_ctl(EPOLL_CTL_ADD)',
                  lines: [26, 27, 28, 29, 30, 31],
                  tag: 'Event Loop',
                  explanation:
                    'Now one epoll_wait() dispatches socket reads, SIGTERM graceful drains, worker-pool eventfd completions, and timer heartbeats uniformly.',
                },
              ]}
            />
          ),
          terms: ['epoll_create1', 'EPOLL_CLOEXEC', 'epoll_ctl', 'itimerspec', 'SFD_NONBLOCK'],
          notes: (
            <>
              <p>
                Step through the 4 stages of <code>setup_unified_loop()</code> in the code walkthrough above. Notice how
                every event source—OS signals (<code>signalfd</code>), worker-thread wakeups (<code>eventfd</code>), and
                periodic heartbeats (<code>timerfd</code>)—is converted into a plain non-blocking file descriptor with{' '}
                <code>*_CLOEXEC</code> set so spawned subprocesses never leak internal loop descriptors.
              </p>
              <p>
                Keeping <code>epoll_wait()</code> as the single synchronous dispatch hub gives you two major
                architectural wins: first, graceful shutdown (<code>SIGTERM</code>), config reloads (<code>SIGHUP</code>
                ), timer ticks, and worker completion notifications all run on the event-loop thread inside normal
                control flow, eliminating async-signal-safety hazards completely; second, your loop handlers can mutate
                event-loop state <strong>without mutexes</strong>!
              </p>
            </>
          ),
        },
        {
          id: 'check-signalfd-eventfd',
          title: 'Retrieval Check: signalfd Mask Inheritance & eventfd Semantics',
          subtitle: 'Debug a service whose child subprocesses ignore SIGTERM and whose worker wakeups stall.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A daemon blocks SIGTERM/SIGINT via pthread_sigmask(SIG_BLOCK) and opens signalfd() in its epoll loop. Later it spawns a helper script via fork()+execve() without touching signal masks, and 'kill -TERM <helper_pid>' fails to stop the helper. Separately, a worker thread calls eventfd_write(efd, 1) five times while the loop is busy; when the loop wakes and reads efd once, it expects 5 separate wakeups."
              prompt="Which explanation correctly diagnoses BOTH surprises?"
              options={[
                {
                  id: 'a',
                  label: 'signalfd() automatically forwards SIGTERM to child processes; eventfd defaults to EFD_SEMAPHORE',
                  detail: 'signalfd hijacks child signal masks',
                },
                {
                  id: 'b',
                  label: 'fork() clears all blocked signals; eventfd requires read() of 4 bytes instead of 8 bytes',
                  detail: '4-byte read triggers 5 wakeups',
                },
                {
                  id: 'c',
                  label: 'execve() preserves the blocked signal mask inherited from pthread_sigmask (helper ignores SIGTERM until unblocked via POSIX_SPAWN_SETSIGMASK); and default eventfd accumulates all 5 writes into a single read() returning 5 and resetting counter to 0 (use EFD_SEMAPHORE to pop 1 per read)',
                  detail: 'Blocked masks survive execve(); default eventfd drains the whole sum in one 8-byte read',
                },
                {
                  id: 'd',
                  label: 'SFD_CLOEXEC closes SIGTERM in the helper; timerfd should replace eventfd for counting',
                  detail: 'SFD_CLOEXEC strips signal dispositions',
                },
              ]}
              correctId="c"
              explanation="execve() resets caught signal handlers to SIG_DFL, EXCEPT it preserves the thread's blocked signal mask (sigmask) and SIG_IGN dispositions! Thus children spawned after pthread_sigmask(SIG_BLOCK) inherit the block mask unless explicitly cleared (e.g., POSIX_SPAWN_SETSIGMASK). Meanwhile, default eventfd sums writes into one uint64_t and drains the total (5) in one read(); pass EFD_SEMAPHORE if you want each read() to consume 1."
            />
          ),
          terms: ['execve signal mask', 'POSIX_SPAWN_SETSIGMASK', 'eventfd', 'EFD_SEMAPHORE'],
          notes: (
            <>
              <p>
                Walk through why Option C resolves both production surprises: <code>execve()</code> replaces the child&apos;s
                address space (so old handler function pointers are meaningless and reset to <code>SIG_DFL</code>), yet
                the kernel intentionally preserves both the blocked signal mask (<code>sigmask</code>) and{' '}
                <code>SIG_IGN</code> dispositions across <code>execve()</code>. Always reset the mask in children using{' '}
                <code>POSIX_SPAWN_SETSIGMASK</code> (or <code>pthread_sigmask(SIG_SETMASK, &amp;empty, NULL)</code>{' '}
                between <code>fork()</code> and <code>execve()</code>).
              </p>
              <p>
                Another real-world inheritance gotcha: if a parent shell or supervisor ran a command in the background
                with <code>SIGINT</code>/<code>SIGQUIT</code> set to <code>SIG_IGN</code>, <code>execve()</code> preserves{' '}
                <code>SIG_IGN</code>! Always check <code>oldact.sa_handler != SIG_IGN</code> before overwriting signal
                handlers in CLI tools if you want background shell jobs to stay immune to terminal interrupts.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-signals-and-lab',
      number: '6.2.2',
      title: '2024–2026 SOTA, Production Triage & Interactive Lab',
      depth: 'sota',
      summary:
        'Compare Linux signalfd/epoll_pwait2/io_uring eventfd with macOS/BSD kqueue EVFILT_SIGNAL, decode live /proc/<pid>/status hex signal masks, and experiment in the interactive lab.',
      terms: ['epoll_pwait2', 'kqueue', 'EVFILT_SIGNAL', 'io_uring_register_eventfd', 'FUTEX_WAITV', 'SigBlk', 'SigPnd'],
      slides: [
        {
          id: 'sota-signals-triage-2026',
          title: '2024–2026 SOTA & Staff Production Signal Diagnostics',
          subtitle: 'Cross-platform signal unification, nanosecond epoll_pwait2, io_uring eventfd bridges, and live /proc mask decoding.',
          tag: 'SOTA & Triage',
          fragments: 1,
          takeaway: 'Use signalfd/epoll_pwait2 + io_uring_register_eventfd on Linux, kqueue EVFILT_SIGNAL on BSD/macOS, and decode /proc/<pid>/status SigBlk/SigPnd hex bitmasks (bit N - 1 = signal N) during hangs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Verified Linux / BSD / Async SOTA
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong><code>epoll_pwait2()</code> (Linux 5.11+):</strong> Upgrades <code>epoll_pwait()</code>{' '}
                        from millisecond <code>int</code> timeouts to nanosecond <code>struct timespec</code> + atomic{' '}
                        <code>sigset_t</code> mask swap.
                      </li>
                      <li>
                        <strong><code>io_uring_register_eventfd()</code>:</strong> Bridges asynchronous{' '}
                        <code>io_uring</code> CQEs directly into an <code>eventfd</code> so legacy <code>epoll</code>{' '}
                        loops wake up whenever ring completions arrive.
                      </li>
                      <li>
                        <strong><code>kqueue</code> <code>EVFILT_SIGNAL</code> (FreeBSD/macOS):</strong> Portable BSD
                        counterpart to <code>signalfd</code> (coexists cleanly with <code>SIG_IGN</code> or handlers and
                        returns delivery counts directly in <code>kev.data</code>).
                      </li>
                      <li>
                        <strong><code>futex_waitv()</code> (Linux 5.16+):</strong> Multi-futex wait vector reducing
                        userspace synchronization latency without heavy pipe/eventfd syscalls when staying purely in
                        threads.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Staff Production Triage Playbook
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Inspect Live Signal Masks:</strong>{' '}
                        <code>grep -E &apos;Sig(Q|Pnd|Blk|Ign|Cgt)|ShdPnd&apos; /proc/&lt;pid&gt;/status</code> (and per
                        TID under <code>/proc/&lt;pid&gt;/task/&lt;tid&gt;/status</code>!).
                      </li>
                      <li>
                        <strong>Spot Handler Re-Entrancy Deadlocks in GDB:</strong>{' '}
                        <code>gdb -p &lt;pid&gt; -ex &quot;thread apply all bt&quot;</code> — look for{' '}
                        <code>&lt;signal handler called&gt;</code> sitting directly on top of <code>_int_malloc</code> or{' '}
                        <code>__lll_lock_wait</code>!
                      </li>
                      <li>
                        <strong>Trace Signal Delivery:</strong>{' '}
                        <code>strace -e trace=signal,sigaction,signalfd4,eventfd2</code>.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Worked Example: Decoding /proc/&lt;pid&gt;/status Hex Signal Masks (Bit N − 1 = Signal N)
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <pre
                      className="mono"
                      style={{
                        margin: 0,
                        fontSize: '0.77rem',
                        color: 'var(--text)',
                        background: 'var(--bg-subtle)',
                        padding: '0.5rem 0.65rem',
                        borderRadius: 'var(--radius-xs)',
                      }}
                    >{`$ grep -E 'Sig(Pnd|Blk|Ign|Cgt)' /proc/4210/status
SigPnd: 0000000000000000
SigBlk: 0000000000004000   # 0x4000 = 1 << 14 -> SIGTERM (15)
SigIgn: 0000000000001000   # 0x1000 = 1 << 12 -> SIGPIPE (13)
SigCgt: 0000000000010002   # 0x10000 (17) | 0x0002 (2)`}</pre>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', lineHeight: 1.55 }}>
                      <li>
                        <strong><code>SigBlk = 0x4000</code>:</strong> <code>0x4000 = 2^14</code> (bit 14 set) → signal{' '}
                        <code>14 + 1 = 15</code> (<code>SIGTERM</code>) is blocked!
                      </li>
                      <li>
                        <strong><code>SigIgn = 0x1000</code>:</strong> <code>0x1000 = 2^12</code> (bit 12 set) → signal{' '}
                        <code>12 + 1 = 13</code> (<code>SIGPIPE</code>) is ignored.
                      </li>
                      <li>
                        <strong><code>SigCgt = 0x10002</code>:</strong> <code>0x10000</code> (bit 16 →{' '}
                        <code>SIGCHLD</code> 17) + <code>0x0002</code> (bit 1 → <code>SIGINT</code> 2) have custom
                        handlers installed.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['epoll_pwait2', 'io_uring_register_eventfd', 'EVFILT_SIGNAL', 'futex_waitv', 'SigBlk', 'SigPnd'],
          notes: (
            <>
              <p>
                When a production service hangs or refuses to shut down on <code>kill -TERM &lt;pid&gt;</code>, the
                fastest two-minute diagnosis comes from <code>/proc/&lt;pid&gt;/status</code> and <code>gdb</code>.
                First, decode the hex masks in <code>/proc/&lt;pid&gt;/status</code> using the 0-indexed rule{' '}
                <strong>bit = N − 1</strong>: for example, <code>SigBlk: 0000000000004000</code> means{' '}
                <code>0x4000 = 1 &lt;&lt; 14</code>, so bit 14 is set, which corresponds to signal{' '}
                <code>14 + 1 = 15</code> (<code>SIGTERM</code>). That immediately tells you whether{' '}
                <code>SIGTERM</code> is intentionally masked for <code>signalfd()</code> or accidentally inherited as
                blocked by a child process! Similarly, <code>0x1000</code> is bit 12 (<code>SIGPIPE = 13</code>) and{' '}
                <code>0x10002</code> splits into <code>0x10000</code> (bit 16 = <code>SIGCHLD = 17</code>) plus{' '}
                <code>0x0002</code> (bit 1 = <code>SIGINT = 2</code>).
              </p>
              <p>
                Second, if the process is frozen at 0% CPU, attach <code>gdb</code> and inspect all thread backtraces:
                seeing <code>&lt;signal handler called&gt;</code> directly above <code>_int_malloc</code>,{' '}
                <code>syslog</code>, or <code>__lll_lock_wait</code> is the unmistakable smoking gun of an
                async-signal-safety self-deadlock.
              </p>
            </>
          ),
        },
        {
          id: 'lab-signals-and-unified-fds',
          title: 'Interactive Lab: Signal Coalescing, Re-Entrancy & Unified FDs',
          subtitle: 'Compare bitmask coalescing vs. sigqueue, trigger a malloc() handler deadlock vs. self-pipe, and drain signalfd/eventfd/timerfd in epoll.',
          tag: 'Interactive Lab',
          visual: <SignalMaskEventfdLab />,
          terms: ['Signal Lab', 'Coalescing', 'Self-Pipe', 'signalfd', 'eventfd', 'timerfd'],
          notes: (
            <>
              <p>
                Use both tabs of the interactive lab to cement the mental models from Chapter 6. In <strong>Tab 1
                (Masks &amp; Async-Signal-Safety)</strong>, leave <code>SIGCHLD</code> and <code>SIGRTMIN+0</code>{' '}
                blocked, fire <code>Send SIGCHLD</code> three times and <code>sigqueue(SIGRTMIN+0)</code> three times,
                then unblock both—watch <code>SIGCHLD</code> collapse to 1 delivery while <code>SIGRTMIN+0</code> drains
                all 3 payloads in FIFO order. Then toggle between the unsafe <code>printf()/malloc()</code> handler and
                the self-pipe <code>write()</code> handler while interrupting <code>malloc()</code>.
              </p>
              <p>
                In <strong>Tab 2 (signalfd / eventfd / timerfd)</strong>, queue signals, click{' '}
                <code>eventfd_write(fd, 1)</code> several times with and without <code>EFD_SEMAPHORE</code> checked,
                and fire timer ticks—then run <code>epoll_wait()</code> to observe how a single synchronous event loop
                drains all three descriptors cleanly without async handlers.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
