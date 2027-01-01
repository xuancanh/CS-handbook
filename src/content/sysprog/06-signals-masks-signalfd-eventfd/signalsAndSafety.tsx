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
          id: 'signal-primer-and-dispositions',
          title: 'Motivating Problem & Signal Vocabulary Primer',
          subtitle: 'How can the kernel notify a process of Ctrl+C, child exits, or memory faults mid-execution—and why do signals NOT spawn a new thread?',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway: 'Signals are software interrupts delivered on an existing thread using a 64-bit sigset_t mask; standard signals 1..31 coalesce in a 1-bit pending mask, whereas sigqueue real-time signals queue FIFO payloads.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Why Signals Hijack an Existing Thread Instead of Spawning a Thread
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  When you press <code>Ctrl+C</code>, a child process exits, or a pointer dereferences <code>NULL</code>,
                  the kernel needs an immediate, zero-allocation way to notify your process—even in single-threaded C
                  programs that have no thread pool or event loop. Rather than allocating a new OS thread (which could
                  fail under memory pressure and did not exist in early UNIX), the kernel pauses one of your existing
                  threads right as it returns from a trap or syscall and borrows its stack to run a{' '}
                  <strong>signal</strong> handler.
                </p>
              </div>

              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Signal Types &amp; Dispositions
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Signal:</strong> A numbered kernel notification (<code>1..64</code> on Linux) sent to a
                        process or thread.
                      </li>
                      <li>
                        <strong>Synchronous vs. Asynchronous:</strong> Synchronous signals (<code>SIGSEGV</code>,{' '}
                        <code>SIGBUS</code>, <code>SIGFPE</code>, <code>SIGILL</code>) are triggered by a faulting CPU
                        instruction on that exact thread. Asynchronous signals (<code>SIGINT</code>,{' '}
                        <code>SIGTERM</code>, <code>SIGCHLD</code>) arrive externally from keys, timers, or other
                        processes at arbitrary instructions.
                      </li>
                      <li>
                        <strong>Disposition:</strong> The action taken on delivery: <code>SIG_DFL</code> (default
                        terminate/core/stop/ignore), <code>SIG_IGN</code> (discard), or a custom userspace handler
                        function.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Signal Frame &amp; sigset_t Masks
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Signal Frame (<code>ucontext_t</code> &amp; <code>rt_sigreturn</code>):</strong> Before
                        running your handler, the kernel pushes the interrupted thread&apos;s registers (<code>RIP</code>,{' '}
                        <code>RSP</code>, <code>RFLAGS</code>, XMM/GPRs) inside a <code>ucontext_t</code> struct on the
                        user stack. When the handler finishes, a trampoline calls <code>rt_sigreturn()</code> to restore
                        everything and resume execution.
                      </li>
                      <li>
                        <strong>Pending vs. Blocked Mask (<code>sigset_t</code>):</strong> Both are 64-bit masks (1 bit
                        per signal). Pending bits record arrived-but-undelivered signals; the blocked mask temporarily
                        holds delivery without discarding the signal.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Coalescing vs. sigqueue Real-Time
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Coalescing (Signals 1..31):</strong> Standard signals use only 1 pending bit per signal
                        number. If 5 <code>SIGCHLD</code> signals arrive while blocked, the bit simply stays{' '}
                        <code>1</code>—4 are merged (dropped) and only 1 handler call runs on unblock.
                      </li>
                      <li>
                        <strong><code>sigqueue</code> Real-Time (<code>SIGRTMIN..SIGRTMAX</code>):</strong> Signals 34..64
                        (under Linux glibc) append a FIFO kernel queue node for every <code>sigqueue()</code> call,
                        carrying an integer or pointer payload (<code>union sigval</code>) without coalescing.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: [
            'signal',
            'SIG_DFL',
            'SIG_IGN',
            'ucontext_t',
            'rt_sigreturn',
            'sigset_t',
            'coalescing',
            'sigqueue',
          ],
          notes: (
            <>
              <p>
                Before tracing kernel stack frames and bitmasks, anchor on the central design trade-off of POSIX
                signals: <strong>signals are interrupts, not threads</strong>. Because the kernel borrows your
                thread&apos;s own stack to execute a signal handler, delivery requires zero thread creation—but it also
                means your program can be paused between any two machine instructions.
              </p>
              <p>
                Read the three vocabulary cards from left to right. First, distinguish <em>what</em> caused the signal
                (synchronous fault vs. asynchronous event) and <em>how</em> the process reacts (disposition). Second,
                see <em>where</em> the interrupted CPU state is preserved (<code>ucontext_t</code>) and <em>when</em>{' '}
                delivery is allowed (<code>pending</code> vs. <code>blocked</code> in <code>sigset_t</code>). Third,
                remember the critical distinction between standard signals (1-bit coalescing flags) and{' '}
                <code>sigqueue</code> real-time signals (queued events with payloads).
              </p>
            </>
          ),
        },
        {
          id: 'signal-delivery-frame',
          title: 'First Principles: How a Signal Hijacks the Current Thread',
          subtitle: 'Trace the 4-step kernel frame push, handler execution in Ring 3, and register restoration via rt_sigreturn().',
          tag: 'Core Model',
          fragments: 1,
          takeaway: 'When an unblocked signal is pending at syscall/interrupt return, the kernel pushes saved registers + ucontext_t onto the user stack, jumps to your handler, and restores state via rt_sigreturn().',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SignalDeliveryFrameSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Why Same-Thread Hijacking Creates Re-Entrancy Hazards
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In Box 1, the interrupted thread was right in the middle of <code>malloc()</code>—possibly holding
                      an internal heap lock and halfway through relinking a free-list pointer. In Box 3, the handler runs
                      on that <em>exact same thread</em> while <code>malloc()</code>&apos;s stack frame sits frozen
                      underneath the signal frame. Calling <code>malloc()</code> or <code>printf()</code> inside the
                      handler re-enters the frozen library state!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Stack Overflow Needs sigaltstack()
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If a thread overflows its stack and triggers a synchronous <code>SIGSEGV</code>, its user stack
                      pointer <code>RSP</code> points into the unmapped guard page—so Box 2 cannot even push the{' '}
                      <code>ucontext_t</code> signal frame! The kernel immediately kills the process unless you
                      pre-registered an alternate signal stack with <code>sigaltstack()</code> and the{' '}
                      <code>SA_ONSTACK</code> flag.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['ucontext_t', 'rt_sigreturn', 'sigaltstack', 'SA_ONSTACK'],
          notes: (
            <>
              <p>
                Walk the diagram left to right from Box 1 to Box 4 to see how the kernel hijacks and then cleanly
                restores a running thread:
              </p>
              <p>
                <strong>1. Normal User Code (far left box):</strong> Your thread is executing inside{' '}
                <code>malloc()</code> at instruction pointer <code>RIP = 0x4012a4</code> with stack pointer{' '}
                <code>RSP = 0x7fff_8000</code>. Signals are not delivered at arbitrary clock cycles while cruising in
                userspace; instead, the kernel checks for pending signals whenever that thread is already in Ring 0 and
                about to return to Ring 3—specifically at a hardware interrupt (like a timer tick) or a syscall exit. At
                that boundary, the kernel evaluates <code>pending &amp; ~blocked != 0</code>.
              </p>
              <p>
                <strong>2. Push Signal Frame (follow the red arrow to Box 2):</strong> Because an unblocked signal is
                pending, the kernel cannot return directly to <code>0x4012a4</code>. Instead, it decrements{' '}
                <code>RSP</code> on the user stack (or onto a pre-registered <code>sigaltstack</code>) and pushes a
                signal frame containing saved <code>RIP</code>, <code>RSP</code>, <code>RFLAGS</code>, general/XMM
                registers, the thread&apos;s old blocked mask, <code>siginfo_t</code>, and <code>ucontext_t</code>.
                Notice the bottom line: it sets the handler&apos;s return address to a small libc trampoline called{' '}
                <code>__restore_rt</code>.
              </p>
              <p>
                <strong>3. Run Handler in Ring 3 (follow the blue arrow to Box 3):</strong> The kernel returns to Ring 3
                with <code>RIP</code> pointed at your handler function—still on the <em>exact same thread</em>, with{' '}
                <code>malloc()</code>&apos;s half-finished stack frame sitting right above it on the stack. By default,{' '}
                <code>sa_mask</code> blocks the signal being handled so another copy cannot interrupt the handler itself.
                Inside the handler, only async-signal-safe calls like <code>write()</code>, <code>_exit()</code>, or a{' '}
                <code>sig_atomic_t</code> store are safe; calling <code>malloc()</code>, <code>printf()</code>, or{' '}
                <code>pthread_mutex_lock()</code> risks instant self-deadlock.
              </p>
              <p>
                <strong>4. rt_sigreturn() (follow the final arrow to Box 4):</strong> When your handler executes{' '}
                <code>return</code>, the CPU pops the return address <code>__restore_rt</code>, which immediately
                invokes the <code>rt_sigreturn()</code> syscall. The kernel reads the saved <code>ucontext_t</code> off
                the stack, restores every CPU register, restores the original blocked mask, and drops the thread right
                back at <code>RIP = 0x4012a4</code> inside <code>malloc()</code>—as if nothing happened, unless the
                handler forgot to save and restore <code>errno</code>!
              </p>
            </>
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
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Standard Signals (1–31): 1 Bit Per Signal
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <code>SIGTERM</code> (15), <code>SIGINT</code> (2), <code>SIGSEGV</code> (11),{' '}
                      <code>SIGCHLD</code> (17), <code>SIGPIPE</code> (13), <code>SIGHUP</code> (1).
                    </li>
                    <li>
                      <strong>Pending Loss:</strong> If 10 child processes exit while <code>SIGCHLD</code> is blocked
                      (or while the handler itself is running), bit #17 stays <code>1</code>—only <strong>one</strong>{' '}
                      <code>SIGCHLD</code> is delivered on unblock!
                    </li>
                    <li>No guaranteed delivery priority order among simultaneously pending standard signals.</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    POSIX Real-Time Signals (SIGRTMIN..SIGRTMAX)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      Linux provides <code>SIGRTMIN</code> (34 in glibc due to NPTL internal signals 32–33) through{' '}
                      <code>SIGRTMAX</code> (64).
                    </li>
                    <li>
                      Sent with <code>sigqueue(pid, SIGRTMIN + k, sigval)</code>: kernel allocates and appends a queue
                      entry for every instance (up to <code>RLIMIT_SIGPENDING</code>) and passes{' '}
                      <code>si-&gt;si_value</code> to <code>SA_SIGINFO</code> handlers.
                    </li>
                    <li>Delivered strictly lowest signal number first, FIFO within the same signal number.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['sigpending', 'SIGCHLD', 'sigqueue', 'SIGRTMIN', 'SIGRTMAX', 'RLIMIT_SIGPENDING', 'sigval'],
          notes: (
            <>
              <p>
                Why do standard signals coalesce? Because storing pending standard signals in a fixed 64-bit bitmask
                means the kernel needs <strong>zero dynamic memory allocation</strong> when raising a signal—setting a
                single bit in <code>sigpending</code> can never fail with <code>ENOMEM</code>. The trade-off is that a
                bit only holds <code>0</code> or <code>1</code>, never a count. That is why a <code>SIGCHLD</code>{' '}
                handler must always loop <code>waitpid(-1, &amp;st, WNOHANG)</code> until it returns <code>0</code> or{' '}
                <code>-1</code>: one <code>SIGCHLD</code> delivery may represent ten exited children.
              </p>
              <p>
                Real-time signals flip that trade-off: <code>sigqueue()</code> allocates a kernel <code>sigqueue</code>{' '}
                node up to <code>RLIMIT_SIGPENDING</code> (returning <code>EAGAIN</code> if the queue is full), preserving
                every event and its <code>sigval</code> integer or pointer payload. Warning: never hardcode{' '}
                <code>34</code> for real-time signals! glibc NPTL reserves signals 32 and 33 internally for{' '}
                <code>setuid</code> credential synchronization and thread cancellation, so <code>SIGRTMIN</code> is
                evaluated dynamically at runtime by libc—always write <code>SIGRTMIN + 0</code>,{' '}
                <code>SIGRTMIN + 1</code>, etc.
              </p>
            </>
          ),
        },
        {
          id: 'pending-blocked-bitfield',
          title: 'Formal Signal Mask Algebra, 8-Bit Worked Example & Bitmask Inspector',
          subtitle: 'Kernel computes Deliverable = (Pending_thread | Pending_process) & ~Blocked_thread.',
          tag: 'Mask Algebra',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Small-Number Worked Example (8-Bit Slice: Signals 1..8, Bit N − 1 = Signal N)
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
                    <div className="mono" style={{ fontSize: '0.79rem', lineHeight: 1.65 }}>
                      <div>
                        <strong>Pending</strong> &nbsp;&nbsp;= <code>0b0101_0010</code> (bits 1, 4, 6 → sigs 2, 5, 7)
                      </div>
                      <div>
                        <strong>Blocked</strong> &nbsp;&nbsp;= <code>0b0000_0010</code> (bit 1 → sig 2 masked)
                      </div>
                      <div>
                        <strong>~Blocked</strong> &nbsp;= <code>0b1111_1101</code> (all unmasked except bit 1)
                      </div>
                      <div style={{ color: 'var(--ok)', fontWeight: 700 }}>
                        Deliverable = Pending &amp; ~Blocked = <code>0b0101_0000</code>
                      </div>
                    </div>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ margin: 0, lineHeight: 1.5 }}>
                      <strong>Verify by hand:</strong> Bit 1 (<code>SIGINT</code>, signal 2) is pending (<code>1</code>)
                      and blocked (<code>1</code>), so <code>1 &amp; ~1 = 0</code>—it stays queued in the kernel. Bits
                      4 (signal 5) and 6 (signal 7) are pending (<code>1</code>) and unblocked (<code>0</code>), so{' '}
                      <code>1 &amp; ~0 = 1</code>—both appear in <code>Deliverable = 0b0101_0000</code> and are delivered
                      at the next syscall or interrupt exit.
                    </p>
                  </div>
                </div>
              </div>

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
            </div>
          ),
          terms: ['sigset_t', 'SIGKILL', 'SIGSTOP', 'sigprocmask', 'SIGSEGV'],
          notes: (
            <>
              <p>
                Walk through the 8-bit worked example first: signal numbers are 1-indexed (<code>SIGHUP = 1</code>,{' '}
                <code>SIGINT = 2</code>), while bit positions in <code>sigset_t</code> are 0-indexed (bit{' '}
                <code>N - 1</code>). That is why <code>SIGINT</code> (2) sits at bit <code>1</code> (<code>0b0000_0010</code>).
                Inverting <code>Blocked</code> flips bit 1 to <code>0</code>, and bitwise-ANDing with <code>Pending</code>{' '}
                masks out bit 1 while letting bits 4 and 6 pass through in <code>0b0101_0000</code>.
              </p>
              <p>
                Click the segments in the 64-bit <code>BitField</code> inspector below to see how Linux applies that exact
                bitwise rule across threads: a process-directed signal sent via <code>kill(pid, sig)</code> goes into
                the <strong>process-wide shared pending mask</strong> (<code>Pending_process</code>) and is delivered to{' '}
                <em>any arbitrary thread</em> whose <code>Blocked_thread</code> bit is <code>0</code>, whereas{' '}
                <code>pthread_kill(tid, sig)</code> writes to that specific thread&apos;s private{' '}
                <code>Pending_thread</code> mask. Meanwhile, the kernel silently strips <code>SIGKILL</code> (9) and{' '}
                <code>SIGSTOP</code> (19) from every block mask so an administrator can always kill or pause any process.
              </p>
            </>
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
        'Replace legacy signal() with deterministic sigaction flags, eliminate the poll/mask lost-wakeup race with ppoll/pselect, and handle EINTR vs. SA_RESTART rules cleanly.',
      terms: ['signal()', 'sigaction', 'SA_RESTART', 'SA_SIGINFO', 'SA_NOCLDWAIT', 'pthread_sigmask', 'ppoll', 'pselect', 'EINTR'],
      slides: [
        {
          id: 'signal-vs-sigaction',
          title: 'Why Deprecated signal() Is Broken vs. Deterministic sigaction()',
          subtitle: 'How do you install a signal handler without losing signals mid-invocation—and how do threads avoid races?',
          tag: 'POSIX API',
          fragments: 2,
          takeaway: 'Never call signal() in production C/Rust (except SIG_IGN/SIG_DFL); always use sigaction() with explicit sa_mask and SA_* flags, plus pthread_sigmask() in multithreaded code.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Primer: Handler Registration &amp; Syscall Interruption Terms
                </div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  When a signal arrives while a thread is sleeping inside a blocking syscall (such as{' '}
                  <code>read()</code> or <code>poll()</code>), the kernel must wake the thread to run the handler. That
                  woken syscall either fails with <code>EINTR</code> (Interrupted system call) or restarts automatically
                  if <code>SA_RESTART</code> is set. Meanwhile, <code>sa_mask</code> specifies extra signals blocked
                  while the handler executes, and <code>pthread_sigmask()</code> configures each thread&apos;s own block
                  mask.
                </p>
              </div>

              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Why signal() Is Unusable
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        On classic SysV UNIX, <code>signal()</code> automatically resets the disposition back to{' '}
                        <code>SIG_DFL</code> the instant a signal fires—so a second rapid signal kills your process before
                        the handler can call <code>signal()</code> to re-arm!
                      </li>
                      <li>
                        BSD vs. SysV differed silently on whether blocking syscalls (<code>read</code>,{' '}
                        <code>accept</code>) auto-restart or fail with <code>EINTR</code>.
                      </li>
                      <li>Cannot mask additional signals during handler execution.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      sigaction() Core Flags
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <code>SA_RESTART</code>: Auto-restarts compatible syscalls (<code>read</code>,{' '}
                        <code>waitpid</code>) instead of returning <code>EINTR</code>.
                      </li>
                      <li>
                        <code>SA_SIGINFO</code>: Invokes 3-arg handler{' '}
                        <code>(int sig, siginfo_t *si, void *uctx)</code> with sender PID/UID, fault address, and{' '}
                        <code>sigval</code>.
                      </li>
                      <li>
                        <code>SA_NOCLDWAIT</code>: Auto-reaps exited children without zombies (also{' '}
                        <code>SA_NOCLDSTOP</code> suppresses <code>SIGCHLD</code> on child stop/continue).
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Multithreaded Mask Rule
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Signal <strong>handlers</strong> (<code>sigaction</code>) are process-wide, while{' '}
                      <strong>signal masks</strong> are per-thread! POSIX leaves <code>sigprocmask()</code> unspecified
                      in multithreaded code—always call <code>pthread_sigmask()</code>. Standard pattern: block target
                      signals in <code>main()</code> <em>before</em> spawning worker threads so every thread inherits the
                      mask.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['sigaction', 'SA_RESTART', 'SA_SIGINFO', 'SA_NOCLDWAIT', 'SA_NOCLDSTOP', 'pthread_sigmask', 'EINTR'],
          notes: (
            <>
              <p>
                Why did legacy <code>signal()</code> cause so many production bugs? In early UNIX, two incompatible
                traditions emerged: SysV reset handlers to <code>SIG_DFL</code> on first entry (creating a fatal race if
                two signals arrived back-to-back) and returned <code>EINTR</code>, while BSD kept the handler installed
                and restarted syscalls. Even today, POSIX leaves <code>signal()</code>&apos;s restart and reset behavior
                implementation-defined.
              </p>
              <p>
                <code>sigaction()</code> eliminates that ambiguity: the handler stays installed permanently (unless you
                explicitly pass <code>SA_RESETHAND</code>), the signal itself is automatically added to{' '}
                <code>sa_mask</code> while running, and you choose exact restart/metadata flags. Note the crucial split in
                multithreaded processes: handler tables are shared across the entire process, but blocked masks belong to
                each individual thread—which is why blocking signals via <code>pthread_sigmask()</code> before{' '}
                <code>pthread_create()</code> guarantees every worker thread starts with the same mask.
              </p>
            </>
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
            <>
              <p>
                Walk through all 5 steps of this sequence diagram from top to bottom to see why a naive two-step unblock
                always loses wakeups under load:
              </p>
              <p>
                <strong>Step 1:</strong> While <code>SIGUSR1</code> is safely blocked, the Event Loop reads{' '}
                <code>got_sig == 0</code> and decides it needs to sleep in <code>poll()</code> until either a socket is
                ready or a signal arrives.
              </p>
              <p>
                <strong>Step 2:</strong> To let <code>SIGUSR1</code> wake <code>poll()</code>, the broken code calls{' '}
                <code>pthread_sigmask(SIG_UNBLOCK, &amp;usr1)</code> as a separate syscall before calling{' '}
                <code>poll()</code>.
              </p>
              <p>
                <strong>Step 3 (the fatal race):</strong> Right after <code>pthread_sigmask()</code> returns to userspace
                and before the CPU executes the <code>poll()</code> syscall instruction, the Peer sends{' '}
                <code>SIGUSR1</code>. Because <code>SIGUSR1</code> is now unblocked, the kernel delivers it right there!
                The handler runs, sets <code>got_sig = 1</code>, and returns to the Event Loop.
              </p>
              <p>
                <strong>Step 4:</strong> The Event Loop has already passed the <code>if (!got_sig)</code> check, so it
                proceeds blindly into <code>poll(fds, nfds, -1)</code>. Since the signal already finished executing in
                Step 3, nothing interrupts <code>poll()</code>—the thread sleeps forever even though{' '}
                <code>got_sig</code> is <code>1</code>!
              </p>
              <p>
                <strong>Step 5 (the atomic fix):</strong> Calling <code>ppoll(fds, nfds, NULL, &amp;unblocked_mask)</code>{' '}
                (or <code>pselect()</code> / <code>epoll_pwait()</code>) keeps <code>SIGUSR1</code> blocked throughout
                userspace. Inside Ring 0, the kernel swaps to <code>unblocked_mask</code> and sleeps in one indivisible
                operation: if <code>SIGUSR1</code> was already pending before the sleep, <code>ppoll()</code> delivers it
                immediately, returns <code>-1</code> with <code>errno == EINTR</code>, and restores the original blocked
                mask before returning! (Or better yet, eliminate async handlers entirely using <code>signalfd()</code> in
                Topic 6.2.)
              </p>
            </>
          ),
        },
        {
          id: 'eintr-sa-restart-rules',
          title: 'Worked Reference: Syscalls That Restart Under SA_RESTART vs. Always EINTR',
          subtitle: 'Even with SA_RESTART enabled, polling and timed syscalls intentionally still return EINTR on Linux.',
          tag: 'Syscall Rules',
          fragments: 1,
          takeaway: 'SA_RESTART restarts read/write/waitpid/flock automatically, but poll/ppoll/epoll_wait/nanosleep and sockets with SO_RCVTIMEO ALWAYS return EINTR—so your event loop must handle EINTR explicitly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', marginBottom: '0.45rem' }}>
                  Linux Behavior When a Caught Signal Arrives Mid-Syscall (SA_RESTART Set)
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.79rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '0.35rem 0.5rem' }}>Category</th>
                      <th style={{ padding: '0.35rem 0.5rem' }}>Syscalls</th>
                      <th style={{ padding: '0.35rem 0.5rem' }}>Result with SA_RESTART</th>
                      <th style={{ padding: '0.35rem 0.5rem' }}>Why?</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem 0.5rem', color: 'var(--ok)', fontWeight: 700 }}>Auto-Restarts</td>
                      <td style={{ padding: '0.4rem 0.5rem' }}>
                        <code>read()</code>, <code>write()</code> (pipes/FIFOs/sockets without timeout),{' '}
                        <code>waitpid()</code>, <code>flock()</code>, <code>accept()</code>
                      </td>
                      <td style={{ padding: '0.4rem 0.5rem' }}>
                        Kernel transparently re-enters syscall (unless partial bytes were already transferred, in which
                        case <code>read</code>/<code>write</code> returns short count!).
                      </td>
                      <td style={{ padding: '0.4rem 0.5rem', color: 'var(--text-secondary)' }}>
                        No relative timeout to drift; caller just wants data or child status.
                      </td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.4rem 0.5rem', color: 'var(--danger)', fontWeight: 700 }}>
                        Still Returns EINTR!
                      </td>
                      <td style={{ padding: '0.4rem 0.5rem' }}>
                        <code>poll()</code>, <code>ppoll()</code>, <code>select()</code>, <code>epoll_wait()</code>,{' '}
                        <code>nanosleep()</code>, sockets with <code>SO_RCVTIMEO</code> / <code>SO_SNDTIMEO</code>
                      </td>
                      <td style={{ padding: '0.4rem 0.5rem' }}>
                        Returns <code>-1</code> with <code>errno = EINTR</code> regardless of <code>SA_RESTART</code>.
                      </td>
                      <td style={{ padding: '0.4rem 0.5rem', color: 'var(--text-secondary)' }}>
                        Timeout/deadline would skew if restarted—and event loops rely on signals waking{' '}
                        <code>poll</code>/<code>epoll_wait</code>!
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Pattern A: Retry Loop for I/O &amp; waitpid()
                    </div>
                    <pre
                      className="mono"
                      style={{
                        margin: 0,
                        fontSize: '0.76rem',
                        color: 'var(--text)',
                        background: 'var(--bg-subtle)',
                        padding: '0.5rem 0.6rem',
                        borderRadius: 'var(--radius-xs)',
                        overflowX: 'auto',
                      }}
                    >{`ssize_t n;
do {
    n = read(fd, buf, len);
} while (n == -1 && errno == EINTR);`}</pre>
                    <p style={{ margin: '0.4rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Safe even if <code>SA_RESTART</code> is omitted or overridden—never treat <code>EINTR</code> on{' '}
                      <code>waitpid</code> or <code>read</code> as a fatal error.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Pattern B: Event-Loop Wakeup Check on EINTR
                    </div>
                    <pre
                      className="mono"
                      style={{
                        margin: 0,
                        fontSize: '0.76rem',
                        color: 'var(--text)',
                        background: 'var(--bg-subtle)',
                        padding: '0.5rem 0.6rem',
                        borderRadius: 'var(--radius-xs)',
                        overflowX: 'auto',
                      }}
                    >{`int nfds = ppoll(fds, n, &ts, &unblocked);
if (nfds == -1 && errno == EINTR) {
    if (g_stop) break; // clean shutdown!
    continue;
}`}</pre>
                    <p style={{ margin: '0.4rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Because <code>ppoll</code>/<code>epoll_wait</code> never auto-restart, <code>EINTR</code> gives
                      your loop an immediate chance to inspect <code>g_stop</code> and exit cleanly.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['SA_RESTART', 'EINTR', 'SO_RCVTIMEO', 'epoll_wait', 'ppoll', 'waitpid'],
          notes: (
            <>
              <p>
                A classic production surprise happens when an engineer enables <code>SA_RESTART</code> on{' '}
                <code>sigaction()</code>, assumes <code>EINTR</code> can never happen again, and omits error handling
                around <code>epoll_wait()</code> or a socket with <code>SO_RCVTIMEO</code>—only for a routine{' '}
                <code>SIGCHLD</code> or profiler signal to crash the loop with an unhandled <code>EINTR</code>!
              </p>
              <p>
                Linux intentionally exempts multiplexing syscalls (<code>poll</code>, <code>ppoll</code>,{' '}
                <code>select</code>, <code>epoll_wait</code>), sleep syscalls (<code>nanosleep</code>), and timed
                sockets (<code>SO_RCVTIMEO</code>) from <code>SA_RESTART</code> for two practical reasons: first,
                restarting a relative timeout from scratch after every signal would stretch a 1-second timeout into
                minutes; second, event loops deliberately use signals to wake up from <code>ppoll()</code> or{' '}
                <code>epoll_pwait()</code>. Always use Pattern A for plain blocking I/O and Pattern B for your event
                loop!
              </p>
            </>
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Re-Entrant Function
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    A function that can be safely interrupted mid-execution and called again before the first invocation
                    finishes—because it touches only local stack variables or caller-owned state, with no shared globals
                    or locks.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Self-Deadlock
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    A thread acquires a non-recursive lock (like glibc&apos;s heap <code>arena_lock</code> or{' '}
                    <code>stdout</code>&apos;s <code>_IO_lock</code>), gets preempted on its own stack by a signal, and
                    tries to acquire that exact same lock inside the handler—waiting forever for itself to unlock it!
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Torn Invariant
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Even without locks, if the main thread was interrupted halfway through updating a two-pointer linked
                    list or multi-word struct, a handler reading or modifying that struct observes corrupted
                    half-written memory.
                  </p>
                </div>
              </div>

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
            </div>
          ),
          terms: ['re-entrancy', 'self-deadlock', 'malloc', 'printf', 'futex'],
          notes: (
            <>
              <p>
                Walk through the 3 steps of the <code>StateTrace</code> above to watch a single thread freeze itself:
              </p>
              <p>
                <strong>Step 1 (Main Thread Calls malloc):</strong> Thread <code>TID 500</code> enters{' '}
                <code>_int_malloc()</code> and locks glibc&apos;s non-recursive <code>arena_lock</code>. While holding
                that lock, it is halfway through relinking a free-list pointer, so the heap invariant is temporarily
                inconsistent.
              </p>
              <p>
                <strong>Step 2 (SIGTERM Arrives Mid-malloc):</strong> A kernel timer or interrupt triggers on the CPU core
                running <code>TID 500</code>. Before returning to <code>_int_malloc()</code>, the kernel notices{' '}
                <code>SIGTERM</code> is pending and pushes a signal frame directly onto <code>TID 500</code>&apos;s
                stack. Notice the row <code>glibc arena_lock</code>: it is still <code>LOCKED (owner = TID 500)</code>!
              </p>
              <p>
                <strong>Step 3 (Handler Calls printf):</strong> The handler calls{' '}
                <code>printf(&quot;Shutting down\n&quot;)</code>, which locks stdio or calls <code>malloc()</code> to
                allocate a buffer. When it tries to acquire <code>arena_lock</code>, the lock is already held—by{' '}
                <code>TID 500</code> itself! Because <code>_int_malloc()</code> cannot resume and unlock{' '}
                <code>arena_lock</code> until <code>sigterm_handler()</code> returns, and{' '}
                <code>sigterm_handler()</code> is sleeping in <code>futex_wait(&amp;arena_lock)</code> waiting for{' '}
                <code>arena_lock</code>, the thread hangs at 0% CPU forever.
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
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Async-Signal-Safe Whitelist (signal-safety(7))
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong>Async-signal-safe</strong> functions are guaranteed by POSIX/Linux (see{' '}
                    <code>man 7 signal-safety</code>) to use no non-reentrant static buffers or locks, so they can be
                    called safely from any signal handler:
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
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
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    volatile sig_atomic_t vs. _Atomic
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <code>sig_atomic_t</code> is an integer type whose plain load or store executes as a single
                    uninterruptible CPU instruction (no torn 2-instruction read/write). Adding <code>volatile</code>{' '}
                    stops the compiler from caching <code>g_stop</code> in a CPU register across loop iterations.
                    Warning: <code>sig_atomic_t</code> does <strong>not</strong> enforce cross-thread memory ordering—for
                    multithreaded apps use C11 <code>atomic_bool</code> (where <code>atomic_is_lock_free</code> is
                    true).
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Always Save &amp; Restore errno!
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <code>errno</code> is a thread-local variable shared between main code and any signal handler on
                    that thread. If your handler calls <code>write()</code> or <code>waitpid()</code> and gets{' '}
                    <code>EAGAIN</code> or <code>ECHILD</code>, it overwrites the interrupted syscall&apos;s{' '}
                    <code>errno</code>! Always wrap handlers with:
                    <br />
                    <code>int saved = errno; ... errno = saved;</code>
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['signal-safety(7)', 'sem_post', 'sig_atomic_t', 'volatile', 'errno'],
          notes: (
            <>
              <p>
                Why are raw syscalls like <code>write()</code>, <code>read()</code>, and <code>_exit()</code> on the{' '}
                <code>signal-safety(7)</code> whitelist while <code>printf()</code> and <code>exit()</code> are not?
                Because <code>write()</code> is a thin wrapper around a single kernel syscall trap—it maintains zero
                userspace buffers or locks (note <code>exit()</code> flushes stdio buffers and runs{' '}
                <code>atexit()</code> handlers, whereas <code>_exit()</code> exits directly via the kernel).
              </p>
              <p>
                When signaling your main loop via a flag, you need <em>both</em> <code>volatile</code> and{' '}
                <code>sig_atomic_t</code>: without <code>volatile</code>, an optimizing compiler (<code>-O2</code>)
                sees <code>while (!g_stop)</code> does not call any function that visibly modifies <code>g_stop</code>, so
                it loads <code>g_stop</code> once into a register and spins forever! Also remember that{' '}
                <code>volatile sig_atomic_t</code> is only atomic for plain loads and stores (<code>g_stop = 1</code>),{' '}
                <strong>not</strong> read-modify-write expressions like <code>g_count++</code>: if another signal (e.g.
                under <code>SA_NODEFER</code>) preempts between the load and the store, increments are lost. Finally,
                saving <code>int saved = errno;</code> at the top of every handler and restoring{' '}
                <code>errno = saved;</code> before returning ensures your main thread never misreads a handler&apos;s{' '}
                <code>EAGAIN</code> or <code>ECHILD</code> as the error code of an interrupted syscall.
              </p>
            </>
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
