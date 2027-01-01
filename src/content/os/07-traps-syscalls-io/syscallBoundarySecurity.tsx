import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, SequenceDiagram } from '@/primitives';

function PrivilegeRingsDiagram() {
  const archs = [
    {
      isa: 'x86-64',
      levels: [
        { name: 'Ring 3', role: 'Unprivileged User Processes', tone: 'var(--ok)' },
        { name: 'Ring 1 / 2', role: 'Unused by modern OSes', tone: 'var(--text-faint)' },
        { name: 'Ring 0', role: 'OS Kernel (Full ISA + MMU control)', tone: 'var(--accent)' },
        { name: 'VMX Root / SMM', role: 'VT-x Hypervisor Root & Board Firmware', tone: 'var(--purple)' },
      ],
      trapInsn: 'syscall / sysret',
    },
    {
      isa: 'ARM64 (AArch64)',
      levels: [
        { name: 'EL0', role: 'Unprivileged User Applications', tone: 'var(--ok)' },
        { name: 'EL1', role: 'OS Kernel (TTBR page roots, VBAR traps)', tone: 'var(--accent)' },
        { name: 'EL2', role: 'Hypervisor (Guest→Host Stage-2 MMU)', tone: 'var(--purple)' },
        { name: 'EL3', role: 'Secure Monitor (TrustZone firmware)', tone: 'var(--warn)' },
      ],
      trapInsn: 'svc #0 / eret',
    },
    {
      isa: 'RISC-V (RV64)',
      levels: [
        { name: 'U-mode', role: 'Unprivileged User Applications', tone: 'var(--ok)' },
        { name: 'S-mode', role: 'OS Kernel (satp PT root, stvec traps)', tone: 'var(--accent)' },
        { name: 'HS / VS', role: 'Hypervisor Extension (Host/Guest S)', tone: 'var(--purple)' },
        { name: 'M-mode', role: 'Machine Firmware (OpenSBI / Boot)', tone: 'var(--warn)' },
      ],
      trapInsn: 'ecall / sret',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      {/* Concrete Motivating Failure / Worked Example */}
      <div className="panel-box" style={{ borderLeft: '3.5px solid var(--danger)', padding: '0.52rem 0.72rem' }}>
        <div className="panel-box-title" style={{ marginBottom: '0.32rem' }}>
          Motivating Worked Example: What Happens When Unprivileged User Code Violates the Boundary?
        </div>
        <div className="lab-grid-2" style={{ fontSize: '0.76rem' }}>
          <div
            style={{
              padding: '0.4rem 0.55rem',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
            }}
          >
            <strong style={{ color: 'var(--danger)' }}>1. User executes privileged instruction (e.g., <code>hlt</code>):</strong>{' '}
            CPU checks current privilege bit (<code className="mono">CPL = 3 != 0</code>), refuses to halt the machine,
            and raises a synchronous <strong>General Protection Fault (<code>#GP</code>)</strong> into Ring 0. The kernel
            delivers <code>SIGSEGV</code> and kills only that process.
          </div>
          <div
            style={{
              padding: '0.4rem 0.55rem',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
            }}
          >
            <strong style={{ color: 'var(--warn)' }}>2. User writes kernel address (<code>0xffffffff81000000</code>):</strong>{' '}
            The <strong>MMU</strong> (Memory Management Unit) sees supervisor-only page permission (<code>PTE.U/S = 0</code>)
            while in Ring 3, blocks the write, and raises a <strong>Page Fault (<code>#PF</code>)</strong>. Kernel kills
            the process with <code>SIGSEGV</code> — system RAM stays intact.
          </div>
        </div>
      </div>

      {/* 3-ISA Privilege Rings */}
      <div className="lab-grid-3">
        {archs.map((a) => (
          <div key={a.isa} className="panel-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <strong style={{ fontSize: '0.94rem' }}>{a.isa}</strong>
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--accent)' }}>
                {a.trapInsn}
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {a.levels.map((lvl) => (
                <div
                  key={lvl.name}
                  style={{
                    padding: '0.42rem 0.6rem',
                    borderRadius: 'var(--radius-xs)',
                    border: '1px solid var(--border)',
                    borderLeft: `3px solid ${lvl.tone}`,
                    background: 'var(--bg-subtle)',
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text)' }}>
                    {lvl.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{lvl.role}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Plain-English Hardware Control Term Key */}
      <div
        className="panel-box"
        style={{
          padding: '0.42rem 0.68rem',
          background: 'var(--bg-subtle)',
          fontSize: '0.73rem',
          color: 'var(--text-secondary)',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: '0.25rem 0.9rem',
        }}
      >
        <div>
          <strong>MMU:</strong> Hardware unit translating virtual addresses &amp; enforcing per-page permissions.
        </div>
        <div>
          <strong>VMX Root / SMM:</strong> Intel <strong>VT-x</strong> hypervisor root mode &amp; hidden System Management Mode board firmware.
        </div>
        <div>
          <strong>TTBR &amp; VBAR (ARM64):</strong> <code>TTBR</code> = Translation Table Base Register (page-table root); <code>VBAR</code> = Vector Base Address Register (trap table).
        </div>
        <div>
          <strong>satp, stvec &amp; OpenSBI (RISC-V):</strong> <code>satp</code> = page-table root CSR; <code>stvec</code> = trap vector CSR; <code>OpenSBI</code> = standard M-mode boot/platform firmware.
        </div>
      </div>
    </div>
  );
}

function KernelEntryTaxonomy() {
  const rows = [
    {
      kind: 'System Call (Trap)',
      sync: 'Synchronous · Intentional',
      context: 'Process Context (May sleep)',
      cause: 'User program explicitly invokes syscall / svc / ecall',
      returnPc: 'Next instruction (PC + len)',
      examples: 'read(), mmap(), futex(), epoll_wait()',
      tone: 'var(--accent)',
    },
    {
      kind: 'Exception / Fault',
      sync: 'Synchronous · Unintentional',
      context: 'Process (may sleep) or IRQ (Panic!)',
      cause: 'Instruction violates MMU permission, divides by 0, or hits unmapped page',
      returnPc: 'Faulting instruction (retried if resolved) or signal',
      examples: '#PF (Page Fault), #GP (General Protection), #UD (Undefined Opcode)',
      tone: 'var(--warn)',
    },
    {
      kind: 'Hardware Interrupt (IRQ)',
      sync: 'Asynchronous · External',
      context: 'Interrupt Context (CANNOT sleep)',
      cause: 'MSI-X (PCIe message-write IRQ) from device or cross-core IPI (Inter-Processor Interrupt)',
      returnPc: 'Interrupted instruction (transparent to user thread)',
      examples: 'LAPIC (Local APIC) timer tick, NVMe completion, TLB shootdown IPI',
      tone: 'var(--purple)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <table className="state-trace-table">
        <thead>
          <tr>
            <th>Entry Class</th>
            <th>Timing</th>
            <th>Context &amp; Sleep Rule</th>
            <th>Trigger</th>
            <th>Resume PC</th>
            <th>Examples</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.kind}>
              <td>
                <strong style={{ color: r.tone }}>{r.kind}</strong>
              </td>
              <td style={{ fontSize: '0.78rem' }}>{r.sync}</td>
              <td style={{ fontSize: '0.78rem', fontWeight: 650, color: r.tone }}>{r.context}</td>
              <td style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{r.cause}</td>
              <td className="mono" style={{ fontSize: '0.74rem' }}>
                {r.returnPc}
              </td>
              <td className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                {r.examples}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="lab-grid-2" style={{ fontSize: '0.78rem' }}>
        <Fragment index={1} focusMode="highlight">
          <div className="panel-box" style={{ padding: '0.45rem 0.68rem', borderLeft: '3px solid var(--accent)' }}>
            <strong>Process Context (Syscalls &amp; User Faults):</strong> Executes on behalf of a real{' '}
            <code>task_struct</code> (Linux per-thread kernel descriptor, <code>current</code>). Handler{' '}
            <strong>may sleep</strong> (block on mutexes, page I/O, or <code>schedule()</code>) and resume later.
          </div>
        </Fragment>
        <Fragment index={1} focusMode="highlight">
          <div className="panel-box" style={{ padding: '0.45rem 0.68rem', borderLeft: '3px solid var(--purple)' }}>
            <strong>Interrupt Context (Hard IRQs &amp; Softirqs — deferred kernel bottom-halves):</strong> Borrows an
            arbitrary core with <em>no owning thread</em> to wake up. <strong>MUST NEVER sleep</strong> — sleeping in IRQ
            context triggers an immediate kernel <code>BUG: scheduling while atomic</code> panic!
          </div>
        </Fragment>
      </div>
    </div>
  );
}

function SyscallInterpositionVisual() {
  const rows = [
    {
      mechanism: 'seccomp-bpf',
      where: 'Inline inside do_syscall_64()',
      cost: '~15–40 ns / syscall (JIT eBPF / cBPF — classic BPF)',
      capability: 'Allow / EPERM (permission denied) / SIGSYS (bad-syscall kill signal) on syscall nr & scalar args (no pointer deref)',
      prodUse: 'Docker, Kubernetes, systemd, Chrome sandbox (production default)',
      tone: 'var(--ok)',
    },
    {
      mechanism: 'ptrace (strace)',
      where: '2 stops per syscall (enter + exit) → tracer process',
      cost: '~10–50 µs / syscall (20×–100× slowdown!)',
      capability: 'Full register/memory read-write & argument rewriting via external debugger',
      prodUse: 'Dev debugging only — NEVER attach strace to high-QPS (Queries Per Second) prod services!',
      tone: 'var(--danger)',
    },
    {
      mechanism: 'eBPF Tracepoints / LSM',
      where: 'raw_syscalls:sys_enter + LSM (Linux Security Module) hooks',
      cost: '~20–80 ns (zero context switch)',
      capability: 'Fleet-wide observability & policy enforcement on already-copied kernel objects',
      prodUse: 'Falco, Tetragon, bpftrace, Datadog/Cloudflare prod tracing',
      tone: 'var(--accent)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      <table className="state-trace-table">
        <thead>
          <tr>
            <th>Mechanism</th>
            <th>Execution Point</th>
            <th>Per-Syscall Overhead</th>
            <th>Enforcement / Inspection Scope</th>
            <th>Production Verdict</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.mechanism}>
              <td>
                <strong style={{ color: r.tone }}>{r.mechanism}</strong>
              </td>
              <td className="mono" style={{ fontSize: '0.73rem' }}>
                {r.where}
              </td>
              <td className="mono" style={{ fontSize: '0.73rem', color: r.tone }}>
                {r.cost}
              </td>
              <td style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>{r.capability}</td>
              <td style={{ fontSize: '0.77rem' }}>{r.prodUse}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="lab-grid-2">
        <Fragment index={1} focusMode="highlight">
          <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
            <div className="panel-box-title">Why Container Runtimes Enforce seccomp-bpf</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Linux exposes ~450 syscalls, many rarely needed by web services (<code>kexec_load</code>,{' '}
              <code>perf_event_open</code>, <code>userfaultfd</code>, <code>io_uring_setup</code>). Docker/containerd
              attach an immutable <strong>seccomp-bpf</strong> filter before <code>execve()</code> to shrink the kernel
              exploit surface by blocking ~45–60 high-risk syscalls with negligible JIT overhead.
            </div>
          </div>
        </Fragment>
        <Fragment index={2} focusMode="highlight">
          <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
            <div className="panel-box-title">The Production strace (ptrace) Latency Cliff</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Running <code>strace -p &lt;pid&gt;</code> stops the tracee <strong>twice per syscall</strong> (entry +
              exit), context-switching to the <code>strace</code> process and back each time. On a 100k QPS (Queries Per
              Second) proxy or database, attaching <code>strace</code> can spike tail latency 50× and trigger cascading
              health-check outages — always prefer <strong>eBPF tracepoints</strong> (<code>bpftrace</code> /{' '}
              <code>perf trace</code>) in production!
            </div>
          </div>
        </Fragment>
      </div>
    </div>
  );
}

const TOCTOU_CODE = `/* VULNERABLE: Double-fetch TOCTOU across user/kernel boundary */
long bad_sys_submit(struct user_req __user *u_req) {
    /* Fetch #1: read len directly from user memory */
    if (u_req->len > MAX_BUF_SIZE)
        return -EINVAL;

    /* <-- Concurrent user thread mutates u_req->len here! --> */

    /* Fetch #2: re-read len from user memory after check */
    return copy_payload(u_req->data, u_req->len); /* Buffer overflow! */
}

/* SAFE: Single-fetch into private kernel memory, then validate */
long safe_sys_submit(struct user_req __user *u_req) {
    struct user_req k_req; /* Private kernel stack copy */

    if (copy_from_user(&k_req, u_req, sizeof(k_req)))
        return -EFAULT;

    /* Validate the immutable kernel-private copy */
    if (k_req.len > MAX_BUF_SIZE)
        return -EINVAL;

    /* User threads can mutate *u_req freely — k_req cannot change */
    return copy_payload(k_req.data, k_req.len);
}`;

export const syscallBoundarySecurityTopic: Topic = {
  id: 'syscall-boundary-security',
  number: '7.1',
  title: 'Syscall ABI & Crossing a Hostile Trust Boundary',
  summary:
    'Hardware privilege rings, the three mechanisms that enter the kernel, API vs. ABI stability, and how a kernel safely accepts arguments across a hostile trust boundary.',
  status: 'ready',
  sections: [
    {
      id: 'dual-mode-and-abi',
      number: '7.1.1',
      title: 'Hardware Privilege Rings Across ISAs & API vs. ABI',
      depth: 'mechanism',
      summary:
        'Comparing x86-64, ARM64, and RISC-V privilege rings, kernel entry classes, and why stable OS ABIs differ from C library APIs.',
      prerequisites: ['Chapters 2–6 (Processes, Virtual Memory, Concurrency, and File Systems)'],
      terms: ['Ring 0', 'Ring 3', 'EL0', 'EL1', 'system call', 'fault', 'interrupt', 'API', 'ABI'],
      slides: [
        {
          id: 'privilege-rings',
          title: 'Hardware Privilege Levels Across Modern ISAs',
          subtitle: 'Every general-purpose CPU encodes the current privilege mode in hardware status registers checked on every instruction and memory access.',
          tag: 'Hardware Architecture',
          visual: <PrivilegeRingsDiagram />,
          terms: ['Ring 0', 'Ring 3', 'EL0', 'EL1', 'U-mode', 'S-mode'],
          notes: (
            <>
              <p>
                Despite architectural differences across x86-64, ARM64, and RISC-V, every modern general-purpose
                OS uses the same <strong>two-level software split</strong>: unprivileged user mode (Ring 3 / EL0 /
                U-mode) and privileged kernel mode (Ring 0 / EL1 / S-mode). Below the OS sit hardware virtualization
                and firmware layers: x86 <strong>VMX Root</strong> (Intel VT-x hypervisor mode) and <strong>SMM</strong>{' '}
                (System Management Mode board firmware), ARM64 <strong>EL2</strong> (hypervisor controlling{' '}
                <strong>Stage-2</strong> guest-physical-to-host-physical translation) and <strong>EL3</strong>{' '}
                (<strong>TrustZone</strong> secure monitor), and RISC-V <strong>M-mode</strong> (running{' '}
                <strong>OpenSBI</strong> boot/platform firmware). Kernel control registers hold page-table roots
                (x86 <code>CR3</code>, ARM64 split user/kernel <code>TTBR0</code>/<code>TTBR1</code>, RISC-V{' '}
                <code>satp</code>) and trap vector tables (<code>VBAR_EL1</code>, <code>stvec</code>) — all unpacked
                in Section 7.2.
              </p>
              <p>
                A bitfield in a hardware status register (<code>CPL</code> in x86-64 <code>CS</code>,{' '}
                <code>CurrentEL</code> in ARM64) gates two classes of operations:
              </p>
              <ul>
                <li>
                  <strong>Privileged instructions:</strong> Loading page-table roots (<code>mov cr3</code> /{' '}
                  <code>msr ttbr0_el1</code>), modifying interrupt vectors, disabling interrupts, or accessing
                  privileged control registers/I/O ports trigger a hardware fault if attempted in user mode.
                </li>
                <li>
                  <strong>Memory permissions:</strong> Every page-table entry marks whether user mode is allowed
                  to access it (e.g., the <code>U/S</code> bit on x86-64). User code cannot read or jump to
                  kernel pages even though both share the 64-bit virtual address space.
                </li>
              </ul>
              <Callout kind="invariant" title="No Backdoors Into Privilege">
                User code can never directly write the CPU privilege bit. The <em>only</em> legal transition from
                User mode to Kernel mode is through a hardware-controlled trap, fault, or interrupt whose target
                PC is fixed in kernel-only control registers.
              </Callout>
            </>
          ),
        },
        {
          id: 'three-kernel-entries',
          title: 'The Three Ways Control Enters the Kernel',
          subtitle: 'Every transition into Ring 0 / EL1 falls into exactly one of three hardware classes.',
          tag: 'Taxonomy',
          fragments: 1,
          visual: <KernelEntryTaxonomy />,
          terms: ['system call', 'exception', 'page fault', 'hardware interrupt', 'IRQ'],
          notes: (
            <>
              <p>
                Engineers frequently conflate traps, faults, and interrupts because all three switch the CPU to
                Kernel mode and save user registers. Distinguishing them is essential when reasoning about
                re-entrancy, scheduling, and kernel locking:
              </p>
              <ul>
                <li>
                  <strong>System calls</strong> execute in <em>process context</em> on behalf of the calling
                  thread. Because they are synchronous and predictable, the syscall handler is allowed to sleep
                  (block on locks or disk I/O) and reschedule another thread.
                </li>
                <li>
                  <strong>Faults</strong> also arise synchronously from a specific instruction, but they can
                  occur inside user code (e.g., demand paging a heap page) or even inside the kernel (e.g.,
                  copying from a bad user pointer). If the OS repairs the cause (allocates the page), execution
                  resumes by <em>re-executing</em> the exact faulting instruction.
                </li>
                <li>
                  <strong>Hardware interrupts</strong> arrive asynchronously at any arbitrary instruction
                  boundary, unrelated to whichever thread happens to be running on that core (delivered by PCIe{' '}
                  <strong>MSI-X</strong> message writes to the core’s <strong>LAPIC</strong> local interrupt
                  controller — see Section 7.3). Consequently, an interrupt handler runs in <em>interrupt context</em>{' '}
                  and <strong>must never sleep</strong> — there is no owning thread to wake back up.
                </li>
              </ul>
              <Callout kind="production" title="Where Low-Level Hardware Internals Live">
                This section establishes the conceptual contract. Immediately next, <strong>Section 7.2</strong> dives
                into exact x86-64/ARM64 entry assembly: IDT/TSS hardware gates, <code>swapgs</code> per-CPU scratch,
                KPTI (Kernel Page-Table Isolation) trampolines, <code>syscall</code>/<code>sysret</code> MSRs, and{' '}
                <code>.ex_table</code> fault-recovery tables.
              </Callout>
            </>
          ),
        },
        {
          id: 'api-vs-abi',
          title: 'API vs. ABI: Why C Wrappers Are Not System Calls',
          subtitle: 'Source-level POSIX portability sits above a strict binary contract enforced at the kernel edge.',
          tag: 'Systems Contract',
          fragments: 1,
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title">API — Application Programming Interface (Source Level)</div>
                  <div className="kv-list">
                    <div>
                      <strong>Example:</strong> <code>ssize_t read(int fd, void *buf, size_t n);</code>
                    </div>
                    <div>
                      <strong>Provided by:</strong> C library (<code>glibc</code>, <code>musl</code>), Rust{' '}
                      <code>std</code>, Go <code>syscall</code>
                    </div>
                    <div>
                      <strong>Details:</strong> Sets thread-local <code>errno</code>, implements userspace
                      buffering (<code>stdio</code>), abstracts OS differences (e.g., <code>fork()</code> calls
                      Linux <code>clone()</code> under the hood).
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title">ABI — Application Binary Interface (Machine Level)</div>
                  <div className="kv-list">
                    <div>
                      <strong>Example (Linux x86-64):</strong> <code>rax=0</code> (<code>__NR_read</code>),{' '}
                      <code>rdi=fd</code>, <code>rsi=buf</code>, <code>rdx=n</code>, execute <code>syscall</code>
                    </div>
                    <div>
                      <strong>Provided by:</strong> Kernel binary interface (Linus’s strict “never break userspace”
                      rule)
                    </div>
                    <div>
                      <strong>Details:</strong> Returns negative error codes in <code>rax</code> (
                      <code>-4095 .. -1</code>), fixed struct layouts/alignments, exact register clobber rules.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['API', 'ABI', 'POSIX', 'errno', 'glibc', 'syscall number'],
          notes: (
            <>
              <p>
                Calling <code>open()</code> or <code>fork()</code> in C does <em>not</em> execute a raw trap
                directly from your application code — it calls a wrapper function in <code>libc</code>. That
                wrapper translates C calling-convention arguments into the kernel’s syscall ABI registers,
                executes the trap instruction, checks if the kernel returned a value in{' '}
                <code>[-4095, -1]</code>, negates it into thread-local <code>errno</code>, and returns{' '}
                <code>-1</code> to the C caller.
              </p>
              <p>
                Notably, Linux and macOS/Windows choose opposite stability boundaries:
              </p>
              <ul>
                <li>
                  <strong>Linux</strong> guarantees long-term stability at the <strong>kernel syscall ABI</strong>{' '}
                  level, which is why static Go and Rust binaries invoke raw syscalls directly without linking{' '}
                  <code>libc</code>.
                </li>
                <li>
                  <strong>macOS / Windows / OpenBSD</strong> treat the raw syscall table as private and
                  guarantee stability only through system libraries (<code>libSystem.dylib</code>,{' '}
                  <code>ntdll.dll</code>, <code>libc.so</code>).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'trust-boundary-validation',
      number: '7.1.2',
      title: 'Crossing a Hostile Trust Boundary Safely (TOCTOU, Stacks & Batching)',
      depth: 'internals',
      summary:
        'Why the kernel switches stacks on entry, how double-fetch TOCTOU bugs break syscall validation, partial I/O / EINTR contracts, syscall batching, and production sandboxing (seccomp-bpf vs. ptrace vs. eBPF).',
      prerequisites: ['Section 7.1.1 (Hardware Rings & ABI)', 'Chapter 5 (Threads & Concurrency)'],
      terms: ['trust boundary', 'kernel stack', 'TOCTOU', 'double-fetch', 'copy_from_user', 'EINTR', 'EAGAIN', 'batching', 'seccomp-bpf', 'ptrace'],
      slides: [
        {
          id: 'syscall-boundary-sequence',
          title: 'End-to-End Safe Syscall Boundary Crossing',
          subtitle: 'Step through how the kernel isolates execution from an untrusted user stack and untrusted user pointers.',
          tag: 'Protocol Trace',
          visual: (
            <SequenceDiagram
              title="Safe System Call Boundary Sequence (Conceptual Mechanism)"
              actors={[
                { id: 'user', label: 'User Thread', sublabel: 'Untrusted Ring 3' },
                { id: 'cpu', label: 'CPU Hardware', sublabel: 'Privilege Gate' },
                { id: 'kernel', label: 'Kernel Handler', sublabel: 'Trusted Ring 0' },
              ]}
              steps={[
                {
                  from: 'user',
                  to: 'cpu',
                  label: 'Trap instruction (syscall / svc)',
                  detail:
                    'User places syscall number and arguments in ABI registers and invokes the trap instruction. The user stack pointer (RSP) may be bogus, unmapped, or shared with hostile sibling threads.',
                  cost: '~2 ns',
                },
                {
                  from: 'cpu',
                  to: 'kernel',
                  label: 'Elevate privilege + jump to fixed vector',
                  detail:
                    'Hardware saves user PC and flags, sets privilege to Kernel mode, and transfers execution to the kernel’s single registered syscall entry address.',
                  cost: '~40–100 ns',
                },
                {
                  from: 'kernel',
                  to: 'kernel',
                  label: 'Pivot to per-thread Kernel Stack',
                  detail:
                    'Before pushing local variables or calling C functions, the kernel switches SP to a private, mapped kernel stack that user threads cannot read, unmap, or corrupt concurrently.',
                  cost: 'Mandatory safety invariant',
                },
                {
                  from: 'kernel',
                  to: 'kernel',
                  label: 'Single-fetch copy & validate arguments',
                  detail:
                    'Kernel validates opaque handles (fd), checks pointer range lies strictly in user address space, and copies user structs once into kernel memory via fault-tolerant helpers.',
                  cost: 'Defeats pointer forgery & TOCTOU',
                },
                {
                  from: 'kernel',
                  to: 'user',
                  label: 'Write result & drop privilege',
                  detail:
                    'Kernel copies output bytes back to user memory, sanitizes/restores user registers so no kernel pointers leak, and executes the privilege-lowering return.',
                  kind: 'return',
                  cost: 'Total ~100–350 ns',
                },
              ]}
            />
          ),
          terms: ['kernel stack', 'stack switching', 'pointer validation'],
          notes: (
            <>
              <p>
                A kernel must treat <strong>every register, pointer, integer, and memory buffer</strong> passed
                from userspace as potentially crafted by an active adversary. Four structural defenses uphold the
                trust boundary:
              </p>
              <ol>
                <li>
                  <strong>Dedicated kernel stack:</strong> If the kernel ran on the user’s stack, a second
                  thread in the same process could overwrite the kernel’s saved return address mid-syscall and
                  hijack Ring 0 execution — or simply point <code>RSP</code> at unmapped memory to crash the
                  kernel.
                </li>
                <li>
                  <strong>User-range pointer checks:</strong> Without verifying that a user-supplied pointer
                  falls inside the user virtual address range, a malicious process could pass a kernel address
                  to <code>write(fd, kernel_secret_ptr, 4096)</code> and exfiltrate kernel memory.
                </li>
                <li>
                  <strong>Fault-tolerant user-memory access:</strong> Even a valid-looking user pointer can
                  point to an unmapped page or be unmapped concurrently by another thread’s{' '}
                  <code>munmap()</code>. The kernel therefore accesses user memory only through special
                  copy routines (<code>copy_from_user</code> / <code>copy_to_user</code>) that turn page faults
                  into clean <code>-EFAULT</code> returns instead of kernel panics.
                </li>
                <li>
                  <strong>Single-fetch validation:</strong> Validate only private kernel copies, never live
                  user memory.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'toctou-double-fetch',
          title: 'Defeating Double-Fetch TOCTOU Races at the Boundary',
          subtitle: 'Because sibling user threads run simultaneously on other CPU cores, user memory can change between two reads inside a single syscall.',
          tag: 'Security Mechanism',
          visual: (
            <CodeWalkthrough
              title="Double-Fetch TOCTOU vs. Single-Fetch Validation"
              filename="syscall_validate.c"
              language="c"
              code={TOCTOU_CODE}
              steps={[
                {
                  title: 'First read from user memory (Check)',
                  lines: [3, 4, 5],
                  tag: 'Vulnerable',
                  explanation:
                    'The buggy handler reads u_req->len directly from user memory and sees a benign value (e.g., 64 bytes <= MAX_BUF_SIZE). The check passes.',
                },
                {
                  title: 'Concurrent racing thread mutates memory',
                  lines: [7],
                  tag: 'Race Window',
                  explanation:
                    'On another CPU core, a sibling thread in the same address space overwrites u_req->len with 0x10000000 in a tight loop.',
                },
                {
                  title: 'Second read from user memory (Use)',
                  lines: [9, 10],
                  tag: 'Exploit',
                  explanation:
                    'The kernel re-reads u_req->len to pass to copy_payload(). It now uses the attacker’s unchecked length — classic Time-of-Check to Time-of-Use (TOCTOU) kernel overflow.',
                },
                {
                  title: 'Single-fetch into private kernel struct',
                  lines: [14, 15, 17, 18],
                  tag: 'Fix',
                  explanation:
                    'copy_from_user() copies the entire struct once into k_req on the private kernel stack (and safely returns -EFAULT if the user page is unmapped).',
                },
                {
                  title: 'Validate and use only the private copy',
                  lines: [20, 21, 22, 24, 25],
                  tag: 'Invariant',
                  explanation:
                    'Because user threads cannot access kernel stack memory, k_req.len is immutable after the single copy. The validated value is guaranteed to equal the used value.',
                },
              ]}
            />
          ),
          terms: ['TOCTOU', 'double-fetch', 'copy_from_user', 'EFAULT'],
          notes: (
            <>
              <p>
                <strong>Double-fetch vulnerabilities</strong> are one of the most common classes of real-world
                kernel privilege-escalation bugs across Linux, Windows, and hypervisors (e.g., Xen/KVM
                paravirtualized ring buffers). Because user threads share memory across cores, any value read
                twice from userspace without snapping a private kernel copy can differ between the two loads.
              </p>
              <Callout kind="pitfall" title="Watch Out for Compiler Re-Loads">
                Even if C code looks like it reads a shared buffer once, without <code>copy_from_user()</code>{' '}
                or <code>READ_ONCE()</code>, an optimizing compiler is legally permitted to discard a register
                value under register pressure and reload the field from memory later — silently reintroducing a
                double-fetch!
              </Callout>
              <p>
                A related class of TOCTOU happens on <strong>filesystem paths</strong>: checking{' '}
                <code>access("/tmp/foo", W_OK)</code> followed by <code>open("/tmp/foo", O_WRONLY)</code> lets
                an attacker swap <code>/tmp/foo</code> for a symlink to <code>/etc/shadow</code> between the
                two syscalls. The OS defense is handle-based operations (<code>openat()</code>,{' '}
                <code>fstat()</code>, <code>openat2()</code> with <code>RESOLVE_NO_SYMLINKS</code>) that bind
                security checks directly to an opened kernel object.
              </p>
            </>
          ),
          references: [
            {
              label: 'A Systematic Study of Double-Fetch Bugs in the Linux Kernel',
              authors: 'Pengfei Wang, Jens Krinke, Kai Lu, Gen Li, Steve Dodier-Lazaro',
              venue: 'USENIX Security',
              year: 2017,
            },
          ],
        },
        {
          id: 'toctou-check',
          title: 'Prediction Check: Why User Memory Can Mutate Mid-Syscall',
          subtitle: 'Verify the exact concurrency invariant behind single-fetch argument validation.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A syscall handler validates (u_req->len <= 4096) directly via the user pointer, then 10 instructions later copies u_req->len bytes from u_req->data into a 4096-byte kernel buffer."
              prompt="Why is this exploitable even if the calling thread is blocked inside Ring 0?"
              options={[
                {
                  id: 'a',
                  label: 'Another thread in the same process runs on a second CPU core and mutates u_req->len between the two reads',
                  detail: 'All threads in a process share the same writable user address space concurrently',
                },
                {
                  id: 'b',
                  label: 'The CPU MMU automatically zeroes u_req->len during privilege transitions',
                  detail: 'Hardware ring crossing corrupts user pages',
                },
                {
                  id: 'c',
                  label: 'Kernel code cannot read user virtual addresses under any circumstance',
                  detail: 'Ring 0 has no access to Ring 3 mappings',
                },
                {
                  id: 'd',
                  label: 'Only exploitable if the kernel is preempted by a disk interrupt',
                  detail: 'Single-core race only',
                },
              ]}
              correctId="a"
              explanation="On an SMP machine, sibling threads in the same process execute simultaneously on other cores and share the exact same user pages. An attacker spins a second thread toggling u_req->len between 64 and 0x10000000 until the check reads 64 and the copy reads 0x10000000. Copying the struct once via copy_from_user() into private kernel stack memory eliminates the race completely."
            />
          ),
          terms: ['TOCTOU', 'double-fetch', 'SMP', 'copy_from_user'],
          notes: (
            <>
              <p>
                <strong>Single-fetch fix vs. double-fetch race:</strong> Because all threads in a process share the same
                writable user address space simultaneously across CPU cores, reading <code>u_req-&gt;len</code> directly
                during validation and reading it a second time during copy creates a race window where a sibling thread
                can swap <code>64</code> for <code>0x10000000</code>. Calling{' '}
                <code>copy_from_user(&amp;k_req, u_req, sizeof(k_req))</code> once snaps the entire struct onto the
                private kernel stack (which Ring 3 threads can never access or mutate), guaranteeing that the validated
                field equals the used field.
              </p>
              <p>
                <strong>Compiler reload pitfall:</strong> Never assume storing <code>u_req-&gt;len</code> in a plain C
                local variable without <code>copy_from_user()</code> or <code>READ_ONCE()</code> prevents a double-fetch
                — under register pressure, an optimizing compiler is permitted to drop the register copy and reload{' '}
                <code>u_req-&gt;len</code> from user memory after the check! This exact bug class recurs across OS
                syscalls, hypervisor virtio rings, and TEE/enclave (SGX/TDX) host-to-enclave boundaries.
              </p>
            </>
          ),
        },
        {
          id: 'partial-progress-and-batching',
          title: 'Partial Progress (EINTR / EAGAIN) and Amortizing Boundary Overhead',
          subtitle: 'Why POSIX I/O syscalls can legally complete partially — and how modern systems amortize the cost of crossing Ring 3 → Ring 0.',
          tag: 'Systems Design',
          fragments: 1,
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%' }}>
                  <div className="panel-box-title">Boundary Return Semantics</div>
                  <div className="kv-list">
                    <div>
                      <code>0 &lt; ret &lt; count</code> — <strong>Short read/write:</strong> Legal on pipes,
                      sockets, and signals. Callers must loop until all bytes transfer or EOF (<code>0</code>).
                    </div>
                    <div>
                      <code>-EINTR</code> — <strong>Interrupted before progress:</strong> A signal arrived while
                      blocked. Retry (or enable <code>SA_RESTART</code> where appropriate).
                    </div>
                    <div>
                      <code>-EAGAIN</code> / <code>-EWOULDBLOCK</code> — <strong>Non-blocking socket empty/full:</strong>{' '}
                      Wait for readiness via <code>epoll</code>/<code>kqueue</code> rather than spinning.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ height: '100%' }}>
                  <div className="panel-box-title">Four Ways Systems Amortize Syscall Cost</div>
                  <div className="kv-list">
                    <div>
                      <strong>1. Userspace buffering:</strong> <code>stdio</code> / Go <code>bufio</code> coalesce
                      thousands of small writes into one 4–64 KiB syscall.
                    </div>
                    <div>
                      <strong>2. Vectored / batched syscalls:</strong> <code>readv</code>/<code>writev</code>,{' '}
                      <code>sendmmsg</code>, <code>recvmmsg</code> amortize one trap across many buffers.
                    </div>
                    <div>
                      <strong>3. vDSO (Virtual Dynamic Shared Object — zero-trap read-only page):</strong> Kernel maps
                      a read-only page for <code>clock_gettime()</code> and <code>getcpu()</code> (~15–25 ns, zero Ring 0
                      transition).
                    </div>
                    <div>
                      <strong>4. Shared memory rings:</strong> <code>io_uring</code> submits and reaps hundreds of
                      I/O ops through lock-free <strong>SQ/CQ</strong> (Submission Queue / Completion Queue) rings with
                      0–1 syscalls per batch.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['EINTR', 'EAGAIN', 'short read', 'vDSO', 'io_uring', 'batching', 'readv'],
          notes: (
            <>
              <p>
                Crossing the privilege boundary costs ~100–350 ns even for a trivial no-op syscall — and even
                more when Spectre/Meltdown mitigations (<strong>KPTI</strong> kernel page-table switching,{' '}
                <strong>IBPB</strong> indirect-branch predictor barrier, and <strong>RSB</strong> return-stack-buffer
                flushing — covered in Section 7.2) are active. At 10 million packets or IOPS per second (100 ns budget
                per operation), executing one syscall per operation burns{' '}
                <strong>100% of CPU time on boundary transitions alone</strong>.
              </p>
              <p>
                Consequently, high-performance systems evolve along a clear progression:
              </p>
              <ol>
                <li>Eliminate syscalls that don’t actually mutate kernel state (<code>vDSO</code>, Section 7.3.3).</li>
                <li>Amortize one syscall over <MathFormulaInlineBatch /> operations via batching (<code>writev</code>, <code>recvmmsg</code>).</li>
                <li>Decouple submission from trapping via shared-memory ring buffers (<code>io_uring</code>, covered in <strong>Section 7.5</strong>).</li>
                <li>Bypass the kernel dataplane completely with userspace polling drivers for dedicated NIC/NVMe queues (<strong>DPDK</strong> for networking, <strong>SPDK</strong> for NVMe storage).</li>
              </ol>
            </>
          ),
        },
        {
          id: 'syscall-interposition-and-sandboxing',
          title: 'Production Syscall Interposition: seccomp-bpf vs. ptrace vs. eBPF',
          subtitle: 'Shrinking the kernel attack surface in containers without paying strace’s 50× context-switch penalty.',
          tag: 'Production Security',
          fragments: 2,
          takeaway:
            'Use in-kernel seccomp-bpf for low-overhead syscall allowlisting and eBPF tracepoints for live prod tracing; never attach ptrace/strace to latency-sensitive high-QPS services.',
          visual: <SyscallInterpositionVisual />,
          terms: ['seccomp-bpf', 'ptrace', 'strace', 'eBPF tracepoints', 'LSM', 'TOCTOU'],
          notes: (
            <>
              <p>
                Every syscall is an entry point into millions of lines of Ring 0 C code. Production systems intercept or
                restrict syscalls via three fundamentally different mechanisms:
              </p>
              <ul>
                <li>
                  <strong><code>seccomp-bpf</code> (Sandboxing Allowlist):</strong> Attaches a classic BPF filter inside{' '}
                  <code>do_syscall_64()</code> that inspects only the syscall number and raw scalar register arguments
                  (never dereferencing user pointers — specifically to avoid TOCTOU races between filter check and
                  syscall execution!). Returns <code>ALLOW</code>, <code>ERRNO</code>, <code>KILL_PROCESS</code>, or{' '}
                  <code>USER_NOTIF</code>. Standard in Docker, Kubernetes, <code>systemd</code>, and Chrome/Firefox
                  renderer sandboxes.
                </li>
                <li>
                  <strong><code>ptrace</code> (<code>strace</code>):</strong> Delivers a stop signal to the target thread
                  on <em>both</em> syscall entry and exit, scheduling an external tracer process to inspect registers via{' '}
                  <code>process_vm_readv()</code>. Because every syscall turns into two full thread stops + context
                  switches, <code>strace</code> degrades syscall-heavy workloads by 20×–100×.
                </li>
                <li>
                  <strong>eBPF Syscall Tracepoints &amp; Kernel LSM Hooks:</strong> Attach JIT-compiled eBPF programs to{' '}
                  <code>raw_syscalls:sys_enter</code> for zero-stop observability (<code>bpftrace</code>,{' '}
                  <code>perf trace</code>), or to <strong>Linux Security Module (LSM)</strong> hooks (<code>bpf_lsm</code>)
                  which inspect already-copied, TOCTOU-free kernel objects (<code>struct file</code>,{' '}
                  <code>struct inode</code>) for runtime enforcement (Cilium Tetragon).
                </li>
              </ul>
              <Callout kind="pitfall" title="Why seccomp-bpf Cannot Safely Filter File Paths">
                Because <code>seccomp-bpf</code> runs before <code>copy_from_user()</code>, it intentionally forbids
                dereferencing pointer arguments like <code>openat(dirfd, pathname)</code> — a sibling thread could swap
                the string between check and use (the exact TOCTOU bug from earlier in this section!). Path-based
                sandboxing therefore uses kernel LSM hooks (Landlock, AppArmor, SELinux, <code>bpf_lsm</code>) that
                inspect the resolved kernel dentry/inode instead.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: Seccomp BPF (Documentation/userspace-api/seccomp_filter.rst)',
              venue: 'kernel.org',
            },
          ],
        },
      ],
    },
  ],
};

function MathFormulaInlineBatch() {
  return <span className="mono">N</span>;
}
