import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment } from '@/primitives';
import { LimitedDirectExecutionLab } from './labs/LimitedDirectExecutionLab';

function DualModeBoundarySvg() {
  return (
    <svg
      viewBox="0 0 780 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto 0.65rem' }}
      role="img"
      aria-label="Hardware privilege boundary separating User Mode applications and user-space OS tools from Kernel Mode and raw hardware"
    >
      {/* User Space Box */}
      <rect x="16" y="10" width="748" height="68" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="32" y="30" fontSize="12" fontWeight="700" fill="var(--ok)">
        USER MODE (Unprivileged · Mode Bit = User · x86 Ring 3 / ARM EL0)
      </text>
      <rect x="32" y="39" width="225" height="29" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="144" y="58" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        Your Apps (Browser, DB, API)
      </text>
      <rect x="272" y="39" width="250" height="29" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="397" y="58" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        User-Space OS (libc, systemd, shell)
      </text>
      <rect x="537" y="39" width="211" height="29" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="642" y="58" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Full CPU speed · Own RAM only
      </text>

      {/* Hardware Boundary Line */}
      <line x1="16" y1="95" x2="764" y2="95" stroke="var(--warn)" strokeWidth="2.2" strokeDasharray="7 4" />
      <rect x="200" y="83" width="380" height="24" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="390" y="99" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        1-Bit CPU Hardware Boundary (Cross ONLY via Trap Table)
      </text>

      {/* Kernel Space Box */}
      <rect x="16" y="113" width="748" height="64" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="32" y="133" fontSize="12" fontWeight="700" fill="var(--accent)">
        KERNEL MODE (Full Privilege · Mode Bit = Kernel · x86 Ring 0 / ARM EL1)
      </text>
      <rect x="32" y="142" width="350" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="207" y="159" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        OS Kernel: Scheduler · Virtual Memory · Files · Drivers
      </text>
      <rect x="396" y="142" width="352" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="572" y="159" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        Direct Hardware Control: CPU Timer · MMU · Disk · NIC
      </text>

      {/* Boot Order Strip */}
      <rect x="16" y="187" width="748" height="24" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="390" y="203" textAnchor="middle" fontSize="10.8" fill="var(--text-secondary)">
        <tspan fontWeight="700" fill="var(--accent)">Boot Rule:</tspan> Power On (starts in Kernel Mode) → Kernel installs Trap Table &amp; Timer → Lowers CPU to User Mode to start apps
      </text>
    </svg>
  );
}

