import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function ProcessStateMachineSvg() {
  return (
    <svg
      viewBox="0 0 820 275"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Linux process state machine showing New, Ready, Running, Blocked, Stopped, Zombie, and Reaped states"
    >
      <defs>
        <marker id="stArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="stArrBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="stArrDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* New / Created */}
      <rect x="14" y="68" width="96" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="62" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">New</text>
      <text x="62" y="104" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">fork/clone3</text>

      {/* Ready */}
      <rect x="155" y="58" width="150" height="66" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="230" y="82" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">Ready (Runnable)</text>
      <text x="230" y="99" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">TASK_RUNNING</text>
      <text x="230" y="114" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Waiting in CPU runqueue</text>

      {/* Running */}
      <rect x="385" y="58" width="155" height="66" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="462" y="82" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">Running (On CPU)</text>
      <text x="462" y="99" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">TASK_RUNNING</text>
      <text x="462" y="114" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Executing instructions</text>

      {/* Zombie */}
      <rect x="600" y="58" width="115" height="66" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="657" y="82" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--danger)">Zombie (Z)</text>
      <text x="657" y="99" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">EXIT_ZOMBIE</text>
      <text x="657" y="114" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Awaiting waitpid()</text>

      {/* Dead / Reaped */}
      <rect x="742" y="68" width="66" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 2" />
      <text x="775" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">Reaped</text>
      <text x="775" y="104" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">EXIT_DEAD</text>

      {/* Blocked / Sleeping */}
      <rect x="228" y="190" width="244" height="66" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="350" y="213" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--warn)">Blocked / Sleeping (S / D)</text>
      <text x="350" y="230" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">TASK_INTERRUPTIBLE / UNINTERRUPTIBLE</text>
      <text x="350" y="246" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Off runqueue — waiting for I/O or lock</text>

      {/* Stopped */}
      <rect x="520" y="190" width="165" height="66" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="602" y="213" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">Stopped (T / t)</text>
      <text x="602" y="230" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">__TASK_STOPPED / TRACED</text>
      <text x="602" y="246" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">SIGSTOP / ptrace (gdb)</text>

      {/* Arrows */}
      {/* New -> Ready */}
      <line x1="110" y1="91" x2="152" y2="91" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#stArr)" />
      {/* Ready -> Running (Dispatch) */}
      <path d="M 305 76 Q 345 55 382 76" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#stArrBlue)" />
      <text x="344" y="55" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--accent)">Dispatch</text>
      {/* Running -> Ready (Preempt / Yield) */}
      <path d="M 385 108 Q 345 130 308 108" fill="none" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#stArr)" />
      <text x="344" y="135" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Timer IRQ / Preempt</text>

      {/* Running -> Zombie */}
      <line x1="540" y1="91" x2="597" y2="91" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#stArrDanger)" />
      <text x="568" y="83" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--danger)">exit()</text>

      {/* Zombie -> Dead */}
      <line x1="715" y1="91" x2="739" y2="91" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#stArr)" />
      <text x="727" y="83" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">wait()</text>

      {/* Running -> Blocked */}
      <path d="M 442 124 L 395 187" fill="none" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#stArr)" />
      <text x="455" y="162" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">I/O or futex sleep</text>

      {/* Blocked -> Ready */}
      <path d="M 300 190 L 245 127" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#stArrBlue)" />
      <text x="218" y="164" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--accent)">Event / IRQ wakeup</text>

      {/* Running -> Stopped */}
      <path d="M 510 124 L 568 187" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#stArr)" />
      <text x="572" y="160" textAnchor="middle" fontSize="9.5" fill="var(--purple)">SIGSTOP</text>
    </svg>
  );
}

function TwoLayerContextSwitchSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two-layer x86-64 context switch diagram: User Stack A traps to Kernel Stack A saving pt_regs and 6 callee-saved regs, mov rsp pivots to Kernel Stack B, and iretq returns to User Stack B"
    >
      <defs>
        <marker id="csBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="csPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="csGreen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Ring 3 / Ring 0 divider */}
      <line x1="12" y1="88" x2="808" y2="88" stroke="var(--border-strong)" strokeDasharray="5 3" />
      <text x="410" y="82" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-faint)">
        RING 3 (USER MODE) ↑   ·   RING 0 (KERNEL MODE) ↓
      </text>

      {/* User Stack A */}
      <rect x="20" y="12" width="230" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="135" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Process A — User Stack A
      </text>
      <text x="135" y="48" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        %rsp = User A · CR3 = mm_A
      </text>
      <text x="135" y="62" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Timer IRQ / Syscall traps to Ring 0
      </text>

      {/* Arrow Down User A -> Kernel A */}
      <line x1="135" y1="70" x2="135" y2="104" stroke="var(--accent)" strokeWidth="1.9" markerEnd="url(#csBlue)" />
      <text x="144" y="99" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--accent)">TSS.RSP0</text>

      {/* Kernel Stack A */}
      <rect x="20" y="108" width="230" height="80" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="135" y="127" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        2. Kernel Stack A (16 KiB)
      </text>
      <rect x="32" y="134" width="206" height="21" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="135" y="148" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Layer 1: pt_regs (ALL user regs)
      </text>
      <rect x="32" y="160" width="206" height="21" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="135" y="174" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        Layer 2: 6 callee (rbp,rbx,r12-15)
      </text>

      {/* Pivot Arrow Kernel A -> Kernel B */}
      <line x1="250" y1="150" x2="564" y2="150" stroke="var(--purple)" strokeWidth="2.4" markerEnd="url(#csPurple)" />
      <rect x="294" y="114" width="228" height="58" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="408" y="133" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        3. __switch_to_asm Pivot
      </text>
      <text x="408" y="149" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        CR3 ← mm_B · mov next.sp, %rsp
      </text>
      <text x="408" y="164" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Fill RSB · pop B’s 6 regs · TLS/FPU
      </text>

      {/* Kernel Stack B */}
      <rect x="570" y="108" width="230" height="80" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="685" y="127" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        4. Kernel Stack B (16 KiB)
      </text>
      <rect x="582" y="134" width="206" height="21" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="685" y="148" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Layer 1: pt_regs (User B saved)
      </text>
      <rect x="582" y="160" width="206" height="21" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="685" y="174" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        Layer 2: pop 6 callee regs + ret
      </text>

      {/* Arrow Up Kernel B -> User B */}
      <line x1="685" y1="108" x2="685" y2="74" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#csGreen)" />
      <text x="694" y="99" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">iretq</text>

      {/* User Stack B */}
      <rect x="570" y="12" width="230" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="685" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        5. Process B — User Stack B
      </text>
      <text x="685" y="48" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        %rsp = User B · CR3 = mm_B
      </text>
      <text x="685" y="62" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Resumes seamlessly in Ring 3!
      </text>
    </svg>
  );
}

function CorePrivateVsSharedNumaSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two-socket NUMA CPU architecture showing core-private L1, L2, TLB, and branch predictors versus socket-shared L3 LLC, local DRAM, and cross-socket UPI/Infinity Fabric interconnect"
    >
      {/* Socket 0 */}
      <rect x="12" y="10" width="446" height="230" rx="10" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="235" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        NUMA Node 0 (CPU Socket 0)
      </text>

      {/* Core 0 */}
      <rect x="26" y="42" width="204" height="104" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="128" y="60" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Core 0 (Private State — Evicted!)
      </text>
      <rect x="36" y="68" width="90" height="30" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="81" y="81" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">L1i / L1d</text>
      <text x="81" y="93" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">32–64 KiB (~1 ns)</text>

      <rect x="132" y="68" width="88" height="30" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="176" y="81" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">L2 Cache</text>
      <text x="176" y="93" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">512 KiB–2 MiB (~4 ns)</text>

      <rect x="36" y="104" width="90" height="32" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="81" y="118" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">TLB / STLB</text>
      <text x="81" y="130" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">Virt→Phys cache (Ch 4)</text>

      <rect x="132" y="104" width="88" height="32" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="176" y="118" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">BTB / RSB</text>
      <text x="176" y="130" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">Branch predictors</text>

      {/* Core 1 */}
      <rect x="240" y="42" width="204" height="104" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="342" y="60" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-secondary)">
        Core 1 (Private State)
      </text>
      <text x="342" y="84" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">Own L1i/L1d + L2</text>
      <text x="342" y="104" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">Own TLB / STLB</text>
      <text x="342" y="124" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">Own BTB / RSB</text>

      {/* Shared LLC */}
      <rect x="26" y="156" width="418" height="32" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="235" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">
        Shared L3 / LLC (Last-Level Cache: 32–256 MiB, ~15 ns)
      </text>

      {/* Local DRAM */}
      <rect x="26" y="196" width="418" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="235" y="216" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Local DRAM Channel (~70–90 ns)
      </text>

      {/* Interconnect */}
      <line x1="458" y1="168" x2="546" y2="168" stroke="var(--danger)" strokeWidth="2.5" strokeDasharray="5 3" />
      <text x="502" y="152" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">UPI / Infinity</text>
      <text x="502" y="163" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">Fabric</text>
      <text x="502" y="185" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">~2× remote RAM</text>

      {/* Socket 1 */}
      <rect x="548" y="10" width="260" height="230" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="678" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        NUMA Node 1 (Socket 1)
      </text>
      <rect x="564" y="42" width="228" height="104" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="678" y="64" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Cores 16..31
      </text>
      <text x="678" y="88" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Migrating Process A here loses:
      </text>
      <text x="678" y="106" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--danger)">
        1. Private L1, L2, TLB &amp; BTB
      </text>
      <text x="678" y="123" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--danger)">
        2. Socket 0’s Shared L3 (LLC)
      </text>
      <text x="678" y="139" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        3. Pays remote DRAM hops!
      </text>

      <rect x="564" y="156" width="228" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="678" y="176" textAnchor="middle" fontSize="9.6" fontWeight="650" fill="var(--text-muted)">
        Socket 1 Shared L3 (Cold for A!)
      </text>

      <rect x="564" y="196" width="228" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="678" y="216" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        Remote DRAM (~140–200 ns!)
      </text>
    </svg>
  );
}

const SWITCH_TO_ASM_CODE = `/* arch/x86/entry/entry_64.S — Linux x86-64 context switch core
 * Entry: %rdi = prev (task_struct *), %rsi = next (task_struct *)
 */
SYM_FUNC_START(__switch_to_asm)
    /* 1. Save System V callee-saved registers onto prev's kernel stack */
    pushq   %rbp
    pushq   %rbx
    pushq   %r12
    pushq   %r13
    pushq   %r14
    pushq   %r15

    /* 2. THE STACK PIVOT: save prev's RSP, load next's RSP */
    movq    %rsp, TASK_threadsp(%rdi)
    movq    TASK_threadsp(%rsi), %rsp

    /* 3. Mitigate Spectre v2 RSB underflow across tasks */
    FILL_RETURN_BUFFER %r12, RSB_CLEAR_LOOPS, X86_FEATURE_RSB_CTXSW

    /* 4. Restore next's callee-saved registers from next's kernel stack */
    popq    %r15
    popq    %r14
    popq    %r13
    popq    %r12
    popq    %rbx
    popq    %rbp

    /* 5. Tail-call C __switch_to(prev, next): swaps TLS/FPU, returns prev */
    jmp     __switch_to
SYM_FUNC_END(__switch_to_asm)`;

const SIGNAL_SAFETY_CODE = `/* ❌ ANTI-PATTERN: Self-deadlock inside async signal handler */
void bad_handler(int sig) {
    /* Main thread may hold glibc's arena lock OR stdout's _IO_lock! */
    printf("Shutting down on signal %d\\n", sig); /* calls malloc/lock → DEADLOCK */
}

/* ✅ PRODUCTION LINUX PATTERN: Block signals + signalfd() in epoll */
int setup_signal_fd(int epfd) {
    sigset_t mask;
    sigemptyset(&mask);
    sigaddset(&mask, SIGTERM);
    sigaddset(&mask, SIGINT);

    /* 1. Block delivery BEFORE spawning workers (mask is inherited!) */
    pthread_sigmask(SIG_BLOCK, &mask, NULL);

    /* 2. Turn pending blocked signals into a readable file descriptor */
    int sfd = signalfd(-1, &mask, SFD_NONBLOCK | SFD_CLOEXEC);

    /* 3. Multiplex signals alongside sockets in one epoll_wait() loop */
    struct epoll_event ev = { .events = EPOLLIN, .data.fd = sfd };
    epoll_ctl(epfd, EPOLL_CTL_ADD, sfd, &ev);
    return sfd;
}

/* 4. Handle signals synchronously in normal event-loop context */
void on_signal_readable(int sfd) {
    struct signalfd_siginfo fdsi;
    while (read(sfd, &fdsi, sizeof(fdsi)) == sizeof(fdsi)) {
        /* 100% safe to call malloc(), logger, mutexes, & graceful drain! */
        log_info("Graceful drain on sig=%u from pid=%u",
                 fdsi.ssi_signo, fdsi.ssi_pid);
        start_graceful_shutdown();
    }
}`;

