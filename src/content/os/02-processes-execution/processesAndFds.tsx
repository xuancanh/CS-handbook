import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, SequenceDiagram } from '@/primitives';
import { FdTableLab } from './labs/FdTableLab';

function AddressSpaceLayoutSvg() {
  return (
    <svg
      viewBox="0 0 800 315"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Linux x86-64 process virtual address space layout from NULL guard page through text, data, heap, mmap, stack, and kernel space"
    >
      <defs>
        <marker id="asArrowUp" viewBox="0 0 10 10" refX="5" refY="1" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 9 L 5 1 L 9 9 z" fill="var(--ok)" />
        </marker>
        <marker id="asArrowDown" viewBox="0 0 10 10" refX="5" refY="9" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 5 9 L 9 1 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* High Address Label */}
      <text x="152" y="18" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        0xffff_ffff_ffff_ffff
      </text>
      <text x="152" y="302" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        0x0000_0000_0000_0000
      </text>

      {/* Kernel Space */}
      <rect x="165" y="10" width="290" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="310" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        Kernel Space (Ring 0 Only — Forbidden to User)
      </text>
      <text x="470" y="32" fontSize="11" fill="var(--text-muted)">
        OS kernel code, page tables, task_structs
      </text>

      {/* User/Kernel Split Line */}
      <line x1="158" y1="52" x2="462" y2="52" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="152" y="56" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        0x0000_7fff_ffff_ffff
      </text>

      {/* User Stack */}
      <rect x="165" y="60" width="290" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="310" y="82" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        User Stack (RW, Non-Exec) — grows down ↓
      </text>
      <text x="470" y="82" fontSize="11" fill="var(--text-muted)">
        Call frames, local vars, argv/envp
      </text>

      {/* Down arrow */}
      <line x1="310" y1="98" x2="310" y2="115" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#asArrowDown)" />

      {/* Mmap & Shared Libs */}
      <rect x="165" y="122" width="290" height="34" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="310" y="143" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        mmap Region &amp; Shared Libs (libc.so, vDSO)
      </text>
      <text x="470" y="143" fontSize="11" fill="var(--text-muted)">
        Mapped files, thread stacks, fast kernel clock page
      </text>

      {/* Sparse gap */}
      <text x="310" y="172" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        ⋯ huge unmapped virtual gap (0 bytes of physical RAM) ⋯
      </text>

      {/* Up arrow */}
      <line x1="310" y1="196" x2="310" y2="180" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#asArrowUp)" />

      {/* Heap */}
      <rect x="165" y="198" width="290" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="310" y="218" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Heap (RW, Non-Exec) — grows up ↑ (brk)
      </text>
      <text x="470" y="218" fontSize="11" fill="var(--text-muted)">
        Dynamic allocations (malloc, new, Box)
      </text>

      {/* BSS + Data */}
      <rect x="165" y="236" width="290" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="310" y="252" textAnchor="middle" fontSize="11" fontWeight="650" fill="var(--warn)">
        .bss (zero globals) + .data (init globals) [RW, NX]
      </text>
      <text x="470" y="252" fontSize="11" fill="var(--text-muted)">
        Static &amp; global variables from ELF binary
      </text>

      {/* Text + Rodata */}
      <rect x="165" y="264" width="290" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="310" y="280" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        .text (Machine Code, RX) + .rodata (Constants, RO)
      </text>
      <text x="470" y="280" fontSize="11" fill="var(--text-muted)">
        Executable instructions &amp; string literals
      </text>

      {/* NULL Guard */}
      <rect x="165" y="292" width="290" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="310" y="305" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Unmapped NULL Guard Region (traps *NULL → SIGSEGV)
      </text>
    </svg>
  );
}

function TaskStructDiagramSvg() {
  return (
    <svg
      viewBox="0 0 780 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Linux task_struct Process Control Block pointing to execution state, mm_struct, files_struct, cred, and signal_struct"
    >
      {/* Central task_struct */}
      <rect x="20" y="34" width="225" height="170" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="132" y="58" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        struct task_struct
      </text>
      <text x="132" y="75" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Process Control Block (PCB)
      </text>
      <line x1="34" y1="84" x2="231" y2="84" stroke="var(--accent-border)" />
      <text x="36" y="103" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">pid / tgid, __state</text>
      <text x="36" y="122" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">*stack, thread_struct</text>
      <text x="36" y="141" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">*mm (mm_struct)</text>
      <text x="36" y="160" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">*files (files_struct)</text>
      <text x="36" y="179" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">*cred, *signal, *parent</text>

      {/* Connector lines */}
      <line x1="245" y1="75" x2="318" y2="38" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="245" y1="115" x2="318" y2="92" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="245" y1="141" x2="318" y2="146" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="245" y1="172" x2="318" y2="200" stroke="var(--border-strong)" strokeWidth="1.6" />

      {/* Right-hand subsystem cards */}
      <rect x="320" y="14" width="440" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="336" y="34" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        1. CPU Execution Context (Virtual CPU)
      </text>
      <text x="336" y="51" fontSize="10" fill="var(--text-muted)">
        16 KiB Ring-0 Kernel Stack (*stack), saved CPU/vector regs, state
      </text>

      <rect x="320" y="69" width="440" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="336" y="89" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. Memory Descriptor — struct mm_struct (Virtual Memory)
      </text>
      <text x="336" y="106" fontSize="10" fill="var(--text-muted)">
        Page-table root (pgd, Ch 4), memory areas (VMAs), heap break, RSS
      </text>

      <rect x="320" y="124" width="440" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="336" y="144" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        3. Open File Table — struct files_struct (Files &amp; IPC)
      </text>
      <text x="336" y="161" fontSize="10" fill="var(--text-muted)">
        Maps integer FDs (0, 1, 2, 3…) → kernel struct file (files, pipes)
      </text>

      <rect x="320" y="179" width="440" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="336" y="199" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        4. Identity, Hierarchy &amp; Signals
      </text>
      <text x="336" y="216" fontSize="10" fill="var(--text-muted)">
        User/group creds (*cred), parent/children, container *nsproxy, signals
      </text>
    </svg>
  );
}

function ForkExecLifecycleSvg() {
  return (
    <svg
      viewBox="0 0 820 262"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Visual lifecycle of fork() creating a Copy-on-Write child process, optional FD redirection, and execve() loading a new executable into the same PID"
    >
      <defs>
        <marker id="feBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="feGreen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="fePurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Step 1: Parent */}
      <rect x="14" y="16" width="186" height="228" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="107" y="37" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. Shell (PID 1000)
      </text>
      <rect x="28" y="48" width="158" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="107" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        /bin/bash · .text
      </text>
      <rect x="28" y="88" width="158" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="107" y="104" textAnchor="middle" fontSize="9.8" fontWeight="650" fill="var(--ok)">
        Heap + Stack (RW)
      </text>
      <text x="107" y="118" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Physical RAM pages P1..P8
      </text>
      <rect x="28" y="134" width="158" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="107" y="155" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        FD 0,1,2 → tty
      </text>
      <rect x="28" y="180" width="158" height="48" rx="6" fill="var(--bg-code)" stroke="var(--accent-border)" />
      <text x="107" y="198" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        pid = fork();
      </text>
      <text x="107" y="216" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Returns 1001 in Parent
      </text>

      {/* Arrow 1 -> 2 */}
      <line x1="200" y1="126" x2="238" y2="126" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#feBlue)" />
      <text x="219" y="117" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">fork()</text>

      {/* Step 2: Child after fork() (COW) */}
      <rect x="244" y="16" width="240" height="228" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="364" y="37" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        2. Child Cloned (PID 1001)
      </text>
      <rect x="258" y="48" width="212" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="364" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Same /bin/bash · returns 0
      </text>
      <rect x="258" y="88" width="212" height="48" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="364" y="105" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Copy-on-Write (COW) Pages
      </text>
      <text x="364" y="119" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Shares P1..P8 marked Read-Only!
      </text>
      <text x="364" y="131" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Copied lazily ONLY if Parent or Child writes
      </text>
      <rect x="258" y="144" width="212" height="86" rx="6" fill="var(--bg-code)" stroke="var(--purple-border)" />
      <text x="270" y="162" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        /* Customization window! */
      </text>
      <text x="270" y="178" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        fd = open(&quot;out.txt&quot;, ...);
      </text>
      <text x="270" y="194" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        dup2(fd, 1); // redirect stdout
      </text>
      <text x="270" y="210" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        execve(&quot;/bin/ls&quot;, argv, env);
      </text>

      {/* Arrow 2 -> 3 */}
      <line x1="484" y1="126" x2="532" y2="126" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#feGreen)" />
      <text x="508" y="117" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">execve()</text>

      {/* Step 3: Child after execve() */}
      <rect x="538" y="16" width="268" height="228" rx="10" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="672" y="37" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        3. New Image, SAME PID 1001
      </text>
      <rect x="552" y="48" width="240" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="672" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        /bin/ls loaded (.text / .data)
      </text>
      <text x="672" y="78" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Old bash RAM wiped; RIP → _start entry
      </text>
      <rect x="552" y="92" width="240" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="672" y="109" textAnchor="middle" fontSize="9.8" fontWeight="650" fill="var(--text)">
        Fresh Empty Heap + Fresh Stack
      </text>
      <text x="672" y="123" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Initialized with new argv / envp
      </text>
      <rect x="552" y="138" width="240" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="672" y="155" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        Open FDs Survive (unless FD_CLOEXEC!)
      </text>
      <text x="672" y="171" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        FD 1 → out.txt (ls writes here!)
      </text>
      <rect x="552" y="190" width="240" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="672" y="207" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Never returns on success!
      </text>
      <text x="672" y="221" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Parent waits via waitpid(1001) (Section 2.2.1)
      </text>
    </svg>
  );
}