function CpuStateAndTrapTableSvg() {
  return (
    <div className="lab-grid-2">
      <Fragment index={0} focusMode="highlight">
        <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
          <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
            1. Inside One CPU Core: Live Execution State
          </div>
          <svg
            viewBox="0 0 360 225"
            style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '0.45rem' }}
            role="img"
            aria-label="Inside a CPU core showing Program Counter, Stack Pointer, General-Purpose Registers, and 1-bit Mode Flag"
          >
            <rect x="8" y="6" width="344" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="180" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
              CPU Core Registers (Fast On-Chip State)
            </text>

            {/* PC */}
            <rect x="22" y="38" width="316" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
            <text x="34" y="53" fontSize="11" fontWeight="700" fill="var(--accent)">Program Counter (PC / RIP)</text>
            <text x="34" y="66" fontSize="9.8" fill="var(--text-muted)">Memory address of the exact next instruction to run</text>

            {/* SP */}
            <rect x="22" y="80" width="316" height="34" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
            <text x="34" y="95" fontSize="11" fontWeight="700" fill="var(--teal)">Stack Pointer (SP / RSP)</text>
            <text x="34" y="108" fontSize="9.8" fill="var(--text-muted)">Top of the current function call stack in RAM</text>

            {/* General Registers */}
            <rect x="22" y="122" width="316" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
            <text x="34" y="138" fontSize="11" fontWeight="700" fill="var(--text)">General Registers (R0 … R15)</text>
            <text x="34" y="152" fontSize="9.8" fill="var(--text-muted)">Tiny scratchpad slots for active variables &amp; syscall args</text>

            {/* Mode Flag */}
            <rect x="22" y="168" width="316" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
            <text x="34" y="184" fontSize="11" fontWeight="700" fill="var(--warn)">1-Bit Privilege Mode Flag</text>
            <text x="34" y="198" fontSize="9.8" fill="var(--text-secondary)">USER (restricted) vs. KERNEL (privileged — hardware guarded)</text>
          </svg>
          <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-muted)' }}>
            <strong>Why registers matter:</strong> Here <code>RIP</code> is x86-64’s instruction pointer (<code>PC</code>)
            and <code>RSP</code> is x86-64’s stack pointer (<code>SP</code>). Pausing Program A saves these ~20 values
            to RAM; loading them back resumes at the <em>exact next instruction</em>.
          </p>
        </div>
      </Fragment>

      <Fragment index={1} focusMode="highlight">
        <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
          <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
            2. Boot-Time Trap Vector Table (Controlled Entry)
          </div>
          <svg
            viewBox="0 0 360 225"
            style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '0.45rem' }}
            role="img"
            aria-label="Why user code cannot directly jump to kernel memory and how the hardware Trap Vector Table enforces fixed entry points"
          >
            {/* User code box */}
            <rect x="12" y="10" width="136" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x="80" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">User Mode Code</text>
            <text x="80" y="44" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Tries to reach Kernel</text>

            {/* Blocked direct jump */}
            <line x1="148" y1="24" x2="220" y2="24" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" />
            <rect x="222" y="8" width="128" height="36" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
            <text x="286" y="23" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">✗ Direct jmp Blocked!</text>
            <text x="286" y="36" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Would skip OS checks</text>

            {/* Arrow down to Trap Table */}
            <line x1="80" y1="54" x2="80" y2="82" stroke="var(--accent)" strokeWidth="2" />
            <polygon points="75,78 85,78 80,86" fill="var(--accent)" />
            <text x="148" y="72" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--accent)">
              Trap / Fault / Interrupt #
            </text>

            {/* Trap Vector Table */}
            <rect x="12" y="88" width="338" height="128" rx="8" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.6" />
            <text x="181" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
              Trap / Interrupt Vector Table (Loaded at Boot)
            </text>

            {/* Table Rows */}
            <rect x="24" y="114" width="314" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="34" y="131" fontSize="10" fontWeight="700" fill="var(--accent)">Entry #0 · System Call</text>
            <text x="185" y="131" fontSize="10" fill="var(--text-secondary)">→ kernel_syscall_entry()</text>

            <rect x="24" y="146" width="314" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="34" y="163" fontSize="10" fontWeight="700" fill="var(--danger)">Entry #14 · Prot. Fault</text>
            <text x="185" y="163" fontSize="10" fill="var(--text-secondary)">→ kernel_fault_handler()</text>

            <rect x="24" y="178" width="314" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="34" y="195" fontSize="10" fontWeight="700" fill="var(--warn)">Entry #32 · Timer IRQ</text>
            <text x="185" y="195" fontSize="10" fill="var(--text-secondary)">→ kernel_timer_preempt()</text>
          </svg>
          <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-muted)' }}>
            <strong>Controlled entry:</strong> A raw <code>jmp</code> (machine jump instruction) to kernel RAM fails.
            Instead, a trap, fault, or <strong>IRQ</strong> (Interrupt Request — an external hardware signal) makes
            hardware save <code>PC</code>/<code>SP</code>, flip Mode → Kernel, and jump only to that table entry.
          </p>
        </div>
      </Fragment>
    </div>
  );
}

function SyscallPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 258"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of an ordinary User Mode function call versus the full read system call pipeline through libc, trap instruction, hardware mode flip, kernel handler, and return"
    >
      {/* Top strip: Ordinary Function Call */}
      <rect x="12" y="8" width="796" height="42" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="26" y="25" fontSize="11" fontWeight="700" fill="var(--ok)">
        Ordinary Function Call (User Mode Only · ~1–3 ns)
      </text>
      <text x="26" y="41" fontSize="10.5" fill="var(--text-secondary)">
        yourCode() → call sum(a, b) → return   (No privilege change · No Trap Table · Stays entirely in User Mode)
      </text>

      {/* Main Pipeline Box */}
      <rect x="12" y="62" width="796" height="132" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="26" y="82" fontSize="11.5" fontWeight="700" fill="var(--text)">
        System Call Pipeline: read(fd, buf, 4096)   (fd = file handle · buf = RAM destination · 4096 = 4 KiB)
      </text>

      {/* Step 1: App */}
      <rect x="24" y="96" width="112" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="80" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">1. Your Code</text>
      <text x="80" y="130" textAnchor="middle" fontSize="9.5" fill="var(--text)">read(fd, buf, 4096)</text>
      <text x="80" y="146" textAnchor="middle" fontSize="9" fill="var(--text-muted)">User Mode</text>

      {/* Arrow 1->2 */}
      <line x1="136" y1="127" x2="152" y2="127" stroke="var(--border-strong)" strokeWidth="2" />
      <polygon points="150,123 158,127 150,131" fill="var(--border-strong)" />

      {/* Step 2: libc */}
      <rect x="158" y="96" width="122" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="219" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">2. libc Wrapper</text>
      <text x="219" y="130" textAnchor="middle" fontSize="9.2" fill="var(--text)">Loads syscall # &amp; args</text>
      <text x="219" y="146" textAnchor="middle" fontSize="9" fill="var(--text-muted)">into CPU registers</text>

      {/* Arrow 2->3 */}
      <line x1="280" y1="127" x2="296" y2="127" stroke="var(--warn)" strokeWidth="2" />
      <polygon points="294,123 302,127 294,131" fill="var(--warn)" />

      {/* Step 3: syscall instr */}
      <rect x="302" y="96" width="108" height="62" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="356" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">3. Trap Instr</text>
      <text x="356" y="130" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">syscall / svc</text>
      <text x="356" y="146" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Triggers HW gate</text>

      {/* Arrow 3->4 */}
      <line x1="410" y1="127" x2="426" y2="127" stroke="var(--warn)" strokeWidth="2" />
      <polygon points="424,123 432,127 424,131" fill="var(--warn)" />

      {/* Step 4: Hardware Gate */}
      <rect x="432" y="96" width="120" height="62" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="492" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">4. CPU Hardware</text>
      <text x="492" y="130" textAnchor="middle" fontSize="9.2" fill="var(--text)">Save PC · Flip Mode</text>
      <text x="492" y="146" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Jump via Trap Table</text>

      {/* Arrow 4->5 */}
      <line x1="552" y1="127" x2="568" y2="127" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="566,123 574,127 566,131" fill="var(--accent)" />

      {/* Step 5: Kernel Handler */}
      <rect x="574" y="96" width="114" height="62" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="631" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">5. Kernel Handler</text>
      <text x="631" y="130" textAnchor="middle" fontSize="9.2" fill="var(--text)">sys_read(): check</text>
      <text x="631" y="146" textAnchor="middle" fontSize="9" fill="var(--text-muted)">perms &amp; copy bytes</text>

      {/* Arrow 5->6 */}
      <line x1="688" y1="127" x2="704" y2="127" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="702,123 710,127 702,131" fill="var(--accent)" />

      {/* Step 6: sysret */}
      <rect x="710" y="96" width="88" height="62" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="754" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">6. Return</text>
      <text x="754" y="130" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">sysret / eret</text>
      <text x="754" y="146" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Back to User</text>

      {/* Zone labels */}
      <text x="150" y="179" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">USER MODE</text>
      <text x="424" y="179" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">HARDWARE BOUNDARY</text>
      <text x="631" y="179" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">KERNEL MODE</text>
      <text x="754" y="179" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">USER</text>

      {/* Bottom LDE Definition Banner */}
      <rect x="12" y="204" width="796" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="410" y="222" textAnchor="middle" fontSize="10.8" fill="var(--text)">
        <tspan fontWeight="700" fill="var(--accent)">Limited Direct Execution (LDE):</tspan> Run user code directly on the CPU at native speed,
      </text>
      <text x="410" y="238" textAnchor="middle" fontSize="10.8" fill="var(--text)">
        while hardware gates privileged work, protection faults, and timer ticks through the Trap Table.
      </text>
    </svg>
  );
}

