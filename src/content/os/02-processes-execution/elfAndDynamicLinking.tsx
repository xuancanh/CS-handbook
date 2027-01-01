import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, SequenceDiagram } from '@/primitives';

function BuildLinkLoadPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 182"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Pipeline from C source through Compiler to relocatable object files with unresolved symbols, Linker creating a static or dynamically linked ELF binary, and OS execve loader mapping it into RAM"
    >
      <defs>
        <marker id="plArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {[
        {
          x: 12,
          w: 162,
          title: '1. Source Code',
          mono: 'app.c / app.rs',
          sub1: 'Calls printf()',
          sub2: 'Reads global x',
          color: 'var(--text)',
          bg: 'var(--bg-subtle)',
          bd: 'var(--border-strong)',
        },
        {
          x: 204,
          w: 184,
          title: '2. Object File (.o)',
          mono: 'gcc -c app.c',
          sub1: 'Machine code (.text)',
          sub2: 'Relocations: printf=?',
          color: 'var(--purple)',
          bg: 'var(--purple-soft)',
          bd: 'var(--purple-border)',
        },
        {
          x: 418,
          w: 186,
          title: '3. ELF Binary on Disk',
          mono: 'ld / lld (Linker)',
          sub1: 'Static: bundles libc',
          sub2: 'Dynamic: refs libc.so',
          color: 'var(--accent)',
          bg: 'var(--accent-soft)',
          bd: 'var(--accent)',
        },
        {
          x: 634,
          w: 174,
          title: '4. Live Process',
          mono: 'execve() + ld.so',
          sub1: 'Maps W^X segments',
          sub2: 'ASLR + vDSO → main()',
          color: 'var(--ok)',
          bg: 'var(--ok-soft)',
          bd: 'var(--ok)',
        },
      ].map((stage, idx) => (
        <g key={stage.title}>
          <rect x={stage.x} y="16" width={stage.w} height="150" rx="10" fill={stage.bg} stroke={stage.bd} strokeWidth="1.6" />
          <text x={stage.x + stage.w / 2} y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill={stage.color}>
            {stage.title}
          </text>
          <rect x={stage.x + 12} y="52" width={stage.w - 24} height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x={stage.x + stage.w / 2} y="69" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill={stage.color}>
            {stage.mono}
          </text>
          <text x={stage.x + stage.w / 2} y="106" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
            {stage.sub1}
          </text>
          <text x={stage.x + stage.w / 2} y="128" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
            {stage.sub2}
          </text>
          {idx < 3 && (
            <line
              x1={stage.x + stage.w}
              y1="91"
              x2={stage.x + stage.w + 27}
              y2="91"
              stroke="var(--accent)"
              strokeWidth="2"
              markerEnd="url(#plArr)"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

function RelroPermissionsSvg() {
  return (
    <svg
      viewBox="0 0 820 192"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Memory page permission comparison for No RELRO, Partial RELRO, and Full RELRO across .text, .dynamic/.init_array/.got, and .got.plt"
    >
      {/* Header Row */}
      <rect x="12" y="10" width="796" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="125" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Hardening Mode</text>
      <text x="305" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">.text / .plt</text>
      <text x="480" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">.dynamic · .init_array · .got</text>
      <text x="695" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">.got.plt (Function Ptr Table)</text>

      {/* Row 1: No RELRO */}
      <rect x="12" y="48" width="796" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="24" y="66" fontSize="10.2" fontWeight="700" fill="var(--danger)">No RELRO</text>
      <text x="24" y="81" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">-Wl,-z,norelro</text>
      <rect x="245" y="56" width="120" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="305" y="73" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">R-X (Read+Exec)</text>
      <rect x="385" y="56" width="190" height="26" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="480" y="73" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">RW- (Writable ⚠)</text>
      <rect x="595" y="56" width="200" height="26" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="695" y="73" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">RW- (GOT Overwrite ⚠)</text>

      {/* Row 2: Partial RELRO */}
      <rect x="12" y="96" width="796" height="42" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="24" y="114" fontSize="10.2" fontWeight="700" fill="var(--warn)">Partial RELRO</text>
      <text x="24" y="129" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">-Wl,-z,relro</text>
      <rect x="245" y="104" width="120" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="305" y="121" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">R-X (Read+Exec)</text>
      <rect x="385" y="104" width="190" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="480" y="121" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">R-- (Locked Read-Only ✓)</text>
      <rect x="595" y="104" width="200" height="26" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="695" y="121" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">RW- (Lazy PLT needs W ⚠)</text>

      {/* Row 3: Full RELRO */}
      <rect x="12" y="144" width="796" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="24" y="162" fontSize="10.2" fontWeight="700" fill="var(--ok)">Full RELRO ★</text>
      <text x="24" y="177" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">-Wl,-z,relro,-z,now</text>
      <rect x="245" y="152" width="120" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="305" y="169" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">R-X (Read+Exec)</text>
      <rect x="385" y="152" width="190" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="480" y="169" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">R-- (Locked Read-Only ✓)</text>
      <rect x="595" y="152" width="200" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="695" y="169" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">R-- (BIND_NOW + mprotect ✓)</text>
    </svg>
  );
}

function Elf64TwoViewsSvg() {
  return (
    <svg
      viewBox="0 0 820 272"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Dual view of an ELF64 binary: Execution View using Program Headers (PT_LOAD, PT_INTERP) read by execve versus Linking View using Section Headers (.text, .rodata, .data, .bss, .symtab) read by ld and gdb"
    >
      <defs>
        <marker id="elfBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="elfPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: Execution View (Segments / Program Headers) */}
      <rect x="12" y="10" width="245" height="252" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="134" y="31" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Execution View (Kernel execve)
      </text>
      <text x="134" y="45" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Program Headers (readelf -l)
      </text>

      <rect x="26" y="58" width="217" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="134" y="74" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        PT_LOAD #0 [R--]
      </text>
      <text x="134" y="88" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        ELF header + PHDRs + .rodata
      </text>

      <rect x="26" y="100" width="217" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="134" y="117" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        PT_LOAD #1 [R-X]
      </text>
      <text x="134" y="131" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Machine code: .init + .plt + .text
      </text>

      <rect x="26" y="144" width="217" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="134" y="160" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        PT_LOAD #2 [RW-]
      </text>
      <text x="134" y="174" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        .dynamic, .got, .data + .bss
      </text>
      <text x="134" y="184" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        p_memsz &gt; p_filesz (.bss = 0 on disk!)
      </text>

      <rect x="26" y="196" width="217" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="134" y="212" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Metadata Program Headers
      </text>
      <text x="134" y="226" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        PT_INTERP → ld-linux-x86-64.so.2
      </text>
      <text x="134" y="240" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        PT_GNU_RELRO (2.4.2) · PT_GNU_STACK (NX)
      </text>

      {/* Center: Physical ELF64 File on Disk */}
      <rect x="292" y="10" width="236" height="252" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <text x="410" y="31" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        ELF64 File on Disk
      </text>
      <text x="410" y="45" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Magic: 7f 45 4c 46 (&quot;\x7fELF&quot;)
      </text>

      <rect x="306" y="55" width="208" height="26" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="72" textAnchor="middle" fontSize="9.5" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text)">
        Elf64_Ehdr (e_type, e_entry, e_phoff)
      </text>

      <rect x="306" y="85" width="208" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="410" y="101" textAnchor="middle" fontSize="9.3" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--accent)">
        Program Header Table (Elf64_Phdr[])
      </text>

      <rect x="306" y="113" width="208" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="128" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        .interp · .dynsym · .rodata
      </text>

      <rect x="306" y="139" width="208" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="410" y="155" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        .plt · .text (Executable Code)
      </text>

      <rect x="306" y="167" width="208" height="26" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="410" y="184" textAnchor="middle" fontSize="9.3" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--warn)">
        .dynamic · .got · .got.plt · .data
      </text>

      <rect x="306" y="197" width="208" height="24" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeDasharray="3 2" />
      <text x="410" y="213" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        .symtab · .debug_* (strippable)
      </text>

      <rect x="306" y="225" width="208" height="25" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="410" y="241" textAnchor="middle" fontSize="9.3" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--purple)">
        Section Header Table (Elf64_Shdr[])
      </text>

      {/* Right: Linking View (Sections / Section Headers) */}
      <rect x="563" y="10" width="245" height="252" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="685" y="31" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        Linking View (ld / gdb / perf)
      </text>
      <text x="685" y="45" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Section Headers (readelf -S)
      </text>

      {[
        { name: '.text', desc: 'Compiled CPU instructions (RX)', y: 58, tone: 'var(--accent)' },
        { name: '.rodata', desc: 'Strings & const tables (R)', y: 90, tone: 'var(--text-secondary)' },
        { name: '.data', desc: 'Initialized globals (x = 42)', y: 122, tone: 'var(--warn)' },
        { name: '.bss', desc: 'Zero globals (SHT_NOBITS)', y: 154, tone: 'var(--warn)' },
        { name: '.plt / .got', desc: 'Dynamic stubs & pointers', y: 186, tone: 'var(--teal)' },
        { name: '.symtab', desc: 'Debug/link symbols (strip)', y: 218, tone: 'var(--purple)' },
      ].map((sec) => (
        <g key={sec.name}>
          <rect x="577" y={sec.y} width="217" height="27" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x="586" y={sec.y + 17} fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={sec.tone}>
            {sec.name}
          </text>
          <text x="786" y={sec.y + 17} textAnchor="end" fontSize="8.6" fill="var(--text-muted)">
            {sec.desc}
          </text>
        </g>
      ))}

      {/* Arrows connecting center to left/right */}
      <line x1="292" y1="97" x2="260" y2="97" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#elfBlue)" />
      <line x1="528" y1="237" x2="560" y2="237" stroke="var(--purple)" strokeWidth="1.7" markerEnd="url(#elfPurple)" />
    </svg>
  );
}