function FdThreeLayersIntroSvg() {
  return (
    <svg
      viewBox="0 0 820 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Linux 3-level file descriptor architecture: Per-process FD table (0 stdin, 1 stdout, 2 stderr, 3+), Kernel Open File Description storing f_pos and flags, and VFS Inode storing file size and data blocks"
    >
      <defs>
        <marker id="fdArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="fdArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Level 1 */}
      <rect x="14" y="12" width="240" height="224" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="134" y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. Per-Process FD Table
      </text>
      <text x="134" y="47" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        task-&gt;files (files_struct)
      </text>
      {[
        { fd: 'fd 0', desc: 'stdin (keyboard / pipe)', y: 58, tone: 'var(--text-muted)' },
        { fd: 'fd 1', desc: 'stdout (terminal / log)', y: 92, tone: 'var(--text-muted)' },
        { fd: 'fd 2', desc: 'stderr (error stream)', y: 126, tone: 'var(--text-muted)' },
        { fd: 'fd 3', desc: 'data.log [FD_CLOEXEC?]', y: 160, tone: 'var(--accent)' },
      ].map((row) => (
        <g key={row.fd}>
          <rect x="28" y={row.y} width="212" height="27" rx="5" fill="var(--bg-elevated)" stroke={row.fd === 'fd 3' ? 'var(--accent)' : 'var(--border-strong)'} />
          <text x="38" y={row.y + 17} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={row.tone}>
            {row.fd}
          </text>
          <text x="232" y={row.y + 17} textAnchor="end" fontSize="8.8" fill="var(--text-secondary)">
            {row.desc}
          </text>
        </g>
      ))}
      <text x="134" y="206" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Integer handle + FD_CLOEXEC flag
      </text>
      <text x="134" y="221" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Bad/closed FD → EBADF error
      </text>

      {/* Arrow 1->2 */}
      <line x1="254" y1="173" x2="294" y2="124" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fdArr)" />

      {/* Level 2 */}
      <rect x="298" y="12" width="246" height="224" rx="10" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="421" y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        2. Open File Description (OFD)
      </text>
      <text x="421" y="47" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Kernel struct file (Middle Layer!)
      </text>
      <rect x="312" y="60" width="218" height="110" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="324" y="80" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        f_pos    = byte cursor (0..4096)
      </text>
      <text x="324" y="100" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        f_flags  = O_RDWR | O_APPEND
      </text>
      <text x="324" y="116" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;| O_NONBLOCK
      </text>
      <text x="324" y="138" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        f_count  = # of FDs pointing here
      </text>
      <text x="324" y="158" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        f_inode  → struct inode *
      </text>
      <text x="421" y="192" textAnchor="middle" fontSize="8.9" fontWeight="650" fill="var(--purple)">
        Why this layer exists:
      </text>
      <text x="421" y="207" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        fork() / dup2() share ONE OFD (shared f_pos)
      </text>
      <text x="421" y="221" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Independent open() makes a NEW OFD!
      </text>

      {/* Arrow 2->3 */}
      <line x1="544" y1="124" x2="584" y2="124" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fdArrOk)" />

      {/* Level 3 */}
      <rect x="588" y="12" width="218" height="224" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="697" y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        3. VFS Inode (Kernel)
      </text>
      <text x="697" y="47" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        struct inode (1 per file on disk)
      </text>
      <rect x="602" y="60" width="190" height="110" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="614" y="82" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Inode #48291 (data.log)
      </text>
      <text x="614" y="102" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        i_size  = 4096 bytes
      </text>
      <text x="614" y="120" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        i_mode  = -rw-r--r--
      </text>
      <text x="614" y="138" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        i_count = open kernel refs
      </text>
      <text x="614" y="156" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Disk blocks / Page Cache
      </text>
      <text x="697" y="192" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        VFS = Virtual File System
      </text>
      <text x="697" y="207" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Unifies files, pipes, sockets
      </text>
      <text x="697" y="221" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        under read() / write() / close()
      </text>
    </svg>
  );
}

function ProcessVsThreadSvg() {
  return (
    <svg
      viewBox="0 0 820 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of two separate Processes with isolated address spaces and FD tables versus two Threads inside one Process sharing memory and FDs with private stacks and registers"
    >
      {/* Left: Two Processes */}
      <rect x="12" y="10" width="384" height="226" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="204" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        Two Processes (Strong Isolation)
      </text>

      {/* Proc A */}
      <rect x="26" y="44" width="170" height="178" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="111" y="63" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Process A (PID 100)</text>
      <rect x="38" y="72" width="146" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="111" y="92" textAnchor="middle" fontSize="9.2" fill="var(--text)">Private Code · Globals · Heap</text>
      <rect x="38" y="110" width="146" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="111" y="128" textAnchor="middle" fontSize="9.2" fill="var(--text)">Private FD Table</text>
      <rect x="38" y="144" width="146" height="66" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="111" y="164" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">Private Execution State</text>
      <text x="111" y="180" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">User Stack + Kernel Stack</text>
      <text x="111" y="196" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">RIP, RSP, Registers</text>

      {/* Proc B */}
      <rect x="212" y="44" width="170" height="178" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="297" y="63" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Process B (PID 200)</text>
      <rect x="224" y="72" width="146" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="297" y="92" textAnchor="middle" fontSize="9.2" fill="var(--text)">Private Code · Globals · Heap</text>
      <rect x="224" y="110" width="146" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="297" y="128" textAnchor="middle" fontSize="9.2" fill="var(--text)">Private FD Table</text>
      <rect x="224" y="144" width="146" height="66" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="297" y="164" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">Private Execution State</text>
      <text x="297" y="180" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">User Stack + Kernel Stack</text>
      <text x="297" y="196" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">RIP, RSP, Registers</text>

      {/* Right: One Process, Two Threads */}
      <rect x="424" y="10" width="384" height="226" rx="10" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="616" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">
        One Process, Two Threads (Shared Memory)
      </text>

      {/* Shared container */}
      <rect x="440" y="44" width="352" height="68" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="616" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        SHARED by All Threads in PID 300
      </text>
      <text x="616" y="83" textAnchor="middle" fontSize="9.4" fill="var(--text)">
        Virtual Address Space (.text · .data/.bss · Heap) + Open FD Table + PID
      </text>
      <text x="616" y="100" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Fast shared-RAM communication, but a crash or wild pointer kills the whole process!
      </text>

      {/* Thread 1 */}
      <rect x="440" y="122" width="168" height="100" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="524" y="142" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">Thread 1 (TID 300)</text>
      <text x="524" y="162" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">Private User Stack #1</text>
      <text x="524" y="180" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">Private Kernel Stack #1</text>
      <text x="524" y="198" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Own RIP, RSP, Regs, TLS</text>

      {/* Thread 2 */}
      <rect x="624" y="122" width="168" height="100" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="708" y="142" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">Thread 2 (TID 301)</text>
      <text x="708" y="162" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">Private User Stack #2</text>
      <text x="708" y="180" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">Private Kernel Stack #2</text>
      <text x="708" y="198" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Own RIP, RSP, Regs, TLS</text>
    </svg>
  );
}

