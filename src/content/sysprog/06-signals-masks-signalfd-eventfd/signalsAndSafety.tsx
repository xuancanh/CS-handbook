import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function SignalDeliveryFrameSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Kernel signal delivery sequence: interrupting user code at syscall/trap exit, pushing ucontext signal frame onto user stack, executing handler, and restoring registers via rt_sigreturn"
    >
      <defs>
        <marker id="sigArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sigArrowWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="16" y="16" width="176" height="190" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="104" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Normal User Code
      </text>
      <text x="104" y="60" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        malloc() holds lock
      </text>
      <text x="104" y="80" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        RIP = 0x4012a4
      </text>
      <text x="104" y="98" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        RSP = 0x7fff_8000
      </text>
      <rect x="30" y="118" width="148" height="72" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="104" y="140" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        Interrupt / Syscall Exit
      </text>
      <text x="104" y="158" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Kernel checks:
      </text>
      <text x="104" y="174" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        pending &amp; ~blocked != 0
      </text>

      <rect x="224" y="16" width="184" height="190" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="316" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        2. Push Signal Frame
      </text>
      <text x="316" y="60" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        On User Stack (or sigaltstack):
      </text>
      <rect x="240" y="76" width="152" height="114" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="316" y="98" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Saved RIP, RSP, RFLAGS
      </text>
      <text x="316" y="118" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Saved XMM / GPRs
      </text>
      <text x="316" y="138" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Old Blocked Mask
      </text>
      <text x="316" y="158" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        siginfo_t + ucontext_t
      </text>
      <text x="316" y="178" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        RetAddr → __restore_rt
      </text>

      <rect x="440" y="16" width="176" height="190" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="528" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        3. Run Handler (Ring 3)
      </text>
      <text x="528" y="62" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Same thread, paused stack!
      </text>
      <text x="528" y="84" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        sa_mask blocks self
      </text>
      <text x="528" y="106" textAnchor="middle" fontSize="8.7" fill="var(--ok)">
        Safe: write(), _exit(),
      </text>
      <text x="528" y="122" textAnchor="middle" fontSize="8.7" fill="var(--ok)">
        sig_atomic_t store
      </text>
      <text x="528" y="148" textAnchor="middle" fontSize="8.7" fill="var(--danger)">
        DEADLOCK: malloc(),
      </text>
      <text x="528" y="164" textAnchor="middle" fontSize="8.7" fill="var(--danger)">
        printf(), mutex_lock()
      </text>
      <text x="528" y="186" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        returns → __restore_rt
      </text>

      <rect x="648" y="16" width="156" height="190" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="726" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        4. rt_sigreturn()
      </text>
      <text x="726" y="66" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Restores saved registers,
      </text>
      <text x="726" y="84" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        blocked mask, and RIP.
      </text>
      <text x="726" y="114" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        Resumes malloc()
      </text>
      <text x="726" y="132" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        at exact 0x4012a4!
      </text>
      <text x="726" y="168" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Unless handler didn&apos;t
      </text>
      <text x="726" y="184" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        save/restore errno!
      </text>

      <path d="M 192 110 L 222 110" fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#sigArrowWarn)" />
      <path d="M 408 110 L 438 110" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sigArrow)" />
      <path d="M 616 110 L 646 110" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sigArrow)" />
    </svg>
  );
}