function ExecveStackAuxvSvg() {
  return (
    <svg
      viewBox="0 0 820 260"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Linux execve program loading pipeline showing kernel mapping ELF PT_LOAD segments, ld-linux.so PT_INTERP, vDSO, and the initial user stack containing argc, argv, envp, and auxv before jumping to ld.so and _start"
    >
      <defs>
        <marker id="exBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="exGreen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Kernel load_elf_binary() Pipeline */}
      <rect x="12" y="10" width="446" height="240" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="235" y="31" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        1. Kernel execve() → fs/binfmt_elf.c (load_elf_binary)
      </text>

      {[
        {
          n: '1',
          title: 'Flush old mm_struct & map app PT_LOAD segments',
          sub: 'Replaces address space (keeps PID & non-O_CLOEXEC FDs); applies ASLR slide if PIE',
          y: 44,
          color: 'var(--accent)',
        },
        {
          n: '2',
          title: 'Read PT_INTERP → map /lib64/ld-linux-x86-64.so.2',
          sub: 'Dynamic linker itself is mapped into user space + kernel maps [vDSO] page',
          y: 92,
          color: 'var(--purple)',
        },
        {
          n: '3',
          title: 'Build initial user stack: argc · argv · envp · auxv',
          sub: 'Passes AT_ENTRY, AT_PHDR, AT_SYSINFO_EHDR (vDSO), AT_RANDOM, AT_SECURE',
          y: 140,
          color: 'var(--teal)',
        },
        {
          n: '4',
          title: 'Set RIP = ld.so entry (NOT main!) → return to Ring 3',
          sub: 'ld.so loads libc.so, runs relocations & .init_array, then jumps to _start → main()',
          y: 188,
          color: 'var(--ok)',
        },
      ].map((step) => (
        <g key={step.n}>
          <rect x="26" y={step.y} width="418" height="40" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <circle cx="46" cy={step.y + 20} r="11" fill={step.color} />
          <text x="46" y={step.y + 24} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">
            {step.n}
          </text>
          <text x="65" y={step.y + 17} fontSize="10.4" fontWeight="700" fill="var(--text)">
            {step.title}
          </text>
          <text x="65" y={step.y + 32} fontSize="8.8" fill="var(--text-muted)">
            {step.sub}
          </text>
        </g>
      ))}

      {/* Arrow to stack */}
      <line x1="458" y1="160" x2="488" y2="160" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#exBlue)" />

      {/* Right: Initial User Stack Layout at Process Entry (%rsp) */}
      <rect x="492" y="10" width="316" height="240" rx="10" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="650" y="31" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">
        2. Initial User Stack &amp; auxv (Low → High)
      </text>

      <rect x="508" y="42" width="284" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="518" y="58" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        (%rsp) → argc
      </text>
      <text x="782" y="58" textAnchor="end" fontSize="8.8" fill="var(--text-muted)">
        argument count (int64)
      </text>

      <rect x="508" y="70" width="284" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="518" y="86" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        argv[0] … argv[argc-1], NULL
      </text>
      <text x="782" y="86" textAnchor="end" fontSize="8.6" fill="var(--text-muted)">
        char* ptrs
      </text>

      <rect x="508" y="98" width="284" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="518" y="114" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        envp[0] … envp[k], NULL
      </text>
      <text x="782" y="114" textAnchor="end" fontSize="8.6" fill="var(--text-muted)">
        PATH, LD_*
      </text>

      {/* Auxiliary Vector highlight box */}
      <rect x="508" y="128" width="284" height="110" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="650" y="145" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Auxiliary Vector (Elf64_auxv_t[]) — Kernel → ld.so
      </text>
      <text x="518" y="162" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        AT_PHDR / AT_ENTRY  → app headers &amp; _start
      </text>
      <text x="518" y="177" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        AT_SYSINFO_EHDR     → [vDSO] (~15 ns clock)
      </text>
      <text x="518" y="192" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        AT_RANDOM           → 16B stack canary seed
      </text>
      <text x="518" y="207" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        AT_SECURE           → 1 if SUID/caps (lock LD_*)
      </text>
      <text x="518" y="222" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        AT_PAGESZ / AT_NULL → 4096 B · end marker
      </text>
    </svg>
  );
}