export const processesAndFdsTopic: Topic = {
  id: 'processes-and-fds',
  number: '2.1',
  title: 'Processes, Creation & File Descriptors',
  summary:
    'Turn Chapter 1’s three illusions into concrete kernel machinery: program vs. process, address-space layout, fork/exec/clone3/posix_spawn, the 3-level file descriptor model, thread groups, and pidfd.',
  status: 'ready',
  sections: [
    {
      id: 'program-process-and-pcb',
      number: '2.1.1',
      title: 'Program vs. Process, Address Space & struct task_struct',
      depth: 'concept',
      summary:
        'Distinguish a passive executable file on disk from a live OS process, inspect its virtual memory layout, and map the kernel’s Process Control Block.',
      prerequisites: ['Chapter 1 (CPU, RAM, Disk, User/Kernel Mode, System Calls)'],
      terms: ['program', 'process', 'ELF', 'address space', 'text segment', 'heap', 'stack', 'PCB', 'task_struct'],
      slides: [
        {
          id: 'program-vs-process',
          title: 'Program (Passive Blueprint) vs. Process (Live Execution)',
          subtitle: 'One executable file on disk can spawn dozens of completely isolated running instances.',
          tag: 'Core Abstraction',
          fragments: 1,
          takeaway: 'A program is inert bytes on disk; a process is the OS’s active container combining a Virtual CPU, a private Address Space, and a table of open I/O descriptors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--ok)',
                  padding: '0.55rem 0.78rem',
                  fontSize: '0.81rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>Everyday Intuition &amp; Worked Example:</strong> Think of a{' '}
                <strong>program</strong> as a printed recipe sitting on a shelf, and a <strong>process</strong> as a
                live kitchen actively cooking from it. Launch the exact same binary file{' '}
                <code>/usr/local/bin/counter</code> twice in two terminals and the OS creates two isolated processes:
                <strong> Process A (PID 4100)</strong> keeps <code>count = 7</code> in its private RAM while{' '}
                <strong>Process B (PID 4101)</strong> keeps <code>count = 99</code> at its own separate memory —
                even though both read the identical inert file on disk.
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--text-muted)', height: '100%' }}>
                    <div className="panel-box-title">Program (Static File on Disk)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      <li>An immutable <strong>executable file</strong> (Linux uses <strong>ELF</strong> — Executable &amp; Linkable Format, Topic 2.4), e.g., <code>/usr/bin/python3</code>.</li>
                      <li>Stores compiled CPU instructions (<code>.text</code>), read-only constants like string literals (<code>.rodata</code>), and starting values for global variables (<code>.data</code>).</li>
                      <li>Has <strong>no CPU registers</strong>, no live call stack, no dynamic heap, and no open files or network sockets.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Process (Active OS Abstraction)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Execution state:</strong> 64-bit <code>RIP</code> (Instruction Pointer — address of the next CPU instruction), <code>RSP</code> (Stack Pointer — top of the call stack), and CPU registers.</li>
                      <li><strong>Private address space:</strong> Code, globals, dynamic heap, shared libraries, and call stack isolated from other processes.</li>
                      <li><strong>Kernel resources:</strong> Open file descriptors (files, pipes, sockets), Process ID (<code>PID</code>), user credentials, and handlers for OS <strong>signals</strong> (lightweight kernel notifications like <code>SIGTERM</code> or <code>SIGSEGV</code>, Topic 2.2.4).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['program', 'process', 'ELF', 'execution state', 'address space'],
          notes: (
            <>
              <p>
                In Chapter 1, we saw the three core illusions an OS builds over bare hardware: a{' '}
                <strong>Virtual CPU</strong>, <strong>Virtual Memory</strong>, and <strong>Files</strong>. A{' '}
                <strong>Process</strong> is the exact kernel abstraction that bundles all three illusions into a
                single unit of protection and resource ownership.
              </p>
              <p>
                If you open two terminals and run <code>python3</code> in both, both processes execute the exact
                same read-only machine code from <code>/usr/bin/python3</code> on disk (and the OS even shares the
                same physical RAM pages for that read-only code!), yet each process gets its own private stack,
                heap, instruction pointer, and open file descriptors. Crashing one cannot corrupt the other.
              </p>
              <Callout kind="invariant" title="Process = Protection Boundary">
                Two processes never share writable memory unless they explicitly ask the kernel to map a shared
                region. By default, every pointer dereference in Process A is confined strictly inside Process A’s
                address space by CPU hardware.
              </Callout>
            </>
          ),
        },
        {
          id: 'address-space-layout',
          title: 'Anatomy of a Process Address Space',
          subtitle: 'How Linux lays out a 64-bit process’s memory regions from 0x0 up to the kernel boundary.',
          tag: 'Memory Model',
          takeaway: 'Code (.text) is Read+Execute (never Writable); Data, Heap, and Stack are Read+Write with NX (Non-Executable) — enforcing W^X (Write XOR Execute) hardware protection.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <AddressSpaceLayoutSvg />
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
                <strong style={{ color: 'var(--accent)' }}>Key Terms on Canvas:</strong>{' '}
                <strong>Ring 0</strong> = privileged OS Kernel Mode; <strong>page tables</strong> = hardware-walked
                virtual-to-physical RAM maps; <strong><code>task_struct</code></strong> = Linux’s per-process kernel
                record (next slide); <strong><code>argv/envp</code></strong> = startup CLI arguments &amp; environment
                variables; <strong><code>brk</code></strong> = syscall moving the heap’s top boundary;{' '}
                <strong><code>.bss</code></strong> = zero-initialized globals (0 bytes on disk);{' '}
                <strong><code>libc.so</code></strong> = shared C standard library; <strong><code>vDSO</code></strong> =
                kernel-mapped fast clock/helper page avoiding syscalls; <strong><code>SIGSEGV</code></strong> =
                segmentation-fault signal raised on illegal memory access.
              </div>
            </div>
          ),
          terms: ['text segment', 'rodata', 'data', 'bss', 'heap', 'mmap', 'stack', 'W^X', 'NX', 'vDSO', 'NULL guard'],
          notes: (
            <>
              <p>
                On 64-bit x86-64 Linux, virtual addresses use 48 active bits (256 TiB total): the lower half (
                <code>0x0000_0000_0000_0000</code> through <code>0x0000_7fff_ffff_ffff</code>, 128 TiB) belongs to{' '}
                <strong>User Mode</strong>, and the upper half (<code>0xffff_8000_0000_0000</code>+) is reserved for{' '}
                <strong>Kernel Mode</strong>. Every process sees its own private layout:
              </p>
              <ul>
                <li>
                  <strong>NULL Guard Page (<code>0x0000...</code>):</strong> Intentionally left unmapped so
                  dereferencing a <code>NULL</code> pointer immediately triggers a hardware fault and the OS sends{' '}
                  <code>SIGSEGV</code> (Segmentation Fault — a POSIX <em>signal</em>, i.e., an asynchronous kernel
                  notification covered in full in Section 2.2.4).
                </li>
                <li>
                  <strong><code>.text</code> &amp; <code>.rodata</code>:</strong> Compiled machine instructions
                  (<code>R-X</code>) and read-only literals (<code>R--</code>). Enforcing <strong>W^X</strong>{' '}
                  (<em>Write XOR Execute</em> — no page is ever both writable and executable) plus{' '}
                  <strong>NX</strong> (<em>Non-Executable</em> bit on stack/heap) blocks classic shellcode injection.
                </li>
                <li>
                  <strong><code>.data</code> &amp; <code>.bss</code>:</strong> Initialized globals (loaded from
                  the binary) and zero-initialized globals (<code>.bss</code> takes zero bytes on disk; the OS maps
                  zeroed pages on demand).
                </li>
                <li>
                  <strong>Heap (<code>brk</code>/<code>sbrk</code>) &amp; <code>mmap</code> region:</strong>{' '}
                  <code>brk()</code> extends the contiguous heap upward for small dynamic allocations;{' '}
                  <code>mmap()</code> maps arbitrary memory regions, shared libraries (<code>libc.so</code>), and
                  the <strong>vDSO</strong> (<em>Virtual Dynamic Shared Object</em> — a tiny read-only page mapped
                  by the kernel so <code>clock_gettime()</code> runs in ~15 ns without a syscall trap, Section 2.4.1).
                </li>
                <li>
                  <strong>User Stack:</strong> Holds function return addresses, saved registers, and local
                  variables, growing downward from high user addresses. Exceeding the stack limit hits an
                  unmapped guard page (stack overflow → <code>SIGSEGV</code>).
                </li>
              </ul>
              <Callout kind="production" title="ASLR, PIE &amp; Incident Triage: /proc/&lt;pid&gt;/maps &amp; pmap">
                In production Linux, <strong>ASLR</strong> (Address Space Layout Randomization) randomizes the base
                addresses of the <strong>PIE</strong> (Position-Independent Executable, Section 2.4.2), heap,{' '}
                <code>mmap</code> region, and stack on every launch. Chapter 4 reveals the hardware page tables
                that leave the terabyte gap between heap and stack consuming zero physical RAM.
                <br />
                <strong>Live Triage Cheatsheet:</strong> Run <code>cat /proc/&lt;pid&gt;/maps</code> to inspect
                every exact address range, permission (<code>r-xp</code>, <code>rw-p</code>), and backing file
                (including <code>[heap]</code>, <code>[stack]</code>, <code>[vdso]</code>), or{' '}
                <code>pmap -x &lt;pid&gt;</code> to pinpoint which mapping is consuming physical RSS memory during
                a memory-leak incident!
              </Callout>
            </>
          ),
        },
        {
          id: 'task-struct-mental-model',
          title: 'The Process Control Block: Linux struct task_struct',
          subtitle: 'Inside the kernel, a process is simply a heap-allocated C struct pointing to its CPU, memory, and I/O state.',
          tag: 'Kernel Architecture',
          takeaway: 'Everything the kernel knows about a running process is reachable from one root descriptor: struct task_struct.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <TaskStructDiagramSvg />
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
                <strong style={{ color: 'var(--purple)' }}>Kernel Field Decoder:</strong>{' '}
                <strong><code>tgid</code></strong> = Thread Group ID (what user space calls <code>PID</code>);{' '}
                <strong><code>pgd</code></strong> = Page Global Directory (top-level page-table root, Ch 4);{' '}
                <strong><code>VMAs</code></strong> = Virtual Memory Areas (mapped address ranges);{' '}
                <strong><code>RSS</code></strong> = Resident Set Size (physical RAM pages currently held);{' '}
                <strong><code>*nsproxy</code></strong> = pointer to container isolation views (<em>namespaces</em> for
                PIDs, mounts, and networking).
              </div>
            </div>
          ),
          terms: ['PCB', 'task_struct', 'mm_struct', 'files_struct', 'cred', 'kernel stack'],
          notes: (
            <>
              <p>
                Textbook OS courses call the per-process metadata record the{' '}
                <strong>Process Control Block (PCB)</strong>. In Linux, that structure is{' '}
                <code>struct task_struct</code> (defined in <code>include/linux/sched.h</code>) — a large
                (~7–10 KiB depending on kernel config) kernel-memory struct allocated per runnable task.
              </p>
              <p>
                Crucially, notice how Linux <strong>decomposes</strong> a process into reference-counted
                sub-objects hanging off <code>task_struct</code>:
              </p>
              <ul>
                <li>
                  <strong><code>task-&gt;stack</code> (Kernel Stack):</strong> Every task owns a private{' '}
                  <strong>Kernel Stack</strong> in Ring-0 memory (typically 16 KiB on x86-64 Linux), completely
                  separate from its User Stack! Whenever the task traps into Kernel Mode via a syscall, page fault,
                  or timer interrupt, the CPU pivots onto this Kernel Stack so user code can never corrupt kernel
                  call frames (Section 2.2.2 walks through this stack switch in assembly).
                </li>
                <li>
                  <strong><code>task-&gt;mm</code> (<code>struct mm_struct</code>):</strong> Describes the virtual
                  address space — root page-table pointer (<code>pgd</code>, Chapter 4), list of mapped Virtual
                  Memory Areas (<code>VMAs</code>), and physical Resident Set Size (<code>RSS</code>) counters.
                  Kernel-only worker threads (<code>kworker</code>) have <code>mm == NULL</code>.
                </li>
                <li>
                  <strong><code>task-&gt;files</code> (<code>struct files_struct</code>):</strong> Maps integer file
                  descriptors (0, 1, 2, 3…) to kernel open file descriptions (files, pipes, sockets, and{' '}
                  <code>epoll</code> event monitors covered in Chapter 7).
                </li>
                <li>
                  <strong><code>pid</code>/<code>tgid</code>, <code>*cred</code> &amp; <code>*nsproxy</code>:</strong>{' '}
                  Task ID vs. Process ID (Section 2.1.3), user/group identity &amp; fine-grained Linux privileges
                  (<em>capabilities</em>), and container isolation views (<em>namespaces</em>).
                </li>
              </ul>
              <p>
                Separating <code>mm_struct</code>, <code>files_struct</code>, and <code>signal_struct</code> from{' '}
                <code>task_struct</code> is the architectural trick that makes both processes <em>and</em>{' '}
                multi-threaded programs share the exact same kernel implementation (Section 2.1.3).
              </p>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Source: include/linux/sched.h (struct task_struct)',
              authors: 'Linux Kernel Contributors',
              note: 'Canonical definition of task_struct, state fields, mm/files pointers, and thread_struct.',
            },
            {
              label: 'Operating Systems: Three Easy Pieces — Ch. 4: The Abstraction: The Process',
              authors: 'Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau',
            },
          ],
        },
        {
          id: 'check-address-space-and-pcb',
          title: 'Retrieval Check: Address Space Protections & Kernel Stack Isolation',
          subtitle: 'Verify why W^X and separate per-task kernel stacks are non-negotiable OS invariants.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You run two instances of /usr/bin/python3 simultaneously on a 64-bit Linux server. Instance A accidentally overflows a local C-extension buffer on its User Stack and tries to jump into bytes it wrote on that stack."
              prompt="Which hardware/OS protections fire, and how is Instance B (plus the kernel) affected?"
              options={[
                {
                  id: 'a',
                  label: 'Because both instances execute /usr/bin/python3, Instance A’s stack write corrupts Instance B’s heap and kernel call stack',
                  detail: 'Same executable file means shared writable address space',
                },
                {
                  id: 'b',
                  label: 'Hardware NX (W^X) traps the stack execution as SIGSEGV in Instance A; Instance B and the kernel stay completely isolated via separate mm_struct and private Ring-0 Kernel Stacks',
                  detail: 'Only read-only .text pages are shared; stacks, heaps, and Ring-0 kernel stacks are strictly isolated',
                },
                {
                  id: 'c',
                  label: 'The kernel stops the crash only if ASLR is disabled so addresses are deterministic',
                  detail: 'ASLR turns off page permissions',
                },
                {
                  id: 'd',
                  label: 'Instance A overwrites the unmapped NULL guard page at 0x0 and silently restarts main()',
                  detail: 'User stack starts at address 0x0 and grows upward',
                },
              ]}
              correctId="b"
              explanation="Two processes running the same program share read-only .text physical pages for efficiency, but each owns a completely isolated mm_struct (private stack, heap, and globals) and a private Ring-0 Kernel Stack (task->stack). Because the User Stack is mapped RW with the hardware NX (Non-Executable) bit (W^X), jumping to data on the stack immediately triggers a CPU page-protection fault → SIGSEGV, crashing only Instance A."
            />
          ),
          terms: ['W^X', 'NX', 'mm_struct', 'kernel stack', 'SIGSEGV'],
          notes: (
            <p>
              Whenever you inspect a live process with <code>cat /proc/&lt;pid&gt;/maps</code>, check the
              permission column: you should see <code>r-xp</code> for code and <code>rw-p</code> for heap,
              data, and <code>[stack]</code> — seeing <code>rwxp</code> on a stack or data region is an
              immediate security red flag!
            </p>
          ),
        },
      ],
    },
    {
      id: 'process-creation-and-fds',
      number: '2.1.2',
      title: 'Process Creation (fork/exec/clone3/posix_spawn) & File Descriptors',
      depth: 'mechanism',
      summary:
        'See how fork() and execve() work visually, why fork() hurts huge processes, why Linux uses a 3-level file descriptor architecture, and master it interactively.',
      prerequisites: ['Section 2.1.1 (Address Space & task_struct)'],
      terms: ['fork', 'execve', 'vfork', 'clone3', 'posix_spawn', 'Copy-on-Write', 'file descriptor', 'open file description', 'dup2', 'O_CLOEXEC'],
      slides: [
        {
          id: 'fork-exec-visual-lifecycle',
          title: 'How fork() and execve() Work (Visual Lifecycle)',
          subtitle: 'Why Unix split spawning a program into two small primitives — cloning first, then replacing the image.',
          tag: 'First Principles',
          takeaway: 'fork() clones the caller into a new PID sharing physical RAM via Copy-on-Write (COW); execve() replaces that address space with a new binary while preserving the PID and open FDs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <ForkExecLifecycleSvg />
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--ok)',
                  padding: '0.45rem 0.72rem',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>On-Canvas Terms:</strong>{' '}
                <strong><code>tty</code></strong> = terminal I/O device (keyboard/screen);{' '}
                <strong><code>FD_CLOEXEC</code></strong> = close-on-exec flag telling <code>execve()</code> to close
                that FD automatically; <strong><code>_start</code></strong> = the raw executable entry point where
                execution begins before C’s <code>main()</code> runs.
              </div>
            </div>
          ),
          terms: ['fork', 'execve', 'Copy-on-Write', 'dup2', 'FD_CLOEXEC', '_start'],
          notes: (
            <>
              <p>
                Unlike Windows (<code>CreateProcess()</code>), Unix splits process creation into two orthogonal
                system calls:
              </p>
              <ol>
                <li>
                  <strong><code>fork()</code> returns TWICE from one call:</strong> The kernel creates a new{' '}
                  <code>task_struct</code> (Child, PID 1001) with a clone of the Parent’s virtual address space
                  and open FD table. In the Parent, <code>fork()</code> returns the child’s PID (<code>1001</code>);
                  in the Child, <code>fork()</code> returns <code>0</code> so the two processes can take different
                  <code>if/else</code> branches.
                </li>
                <li>
                  <strong>Copy-on-Write (COW) intuition:</strong> Instead of eagerly copying megabytes of RAM on{' '}
                  <code>fork()</code>, the kernel marks both Parent’s and Child’s shared RAM pages{' '}
                  <em>read-only</em>. As long as both only read, they share the exact same physical pages! The
                  instant either writes to a page, the CPU traps to the kernel, which copies <em>only that single
                  4 KiB page</em> and resumes — making <code>fork()</code> fast for small processes.
                </li>
                <li>
                  <strong>The shell redirection superpower:</strong> Between <code>fork()</code> and{' '}
                  <code>execve()</code>, the Child runs normal code inside the shell to rewire <code>stdin</code>/
                  <code>stdout</code> (<code>dup2()</code>), change directories, or drop privileges.
                </li>
                <li>
                  <strong><code>execve(path, argv, envp)</code>:</strong> Does <em>not</em> create a new PID! It
                  wipes the Child’s old address space, closes any FD flagged <code>FD_CLOEXEC</code> (close-on-exec),
                  loads the new executable into RAM, and jumps to its entry point (<code>_start</code>, Topic 2.4.1).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'fork-exec-and-modern-spawn',
          title: 'Why fork() Stalls Giant Heaps: posix_spawn() & clone3()',
          subtitle: 'Copy-on-Write avoids copying data pages — but giant heaps still pay steep page-table and overcommit penalties.',
          tag: 'Production Scaling',
          fragments: 1,
          takeaway: 'On a 64 GiB service, fork() must still copy ~128 MiB of page-table metadata and triggers COW faults — modern runtimes use posix_spawn() / clone3(CLONE_VM|CLONE_VFORK) instead.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    1. Why fork() Hurts Giant Processes (Redis / JVM)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Page-table copy stall:</strong> Even though COW skips copying <em>data</em> pages,{' '}
                      <code>fork()</code> must duplicate every 8-byte page-table entry! A 64 GiB heap uses{' '}
                      <code>64 GiB / 4 KiB = 16M</code> pages → <strong>~128 MiB of page tables</strong> (Ch 4),
                      freezing the parent for <strong>tens of milliseconds</strong>.
                    </li>
                    <li>
                      <strong>Parent COW fault storms:</strong> Every write the parent makes afterward faults into
                      the kernel to copy a 4 KiB page — shattering p99 latency.
                    </li>
                    <li>
                      <strong>Strict overcommit (<code>ENOMEM</code>):</strong> When Linux disables memory
                      overcommit (<code>vm.overcommit_memory=2</code>), <code>fork()</code> fails with{' '}
                      <code>ENOMEM</code> (Out of Memory) on a 64 GiB server even if the child immediately calls{' '}
                      <code>execve("/bin/true")</code>!
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Modern Path: posix_spawn() &amp; clone3()
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong><code>posix_spawn()</code> (glibc / musl / JVM / Rust):</strong> Uses{' '}
                      <code>clone(CLONE_VM | CLONE_VFORK)</code> internally — the child temporarily borrows the
                      parent’s address space (<strong>0 bytes of page tables copied!</strong>) while the parent
                      sleeps for microseconds until <code>execve()</code> swaps in the new binary.
                    </li>
                    <li>
                      <strong><code>clone3()</code> (Linux 5.3+):</strong> Linux’s extensible process-creation
                      syscall taking a versioned <code>struct clone_args</code> with 64-bit flags:
                      <ul>
                        <li><code>CLONE_PIDFD</code>: returns a race-free process FD atomically (Section 2.1.3).</li>
                        <li><code>CLONE_INTO_CGROUP</code>: places the child directly into a target container <strong>cgroup</strong> (Control Group — Linux resource/CPU/PID quota boundary) at birth!</li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['fork', 'execve', 'vfork', 'clone3', 'posix_spawn', 'Copy-on-Write', 'CLONE_VM', 'CLONE_VFORK', 'ENOMEM', 'CLONE_PIDFD', 'CLONE_INTO_CGROUP'],
          notes: (
            <>
              <p>
                Notice the simple arithmetic behind the 128 MiB page-table overhead (explored in full in Chapter 4):
                x86-64 tracks RAM in 4 KiB pages with one 8-byte Page Table Entry (PTE) per page. Mapping 64 GiB
                of heap requires <code>64 GiB / 4 KiB = 16,777,216</code> PTEs × 8 bytes = <strong>128 MiB</strong>{' '}
                of kernel page-table metadata that <code>fork()</code> must walk, mark read-only, and duplicate
                synchronously before returning!
              </p>
              <Callout kind="invariant" title="Universal OS Principle vs. POSIX/Linux Implementation">
                <strong>Universal OS Principle:</strong> Creating a process requires allocating an isolated{' '}
                <em>address space</em>, an initial <em>execution context</em> (registers/stack), and a{' '}
                <em>capability/handle table</em>. How an OS exposes this is an API choice: Windows uses a single
                combined <code>CreateProcess()</code> call, and modern runtimes use <code>posix_spawn()</code> or
                Linux <code>clone3()</code>.
                <br />
                <strong>POSIX/Linux Implementation:</strong> Classic Unix splits creation into two steps —{' '}
                <code>fork()</code> (clones the parent’s page tables &amp; FDs via Copy-on-Write) followed by{' '}
                <code>execve()</code> (replaces the address space with a new binary) — so shells can wire up pipes
                and redirects in between.
              </Callout>
              <Callout kind="production" title="Redis BGSAVE vs. HFT &amp; Large-Heap Services">
                When <em>is</em> <code>fork()</code> genuinely useful today? <strong>Point-in-time memory snapshots</strong>{' '}
                (e.g., Redis <code>BGSAVE</code>) exploit Copy-on-Write so a child can serialize a frozen view
                of RAM to disk while the parent keeps serving requests. Conversely, <strong>HFT trading engines
                and latency-critical database servers never call <code>fork()</code> mid-flight</strong>: cloning
                gigabytes of page tables freezes the trading thread for milliseconds, and subsequent writes to
                hot order-book structures trigger Copy-on-Write kernel faults that shatter p99.9 microsecond
                SLAs. For spawning subprocesses (<code>git</code>, <code>curl</code>) from large Java/Go/Rust
                services, modern runtimes use <code>posix_spawn()</code> / <code>vfork()</code> instead.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A fork() in the road',
              authors: 'Andrew Baumann, Jonathan Appavoo, Orran Krieger, Timothy Roscoe',
              venue: 'HotOS',
              year: 2019,
              note: 'Definitive critique of fork()’s legacy interactions with threads, huge address spaces, and overcommit.',
            },
          ],
        },
        {
          id: 'file-descriptors-101',
          title: 'File Descriptors 101: Standard I/O & Why 3 Kernel Layers Exist',
          subtitle: 'Before running the lab: what FDs 0, 1, 2 are — and why a naive 1-level FD table cannot support shells or concurrent readers.',
          tag: 'First Principles',
          takeaway: 'Byte offsets cannot live in the FD slot (breaks dup2/fork sharing) and cannot live in the Inode (breaks independent readers) — so Unix inserts a middle Open File Description (struct file).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <FdThreeLayersIntroSvg />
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
                <strong style={{ color: 'var(--accent)' }}>Quick Decoder:</strong>{' '}
                <strong><code>FD_CLOEXEC</code></strong> = close-on-exec flag on the per-process FD slot (drops the FD
                during <code>execve()</code>); <strong><code>EBADF</code></strong> = &ldquo;Bad File Descriptor&rdquo;
                error returned when passing an invalid or already-closed FD integer.
              </div>
            </div>
          ),
          terms: ['file descriptor', 'stdin', 'stdout', 'stderr', 'Open File Description', 'struct file', 'struct inode', 'VFS', 'f_pos', 'f_count', 'i_count', 'O_APPEND', 'O_NONBLOCK', 'EBADF', 'FD_CLOEXEC'],
          notes: (
            <>
              <p>
                A <strong>File Descriptor (FD)</strong> is simply a small non-negative integer handle into a
                process’s open-I/O table. Every Unix process starts with three standard FDs wired up by its parent
                shell or supervisor: <code>0</code> (<code>stdin</code>), <code>1</code> (<code>stdout</code>), and{' '}
                <code>2</code> (<code>stderr</code>). Calling <code>open()</code> or <code>openat()</code> (which
                opens paths relative to a directory FD) always returns the lowest unused integer (<code>3</code>,{' '}
                <code>4</code>, …); passing an invalid or closed FD returns <code>-1</code> with{' '}
                <code>errno = EBADF</code> (<em>Bad File Descriptor</em>).
              </p>
              <p>
                Why did Unix engineers build <strong>three</strong> kernel layers instead of one?
              </p>
              <ul>
                <li>
                  <strong>If offset (<code>f_pos</code>) lived in Level 1 (the per-process FD slot):</strong>{' '}
                  Redirecting both stdout and stderr to one log file (<code>cmd &gt;app.log 2&gt;&amp;1</code> via{' '}
                  <code>dup2(1, 2)</code>) or sharing a log across <code>fork()</code> would give each FD its own
                  offset — causing <code>stderr</code> to silently overwrite <code>stdout</code>!
                </li>
                <li>
                  <strong>If offset lived in Level 3 (the VFS <code>struct inode</code>):</strong> Two unrelated
                  processes independently calling <code>open("data.log")</code> would fight over a single cursor!
                </li>
                <li>
                  <strong>Therefore, Level 2 — the Open File Description (OFD, <code>struct file</code>)</strong>{' '}
                  holds <code>f_pos</code>, status flags (<code>O_APPEND</code> atomic end-of-file append,{' '}
                  <code>O_NONBLOCK</code> non-blocking I/O), and reference count <code>f_count</code> — while{' '}
                  <code>FD_CLOEXEC</code> ("close this slot on <code>execve()</code>") stays on the per-process FD
                  slot, and file size/permissions/<code>i_count</code> stay on the VFS (<em>Virtual File System</em>){' '}
                  <code>struct inode</code>!
                </li>
              </ul>
              <Callout kind="invariant" title="Universal OS Principle vs. POSIX/Linux Implementation">
                <strong>Universal OS Principle:</strong> To isolate I/O, an OS maps per-process opaque{' '}
                <em>handles / capabilities</em> to kernel-managed I/O session objects (holding cursors, access
                rights, and locks) backed by polymorphic storage/device endpoints. Other OSes implement this
                differently — Windows uses an Object Manager <code>HANDLE</code> table with explicit inheritance
                flags, and Plan 9 binds per-process hierarchical 9P namespaces.
                <br />
                <strong>POSIX/Linux Implementation:</strong> Linux uses the 3-level{' '}
                <code>FD slot (FD_CLOEXEC) → struct file / OFD (f_pos, flags) → struct inode</code> indirection
                so <code>dup2()</code> and <code>fork()</code> can share byte cursors while separate{' '}
                <code>open()</code> calls stay independent.
              </Callout>
            </>
          ),
        },
        {
          id: 'fd-table-lab',
          title: 'The 3-Level Kernel Descriptor Model (Interactive Lab)',
          subtitle: 'Run open(), read(100), dup2(3, 4), fork(), execve(), and close(3) — or click a Guided preset to watch offsets, refcounts & CLOEXEC leaks live.',
          tag: 'Flagship Interactive Lab',
          takeaway: 'File offsets live in the middle layer (Open File Description / struct file), NOT in the per-process FD slot and NOT in the Inode — while FD_CLOEXEC lives on the per-process FD slot.',
          visual: <FdTableLab />,
          terms: ['file descriptor', 'Open File Description', 'struct file', 'struct inode', 'f_pos', 'f_count', 'dup2', 'FD_CLOEXEC', 'execve'],
          notes: (
            <>
              <p>
                Click the three <strong>Guided</strong> buttons inside the lab above (or step through manually) to
                lock in the 3-level model permanently:
              </p>
              <ol>
                <li>
                  <strong>Shared offset via <code>dup2(3, 4)</code>:</strong> Both <code>fd 3</code> and{' '}
                  <code>fd 4</code> point to <code>OFD #1</code> (<code>f_count = 2</code>). Reading{' '}
                  <code>fd 4</code> advances <code>f_pos</code> to <code>100</code> — so reading <code>fd 3</code>{' '}
                  next continues at byte 100! This is how <code>cmd &gt;out.log 2&gt;&amp;1</code> interleaves{' '}
                  <code>stdout</code> and <code>stderr</code> cleanly.
                </li>
                <li>
                  <strong>Shared offset &amp; lifetime via <code>fork()</code>:</strong> Both Parent and Child share{' '}
                  <code>OFD #1</code> (<code>f_count = 2</code>). When Child calls <code>close(3)</code>,{' '}
                  <code>OFD #1</code> drops to <code>f_count = 1</code> and stays alive for Parent!
                </li>
                <li>
                  <strong><code>execve()</code> &amp; <code>FD_CLOEXEC</code> leak:</strong> Calling{' '}
                  <code>open()</code> allocates <code>fd 4</code> with <code>CLOEXEC</code> (new <code>OFD #2</code>),
                  whereas <code>fd 3</code> is marked <code>inherit</code>. When Child runs <code>execve()</code>,{' '}
                  <code>fd 4</code> closes automatically while <code>fd 3</code> leaks into the new binary!
                </li>
              </ol>
              <Callout kind="pitfall" title="Security Vulnerability: FD Leaks Across execve() &amp; O_CLOEXEC">
                By historical POSIX default, open file descriptors survive <code>execve()</code>. If a privileged
                server opens a secret credential file, database socket, or host directory FD without{' '}
                <code>O_CLOEXEC</code> (or races between <code>open()</code> and a separate{' '}
                <code>fcntl(fd, F_SETFD, FD_CLOEXEC)</code> in a multithreaded process), an untrusted or
                sandboxed child launched via <code>execve()</code> inherits that live capability — enabling
                classic container/sandbox escapes (e.g., traversing out of a restricted directory via{' '}
                <code>openat()</code> on a leaked parent directory FD). Always pass atomic{' '}
                <code>O_CLOEXEC</code>, <code>SOCK_CLOEXEC</code>, <code>pipe2(..., O_CLOEXEC)</code>, and call{' '}
                <code>close_range(3, ~0U, CLOSE_RANGE_CLOEXEC)</code> (Linux 5.9+) before executing untrusted binaries.
              </Callout>
              <Callout kind="production" title="Linux Incident Triage: /proc/&lt;pid&gt;/fd, fdinfo &amp; EMFILE Outages">
                When a production server starts rejecting every new TCP connection or file open with{' '}
                <strong><code>EMFILE</code> ("Too many open files")</strong>, it has exhausted its per-process FD
                limit (<code>ulimit -n</code> / <code>RLIMIT_NOFILE</code>, often defaulting to just 1024!). Triage
                instantly without restarting:
                <ul style={{ marginTop: '0.35rem', marginBottom: 0 }}>
                  <li><code>ls -l /proc/&lt;pid&gt;/fd | wc -l</code> — count live FDs and see leaked sockets/pipes/files.</li>
                  <li><code>cat /proc/&lt;pid&gt;/fdinfo/&lt;n&gt;</code> — inspect exact <code>pos:</code> (<code>f_pos</code>), <code>flags:</code> (including <code>O_CLOEXEC</code>/<code>O_NONBLOCK</code>), and <code>mnt_id</code>!</li>
                  <li><code>cat /proc/&lt;pid&gt;/limits</code> — check live soft vs. hard <code>Max open files</code> caps.</li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'fd-offset-check',
          title: 'Retrieval Check: Shared vs. Independent File Offsets',
          subtitle: 'Predict the exact byte offsets observed after fork() versus two independent open() calls.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Process P opens log.txt (4096 bytes) as fd=3 (offset 0), then calls fork() to create Child C. Next, Process Q (an unrelated process) independently calls open('log.txt', O_RDONLY) getting fd=3. Now Child C executes read(3, buf, 100)."
              prompt="Immediately after Child C’s 100-byte read completes, what file offset will Parent P (fd=3) and Process Q (fd=3) read from next?"
              options={[
                {
                  id: 'a',
                  label: 'Parent P reads from byte 0; Process Q reads from byte 0',
                  detail: 'Every process always owns a private file offset',
                },
                {
                  id: 'b',
                  label: 'Parent P reads from byte 100; Process Q reads from byte 0',
                  detail: 'fork() shares the Open File Description; independent open() creates a new one',
                },
                {
                  id: 'c',
                  label: 'Parent P reads from byte 100; Process Q reads from byte 100',
                  detail: 'The file offset is stored inside the shared Inode',
                },
                {
                  id: 'd',
                  label: 'Parent P gets EBADF because Child C consumed fd=3',
                  detail: 'Reading transfers descriptor ownership to the child',
                },
              ]}
              correctId="b"
              explanation="fork() copies the per-process FD table entries so Parent P’s fd=3 and Child C’s fd=3 point to the SAME kernel Open File Description (struct file). Advancing f_pos to 100 in Child C immediately advances Parent P’s position to 100. Process Q called open() independently, allocating a separate struct file with its own f_pos = 0 pointing to the same Inode."
            />
          ),
          terms: ['fork', 'open', 'struct file', 'f_pos', 'shared file offset'],
          notes: (
            <p>
              This distinction also explains why concurrent log writers opening the same file independently MUST
              pass <code>O_APPEND</code>: without <code>O_APPEND</code>, two independent <code>struct file</code>{' '}
              offsets start at the same end-of-file position and silently overwrite each other’s log lines! With{' '}
              <code>O_APPEND</code>, the kernel atomically seeks to the inode’s current <code>i_size</code> on
              every <code>write()</code>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'linux-task-internals-and-pidfd',
      number: '2.1.3',
      title: 'Linux task_struct, Thread Groups (pid/tgid), Multithreaded fork() & pidfd',
      depth: 'internals',
      summary:
        'How Linux unifies processes and threads via clone() flags, why calling fork() inside a multithreaded program deadlocks on poisoned mutexes, and how pidfd eliminates PID-reuse races.',
      prerequisites: ['Section 2.1.2 (Process Creation & File Descriptors)'],
      terms: ['tgid', 'pid', 'TID', 'CLONE_THREAD', 'lock poisoning', 'async-signal-safe', 'TOCTOU', 'PID reuse', 'pidfd', 'CLONE_PIDFD'],
      slides: [
        {
          id: 'process-vs-thread-primer',
          title: 'Process vs. Thread: What Gets Shared vs. Isolated',
          subtitle: 'Threads share one address space and FD table while keeping private stacks and CPU registers (full concurrency in Chapter 5).',
          tag: 'Mental Model',
          takeaway: 'Processes isolate memory by default; threads execute concurrently inside ONE process’s address space, sharing heap/globals/FDs while each keeping its own user stack, kernel stack, and registers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <ProcessVsThreadSvg />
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
                <strong style={{ color: 'var(--purple)' }}>Thread Terms:</strong>{' '}
                <strong><code>TID</code></strong> = Thread ID (unique kernel ID per thread, whereas all threads in one
                process share one <code>PID</code> / <code>tgid</code>); <strong><code>TLS</code></strong> =
                Thread-Local Storage (private per-thread variables such as <code>errno</code>, accessed via{' '}
                <code>%fs</code> on x86-64).
              </div>
            </div>
          ),
          terms: ['process', 'thread', 'TID', 'shared address space', 'private stack', 'TLS'],
          notes: (
            <>
              <p>
                Before seeing how Linux implements both using a single struct, lock in the conceptual boundary
                between a <strong>process</strong> and a <strong>thread</strong> (Chapter 5 dives deep into
                mutexes, atomics, and race conditions):
              </p>
              <ul>
                <li>
                  <strong>Shared across threads in one process:</strong> Virtual address space (<code>.text</code>,
                  globals, heap), open file descriptor table, Process ID (<code>PID</code>), and working directory.
                </li>
                <li>
                  <strong>Private to each thread:</strong> Its own <strong>User Stack</strong> (local variables &amp;
                  call frames), its own <strong>Kernel Stack</strong> (for syscalls/faults), its own CPU registers
                  (<code>RIP</code>, <code>RSP</code>, GPRs), Thread ID (<code>TID</code>), and Thread-Local Storage
                  (<code>TLS</code>).
                </li>
              </ul>
              <Callout kind="production" title="Database Architecture Lens: Process-per-Connection vs. Threads vs. Shards">
                Real databases pick different points on this spectrum:
                <ul style={{ marginTop: '0.35rem', marginBottom: 0 }}>
                  <li>
                    <strong>Process-per-connection (PostgreSQL):</strong> Each client gets its own OS process
                    (strong crash isolation, zero cross-connection heap corruption), but thousands of idle clients
                    bloat per-process page tables, RSS, and context switches — which is why production Postgres
                    deployments put <strong>PgBouncer</strong> in front to pool connections!
                  </li>
                  <li>
                    <strong>Thread-per-connection (MySQL / InnoDB):</strong> All client handlers share one address
                    space and buffer pool directly, slashing per-connection memory overhead at the cost of
                    fine-grained internal locking.
                  </li>
                  <li>
                    <strong>Thread-per-core (ScyllaDB / Seastar):</strong> Pins exactly 1 thread per physical CPU
                    core with core-local memory shards — virtually eliminating both context switches and lock
                    contention (Section 2.2.3).
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'linux-task-struct-and-tgid',
          title: 'Linux Thread Groups: Why Processes & Threads Share One Struct',
          subtitle: 'Linux has no separate kernel "thread" type — both processes and threads are struct task_struct created by clone3().',
          tag: 'Linux Internals',
          fragments: 1,
          takeaway: 'In Linux kernel source, task->pid is the Thread ID (userspace gettid()), while task->tgid is the POSIX Process ID (userspace getpid()).',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Terminology Trap: Kernel vs. Userspace IDs
                  </div>
                  <table className="state-trace-table" style={{ fontSize: '0.78rem' }}>
                    <thead>
                      <tr>
                        <th>Kernel Field</th>
                        <th>Userspace Syscall</th>
                        <th>Meaning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono">task-&gt;tgid</td>
                        <td className="mono">getpid()</td>
                        <td>Thread Group ID (POSIX Process ID)</td>
                      </tr>
                      <tr>
                        <td className="mono">task-&gt;pid</td>
                        <td className="mono">gettid()</td>
                        <td>Unique kernel Task / Thread ID</td>
                      </tr>
                      <tr>
                        <td className="mono">group_leader</td>
                        <td className="mono">pid == tgid</td>
                        <td>Main thread that created the group</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Resource Sharing via clone() / clone3() Flags
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                    <div className="kv-row">
                      <span className="mono">CLONE_VM</span>
                      <span style={{ color: 'var(--text-secondary)' }}>Share <code>mm_struct</code> (same RAM)</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono">CLONE_FILES</span>
                      <span style={{ color: 'var(--text-secondary)' }}>Share <code>files_struct</code> (same FDs)</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono">CLONE_SIGHAND</span>
                      <span style={{ color: 'var(--text-secondary)' }}>Share signal handler table</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono">CLONE_THREAD</span>
                      <span style={{ color: 'var(--text-secondary)' }}>Same <code>tgid</code> &amp; same parent</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono">CLONE_FS</span>
                      <span style={{ color: 'var(--text-secondary)' }}>Share <code>cwd</code>, root, umask</span>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['task_struct', 'tgid', 'pid', 'gettid', 'CLONE_VM', 'CLONE_FILES', 'CLONE_THREAD'],
          notes: (
            <>
              <p>
                A single-threaded process is simply a thread group of size 1 where <code>task-&gt;pid == task-&gt;tgid</code>.
                When <code>pthread_create()</code> spawns a second thread, glibc invokes <code>clone3()</code> with{' '}
                <code>CLONE_VM | CLONE_FS | CLONE_FILES | CLONE_SIGHAND | CLONE_THREAD | CLONE_SETTLS</code>:
              </p>
              <ul>
                <li>
                  The kernel allocates a new <code>task_struct</code> (with its own <code>pid</code>, kernel
                  stack, and CPU register context), increments reference counts on the parent’s{' '}
                  <code>mm_struct</code> and <code>files_struct</code>, and copies <code>tgid</code> from the
                  group leader.
                </li>
                <li>
                  Because both threads share <code>files_struct</code> (unlike <code>fork()</code>, which{' '}
                  <em>copies</em> the FD table!), closing <code>fd 5</code> in Thread A immediately closes{' '}
                  <code>fd 5</code> for Thread B too.
                </li>
                <li>
                  Every scheduling decision (Chapter 3) operates uniformly on <code>task_struct</code>s — the
                  scheduler does not need separate logic for processes vs. threads.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'multithreaded-fork-lock-poisoning',
          title: 'The Multithreaded fork() Lock-Poisoning Hazard',
          subtitle: 'Why calling fork() inside a multithreaded program is one of the deadliest traps in systems programming.',
          tag: 'Production Hazard',
          takeaway: 'fork() clones ONLY the calling thread — any mutex held by another thread stays permanently locked in the child with nobody left to unlock it.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequenceDiagram
                title="How fork() Inside a Multithreaded Process Causes Permanent Deadlock"
                actors={[
                  { id: 't1', label: 'Parent Thread 1', sublabel: 'Allocating memory' },
                  { id: 't2', label: 'Parent Thread 2', sublabel: 'Calling fork()' },
                  { id: 'child', label: 'Child Process', sublabel: 'Cloned RAM · Only 1 thread!' },
                ]}
                steps={[
                  {
                    from: 't1',
                    to: 't1',
                    label: 'Acquire glibc malloc_arena_lock',
                    detail:
                      'Thread 1 enters malloc() and locks the heap arena mutex (stored in user RAM at 0x7f10...2040). It is halfway through mutating free-list pointers.',
                  },
                  {
                    from: 't2',
                    to: 'child',
                    label: 'fork() clones RAM + ONLY Thread 2',
                    detail:
                      'POSIX specifies that fork() duplicates ONLY the calling thread in the child. Thread 1 DOES NOT EXIST in the child process — yet the child’s cloned RAM has malloc_arena_lock = LOCKED and half-updated heap pointers!',
                  },
                  {
                    from: 't1',
                    to: 't1',
                    label: 'Parent Thread 1 unlocks its own copy',
                    detail:
                      'Thread 1 finishes malloc() and unlocks malloc_arena_lock in the PARENT’s address space. Because of Copy-on-Write, this write never affects the child’s private copy!',
                  },
                  {
                    from: 'child',
                    to: 'child',
                    label: 'Child calls printf() or malloc() → DEADLOCK FOREVER!',
                    detail:
                      'The child tries to allocate a buffer or log an error before execve(). It spins/blocks on malloc_arena_lock waiting for a ghost Thread 1 that does not exist in its process. Permanent hang!',
                  },
                ]}
              />
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--warn)',
                  padding: '0.45rem 0.7rem',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--warn)' }}>Production Impact (Python 3.12–3.14):</strong>{' '}
                Python deprecated <code>multiprocessing</code>’s default <code>fork</code> start method (warning in
                3.12; switching non-macOS POSIX default to <code>forkserver</code> in 3.14) precisely because hidden
                gRPC, OpenMP, and OpenSSL background threads silently poison locks across <code>fork()</code>!
              </div>
            </div>
          ),
          terms: ['lock poisoning', 'multithreaded fork', 'async-signal-safe', 'pthread_atfork', 'deadlock'],
          notes: (
            <>
              <p>
                This is why POSIX explicitly restricts a child created by <code>fork()</code> from a
                multithreaded parent to calling <strong>only async-signal-safe functions</strong> (lock-free kernel
                wrappers safe to run even mid-interrupt — covered in full in Section 2.2.4 — such as raw{' '}
                <code>close()</code>, <code>dup2()</code>, <code>execve()</code>, <code>_exit()</code>) until{' '}
                <code>execve()</code> replaces the address space.
              </p>
              <ul>
                <li>
                  <strong>Forbidden between <code>fork()</code> and <code>execve()</code>:</strong>{' '}
                  <code>malloc()</code>, <code>free()</code>, <code>printf()</code>, C++ <code>std::string</code>,
                  Python/JVM runtime calls, logging frameworks, or even first-time shared-library symbol resolution
                  (<em>lazy PLT binding</em>, Section 2.4.2, acquires the dynamic loader’s internal lock!).
                </li>
                <li>
                  <strong>Why <code>pthread_atfork()</code> doesn’t save you:</strong> Acquiring every lock in
                  the entire process in a consistent global lock order before <code>fork()</code> is practically
                  impossible across third-party libraries (OpenSSL, libcurl, allocator arenas, logging SDKs).
                </li>
                <li>
                  <strong>The real fix:</strong> Use <code>posix_spawn()</code> (which performs FD actions and{' '}
                  <code>execve()</code> without running arbitrary user code in a poisoned address space) — or
                  fork a tiny single-threaded <strong>zygote / forkserver helper process</strong> at startup before
                  spawning any worker threads (used by Android Zygote, Chromium, and Python 3.14’s{' '}
                  <code>multiprocessing</code>).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'POSIX.1-2024: fork() — Multithreaded Rationale & Async-Signal-Safety',
              authors: 'The Open Group / IEEE',
              note: 'Mandates that only async-signal-safe operations are valid in the child of a multithreaded fork().',
            },
          ],
        },
        {
          id: 'pid-reuse-and-pidfd',
          title: 'PID-Reuse Races (TOCTOU) and Linux pidfd',
          subtitle: 'Numeric PIDs are recycled global integers — pidfd turns a process handle into an unforgeable kernel file descriptor.',
          tag: 'Modern Linux API',
          fragments: 1,
          takeaway: 'A numeric PID can be recycled between checking a process and signaling it (Time-of-Check to Time-of-Use); a pidfd pins the exact task_struct instance forever (ESRCH after exit).',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Legacy Numeric PID: Classic TOCTOU Race
                  </div>
                  <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Time-of-Check:</strong> Supervisor reads <code>/proc/4210/cmdline</code> → confirms PID 4210 is the stalled worker.</li>
                    <li>Before signaling, worker 4210 exits, is reaped, and the kernel recycles <strong>PID 4210</strong> to a brand-new database backup job!</li>
                    <li><strong>Time-of-Use:</strong> Supervisor calls <code>kill(4210, SIGKILL)</code> → <strong>kills the wrong process!</strong></li>
                    <li>Monitoring also broken: you cannot watch a non-child PID inside an <code>epoll</code> I/O loop (Ch 7).</li>
                  </ol>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Linux 5.1+ Capability Handle: pidfd
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.73rem',
                      background: 'var(--bg-code)',
                      padding: '0.45rem',
                      borderRadius: 5,
                      marginBottom: '0.45rem',
                      lineHeight: 1.5,
                    }}
                  >
                    // Atomic birth + handle via clone3(CLONE_PIDFD)<br />
                    // Or attach: fd = pidfd_open(pid, 0);<br />
                    epoll_ctl(epfd, EPOLL_CTL_ADD, fd, &amp;ev); // watch exit<br />
                    pidfd_send_signal(fd, SIGTERM, NULL, 0);
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><code>pidfd</code> pins the kernel’s <code>struct pid</code> object directly — never recycled!</li>
                    <li>If the process exits and its numeric PID is reused, <code>pidfd_send_signal()</code> safely fails with <code>ESRCH</code> (no such process).</li>
                    <li>Becomes readable in <code>epoll()</code>/<code>poll()</code> the instant the process exits!</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['TOCTOU', 'PID reuse', 'pidfd', 'pidfd_open', 'pidfd_send_signal', 'CLONE_PIDFD', 'pidfd_getfd'],
          notes: (
            <>
              <p>
                On default Linux systems, <code>/proc/sys/kernel/pid_max</code> is only 32,768 (or up to 4,194,304
                on 64-bit servers). Under heavy container or CI churn, PID wraparound happens routinely in
                production, turning classic PID-file daemons (<code>kill $(cat app.pid)</code>) into a real
                reliability and security vulnerability (a classic <strong>TOCTOU</strong> — <em>Time-of-Check to
                Time-of-Use</em> — race).
              </p>
              <Callout kind="pitfall" title="Security Exploit: PID-Reuse Privilege Escalation">
                PID-reuse races aren’t just operational bugs — they are recurring security exploits (for example,
                historical Polkit/D-Bus authentication races). An unprivileged attacker sends an authorization
                request over IPC, immediately exits, and floods <code>fork()</code> until a privileged setuid
                binary (such as <code>su</code> or <code>passwd</code>) lands on the same numeric PID right as
                the daemon inspects <code>/proc/&lt;pid&gt;/status</code>! Passing a <code>pidfd</code> (or
                kernel-stamped Unix-socket peer credentials <code>SO_PEERPIDFD</code> / <code>SO_PEERCRED</code>,
                covered in Section 2.3.2) eliminates this entire class of TOCTOU vulnerabilities.
              </Callout>
              <p>
                Introduced across Linux 5.1–5.6 (by Christian Brauner, Joel Fernandes, and collaborators),{' '}
                <strong><code>pidfd</code></strong> brings capability-style process management (inspired by
                FreeBSD’s <code>pdfork</code> / Capsicum) to Linux:
              </p>
              <ul>
                <li>
                  <strong>Race-free creation:</strong> <code>clone3()</code> with <code>CLONE_PIDFD</code>{' '}
                  returns a <code>pidfd</code> atomically at process birth — zero race window.
                </li>
                <li>
                  <strong>Event-loop integration:</strong> Supervisors like <code>systemd</code>,{' '}
                  <code>containerd</code>, and Android <code>lmkd</code> register <code>pidfd</code>s directly with{' '}
                  <code>epoll_ctl()</code> (Linux’s I/O event multiplexer, Chapter 7) instead of juggling global{' '}
                  <code>SIGCHLD</code> child-exit signals (Section 2.2.1).
                </li>
                <li>
                  <strong>Reaping &amp; FD stealing:</strong> <code>waitid(P_PIDFD, pidfd, ...)</code> reaps a
                  child race-free, and <code>pidfd_getfd()</code> (Linux 5.6+) lets a privileged supervisor
                  duplicate an open FD directly out of another process!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Linux Manual Pages: pidfd_open(2), pidfd_send_signal(2), clone(2)',
              authors: 'Michael Kerrisk & Linux man-pages project',
            },
            {
              label: 'Capsicum: Practical Capabilities for UNIX',
              authors: 'Robert N. M. Watson, Jonathan Anderson, Ben Laurie, Kris Kennaway',
              venue: 'USENIX Security',
              year: 2010,
              note: 'Introduced process descriptors (pdfork) that directly inspired Linux pidfd.',
            },
          ],
        },
        {
          id: 'check-mt-fork-and-pidfd',
          title: 'Retrieval Check: Multithreaded fork() Deadlocks & pidfd Safety',
          subtitle: 'Diagnose a sporadic child hang in a multithreaded service and pick the race-free supervision primitive.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A multi-threaded Python/C++ microservice runs gRPC worker threads and occasionally calls fork() to run a diagnostic helper, logging a startup line with printf() before calling execve(). Once a week, the child hangs forever at 0% CPU before execve(). Meanwhile, a watchdog kills hung helpers by reading /proc/<pid>/cmdline and then calling kill(pid, SIGKILL)."
              prompt="Which pair of root cause + fix correctly resolves BOTH bugs?"
              options={[
                {
                  id: 'a',
                  label: 'Child deadlocks on a poisoned heap/stdio mutex held by an uncloned sibling thread (fix: posix_spawn() or pre-thread forkserver); watchdog suffers PID-reuse TOCTOU (fix: clone3(CLONE_PIDFD) + pidfd_send_signal())',
                  detail: 'fork() clones only the calling thread, leaving sibling-held locks permanently locked; pidfd pins the exact process instance',
                },
                {
                  id: 'b',
                  label: 'Copy-on-Write forbids printf() in child processes (fix: disable COW); watchdog should call kill(0, SIGKILL)',
                  detail: 'COW pages are read-only forever in children',
                },
                {
                  id: 'c',
                  label: 'The child’s task->tgid collided with its parent (fix: call gettid()); watchdog should increase /proc/sys/kernel/pid_max to 65536 to eliminate TOCTOU completely',
                  detail: 'Larger numeric PID range mathematically prevents PID recycling',
                },
                {
                  id: 'd',
                  label: 'pthread_atfork() guarantees all third-party gRPC/OpenSSL locks unlock cleanly in the child, so only the watchdog needs epoll()',
                  detail: 'pthread_atfork() automatically discovers every mutex in user RAM',
                },
              ]}
              correctId="a"
              explanation="Calling fork() inside a multithreaded process clones ONLY the calling thread — any mutex held by another thread (glibc malloc arena, stdout _IO_lock, gRPC/OpenSSL locks) stays locked forever in the child with nobody to unlock it, deadlocking printf(). Using posix_spawn() or a single-threaded forkserver avoids executing arbitrary code in a poisoned address space. For supervision, checking /proc/<pid>/cmdline before kill(pid) is a classic Time-of-Check to Time-of-Use (TOCTOU) race if the PID recycles; obtaining a pidfd via clone3(CLONE_PIDFD) and signaling via pidfd_send_signal() guarantees ESRCH if the original process already exited."
            />
          ),
          terms: ['lock poisoning', 'posix_spawn', 'forkserver', 'TOCTOU', 'pidfd', 'CLONE_PIDFD'],
          notes: (
            <p>
              In a multithreaded service, calling <code>fork()</code> clones only the calling thread while copying
              every sibling-held mutex (such as glibc heap or stdio locks) in a permanently locked state — which is
              why modern runtimes replace mid-flight <code>fork()</code> with <code>posix_spawn()</code> or a
              single-threaded pre-thread forkserver. For lifecycle supervision, polling <code>/proc</code> and calling{' '}
              <code>kill(pid)</code> creates a Time-of-Check to Time-of-Use race if the numeric PID recycles, whereas{' '}
              <code>clone3(CLONE_PIDFD)</code> + <code>pidfd_send_signal()</code> pin the exact kernel process object
              until exit. Pairing deadlock-free spawning with capability-style <code>pidfd</code> supervision rounds
              out process creation before Topic 2.2 examines process states and context switching.
            </p>
          ),
        },
      ],
    },
  ],
};
