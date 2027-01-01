import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, Fragment, SequenceDiagram, StateTrace } from '@/primitives';

export const ptraceBreakpointsAndWatchpointsTopic: Topic = {
  id: 'ptrace-breakpoints-and-watchpoints',
  number: '6.1',
  title: 'Process Control via ptrace, INT3 Patching & DR0–DR3 Watchpoints',
  summary:
    'Understand how debuggers pause, inspect, and mutate target processes via ptrace(2), trace the 5-step INT3 (0xCC) software breakpoint dance, and configure x86-64 DR0–DR3 / DR7 hardware debug registers.',
  status: 'ready',
  sections: [
    {
      id: 'ptrace-attach-and-singlestep',
      number: '6.1.1',
      title: 'How Debuggers Control Processes: ptrace(2) & Waitpid Loops',
      depth: 'concept',
      summary:
        'Why a debugger is an ordinary userspace process coordinating with the Linux kernel via ptrace(PTRACE_ATTACH / PTRACE_SEIZE), waitpid(), register snapshots, and RFLAGS.TF single-stepping.',
      terms: ['ptrace', 'PTRACE_ATTACH', 'PTRACE_SEIZE', 'PTRACE_SINGLESTEP', 'SIGTRAP', 'RFLAGS.TF', 'RIP', 'RSP', 'tracer/tracee'],
      slides: [
        {
          id: 'debugger-os-problem-primer',
          title: 'First Principles: How an External Debugger Controls a Live Process',
          subtitle: 'Define tracer/tracee, CPU registers (RIP, RSP, RFLAGS.TF), and why OS isolation requires ptrace(2).',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'Operating systems isolate every process’s memory and registers; a debugger runs as a separate "tracer" process that asks the kernel via ptrace(2) to intercept signals, read/write tracee registers (RIP, RSP), and set the CPU single-step trap flag (RFLAGS.TF).',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Tracer, Tracee &amp; Kernel Boundary
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Tracer vs. Tracee:</strong> The debugger (<code>gdb</code>/<code>lldb</code>) is the{' '}
                      <strong>tracer</strong> process; your crashing app is the separate <strong>tracee</strong> process.
                    </li>
                    <li>
                      <strong>Why <code>ptrace(2)</code> exists:</strong> Processes cannot read each other&apos;s private
                      virtual memory or CPU registers directly. The <code>ptrace</code> syscall lets an authorized tracer
                      inspect memory, intercept signals (<code>SIGSEGV</code>, <code>SIGTRAP</code>), and control
                      execution.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Key x86-64 Registers &amp; Memory Regions
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong><code>RIP</code> &amp; <code>RSP</code>:</strong> Instruction Pointer (address of the next
                      machine instruction) and Stack Pointer (top of the call stack).
                    </li>
                    <li>
                      <strong><code>RFLAGS.TF</code> (Trap Flag, bit 8):</strong> When set to <code>1</code>, the CPU
                      executes <em>one</em> instruction and immediately raises a <code>#DB</code> trap (<code>SIGTRAP</code>).
                    </li>
                    <li>
                      <strong><code>.text</code> segment:</strong> The read-only executable machine-code section in memory.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['tracer/tracee', 'ptrace', 'RIP', 'RSP', 'RFLAGS.TF', '.text'],
          notes: (
            <>
              <p>
                Before tracing system calls, notice why a debugger is not magical: <code>gdb</code> is an ordinary
                userspace program just like your shell. Because Linux isolates every process&apos;s address space,{' '}
                <code>gdb</code> relies on the kernel&apos;s <strong><code>ptrace(2)</code></strong> API to pause your
                target program (the <strong>tracee</strong>), read its CPU registers (<code>RIP</code>,{' '}
                <code>RSP</code>), and single-step instructions one by one.
              </p>
              <p>
                Read the right box carefully so every symbol on the next sequence diagram and state trace is familiar:{' '}
                <code>RIP</code> points to the current machine instruction in <code>.text</code>, and setting{' '}
                <code>RFLAGS.TF = 1</code> tells the CPU hardware itself to stop after exactly one instruction!
              </p>
            </>
          ),
        },
        {
          id: 'ptrace-tracer-tracee-sequence',
          title: 'The Tracer–Tracee Loop: ptrace() + waitpid()',
          subtitle: 'Debuggers do not live inside the target process—they ask the kernel to intercept signals and expose tracee memory/registers.',
          tag: 'First Principles',
          visual: (
            <SequenceDiagram
              title="Attaching, Inspecting Registers & Single-Stepping via ptrace(2)"
              actors={[
                { id: 'dbg', label: 'Debugger (gdb/lldb)', sublabel: 'Tracer process' },
                { id: 'kern', label: 'Linux Kernel', sublabel: 'ptrace + scheduler' },
                { id: 'tgt', label: 'Target App', sublabel: 'Tracee process' },
              ]}
              steps={[
                {
                  from: 'dbg',
                  to: 'kern',
                  label: 'ptrace(PTRACE_SEIZE / PTRACE_ATTACH, pid, 0, 0)',
                  detail: 'Kernel checks Yama ptrace_scope permissions, marks tracee as PT_PTRACED, and sends SIGSTOP (ATTACH) or stops cleanly on PTRACE_INTERRUPT (SEIZE).',
                  cost: '1 syscall',
                },
                {
                  from: 'kern',
                  to: 'dbg',
                  label: 'waitpid(pid, &status, 0) → WIFSTOPPED(status)',
                  detail: 'Every signal intended for the tracee (SIGSEGV, SIGTRAP, SIGINT) stops the tracee FIRST and notifies the debugger.',
                  cost: 'event loop',
                  kind: 'return',
                },
                {
                  from: 'dbg',
                  to: 'kern',
                  label: 'ptrace(PTRACE_GETREGS) / process_vm_readv()',
                  detail: 'Reads saved pt_regs (RIP, RSP, RAX..R15) from kernel stack and inspects tracee virtual pages.',
                  cost: 'µs',
                },
                {
                  from: 'dbg',
                  to: 'kern',
                  label: 'ptrace(PTRACE_SINGLESTEP, pid, 0, 0)',
                  detail: 'Kernel sets x86 RFLAGS.TF (Trap Flag bit 8) in tracee saved context and resumes CPU—hardware raises #DB (SIGTRAP) immediately after executing 1 instruction!',
                  cost: '1 insn',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Walk top-to-bottom across the three actors (<code>Debugger</code>, <code>Linux Kernel</code>,{' '}
                <code>Target App</code>): first the tracer attaches with <code>PTRACE_SEIZE</code> (Step 1), then waits
                in <code>waitpid()</code> for the kernel to report a stop event (Step 2). Once stopped,{' '}
                <code>PTRACE_GETREGS</code> / <code>process_vm_readv()</code> reads saved registers and memory (Step 3),
                and <code>PTRACE_SINGLESTEP</code> arms <code>RFLAGS.TF = 1</code> so the CPU pauses again after a
                single machine instruction (Step 4).
              </p>
              <p>
                Under Linux security hardening (<code>/proc/sys/kernel/yama/ptrace_scope = 1</code>), a process may only <code>PTRACE_ATTACH</code> to its own descendants unless granted <code>CAP_SYS_PTRACE</code> or explicitly opted in via <code>prctl(PR_SET_PTRACER)</code>—preventing arbitrary processes from dumping SSH agent or browser keys out of memory.
              </p>
              <Callout kind="production" title="PTRACE_ATTACH vs. PTRACE_SEIZE">
                <p>
                  Legacy <code>PTRACE_ATTACH</code> injects an actual <code>SIGSTOP</code> signal into the target, which can visibly confuse signal-sensitive apps or <code>wait</code> loops. Modern <code>gdb</code> and <code>strace</code> prefer <code>PTRACE_SEIZE</code> + <code>PTRACE_INTERRUPT</code>, stopping the tracee cleanly without faking <code>SIGSTOP</code>.
                </p>
              </Callout>
            </div>
          ),
        },
        {
          id: 'worked-ptrace-register-trace',
          title: 'Worked Register Trace: Attaching & Single-Stepping One Instruction',
          subtitle: 'Follow RIP, RSP, and RFLAGS.TF across one ptrace(PTRACE_SINGLESTEP) cycle.',
          tag: 'Worked Trace',
          takeaway: 'Every debugger step ("stepi") is a round-trip through the kernel: waitpid() stops the tracee, PTRACE_GETREGS snapshots RIP/RSP, and PTRACE_SINGLESTEP sets RFLAGS.TF=1 so hardware executes 1 instruction and returns SIGTRAP.',
          visual: (
            <StateTrace
              title="Single-Stepping `push rbp` (1 byte, 0x55) at 0x401140"
              columns={['Register / OS State', 'Value', 'Mechanism']}
              steps={[
                {
                  label: '1. PTRACE_SEIZE + INTERRUPT',
                  summary: 'gdb attaches to PID 2041 and stops it cleanly right before executing 0x401140.',
                  status: 'normal',
                  state: {
                    'RIP': '0x401140 (next insn: push rbp)',
                    'RSP': '0x7fffffffe100',
                    'RFLAGS.TF': '0',
                    'waitpid()': 'WIFSTOPPED (SIGTRAP | PTRACE_EVENT_STOP)',
                  },
                },
                {
                  label: '2. PTRACE_SINGLESTEP',
                  summary: 'Kernel sets RFLAGS.TF=1 in saved pt_regs and schedules PID 2041 for 1 instruction.',
                  status: 'normal',
                  state: {
                    'RIP': '0x401140 → executes push rbp',
                    'RSP': '0x7fffffffe100 → decrements by 8',
                    'RFLAGS.TF': '1 (armed by kernel)',
                    'waitpid()': 'blocked waiting for #DB trap',
                  },
                },
                {
                  label: '3. #DB Trap → SIGTRAP',
                  summary: 'After 1 instruction, CPU raises #DB; kernel clears TF, delivers SIGTRAP to gdb.',
                  status: 'ok',
                  state: {
                    'RIP': '0x401141 (advanced by 1 byte)',
                    'RSP': '0x7fffffffe0f8 (pushed saved rbp)',
                    'RFLAGS.TF': '0 (cleared on trap)',
                    'waitpid()': 'WSTOPSIG(status) == SIGTRAP',
                  },
                },
              ]}
            />
          ),
          terms: ['PTRACE_SINGLESTEP', 'PTRACE_GETREGS', 'RFLAGS.TF', '#DB trap'],
          notes: (
            <>
              <p>
                Trace the three rows closely: in Step 1, <code>RIP = 0x401140</code> and <code>RSP = 0x7fffffffe100</code>.
                In Step 2, <code>PTRACE_SINGLESTEP</code> flips bit 8 (<code>TF=1</code>) of <code>RFLAGS</code> inside
                the kernel&apos;s saved register frame before resuming the CPU.
              </p>
              <p>
                In Step 3, after the 1-byte <code>push rbp</code> instruction finishes, the CPU automatically fires a
                debug exception (<code>#DB</code>), leaving <code>RIP = 0x401141</code> and <code>RSP</code> 8 bytes
                lower. Next, see how software breakpoints patch <code>0xCC</code> directly into <code>.text</code> so
                the program runs at full speed until hitting a target address!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'int3-patching-vs-hardware-watchpoints',
      number: '6.1.2',
      title: 'Software INT3 (0xCC) Patching vs. x86 DR0–DR3 Watchpoints',
      depth: 'mechanism',
      summary:
        'Why x86 reserves a single-byte 0xCC opcode for software breakpoints, the 5-step resume protocol, multithreaded races, and how hardware debug registers DR0–DR3 + DR7 catch memory writes.',
      prerequisites: ['Section 6.1.1 (ptrace Loop)'],
      terms: ['INT3', '0xCC', 'DR0–DR3', 'DR7', 'hardware watchpoint', 'step-over-breakpoint'],
      slides: [
        {
          id: 'int3-software-breakpoint-state-trace',
          title: 'Software Breakpoints: The 1-Byte INT3 (0xCC) Patching Dance',
          subtitle: 'Why x86 software breakpoints cannot just leave 0xCC in place and resume—and why 1-byte length is critical.',
          tag: 'Code Patching',
          visual: (
            <StateTrace
              title="Resuming Past a Software Breakpoint at 0x401140"
              columns={['Target Component', 'State', 'Debugger Action']}
              steps={[
                {
                  label: 'Arm Breakpoint',
                  status: 'normal',
                  summary: 'Debugger reads word at 0x401140, saves original byte 0x55, writes 0xCC (INT3) via PTRACE_POKETEXT (works even on read-only .text via kernel FOLL_FORCE!).',
                  state: {
                    'RIP': '0x401130 (running)',
                    'Mem[0x401140]': '0xCC (patched; saved=0x55)',
                    'RFLAGS.TF': '0',
                    'Tracee State': 'Running',
                  },
                },
                {
                  label: 'Hit INT3 → SIGTRAP',
                  status: 'fault',
                  summary: 'CPU decodes 0xCC, advances RIP by 1 to 0x401141, raises #BP → Linux delivers SIGTRAP to tracer.',
                  state: {
                    'RIP': '0x401141 (overshot by 1B!)',
                    'Mem[0x401140]': '0xCC',
                    'RFLAGS.TF': '0',
                    'Tracee State': 'Stopped (SIGTRAP)',
                  },
                },
                {
                  label: 'Rewind & Restore',
                  status: 'normal',
                  summary: 'User types `continue`. Debugger rewinds RIP to 0x401140, restores 0x55, and issues PTRACE_SINGLESTEP.',
                  state: {
                    'RIP': '0x401140 (rewound)',
                    'Mem[0x401140]': '0x55 (original restored)',
                    'RFLAGS.TF': '1 (single-step armed)',
                    'Tracee State': 'Executing 1 instruction',
                  },
                },
                {
                  label: 'Re-Arm & Continue',
                  status: 'ok',
                  summary: 'After `push rbp` completes (#DB trap), debugger re-writes 0xCC at 0x401140, clears TF=0, and calls PTRACE_CONT.',
                  state: {
                    'RIP': '0x401141 (next insn)',
                    'Mem[0x401140]': '0xCC (re-armed)',
                    'RFLAGS.TF': '0',
                    'Tracee State': 'Running freely',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <Callout kind="invariant" title="Why INT3 Is 1 Byte (0xCC), Not 2 Bytes (0xCD 0x03)">
                <p>
                  x86 instructions are variable-length (1 to 15 bytes). If a breakpoint opcode were 2 bytes long and inserted on a 1-byte instruction (<code>ret</code> / <code>push rbp</code>), the 2nd byte would overwrite the start of the <em>next</em> instruction—corrupting any branch jumping directly to <code>addr + 1</code>!
                </p>
              </Callout>
              <p>
                On ARM64 (AArch64), fixed 4-byte instructions allow a 4-byte <code>BRK #0</code> trap instruction—and unlike x86 <code>INT3</code>, ARM64 <code>BRK</code> leaves <code>PC</code> pointing directly at the <code>BRK</code> instruction without advancing by 1.
              </p>
            </div>
          ),
        },
        {
          id: 'hardware-watchpoints-dr7-bitfield',
          title: 'Hardware Breakpoints & Watchpoints (DR0–DR3 + DR7)',
          subtitle: 'When software patching cannot track memory writes—or target code lives in immutable ROM/JIT pages—the CPU debug unit steps in.',
          tag: 'Hardware Registers',
          fragments: 1,
          takeaway: 'x86-64 exposes 4 address comparators (`DR0–DR3`) controlled by `DR7` (enable, R/W vs. exec trigger, 1/2/4/8B width); exceeding 4 active watchpoints forces orders-of-magnitude slower single-step software emulation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <BitField
                  title="x86-64 DR7 (Debug Control Register) Layout for Slot 0 (DR0)"
                  wordWidthLabel="DR7 control fields (slots 0..3 repeat)"
                  defaultSelectedId="rw0"
                  segments={[
                    {
                      id: 'l0',
                      bits: '0',
                      name: 'L0 (Local)',
                      value: '1',
                      widthWeight: 1,
                      tone: 'ok',
                      description: 'Enables DR0 comparator for the current task (cleared automatically on hardware task switch).',
                      hardwareEffect: 'Arms hardware comparator #0 for address stored in DR0.',
                    },
                    {
                      id: 'g0',
                      bits: '1',
                      name: 'G0 (Global)',
                      value: '0',
                      widthWeight: 1,
                      tone: 'default',
                      description: 'Global enable across all tasks (typically reserved for kernel debuggers like KGDB).',
                    },
                    {
                      id: 'l1_3',
                      bits: '7:2',
                      name: 'L1..G3 (Slots 1–3)',
                      value: '0b000000',
                      widthWeight: 1.5,
                      tone: 'default',
                      description: 'Local & global enable bits for DR1, DR2, and DR3—only 4 total hardware address slots exist on x86-64.',
                    },
                    {
                      id: 'rw0',
                      bits: '17:16',
                      name: 'RW0 (Trigger Mode)',
                      value: '0b01',
                      widthWeight: 1.6,
                      tone: 'accent',
                      description: '00 = Instruction Execute only; 01 = Data Write only; 10 = I/O R/W; 11 = Data Read or Write.',
                      hardwareEffect: '01 causes CPU to raise #DB trap immediately after any store instruction writes to [DR0..DR0+LEN0-1].',
                    },
                    {
                      id: 'len0',
                      bits: '19:18',
                      name: 'LEN0 (Width)',
                      value: '0b11',
                      widthWeight: 1.5,
                      tone: 'purple',
                      description: '00 = 1 byte; 01 = 2 bytes; 10 = 8 bytes (x86-64); 11 = 4 bytes. Address in DR0 must be naturally aligned to LEN0.',
                      hardwareEffect: 'Monitors a 4-byte aligned int at DR0 (e.g., 0x604010..0x604013).',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={1}>
                <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.81rem' }}>
                  <div>
                    <strong>Watchpoint Cliff:</strong> On x86-64, <code>DR0–DR3</code> cap you at <strong>4</strong> hardware watchpoints (up to 8 bytes each). Asking <code>gdb</code> to watch a 64-byte array or 5 variables silently falls back to single-stepping <em>every single machine instruction</em> in software (10,000× slowdown!).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the kernel sets <code>DR0–DR7</code> per-thread via <code>ptrace(PTRACE_POKEUSER, pid, offsetof(struct user, u_debugreg[i]), val)</code>. Because debug registers are thread-local in Linux context switches, a debugger enforcing a process-wide watchpoint must install the same <code>DR0</code>/<code>DR7</code> values on every thread in the thread group (including newly cloned threads!).
              </p>
            </div>
          ),
        },
        {
          id: 'check-int3-and-dr0',
          title: 'Retrieval Check: INT3 vs. Hardware Watchpoints',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="You attach `gdb` to a multi-threaded C++ server and set a software breakpoint (`b handle_req`) at `0x402100`. Thread 1 hits `0x402100`."
              prompt="Why must `gdb` execute the 1-byte original instruction via single-step before re-inserting `0xCC`, and what hazard arises if Thread 2 is not paused?"
              options={[
                {
                  id: 'a',
                  label: 'PTRACE_SINGLESTEP skips the instruction at 0x402100 without executing it.',
                  detail: 'SINGLESTEP executes the restored instruction',
                },
                {
                  id: 'b',
                  label: 'Because INT3 is 4 bytes long on x86-64 and overflows DR0.',
                  detail: 'INT3 is 1 byte (0xCC) and unrelated to DR0',
                },
                {
                  id: 'c',
                  label: 'Hardware watchpoints automatically overwrite .text with 0xCC on Thread 2.',
                  detail: 'Hardware watchpoints never modify .text',
                },
                {
                  id: 'd',
                  label: 'Re-inserting 0xCC before stepping would loop forever on INT3; while 0xCC is temporarily removed during Thread 1’s single-step, Thread 2 can execute 0x402100 without hitting the breakpoint.',
                  detail: 'Classic stop-the-world vs. out-of-line stepping race',
                },
              ]}
              correctId="d"
              explanation="If gdb left `0xCC` in place, Thread 1 would trap on the same `INT3` endlessly. Temporarily restoring the original byte opens a tiny window where another running thread can sail past `0x402100`—which is why debuggers either pause all other threads (`all-stop`) or use displaced/out-of-line stepping (`non-stop`)."
            />
          ),
          notes: (
            <p>
              Displaced stepping copies the single original instruction into a scratch buffer (adjusting RIP-relative addressing if needed), single-steps Thread 1 there, and leaves <code>0xCC</code> untouched at <code>0x402100</code> so Thread 2 never misses the breakpoint!
            </p>
          ),
        },
      ],
    },
  ],
};
