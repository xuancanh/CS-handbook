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
                  <div className="panel-box-title">1. Portable Self-Pipe Trick (All POSIX)</div>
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
                  <div className="panel-box-title">2. Linux signalfd() (Zero Async Handlers!)</div>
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
                Another subtle <code>signalfd()</code> detail: if another thread in the process does <em>not</em> have
                the signal in its <code>pthread_sigmask(SIG_BLOCK)</code>, the kernel can still deliver a process-wide{' '}
                <code>SIGTERM</code> asynchronously to that unblocked thread instead of queuing it for{' '}
                <code>signalfd</code>! Always block the mask in <code>main()</code> before spawning any threads.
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
                  <div className="panel-box-title">eventfd(initval, flags)</div>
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
                  <div className="panel-box-title">timerfd_create(clockid, flags)</div>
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
            <p>
              Note the size rule for both <code>eventfd</code> and <code>timerfd</code>: <code>read()</code> and{' '}
              <code>write()</code> <strong>must</strong> pass an 8-byte (<code>sizeof(uint64_t)</code>) buffer, or the
              syscall fails with <code>EINVAL</code>! Also, writing <code>UINT64_MAX</code> to an <code>eventfd</code>{' '}
              is rejected with <code>EINVAL</code>; overflow above <code>0xfffffffffffffffe</code> blocks or returns{' '}
              <code>EAGAIN</code>.
            </p>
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
            <p>
              In production C/Rust services, keeping <code>epoll_wait()</code> as the single synchronous dispatch hub
              means graceful shutdown (<code>SIGTERM</code>), config reloads (<code>SIGHUP</code>), timer heartbeats,
              and thread-pool completion notifications can all mutate event-loop state <strong>without mutexes</strong>{' '}
              and without async-signal-safety hazards!
            </p>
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
            <p>
              Another real-world inheritance gotcha: if a parent shell or supervisor ran a command in the background
              with <code>SIGINT</code>/<code>SIGQUIT</code> set to <code>SIG_IGN</code>, <code>execve()</code> preserves{' '}
              <code>SIG_IGN</code>! Always check <code>oldact.sa_handler != SIG_IGN</code> before overwriting signal
              handlers in CLI tools if you want background shell jobs to behave properly.
            </p>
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
        'Compare Linux signalfd/epoll_pwait2/io_uring eventfd with macOS/BSD kqueue EVFILT_SIGNAL, inspect live /proc/<pid>/status signal masks, and experiment in the interactive lab.',
      terms: ['epoll_pwait2', 'kqueue', 'EVFILT_SIGNAL', 'io_uring_register_eventfd', 'FUTEX_WAITV', 'SigBlk', 'SigPnd'],
      slides: [
        {
          id: 'sota-signals-triage-2026',
          title: '2024–2026 SOTA & Staff Production Signal Diagnostics',
          subtitle: 'Cross-platform signal unification, nanosecond epoll_pwait2, io_uring eventfd bridges, and live /proc mask debugging.',
          tag: 'SOTA & Triage',
          fragments: 1,
          takeaway: 'Use signalfd/epoll_pwait2 + io_uring_register_eventfd on Linux, kqueue EVFILT_SIGNAL on BSD/macOS, and inspect /proc/<pid>/status SigPnd/SigBlk/SigCgt during hangs.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title">Verified Linux / BSD / Async SOTA</div>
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
                  <div className="panel-box-title">Staff Production Triage Playbook</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Decode Live Signal Masks:</strong>{' '}
                      <code>grep -E &apos;Sig(Q|Pnd|Blk|Ign|Cgt)|ShdPnd&apos; /proc/&lt;pid&gt;/status</code> (and per
                      TID under <code>/proc/&lt;pid&gt;/task/&lt;tid&gt;/status</code>!). If a process ignores{' '}
                      <code>SIGTERM</code>, bit 14 (<code>0x4000</code>) will be set in <code>SigBlk</code> or{' '}
                      <code>SigIgn</code>!
                    </li>
                    <li>
                      <strong>Spot Handler Re-Entrancy Deadlocks in GDB:</strong>{' '}
                      <code>gdb -p &lt;pid&gt; -ex &quot;thread apply all bt&quot;</code> — look for{' '}
                      <code>&lt;signal handler called&gt;</code> sitting directly on top of <code>_int_malloc</code> or{' '}
                      <code>__lll_lock_wait</code>!
                    </li>
                    <li>
                      <strong>Trace Signal Delivery:</strong> <code>strace -e trace=signal,sigaction,signalfd4,eventfd2</code>.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['epoll_pwait2', 'io_uring_register_eventfd', 'EVFILT_SIGNAL', 'futex_waitv', 'SigBlk', 'SigPnd'],
          notes: (
            <p>
              Every system engineer should recognize <code>&lt;signal handler called&gt;</code> in a{' '}
              <code>gdb</code> stack trace above <code>malloc()</code> or <code>syslog()</code>: it is the smoking gun
              of an async-signal-safety violation. Remember that <code>SigBlk</code> in{' '}
              <code>/proc/&lt;pid&gt;/status</code> is a hex bitmask where bit <code>N - 1</code> corresponds to signal{' '}
              <code>N</code> (e.g., <code>SIGTERM</code> = 15 → bit 14 → <code>0x4000</code>).
            </p>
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
            <p>
              In Tab 1, fire multiple <code>SIGCHLD</code>s while blocked and compare the 1-bit coalescing against{' '}
              <code>sigqueue(SIGRTMIN+0)</code>, then test interrupting <code>malloc()</code> under Unsafe vs. Self-Pipe
              mode. In Tab 2, trigger <code>signalfd</code>, <code>eventfd</code> (with/without{' '}
              <code>EFD_SEMAPHORE</code>), and <code>timerfd</code> ticks and drain them together via{' '}
              <code>epoll_wait()</code>.
            </p>
          ),
        },
      ],
    },
  ],
};