export const signalsAndSafetyTopic: Topic = {
  id: 'signals-masks-and-safety',
  number: '6.1',
  title: 'Signals, Signal Masks, sigaction & Async-Signal-Safety',
  summary:
    'Understand bitmask signal coalescing vs. sigqueue real-time signals, replace broken signal() with sigaction, eliminate lost wakeups via ppoll/pthread_sigmask, and avoid handler re-entrancy deadlocks.',
  status: 'ready',
  sections: [
    {
      id: 'coalescing-vs-realtime-signals',
      number: '6.1.1',
      title: 'Standard Coalescing Signals vs. Queued Real-Time Signals',
      depth: 'concept',
      summary:
        'See how the kernel interrupts a user thread to deliver signals, why standard signals collapse in a 1-bit pending bitmask, and how sigqueue(SIGRTMIN..SIGRTMAX) preserves every event.',
      prerequisites: ['Chapter 5 (Process Lifecycle, waitpid)'],
      terms: ['pending bitmask', 'coalescing', 'sigqueue', 'SIGRTMIN', 'SIGTERM', 'SIGINT', 'SIGSEGV', 'SIGCHLD'],
      slides: [
        {
          id: 'signal-delivery-frame',
          title: 'First Principles: How a Signal Hijacks the Current Thread',
          subtitle: 'Signals do not spawn a new thread—the kernel pauses your thread mid-execution and pushes a signal frame onto its stack.',
          tag: 'Core Model',
          fragments: 1,
          takeaway: 'When an unblocked signal is pending at syscall/interrupt return, the kernel pushes saved registers + ucontext_t onto the user stack, jumps to your handler, and restores state via rt_sigreturn().',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SignalDeliveryFrameSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title">Synchronous vs. Asynchronous Signals</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Synchronous</strong> signals (<code>SIGSEGV</code>, <code>SIGBUS</code>,{' '}
                      <code>SIGFPE</code>, <code>SIGILL</code>) are caused by a faulting instruction on that exact
                      thread. <strong>Asynchronous</strong> signals (<code>SIGTERM</code>, <code>SIGINT</code>,{' '}
                      <code>SIGCHLD</code>) arrive from external processes, timers, or TTYs at arbitrary instructions.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title">Stack Overflow Needs sigaltstack()</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If a thread hits a stack-overflow <code>SIGSEGV</code>, its user stack pointer <code>RSP</code>{' '}
                      points into the unmapped guard page—the kernel cannot even push the signal frame unless you
                      pre-registered an alternate signal stack with <code>sigaltstack()</code> + <code>SA_ONSTACK</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['ucontext_t', 'rt_sigreturn', 'sigaltstack', 'SA_ONSTACK'],
          notes: (
            <p>
              Because the handler runs on the <em>exact same thread</em> that was interrupted, any non-reentrant state
              that thread was currently mutating (such as <code>malloc</code> free lists, <code>stdout</code> buffers,
              or non-recursive mutexes) is frozen mid-invariant while the handler runs!
            </p>
          ),
        },
        {
          id: 'standard-coalescing-vs-sigqueue',
          title: 'Bitmask Coalescing (1..31) vs. Queued Real-Time Signals (SIGRTMIN..SIGRTMAX)',
          subtitle: 'Standard signals are a boolean "at least once" flag—not a counter or message queue.',
          tag: 'Delivery Semantics',
          fragments: 1,
          takeaway: 'Standard signals 1..31 coalesce into a single bit in sigpending (dropping duplicates), whereas SIGRTMIN..SIGRTMAX sent via sigqueue() append FIFO entries with union sigval payloads.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title">Standard Signals (1–31): 1 Bit Per Signal</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <code>SIGTERM</code> (15), <code>SIGINT</code> (2), <code>SIGSEGV</code> (11),{' '}
                      <code>SIGCHLD</code> (17), <code>SIGPIPE</code> (13), <code>SIGHUP</code> (1).
                    </li>
                    <li>
                      <strong>Pending Loss:</strong> If 10 child processes exit while <code>SIGCHLD</code> is blocked
                      (or inside the handler itself), bit #17 stays <code>1</code>—only <strong>one</strong>{' '}
                      <code>SIGCHLD</code> is delivered on unblock!
                    </li>
                    <li>No guaranteed delivery priority order among simultaneously pending standard signals.</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title">POSIX Real-Time Signals (SIGRTMIN..SIGRTMAX)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      Linux provides <code>SIGRTMIN</code> (34 in glibc due to NPTL internal signals 32–33) through{' '}
                      <code>SIGRTMAX</code> (64).
                    </li>
                    <li>
                      Sent with <code>sigqueue(pid, SIGRTMIN + k, sigval)</code>: kernel queues every instance (up to{' '}
                      <code>RLIMIT_SIGPENDING</code>) and passes <code>si-&gt;si_value</code> to{' '}
                      <code>SA_SIGINFO</code> handlers.
                    </li>
                    <li>Delivered strictly lowest signal number first, FIFO within the same signal number.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['sigpending', 'SIGCHLD', 'sigqueue', 'SIGRTMIN', 'SIGRTMAX', 'RLIMIT_SIGPENDING', 'sigval'],
          notes: (
            <p>
              Warning: Never hardcode signal numbers like <code>34</code> for real-time signals! glibc NPTL reserves
              signals 32 and 33 internally for <code>setuid</code> credential synchronization and thread cancellation, so{' '}
              <code>SIGRTMIN</code> is evaluated dynamically at runtime by libc. Always write <code>SIGRTMIN + 0</code>,{' '}
              <code>SIGRTMIN + 1</code>, etc.
            </p>
          ),
        },
        {
          id: 'pending-blocked-bitfield',
          title: 'Formal Signal Mask Algebra & Bitmask Inspector',
          subtitle: 'Kernel computes Deliverable = (Pending_thread | Pending_process) & ~Blocked_thread.',
          tag: 'Mask Algebra',
          visual: (
            <BitField
              title="Example Thread Signal Mask & Pending State (Signals 1..31 + RT)"
              wordWidthLabel="sigset_t (64-bit Linux kernel mask)"
              defaultSelectedId="sigchld"
              segments={[
                {
                  id: 'sighup',
                  bits: 'bit 0',
                  name: 'SIGHUP (1)',
                  value: 'pend=0 blk=0',
                  tone: 'default',
                  description: 'Hangup / reload config convention for daemons. Unblocked and not pending.',
                },
                {
                  id: 'sigint',
                  bits: 'bit 1',
                  name: 'SIGINT (2)',
                  value: 'pend=1 blk=1',
                  tone: 'warn',
                  description: 'Ctrl+C interrupt is currently pending AND blocked in thread sigmask—held until unblocked or read via signalfd/sigwait.',
                  hardwareEffect: 'Pending bit stays 1; additional SIGINTs coalesce silently while blocked.',
                },
                {
                  id: 'sigsegv',
                  bits: 'bit 10',
                  name: 'SIGSEGV (11)',
                  value: 'UNMASKABLE*',
                  tone: 'danger',
                  description: 'Hardware fault signal. Never block/ignore SIGSEGV/SIGBUS/SIGFPE/SIGILL—raising a synchronous fault while blocked forces immediate SIG_DFL termination!',
                },
                {
                  id: 'sigterm',
                  bits: 'bit 14',
                  name: 'SIGTERM (15)',
                  value: 'pend=0 blk=1',
                  tone: 'purple',
                  description: 'Graceful shutdown signal blocked in worker threads so a dedicated event-loop thread handles shutdown cleanly via signalfd.',
                },
                {
                  id: 'sigchld',
                  bits: 'bit 16',
                  name: 'SIGCHLD (17)',
                  value: 'pend=1 blk=0',
                  tone: 'ok',
                  description: 'Unblocked and pending: kernel will deliver SIGCHLD at the very next trap/syscall exit boundary on this thread.',
                  hardwareEffect: 'Bit cleared on delivery; handler must reap ALL exited children with waitpid(-1, ..., WNOHANG).',
                },
                {
                  id: 'sigkill',
                  bits: 'bits 8,18',
                  name: 'SIGKILL / SIGSTOP',
                  value: 'CANNOT MASK',
                  tone: 'teal',
                  description: 'Kernel silently strips SIGKILL (9) and SIGSTOP (19) from sigprocmask/sigaction—processes can never catch, block, or ignore them.',
                },
              ]}
            />
          ),
          terms: ['sigset_t', 'SIGKILL', 'SIGSTOP', 'sigprocmask', 'SIGSEGV'],
          notes: (
            <p>
              In multithreaded Linux processes, a signal sent via <code>kill(pid, sig)</code> goes to the{' '}
              <strong>process-wide shared pending set</strong> and is delivered to <em>any arbitrary thread</em> that
              does not have <code>sig</code> blocked—whereas <code>pthread_kill(tid, sig)</code> targets a specific
              thread&apos;s private pending set.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sigaction-masks-ppoll',
      number: '6.1.2',
      title: 'Why signal() Is Broken vs. sigaction & Race-Free pselect/ppoll',
      depth: 'mechanism',
      summary:
        'Replace legacy signal() with deterministic sigaction flags, eliminate the poll/mask lost-wakeup race with ppoll/pselect, and apply multithreaded pthread_sigmask discipline.',
      terms: ['signal()', 'sigaction', 'SA_RESTART', 'SA_SIGINFO', 'SA_NOCLDWAIT', 'pthread_sigmask', 'ppoll', 'pselect', 'EINTR'],
      slides: [
        {
          id: 'signal-vs-sigaction',
          title: 'Why Deprecated signal() Is Broken vs. Deterministic sigaction()',
          subtitle: 'Classic SysV signal() resets the handler back to SIG_DFL on the very first invocation—creating a fatal race.',
          tag: 'POSIX API',
          fragments: 2,
          takeaway: 'Never call signal() in production C/Rust (except SIG_IGN/SIG_DFL); always use sigaction() with explicit sa_mask and SA_* flags.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title">Why signal() Is Unusable</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <li>
                      On SysV UNIX, <code>signal()</code> automatically resets disposition to <code>SIG_DFL</code> when
                      triggered—so a second rapid signal kills your process before the handler can re-arm!
                    </li>
                    <li>
                      BSD vs. SysV differed on whether blocking syscalls (<code>read</code>, <code>accept</code>)
                      automatically restart or fail with <code>EINTR</code>.
                    </li>
                    <li>Cannot mask additional signals during handler execution.</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title">sigaction() Core Flags</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <code>SA_RESTART</code>: Auto-restarts compatible syscalls (<code>read</code>, <code>waitpid</code>)
                      instead of returning <code>EINTR</code> (note: <code>poll</code>/<code>epoll_wait</code> still
                      return <code>EINTR</code>!).
                    </li>
                    <li>
                      <code>SA_SIGINFO</code>: Invokes 3-arg handler <code>(int sig, siginfo_t *si, void *uctx)</code>{' '}
                      with sender PID/UID, fault address, and <code>sigval</code>.
                    </li>
                    <li>
                      <code>SA_NOCLDWAIT</code>: Auto-reaps children without creating zombies (also <code>SA_NOCLDSTOP</code>{' '}
                      suppresses <code>SIGCHLD</code> on child stop/continue).
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title">Multithreaded Mask Rule</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Signal <strong>handlers</strong> (<code>sigaction</code>) are process-wide, while{' '}
                    <strong>signal masks</strong> are per-thread! POSIX leaves <code>sigprocmask()</code> unspecified in
                    multithreaded code—always call <code>pthread_sigmask()</code>. Standard pattern: mask signals in{' '}
                    <code>main()</code> <em>before</em> spawning worker threads so every thread inherits the block mask.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['sigaction', 'SA_RESTART', 'SA_SIGINFO', 'SA_NOCLDWAIT', 'SA_NOCLDSTOP', 'pthread_sigmask', 'EINTR'],
          notes: (
            <p>
              Even when <code>SA_RESTART</code> is set, Linux explicitly does <strong>not</strong> restart{' '}
              <code>poll()</code>, <code>ppoll()</code>, <code>select()</code>, <code>epoll_wait()</code>, or socket
              I/O with <code>SO_RCVTIMEO</code>—if you want a clean shutdown loop, either check your flag on{' '}
              <code>EINTR</code> or use <code>ppoll()</code> / <code>signalfd()</code>.
            </p>
          ),
        },
        {
          id: 'lost-wakeup-pselect-ppoll',
          title: 'The Lost-Wakeup Race & Atomic Mask Swap via pselect() / ppoll()',
          subtitle: 'Unblocking a signal and then calling poll() creates a microsecond window where a signal vanishes without waking poll().',
          tag: 'Race Condition',
          takeaway: 'Never write "if (!got_sig) { unblock; poll(); }"—use ppoll()/pselect()/epoll_pwait() so the kernel swaps the signal mask and sleeps atomically in one syscall.',
          visual: (
            <SequenceDiagram
              title="Broken Unblock + poll() vs. Atomic ppoll()"
              actors={[
                { id: 'app', label: 'Event Loop', sublabel: 'SIGUSR1 blocked' },
                { id: 'kernel', label: 'Kernel', sublabel: 'Ring 0' },
                { id: 'sender', label: 'Peer / Timer', sublabel: 'Sends SIGUSR1' },
              ]}
              steps={[
                {
                  from: 'app',
                  to: 'app',
                  label: 'Check volatile flag: got_sig == 0',
                  detail: 'Main loop sees got_sig == 0 while SIGUSR1 is still blocked via pthread_sigmask.',
                },
                {
                  from: 'app',
                  to: 'kernel',
                  label: 'pthread_sigmask(SIG_UNBLOCK, &usr1)',
                  detail: 'BROKEN APPROACH: App unblocks SIGUSR1 before entering poll().',
                },
                {
                  from: 'sender',
                  to: 'kernel',
                  label: 'kill(app_pid, SIGUSR1) -> handler sets got_sig = 1',
                  detail: 'RACE! Signal arrives AFTER the flag check and BEFORE poll() enters the kernel. Handler finishes and returns!',
                  kind: 'fault',
                },
                {
                  from: 'app',
                  to: 'kernel',
                  label: 'poll(fds, nfds, -1) -> SLEEPS FOREVER!',
                  detail: 'poll() missed the wakeup and blocks indefinitely because got_sig was already set before poll() started.',
                  kind: 'fault',
                },
                {
                  from: 'app',
                  to: 'kernel',
                  label: 'FIX: ppoll(fds, nfds, NULL, &unblocked_mask)',
                  detail: 'Kernel atomically applies unblocked_mask and sleeps under lock—if SIGUSR1 was pending, ppoll() immediately returns -1 (EINTR) and restores the blocked mask on exit!',
                  kind: 'return',
                },
              ]}
            />
          ),
          terms: ['ppoll', 'pselect', 'epoll_pwait', 'lost wakeup', 'EINTR'],
          notes: (
            <p>
              Wait—notice why <code>ppoll()</code> / <code>pselect()</code> / <code>epoll_pwait()</code> is so clean:
              while your event loop processes callbacks, <code>SIGUSR1</code>/<code>SIGTERM</code> stay{' '}
              <strong>blocked</strong>. Only inside the atomic sleep call does the kernel temporarily install{' '}
              <code>&amp;unblocked_mask</code>, deliver any pending signal (returning <code>EINTR</code>), and atomically
              restore the blocked mask before returning to userspace! (Or better yet, skip async handlers altogether with{' '}
              <code>signalfd</code> in Topic 6.2.)
            </p>
          ),
        },
      ],
    },
    {
      id: 'async-signal-safety-and-reentrancy',
      number: '6.1.3',
      title: 'Async-Signal-Safe Syscalls, Re-Entrancy Deadlocks & sig_atomic_t',
      depth: 'internals',
      summary:
        'Trace a live malloc()/printf() signal-handler deadlock, memorize the POSIX async-signal-safe whitelist rule, and use volatile sig_atomic_t + errno save/restore correctly.',
      terms: ['async-signal-safe', 're-entrant', 'sig_atomic_t', 'volatile', 'errno', 'signal-safety(7)'],
      slides: [
        {
          id: 'reentrancy-deadlock-trace',
          title: 'How malloc() / printf() Inside a Signal Handler Deadlocks',
          subtitle: 'Because a signal preempts the SAME thread, calling any lock-acquiring libc function causes self-deadlock.',
          tag: 'Deadlock Trace',
          takeaway: 'Never call malloc(), free(), printf(), syslog(), or pthread_mutex_lock() inside an async signal handler—if the interrupted thread already held that internal lock, it spins forever waiting for itself.',
          visual: (
            <StateTrace
              title="Self-Deadlock When SIGTERM Preempts malloc()"
              columns={['Thread / Lock State', 'Current Value', 'Transition']}
              steps={[
                {
                  label: '1. Main Thread Calls malloc(1024)',
                  summary: 'glibc malloc acquires the non-recursive per-arena mutex (arena_lock = LOCKED by TID 500) to unlink a free chunk.',
                  status: 'normal',
                  state: {
                    'Thread TID 500 RIP': 'malloc() -> _int_malloc()',
                    'glibc arena_lock': 'LOCKED (owner = TID 500)',
                    'Free list invariant': 'PARTIALLY MUTATED (inconsistent!)',
                    'Signal state': 'None',
                  },
                },
                {
                  label: '2. SIGTERM Arrives Mid-malloc()',
                  summary: 'Timer/OS delivers SIGTERM at interrupt exit. Kernel pauses _int_malloc() on TID 500 and pushes a signal frame onto TID 500 stack.',
                  status: 'normal',
                  state: {
                    'Thread TID 500 RIP': 'sigterm_handler() (frame pushed on TID 500)',
                    'glibc arena_lock': 'LOCKED (owner = TID 500)',
                    'Free list invariant': 'PARTIALLY MUTATED (inconsistent!)',
                    'Signal state': 'Running handler on TID 500',
                  },
                },
                {
                  label: '3. Handler Calls printf("Shutting down\\n")',
                  summary: 'printf() allocates a formatting buffer via malloc() (or locks stdout _IO_lock). It tries to acquire arena_lock on TID 500!',
                  status: 'fault',
                  state: {
                    'Thread TID 500 RIP': 'futex_wait(&arena_lock) — DEADLOCK!',
                    'glibc arena_lock': 'LOCKED (owner = TID 500, cannot unlock itself)',
                    'Free list invariant': 'FROZEN mid-mutation',
                    'Signal state': 'Process hung at 0% CPU forever',
                  },
                },
              ]}
            />
          ),
          terms: ['re-entrancy', 'self-deadlock', 'malloc', 'printf', 'futex'],
          notes: (
            <>
              <p>
                Notice it is not just locks! Even without locks, if the main thread was halfway through updating a linked
                list or a 64-bit struct when the signal arrived, reading or mutating that data structure inside the
                handler observes <strong>torn invariants</strong> (data corruption).
              </p>
              <Callout kind="pitfall" title="Watch Out for Hidden Allocations">
                Functions that look innocent—<code>snprintf</code> (when formatting floats or locale),{' '}
                <code>syslog()</code>, <code>localtime()</code>, C++ <code>std::cout</code> / <code>std::string</code>,
                and even <code>backtrace()</code> (on first <code>dlopen</code> of <code>libgcc_s</code>!)—are{' '}
                <strong>NOT</strong> async-signal-safe!
              </Callout>
            </>
          ),
        },
        {
          id: 'async-signal-safe-whitelist-and-atomic',
          title: 'Async-Signal-Safe Whitelist, errno Preservation & sig_atomic_t',
          subtitle: 'POSIX signal-safety(7) lists ~130 safe functions—and every handler must preserve errno.',
          tag: 'Safety Rules',
          fragments: 2,
          takeaway: 'Inside async handlers, save and restore errno, call ONLY signal-safety(7) functions (write, _exit, sem_post, read), and communicate via volatile sig_atomic_t or lock-free C11 atomics.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title">Async-Signal-Safe Whitelist</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Raw I/O &amp; Pipes:</strong> <code>read()</code>, <code>write()</code>,{' '}
                      <code>openat()</code>, <code>close()</code>, <code>pipe2()</code>.
                    </li>
                    <li>
                      <strong>Process Control:</strong> <code>_exit()</code>, <code>_Exit()</code>,{' '}
                      <code>waitpid()</code>, <code>execve()</code>, <code>kill()</code>.
                    </li>
                    <li>
                      <strong>Sync:</strong> <code>sem_post()</code> (POSIX semaphore—specifically made
                      async-signal-safe!), <code>clock_gettime()</code>.
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title">volatile sig_atomic_t vs. _Atomic</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <code>volatile sig_atomic_t g_stop = 0;</code> tells the compiler not to cache <code>g_stop</code>{' '}
                    in a register across loop iterations (<code>volatile</code>) and guarantees single-instruction
                    non-tearing read/write on the same CPU (<code>sig_atomic_t</code>). Warning: <code>sig_atomic_t</code>{' '}
                    does NOT enforce cross-thread memory ordering—for MT apps use C11 <code>atomic_bool</code> (where{' '}
                    <code>atomic_is_lock_free</code> is true).
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title">Always Save &amp; Restore errno!</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    If your handler calls <code>write()</code> or <code>waitpid()</code> and gets <code>EAGAIN</code>{' '}
                    or <code>ECHILD</code>, it overwrites the thread-local <code>errno</code> of the interrupted
                    syscall! Always wrap handlers with:
                    <br />
                    <code>int saved = errno; ... errno = saved;</code>
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['signal-safety(7)', 'sem_post', 'sig_atomic_t', 'volatile', 'errno'],
          notes: (
            <p>
              Another subtle pitfall in C: <code>volatile sig_atomic_t</code> is only atomic for plain loads and stores (
              <code>g_stop = 1</code>), <strong>not</strong> read-modify-write expressions like <code>g_count++</code>!
              If a second signal (or <code>SA_NODEFER</code>) interrupts between load and store, increments are lost.
            </p>
          ),
        },
        {
          id: 'check-signals-reentrancy',
          title: 'Retrieval Check: Async-Signal-Safety & Real-Time Queuing',
          subtitle: 'Diagnose an intermittent production freeze and dropped shutdown notification.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A multi-threaded C daemon installs a handler with legacy signal(SIGINT, on_sig) where on_sig() logs via fprintf(stderr, ...) and increments a global 'int stop = 0;' without volatile. Meanwhile, a supervisor sends 4 rapid SIGCHLD signals while the main thread has SIGCHLD masked, and expects 4 handler invocations upon unmasking."
              prompt="Which statement accurately identifies ALL bugs in this setup?"
              options={[
                {
                  id: 'a',
                  label: 'SIGCHLD is queued by sigpending automatically, so only signal() needs SA_RESTART added',
                  detail: 'Standard signals 1..31 never coalesce',
                },
                {
                  id: 'b',
                  label: 'fprintf() inside on_sig() risks self-deadlock on stdio/malloc locks; non-volatile int stop may be hoisted by -O2; legacy signal() has non-portable reset/restart semantics; and masked SIGCHLDs coalesce into 1 bit (must loop waitpid WNOHANG or use SIGRTMIN/signalfd)',
                  detail: 'Standard signals coalesce into 1 pending bit, stdio locks deadlock on re-entrancy, and -O2 hoists non-volatile flags',
                },
                {
                  id: 'c',
                  label: 'Use sigprocmask() inside on_sig() so fprintf() becomes async-signal-safe',
                  detail: 'Blocking signals makes stdio re-entrant',
                },
                {
                  id: 'd',
                  label: 'Replace stop with int64_t and call exit(0) directly from on_sig() to flush stderr cleanly',
                  detail: 'exit() is async-signal-safe in POSIX',
                },
              ]}
              correctId="b"
              explanation="Every piece is broken: (1) fprintf() acquires internal _IO_lock and may call malloc(), self-deadlocking if SIGINT interrupted stdio or malloc; (2) without volatile sig_atomic_t (or lock-free _Atomic), the compiler can hoist 'while (!stop)' into an infinite loop; (3) legacy signal() has inconsistent SysV/BSD reset/restart rules; and (4) SIGCHLD is a standard 1-bit pending signal, so 4 rapid exits while masked coalesce into 1 delivery."
            />
          ),
          terms: ['signal-safety', 'volatile sig_atomic_t', 'SIGCHLD coalescing', 'sigaction'],
          notes: (
            <p>
              In general, the cleanest way to write async-signal-safe handlers is to write as little code inside signal
              handlers as humanly possible—or eliminate async handlers completely using <code>signalfd()</code>.
            </p>
          ),
        },
      ],
    },
  ],
};