export const statesAndContextSwitchTopic: Topic = {
  id: 'states-and-context-switch',
  number: '2.2',
  title: 'Process States, Lifecycle & Context Switching',
  summary:
    'Master the process state machine, voluntary vs. preemptive switches, zombie reaping & Kubernetes PID 1 bugs, exact x86-64 __switch_to_asm mechanics, eager AVX XSAVE, microarchitectural switch costs, and Linux signal delivery, async-signal-safety & signalfd.',
  status: 'ready',
  sections: [
    {
      id: 'process-states-and-lifecycle',
      number: '2.2.1',
      title: 'Process State Machine, Preemption, Zombies & SIGCHLD Coalescing',
      depth: 'concept',
      summary:
        'How the OS tracks runnable, blocked, stopped, and zombie tasks — and why broken signal or PID 1 reaping leaks process-table slots in production.',
      prerequisites: ['Topic 2.1 (Processes, Creation & File Descriptors)', 'Chapter 1 (Timer Interrupts)'],
      terms: ['TASK_RUNNING', 'TASK_INTERRUPTIBLE', 'TASK_UNINTERRUPTIBLE', 'voluntary context switch', 'preemption', 'EXIT_ZOMBIE', 'waitpid', 'SIGCHLD', 'PID 1'],
      slides: [
        {
          id: 'process-state-machine',
          title: 'The Process State Machine & Linux TASK_* States',
          subtitle: 'At any instant, every task_struct in the kernel occupies one well-defined lifecycle state.',
          tag: 'Lifecycle Model',
          takeaway: 'Linux merges Ready and Running into one state (TASK_RUNNING) — the difference is purely whether a CPU core is currently executing it.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <ProcessStateMachineSvg />
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--accent)',
                  padding: '0.45rem 0.72rem',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>On-Canvas Decoder:</strong>{' '}
                <strong><code>futex</code></strong> = Fast Userspace Mutex (Linux’s kernel sleep/wait queue for contended
                locks, Ch 5); <strong><code>SIGSTOP</code></strong> = uncatchable OS signal freezing a process until{' '}
                <code>SIGCONT</code>; <strong><code>ptrace</code></strong> = Linux debugger tracing API used by{' '}
                <code>gdb</code>/<code>strace</code> to pause and inspect another task.
              </div>
            </div>
          ),
          terms: ['TASK_RUNNING', 'TASK_INTERRUPTIBLE', 'TASK_UNINTERRUPTIBLE', 'D state', 'TASK_KILLABLE', '__TASK_STOPPED', 'EXIT_ZOMBIE'],
          notes: (
            <>
              <p>
                Walk left-to-right through the state machine to trace a process’s entire lifetime in the kernel:
              </p>
              <ol>
                <li>
                  <strong>New → Ready (<code>TASK_RUNNING</code>):</strong> <code>fork()</code> or{' '}
                  <code>clone3()</code> allocates a fresh <code>task_struct</code> and places it on a CPU runqueue as{' '}
                  <strong>Ready</strong> (runnable, waiting its turn).
                </li>
                <li>
                  <strong>Ready ↔ Running (<code>TASK_RUNNING</code>):</strong> The scheduler dispatches the task onto a
                  CPU core (<strong>Running</strong>). If its time slice expires or a higher-priority task arrives,
                  a timer interrupt preempts it back to <strong>Ready</strong> — still inside{' '}
                  <code>TASK_RUNNING</code>, just sitting on the runqueue rather than on a core.
                </li>
                <li>
                  <strong>Running → Blocked → Ready:</strong> When a running task waits for disk, network I/O, or a
                  contended <code>futex</code> lock, the kernel pulls it off the runqueue into <strong>Blocked</strong>;
                  once the hardware interrupt or wakeup arrives, it returns to <strong>Ready</strong>.
                </li>
                <li>
                  <strong>Running ↔ Stopped (<code>__TASK_STOPPED</code> / <code>TRACED</code>):</strong>{' '}
                  <code>SIGSTOP</code> (or a <code>gdb</code> breakpoint via <code>ptrace</code>) freezes execution
                  off the runqueue until <code>SIGCONT</code> or debugger resume.
                </li>
                <li>
                  <strong>Running → Zombie (<code>EXIT_ZOMBIE</code>) → Reaped (<code>EXIT_DEAD</code>):</strong>{' '}
                  Calling <code>_exit()</code> frees memory and FDs immediately, leaving a tiny zombie skeleton holding
                  the exit code until the parent calls <code>waitpid()</code> to reap it completely.
                </li>
              </ol>
              <p>
                Inside <strong>Blocked</strong>, Linux separates three critical sleep modes:
              </p>
              <ul>
                <li>
                  <strong><code>TASK_INTERRUPTIBLE</code> (<code>ps</code> code <code>S</code>):</strong>{' '}
                  Normal sleep (waiting on a socket, pipe, timer, or <code>futex</code>). Can be woken up early by either
                  the target event <em>or</em> a signal (such as <code>SIGINT</code> or <code>SIGKILL</code>).
                </li>
                <li>
                  <strong><code>TASK_UNINTERRUPTIBLE</code> (<code>ps</code> code <code>D</code>):</strong>{' '}
                  Deep kernel sleep while waiting on a short, non-abortable hardware/disk/NFS I/O operation.{' '}
                  <strong>Even <code>kill -9</code> (<code>SIGKILL</code>) cannot wake a <code>D</code>-state
                  process</strong> until the kernel I/O completes! That is why a hard-mounted hung NFS server
                  produces "unkillable" <code>D</code> processes in <code>ps aux</code> (and inflates Linux load
                  average, because Linux counts both <code>R</code> and <code>D</code> tasks in load average!).
                </li>
                <li>
                  <strong><code>TASK_KILLABLE</code>:</strong> Modern Linux compromise
                  (<code>TASK_UNINTERRUPTIBLE | TASK_WAKEKILL</code>) that ignores normal signals like{' '}
                  <code>SIGTERM</code> but <em>does</em> wake on fatal <code>SIGKILL</code>.
                </li>
              </ul>
              <Callout kind="production" title="Linux Incident Triage: Debugging Stuck D-State Processes">
                When <code>ps aux</code> shows unkillable <code>D</code>-state tasks piling up, inspect the exact
                kernel function where each process is sleeping without attaching a debugger:
                <ul style={{ marginTop: '0.35rem', marginBottom: 0 }}>
                  <li><code>cat /proc/&lt;pid&gt;/wchan</code> — prints the single kernel wait-channel symbol (e.g., <code>rpc_wait_bit_killable</code> for hung NFS or <code>blk_mq_get_tag</code> for stalled NVMe/EBS storage).</li>
                  <li><code>sudo cat /proc/&lt;pid&gt;/stack</code> — dumps the full live Ring-0 kernel call stack of the sleeping task!</li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'voluntary-vs-involuntary',
          title: 'Voluntary Blocking vs. Involuntary Preemption',
          subtitle: 'The two ways a running process surrenders its CPU core to another task.',
          tag: 'Scheduling Hook',
          fragments: 1,
          takeaway: 'High voluntary switches mean I/O or lock waiting; high non-voluntary switches mean CPU saturation and scheduler preemption.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Voluntary Context Switch (Cooperative)
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    The process enters Kernel Mode via a <strong>System Call</strong> and cannot proceed yet:
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-muted)' }}>
                    <li><code>read()</code> on a disk file or empty pipe/socket</li>
                    <li><code>futex(FUTEX_WAIT)</code> waiting for a contended mutex (Ch 5)</li>
                    <li><code>epoll_wait()</code> (waiting on socket events, Ch 7) / <code>nanosleep()</code></li>
                  </ul>
                  <div className="mono" style={{ fontSize: '0.73rem', marginTop: '0.55rem', color: 'var(--accent)' }}>
                    Running → Blocked (removed from runqueue)
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Involuntary Preemption (Forced by Kernel)
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    The process still wants the CPU (pure compute loop), but hardware forces a kernel check:
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-muted)' }}>
                    <li>Chapter 1’s <strong>Timer Interrupt</strong> notes time-slice exhaustion → sets kernel flag <code>TIF_NEED_RESCHED</code> ("needs reschedule").</li>
                    <li>A higher-priority or latency-sensitive task wakes up on the same core → sets <code>TIF_NEED_RESCHED</code>.</li>
                    <li>Before returning to User Mode, kernel sees the flag and calls <code>schedule()</code>!</li>
                  </ul>
                  <div className="mono" style={{ fontSize: '0.73rem', marginTop: '0.55rem', color: 'var(--warn)' }}>
                    Running → Ready (stays on runqueue)
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['voluntary context switch', 'involuntary preemption', 'TIF_NEED_RESCHED', 'voluntary_ctxt_switches', 'nonvoluntary_ctxt_switches'],
          notes: (
            <>
              <p>
                Compare the two panels side by side — the scheduler’s runqueue decision is completely different in each:
              </p>
              <ol>
                <li>
                  <strong>Panel 1 — Voluntary Context Switch (Cooperative):</strong> The thread explicitly enters
                  Kernel Mode via a blocking syscall (<code>read()</code> on an empty socket,{' '}
                  <code>futex(FUTEX_WAIT)</code> on a contended mutex, <code>epoll_wait()</code>, or{' '}
                  <code>nanosleep()</code>). Because the event hasn’t happened yet, the kernel removes the thread from
                  the CPU runqueue (<code>Running → Blocked</code>) and immediately dispatches another runnable task.
                </li>
                <li>
                  <strong>Panel 2 — Involuntary Preemption (Forced):</strong> The thread is actively burning CPU in
                  user space and never asked to yield. An APIC timer interrupt (or a higher-priority task waking up on
                  the same core) traps to Ring 0 and sets the thread’s <code>TIF_NEED_RESCHED</code> flag; right
                  before returning to Ring 3, the kernel calls <code>schedule()</code>, moving the thread from{' '}
                  <code>Running → Ready</code> while keeping it on the runqueue to finish its work later.
                </li>
              </ol>
              <p>
                Linux exposes both counters per thread in <code>/proc/&lt;pid&gt;/status</code> (and via{' '}
                <code>pidstat -w 1</code>):
              </p>
              <ul>
                <li>
                  <strong><code>voluntary_ctxt_switches</code> spiking:</strong> Your threads are constantly
                  sleeping on locks, tiny unbatched network reads, or disk I/O (not CPU-bound).
                </li>
                <li>
                  <strong><code>nonvoluntary_ctxt_switches</code> spiking:</strong> You have more runnable
                  threads than CPU cores — or your container is hitting its <strong>cgroup CPU quota</strong>{' '}
                  (the Linux control-group CPU bandwidth cap, e.g. Kubernetes <code>limits.cpu</code>) and getting
                  forcefully throttled off the CPU mid-computation!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'zombies-orphans-and-sigchld',
          title: 'Zombies, Reaping (waitpid) & SIGCHLD Coalescing',
          subtitle: 'Why an exited child lingers until waitpid() — and why a single waitpid() call leaks process-table slots.',
          tag: 'Lifecycle Sequence',
          takeaway: 'Standard POSIX signals (SIGCHLD) are 1-bit bitmasks, NOT queues — a SIGCHLD handler MUST loop while (waitpid(-1, &st, WNOHANG) > 0) or leak zombies.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequenceDiagram
                title="Why Single waitpid() Leaks Zombies: SIGCHLD 1-Bit Coalescing Trace"
                actors={[
                  { id: 'c1', label: 'Child 1', sublabel: 'PID 101' },
                  { id: 'c2', label: 'Child 2', sublabel: 'PID 102' },
                  { id: 'kern', label: 'Kernel', sublabel: 'pending bitmask' },
                  { id: 'par', label: 'Parent', sublabel: 'SIGCHLD handler' },
                ]}
                steps={[
                  {
                    from: 'c1',
                    to: 'kern',
                    label: '_exit(0) → EXIT_ZOMBIE',
                    detail: 'Kernel immediately frees Child 1 VM, open FDs, and kernel stack, leaving only a tiny task_struct skeleton (PID, exit status, rusage). kill -9 cannot kill a zombie — it is already dead!',
                    cost: 'VM/FDs freed',
                  },
                  {
                    from: 'kern',
                    to: 'par',
                    label: 'pending |= (1 << SIGCHLD)',
                    detail: 'Kernel marks the 1-bit SIGCHLD pending flag on the parent before the parent resumes in Ring 3.',
                    cost: '1 bit set',
                  },
                  {
                    from: 'c2',
                    to: 'kern',
                    label: '_exit(1) while SIGCHLD pending',
                    detail: 'Child 2 also enters EXIT_ZOMBIE before the parent runs its handler. Setting the SIGCHLD bit a second time is idempotent — standard POSIX signals do NOT queue!',
                    cost: 'Coalesced!',
                    kind: 'fault',
                  },
                  {
                    from: 'par',
                    to: 'kern',
                    label: 'BUG: single waitpid(-1, &st, WNOHANG)',
                    detail: 'Handler runs ONCE for 2 exited children. A single waitpid() reaps PID 101 and leaves PID 102 stuck as an EXIT_ZOMBIE forever until the parent exits.',
                    cost: 'Leaks PID 102',
                    kind: 'fault',
                  },
                  {
                    from: 'par',
                    to: 'kern',
                    label: 'FIX: while (waitpid(-1, &st, WNOHANG) > 0) {}',
                    detail: 'Loop with non-blocking WNOHANG until waitpid() returns 0 (all ready children reaped) or -1 (ECHILD). Both PID 101 and PID 102 skeletons are freed.',
                    cost: '0 leaks',
                    kind: 'return',
                  },
                ]}
              />
              <div className="panel-box" style={{ padding: '0.45rem 0.75rem', borderLeft: '3px solid var(--danger)' }}>
                <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--danger)', fontWeight: 700 }}>
                  Rule &amp; Key Terms:
                </span>{' '}
                <span style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                  <strong><code>SIGCHLD</code></strong> = parent notification signal sent when a child exits or stops;{' '}
                  <strong><code>rusage</code></strong> = kernel resource-usage struct (CPU time, RSS, page faults);{' '}
                  <strong><code>SA_NOCLDWAIT</code></strong> = <code>sigaction</code> flag telling Linux to auto-reap
                  exited children without creating zombies. An <code>EXIT_ZOMBIE</code> holds only{' '}
                  <code>task_struct</code> + exit code + <code>rusage</code> (you cannot <code>kill -9</code> it) —
                  always drain with <code>while (waitpid(-1, &amp;st, WNOHANG) &gt; 0)</code> or set{' '}
                  <code>SA_NOCLDWAIT</code>.
                </span>
              </div>
            </div>
          ),
          terms: ['EXIT_ZOMBIE', 'waitpid', 'WNOHANG', 'rusage', 'SIGCHLD coalescing', 'SA_NOCLDWAIT'],
          notes: (
            <>
              <p>
                Walk through the 5-step sequence diagram to see exactly how zombie leaks happen in real C/Go/Python
                supervisors:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Child 1 exits):</strong> Child 1 calls <code>_exit(0)</code>; Linux immediately frees
                  its virtual memory, open FDs, and kernel stack, leaving only a tiny <code>EXIT_ZOMBIE</code>{' '}
                  <code>task_struct</code> skeleton holding PID 101, its exit status, and <code>rusage</code>.
                </li>
                <li>
                  <strong>Step 2 (<code>SIGCHLD</code> bit set):</strong> The kernel flips the parent’s 1-bit{' '}
                  <code>SIGCHLD</code> pending flag so the parent’s signal handler will run on its next Ring 3 return.
                </li>
                <li>
                  <strong>Step 3 (Child 2 coalesces!):</strong> Before the parent runs its handler, Child 2 also exits.
                  Flipping the same <code>SIGCHLD</code> bit from <code>1</code> to <code>1</code> is a no-op —
                  standard POSIX signals are bitmasks, not queues, so two exits collapse into one signal delivery!
                </li>
                <li>
                  <strong>Step 4 (The buggy single <code>waitpid()</code>):</strong> Calling{' '}
                  <code>waitpid(-1, &amp;st, WNOHANG)</code> once reaps PID 101 and leaves PID 102 stuck as an
                  immortal zombie (remember: you cannot kill a zombie with <code>kill -9</code> because it is{' '}
                  <strong>already dead</strong>!).
                </li>
                <li>
                  <strong>Step 5 (The loop fix):</strong> Looping <code>while (waitpid(-1, &amp;st, WNOHANG) &gt; 0)</code>{' '}
                  with non-blocking <code>WNOHANG</code> drains every ready zombie until <code>waitpid()</code> returns{' '}
                  <code>0</code> (or <code>-1 / ECHILD</code>), freeing both PID 101 and PID 102 cleanly.
                </li>
              </ol>
              <p>
                If a server spawns fire-and-forget children and never needs their exit statuses or <code>rusage</code>,
                setting <code>SIGCHLD</code>’s disposition to <code>SIG_IGN</code> (or installing a handler with{' '}
                <code>SA_NOCLDWAIT</code>) tells Linux to auto-reap children directly without ever creating zombies.
              </p>
            </>
          ),
        },
        {
          id: 'orphans-pid1-and-process-groups',
          title: 'Orphans, Kubernetes PID 1 & Process Groups (PGID / SIGHUP)',
          subtitle: 'Why container apps leak zombies or hang for 30s on kubectl delete — and why killing a shell leaks child servers.',
          tag: 'Container & CI Pitfalls',
          fragments: 1,
          takeaway: 'Container PID 1 ignores default SIGTERM and must reap orphans (use tini/dumb-init); to terminate a shell and ALL its spawned children cleanly, signal the Process Group via kill(-pgid, SIGTERM).',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    1. Orphans &amp; Kubernetes Container PID 1
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <li>
                      When a parent exits early, orphaned children are reparented to the nearest{' '}
                      <code>PR_SET_CHILD_SUBREAPER</code> or container <strong>PID namespace</strong> (isolated
                      per-container process-ID numbering tree) <strong>PID 1</strong>.
                    </li>
                    <li>
                      <strong>Zombie exhaustion:</strong> App runtimes as PID 1 never reap adopted grandchildren →
                      zombies hit <strong>cgroup</strong> (Linux control-group resource limit) <code>pids.max</code> →
                      every <code>fork()</code> fails with <code>EAGAIN</code> (&ldquo;Resource temporarily
                      unavailable&rdquo;)!
                    </li>
                    <li>
                      <strong>30s <code>kubectl delete</code> hang:</strong> Kernel flags PID 1{' '}
                      <code>SIGNAL_UNKILLABLE</code>, dropping default <code>SIGTERM</code> until kubelet sends{' '}
                      <code>SIGKILL</code>! Fix: <strong><code>tini</code></strong> /{' '}
                      <strong><code>dumb-init</code></strong>.
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Process Groups (PGID), Sessions &amp; SIGHUP
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Hierarchy:</strong> A <strong>Session (SID)</strong> (created via <code>setsid()</code>)
                      owns a controlling terminal (SSH/tty) and contains one or more <strong>Process Groups
                      (PGID)</strong> (e.g., an entire shell pipeline <code>cmd1 | cmd2</code>).
                    </li>
                    <li>
                      <strong><code>SIGHUP</code>:</strong> When an SSH session drops, the kernel sends{' '}
                      <code>SIGHUP</code> to the foreground process group (<code>nohup</code>/<code>setsid</code>{' '}
                      detaches daemons).
                    </li>
                    <li>
                      <strong>Runaway CI / container child bug:</strong> <code>kill(shell_pid, SIGTERM)</code>{' '}
                      kills ONLY the wrapper — leaving child servers alive holding open TCP ports! Always signal
                      the group: <strong><code>kill(-pgid, SIGTERM)</code></strong>!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['orphan', 'PID 1', 'PID namespace', 'PR_SET_CHILD_SUBREAPER', 'pids.max', 'SIGNAL_UNKILLABLE', 'tini', 'dumb-init', 'PGID', 'SID', 'setsid', 'SIGHUP'],
          notes: (
            <>
              <Callout kind="pitfall" title="Production Failure Mode: Kubernetes Container PID 1 Bug">
                Every Linux container runs inside its own <strong>PID namespace</strong> (an isolated process-ID
                numbering tree) where the container’s entrypoint becomes <strong>PID 1</strong>. Linux treats PID 1
                specially in two ways:
                <ol style={{ marginTop: '0.35rem' }}>
                  <li>
                    <strong>Zombie exhaustion:</strong> Adopted orphans accumulate until the pod hits its cgroup{' '}
                    <code>pids.max</code> limit and new spawns fail with <code>EAGAIN</code>.
                  </li>
                  <li>
                    <strong>Ignored <code>SIGTERM</code>:</strong> In <code>kernel/signal.c</code>, Linux sets{' '}
                    <code>SIGNAL_UNKILLABLE</code> on PID 1 — silently dropping any signal with a default action
                    unless PID 1 explicitly installed a handler. Run <strong><code>tini</code></strong> (
                    <code>docker run --init</code>) or <strong><code>dumb-init</code></strong> as PID 1, or set
                    Kubernetes <code>shareProcessNamespace: true</code>!
                  </li>
                </ol>
              </Callout>
              <Callout kind="production" title="CI Runners &amp; Entrypoint Scripts: Why kill(-pgid) Matters">
                In CI pipelines and Docker <code>ENTRYPOINT [&quot;/bin/sh&quot;, &quot;-c&quot;, &quot;./server&quot;]</code>{' '}
                wrappers, the shell spawns <code>./server</code> as a child process. If a timeout watchdog sends{' '}
                <code>kill(sh_pid, SIGTERM)</code>, the shell dies while <code>./server</code> stays alive as an
                orphan still bound to port 8080 — causing the next CI job to crash with <code>EADDRINUSE</code>!
                Place each job in its own process group (<code>setpgid(0, 0)</code> or <code>setsid()</code>) and
                terminate the entire process tree atomically with <code>kill(-pgid, SIGTERM)</code> (or use{' '}
                <code>exec ./server</code> in shell entrypoints so the server replaces the shell), or in Linux 5.14+
                kill an entire cgroup atomically via <code>cgroup.kill</code>!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-dstate-and-pid1',
          title: 'Retrieval Check: Unkillable D-State & Kubernetes PID 1',
          subtitle: 'Diagnose two classic Linux production incidents that stump engineers who rely on kill -9.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Incident 1: A backup job reading from a stalled hard-mounted NFS share shows state 'D' in ps aux and ignores 'kill -9'. Incident 2: A Kubernetes pod running a Python app directly as PID 1 (without tini) ignores 'kubectl delete pod' for 30 seconds and accumulates 500 'Z' processes."
              prompt="What explains BOTH incidents accurately?"
              options={[
                {
                  id: 'a',
                  label: 'Incident 1 is TASK_UNINTERRUPTIBLE I/O sleep (check /proc/<pid>/wchan); Incident 2 is PID 1 dropping default SIGTERM and skipping waitpid() reaping',
                  detail: 'D-state blocks all signals until the kernel wait completes; PID 1 has special signal & orphan-reaping duties',
                },
                {
                  id: 'b',
                  label: 'Incident 1 is SIGCHLD coalescing across child threads; Incident 2 is zombie RAM leaks that only clear after running kill -9 on every zombie PID',
                  detail: 'kill -9 removes EXIT_ZOMBIE entries from the process table',
                },
                {
                  id: 'c',
                  label: 'Incident 1 is TASK_INTERRUPTIBLE futex waiting; Incident 2 happens because Linux container PID namespaces drop all SIGTERM deliveries globally',
                  detail: 'Linux namespaces block SIGTERM delivery to all container processes',
                },
                {
                  id: 'd',
                  label: 'Incident 1 is a Zombie process locking gigabytes of heap; Incident 2 is fixed by replacing execve() calls inside Python with periodic fork()',
                  detail: 'Zombies keep their entire user address space mapped in RAM',
                },
              ]}
              correctId="a"
              explanation="In Incident 1, state 'D' is TASK_UNINTERRUPTIBLE — the task is sleeping inside a non-abortable kernel I/O path (e.g., hung NFS RPC), so even SIGKILL stays pending until the kernel call returns (check /proc/<pid>/wchan or /proc/<pid>/stack). In Incident 2, Linux marks PID 1 SIGNAL_UNKILLABLE (dropping default-action SIGTERM) and reparents orphaned grandchildren to PID 1; because Python never reaps unexpected adopted children via waitpid(-1, &st, WNOHANG), zombies accumulate until pids.max is exhausted. Using tini/dumb-init as PID 1 fixes both reaping and signal forwarding."
            />
          ),
          terms: ['TASK_UNINTERRUPTIBLE', 'D state', 'wchan', 'PID 1', 'SIGNAL_UNKILLABLE', 'EXIT_ZOMBIE', 'tini'],
          notes: (
            <p>
              Keep this diagnostic reflex sharp: <code>D</code>-state = inspect <code>/proc/&lt;pid&gt;/wchan</code>{' '}
              and storage/NFS health (never waste time repeating <code>kill -9</code>); <code>Z</code>-state = find
              the parent (<code>ps -o ppid= -p &lt;zpid&gt;</code>) and fix its <code>waitpid()</code> loop or PID 1
              init wrapper!
            </p>
          ),
        },
      ],
    },
    {
      id: 'context-switch-internals',
      number: '2.2.2',
      title: 'x86-64 __switch_to_asm, Register Trace & Eager FPU/AVX XSAVE',
      depth: 'internals',
      summary:
        'Build the two-layer kernel-stack & x86-64 ABI mental model, step line by line through Linux’s actual __switch_to_asm assembly, trace registers across two processes, and see why Linux abandoned Lazy FPU for eager XSAVEOPT.',
      prerequisites: [
        'Section 2.2.1 (Process States & Preemption)',
        'Section 2.1.1 (Address Space & Kernel Stack)',
        'Chapter 1 (User/Kernel Mode, Syscalls & Timer Interrupts)',
      ],
      terms: ['__switch_to_asm', '__switch_to', 'kernel stack pivot', 'callee-saved registers', 'pt_regs', 'CR3', 'PCID', 'XSAVE', 'XSAVEOPT', 'LazyFP', 'RSB'],
      slides: [
        {
          id: 'kernel-stacks-and-abi-refresher',
          title: 'Kernel Stacks & the Two-Layer Context Switch (ABI Refresher)',
          subtitle: 'Every task owns a private 16 KiB Ring-0 Kernel Stack — understand the two-layer save BEFORE reading x86-64 assembly.',
          tag: 'First Principles + ABI',
          takeaway: 'Trap entry already saved ALL user registers onto Kernel Stack A (pt_regs); therefore __switch_to_asm only saves 6 C callee-saved registers and pivots %rsp to Kernel Stack B!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <TwoLayerContextSwitchSvg />
              <table className="state-trace-table" style={{ fontSize: '0.74rem' }}>
                <thead>
                  <tr>
                    <th>x86-64 Concept / Register</th>
                    <th>Role in Context Switching</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono">Caller-saved (%rax, %rdi, %rsi, %rcx, %rdx, %r8–11)</td>
                    <td>System V AMD64 C ABI: caller already expects these clobbered (<code>%rdi</code> = arg 1 <code>prev</code>, <code>%rsi</code> = arg 2 <code>next</code>).</td>
                  </tr>
                  <tr>
                    <td className="mono">Callee-saved (%rbp, %rbx, %r12–%r15)</td>
                    <td>C ABI requires the callee to preserve these — the <strong>only 6 GPRs</strong> <code>__switch_to_asm</code> pushes/pops!</td>
                  </tr>
                  <tr>
                    <td className="mono">CR3 (+ PCID), TSS.RSP0, iretq</td>
                    <td><code>CR3</code> points to active page tables (<code>PCID</code> = Process-Context ID tags TLB entries); <code>TSS.RSP0</code> locates Kernel Stack on Ring 3→0 trap; <code>iretq</code> returns to Ring 3.</td>
                  </tr>
                  <tr>
                    <td className="mono">FSBASE / GSBASE (TLS) &amp; RSB</td>
                    <td><code>FSBASE</code> holds Thread-Local Storage base; <strong>RSB</strong> (Return Stack Buffer) is cleared to block Spectre v2 / Retbleed speculative-return attacks.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          terms: ['kernel stack', 'System V AMD64 ABI', 'callee-saved registers', 'caller-saved registers', 'pt_regs', 'CR3', 'PCID', 'TSS.RSP0', 'iretq', 'FSBASE', 'TLS', 'RSB'],
          notes: (
            <>
              <p>
                Many systems engineers get tripped up reading Linux’s <code>__switch_to_asm</code> because they
                expect to see all 16 general-purpose registers and user <code>%rip</code> saved in one place. Once
                you separate the <strong>two layers</strong>, the assembly becomes crystal clear:
              </p>
              <ol>
                <li>
                  <strong>Layer 1 (User → Kernel Trap):</strong> When Process A executes a syscall or gets hit by an{' '}
                  <strong>APIC timer interrupt</strong> (the per-core programmable hardware timer), the CPU switches
                  to Ring 0, loads Process A’s private Kernel Stack from <code>TSS.RSP0</code> (Task State Segment),
                  and pushes ALL user-mode registers into <code>struct pt_regs</code> at the top of Kernel Stack A.
                </li>
                <li>
                  <strong>Layer 2 (Kernel → Kernel Switch):</strong> Deep inside C <code>schedule()</code>, the
                  kernel loads Process B’s page-table root into <code>CR3</code> (tagged with a 12-bit{' '}
                  <strong>PCID</strong> — <em>Process-Context Identifier</em> — so the CPU avoids flushing cached
                  page translations, Chapter 4) and calls <code>__switch_to_asm(prev, next)</code>. By the{' '}
                  <strong>System V AMD64 C calling convention</strong>, <code>%rdi</code> carries <code>prev</code>,{' '}
                  <code>%rsi</code> carries <code>next</code>, and only the 6 callee-saved registers must be
                  preserved across the call!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'switch-to-asm-walkthrough',
          title: 'Inside Linux x86-64 __switch_to_asm: The Kernel Stack Pivot',
          subtitle: 'How ~15 instructions of real Linux assembly swap one running process for another.',
          tag: 'Kernel Assembly Walkthrough',
          takeaway: 'A context switch is fundamentally a kernel-stack pivot (mov %rsp) sandwiched between pushing prev’s and popping next’s 6 callee-saved registers.',
          visual: (
            <CodeWalkthrough
              title="Linux x86-64 Context Switch Core"
              filename="arch/x86/entry/entry_64.S"
              language="nasm"
              code={SWITCH_TO_ASM_CODE}
              steps={[
                {
                  title: 'Enter __switch_to_asm(prev, next)',
                  lines: [4],
                  tag: 'ABI Entry',
                  explanation:
                    'Called from context_switch() in kernel/sched/core.c AFTER switch_mm_irqs_off() has already loaded next’s page tables (CR3). %rdi holds prev, %rsi holds next. User-mode registers (struct pt_regs) are ALREADY saved at the top of prev’s kernel stack from when prev entered the kernel!',
                },
                {
                  title: 'Push 6 Callee-Saved Registers onto prev’s Stack',
                  lines: [5, 6, 7, 8, 9, 10, 11],
                  tag: 'Save prev',
                  explanation:
                    'By the System V AMD64 C ABI, the caller (schedule()) already assumes caller-saved registers (rax, rcx, rdx, rsi, rdi, r8-r11) may be clobbered. So __switch_to_asm only needs to push the 6 callee-saved registers (rbp, rbx, r12-r15) onto prev’s kernel stack!',
                },
                {
                  title: 'Pivot %rsp: prev’s Kernel Stack → next’s Kernel Stack',
                  lines: [13, 14, 15],
                  tag: 'The Pivot',
                  explanation:
                    'THE magic moment: line 14 stores the current %rsp into prev->thread.sp. Line 15 loads next->thread.sp into %rsp. In ONE instruction, the CPU abandons prev’s kernel stack and resumes mid-flight on next’s kernel stack (where next froze the last time it called __switch_to_asm)!',
                },
                {
                  title: 'Fill Return Stack Buffer (RSB) for Spectre v2',
                  lines: [17, 18],
                  tag: 'Hardware Security',
                  explanation:
                    'CPUs predict ret targets using an internal hardware Return Stack Buffer (RSB). Overwriting the RSB prevents next’s kernel/user returns from speculatively mispredicting into addresses left behind by prev (Spectre v2 / Retbleed defense).',
                },
                {
                  title: 'Pop next’s Callee-Saved Registers',
                  lines: [20, 21, 22, 23, 24, 25, 26],
                  tag: 'Restore next',
                  explanation:
                    'Because %rsp now points to next’s saved frame, these 6 pops restore the exact callee-saved register values next had right before it was switched out earlier.',
                },
                {
                  title: 'Tail-Call C __switch_to(prev, next)',
                  lines: [28, 29],
                  tag: 'TLS & FPU',
                  explanation:
                    'Jumps (without pushing a return address) into C __switch_to(), which swaps thread-local storage (FSBASE/GSBASE), saves/restores FPU/AVX XSTATE, updates per-CPU current_task = next, and returns prev in %rax. Its ret instruction pops next’s return address inside schedule()!',
                },
              ]}
            />
          ),
          terms: ['__switch_to_asm', '__switch_to', 'TASK_threadsp', 'callee-saved registers', 'FILL_RETURN_BUFFER', 'FSBASE'],
          notes: (
            <>
              <p>
                Wait — where is the instruction pointer (<code>%rip</code>) saved and restored?! Look closely at
                step 2 and step 6:
              </p>
              <ol>
                <li>
                  When <code>prev</code> called <code>__switch_to_asm</code> via the <code>call</code>{' '}
                  instruction inside <code>context_switch()</code>, the x86-64 hardware automatically pushed{' '}
                  <code>prev</code>’s return <code>%rip</code> right onto <code>prev</code>’s kernel stack{' '}
                  <em>immediately above</em> <code>%rbp</code>!
                </li>
                <li>
                  When we pivot <code>%rsp</code> to <code>next</code>’s kernel stack and pop <code>next</code>’s
                  6 callee-saved registers, the very next 8-byte word sitting at the top of <code>next</code>’s
                  kernel stack is the return <code>%rip</code> pushed the <em>last time</em> <code>next</code>{' '}
                  called <code>__switch_to_asm</code> (or <code>ret_from_fork</code> if <code>next</code> is a
                  brand-new child running for the very first time!).
                </li>
                <li>
                  Therefore, when <code>__switch_to()</code> executes its normal C <code>ret</code> instruction,
                  the CPU jumps straight back into <code>schedule()</code> on behalf of <code>next</code>!
                </li>
              </ol>
              <Callout kind="invariant" title="Two Distinct Register Saves During One Full Switch">
                Never confuse the <strong>User → Kernel trap frame (<code>struct pt_regs</code>)</strong> with the{' '}
                <strong>Kernel → Kernel switch frame (<code>inactive_task_frame</code>)</strong>:
                <ul>
                  <li>
                    <strong>Trap entry</strong> (syscall or timer IRQ) saves ALL user registers (<code>RIP</code>,{' '}
                    <code>RSP</code>, <code>RFLAGS</code>, <code>RAX..R15</code>) into <code>pt_regs</code> at
                    the top of the task’s kernel stack.
                  </li>
                  <li>
                    <strong><code>__switch_to_asm</code></strong> only saves the 6 kernel callee-saved registers
                    plus kernel <code>%rsp</code> to pivot between two kernel stacks.
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'context-switch-state-trace',
          title: 'Register & Kernel-Stack Trace Across a Preemptive Switch',
          subtitle: 'Step through how Process A is interrupted in User Mode and Process B seamlessly resumes on the exact same CPU core.',
          tag: 'Execution State Trace',
          takeaway: 'Every context switch follows the symmetry: User A → Kernel Stack A → pivot %rsp → Kernel Stack B → User B.',
          visual: (
            <StateTrace
              title="Preemptive Switch: Process A (PID 100) → Process B (PID 200) on Core 0"
              steps={[
                {
                  label: 'Proc A in User Mode',
                  summary: 'Process A executes normal code in Ring 3 using its user stack and address space.',
                  state: {
                    'CPU Privilege': 'Ring 3 (User Mode)',
                    'Active Task (current)': 'PID 100 (Process A)',
                    'CR3 (Address Space)': '0x1204_0000 (mm_A)',
                    'Active %rsp': '0x7fff_e100 (User Stack A)',
                    'Active %rip': '0x5555_40a8 (app_A loop)',
                    'Kernel Stack Frame': 'empty',
                  },
                },
                {
                  label: 'Timer IRQ Traps to Kernel',
                  summary: 'APIC timer fires! CPU switches to Ring 0, loads Kernel Stack A from TSS.RSP0, and pushes User A’s pt_regs.',
                  state: {
                    'CPU Privilege': 'Ring 0 (Kernel Mode)',
                    'Active Task (current)': 'PID 100 (Process A)',
                    'CR3 (Address Space)': '0x1204_0000 (mm_A)',
                    'Active %rsp': '0xffff_c900_0003_ff50 (Kernel Stack A)',
                    'Active %rip': 'irq_entry → tick_sched_timer',
                    'Kernel Stack Frame': 'pt_regs[User A] saved on Stack A',
                  },
                },
                {
                  label: 'switch_mm + Save Callee Regs',
                  summary: 'schedule() picks PID 200, loads CR3 = mm_B, and __switch_to_asm pushes A’s rbp/rbx/r12-r15 onto Stack A.',
                  state: {
                    'CPU Privilege': 'Ring 0 (Kernel Mode)',
                    'Active Task (current)': 'PID 100 → switching to PID 200',
                    'CR3 (Address Space)': '0x1890_0000 (mm_B, PCID B)',
                    'Active %rsp': '0xffff_c900_0003_fe80 (saved → A.thread.sp)',
                    'Active %rip': '__switch_to_asm + 0x10',
                    'Kernel Stack Frame': 'pt_regs[A] + callee_regs[A] on Stack A',
                  },
                },
                {
                  label: 'Stack Pivot (mov %rsp)',
                  summary: 'movq TASK_threadsp(%rsi), %rsp pivots CPU onto Kernel Stack B; pops B’s callee-saved regs.',
                  status: 'ok',
                  state: {
                    'CPU Privilege': 'Ring 0 (Kernel Mode)',
                    'Active Task (current)': 'PID 200 (Process B)',
                    'CR3 (Address Space)': '0x1890_0000 (mm_B, PCID B)',
                    'Active %rsp': '0xffff_c900_0007_fe90 (loaded ← B.thread.sp)',
                    'Active %rip': '__switch_to() (TLS + XSAVE B)',
                    'Kernel Stack Frame': 'pt_regs[User B] ready on Stack B',
                  },
                },
                {
                  label: 'iretq Resumes Proc B',
                  summary: 'schedule() unwinds on Stack B; iretq pops pt_regs[User B] and drops CPU back to Ring 3!',
                  status: 'ok',
                  state: {
                    'CPU Privilege': 'Ring 3 (User Mode)',
                    'Active Task (current)': 'PID 200 (Process B)',
                    'CR3 (Address Space)': '0x1890_0000 (mm_B, PCID B)',
                    'Active %rsp': '0x7fff_d420 (User Stack B)',
                    'Active %rip': '0x5555_82c4 (app_B work)',
                    'Kernel Stack Frame': 'empty (Process B running!)',
                  },
                },
              ]}
            />
          ),
          terms: ['TSS.RSP0', 'pt_regs', 'CR3', 'iretq', 'kernel stack', 'PCID'],
          notes: (
            <>
              <p>
                Step through all 5 states of the trace above to watch how the CPU swaps worlds on Core 0:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Proc A in User Mode):</strong> CPU runs in Ring 3 with <code>CR3 = mm_A</code>,{' '}
                  <code>%rsp</code> on User Stack A, and an empty Kernel Stack A.
                </li>
                <li>
                  <strong>Step 2 (Timer IRQ traps to Ring 0):</strong> The APIC timer fires; hardware reads{' '}
                  <code>TSS.RSP0</code> to switch onto Kernel Stack A and saves all of User A’s registers into{' '}
                  <code>pt_regs[User A]</code>.
                </li>
                <li>
                  <strong>Step 3 (<code>switch_mm</code> + save callee regs):</strong> <code>schedule()</code> picks
                  PID 200, loads <code>CR3 = mm_B</code> (with Process B’s PCID), and <code>__switch_to_asm</code>{' '}
                  pushes A’s 6 callee-saved registers (<code>rbp, rbx, r12–r15</code>) onto Kernel Stack A.
                </li>
                <li>
                  <strong>Step 4 (The Stack Pivot):</strong> <code>movq TASK_threadsp(%rsi), %rsp</code> swings{' '}
                  <code>%rsp</code> onto Kernel Stack B, pops B’s 6 callee-saved registers, and tail-calls{' '}
                  <code>__switch_to()</code> to swap TLS (<code>FSBASE</code>) and FPU/AVX state.
                </li>
                <li>
                  <strong>Step 5 (<code>iretq</code> resumes Proc B):</strong> <code>schedule()</code> unwinds on
                  Kernel Stack B and <code>iretq</code> pops <code>pt_regs[User B]</code>, dropping back to Ring 3 at
                  User Stack B and <code>0x5555_82c4</code>.
                </li>
              </ol>
              <p>
                Process A’s entire user-space CPU state (<code>pt_regs</code>) and kernel call chain stay frozen in
                memory on <strong>Kernel Stack A</strong> until the scheduler switches back — Process A never even
                knows it was paused!
              </p>
            </>
          ),
        },
        {
          id: 'fpu-avx-xsave',
          title: 'Extended Register State: Eager FPU/AVX XSAVE & Why Lazy FPU Died',
          subtitle: 'Modern CPUs carry kilobytes of SIMD (Single Instruction, Multiple Data) vector & matrix registers beyond the 16 general-purpose registers.',
          tag: 'Microarchitecture & Security',
          fragments: 2,
          takeaway: 'Linux eagerly saves/restores vector state using hardware XSAVEOPT/XSAVEC — lazy FPU died due to glibc AVX usage and the LazyFP side-channel (CVE-2018-3665).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--accent)',
                  padding: '0.42rem 0.72rem',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Register Acronyms:</strong>{' '}
                <strong>FPU</strong> = Floating-Point Unit (decimal/scientific math); <strong>SSE / AVX</strong> =
                Streaming SIMD Extensions / Advanced Vector Extensions (128- to 512-bit vector registers used for
                parallel math, crypto, and fast <code>memcpy()</code>).
              </div>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Exploding XSTATE Footprint
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                      <div className="kv-row">
                        <span>16 GPRs (rax..r15)</span>
                        <strong className="mono">128 B</strong>
                      </div>
                      <div className="kv-row">
                        <span>x87 + SSE (128-bit XMM0–15)</span>
                        <strong className="mono">512 B</strong>
                      </div>
                      <div className="kv-row">
                        <span>AVX2 (256-bit YMM0–15)</span>
                        <strong className="mono">832 B</strong>
                      </div>
                      <div className="kv-row">
                        <span>AVX-512 (512-bit ZMM0–31)</span>
                        <strong className="mono" style={{ color: 'var(--warn)' }}>2,688 B</strong>
                      </div>
                      <div className="kv-row">
                        <span>Intel AMX (8×1 KiB Matrix Tiles)</span>
                        <strong className="mono" style={{ color: 'var(--danger)' }}>~10,880 B</strong>
                      </div>
                    </div>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why "Lazy FPU" Was Killed
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        Historically, Linux left <code>prev</code>’s FPU registers live, set control bit{' '}
                        <code>CR0.TS=1</code> (Task-Switched), and only swapped FPU state if <code>next</code>{' '}
                        trapped with <code>#NM</code> (<em>Device Not Available</em> fault).
                      </li>
                      <li>
                        <strong>Performance death:</strong> Modern compilers &amp; <code>glibc memcpy()</code> use
                        SSE/AVX everywhere — almost every process immediately triggered an expensive <code>#NM</code> trap!
                      </li>
                      <li>
                        <strong>Security death (LazyFP, CVE-2018-3665):</strong> Speculative execution could read{' '}
                        <code>prev</code>’s AES-NI encryption keys in vector regs before <code>#NM</code> retired!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Modern Solution: Eager XSAVEOPT / XFD
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong><code>XSAVEOPT</code> / <code>XSAVEC</code>:</strong> CPU tracks a hardware{' '}
                        <em>modified bitmap</em> per register bank (XMM, YMM, ZMM) — skipping writes for any bank
                        the process did not dirty!
                      </li>
                      <li>
                        <strong>Deferred return-to-user restore:</strong> Linux restores <code>next</code>’s FPU
                        state right before returning to User Mode (skipping restores completely for kernel threads!).
                      </li>
                      <li>
                        <strong>Dynamic XFD (Extended Feature Disable):</strong> Huge 8 KiB AMX matrix tiles are
                        opt-in per process via <code>arch_prctl(ARCH_REQ_XCOMP_PERM)</code>.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['SIMD', 'XSAVE', 'XSAVEOPT', 'XSAVEC', 'AVX-512', 'Intel AMX', 'LazyFP', 'CVE-2018-3665', 'CR0.TS', '#NM', 'XFD'],
          notes: (
            <>
              <p>
                Walk across the three panels to see how hardware and Linux co-evolved around extended CPU registers:
              </p>
              <ol>
                <li>
                  <strong>Panel 1 (Growing Footprint):</strong> Saving 16 general-purpose registers is only 128 bytes
                  (~10 ns), whereas AVX-512 (2,688 B) and Intel AMX matrix tiles (~10,880 B) would pollute 40–170 L1
                  cache lines if blindly copied on every switch.
                </li>
                <li>
                  <strong>Panel 2 (Lazy FPU’s Rise &amp; Fall):</strong> Linux initially tried <em>Lazy FPU</em>:
                  leaving <code>prev</code>’s vector registers untouched and setting CPU control bit{' '}
                  <code>CR0.TS=1</code> so <code>next</code> only swapped them if it touched FPU/SIMD and raised a{' '}
                  <code>#NM</code> (<em>Device Not Available</em>) fault. Two forces killed it: (a) compilers and{' '}
                  <code>glibc memcpy()</code> now use SSE/AVX ubiquitously, triggering expensive <code>#NM</code>{' '}
                  traps on nearly every switch, and (b) <strong>LazyFP (CVE-2018-3665)</strong> proved speculative
                  execution could leak <code>prev</code>’s AES-NI keys out of live FPU/SIMD registers before the{' '}
                  <code>#NM</code> trap retired!
                </li>
                <li>
                  <strong>Panel 3 (Eager <code>XSAVEOPT</code> + <code>XFD</code>):</strong> Modern Linux eagerly
                  saves/restores vector state using hardware <em>modified-tracking</em> (<code>XSAVEOPT</code> /{' '}
                  <code>XSAVEC</code>, which skips untouched banks) plus dynamic opt-in via <strong>XFD</strong>{' '}
                  (Extended Feature Disable) for giant AMX tiles — giving full speculative security at near-lazy cost.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Intel 64 and IA-32 Architectures SDM, Vol. 1 Ch. 13: Managing State Using the XSAVE Feature Set',
              authors: 'Intel Corporation',
            },
            {
              label: 'Lazy FP State Restore Security Advisory (CVE-2018-3665)',
              authors: 'Julian Stecklina & Thomas Prescher',
              year: 2018,
              note: 'Demonstrated speculative exfiltration of another process’s FPU/SIMD registers under lazy FPU switching.',
            },
          ],
        },
        {
          id: 'check-kernel-stack-pivot',
          title: 'Retrieval Check: The Kernel Stack Pivot & 6 Callee-Saved Registers',
          subtitle: 'Verify how Linux switches between two processes with ~15 lines of assembly without losing user-space %rip or %rax.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You inspect arch/x86/entry/entry_64.S and notice __switch_to_asm(prev, next) pushes ONLY 6 registers (%rbp, %rbx, %r12–%r15), executes 'movq %rsp, TASK_threadsp(%rdi); movq TASK_threadsp(%rsi), %rsp', pops 6 registers, and jumps to C __switch_to() — it never touches user %rax, %rdi, or user %rip!"
              prompt="Why doesn’t __switch_to_asm corrupt prev’s user-space registers (%rax, %rip, %rsp) or lose track of where next should resume?"
              options={[
                {
                  id: 'a',
                  label: 'Trap entry already saved user regs into pt_regs on prev’s Kernel Stack; __switch_to_asm saves 6 callee-saved regs and pivots %rsp to next’s Kernel Stack',
                  detail: 'Layer 1 (trap entry) saves user state; Layer 2 (__switch_to_asm) pivots between two kernel stacks',
                },
                {
                  id: 'b',
                  label: 'Reloading CR3 atomically snapshots all 16 user registers and FPU/AVX state directly into the task’s PCB page in main DRAM via hardware microcode',
                  detail: 'CR3 is a full hardware register-snapshot instruction',
                },
                {
                  id: 'c',
                  label: 'The x86-64 System V ABI forbids user processes from using caller-saved registers (%rax, %rdi) across preemptive interrupts, leaving them kernel-only',
                  detail: 'User programs cannot modify %rax or %rdi',
                },
                {
                  id: 'd',
                  label: 'Linux restarts every preempted process from its ELF entry point after a context switch, so preserving user %rip and %rax is never necessary',
                  detail: 'Context switching reloads the ELF binary from disk',
                },
              ]}
              correctId="a"
              explanation="Context switching is a two-layer mechanism: (1) When prev trapped from Ring 3 into Ring 0 (via timer IRQ or syscall), the CPU switched onto prev’s private Kernel Stack via TSS.RSP0 and saved ALL user registers (RIP, RSP, RFLAGS, RAX..R15) into struct pt_regs. (2) Inside schedule(), __switch_to_asm is a normal System V AMD64 C call: the caller already expects caller-saved regs to be clobbered, and the hardware 'call' pushed prev’s kernel return %rip right onto prev’s kernel stack. Pivoting %rsp to next->thread.sp puts next’s saved 6 callee-saved regs, next’s kernel return %rip, and next’s pt_regs back in place!"
            />
          ),
          terms: ['__switch_to_asm', 'kernel stack pivot', 'pt_regs', 'callee-saved registers', 'TSS.RSP0', 'iretq'],
          notes: (
            <p>
              If you ever debug a kernel crash dump or read a scheduler trace, picturing each task’s{' '}
              <strong>16 KiB Kernel Stack</strong> as a frozen snapshot — <code>pt_regs</code> at the top, kernel
              call frames in the middle, and the 6 callee-saved registers at the bottom — makes every line of{' '}
              <code>__switch_to_asm</code> effortless to reconstruct from first principles!
            </p>
          ),
        },
      ],
    },
    {
      id: 'context-switch-microarch-costs',
      number: '2.2.3',
      title: 'Direct vs. Indirect Microarchitectural Context-Switch Costs',
      depth: 'sota',
      summary:
        'Build the hardware cache/TLB/NUMA mental model, see why a bare pipe benchmark understates context-switch latency by 10–50×, and connect it to database and thread-per-core architectures.',
      prerequisites: ['Section 2.2.2 (x86-64 Context Switch Mechanics)'],
      terms: ['direct switch cost', 'indirect switch cost', 'L1/L2 cache', 'TLB', 'STLB', 'BTB', 'RSB', 'IBPB', 'NUMA', 'isolcpus'],
      slides: [
        {
          id: 'microarch-cache-tlb-numa-model',
          title: 'Why Preemption Thrash Costs 30+ µs: Core-Private State vs. LLC & NUMA',
          subtitle: 'Before looking at latency numbers, picture what hardware state lives privately inside one CPU core versus across sockets.',
          tag: 'Hardware Mental Model',
          takeaway: 'Every CPU core owns tiny private caches (L1/L2), a page-translation cache (TLB), and branch predictors (BTB) — preempting a hot process evicts all of them, and migrating across NUMA sockets loses shared L3 too.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <CorePrivateVsSharedNumaSvg />
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--purple)',
                  padding: '0.45rem 0.72rem',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: 'var(--purple)' }}>Microarchitecture Glossary:</strong>{' '}
                <strong>TLB / STLB</strong> = Translation Lookaside Buffer / Second-Level TLB (caches virtual-to-physical
                page lookups); <strong>BTB</strong> = Branch Target Buffer (predicts indirect jump targets);{' '}
                <strong>NUMA</strong> = Non-Uniform Memory Access (each CPU socket owns local DRAM);{' '}
                <strong>UPI / Infinity Fabric</strong> = Intel / AMD cross-socket links connecting NUMA nodes (~2×
                memory latency across sockets).
              </div>
            </div>
          ),
          terms: ['L1i/L1d', 'L2 cache', 'LLC', 'TLB', 'STLB', 'BTB', 'IBPB', 'STIBP', 'NUMA', 'UPI', 'Infinity Fabric'],
          notes: (
            <>
              <p>
                A single CPU core does not just hold 16 architectural registers — it holds hundreds of kilobytes of{' '}
                <strong>microarchitectural warm state</strong> that makes user code run at ~3 billion instructions
                per second:
              </p>
              <ul>
                <li>
                  <strong>Private L1i / L1d (~1 ns) &amp; L2 (~4 ns) caches:</strong> Hold the hottest instructions
                  and data lines of whatever task is currently running on that core. When Process B runs on Core 0,
                  its memory accesses push Process A’s lines out into L3 or DRAM.
                </li>
                <li>
                  <strong>Private TLB / STLB (<em>Translation Lookaside Buffer</em> / Second-Level TLB, Ch 4):</strong>{' '}
                  Caches recent virtual-to-physical page-table lookups so the CPU doesn’t have to walk 4 levels of
                  page tables in RAM on every pointer dereference.
                </li>
                <li>
                  <strong>Private Branch Predictors (BTB — <em>Branch Target Buffer</em> &amp; RSB):</strong>{' '}
                  Predict indirect jumps and virtual calls. For Spectre v2 security between untrusted tasks, the
                  kernel issues <strong>IBPB</strong> (<em>Indirect Branch Prediction Barrier</em>) or enables{' '}
                  <strong>STIBP</strong> (<em>Single Thread Indirect Branch Predictors</em>), wiping predictor history.
                </li>
                <li>
                  <strong>Shared L3 / LLC &amp; NUMA (<em>Non-Uniform Memory Access</em>):</strong> Multi-socket
                  servers attach DRAM controllers to each socket; crossing the inter-socket link (Intel{' '}
                  <strong>UPI</strong> / AMD <strong>Infinity Fabric</strong>) roughly doubles memory latency!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'context-switch-cost-breakdown',
          title: 'Direct vs. Indirect Microarchitectural Context-Switch Costs',
          subtitle: 'Switching registers takes ~1.5 µs — rebuilding cold caches, TLBs, and branch predictors costs 10–100× more.',
          tag: 'Performance Reality',
          takeaway: 'The true cost of a context switch is NOT the ~1.5 µs kernel stack pivot — it is the 10–100+ µs of indirect cache, TLB, and branch-predictor cold-start misses afterward.',
          visual: (
            <MetricChart
              title="Direct Kernel Switch vs. Indirect Microarchitectural Warmup Penalties (x86-64 Server)"
              defaultScale="log"
              items={[
                {
                  label: 'Direct kernel context_switch()',
                  sublabel: 'CR3 + __switch_to_asm + XSAVEOPT (hot caches)',
                  value: 1500,
                  displayValue: '~1–2 µs',
                  tone: 'ok',
                },
                {
                  label: 'Spectre v2 IBPB / RSB Flush',
                  sublabel: 'Indirect Branch Prediction Barrier across untrusted domains',
                  value: 5000,
                  displayValue: '~2–8 µs',
                  tone: 'warn',
                },
                {
                  label: 'L1i/L1d & L2 Private Cache Refill',
                  sublabel: 'Reloading evicted 32 KiB L1 + 512 KiB–1 MiB L2 working set',
                  value: 20000,
                  displayValue: '~10–35 µs',
                  tone: 'accent',
                },
                {
                  label: 'TLB Capacity Refill (Large Heap)',
                  sublabel: 'Multi-level page walks after STLB eviction on 4 KiB pages',
                  value: 30000,
                  displayValue: '~15–50 µs',
                  tone: 'purple',
                },
                {
                  label: 'Cross-Socket NUMA Migration',
                  sublabel: 'LLC evicted + remote DRAM interconnect hops (~2× latency)',
                  value: 150000,
                  displayValue: '~50–300+ µs',
                  tone: 'danger',
                },
              ]}
              footnote="Order-of-magnitude latencies on modern Intel Xeon / AMD EPYC servers (3 GHz); indirect costs scale directly with the preempted process’s active cache working set."
            />
          ),
          terms: ['direct cost', 'indirect cost', 'L1/L2 eviction', 'IBPB', 'STIBP', 'NUMA', 'isolcpus', 'nohz_full'],
          notes: (
            <>
              <p>
                A famous trap in systems engineering is measuring context-switch latency with a trivial two-process
                pipe ping-pong benchmark (like <code>lmbench lat_ctx</code> with 0 KiB working set) and concluding
                "context switches only cost 1.5 µs!"
              </p>
              <p>
                As Li, Tong &amp; Chen (ExpCS 2007) rigorously measured using hardware performance counters, real
                applications pay massive <strong>indirect costs</strong> <em>after</em> <code>iretq</code> returns
                to User Mode:
              </p>
              <ul>
                <li>
                  <strong>Private L1/L2 eviction:</strong> While Process B ran on Core 0, its instructions and
                  data evicted Process A’s hot lines from Core 0’s private L1i/L1d (32–64 KiB) and L2 (512 KiB–2
                  MiB) caches. Process A stalls on cache misses for tens of microseconds until its working set is
                  re-fetched from L3 or DRAM.
                </li>
                <li>
                  <strong>Branch predictor &amp; Spectre v2 mitigations:</strong> Switching between security
                  domains (different UIDs/cgroups or containers under <code>PR_SPEC_INDIRECT_BRANCH</code>)
                  triggers an <strong>IBPB</strong> (Indirect Branch Prediction Barrier), flushing the Branch
                  Target Buffer (BTB) — turning predictable virtual-function calls into 15–20 cycle pipeline flushes!
                </li>
                <li>
                  <strong>Cross-NUMA migration:</strong> If the scheduler wakes Process A on a <em>different</em>{' '}
                  CPU socket, A loses its shared L3 cache (LLC) too, and every DRAM access traverses the
                  inter-socket UPI/Infinity Fabric link.
                </li>
              </ul>
              <Callout kind="production" title="How Ultra-Low-Latency Systems &amp; Databases Tame Switch Cost">
                <ul style={{ marginTop: '0.25rem', marginBottom: 0 }}>
                  <li>
                    <strong>Thread-per-core (ScyllaDB/Seastar, NGINX, Envoy, DPDK, HFT):</strong> Pin exactly{' '}
                    <strong>1 runnable thread per physical core</strong> (<code>pthread_setaffinity_np</code>),
                    isolate those cores from the OS scheduler, timer ticks, and RCU callbacks via Linux boot flags (
                    <code>isolcpus</code> + <code>nohz_full</code> + <code>rcu_nocbs</code>), and poll packets/I/O
                    in user space via <strong>DPDK</strong> (Data Plane Development Kit) or <strong><code>io_uring</code></strong>{' '}
                    (async Linux submission/completion rings, Chapter 7) — driving context switches to zero!
                  </li>
                  <li>
                    <strong>Process-per-connection vs. Thread-per-connection Databases:</strong>{' '}
                    <strong>PostgreSQL</strong> forks a backend process per client connection (strong isolation,
                    but hundreds of active backends thrash TLBs, page-table RSS, and L1/L2 caches → production
                    deployments front Postgres with <strong>PgBouncer</strong> connection pooling).{' '}
                    <strong>MySQL (InnoDB)</strong> uses thread-per-connection (shared <code>CR3</code> page tables,
                    lower RAM), while <strong>ScyllaDB</strong> eliminates scheduler preemption altogether via
                    1 pinned shard per core!
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Quantifying the Cost of Context Switch',
              authors: 'Chuanpeng Li, Chen Ding, Kai Shen',
              venue: 'USENIX ExpCS',
              year: 2007,
              note: 'Measured direct vs. indirect cache-working-set context-switch costs using hardware PMCs.',
            },
            {
              label: 'Linux Kernel Documentation: Spectre Side Channels (IBPB / RSB / STIBP)',
              authors: 'Linux Kernel Contributors',
              note: 'Documentation/admin-guide/hw-vuln/spectre.rst',
            },
          ],
        },
        {
          id: 'context-switch-cost-check',
          title: 'Retrieval Check: Why Preempting a Database Worker Costs 30+ µs',
          subtitle: 'Apply direct vs. indirect microarchitectural costs to a real production diagnosis.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A microbenchmark measures direct Linux context_switch() latency at 1.4 µs on your server. Yet when a background log-compression job briefly preempts your in-memory query worker on the same core, the query worker’s p99 latency jumps by 45 µs."
              prompt="What primarily explains the extra ~43 µs of latency beyond the 1.4 µs kernel switch?"
              options={[
                {
                  id: 'a',
                  label: 'Saving the 6 callee-saved x86-64 registers onto the kernel stack requires 43 µs of DRAM stalls',
                  detail: 'Stack pushes in __switch_to_asm are DRAM-bound',
                },
                {
                  id: 'b',
                  label: 'Indirect microarchitectural warmup after evicting L1/L2 caches, TLBs, and branch predictors',
                  detail: 'Re-fetching cold cache lines and mispredicted branches dominates after iretq returns',
                },
                {
                  id: 'c',
                  label: 'Linux copies the preempted worker’s active heap pages during kernel context_switch()',
                  detail: 'Switching CR3 copies physical RAM frames',
                },
                {
                  id: 'd',
                  label: 'POSIX requires the kernel to flush all dirty pages to SSD before every preemption',
                  detail: 'Disk fsync runs inside schedule()',
                },
              ]}
              correctId="b"
              explanation="The direct cost of pivoting %rsp, loading CR3, and running XSAVEOPT is only ~1–2 µs. However, the log compressor streams megabytes of data through the core’s private L1d/L2 caches and branch predictors, evicting the query worker’s hot working set. Once the worker resumes, it pays tens of microseconds of L1/L2/TLB misses and branch mispredictions to warm back up."
            />
          ),
          terms: ['indirect context switch cost', 'L1/L2 eviction', 'TLB warmup', 'branch predictor'],
          notes: (
            <p>
              While the direct kernel pivot in <code>__switch_to_asm</code> takes only ~1.5 µs, real workloads suffer
              10–100× higher indirect warmup costs from rebuilding evicted L1/L2 caches, TLBs, and branch predictors.
              That penalty is exactly why latency-sensitive systems rely on <strong>CPU affinity</strong>,{' '}
              <strong>cache partitioning</strong> (Intel CAT), and <strong>thread-per-core</strong> isolation
              (<code>isolcpus</code> / <code>nohz_full</code>) to keep hot threads pinned to dedicated cores. Next,
              Section 2.2.4 explains how Linux delivers asynchronous signals across those same kernel/user boundaries
              without deadlocking.
            </p>
          ),
        },
      ],
    },
    {
      id: 'signals-and-async-signal-safety',
      number: '2.2.4',
      title: 'Signals, Async-Signal-Safety & signalfd',
      depth: 'internals',
      summary:
        'Trace how Linux delivers signals via sigpending, struct rt_sigframe, sigaltstack, and rt_sigreturn — why malloc()/printf() self-deadlock inside handlers, and how production epoll loops safely consume signals with pthread_sigmask() + signalfd().',
      prerequisites: [
        'Section 2.2.1 (Process States & SIGCHLD Coalescing)',
        'Section 2.2.2 (x86-64 Trap Frames & pt_regs)',
      ],
      terms: [
        'sigpending',
        'TIF_SIGPENDING',
        'rt_sigframe',
        'rt_sigreturn',
        'sigaltstack',
        'SA_ONSTACK',
        'SIGRTMIN',
        'async-signal-safe',
        'self-pipe trick',
        'signalfd',
        'pthread_sigmask',
      ],
      slides: [
        {
          id: 'posix-signals-101',
          title: 'POSIX Signals 101: Common Signals, Default Actions & Masks',
          subtitle: 'Before kernel delivery mechanics: what signals actually are, how sigaction() works, and how masks route them across threads.',
          tag: 'First Principles',
          fragments: 1,
          takeaway: 'A POSIX signal is an asynchronous software notification from the kernel (or another process) — install handlers with sigaction(), control blocking per-thread via pthread_sigmask(), and know SIGKILL/SIGSTOP can never be caught.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Essential Signals &amp; Default Dispositions
                  </div>
                  <table className="state-trace-table" style={{ fontSize: '0.74rem' }}>
                    <thead>
                      <tr>
                        <th>Signal</th>
                        <th>Trigger</th>
                        <th>Default</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono">SIGTERM (15)</td>
                        <td>Graceful shutdown request</td>
                        <td>Term (catchable)</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ color: 'var(--danger)' }}>SIGKILL (9)</td>
                        <td>Force kill (<code>kill -9</code>)</td>
                        <td>Term (uncatchable!)</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ color: 'var(--danger)' }}>SIGSEGV (11)</td>
                        <td>Invalid memory access / NX</td>
                        <td>Core dump + Term</td>
                      </tr>
                      <tr>
                        <td className="mono">SIGCHLD (17)</td>
                        <td>Child stopped or exited</td>
                        <td>Ignore</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ color: 'var(--warn)' }}>SIGPIPE (13)</td>
                        <td>Write to pipe/sock w/ 0 readers</td>
                        <td>Term (catchable)</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ color: 'var(--purple)' }}>SIGSTOP / CONT</td>
                        <td>Freeze / resume execution</td>
                        <td>Stop (uncatchable!)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. Dispositions, Masks &amp; Thread Routing
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong><code>sigaction()</code> vs. legacy <code>signal()</code>:</strong> Always use{' '}
                      <code>sigaction()</code> — it gives portable flags (<code>SA_RESTART</code>,{' '}
                      <code>SA_SIGINFO</code>, <code>SA_ONSTACK</code>) and keeps the handler installed reliably.
                      Each signal has 1 disposition per process: <code>SIG_DFL</code> (default),{' '}
                      <code>SIG_IGN</code> (ignore), or a custom C handler.
                    </li>
                    <li>
                      <strong>Signal Masks (per-thread!):</strong> Each thread owns its own blocked bitmask set via{' '}
                      <code>pthread_sigmask()</code>. Blocked signals are <em>held pending</em> (not discarded) until
                      unblocked or read via <code>signalfd()</code>.
                    </li>
                    <li>
                      <strong>Process vs. Thread delivery:</strong> <code>kill(pid, SIGTERM)</code> is{' '}
                      <em>process-directed</em> (kernel delivers to <strong>any</strong> thread with it unblocked);{' '}
                      <code>tgkill()</code> and CPU faults (<code>SIGSEGV</code>) are <em>thread-directed</em>!
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['POSIX signal', 'SIGTERM', 'SIGKILL', 'SIGSEGV', 'SIGCHLD', 'SIGPIPE', 'SIGSTOP', 'sigaction', 'pthread_sigmask', 'signal disposition'],
          notes: (
            <>
              <p>
                Think of a <strong>POSIX signal</strong> as a software interrupt delivered to a user-space process.
                It can be raised synchronously by CPU hardware faults (<code>SIGSEGV</code>, <code>SIGFPE</code>{' '}
                divide-by-zero, <code>SIGBUS</code> truncated <code>mmap</code>), by kernel subsystems (
                <code>SIGCHLD</code>, <code>SIGPIPE</code>), or asynchronously by another process calling{' '}
                <code>kill(pid, sig)</code> or <code>pidfd_send_signal()</code>.
              </p>
              <p>
                Two immutable POSIX rules every engineer must know cold: (1) <strong><code>SIGKILL</code></strong>{' '}
                and <strong><code>SIGSTOP</code></strong> can <em>never</em> be caught, blocked, or ignored (so the
                kernel/admin can always stop a runaway process); and (2) signal <em>dispositions</em> (which handler
                function runs) are shared across all threads of a process, whereas signal <em>blocked masks</em> are
                strictly <strong>per-thread</strong> — which is why multithreaded programs must call{' '}
                <code>pthread_sigmask()</code> rather than single-threaded <code>sigprocmask()</code>!
              </p>
            </>
          ),
        },
        {
          id: 'signal-delivery-mechanics',
          title: 'Signal Delivery Mechanics (sigpending, rt_sigframe & rt_sigreturn)',
          subtitle:
            'How the kernel hijacks a thread’s return-to-user path to execute a handler — and unwinds cleanly without corrupting registers.',
          tag: 'Kernel Signal Delivery',
          takeaway:
            'Linux delivers signals only on the kernel-to-user boundary by pushing struct rt_sigframe onto the user stack (or sigaltstack) before iretq, then restoring the interrupted context via rt_sigreturn.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <SequenceDiagram
                title="Linux x86-64 Signal Delivery & Unwind Path (kernel/signal.c & arch/x86/kernel/signal.c)"
                actors={[
                  { id: 'user', label: 'User Thread', sublabel: 'Ring 3 · app code' },
                  { id: 'kernel', label: 'Linux Kernel', sublabel: 'Ring 0 · signal.c' },
                  { id: 'stack', label: 'User / Alt Stack', sublabel: 'struct rt_sigframe' },
                  { id: 'handler', label: 'Signal Handler', sublabel: 'Ring 3 · sa_handler' },
                ]}
                steps={[
                  {
                    from: 'user',
                    to: 'kernel',
                    label: 'Trap to Ring 0 (IRQ / syscall / fault)',
                    detail:
                      'kill()/tgkill() marks task->pending + TIF_SIGPENDING; delivery waits until the target next returns to User Mode.',
                  },
                  {
                    from: 'kernel',
                    to: 'kernel',
                    label: 'exit_to_user_mode_loop(): dequeue sigpending',
                    detail:
                      'arch_do_signal_or_restart() checks (pending & ~blocked): standard signals (1–31) coalesce in a bitmask; RT signals (34–64) queue FIFO.',
                  },
                  {
                    from: 'kernel',
                    to: 'stack',
                    label: 'setup_rt_frame(): push struct rt_sigframe',
                    cost: 'copy_to_user',
                    detail:
                      'Skips the 128-byte Red Zone and pushes saved registers + __restore_rt onto the user stack — or onto sigaltstack (SA_ONSTACK) for stack-overflow safety.',
                  },
                  {
                    from: 'kernel',
                    to: 'handler',
                    label: 'Patch pt_regs (RIP=handler, RSP=sigframe) → iretq',
                    detail:
                      'Sets pt_regs->ip = sa_handler, masks the signal (unless SA_NODEFER), and executes iretq into the handler.',
                  },
                  {
                    from: 'handler',
                    to: 'stack',
                    label: 'Handler finishes → ret pops __restore_rt',
                    kind: 'return',
                    detail:
                      'Returning pops the synthetic return address at the top of rt_sigframe: the vDSO __restore_rt trampoline.',
                  },
                  {
                    from: 'handler',
                    to: 'kernel',
                    label: 'syscall rt_sigreturn (NR = 15)',
                    kind: 'return',
                    detail:
                      'User code cannot atomically restore flags, XSTATE, and sigmask, so __restore_rt traps back into sys_rt_sigreturn().',
                  },
                  {
                    from: 'kernel',
                    to: 'user',
                    label: 'Restore original pt_regs & sigmask → resume app',
                    kind: 'return',
                    detail:
                      'Copies saved ucontext/pt_regs back from rt_sigframe, restores original RIP/RSP/sigmask, and resumes Ring 3.',
                  },
                ]}
              />
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--teal)',
                  padding: '0.45rem 0.72rem',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--teal)' }}>What is the 128-byte Red Zone?</strong> On x86-64 System V,
                leaf functions may use the 128 bytes <em>below</em> <code>%rsp</code> as scratch space without moving{' '}
                <code>%rsp</code> — so the kernel must skip past those 128 bytes before pushing{' '}
                <code>struct rt_sigframe</code> or it would clobber local variables!
              </div>
            </div>
          ),
          terms: [
            'sigpending',
            'TIF_SIGPENDING',
            'rt_sigframe',
            'rt_sigreturn',
            '__restore_rt',
            'sigaltstack',
            'SA_ONSTACK',
            'SIGRTMIN',
            'sigqueue',
          ],
          notes: (
            <>
              <p>
                Notice how Linux’s signal subsystem distinguishes two classes of signals inside{' '}
                <code>task_struct-&gt;pending</code> and <code>signal_struct-&gt;shared_pending</code>:
              </p>
              <ul>
                <li>
                  <strong>Standard POSIX Signals (<code>1..31</code>, e.g., <code>SIGTERM</code>,{' '}
                  <code>SIGCHLD</code>, <code>SIGUSR1</code>):</strong> Tracked in a 64-bit{' '}
                  <code>sigset_t</code> bitmask. If a signal arrives 5 times while blocked or pending, the bit is
                  simply set to <code>1</code> — all 5 collapse (<strong>coalesce</strong>) into a single
                  delivery, with no payload and no guaranteed ordering across distinct standard signals.
                </li>
                <li>
                  <strong>Real-Time Signals (<code>SIGRTMIN..SIGRTMAX</code>, <code>34..64</code>):</strong>{' '}
                  Each <code>sigqueue(3)</code> call allocates a kernel <code>struct sigqueue</code> node on a
                  per-target FIFO queue (capped by the per-user resource limit <code>RLIMIT_SIGPENDING</code>).
                  Multiple instances do <em>not</em> coalesce, are delivered strictly lowest-number-first and FIFO
                  within the same number, and carry a <code>union sigval</code> (integer or pointer) in{' '}
                  <code>siginfo_t</code>.
                </li>
                <li>
                  <strong><code>SA_RESTART</code> vs. <code>EINTR</code> ("Interrupted system call"):</strong> If a
                  signal interrupts a blocking syscall (like <code>read()</code> or <code>waitpid()</code>), Linux
                  either auto-restarts it (backing up <code>RIP</code> by 2 bytes onto <code>syscall</code> when{' '}
                  <code>SA_RESTART</code> is set) or returns <code>-1</code> with <code>errno = EINTR</code>{' '}
                  (note: <code>epoll_wait()</code> and timed waits <em>never</em> auto-restart!).
                </li>
              </ul>
              <Callout kind="pitfall" title="Why SIGSEGV Stack-Overflow Recovery Requires sigaltstack(2)">
                When infinite recursion exhausts a thread’s user stack and hits the unmapped guard page, the CPU
                raises a page fault and Linux queues <code>SIGSEGV</code>. If you installed a <code>SIGSEGV</code>{' '}
                handler <em>without</em> an alternate stack, <code>setup_rt_frame()</code> tries to push{' '}
                <code>struct rt_sigframe</code> (~1–3 KiB with AVX XSTATE) onto that exact overflowed stack —{' '}
                <code>copy_to_user()</code> immediately faults, and the kernel calls <code>force_sigsegv()</code>{' '}
                to kill the process outright! Production runtimes (Go, Rust, JVM, Crashpad) reserve a separate
                signal stack per thread via <code>sigaltstack(2)</code> and pass <code>SA_ONSTACK</code> to{' '}
                <code>sigaction(2)</code> so the kernel safely pivots <code>RSP</code> onto healthy memory.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel: arch/x86/kernel/signal.c (setup_rt_frame & __do_sys_rt_sigreturn)',
              authors: 'Linux Kernel Contributors',
              note: 'Exact x86-64 Red Zone adjustment, sigaltstack selection, and rt_sigframe layout.',
            },
            {
              label: 'Linux Programmer’s Manual: signal(7), sigaltstack(2), rt_sigreturn(2)',
              authors: 'Michael Kerrisk & Linux man-pages Project',
            },
          ],
        },
        {
          id: 'async-signal-safety-and-signalfd',
          title: 'Why malloc()/printf() Deadlock in Signal Handlers — & the signalfd() Fix',
          subtitle:
            'A signal handler executes on the SAME thread it interrupted — re-entering any non-reentrant lock freezes the process forever.',
          tag: 'Async-Signal-Safety & Production Pattern',
          takeaway:
            'Never call malloc(), printf(), or mutexes inside a signal handler; in production Linux event loops, block signals with pthread_sigmask(SIG_BLOCK) and drain them synchronously via signalfd() in epoll.',
          visual: (
            <CodeWalkthrough
              title="Deadlocking Async Handler vs. Production signalfd() + epoll Pattern"
              filename="signal_safety_vs_signalfd.c"
              language="c"
              code={SIGNAL_SAFETY_CODE}
              steps={[
                {
                  title: 'Why printf() / malloc() Self-Deadlocks',
                  lines: [1, 2, 3, 4, 5],
                  tag: 'Self-Deadlock',
                  explanation:
                    'The kernel runs bad_handler() on top of the exact thread it interrupted! If SIGTERM arrives while that thread holds glibc’s non-recursive malloc arena lock (or stdout’s _IO_lock_t), calling printf() tries to acquire the same lock already owned by the paused frame beneath it on the stack — permanently deadlocking at 0% CPU (or corrupting half-updated heap free lists).',
                },
                {
                  title: 'Block Signals Before Spawning Threads',
                  lines: [9, 10, 11, 12, 14, 15],
                  tag: 'Mask First',
                  explanation:
                    'Call pthread_sigmask(SIG_BLOCK, &mask, NULL) on the main thread BEFORE pthread_create()! Child threads inherit the creator’s signal mask. If even ONE worker thread leaves SIGTERM unblocked, the kernel can route a process-directed SIGTERM to that worker and kill the process instead of delivering it to signalfd.',
                },
                {
                  title: 'Create Non-Blocking signalfd()',
                  lines: [17, 18],
                  tag: 'signalfd(2)',
                  explanation:
                    'signalfd(-1, &mask, SFD_NONBLOCK | SFD_CLOEXEC) converts pending blocked signals into an ordinary readable file descriptor. SFD_CLOEXEC avoids leaking the FD across execve() (note: remember to reset blocked masks before execve() if spawning child binaries!).',
                },
                {
                  title: 'Multiplex sfd Inside epoll_wait()',
                  lines: [20, 21, 22, 23],
                  tag: 'Unified Reactor',
                  explanation:
                    'Registering sfd with epoll_ctl() treats OS signals identically to network sockets, timerfd, and eventfd — eliminating asynchronous re-entrancy and EINTR wakeup races in one reactor loop.',
                },
                {
                  title: 'Drain signalfd_siginfo Synchronously',
                  lines: [27, 28, 29, 30, 31, 32, 33, 34, 35],
                  tag: '100% Safe Context',
                  explanation:
                    'When epoll_wait() wakes on sfd, loop read() until EAGAIN to drain every queued struct signalfd_siginfo. Because on_signal_readable() executes on the normal event-loop call stack (never mid-malloc), mutexes, structured logging, heap allocations, and graceful connection draining are completely safe.',
                },
              ]}
            />
          ),
          terms: [
            'async-signal-safe',
            'signal-safety(7)',
            'reentrancy',
            'self-pipe trick',
            'signalfd',
            'signalfd_siginfo',
            'pthread_sigmask',
            'SFD_NONBLOCK',
          ],
          notes: (
            <>
              <p>
                POSIX <code>signal-safety(7)</code> defines the narrow whitelist (~130 functions) guaranteed to be{' '}
                <strong>async-signal-safe</strong> — mostly thin wrappers around kernel syscalls (<code>write()</code>,{' '}
                <code>read()</code>, <code>_exit()</code>, <code>waitpid()</code>, <code>sigaction()</code>) plus
                atomic/<code>volatile sig_atomic_t</code> flag updates. Anything touching user-space locks or
                global buffers (<code>malloc()</code>, <code>free()</code>, <code>printf()</code>,{' '}
                <code>syslog()</code>, <code>pthread_mutex_lock()</code>, C++ <code>std::string</code>) is{' '}
                <strong>strictly forbidden</strong> inside an async signal handler.
              </p>
              <ul>
                <li>
                  <strong>Always preserve <code>errno</code> in raw handlers:</strong> If an async handler invokes{' '}
                  <code>write()</code> or <code>waitpid()</code>, it must save <code>int saved = errno;</code> at
                  entry and restore <code>errno = saved;</code> before returning so it does not clobber the
                  interrupted function’s error code.
                </li>
                <li>
                  <strong>Portable alternative — the Self-Pipe Trick:</strong> On POSIX systems without Linux’s{' '}
                  <code>signalfd(2)</code> (though macOS/BSD offer <code>kqueue</code> <code>EVFILT_SIGNAL</code>),
                  a minimal async handler writes 1 byte to a non-blocking pipe via async-signal-safe{' '}
                  <code>write(pipe_wr, &amp;byte, 1)</code>; the main <code>poll()</code>/<code>epoll()</code>{' '}
                  loop reads the pipe end and handles shutdown synchronously.
                </li>
              </ul>
              <Callout kind="pitfall" title="Two Production signalfd() Edge Cases">
                <ol style={{ marginTop: '0.35rem', marginBottom: 0 }}>
                  <li>
                    <strong>Never route synchronous CPU faults to <code>signalfd()</code>:</strong> Blocking
                    thread-directed hardware fault signals (<code>SIGSEGV</code>, <code>SIGBUS</code>,{' '}
                    <code>SIGFPE</code>, <code>SIGILL</code>) invokes undefined behavior / forced termination when
                    the faulting instruction traps — always handle crash signals with <code>sigaction()</code> +{' '}
                    <code>sigaltstack()</code>.
                  </li>
                  <li>
                    <strong>Dedicated signal thread alternative (<code>sigwait()</code>):</strong> In programs
                    without an <code>epoll</code> loop, block signals globally with{' '}
                    <code>pthread_sigmask(SIG_BLOCK)</code> and dedicate one thread to a synchronous{' '}
                    <code>sigwait(&amp;mask, &amp;sig)</code> loop — same safety guarantees, 100% POSIX-portable.
                  </li>
                </ol>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Programmer’s Manual: signal-safety(7) & signalfd(2)',
              authors: 'Michael Kerrisk & Linux man-pages Project',
              note: 'Authoritative whitelist of POSIX async-signal-safe functions and signalfd semantics.',
            },
            {
              label: 'The Self-Pipe Trick',
              authors: 'Daniel J. Bernstein',
              note: 'Classic race-free pattern for converting asynchronous signals into readable pipe events.',
            },
          ],
        },
        {
          id: 'signals-async-safety-check',
          title: 'Retrieval Check: Async-Signal-Safety Deadlocks & Multi-Threaded signalfd',
          subtitle:
            'Diagnose a frozen graceful-shutdown handler under load and choose the right production Linux architecture.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A high-throughput C++ server registers a SIGTERM handler that logs with fprintf(stderr, ...) and frees a global cache with delete. Under heavy load, sending SIGTERM occasionally hangs the process forever at 0% CPU; gdb shows a single thread blocked in __lll_lock_wait() inside malloc() called from the signal handler."
              prompt="Why did the server deadlock, and what is the cleanest production fix for an epoll-based multi-threaded Linux service?"
              options={[
                {
                  id: 'a',
                  label: 'The kernel masked SIGTERM during delivery; adding SA_NODEFER unblocks malloc() inside handlers',
                  detail: 'Allowing nested signal handlers lets glibc release the arena lock',
                },
                {
                  id: 'b',
                  label: 'SIGTERM re-entered glibc’s held heap lock on the same stack; block it and drain via signalfd()',
                  detail: 'Converts asynchronous signal delivery into synchronous event-loop I/O where locks and allocation are safe',
                },
                {
                  id: 'c',
                  label: 'fprintf() and delete are async-signal-safe, so switching from SIGTERM to SIGRTMIN prevents hangs',
                  detail: 'Switching shutdown from SIGTERM to queued SIGRTMIN guarantees safe heap allocation',
                },
                {
                  id: 'd',
                  label: 'Calling signalfd() on the epoll thread alone intercepts SIGTERM before any worker sees it',
                  detail: 'signalfd() automatically intercepts process-wide signals before any worker thread can receive them',
                },
              ]}
              correctId="b"
              explanation="Linux delivers a signal by pushing struct rt_sigframe onto the interrupted thread’s own stack. If SIGTERM arrives while that thread holds glibc’s non-recursive arena mutex (inside malloc/free) or stdio’s stream lock, calling fprintf()/delete inside the handler re-enters the exact same lock held by the paused frame directly beneath it — deadlocking forever. Neither SA_NODEFER nor SIGRTMIN makes non-reentrant libraries safe. Blocking SIGTERM via pthread_sigmask(SIG_BLOCK) BEFORE creating worker threads ensures every thread inherits the mask so the kernel never delivers SIGTERM asynchronously; epoll_wait() then drains struct signalfd_siginfo synchronously in normal context where locks, logging, and heap operations are 100% safe. (Option D fails because any thread with SIGTERM unblocked can still receive it and terminate via default disposition.)"
            />
          ),
          terms: ['async-signal-safe', 'self-deadlock', 'glibc arena lock', 'pthread_sigmask', 'signalfd', 'epoll'],
          notes: (
            <p>
              This is one of the highest-signal Staff systems debugging questions: whenever you see a process frozen
              at 0% CPU with a signal trampoline (<code>__restore_rt</code> / <code>&lt;signal handler called&gt;</code>)
              sitting in the middle of a thread’s backtrace below <code>__lll_lock_wait()</code>, you have caught a
              non-async-signal-safe call re-entering a user-space lock! Eliminating async handlers via{' '}
              <code>pthread_sigmask(SIG_BLOCK)</code> + <code>signalfd()</code> (or <code>sigwait()</code> / self-pipe)
              removes an entire class of Heisenbugs from production servers.
            </p>
          ),
        },
      ],
    },
  ],
};