function ProductionModeObservabilitySvg() {
  return (
    <svg
      viewBox="0 0 780 112"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto 0.65rem' }}
      role="img"
      aria-label="Linux top and mpstat CPU time breakdown into User Mode %us, Kernel Mode %sy, Hardware Interrupts %hi, Software Interrupts %si, I/O Wait %wa, and Idle %id"
    >
      <text x="8" y="18" fontSize="11.5" fontWeight="700" fill="var(--text)">
        How Linux Reports Mode Time in top / mpstat (100% CPU Breakdown)
      </text>

      {/* Stacked Bar */}
      <rect x="8" y="28" width="330" height="34" rx="4" fill="var(--ok)" />
      <text x="173" y="49" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
        %us · 44% (User Mode)
      </text>

      <rect x="342" y="28" width="180" height="34" rx="4" fill="var(--accent)" />
      <text x="432" y="49" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
        %sy · 24% (Kernel)
      </text>

      <rect x="526" y="28" width="82" height="34" rx="4" fill="var(--warn)" />
      <text x="567" y="49" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
        %hi/%si · 9%
      </text>

      <rect x="612" y="28" width="84" height="34" rx="4" fill="var(--purple)" />
      <text x="654" y="49" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
        %wa · 11%
      </text>

      <rect x="700" y="28" width="72" height="34" rx="4" fill="var(--bg-muted)" stroke="var(--border-strong)" />
      <text x="736" y="49" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-secondary)">
        %id · 12%
      </text>

      {/* Legend captions */}
      <text x="173" y="79" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">App compute &amp; libraries</text>
      <text x="432" y="79" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">Syscalls, page faults, locks</text>
      <text x="567" y="79" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">NIC / disk IRQs</text>
      <text x="654" y="79" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">Idle waiting I/O</text>
      <text x="736" y="79" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">Free CPU</text>

      <text x="8" y="102" fontSize="9.8" fill="var(--text-secondary)">
        <tspan fontWeight="700" fill="var(--warn)">%hi / %si:</tspan> %hi = hardware interrupt CPU time; %si = software interrupt CPU time (e.g., deferred network packet processing).
      </text>
    </svg>
  );
}