export const elfAndDynamicLinkingTopic: Topic = {
  id: 'elf-and-dynamic-linking',
  number: '2.4',
  title: 'ELF Binaries, Dynamic Linking & Program Loading',
  summary:
    'Trace an executable from disk to main(): ELF64 segments vs. sections, execve() + PT_INTERP + auxv (vDSO & stack canaries), lazy PLT/GOT resolution, PIE + ASLR, Partial vs. Full RELRO, and LD_PRELOAD security.',
  status: 'ready',
  sections: [
    {
      id: 'elf64-anatomy-and-execve-loading',
      number: '2.4.1',
      title: 'ELF64 Anatomy, execve() Loading & the Auxiliary Vector (auxv)',
      depth: 'mechanism',
      summary:
        'Distinguish ELF Program Headers (execution view) from Section Headers (linking view), and trace how Linux’s load_elf_binary() maps PT_LOAD + PT_INTERP and builds the initial stack and auxv before _start.',
      prerequisites: ['Topic 2.1 (Address Space Layout & execve)', 'Chapter 1 (User/Kernel Mode & System Calls)'],
      terms: ['ELF64', 'symbol', 'relocation', 'vDSO', 'PT_LOAD', 'PT_INTERP', 'PT_GNU_RELRO', '.text', '.rodata', '.data', '.bss', 'execve', 'ld-linux.so', 'auxv', 'AT_SYSINFO_EHDR', 'AT_RANDOM', 'AT_SECURE', '_start'],
      slides: [
        {
          id: 'compiling-linking-loading-pipeline',
          title: 'From C Source to Running Process: Compiling, Linking & Loading',
          subtitle: 'What symbols, relocations, shared libraries, and ELF binaries actually are before opening the file format.',
          tag: 'First Principles',
          fragments: 1,
          takeaway: 'The compiler emits unresolved symbol references (.o), the linker wires them into an ELF executable (static or dynamic .so), and execve() + ld.so map it into RAM with W^X, ASLR, and vDSO.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <BuildLinkLoadPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Symbols, Relocations &amp; Static vs. Dynamic Linking
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Symbol:</strong> Named function or global variable (e.g. <code>printf</code>).</li>
                      <li><strong>Relocation:</strong> A placeholder telling the linker/loader &ldquo;patch the final memory address of <code>printf</code> here once known.&rdquo;</li>
                      <li><strong>Static vs. Dynamic:</strong> Static linking copies library code directly into your binary; dynamic linking references shared <code>.so</code> files loaded at runtime by <code>ld-linux.so</code> (saving RAM across processes).</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Key Acronyms Expanded (Used Across Topic 2.4)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <li><strong>ELF:</strong> <em>Executable and Linkable Format</em> — Linux’s binary format for apps, <code>.so</code> libs, <code>.o</code> objects &amp; core dumps.</li>
                      <li><strong>W^X &amp; PIE + ASLR:</strong> <em>Write XOR Execute</em> page protection; <em>Position-Independent Executable</em> letting the kernel randomize every base address (<em>ASLR</em>) at load time.</li>
                      <li><strong>vDSO:</strong> <em>Virtual Dynamic Shared Object</em> — tiny kernel-mapped page letting user code call <code>clock_gettime()</code> in ~15 ns with zero syscall trap!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['ELF', 'symbol', 'relocation', 'static linking', 'dynamic linking', 'W^X', 'PIE', 'ASLR', 'vDSO'],
          notes: (
            <>
              <p>
                When you compile <code>hello.c</code> with <code>gcc hello.c -o hello</code>, three separate tools
                cooperate behind the scenes:
              </p>
              <ol>
                <li>
                  <strong>Compiler (<code>gcc -c</code>):</strong> Translates C into machine code inside{' '}
                  <code>hello.o</code>. Because the compiler only sees <code>hello.c</code>, it doesn’t know what
                  address <code>printf()</code> will live at — so it leaves a placeholder plus a{' '}
                  <strong>relocation record</strong>.
                </li>
                <li>
                  <strong>Linker (<code>ld</code> / <code>lld</code>):</strong> Combines all <code>.o</code> files,
                  resolves internal references, and produces an <strong>ELF</strong> binary. Under{' '}
                  <em>static linking</em>, it copies <code>printf</code>’s bytes straight from <code>libc.a</code>{' '}
                  into <code>hello</code>; under <em>dynamic linking</em> (the Linux default), it records a dependency
                  on <code>libc.so.6</code> so the dynamic loader resolves <code>printf</code> at startup.
                </li>
                <li>
                  <strong>Loader (<code>execve()</code> + <code>ld-linux.so</code>):</strong> Maps the ELF into RAM,
                  maps shared libraries and the kernel’s <strong>vDSO</strong> helper page, randomizes addresses via{' '}
                  <strong>ASLR</strong>, and starts your program!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'elf64-anatomy-segments-vs-sections',
          title: 'Anatomy of an ELF64 Binary: Segments (Execution) vs. Sections (Linking)',
          subtitle: 'One file, two tables — the kernel only cares about Program Headers, while linkers and debuggers read Section Headers.',
          tag: 'Binary Format',
          takeaway: 'Program Headers (PT_LOAD) tell the kernel which byte ranges to mmap with strict W^X page permissions; Section Headers (.text, .symtab) exist for linkers and debuggers and can be stripped without breaking execution.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Elf64TwoViewsSvg />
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
                <strong style={{ color: 'var(--accent)' }}>Program Header Decoder:</strong>{' '}
                <strong><code>PT_LOAD</code></strong> = loadable segment mapped into RAM by <code>execve()</code> with
                W^X permissions; <strong><code>PT_INTERP</code></strong> = Program Header naming the user-space dynamic
                linker (e.g. <code>/lib64/ld-linux-x86-64.so.2</code>);{' '}
                <strong><code>PT_GNU_RELRO</code></strong> = marks relocation tables to lock read-only after startup
                (Section 2.4.2); <strong><code>PT_GNU_STACK</code></strong> = enforces a non-executable (NX) stack.
              </div>
            </div>
          ),
          terms: ['ELF64', 'Elf64_Ehdr', 'PT_LOAD', 'PT_INTERP', 'PT_DYNAMIC', 'PT_GNU_STACK', '.text', '.rodata', '.data', '.bss', 'SHT_NOBITS'],
          notes: (
            <>
              <p>
                Every Linux executable, shared library (<code>.so</code>), object file (<code>.o</code>), and core
                dump uses <strong>ELF (Executable and Linkable Format)</strong>. Inspect any binary on your machine
                with <code>readelf -h -l -S /bin/ls</code>:
              </p>
              <ul>
                <li>
                  <strong>ELF Header (<code>Elf64_Ehdr</code> at offset 0):</strong> Begins with the 4-byte magic{' '}
                  <code>0x7f &apos;E&apos; &apos;L&apos; &apos;F&apos;</code>, architecture (<code>EM_X86_64</code> /{' '}
                  <code>EM_AARCH64</code>), type (<code>ET_EXEC</code> fixed-address executable vs.{' '}
                  <code>ET_DYN</code> for both shared libraries <em>and</em> modern PIE executables!), virtual entry
                  point (<code>e_entry</code>), and offsets to the Program Header and Section Header tables.
                </li>
                <li>
                  <strong>Execution View — Program Headers (<code>PT_LOAD</code>):</strong> The kernel’s{' '}
                  <code>execve()</code> loader reads <em>only</em> the Program Header Table. Modern linkers emit
                  separate page-aligned <code>PT_LOAD</code> segments enforcing <strong>W^X</strong> (Write XOR
                  Execute): <code>R--</code> for headers/<code>.rodata</code>, <code>R-X</code> for{' '}
                  <code>.text</code>/<code>.plt</code>, and <code>RW-</code> for <code>.data</code>/<code>.bss</code>.
                  Additionally, <code>PT_GNU_STACK</code> marks the stack non-executable (NX bit in page tables!).
                </li>
                <li>
                  <strong>Why <code>.bss</code> takes 0 bytes on disk:</strong> Suppose your C program declares{' '}
                  <code>static char arena[64 * 1024 * 1024];</code>. Because it is zero-initialized, the linker puts
                  it in <code>.bss</code> with section type <code>SHT_NOBITS</code> ("occupies no bytes in the file"):
                  inside the writable <code>PT_LOAD</code> header, <code>p_memsz</code> (in-memory size) is 64 MiB
                  larger than <code>p_filesz</code> (on-disk byte size). The kernel maps anonymous demand-zero pages
                  — zero disk bloat and instant startup!
                </li>
                <li>
                  <strong>Linking View — Section Headers:</strong> <code>.text</code>, <code>.rodata</code>,{' '}
                  <code>.data</code>, <code>.bss</code>, <code>.symtab</code>, and <code>.debug_*</code> guide the
                  linker (<code>ld</code>/<code>lld</code>) and tools like <code>gdb</code>/<code>perf</code>. Running{' '}
                  <code>strip app</code> deletes <code>.symtab</code> and debug sections, shrinking binaries dramatically
                  without touching a single <code>PT_LOAD</code> segment! (<code>PT_GNU_RELRO</code> tells the dynamic
                  loader which GOT pages to lock read-only — covered in Section 2.4.2.)
                </li>
              </ul>
              <Callout kind="production" title="Unifying Topics 2.1, 2.2 &amp; 2.4: Linux Core Dumps Are ELF Files (ET_CORE)!">
                When a process crashes on <code>SIGSEGV</code> (Topic 2.2.4), the kernel writes a{' '}
                <strong>Linux core dump</strong> formatted as an <strong>ELF64 file with <code>e_type = ET_CORE</code></strong>:
                its <code>PT_NOTE</code> segments store every thread’s saved <code>struct pt_regs</code> CPU registers
                and signal info (Topic 2.2.2), while its <code>PT_LOAD</code> segments snapshot the process’s writable
                virtual memory regions from <code>mm_struct</code> (Topic 2.1.1)! That is why <code>gdb ./app core</code>{' '}
                can reconstruct the exact stack backtrace and heap state offline!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'System V Application Binary Interface — AMD64 Architecture Processor Supplement & ELF-64 Specification',
              authors: 'H. J. Lu, Michael Matz, Jan Hubička, Andreas Jaeger',
              note: 'Defines ELF64 headers, PT_LOAD mapping rules, calling conventions, and dynamic linking tables.',
            },
          ],
        },
        {
          id: 'execve-loading-interp-auxv',
          title: 'Inside execve(): PT_INTERP, the Auxiliary Vector (auxv) & Entry to _start',
          subtitle: 'main() is NOT the first code that runs in your process — the kernel hands control to the dynamic linker first!',
          tag: 'Program Loading',
          takeaway: 'For dynamically linked binaries, execve() maps both the executable AND PT_INTERP (ld-linux.so), pushes auxv (vDSO, AT_RANDOM canary seed, AT_SECURE) onto the stack, and jumps to ld.so — which only later calls _start → main().',
          visual: <ExecveStackAuxvSvg />,
          terms: ['execve', 'load_elf_binary', 'PT_INTERP', 'ld-linux-x86-64.so.2', 'auxv', 'AT_ENTRY', 'AT_SYSINFO_EHDR', 'AT_RANDOM', 'AT_SECURE', '_start', '__libc_start_main'],
          notes: (
            <>
              <p>
                Run <code>LD_SHOW_AUXV=1 /bin/true</code> on any Linux host to print the exact Auxiliary Vector the
                kernel placed on the process’s stack! Here is the full chain from <code>execve()</code> to{' '}
                <code>main()</code>:
              </p>
              <ol>
                <li>
                  <strong>Kernel <code>load_elf_binary()</code>:</strong> Maps the executable’s <code>PT_LOAD</code>{' '}
                  segments (at a random ASLR base if PIE), sees <code>PT_INTERP</code> (typically{' '}
                  <code>/lib64/ld-linux-x86-64.so.2</code> on glibc or <code>/lib/ld-musl-x86_64.so.1</code> on
                  Alpine/musl), and maps the dynamic linker itself into memory.
                </li>
                <li>
                  <strong>Auxiliary Vector (<code>auxv</code>) on the stack:</strong> Right above <code>envp[]</code>,
                  the kernel writes binary key-value pairs so user space never has to make extra syscalls at startup:
                  <ul>
                    <li>
                      <code>AT_SYSINFO_EHDR</code>: Base address of the kernel-mapped <strong>vDSO</strong>{' '}
                      (Virtual Dynamic Shared Object), allowing <code>clock_gettime()</code> and{' '}
                      <code>getcpu()</code> to run purely in Ring 3 (~15 ns) with zero syscall traps!
                    </li>
                    <li>
                      <code>AT_RANDOM</code>: Pointer to 16 cryptographically random bytes generated by the kernel —
                      glibc copies the first 8 bytes into Thread-Local Storage (<code>%fs:0x28</code>) as the{' '}
                      <strong>stack canary</strong> (a secret guard word placed before each function’s return address
                      and verified before <code>ret</code> under <code>-fstack-protector-strong</code> to catch stack
                      buffer overflows!).
                    </li>
                    <li>
                      <code>AT_ENTRY</code> &amp; <code>AT_PHDR</code>: Tell <code>ld.so</code> where the main
                      binary’s <code>_start</code> and Program Headers live after ASLR randomization.
                    </li>
                    <li>
                      <code>AT_SECURE</code>: Set to <code>1</code> whenever the kernel elevates privileges via{' '}
                      <strong>SUID/SGID</strong> (set-user-ID / set-group-ID bits like <code>/usr/bin/sudo</code>) or
                      Linux <strong>file capabilities</strong> (fine-grained root privileges on a binary).
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>User-Space Bootstrap (<code>ld.so</code> → <code>_start</code> → <code>main()</code>):</strong>{' '}
                  The kernel returns to Ring 3 with <code>RIP = ld.so’s entry point</code>. <code>ld.so</code> reads{' '}
                  <code>PT_DYNAMIC</code>, recursively <code>mmap</code>s every required shared library listed in{' '}
                  <code>DT_NEEDED</code> (such as <code>libc.so.6</code>), applies relocations, runs C++ global
                  constructors in <code>.init_array</code>, and finally jumps to <code>AT_ENTRY</code> (the{' '}
                  <code>_start</code> stub linked from C runtime object <code>crt1.o</code>), which calls{' '}
                  <code>__libc_start_main(main, argc, argv, ...)</code>!
                </li>
              </ol>
              <Callout kind="production" title="Static vs. Dynamic Binaries (Go, Rust musl, Distroless Containers)">
                A purely statically linked ELF (e.g., <code>CGO_ENABLED=0 go build</code> or <code>gcc -static</code>)
                has <strong>no <code>PT_INTERP</code> segment</strong> at all — the kernel jumps straight to the
                binary’s own <code>e_entry</code> (<code>_start</code>). That’s why static Go/Rust binaries run inside
                a completely empty <code>FROM scratch</code> Docker container with zero <code>/lib64/ld-linux.so</code>{' '}
                installed!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-elf-segments-and-auxv',
          title: 'Retrieval Check: ELF Segments, .bss & FROM scratch Containers',
          subtitle: 'Apply ELF Program Headers and PT_INTERP to diagnose a classic Docker container startup failure.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario={`$ file ./my-service
./my-service: ELF 64-bit LSB pie executable, x86-64, dynamically linked,
              interpreter /lib64/ld-linux-x86-64.so.2, stripped
# You copy ./my-service into a 'FROM scratch' (empty) Docker image and run it.
# Linux returns: exec ./my-service: no such file or directory (ENOENT)!`}
              prompt="Why did Linux fail with ENOENT even though ./my-service clearly exists in the container — and did 'stripped' cause it?"
              options={[
                {
                  id: 'a',
                  label: 'Stripping removed Section Headers (.symtab), which Linux execve() needs to locate and map .text',
                  detail: 'Kernel load_elf_binary() parses Section Headers instead of Program Headers',
                },
                {
                  id: 'b',
                  label: 'Stripping is harmless; ENOENT means PT_INTERP’s /lib64/ld-linux-x86-64.so.2 is missing in scratch',
                  detail: 'execve() fails with ENOENT when the ELF interpreter specified by PT_INTERP is missing',
                },
                {
                  id: 'c',
                  label: 'The binary declared a large .bss array that overflowed the empty container’s rootfs quota',
                  detail: '.bss writes megabytes of zero bytes into the ELF file on disk',
                },
                {
                  id: 'd',
                  label: 'FROM scratch images lack the vDSO page, causing execve() to reject dynamically linked ELF64 files',
                  detail: 'AT_SYSINFO_EHDR must be installed on disk inside /lib64',
                },
              ]}
              correctId="b"
              explanation="This is one of the most infamous Docker debugging mysteries: 'no such file or directory' on a binary that is visibly right there! Stripping removes only Section Headers (.symtab/.debug_*), which the kernel completely ignores because load_elf_binary() reads ONLY Program Headers (PT_LOAD, PT_INTERP). Because ./my-service is dynamically linked, its PT_INTERP header asks the kernel to map /lib64/ld-linux-x86-64.so.2 — which is missing in FROM scratch (or differs from Alpine’s /lib/ld-musl-x86_64.so.1!), causing execve() to return ENOENT. Fix: compile a static binary (no PT_INTERP) or use a matching base image!"
            />
          ),
          terms: ['PT_INTERP', 'PT_LOAD', 'stripped', 'ENOENT', 'FROM scratch', 'ld-linux.so'],
          notes: (
            <p>
              Stripping debug sections (<code>.symtab</code>, <code>.debug_*</code>) shrinks binaries without affecting
              execution because <code>execve()</code> reads only Program Headers (<code>PT_LOAD</code>,{' '}
              <code>PT_INTERP</code>), never Section Headers. When a dynamically linked binary runs inside an empty{' '}
              <code>FROM scratch</code> container or across a glibc/musl mismatch, Linux fails with{' '}
              <code>ENOENT</code> (&ldquo;no such file or directory&rdquo;) because the interpreter path in{' '}
              <code>PT_INTERP</code> is missing from the container rootfs. Running{' '}
              <code>readelf -l ./app | grep interpreter</code> reveals the missing dynamic linker in seconds and tells
              you whether to switch to a static build or a matching base image.
            </p>
          ),
        },
      ],
    },
    {
      id: 'dynamic-linking-plt-got-and-hardening',
      number: '2.4.2',
      title: 'PLT/GOT Lazy Linking, RELRO Hardening & LD_PRELOAD',
      depth: 'internals',
      summary:
        'Trace lazy symbol binding through .plt, .got.plt, and _dl_runtime_resolve; compare PIE + ASLR and Partial vs. Full RELRO security/latency trade-offs; and master LD_PRELOAD interposition vs. AT_SECURE SUID defenses.',
      prerequisites: ['Section 2.4.1 (ELF64 Anatomy, PT_INTERP & auxv)'],
      terms: ['PIC', 'PLT', 'GOT', '.got.plt', '_dl_runtime_resolve', 'lazy binding', 'PIE', 'ASLR', 'Partial RELRO', 'Full RELRO', 'BIND_NOW', 'LD_PRELOAD', 'RTLD_NEXT', 'AT_SECURE'],
      slides: [
        {
          id: 'plt-got-lazy-linking-sequence',
          title: 'Lazy Dynamic Linking via PLT & GOT (Step-by-Step)',
          subtitle: 'Step through the first call to printf() vs. every subsequent call — how Linux keeps .text 100% read-only and shared across processes.',
          tag: 'Interactive Sequence',
          takeaway: 'PIC keeps .text immutable and shared in physical RAM across all processes by routing external calls through a tiny .plt stub and a per-process .got.plt pointer patched lazily on first use.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <SequenceDiagram
                title="Lazy Symbol Resolution: First Call vs. Cached Call to printf() (x86-64 ELF)"
                actors={[
                  { id: 'app', label: 'App (.text)', sublabel: 'RX · Shared RAM' },
                  { id: 'plt', label: '.plt Stub', sublabel: 'RX · Trampoline' },
                  { id: 'got', label: '.got.plt', sublabel: 'RW · Per-Process' },
                  { id: 'ld', label: 'ld-linux.so', sublabel: '_dl_runtime_resolve' },
                ]}
                steps={[
                  {
                    from: 'app',
                    to: 'plt',
                    label: '1st call: call printf@plt',
                    cost: 'PC-rel',
                    detail:
                      'Compiled code never hardcodes libc’s ASLR address. Instead, .text executes a fixed PC-relative call to printf@plt inside the same binary — keeping .text 100% read-only and shareable across 100 processes!',
                  },
                  {
                    from: 'plt',
                    to: 'got',
                    label: 'jmp *printf@got.plt(%rip)',
                    cost: '1st time',
                    detail:
                      'The PLT trampoline performs an indirect jump through the per-process Global Offset Table slot .got.plt[printf], using %rip-relative addressing (a fixed offset from the current instruction pointer so it works at any randomized ASLR base).',
                  },
                  {
                    from: 'got',
                    to: 'plt',
                    label: 'Points back to next .plt instruction!',
                    kind: 'return',
                    detail:
                      'Before resolution, the linker pre-populated .got.plt[printf] with the address of the very next instruction in printf@plt (push reloc_idx; jmp PLT[0]) — a clever self-bootstrapping trampoline!',
                  },
                  {
                    from: 'plt',
                    to: 'ld',
                    label: 'PLT[0]: push link_map; jmp _dl_runtime_resolve',
                    cost: '~1–5 µs',
                    detail:
                      'PLT[0] pushes this binary’s struct link_map pointer (from GOT[1]) alongside printf’s relocation index and jumps into ld-linux.so’s _dl_runtime_resolve (from GOT[2]).',
                  },
                  {
                    from: 'ld',
                    to: 'got',
                    label: 'Resolve "printf" in libc.so & PATCH .got.plt[printf]',
                    detail:
                      '_dl_runtime_resolve looks up "printf" in loaded shared libraries’ fast symbol hash tables (DT_GNU_HASH), finds libc.so’s randomized runtime address (e.g. 0x7f9a_1205_4210), and overwrites .got.plt[printf] with that true address!',
                  },
                  {
                    from: 'ld',
                    to: 'app',
                    label: 'Tail-jump to libc printf() → returns to App',
                    kind: 'return',
                    detail:
                      'ld.so restores all argument registers (%rdi, %rsi, ...) and jumps directly into libc’s printf(). When printf finishes, ret returns directly to App as if nothing unusual happened!',
                  },
                  {
                    from: 'app',
                    to: 'got',
                    label: '2nd+ calls: call printf@plt → jmp *(.got.plt) → libc!',
                    cost: '~2–3 cyc',
                    detail:
                      'On every subsequent call forever, .got.plt[printf] ALREADY holds libc’s real address! The CPU takes one predicted indirect branch straight into libc’s printf — _dl_runtime_resolve is NEVER invoked again!',
                  },
                ]}
              />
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
                <strong style={{ color: 'var(--purple)' }}>Dynamic Linking Acronyms:</strong>{' '}
                <strong>PIC</strong> = Position-Independent Code (<code>%rip</code>-relative machine code runnable at
                any ASLR address without editing <code>.text</code>); <strong>PLT</strong> = Procedure Linkage Table
                (small read-only/exec trampoline stubs like <code>printf@plt</code>); <strong>GOT</strong> = Global
                Offset Table (per-process pointer table patched with resolved library addresses).
              </div>
            </div>
          ),
          terms: ['PIC', 'PLT', 'GOT', '.got.plt', '_dl_runtime_resolve', 'DT_GNU_HASH', 'lazy binding', 'link_map'],
          notes: (
            <>
              <p>
                <strong>Why does ELF need BOTH a <code>.plt</code> and a <code>.got</code> instead of just patching
                the <code>call</code> instruction in <code>.text</code>?</strong>
              </p>
              <ul>
                <li>
                  <strong>Shared Physical Memory (Code Sharing):</strong> If 200 containers on a Linux host load{' '}
                  <code>libc.so.6</code> (2 MiB of code), the kernel maps the <em>exact same physical RAM pages</em>{' '}
                  of <code>libc.so.6</code>’s <code>.text</code> read-only into all 200 address spaces (only 2 MiB
                  total RAM, not 400 MiB!). If the loader patched call targets directly inside <code>.text</code>{' '}
                  (old-school <em>text relocations</em>), Copy-on-Write would duplicate every page privately per
                  process AND violate <strong>W^X</strong> security!
                </li>
                <li>
                  <strong>Position-Independent Code (<code>-fPIC</code>):</strong> Instead, every external function
                  call goes through an immutable <code>.plt</code> stub that reads a <strong>per-process writable
                  pointer</strong> inside <code>.got.plt</code> via <code>%rip</code>-relative addressing (constant
                  distance between <code>.text</code> and <code>.got</code> regardless of where ASLR places the
                  binary!).
                </li>
                <li>
                  <strong>Why lazy binding was invented:</strong> A giant GUI app or C++ binary linking 50 shared
                  libraries may reference 10,000 external functions, yet only call 400 of them in a typical run.
                  Lazy binding avoids resolving the other 9,600 symbols at startup — <em>unless</em> you opt into{' '}
                  <strong>Full RELRO</strong> for security (next slide!).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'elf-security-hardening-relro-preload',
          title: 'Binary Hardening: PIE + ASLR & Partial vs. Full RELRO',
          subtitle: 'Why modern Linux distros trade a few milliseconds of startup time to lock the entire GOT read-only before main().',
          tag: 'Memory Hardening',
          fragments: 1,
          takeaway: 'PIE + ASLR eliminates fixed-address ROP gadgets; Full RELRO (-Wl,-z,relro,-z,now) resolves every symbol eagerly at startup and calls mprotect(PROT_READ) on .got.plt to stop GOT-overwrite exploits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <RelroPermissionsSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. PIE + ASLR (Defeating Fixed-Address ROP)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Legacy <code>ET_EXEC</code> binaries load <code>.text</code> at a fixed address (<code>0x400000</code>),
                      letting attackers chain existing code snippets (<strong>ROP</strong> — <em>Return-Oriented
                      Programming</em> gadgets). Compiling <strong>PIE (<code>-fPIE -pie</code>)</strong> emits{' '}
                      <code>ET_DYN</code> with <code>%rip</code>-relative code so ASLR randomizes{' '}
                      <strong>.text, .got, heap, mmap, AND stack</strong>!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Partial vs. Full RELRO (Relocation Read-Only)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Partial RELRO</strong> must leave <code>.got.plt</code> writable for lazy PLT binding —
                      so an arbitrary-write bug can still overwrite <code>free@got.plt → system()</code>!{' '}
                      <strong>Full RELRO (<code>DF_BIND_NOW</code>)</strong> resolves all symbols eagerly at load time,
                      then invokes <code>mprotect(PROT_READ)</code> (revoking write permission) on the entire GOT before{' '}
                      <code>main()</code> runs!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['PIE', 'ASLR', 'ROP', 'ET_DYN', 'Partial RELRO', 'Full RELRO', 'PT_GNU_RELRO', 'BIND_NOW', 'mprotect', 'GOT overwrite'],
          notes: (
            <>
              <p>
                Verify the exact hardening posture of any production Linux binary with <code>checksec --file=/bin/sshd</code>{' '}
                (or <code>readelf -l -d</code>): you want to see <strong>PIE enabled</strong>,{' '}
                <strong>Full RELRO</strong> (<code>PT_GNU_RELRO</code> + <code>BIND_NOW</code>),{' '}
                <strong>NX stack</strong> (<code>PT_GNU_STACK</code> without <code>E</code>), and{' '}
                <strong>Stack Canary</strong> (<code>__stack_chk_fail</code>).
              </p>
              <Callout kind="invariant" title="The Fundamental Security vs. Latency Trade-off of Full RELRO">
                Lazy binding and read-only <code>.got.plt</code> are <strong>mutually exclusive</strong>: if{' '}
                <code>_dl_runtime_resolve</code> must patch <code>.got.plt[fn]</code> on the first call during normal
                execution, then <code>.got.plt</code> MUST be mapped <code>RW-</code> — which means an attacker with a
                memory-write primitive can patch it too! Full RELRO pays the upfront CPU + page-fault cost of resolving
                all dynamic symbols during <code>ld.so</code> startup so the kernel can permanently revoke write
                permission on the entire GOT via <code>mprotect(PROT_READ)</code> before a single line of untrusted
                input is ever processed.
              </Callout>
            </>
          ),
        },
        {
          id: 'ld-preload-and-at-secure',
          title: 'LD_PRELOAD Interposition, AT_SECURE Defense & Linker Triage',
          subtitle: 'Swap allocators or trace syscalls without recompiling — and diagnose Docker dynamic-linker breakages in seconds.',
          tag: 'Interposition & Triage',
          fragments: 1,
          takeaway: 'LD_PRELOAD hijacks dynamic symbol lookup (chaining via dlsym(RTLD_NEXT)); AT_SECURE=1 neutralizes it on SUID binaries — and ldd / LD_DEBUG=libs / readelf -d diagnose every missing-.so or glibc mismatch.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    1. LD_PRELOAD &amp; AT_SECURE SUID Guard
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Symbol Interposition:</strong> Setting <code>LD_PRELOAD=/lib/libjemalloc.so</code>{' '}
                      places that library <em>first</em> in <code>ld.so</code>’s lookup order — transparently swapping{' '}
                      <code>malloc()</code>, <code>connect()</code>, or <code>clock_gettime()</code> without
                      recompiling! Wrappers forward to the real function via{' '}
                      <code>dlsym(RTLD_NEXT, &quot;malloc&quot;)</code> (&ldquo;find next definition&rdquo;).
                    </li>
                    <li>
                      <strong>Static binary bypass:</strong> Static Go binaries make direct <code>SYSCALL</code>{' '}
                      instructions without <code>ld.so</code>, ignoring <code>LD_PRELOAD</code> completely.
                    </li>
                    <li>
                      <strong>SUID Defense (<code>AT_SECURE=1</code>):</strong> On SUID/SGID/capability binaries (
                      <code>sudo</code>, <code>passwd</code>), the kernel sets <code>AT_SECURE=1</code> in{' '}
                      <code>auxv</code> — forcing <code>ld.so</code> to ignore <code>LD_PRELOAD</code> and{' '}
                      <code>LD_LIBRARY_PATH</code>!
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Linux Dynamic Linker Incident Triage (Docker / Prod)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.35rem' }}>
                    <div className="kv-row">
                      <span className="mono">ldd ./app</span>
                      <span style={{ color: 'var(--text-secondary)' }}>List resolved <code>.so</code> paths &amp; missing libs</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono">LD_DEBUG=libs ./app</span>
                      <span style={{ color: 'var(--text-secondary)' }}>Trace exact <code>ld.so</code> search path order</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono">GLIBC_2.34 not found</span>
                      <span style={{ color: 'var(--text-secondary)' }}>Built on newer distro than container runtime (glibc symbol versioning!)</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono">RPATH vs. RUNPATH</span>
                      <span style={{ color: 'var(--text-secondary)' }}><code>DT_RPATH</code> overrides <code>LD_LIBRARY_PATH</code> &amp; applies transitively; modern <code>DT_RUNPATH</code> yields to <code>LD_LIBRARY_PATH</code> &amp; is direct-only!</span>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['LD_PRELOAD', 'RTLD_NEXT', 'dlsym', 'AT_SECURE', 'ldd', 'LD_DEBUG', 'glibc symbol versioning', 'DT_RPATH', 'DT_RUNPATH'],
          notes: (
            <>
              <p>
                Walk through Panel 1 first to see how dynamic-linker symbol resolution becomes both a powerful
                debugging/profiling hook and a classic privilege-escalation risk:
              </p>
              <ol>
                <li>
                  <strong>Interposing with <code>LD_PRELOAD</code> &amp; <code>RTLD_NEXT</code>:</strong> Setting{' '}
                  <code>LD_PRELOAD</code> tells <code>ld.so</code> to search your library <em>before</em>{' '}
                  <code>libc.so.6</code> when binding symbols. A wrapper can inspect or time calls to{' '}
                  <code>malloc()</code> or <code>connect()</code> and forward to the original symbol via{' '}
                  <code>dlsym(RTLD_NEXT, ...)</code> — though purely static binaries (like Go with{' '}
                  <code>CGO_ENABLED=0</code>) issue raw <code>SYSCALL</code> instructions without <code>ld.so</code> and
                  bypass <code>LD_PRELOAD</code> entirely.
                </li>
                <li>
                  <strong>Why <code>AT_SECURE=1</code> disables <code>LD_PRELOAD</code>:</strong> If a user could run{' '}
                  <code>LD_PRELOAD=/tmp/evil.so sudo</code>, the preloaded code would execute as <code>root</code>!
                  Whenever <code>execve()</code> elevates privileges (SUID/SGID or Linux file capabilities), the kernel
                  sets <code>AT_SECURE=1</code> in <code>auxv</code> so <code>ld.so</code> enters secure-execution mode
                  and ignores <code>LD_PRELOAD</code> and <code>LD_LIBRARY_PATH</code>.
                </li>
              </ol>
              <Callout kind="production" title="Real-World Docker Linker Pitfalls: glibc Versioning &amp; RPATH vs. RUNPATH">
                Two recurring CI/Docker production failures explained purely by ELF dynamic linking:
                <ol style={{ marginTop: '0.35rem', marginBottom: 0 }}>
                  <li>
                    <strong><code>version &apos;GLIBC_2.34&apos; not found</code>:</strong> glibc tags every exported
                    symbol with a minimum version (inspect with <code>readelf --version-info ./app</code>). Compiling
                    on Ubuntu 24.04 and copying the binary into an older Debian 11 container fails at startup because
                    the older <code>libc.so.6</code> lacks those symbol versions — build inside the oldest target
                    glibc container (e.g. <code>manylinux</code>) or compile statically with <code>musl</code>!
                  </li>
                  <li>
                    <strong><code>DT_RPATH</code> vs. <code>DT_RUNPATH</code> (<code>readelf -d ./app</code>):</strong>{' '}
                    Modern linkers emit <code>DT_RUNPATH</code> instead of legacy <code>DT_RPATH</code>. Unlike{' '}
                    <code>RPATH</code>, <code>RUNPATH</code> is searched <em>after</em> <code>LD_LIBRARY_PATH</code>{' '}
                    and is <strong>not</strong> inherited by transitive dependencies (if <code>app</code> loads{' '}
                    <code>libA.so</code> which loads <code>libB.so</code>, <code>app</code>’s <code>RUNPATH</code>{' '}
                    won’t help <code>libA.so</code> find <code>libB.so</code>!). Run <code>LD_DEBUG=libs ./app</code>{' '}
                    to watch <code>ld.so</code> print every directory it tries in exact precedence order!
                  </li>
                </ol>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Manual Pages: ld.so(8) — Dynamic Linker/Loader & Secure-Execution Mode',
              authors: 'Michael Kerrisk & Linux man-pages project',
              note: 'Documents LD_PRELOAD resolution order, RTLD_NEXT, RPATH/RUNPATH precedence, and AT_SECURE=1.',
            },
            {
              label: 'How To Write Shared Libraries',
              authors: 'Ulrich Drepper',
              year: 2011,
              note: 'Definitive deep dive into ELF PIC, PLT/GOT mechanics, DT_GNU_HASH, and RELRO startup costs.',
            },
          ],
        },
        {
          id: 'check-elf-relro-and-lazy-binding',
          title: 'Retrieval Check: Partial vs. Full RELRO & Lazy PLT Binding',
          subtitle: 'Connect ELF lazy binding mechanics directly to exploit mitigation and startup latency.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario={`$ checksec --file=./api-gateway
PIE:    PIE enabled
NX:     NX enabled
RELRO:  Partial RELRO   # compiled with -Wl,-z,relro (WITHOUT -z,now)`}
              prompt="Even though Partial RELRO is enabled on ./api-gateway, a security audit flags that an attacker with an arbitrary-write bug can still hijack external function calls like free() or printf(). Why, and how does Full RELRO stop it?"
              options={[
                {
                  id: 'a',
                  label: 'Partial RELRO leaves .text writable so attackers rewrite call stubs; Full RELRO marks .text read-only.',
                },
                {
                  id: 'b',
                  label: 'Partial RELRO keeps .got.plt writable for lazy binding; Full RELRO binds eagerly and marks GOT RO.',
                },
                {
                  id: 'c',
                  label: 'Partial RELRO disables ASLR on libc.so; Full RELRO re-enables ASLR via AT_RANDOM at load time.',
                },
                {
                  id: 'd',
                  label: 'Partial RELRO permits LD_PRELOAD on SUID binaries; Full RELRO enforces AT_SECURE=1 in auxv.',
                },
              ]}
              correctId="b"
              explanation="Under Partial RELRO (-Wl,-z,relro), .text is already read-only (W^X), and sections like .dynamic and .init_array are marked PROT_READ after startup — BUT .got.plt MUST stay writable because lazy binding needs _dl_runtime_resolve to overwrite .got.plt entries on the first call to each library function. Adding -z,now (Full RELRO / DF_BIND_NOW) forces ld.so to resolve every external function eagerly during startup and call mprotect(PROT_READ) over the entire GOT before main() runs — closing the GOT-overwrite vector at the cost of slightly higher startup latency."
            />
          ),
          terms: ['Partial RELRO', 'Full RELRO', '.got.plt', 'lazy binding', 'BIND_NOW', 'GOT overwrite'],
          notes: (
            <p>
              Notice how cleanly ELF internals explain security hardening: once you understand how <code>.plt</code>{' '}
              and <code>.got.plt</code> interact with <code>_dl_runtime_resolve</code>, the exact reason why Partial
              RELRO falls short — and why Full RELRO trades startup time for immutability — becomes completely
              obvious rather than a memorized flag!
            </p>
          ),
        },
      ],
    },
  ],
};