export const userAndKernelModeTopic: Topic = {
  id: 'user-and-kernel-mode',
  number: '1.2',
  title: 'User Mode, Kernel Mode, and Controlled Entry',
  summary:
    'How a 1-bit hardware mode switch and the Trap Vector Table protect the OS, CPU state registers, synchronous vs. asynchronous kernel entry, libc wrappers vs. syscall traps, Limited Direct Execution, and production observability.',
  status: 'ready',
  sections: [
    {
      id: 'dual-mode-and-lde',
      number: '1.2.1',
      title: 'How Hardware Enforces the OS Boundary',
      depth: 'concept',
      summary:
        'Why the CPU needs two privilege modes, what live state lives inside a CPU core, how the Trap Vector Table guards entry, System Calls vs. Faults vs. Interrupts, Limited Direct Execution, and production %us/%sy diagnostics.',
      prerequisites: ['Topic 1.1 (Why an Operating System Exists)'],
      terms: [
        'User Mode',
        'Kernel Mode',
        'Kernel',
        'CPU Registers',
        'Trap Vector Table',
        'System Call',
        'Protection Fault',
        'Hardware Interrupt',
        'Timer Interrupt',
        'Preemption',
        'libc',
        'Limited Direct Execution',
        'KPTI',
      ],
      slides: [
        {
          id: 'two-cpu-modes',
          title: 'Hardware Isolation: User Mode vs. Kernel Mode',
          subtitle: 'The OS itself is just code sitting in RAM — so CPU privilege modes isolate the Kernel from untrusted user programs.',
          tag: 'Hardware Foundation',
          fragments: 1,
          takeaway: 'User programs (and user-space OS tools like libc/systemd) can NEVER flip the mode bit themselves; the kernel boots first to install hardware rules.',
          visual: (
            <div>
              <DualModeBoundarySvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      User Mode (Restricted — Apps + User-Space OS)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <li>
                        Runs at the unprivileged CPU level (<strong>x86 Ring 3 / ARM EL0</strong>) — your apps plus
                        user-space OS tools like <code>libc</code> (standard C library wrapping syscalls) and{' '}
                        <code>systemd</code> (service manager starting/supervising background daemons).
                      </li>
                      <li>Blocked by hardware from touching other programs’ RAM, commanding disks directly, or flipping the mode bit.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Kernel Mode (Full Power — The OS Kernel)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <li>
                        Runs at full CPU privilege (<strong>x86 Ring 0 / ARM EL1</strong>) for only the core{' '}
                        <strong>Kernel</strong>: scheduler, memory manager, file systems, and hardware control over the{' '}
                        <strong>MMU</strong> (Memory Management Unit translating addresses &amp; enforcing isolation)
                        and <strong>NIC</strong> (Network Interface Card sending/receiving packets).
                      </li>
                      <li>Boots first in Kernel Mode, loads the <strong>Trap Vector Table</strong> &amp; hardware timer, then drops to User Mode to start apps.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <div
                style={{
                  marginTop: '0.55rem',
                  padding: '0.45rem 0.7rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong>Plain-English Key:</strong>{' '}
                <strong>x86 Ring 3 / ARM EL0</strong> = hardware’s unprivileged user level;{' '}
                <strong>x86 Ring 0 / ARM EL1</strong> = hardware’s privileged kernel level;{' '}
                <code>libc</code> = standard C library; <code>systemd</code> = Linux service manager;{' '}
                <strong>MMU</strong> = Memory Management Unit; <strong>NIC</strong> = Network Interface Card.
              </div>
            </div>
          ),
          terms: ['User Mode', 'Kernel Mode', 'Kernel', 'User-Space OS'],
          notes: (
            <>
              <p>
                Every modern general-purpose processor (Intel/AMD x86-64, Apple/ARM ARM64, RISC-V) builds this exact
                split directly into silicon. <strong>x86 names these hardware privilege rings 0–3, ARM calls them
                Exception Levels EL0–EL3; modern OSes mostly use just two levels for user vs. kernel, plus one extra
                layer for VM hypervisors.</strong>
              </p>
              <p>
                <strong>Kernel vs. Full Operating System:</strong> Engineers often say “the OS” loosely, but an
                Operating System has two halves. The privileged <strong>Kernel</strong> runs in Kernel Mode and owns
                hardware safety, while <strong>user-space OS components</strong> — such as the C standard library
                (<code>libc</code>), service managers (<code>systemd</code>/<code>init</code>), shells
                (<code>bash</code>/<code>zsh</code>), and system utilities — run in ordinary User Mode with zero
                special CPU privileges.
              </p>
              <Callout kind="invariant" title="Universal OS Principle vs. Hardware / POSIX-Linux Implementation">
                <strong>Universal OS Principle:</strong> Every OS must enforce isolated <em>protection domains</em>{' '}
                and mediated boundary crossings — whether via hardware privilege rings or language/capability-based
                isolation in single-address-space OSes (e.g., SPIN, Singularity, Theseus) that rely on compiler
                type-safety rather than a CPU mode bit.
                <br />
                <strong>Hardware &amp; Linux Implementation:</strong> Real CPUs expose multi-level privilege
                hierarchies — x86-64 Rings 0–3 plus VMX Root/Non-Root (hypervisors) and SMM/SEAM, ARM64 Exception
                Levels EL0–EL3, and RISC-V U/S/M modes. Linux/POSIX collapses OS execution into two primary levels
                (User Ring 3 / EL0 vs. Kernel Ring 0 / EL1), giving the clean dual-mode abstraction above.
              </Callout>
              <Callout kind="invariant" title="Why the Kernel Must Boot First">
                When a computer powers on, the CPU starts in Kernel Mode. The OS kernel runs first, registers its
                fixed entry points in the hardware <strong>Trap / Interrupt Vector Table</strong>, arms a hardware
                countdown timer, and <em>only then</em> lowers the CPU to User Mode to launch regular programs. Once
                in User Mode, no app can modify those hardware tables.
              </Callout>
            </>
          ),
        },
        {
          id: 'cpu-state-and-trap-table',
          title: 'Inside the CPU: What State Exists & How the Trap Table Guards Entry',
          subtitle: 'Before switching between programs or entering the kernel, see the tiny state inside a CPU core and how hardware blocks unauthorized jumps.',
          tag: 'Hardware Mechanics',
          fragments: 1,
          takeaway: 'A CPU core holds a tiny live register snapshot (PC, SP, variables, Mode Bit), and the boot-time Trap Vector Table ensures User code can enter Kernel Mode ONLY at OS-approved handlers.',
          visual: <CpuStateAndTrapTableSvg />,
          terms: ['CPU Registers', 'Program Counter', 'Stack Pointer', 'Trap Vector Table'],
          notes: (
            <>
              <p>
                <strong>Walking Panel 1 (Live CPU Core Registers):</strong> Every CPU core holds a tiny set of on-chip
                registers that completely defines a running thread’s state:
              </p>
              <ul>
                <li>
                  <strong>Program Counter (<code>PC</code> / x86-64 <code>RIP</code>):</strong> Holds the memory address
                  of the exact next machine instruction to fetch and execute.
                </li>
                <li>
                  <strong>Stack Pointer (<code>SP</code> / x86-64 <code>RSP</code>):</strong> Points to the top of the
                  current function call stack in RAM (return addresses and local variables).
                </li>
                <li>
                  <strong>General Registers (<code>R0 … R15</code>):</strong> Fast on-chip scratchpad slots holding
                  active variables, loop counters, and system call numbers/arguments.
                </li>
                <li>
                  <strong>1-Bit Privilege Mode Flag:</strong> The hardware switch (<code>USER</code> vs.{' '}
                  <code>KERNEL</code>) that tells the CPU whether privileged instructions and kernel RAM are allowed.
                </li>
              </ul>
              <p>
                <strong>Walking Panel 2 (Trap Vector Table):</strong> Why can’t a User Mode program execute a raw jump
                instruction (<code>jmp 0xFFFF8000...</code>) straight into a kernel function? The MMU blocks User Mode
                from accessing kernel addresses, and even if it could jump mid-function, it would skip permission checks
                without legitimately raising privilege. Instead, at boot (while in Kernel Mode), the OS loads a
                read-only <strong>Trap / Interrupt Vector Table</strong> (the <strong>IDT</strong> on x86-64, or{' '}
                <strong>VBAR_EL1</strong> on ARM64) with three key kinds of entries:
              </p>
              <ul>
                <li>
                  <strong>Entry #0 (System Call → <code>kernel_syscall_entry()</code>):</strong> Entered intentionally
                  when user code runs a trap instruction (<code>syscall</code>/<code>svc</code>) to request a file,
                  socket, or memory service.
                </li>
                <li>
                  <strong>Entry #14 (Protection Fault → <code>kernel_fault_handler()</code>):</strong> Triggered
                  synchronously by CPU hardware when an instruction touches unmapped memory (such as <code>NULL</code>)
                  or kernel RAM, stopping the bad access before a single byte changes.
                </li>
                <li>
                  <strong>Entry #32 (Timer IRQ / Interrupt Request → <code>kernel_timer_preempt()</code>):</strong>{' '}
                  Triggered asynchronously by an external hardware countdown signal (<code>IRQ</code>) so the kernel can
                  forcibly preempt an app and run the scheduler.
                </li>
              </ul>
              <p>
                On any of those entries, CPU hardware atomically saves <code>PC</code>, <code>SP</code>, and flags,
                flips the Mode Flag to Kernel Mode, and jumps strictly to the table-indexed handler.
              </p>
              <Callout kind="invariant" title="What “Saving Registers” Really Means">
                Whenever the OS pauses Program A to run Program B (or handle a trap), it copies Program A’s live CPU
                registers (<code>PC</code>, <code>SP</code>, and <code>R0…R15</code>) into a small kernel struct in
                RAM. Restoring those exact registers later lets Program A resume seamlessly on the very next instruction.
              </Callout>
            </>
          ),
        },
        {
          id: 'three-ways-into-kernel',
          title: 'The Only Three Ways Into Kernel Mode',
          subtitle: 'Every User → Kernel transition falls into two hardware families: Synchronous (caused by the current instruction) or Asynchronous (external hardware).',
          tag: 'Core Mechanism',
          fragments: 2,
          takeaway: 'Synchronous traps (System Calls & Protection Faults) come from the running instruction; Asynchronous Hardware Interrupts let the OS preempt even infinite loops.',
          visual: (
            <div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)',
                  gap: '0.75rem',
                  alignItems: 'stretch',
                }}
              >
                {/* Synchronous Group */}
                <div
                  style={{
                    border: '1px solid var(--accent-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.55rem',
                    background: 'var(--bg-subtle)',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      color: 'var(--accent)',
                      marginBottom: '0.45rem',
                    }}
                  >
                    Synchronous Transitions (Caused by the Current Instruction)
                  </div>
                  <div className="lab-grid-2">
                    <Fragment index={0} focusMode="highlight">
                      <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                        <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                          1. System Call (Intentional)
                        </div>
                        <p style={{ margin: '0 0 0.4rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                          A program explicitly asks the OS to perform a privileged job — opening a file, reading disk,
                          or sending network packets.
                        </p>
                        <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                          open(), read(), write()
                        </div>
                      </div>
                    </Fragment>

                    <Fragment index={1} focusMode="highlight">
                      <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                        <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                          2. Fault / Exception (Accidental)
                        </div>
                        <p style={{ margin: '0 0 0.4rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                          An instruction breaks a rule — e.g., a <strong>Protection Fault</strong> (touching unmapped{' '}
                          <code>NULL</code> or kernel RAM), divide-by-zero, or a Kernel-only opcode.
                        </p>
                        <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                          Hardware aborts &amp; traps to OS
                        </div>
                      </div>
                    </Fragment>
                  </div>
                </div>

                {/* Asynchronous Group */}
                <div
                  style={{
                    border: '1px solid var(--warn-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '0.55rem',
                    background: 'var(--bg-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      color: 'var(--warn)',
                      marginBottom: '0.45rem',
                    }}
                  >
                    Asynchronous (External HW)
                  </div>
                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                      <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                        3. Hardware Interrupt
                      </div>
                      <p style={{ margin: '0 0 0.4rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                        An external signal — a countdown <strong>Timer Interrupt</strong> every few ms, or a disk/NIC
                        finishing I/O — pauses the program mid-flight.
                      </p>
                      <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                        Unrelated to current line!
                      </div>
                    </div>
                  </Fragment>
                </div>
              </div>

              {/* Cooperative vs Preemptive strip */}
              <div
                style={{
                  marginTop: '0.6rem',
                  padding: '0.48rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--warn-soft)',
                  border: '1px solid var(--warn-border)',
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--warn)' }}>Cooperative vs. Preemptive Multitasking:</strong>{' '}
                Old cooperative OSes waited for apps to yield voluntarily (one infinite loop froze the machine). Modern
                OSes use asynchronous Timer Interrupts for <strong>preemption</strong> — forcibly pausing a running
                program and switching the CPU to another.
              </div>
            </div>
          ),
          terms: ['System Call', 'Protection Fault', 'Synchronous Trap', 'Asynchronous Interrupt', 'Timer Interrupt', 'Preemption'],
          notes: (
            <>
              <p>
                Grouping kernel entries into <strong>Synchronous</strong> vs. <strong>Asynchronous</strong> sharpens
                your debugging intuition:
              </p>
              <ul>
                <li>
                  <strong>Synchronous (System Call or Fault):</strong> Always happens at a reproducible instruction in
                  the running program. A <strong>Protection Fault</strong> (like dereferencing <code>NULL</code> at
                  address <code>0</code> or writing to kernel RAM) is caught by CPU memory hardware before a single
                  forbidden byte is modified.
                </li>
                <li>
                  <strong>Asynchronous (Hardware Interrupt):</strong> Fires on an external hardware clock or I/O
                  completion wire, completely independent of what line of code happens to be executing. Because a
                  buggy <code>while (true) &#123;&#125;</code> never makes a System Call and triggers no Protection
                  Fault, only an asynchronous <strong>Timer Interrupt</strong> enables{' '}
                  <strong>preemption</strong> — forcibly taking back the CPU.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'function-call-vs-syscall',
          title: 'Function Call vs. System Call: What Actually Happens When You Call read()',
          subtitle: 'Calling read() in C, Go, or Python is NOT itself the hardware trap — a user-space library wrapper prepares CPU registers and fires the trap instruction.',
          tag: 'Mechanism Bridge',
          takeaway: 'read() crosses User → Kernel via libc wrapper → syscall/svc trap → Trap Table → kernel handler → sysret; this fast-path + hardware-gate model is Limited Direct Execution (LDE).',
          visual: <SyscallPipelineSvg />,
          terms: ['libc', 'syscall instruction', 'Limited Direct Execution', 'LDE', 'file descriptor'],
          notes: (
            <>
              <p>
                A very common misconception is that typing <code>read(fd, buf, 4096)</code> directly invokes a magic
                CPU opcode. In reality:
              </p>
              <ol>
                <li>
                  Your code makes an ordinary User Mode function call into the C standard library (<code>libc</code>,
                  or the Go runtime’s syscall package).
                </li>
                <li>
                  That wrapper places the <strong>syscall number</strong> (for example, <code>0</code> for{' '}
                  <code>read</code> on Linux x86-64) and arguments — <code>fd</code> (an integer file descriptor
                  handle returned earlier by <code>open()</code>), <code>buf</code> (the destination address in your
                  RAM), and <code>4096</code> (byte count, one 4 KiB page) — into designated CPU registers.
                </li>
                <li>
                  The wrapper executes one special trap instruction (<code>syscall</code> on x86-64, <code>svc</code>{' '}
                  on ARM64). CPU hardware saves <code>PC</code>, switches to Kernel Mode, and jumps to the Trap Table’s
                  syscall entry point.
                </li>
                <li>
                  After the kernel finishes, it executes <code>sysret</code> (x86-64) or <code>eret</code> (ARM64) to
                  drop back to User Mode and resume your program on the very next instruction.
                </li>
              </ol>
              <Callout kind="invariant" title="Why It’s Called Limited Direct Execution (LDE)">
                An OS wants both <strong>performance</strong> (run normal app loops directly on the CPU with zero OS
                overhead) and <strong>control</strong> (never let an app bypass hardware rules). Running user code
                natively in User Mode while gating privileged ops, faults, and timer ticks through the Trap Table is
                known in OS literature (Arpaci-Dusseau, <em>OSTEP</em>) as <strong>Limited Direct Execution</strong>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Operating Systems: Three Easy Pieces (OSTEP), Ch. 6: Mechanism — Limited Direct Execution',
              authors: 'Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau',
              note: 'Canonical explanation of LDE, trap tables, and timer-driven preemption.',
            },
          ],
        },
        {
          id: 'lde-simulator-slide',
          title: 'Interactive Lab: Watch User Mode ↔ Kernel Mode in Action',
          subtitle: 'Try all 4 scenarios and step through how the CPU switches control between Program A, Hardware, and the OS Kernel.',
          tag: 'Interactive Lab',
          takeaway: 'Limited Direct Execution = native CPU speed in User Mode + unconditional safety via System Calls, Faults, and Timer Interrupts.',
          visual: <LimitedDirectExecutionLab />,
          terms: ['Limited Direct Execution', 'LDE'],
          notes: (
            <>
              <p>
                Click through all four scenarios in the simulator above:
              </p>
              <ol>
                <li>
                  <strong>Normal Program Code:</strong> Notice the OS isn’t even running! Hardware silently
                  verifies memory bounds at full speed.
                </li>
                <li>
                  <strong>System Call:</strong> Program A cannot talk to the disk directly, so it calls{' '}
                  <code>libc</code>’s <code>read()</code> wrapper, crosses the Trap Table gate into Kernel Mode, and
                  returns with the file’s bytes.
                </li>
                <li>
                  <strong>Infinite Loop:</strong> Even though Program A never calls the OS, the asynchronous hardware
                  timer interrupt forcibly preempts Program A, saves its registers, and runs Program B.
                </li>
                <li>
                  <strong>Illegal Memory Access:</strong> Hardware blocks the bad write <em>before</em> RAM is
                  corrupted (a Protection Fault), and the OS terminates only Program A with a segmentation fault.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'production-mode-observability',
          title: 'Production Lens: Seeing User ↔ Kernel Crossings in Real Systems',
          subtitle: 'User Mode vs. Kernel Mode is not academic theory — it shows up every day in top, mpstat, strace, and cloud VM latency.',
          tag: 'Staff+ Production',
          fragments: 1,
          takeaway: 'High %sy CPU means excessive Kernel crossings (check strace -c); post-Spectre/Meltdown KPTI mitigations made every syscall boundary meaningfully costlier.',
          visual: (
            <div>
              <ProductionModeObservabilitySvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Inspecting Crossings with strace -c
                    </div>
                    <div
                      className="mono"
                      style={{
                        padding: '0.45rem 0.55rem',
                        background: 'var(--bg-code)',
                        borderRadius: 6,
                        fontSize: '0.73rem',
                        lineHeight: 1.5,
                        marginBottom: '0.4rem',
                        overflowX: 'auto',
                      }}
                    >
                      <div>% time  usecs/call    calls  syscall</div>
                      <div> 62.4%           3  1048576  write   ← unbuffered!</div>
                      <div> 24.1%          18    12040  futex   ← lock wait</div>
                      <div> 13.5%          41     2800  epoll_wait</div>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                      When <code>top</code> shows a sudden <strong>%sy</strong> spike, <code>strace -c</code> (or
                      low-overhead kernel tracing in Ch 11) exposes which syscall is hammering the boundary — e.g.,{' '}
                      <code>write</code> (I/O), <code>futex</code> (lock wait), or <code>epoll_wait</code> (Linux
                      syscall waiting for ready network/I/O file descriptors).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Modern Syscalls Got Slower (Spectre / Meltdown &amp; KPTI)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        Historically, Linux kept kernel addresses mapped (hidden by privilege bits) during User Mode so
                        syscalls cost only ~50–100 ns.
                      </li>
                      <li>
                        <strong>Meltdown (2018)</strong> leaked kernel memory via speculative CPU execution, forcing{' '}
                        <strong>KPTI</strong> (Kernel Page Table Isolation) to switch address maps on every entry/exit.
                      </li>
                      <li>
                        On cloud VMs, mitigations + virtualization push syscall overhead to <strong>~200–500+ ns</strong> —
                        making syscall batching even more critical.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['%us', '%sy', '%hi', '%wa', 'strace', 'KPTI', 'Meltdown', 'Spectre'],
          notes: (
            <>
              <p>
                Whenever a production service saturates CPU, the very first diagnostic split in <code>top</code> or{' '}
                <code>mpstat -P ALL 1</code> is <strong>%us vs. %sy</strong>:
              </p>
              <ul>
                <li>
                  <strong>High %us (User Mode):</strong> Your application logic (JSON parsing, TLS crypto, regexes,
                  tight loops, GC) is burning CPU. Profile user stacks.
                </li>
                <li>
                  <strong>High %sy (Kernel Mode):</strong> Your process is crossing the Trap Table too often or doing
                  heavy kernel work — classic culprits are unbuffered 1-byte I/O, excessive lock contention
                  (<code>futex</code>), rapid process/thread spawning, or minor page faults.
                </li>
                <li>
                  <strong>High %hi / %si (Interrupts):</strong> Hardware or soft-interrupt load (e.g., high packet-per-second
                  network traffic). <strong>%wa (I/O Wait)</strong> means CPUs are idle while runnable work is blocked on disk.
                </li>
              </ul>
              <Callout kind="pitfall" title="Never Leave strace Attached to Latency-Sensitive Production Traffic">
                Classic <code>strace</code> stops the target process <em>twice per syscall</em> (entry and exit) via
                the <code>ptrace</code> debugging interface, which can slow a syscall-heavy service by 10×–50×! Use{' '}
                <code>strace</code> in staging or briefly on cold processes, and prefer low-overhead kernel tracers
                (like <code>perf</code> or eBPF-based tools covered in Chapter 11) in live production.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Meltdown: Reading Kernel Memory from User Space',
              authors: 'Moritz Lipp et al.',
              venue: 'USENIX Security',
              year: 2018,
              note: 'Motivated Kernel Page Table Isolation (KPTI), increasing User↔Kernel boundary cost.',
            },
            {
              label: 'Spectre Attacks: Exploiting Speculative Execution',
              authors: 'Paul Kocher et al.',
              venue: 'IEEE S&P',
              year: 2019,
            },
            {
              label: 'Systems Performance: Enterprise and the Cloud (2nd ed.)',
              authors: 'Brendan Gregg',
              year: 2020,
              note: 'Production guide to %us/%sy/%wa/%hi CPU breakdown and syscall tracing.',
            },
          ],
        },
        {
          id: 'kernel-entry-check',
          title: 'Quick Check: Which Doorway Enters the Kernel?',
          subtitle: 'Test your mental model of synchronous vs. asynchronous User → Kernel transitions.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A buggy video game gets stuck in an infinite loop (while (true) {}) and never calls any OS function. Yet you can still move your mouse and open Task Manager to close it."
              prompt="Which hardware mechanism allowed the OS to regain control of the CPU from the frozen game?"
              options={[
                {
                  id: 'a',
                  label: 'A System Call made automatically by the compiler',
                  detail: 'Compilers insert hidden OS calls inside every while loop',
                },
                {
                  id: 'b',
                  label: 'A Hardware Timer Interrupt firing asynchronously',
                  detail: 'The hardware countdown clock preempted the game and switched the CPU to Kernel Mode',
                },
                {
                  id: 'c',
                  label: 'A Protection Fault caused by running a loop too many times',
                  detail: 'CPUs count loop iterations and fault after 1 million cycles',
                },
                {
                  id: 'd',
                  label: 'The game voluntarily yielded when it noticed the mouse moved',
                  detail: 'User programs cooperate politely on input events',
                },
              ]}
              correctId="b"
              explanation="An infinite loop of valid User Mode instructions breaks no memory rules (no Protection Fault) and asks the OS for nothing (no System Call). Only an asynchronous Hardware Timer Interrupt — armed by the kernel before handing over the CPU — guarantees the OS can forcibly preempt the loop and take back control."
            />
          ),
          terms: ['Timer Interrupt', 'preemption'],
          notes: (
            <p>
              An infinite loop of valid instructions inside User Mode neither calls the OS (no System Call) nor
              violates memory bounds (no Protection Fault), so software alone would keep the CPU trapped forever.
              Instead, the kernel arms an external hardware countdown clock at boot, whose asynchronous Timer
              Interrupt (IRQ) forces the CPU through the Trap Table into Kernel Mode regardless of what user code is
              doing. That hardware-enforced preemption is the foundation of fair CPU sharing and responsive systems,
              which we explore next in Chapters 2 and 3.
            </p>
          ),
        },
      ],
    },
  ],
};
