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

function DemandPagingRestartSvg() {
  return (
    <svg
      viewBox="0 0 820 278"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Five-step demand paging cycle: CPU instruction faults on P=0 PTE, saves RIP and CR2, kernel validates VMA and installs zeroed frame, IRETQ returns to exact RIP, and CPU replays instruction transparently"
    >
      <defs>
        <marker id="dprArrAcc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dprArrWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="dprArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Title */}
      <text x="410" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        The Demand Paging Contract: Fault → Kernel Fixup → Exact Instruction Replay
      </text>

      {/* Step 1: User instruction */}
      <rect x="14" y="30" width="144" height="106" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="86" y="49" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        1. User Executes
      </text>
      <text x="86" y="68" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        RIP = 0x401204
      </text>
      <text x="86" y="84" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        mov [rax], 42
      </text>
      <text x="86" y="106" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        MMU walks PTE →
      </text>
      <text x="86" y="121" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Sees Present P = 0!
      </text>

      <path d="M 158 83 L 180 83" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#dprArrWarn)" />

      {/* Step 2: Hardware Trap */}
      <rect x="182" y="30" width="146" height="106" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="255" y="49" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        2. CPU Traps #PF
      </text>
      <text x="255" y="69" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        CR2 ← faulting VA
      </text>
      <text x="255" y="85" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Save RIP=0x401204
      </text>
      <text x="255" y="101" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Push err = 0x06
      </text>
      <text x="255" y="121" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Enters Ring 0 handler
      </text>

      <path d="M 328 83 L 350 83" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dprArrAcc)" />

      {/* Step 3: OS Kernel Fixup */}
      <rect x="352" y="30" width="156" height="106" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="430" y="49" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        3. OS Populates PTE
      </text>
      <text x="430" y="69" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        a) Check VMA(CR2) legal
      </text>
      <text x="430" y="86" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        b) Alloc &amp; zero 4K frame
      </text>
      <text x="430" y="103" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        c) Write PTE (P=1, RW=1)
      </text>
      <text x="430" y="121" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--purple)">
        (If illegal → SIGSEGV)
      </text>

      <path d="M 508 83 L 530 83" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#dprArrOk)" />

      {/* Step 4: IRETQ */}
      <rect x="532" y="30" width="126" height="106" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="595" y="49" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        4. IRETQ Return
      </text>
      <text x="595" y="72" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Restores Ring 3
      </text>
      <text x="595" y="88" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        registers &amp; exact
      </text>
      <text x="595" y="105" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        RIP = 0x401204
      </text>
      <text x="595" y="122" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        (NOT next instr!)
      </text>

      <path d="M 658 83 L 680 83" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#dprArrOk)" />

      {/* Step 5: Transparent Replay */}
      <rect x="682" y="30" width="124" height="106" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="744" y="49" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        5. Replays &amp; Hits!
      </text>
      <text x="744" y="72" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        mov [rax], 42
      </text>
      <text x="744" y="92" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        PTE is now P=1!
      </text>
      <text x="744" y="108" textAnchor="middle" fontSize="8.7" fill="var(--ok)" fontWeight="700">
        App never knew
      </text>
      <text x="744" y="122" textAnchor="middle" fontSize="8.7" fill="var(--ok)" fontWeight="700">
        a fault happened!
      </text>

      {/* Bottom Row: brk() vs mmap() and Overcommit Modes */}
      <rect x="14" y="152" width="388" height="114" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="208" y="172" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        How User Programs Request Virtual Memory
      </text>
      <text x="28" y="193" fontSize="9.3" fill="var(--text-secondary)">
        • <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">brk() / sbrk()</tspan>: Moves single top-of-heap boundary upward.
      </text>
      <text x="28" y="211" fontSize="9.3" fill="var(--text-secondary)">
        • <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">mmap()</tspan>: Creates a VMA (Virtual Memory Area) anywhere —
      </text>
      <text x="38" y="226" fontSize="9.1" fill="var(--text-muted)">
        anonymous (zeroed RAM) or file-backed (binaries, libs, DB files).
      </text>
      <text x="28" y="248" fontSize="9.1" fontWeight="700" fill="var(--ok)">
        Both reserve VMAs only — physical frames arrive lazily (Steps 1–5)!
      </text>

      <rect x="416" y="152" width="390" height="114" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="611" y="172" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Linux Memory Overcommit (vm.overcommit_memory)
      </text>
      <text x="430" y="193" fontSize="9.2" fill="var(--text-secondary)">
        • <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">0 (heuristic)</tspan>: Allows reasonable overcommit; rejects giant allocs.
      </text>
      <text x="430" y="212" fontSize="9.2" fill="var(--text-secondary)">
        • <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">1 (always)</tspan>: Always allow mmap() (helps Redis fork() on tight RAM).
      </text>
      <text x="430" y="231" fontSize="9.2" fill="var(--text-secondary)">
        • <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">2 (strict)</tspan>: Cap at Swap + ratio×RAM (returns ENOMEM, no OOM).
      </text>
      <text x="430" y="252" fontSize="8.8" fill="var(--text-muted)">
        Overcommit works because most reserved virtual pages are never written!
      </text>
    </svg>
  );
}

function LazyAllocationSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Lazy mmap allocates only a VMA until first touch faults in physical frames"
    >
      <defs>
        <marker id="dpArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dpOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Step 1: mmap */}
      <rect x="14" y="18" width="235" height="186" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="131" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        1. mmap(1 GiB, PROT_RW)
      </text>
      <rect x="28" y="54" width="207" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="131" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        vm_area_struct (~200 B)
      </text>
      <text x="131" y="88" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [0x7f00.. - 0x7f40..] VM_READ|WRITE
      </text>
      <rect x="28" y="112" width="207" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="131" y="133" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Leaf PTEs: NONE (P=0)
      </text>
      <text x="131" y="172" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Physical RAM used: 0 KiB
      </text>
      <text x="131" y="189" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Returns in ~1 µs (VMA tree insert only)
      </text>

      {/* Arrow 1->2 */}
      <path d="M 250 110 L 284 110" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dpArrow)" />

      {/* Step 2: First Read */}
      <rect x="288" y="18" width="242" height="186" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="409" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        2. First Read (page[0])
      </text>
      <rect x="302" y="54" width="214" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="409" y="76" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        #PF (P=0, W/R=0) → Minor Fault
      </text>
      <rect x="302" y="102" width="214" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="409" y="120" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Shared ZERO_PAGE (RO!)
      </text>
      <text x="409" y="136" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        PTE: P=1, R/W=0 → global zero frame
      </text>
      <text x="409" y="172" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Still 0 private frames allocated!
      </text>
      <text x="409" y="189" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Sparse reads cost zero private DRAM
      </text>

      {/* Arrow 2->3 */}
      <path d="M 531 110 L 565 110" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#dpOk)" />

      {/* Step 3: First Write */}
      <rect x="569" y="18" width="237" height="186" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="687" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        3. First Write (page[0] = 42)
      </text>
      <rect x="583" y="54" width="209" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="687" y="76" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        #PF → Alloc &amp; zero 4 KiB frame
      </text>
      <rect x="583" y="102" width="209" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="687" y="120" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Private 4 KiB Frame (PFN)
      </text>
      <text x="687" y="136" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        PTE: P=1, R/W=1, D=1 → Private RAM
      </text>
      <text x="687" y="172" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Physical RAM used: 4 KiB / 1 GiB
      </text>
      <text x="687" y="189" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Remaining 262,143 pages stay unbacked
      </text>
    </svg>
  );
}

function CowVisualizedSvg() {
  return (
    <svg
      viewBox="0 0 820 278"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Copy-on-Write before and after write: Parent and Child PTEs initially share one read-only physical frame with refcount=2, then on Child write the kernel copies 4 KiB into a private writable frame"
    >
      <defs>
        <marker id="cowAcc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="cowPurp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker id="cowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* LEFT PANEL: Immediately After fork() */}
      <rect x="12" y="10" width="380" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="202" y="30" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        1. Right After fork(): Shared Read-Only (0 Bytes Copied!)
      </text>

      {/* Parent PTE */}
      <rect x="24" y="44" width="148" height="48" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="98" y="63" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">Parent PTE</text>
      <text x="98" y="80" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        VA 0x5555 → R/W=0
      </text>

      {/* Child PTE */}
      <rect x="24" y="114" width="148" height="48" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="98" y="133" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">Child PTE</text>
      <text x="98" y="150" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        VA 0x5555 → R/W=0
      </text>

      {/* Shared Frame */}
      <rect x="224" y="66" width="154" height="74" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="301" y="86" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        PFN 0x4200 (4 KiB)
      </text>
      <text x="301" y="104" textAnchor="middle" fontSize="9.2" fill="var(--text)">Shared Heap Data</text>
      <text x="301" y="122" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        refcount=2 · mapcount=2
      </text>

      <path d="M 172 68 C 196 68, 198 92, 222 92" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#cowAcc)" />
      <path d="M 172 138 C 196 138, 198 114, 222 114" fill="none" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#cowPurp)" />

      <text x="202" y="192" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Reads by either process run at full DRAM speed (0 faults, 0 copies)
      </text>

      {/* Middle Arrow */}
      <path d="M 394 108 L 424 108" stroke="var(--warn)" strokeWidth="2.4" markerEnd="url(#cowOk)" />
      <text x="409" y="96" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">Child</text>
      <text x="409" y="124" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">Writes!</text>

      {/* RIGHT PANEL: After Child Write (#PF 0x07) */}
      <rect x="428" y="10" width="380" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="618" y="30" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        2. Child Writes → #PF(0x07) Allocates Private Copy
      </text>

      {/* Parent PTE */}
      <rect x="440" y="44" width="148" height="48" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="514" y="63" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">Parent PTE</text>
      <text x="514" y="80" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        VA 0x5555 → R/W=0
      </text>

      {/* Child PTE */}
      <rect x="440" y="116" width="148" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="514" y="135" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">Child PTE (Private)</text>
      <text x="514" y="152" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        VA 0x5555 → R/W=1
      </text>

      {/* Parent Frame */}
      <rect x="634" y="42" width="160" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="714" y="61" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        PFN 0x4200 (Original)
      </text>
      <text x="714" y="81" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ref=1 · map=1 (sole!)
      </text>

      {/* Child New Frame */}
      <rect x="634" y="114" width="160" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="714" y="133" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        PFN 0x8900 (4K Copy)
      </text>
      <text x="714" y="153" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        ref=1 · map=1 (writable)
      </text>

      <path d="M 588 68 L 632 68" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#cowAcc)" />
      <path d="M 588 140 L 632 140" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#cowOk)" />

      <text x="618" y="192" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Powers fast fork()+exec() shells &amp; Redis BGSAVE point-in-time snapshots
      </text>

      {/* BOTTOM BAR: Defining refcount vs mapcount */}
      <rect x="12" y="218" width="796" height="50" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="238" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Key Kernel Counters on Every Physical Frame:
      </text>
      <text x="26" y="256" fontSize="9" fill="var(--text-secondary)">
        <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">mapcount</tspan> = # of user PTEs currently mapping this frame (0 = unmapped).{'   '}
        <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">refcount</tspan> = ALL live holders (PTEs + page cache + kernel/DMA pins; frame freed only at 0).
      </text>
    </svg>
  );
}

function ForkCliffTimelineSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Timeline comparing fork() on a 100 GiB heap causing a 100-400 ms PTE duplication pause and post-fork COW storm versus posix_spawn/vfork finishing in ~50 microseconds with zero PTE copies"
    >
      {/* Top Lane: fork() on 100 GiB Heap */}
      <rect x="12" y="10" width="796" height="104" rx="8" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="26" y="29" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        fork() on a 100 GiB Heap (26.2M Leaf PTEs ≈ 200 MiB of Page Tables)
      </text>

      <rect x="26" y="42" width="110" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="81" y="61" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">Normal QPS</text>
      <text x="81" y="76" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">p99 ~0.3 ms</text>

      <rect x="142" y="42" width="318" height="44" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="301" y="60" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        FREEZE: 100–400 ms fork() Stall!
      </text>
      <text x="301" y="76" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Copy 200 MiB PTEs + mark R/W=0 + cross-core TLB shootdowns
      </text>

      <rect x="466" y="42" width="326" height="44" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="629" y="60" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        Post-fork COW Storm (Redis BGSAVE)
      </text>
      <text x="629" y="76" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Every parent write traps #PF(0x07) + 4K copy → tail latency &amp; RSS spike!
      </text>

      <text x="26" y="103" fontSize="8.7" fill="var(--text-muted)">
        Even if the child calls execve() 1 µs later (throwing away all 200 MiB of copied PTEs!), the parent already paid the full O(RSS) stall!
      </text>

      {/* Bottom Lane: posix_spawn() / vfork() */}
      <rect x="12" y="124" width="796" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="26" y="143" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        posix_spawn() / clone(CLONE_VM | CLONE_VFORK) — O(1) Subprocess Launch (~50 µs)
      </text>
      <rect x="26" y="152" width="110" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="81" y="170" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">Normal QPS</text>

      <rect x="142" y="152" width="142" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="213" y="170" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        ~50 µs · 0 PTE copy!
      </text>

      <rect x="290" y="152" width="502" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="541" y="170" textAnchor="middle" fontSize="9.2" fill="var(--text)">
        Child borrows parent’s mm_struct until execve() installs a fresh empty address space — ZERO COW storm!
      </text>
    </svg>
  );
}

function UserfaultfdLiveMigrationSvg() {
  return (
    <svg
      viewBox="0 0 820 176"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="userfaultfd post-copy live VM migration flow: guest page fault pauses thread, kernel notifies userspace handler over uffd fd, handler fetches page over RDMA/TCP and installs it via UFFDIO_COPY"
    >
      <defs>
        <marker id="uffdArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="uffdOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="156" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="410" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        userfaultfd (Post-Copy Live VM Migration &amp; Userspace Page Fault Handling)
      </text>

      {/* Box 1 */}
      <rect x="24" y="44" width="164" height="92" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="106" y="63" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">1. vCPU Touch</text>
      <text x="106" y="81" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">VM resumed on Dest Host</text>
      <text x="106" y="96" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">hits unmigrated page →</text>
      <text x="106" y="114" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">#PF pauses vCPU</text>

      <path d="M 188 90 L 214 90" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#uffdArr)" />

      {/* Box 2 */}
      <rect x="216" y="44" width="174" height="92" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="303" y="63" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">2. Kernel → uffd fd</text>
      <text x="303" y="81" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">VMA registered with</text>
      <text x="303" y="96" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">UFFDIO_REGISTER_MISSING</text>
      <text x="303" y="114" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Queues event to handler</text>

      <path d="M 390 90 L 416 90" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#uffdArr)" />

      {/* Box 3 */}
      <rect x="418" y="44" width="174" height="92" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="505" y="63" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">3. Userspace Fetch</text>
      <text x="505" y="81" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">QEMU handler reads fd,</text>
      <text x="505" y="96" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">fetches exact 4 KiB page</text>
      <text x="505" y="114" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">from Src Host (RDMA/TCP)</text>

      <path d="M 592 90 L 618 90" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#uffdOk)" />

      {/* Box 4 */}
      <rect x="620" y="44" width="174" height="92" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="707" y="63" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">4. UFFDIO_COPY</text>
      <text x="707" y="81" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">ioctl() atomically maps</text>
      <text x="707" y="96" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">fetched frame into PTE</text>
      <text x="707" y="114" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">&amp; wakes paused vCPU!</text>

      <text x="410" y="155" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Also powers CRIU lazy container restore and concurrent garbage-collector read/write barriers without custom kernel modules.
      </text>
    </svg>
  );
}

const DIRTY_COW_CODE = `// Simplified Linux < 4.8.3 mm/gup.c (__get_user_pages)
retry:
  page = follow_page_mask(vma, address, foll_flags, &ctx);
  if (!page) {
      // Fault in page (with FOLL_WRITE on RO VMA via FOLL_FORCE)
      ret = faultin_page(tsk, vma, address, &foll_flags, &nonblocking);
      // BUG: after COW break succeeded, faultin_page() CLEARED FOLL_WRITE!
      // Thread B races right here: madvise(addr, 4096, MADV_DONTNEED)
      // -> zaps the private COW PTE back to clean RO page-cache PTE!
      goto retry;
  }
  // On retry without FOLL_WRITE, follow_page_mask() returns the
  // READ-ONLY page-cache page of /etc/passwd and writes directly to it!

// Modern Fix (Linux 4.8.3+ & 5.6+ FOLL_PIN):
// 1. Replace FOLL_WRITE clearing with explicit FOLL_COW flag check:
//    can_follow_write_pte() requires PTE dirty + exclusive COW state.
// 2. For RDMA / NVMe DMA: pin_user_pages() sets FOLL_PIN -> increments
//    page->_refcount by GUP_PIN_COUNTING_BIAS (1024), so do_wp_page()
//    checks folio_maybe_dma_pinned() and NEVER splits a DMA-pinned page!`;

export const demandPagingAndCowTopic: Topic = {
  id: 'demand-paging-and-cow',
  number: '4.2',
  title: 'Demand Paging, Page Faults, and Copy-on-Write',
  summary:
    'Lazy VMA reservation vs. physical backing, minor/major/SIGSEGV/SIGBUS taxonomy, Linux handle_mm_fault() & COW lifecycles, RSS/PSS/USS accounting, fork() scaling cliffs, userfaultfd, Dirty COW, and FOLL_PIN.',
  status: 'ready',
  sections: [
    {
      id: 'demand-paging-and-cow-concept',
      number: '4.2.1',
      title: 'Lazy Allocation, Fault Taxonomy & Copy-on-Write',
      depth: 'concept',
      summary:
        'How virtual memory decouples address-space reservation from physical frame allocation, how the kernel classifies page faults, and why fork() stays O(1) in data copies via Copy-on-Write.',
      prerequisites: ['Section 4.1.3 (x86-64 Page-Table Walk & #PF Error Codes)'],
      terms: ['demand paging', 'lazy allocation', 'VMA', 'ZERO_PAGE', 'minor fault', 'major fault', 'SIGSEGV', 'SIGBUS', 'Copy-on-Write'],
      slides: [
        {
          id: 'demand-paging-fault-restart',
          title: 'What Is Demand Paging? Instruction Fault, OS Fixup & Transparent Restart',
          subtitle: 'When a program touches an unbacked virtual page, the CPU pauses the exact faulting instruction, lets the OS wire up RAM, and replays it seamlessly.',
          tag: 'First Principles',
          takeaway: 'Demand paging relies on precise hardware exceptions: the CPU saves the faulting RIP, traps #PF to the OS, and IRETQ (Interrupt Return) replays that exact instruction once the PTE is present.',
          visual: <DemandPagingRestartSvg />,
          terms: ['demand paging', 'precise exception', 'RIP', 'CR2', 'IRETQ', 'brk', 'mmap', 'vm.overcommit_memory'],
          notes: (
            <>
              <p>
                Every modern operating system allocates physical DRAM <strong>on demand</strong> rather than
                eagerly when a program starts or requests heap space. That magic only works because x86-64 and
                ARM64 implement <strong>precise page-fault exceptions</strong>:
              </p>
              <ol>
                <li>
                  The faulting instruction (e.g., <code>mov [rax], 42</code>) is aborted cleanly with{' '}
                  <strong>zero partial side effects</strong>; the CPU saves its exact <code>RIP</code> and
                  latches the faulting virtual address into <code>CR2</code>.
                </li>
                <li>
                  The OS verifies that <code>CR2</code> lies inside a legal VMA (§4.1.4), grabs a fresh 4 KiB
                  physical frame (zeroing it first so prior processes’ secrets never leak!), and writes{' '}
                  <code>P=1</code> into the leaf PTE.
                </li>
                <li>
                  <code>IRETQ</code> returns to that <em>exact same</em> <code>RIP</code> (not the next
                  instruction!). The CPU replays the store, which now succeeds in hardware — the application
                  never knows it trapped!
                </li>
              </ol>
              <p>
                <strong><code>brk()</code> vs. <code>mmap()</code> &amp; Overcommit:</strong> Both syscalls only
                expand VMAs in kernel software. Because programs routinely reserve far more virtual address space
                than they actually write (e.g., thread stacks, sparse hash tables, JVM virtual reservations),
                Linux defaults to <code>vm.overcommit_memory=0</code> (heuristic overcommit). Strict databases or
                embedded appliances sometimes set <code>=2</code> to receive immediate <code>ENOMEM</code> rather
                than risking an OOM kill later; Redis often recommends <code>=1</code> so <code>fork()</code>{' '}
                <code>BGSAVE</code> doesn’t fail virtual-accounting checks when most pages remain shared COW.
              </p>
            </>
          ),
        },
        {
          id: 'lazy-allocation-vma',
          title: 'Lazy Allocation: mmap() & brk() Reserve Virtual Space, Not RAM',
          subtitle: 'Allocating 1 GiB creates a ~200-byte VMA descriptor and zero physical frames until instructions actually touch each page.',
          tag: 'Mental Model',
          takeaway: 'Virtual address reservation is O(1) metadata; physical DRAM is committed lazily on the first write fault per 4 KiB page.',
          visual: <LazyAllocationSvg />,
          terms: ['mmap', 'brk', 'vm_area_struct', 'ZERO_PAGE', 'overcommit', 'MAP_POPULATE', 'mlockall'],
          notes: (
            <>
              <p>
                When a program calls <code>malloc(1 GiB)</code> (which invokes <code>mmap(MAP_ANONYMOUS)</code>{' '}
                above glibc’s 128 KiB threshold) or expands the heap via <code>brk()</code>, Linux does{' '}
                <strong>not</strong> zero or allocate 262,144 physical frames. It only inserts a single{' '}
                <code>struct vm_area_struct</code> (VMA) into the process’s Maple Tree (§4.1.4) recording the
                legal virtual interval and permissions (<code>VM_READ | VM_WRITE</code>).
              </p>
              <ul>
                <li>
                  <strong>First Read Optimization (<code>ZERO_PAGE</code>):</strong> If the process only{' '}
                  <em>reads</em> an untouched anonymous page, Linux maps its PTE read-only (<code>R/W=0</code>) to
                  a single globally shared, pre-zeroed physical frame (<code>empty_zero_page</code>). Even reading
                  a 1 GiB sparse matrix allocates zero private DRAM!
                </li>
                <li>
                  <strong>First Write Fault:</strong> The moment a store instruction hits that address, the MMU
                  raises <code>#PF</code>; Linux allocates one fresh 4 KiB frame (via{' '}
                  <code>alloc_zeroed_user_highpage</code>), zeroes it, maps it <code>R/W=1</code>, and restarts
                  the exact faulting instruction transparently.
                </li>
              </ul>
              <Callout kind="production" title="HFT & Ultra-Low-Latency: Startup Pre-Faulting & mlockall()">
                In <strong>HFT / ultra-low-latency trading engines</strong>, even a 2 µs minor fault on the hot
                order-routing path is unacceptable jitter! These engines invoke{' '}
                <code>mlockall(MCL_CURRENT | MCL_FUTURE)</code> (pinning all current and future pages in physical
                RAM so the kernel can never swap or reclaim them), pass <code>MAP_POPULATE</code> (eagerly
                pre-populating page tables during <code>mmap()</code>), and explicitly <strong>pre-fault both heap
                arenas and thread stacks</strong> (touching one byte every 4 KiB up to max stack depth) at startup
                so zero minor faults occur during live trading.
              </Callout>
            </>
          ),
        },
        {
          id: 'fault-taxonomy-and-cow',
          title: 'Page Fault Taxonomy: Minor vs. Major vs. SIGSEGV vs. SIGBUS',
          subtitle: 'Every hardware #PF resolves into one of four distinct outcomes depending on whether the VMA is legal and whether the data is already in RAM.',
          tag: 'Core Taxonomy',
          fragments: 2,
          takeaway: 'Minor faults stay in RAM (~1–5 µs); major faults block on storage I/O (~50 µs–10 ms); SIGSEGV signals an invalid VA/permission while SIGBUS signals a broken backing store.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title">1. Minor (Soft) Fault · ~1–5 <span style={{ textTransform: 'none' }}>µs</span> (No Disk I/O)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Anonymous zero-fill:</strong> First touch on <code>mmap</code> / heap / stack allocates a zeroed RAM frame.</li>
                      <li><strong>Page-cache hit:</strong> File page is already resident in the kernel’s in-RAM <strong>page cache</strong> (Ch 6); kernel only wires up the PTE.</li>
                      <li><strong>Copy-on-Write break:</strong> Write to a shared RO frame after <code>fork()</code> copies 4 KiB in RAM (next slide).</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title">2. Major (Hard) Fault · ~50 <span style={{ textTransform: 'none' }}>µs</span> – 10 <span style={{ textTransform: 'none' }}>ms</span> (Blocking I/O)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Cold file mmap:</strong> Executable <code>.text</code> or data file not yet in the page cache → blocks on NVMe/SSD read.</li>
                      <li><strong>Swap-in:</strong> Anonymous page was previously evicted to disk swap (encoded in a <code>P=0</code> <strong>swap PTE</strong>, §4.4.2) → thread sleeps waiting on I/O.</li>
                      <li>Tail latency jumps <strong>1,000×–10,000×</strong> compared to a minor fault!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title">3. Invalid Mapping: SIGSEGV (Segmentation Fault)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li><strong>No covering VMA:</strong> <code>NULL</code> pointer dereference, wild pointer, or stack overflow hitting the unmapped guard page.</li>
                      <li><strong>Permission violation:</strong> Writing to a <code>PROT_READ</code> VMA (e.g., <code>.rodata</code> string literal) or executing a non-executable (<code>NX=1</code>) stack/heap page.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title">4. Broken Backing Store: SIGBUS (Bus Error)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Truncated file mmap:</strong> Address IS inside a valid file-backed VMA, but another process called <code>ftruncate()</code> shrinking the file past EOF — no backing block exists!</li>
                      <li><strong>Hardware RAM poison:</strong> An uncorrectable DRAM ECC bit-flip (Machine Check Exception / MCE) poisons the physical frame.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['minor fault', 'major fault', 'SIGSEGV', 'SIGBUS', 'page cache', 'swap PTE', 'ftruncate', 'MCE'],
          notes: (
            <>
              <p>
                A classic Principal-level interview distinction is <strong><code>SIGSEGV</code> vs.{' '}
                <code>SIGBUS</code></strong> on Linux:
              </p>
              <ul>
                <li>
                  <code>SIGSEGV</code> means the <em>virtual mapping contract</em> was violated — either no VMA
                  covers <code>CR2</code>, or the VMA flags forbid the requested operation (e.g., writing a{' '}
                  <code>.rodata</code> string literal).
                </li>
                <li>
                  <code>SIGBUS</code> means the VMA <em>exists and permits the access</em>, but the underlying
                  physical/file backing failed to materialize a page — most commonly when Process A{' '}
                  <code>mmap()</code>s a 10 MiB file and Process B calls <code>ftruncate(fd, 0)</code> while A
                  reads offset 4 MiB. (This is why databases like LMDB/SQLite carefully coordinate file truncation
                  or avoid unsynchronized <code>mmap</code> on untrusted files.)
                </li>
              </ul>
              <Callout kind="production" title="Observing Faults in Production">
                Inspect per-process minor vs. major faults via <code>ps -o min_flt,maj_flt,cmd</code>,{' '}
                <code>getrusage(RUSAGE_SELF)</code>, or <code>perf stat -e minor-faults,major-faults</code>. A
                healthy low-latency microservice in steady state should exhibit near-zero <code>maj_flt/sec</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'cow-visualized-fork',
          title: 'Copy-on-Write (COW) Visualized: How fork() Shares Physical Frames',
          subtitle: 'Instead of copying gigabytes of heap RAM on fork(), the OS shares frames read-only and copies a single 4 KiB page only when one side writes.',
          tag: 'Visual Mechanism',
          takeaway: 'fork() marks shared writable PTEs R/W=0 and bumps refcount/mapcount; reads run at native speed, and only modified 4 KiB pages trigger a minor COW copy.',
          visual: <CowVisualizedSvg />,
          terms: ['Copy-on-Write', 'COW', 'fork', 'refcount', 'mapcount', 'Redis BGSAVE'],
          notes: (
            <>
              <p>
                Naively implementing POSIX <code>fork()</code> by copying every physical memory frame of a 10 GiB
                parent process would burn seconds of memory bandwidth — especially wasteful when the child
                immediately calls <code>execve()</code> to launch a tiny command like <code>/bin/ls</code>!
              </p>
              <ul>
                <li>
                  <strong>On <code>fork()</code>:</strong> Linux duplicates the parent’s page tables, clears{' '}
                  <code>R/W → 0</code> on writable private pages in <em>both</em> parent and child PTEs, and
                  increments each physical frame’s <code>mapcount</code> and <code>refcount</code>. Zero data
                  bytes are copied!
                </li>
                <li>
                  <strong>On Write:</strong> Whichever process writes first triggers a hardware protection fault{' '}
                  <code>#PF(0x07)</code>. The kernel sees the VMA allows <code>VM_WRITE</code> (so it is NOT a{' '}
                  <code>SIGSEGV</code>!) and that <code>refcount &gt; 1</code>, allocates a private 4 KiB frame,
                  copies the data, installs <code>R/W=1</code>, and drops the original frame’s counts from 2 → 1.
                </li>
                <li>
                  <strong>Why track BOTH <code>mapcount</code> and <code>refcount</code>?</strong>{' '}
                  <code>mapcount</code> counts user page-table mappings; <code>refcount</code> counts{' '}
                  <em>all</em> references (including kernel page-cache handles or active hardware DMA pins). A
                  page with <code>mapcount == 1</code> can still have <code>refcount &gt; 1</code> if a disk/NIC
                  driver holds a pin on it — crucial for DMA safety in §4.2.3!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'fault-taxonomy-check',
          title: 'Retrieval Check: Classifying Four Real-World #PF Scenarios',
          subtitle: 'Test your ability to distinguish Minor, Major, SIGSEGV, and SIGBUS faults from first principles.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A database worker maps a 100 MiB WAL (Write-Ahead Log) file with mmap(PROT_READ | PROT_WRITE, MAP_SHARED). While the worker is running, an external cleanup script runs ftruncate(fd, 4096), shrinking the file to 4 KiB. One millisecond later, the worker reads byte offset 65,536 inside its valid 100 MiB VMA."
              prompt="Which exact fault outcome does Linux deliver to the worker, and why is it NOT SIGSEGV?"
              options={[
                {
                  id: 'a',
                  label: 'Minor fault — Linux transparently maps ZERO_PAGE because the VMA is still valid',
                  detail: 'ZERO_PAGE is used for untouched anonymous VMAs, not truncated file-backed mappings past EOF',
                },
                {
                  id: 'b',
                  label: 'SIGBUS — the VA falls inside a valid file-backed VMA with read permission, but the backing file no longer has data past EOF',
                  detail: 'VMA contract is valid (so not SIGSEGV), yet the underlying backing store cannot materialize the page',
                },
                {
                  id: 'c',
                  label: 'SIGSEGV — any access past a file’s current length is always reported as a segmentation violation',
                  detail: 'SIGSEGV is raised when no VMA covers CR2 or VMA permissions fail, not when a valid file VMA is truncated',
                },
                {
                  id: 'd',
                  label: 'Major fault — the kernel extends the file on disk automatically to 65,536 bytes and returns zeros',
                  detail: 'Reads through mmap never silently extend a truncated file; POSIX requires delivering SIGBUS',
                },
              ]}
              correctId="b"
              explanation="Because byte offset 65,536 still lies inside the worker's 100 MiB VMA and has PROT_READ permission, the virtual mapping contract is valid (ruling out SIGSEGV). However, when the kernel tries to fault in the backing file block from storage/page cache, the file has been truncated to 4 KiB (EOF). Per POSIX, Linux delivers SIGBUS to indicate a backing-store failure inside an otherwise legal VMA."
            />
          ),
          terms: ['SIGBUS', 'SIGSEGV', 'ftruncate', 'minor fault', 'major fault', 'VMA'],
          notes: (
            <p>
              Keep the crisp 2-question decision rule: (1) <em>Does a VMA cover <code>CR2</code> with matching
              permissions?</em> If NO → <strong><code>SIGSEGV</code></strong>. (2) <em>Can the kernel materialize
              the page?</em> In RAM → <strong>Minor fault</strong>; requires disk/swap I/O →{' '}
              <strong>Major fault</strong>; backing file truncated / ECC error → <strong><code>SIGBUS</code></strong>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'pf-kernel-path-and-accounting',
      number: '4.2.2',
      title: 'The #PF Kernel Path, COW State Machine & RSS/PSS/USS Accounting',
      depth: 'mechanism',
      summary:
        'Tracing the exact Linux 6.x fault resolution path from hardware #PF to do_anonymous_page() / do_wp_page(), stepping through COW refcount transitions, and mastering RSS vs. PSS vs. USS container accounting.',
      prerequisites: ['Section 4.2.1 (Lazy Allocation & Fault Taxonomy)', 'Section 4.1.4 (Maple Tree & Per-VMA Locking)'],
      terms: ['handle_mm_fault', 'do_anonymous_page', 'do_wp_page', 'refcount', 'RSS', 'PSS', 'USS', 'VSS', 'smaps_rollup'],
      slides: [
        {
          id: 'pf-handle-mm-fault-sequence',
          title: 'Inside Linux 6.x: #PF → handle_mm_fault() → Demand / COW Resolution',
          subtitle: 'Step through the exact hardware-to-kernel choreography on an anonymous write fault vs. a COW protection fault.',
          tag: 'Kernel Mechanism',
          takeaway: 'Linux 6.4+ resolves most faults under lockless RCU Maple Tree + per-VMA lock, branching on PTE P=0 (demand) vs. P=1 & W/R=1 (COW).',
          visual: (
            <SequenceDiagram
              title="Linux 6.x Page Fault Path: Hardware MMU to handle_mm_fault()"
              actors={[
                { id: 'cpu', label: 'CPU / MMU', sublabel: 'CR2 + #PF Error Code' },
                { id: 'vma', label: 'VMA Lookup', sublabel: 'Maple Tree (RCU)' },
                { id: 'mm', label: 'handle_mm_fault()', sublabel: 'mm/memory.c' },
                { id: 'alloc', label: 'Buddy / Folio', sublabel: 'Physical RAM' },
              ]}
              steps={[
                {
                  from: 'cpu',
                  to: 'vma',
                  label: 'Trap #PF(CR2=VA, err) → exc_page_fault()',
                  detail:
                    'CPU latches faulting virtual address into CR2, pushes #PF error code (P, W/R, U/S, I/D) onto kernel stack, and enters arch/x86/mm/fault.c.',
                  cost: '~150–300 cycles',
                },
                {
                  from: 'vma',
                  to: 'mm',
                  label: 'lock_vma_under_rcu(mm, CR2) → VMA valid & VM_WRITE ok',
                  detail:
                    'Walks Maple Tree locklessly under RCU (Read-Copy-Update) and acquires per-VMA lock (avoiding global mmap_lock!). If no VMA exists or permissions fail → deliver SIGSEGV immediately.',
                  cost: '~50–120 ns',
                },
                {
                  from: 'mm',
                  to: 'alloc',
                  label: 'Branch A (P=0): do_anonymous_page() → alloc zeroed folio',
                  detail:
                    'For a first write to anonymous memory (err=0x06), allocates a zeroed 4 KiB folio (Linux’s unit for 1 or more contiguous pages, §4.3.2; or multi-size mTHP, §4.3.3) from the per-CPU frame cache, and locks only that 4 KiB leaf PT page (split PTL).',
                  cost: '~0.6–1.5 µs',
                },
                {
                  from: 'mm',
                  to: 'alloc',
                  label: 'Branch B (P=1, W/R=1): do_wp_page() → check folio refcount',
                  detail:
                    'For a COW write (err=0x07): if the folio is exclusively ours (refcount==1, mapcount==1), simply flip R/W=1 in-place (zero copy!). Otherwise allocate a new frame + copy 4 KiB + decrement old refcount.',
                  cost: '~1.2–3.0 µs',
                },
                {
                  from: 'mm',
                  to: 'cpu',
                  label: 'Install PTE (P=1, R/W=1), update TLB, IRETQ → retry instruction',
                  detail:
                    'Releases split PTE lock & VMA lock. IRETQ returns to exact faulting RIP; CPU re-executes the store instruction, which now hits in the TLB and succeeds!',
                  kind: 'return',
                  cost: 'Total minor fault ~1–5 µs',
                },
              ]}
            />
          ),
          terms: ['exc_page_fault', 'lock_vma_under_rcu', 'handle_mm_fault', 'do_anonymous_page', 'do_wp_page', 'folio', 'split PTL'],
          notes: (
            <>
              <p>
                <strong>Terminology note — what is a Linux <code>folio</code>?</strong> Historically Linux managed
                every 4 KiB frame via <code>struct page</code>. Starting in Linux 5.16+, a <strong>folio</strong>{' '}
                (<code>struct folio</code>) represents a guaranteed head-aligned physical memory unit of either 1
                page (4 KiB) or a power-of-2 block of contiguous pages (e.g., 64 KiB mTHP, §4.3.2–4.3.3) managed
                as one refcounted object.
              </p>
              <p>
                Notice how Linux avoids global lock contention at <em>every</em> layer of the page-fault fast path:
              </p>
              <ol>
                <li>
                  <strong>VMA lookup:</strong> Uses <code>lock_vma_under_rcu()</code> over the Maple Tree (Linux
                  6.4+, §4.1.4), avoiding <code>mmap_lock</code> altogether for anonymous and page-cache faults.
                </li>
                <li>
                  <strong>Page-table mutation:</strong> Uses <strong>split page-table locks (PTL)</strong> — a
                  per-4 KiB leaf PT spinlock stored in that PT frame’s page-table descriptor (
                  <code>struct ptdesc</code>) — so threads faulting in different 2 MiB virtual regions mutate
                  their PTEs completely in parallel.
                </li>
                <li>
                  <strong>Physical frame allocation:</strong> Draws from the CPU’s lockless <strong>PCP (Per-CPU
                  Pageset — local per-core frame cache, §4.3.2)</strong> before ever touching the global buddy
                  zone lock.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'cow-lifecycle-state-trace',
          title: 'State Trace: Complete Copy-on-Write Lifecycle & Sole-Owner Reuse',
          subtitle: 'Step through how PTE permissions and physical frame refcounts evolve across fork(), read, child write, and parent write.',
          tag: 'State Machine',
          takeaway: 'When the last remaining owner writes a former COW frame (refcount == 1), do_wp_page() flips R/W=1 in-place with zero copy.',
          visual: (
            <StateTrace
              title="COW PTE & Physical Frame Refcount Transitions Across fork()"
              columns={['Kernel / Hardware Field', 'Current Value', 'Transition']}
              steps={[
                {
                  label: '1. Before fork()',
                  summary: 'Parent owns a single writable heap page mapped to physical frame PFN 0x4200.',
                  status: 'ok',
                  state: {
                    'Parent PTE (VA 0x5555...1000)': 'PFN 0x4200 | P=1, R/W=1',
                    'Child PTE (VA 0x5555...1000)': '— (not created)',
                    'PFN 0x4200 refcount / mapcount': 'ref=1, map=1 (exclusive)',
                    'PFN 0x8900 (Spare Frame)': 'FREE in PCP cache',
                    'Last Action / Fault': 'Normal user store succeeded',
                  },
                },
                {
                  label: '2. fork() executes',
                  summary: 'Kernel copies PTEs, strips R/W=0 on BOTH parent & child, flushes TLB, and bumps refcount to 2. Zero data copied!',
                  status: 'normal',
                  state: {
                    'Parent PTE (VA 0x5555...1000)': 'PFN 0x4200 | P=1, R/W=0 (COW)',
                    'Child PTE (VA 0x5555...1000)': 'PFN 0x4200 | P=1, R/W=0 (COW)',
                    'PFN 0x4200 refcount / mapcount': 'ref=2, map=2 (shared)',
                    'PFN 0x8900 (Spare Frame)': 'FREE in PCP cache',
                    'Last Action / Fault': 'copy_page_range() demoted R/W→0',
                  },
                },
                {
                  label: '3. Child reads VA',
                  summary: 'Read hits P=1 in MMU directly at native DRAM speed — no trap, no copy, both processes share PFN 0x4200.',
                  status: 'ok',
                  state: {
                    'Parent PTE (VA 0x5555...1000)': 'PFN 0x4200 | P=1, R/W=0 (COW)',
                    'Child PTE (VA 0x5555...1000)': 'PFN 0x4200 | P=1, R/W=0 (COW)',
                    'PFN 0x4200 refcount / mapcount': 'ref=2, map=2 (shared)',
                    'PFN 0x8900 (Spare Frame)': 'FREE in PCP cache',
                    'Last Action / Fault': 'Hardware read hit (0 faults)',
                  },
                },
                {
                  label: '4. Child writes VA (#PF 0x07)',
                  summary: 'MMU traps #PF(0x07). do_wp_page() sees ref=2 → allocates PFN 0x8900, copies 4 KiB, maps Child R/W=1, decrements 0x4200 ref→1.',
                  status: 'fault',
                  state: {
                    'Parent PTE (VA 0x5555...1000)': 'PFN 0x4200 | P=1, R/W=0 (COW)',
                    'Child PTE (VA 0x5555...1000)': 'PFN 0x8900 | P=1, R/W=1 (private)',
                    'PFN 0x4200 refcount / mapcount': 'ref=1, map=1 (now sole owner!)',
                    'PFN 0x8900 (Spare Frame)': 'ref=1, map=1 (Child private copy)',
                    'Last Action / Fault': '#PF 0x07 → wp_page_copy() (4 KiB copy)',
                  },
                },
                {
                  label: '5. Parent writes VA (#PF 0x07)',
                  summary: 'Parent still has R/W=0 so it traps #PF(0x07), BUT do_wp_page() sees ref=1 & !dma_pinned → wp_page_reuse() flips R/W=1 IN PLACE!',
                  status: 'ok',
                  state: {
                    'Parent PTE (VA 0x5555...1000)': 'PFN 0x4200 | P=1, R/W=1 (reused!)',
                    'Child PTE (VA 0x5555...1000)': 'PFN 0x8900 | P=1, R/W=1 (private)',
                    'PFN 0x4200 refcount / mapcount': 'ref=1, map=1 (exclusive)',
                    'PFN 0x8900 (Spare Frame)': 'ref=1, map=1 (Child private copy)',
                    'Last Action / Fault': '#PF 0x07 → wp_page_reuse() (ZERO copy!)',
                  },
                },
              ]}
            />
          ),
          terms: ['do_wp_page', 'wp_page_copy', 'wp_page_reuse', 'mapcount', 'refcount', 'PageAnonExclusive'],
          notes: (
            <>
              <p>
                Step 5 is a crucial optimization that many engineers miss: when the child breaks COW, the kernel
                does <em>not</em> eagerly hunt down the parent’s PTE to restore <code>R/W=1</code> (which would
                require an expensive <strong>reverse-map walk</strong> — finding all PTEs referencing a frame,
                §4.4.3 — plus a TLB shootdown). Instead, the parent’s PTE remains <code>R/W=0</code> until the
                parent actually writes to it — at which point <code>do_wp_page()</code> observes exclusive
                ownership and promotes the existing frame back to writable in place without allocating or copying
                a single byte.
              </p>
              <Callout kind="invariant" title="PageAnonExclusive (Linux 5.19+)">
                Because a transient <code>get_user_pages()</code> (kernel helper pinning user pages for I/O/DMA,
                §4.2.3) or speculative lookup can temporarily bump <code>refcount &gt; 1</code> even when only one
                process maps the page, modern Linux tracks an explicit <code>PG_anon_exclusive</code> bit per
                anonymous page to guarantee that COW reuse never corrupts a pinned DMA buffer (David Hildenbrand,
                Linux 5.19).
              </Callout>
            </>
          ),
        },
        {
          id: 'rss-pss-uss-accounting',
          title: 'Memory Accounting: Why Summing Container RSS Wildly Overcounts RAM',
          subtitle: '10 worker processes sharing a 200 MiB runtime/mmap + 40 MiB private heap each — actual DRAM is 600 MiB, not 2,400 MiB!',
          tag: 'Production Metrics',
          takeaway: 'Sum(PSS) equals true physical DRAM footprint; USS predicts exact bytes freed on kill; Sum(RSS) double-counts every shared page.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="10 Identical Workers (200 MiB Shared libc/COW + 40 MiB Private Heap Each)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'Sum of VSS (Virtual Size)',
                    sublabel: '10 × 1,024 MiB reserved VMAs (mostly untouched)',
                    value: 10240,
                    displayValue: '10,240 MiB (illusion)',
                    tone: 'purple',
                  },
                  {
                    label: 'Sum of RSS (Resident Set Size)',
                    sublabel: '10 × (40 private + 200 shared) — counts shared 10×!',
                    value: 2400,
                    displayValue: '2,400 MiB (4× overcount!)',
                    tone: 'danger',
                  },
                  {
                    label: 'Sum of PSS (Proportional Set Size)',
                    sublabel: '10 × (40 + 200/10) = 10 × 60 MiB — EXACT physical RAM',
                    value: 600,
                    displayValue: '600 MiB (true DRAM)',
                    tone: 'ok',
                  },
                  {
                    label: 'Sum of USS (Unique Set Size)',
                    sublabel: '10 × 40 MiB private-only (excludes the 200 MiB shared base)',
                    value: 400,
                    displayValue: '400 MiB (40 MiB/kill)',
                    tone: 'accent',
                  },
                ]}
                footnote="Source: /proc/<pid>/smaps_rollup exposes Rss, Pss, Private_Clean/Dirty (USS = Private_Clean + Private_Dirty)."
              />
            </div>
          ),
          terms: ['VSS', 'VSZ', 'RSS', 'PSS', 'USS', 'smaps_rollup', 'cgroup v2', 'memory.current'],
          notes: (
            <>
              <p>
                One of the most common SRE monitoring mistakes is summing <code>RSS</code> (from <code>ps</code>{' '}
                or <code>top</code>) across pre-forked web workers (Gunicorn, uWSGI, Nginx, PHP-FPM) or sibling
                containers sharing base-image binaries/libraries and concluding that the fleet is using 3×–5× more
                RAM than the host even possesses:
              </p>
              <ul>
                <li>
                  <strong>VSS / VSZ (Virtual Set Size):</strong> Total size of all VMAs in the Maple Tree,
                  including unallocated lazy <code>mmap</code>s, guard pages, and unmapped shared libs. Nearly
                  useless for capacity planning.
                </li>
                <li>
                  <strong>RSS (Resident Set Size):</strong> Count of resident pages mapped in this process’s page
                  tables. Every shared page (<code>libc</code>, COW parent heap, <code>shm</code>) is charged in
                  full (100%) to <em>every</em> process mapping it.
                </li>
                <li>
                  <strong>PSS (Proportional Set Size):</strong> Charges a page shared by <code>N</code> processes
                  as <code>1/N</code> to each process. Summing PSS across all processes on a host yields the true
                  physical DRAM consumed by user mappings!
                </li>
                <li>
                  <strong>USS (Unique Set Size):</strong> Pages mapped <em>exclusively</em> by this process
                  (<code>mapcount == 1</code>). Directly answers: <em>“If I kill this single worker right now, how
                  much RAM returns to the buddy allocator immediately?”</em>
                </li>
              </ul>
              <Callout kind="pitfall" title="Kubernetes Pods: RSS vs. PSS & cgroup v2 First-Touch Attribution">
                In <strong>Kubernetes pods</strong> running sidecars or pre-forked workers, dashboards that sum
                per-container <code>RSS</code> wildly overcount actual node DRAM whenever containers share base
                images or COW pages (use <code>PSS</code> from <code>smaps_rollup</code> for true host capacity).
                Meanwhile, <code>cgroup v2</code> does <em>not</em> split shared page-cache frames proportionally —
                it charges each page to the <strong>first cgroup/pod that faulted it in</strong>: if Pod A reads a
                shared 500 MiB dataset first and Pod B reads it second, Pod A’s <code>memory.current</code> bears
                the full 500 MiB charge until reclaimed.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'cow-production-internals',
      number: '4.2.3',
      title: 'Production Internals: fork() Cliff, userfaultfd, KSM, Dirty COW & FOLL_PIN',
      depth: 'internals',
      summary:
        'Why fork() breaks at 100 GiB heaps, how userfaultfd enables live VM migration, KSM deduplication risks, the Dirty COW (CVE-2016-5195) kernel race, and why DMA requires FOLL_PIN.',
      prerequisites: ['Section 4.2.2 (The #PF Kernel Path & COW Lifecycle)'],
      terms: ['fork() scaling cliff', 'posix_spawn', 'vfork', 'userfaultfd', 'KSM', 'Dirty COW', 'CVE-2016-5195', 'FOLL_PIN', 'pin_user_pages'],
      slides: [
        {
          id: 'fork-cliff-uffd-ksm',
          title: 'The fork() Scaling Cliff, Redis BGSAVE & posix_spawn() / vfork()',
          subtitle: 'Copy-on-Write avoids copying data frames — but duplicating gigabytes of page tables still causes 100–400 ms tail-latency freezes.',
          tag: 'Systems Internals',
          takeaway: 'On a 100 GiB heap, fork() stalls hundreds of milliseconds copying 200 MiB of PTEs; use posix_spawn()/vfork() for O(1) subprocess launch with zero PTE copy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ForkCliffTimelineSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', padding: '0.6rem 0.75rem' }}>
                  <div className="panel-box-title">Why fork() Breaks on Big-Memory Processes</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>A 100 GiB heap mapped in 4 KiB pages owns <strong>26.2M leaf PTEs (~200 MiB)</strong>.</li>
                    <li><code>fork()</code> stalls the parent while cloning PTEs, stripping <code>R/W</code>, and shooting down TLBs — then every parent write suffers COW fault storms (classic Redis <code>BGSAVE</code> p99 spike!).</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.6rem 0.75rem' }}>
                  <div className="panel-box-title">The Modern Fix: posix_spawn() &amp; vfork()</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li><code>posix_spawn()</code> (backed by <code>clone(CLONE_VM | CLONE_VFORK)</code>) borrows the parent’s <code>mm_struct</code> until <code>execve()</code> — <strong>zero PTE duplication</strong> and ~50 µs latency regardless of heap size.</li>
                    <li>Default in modern glibc, Go, Rust, and JVM subprocess launchers!</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          terms: ['fork() scaling cliff', 'posix_spawn', 'vfork', 'Redis BGSAVE', 'PTE duplication'],
          notes: (
            <>
              <p>
                Walk through the timeline above for a 100 GiB heap (~26.2M leaf PTEs, ~200 MiB of page tables): on
                the top lane, steady <code>0.3 ms</code> QPS hits a <strong>100–400 ms freeze</strong> while{' '}
                <code>fork()</code> clones those 200 MiB of PTEs, marks them read-only, and shoots down sibling TLBs.
                Once <code>fork()</code> returns, every parent write triggers a <strong>post-fork COW storm</strong>{' '}
                (classic Redis <code>BGSAVE</code>), burning ~1–3 µs per <code>#PF(0x07)</code> 4 KiB copy and spiking
                tail latency and RSS. On the bottom lane, <code>posix_spawn()</code> (
                <code>clone(CLONE_VM | CLONE_VFORK)</code>) borrows the parent’s <code>mm_struct</code> and finishes
                in <strong>~50 µs</strong> with zero PTE duplication or COW storm.
              </p>
              <p>
                In <em>“A fork() in the road”</em> (Baumann et al., HotOS 2019), Microsoft Research and ETH Zürich
                engineers demonstrated why <code>fork()</code> is fundamentally hostile to modern large-memory,
                multi-threaded systems: besides the <code>O(RSS)</code> page-table duplication pause,{' '}
                <code>fork()</code> only clones the calling thread — leaving any mutex held by sibling threads
                permanently locked in the child! Modern runtimes (glibc, Go, Rust, JVM) default to{' '}
                <code>posix_spawn()</code> backed by <code>clone(CLONE_VM | CLONE_VFORK)</code> to launch
                subprocesses in microseconds regardless of parent heap size.
              </p>
            </>
          ),
          references: [
            {
              label: 'A fork() in the road',
              authors: 'Andrew Baumann, Jonathan Appavoo, Orran Krieger, Timothy Roscoe',
              venue: 'HotOS XVII',
              year: 2019,
            },
          ],
        },
        {
          id: 'userfaultfd-and-ksm',
          title: 'Userspace Faults (userfaultfd) & Kernel Same-Page Merging (KSM)',
          subtitle: 'Two advanced kernel VM mechanisms built on top of demand paging and Copy-on-Write — and why KSM is a security hazard in multi-tenant clouds.',
          tag: 'Cloud & Hypervisor VM',
          takeaway: 'userfaultfd delegates missing/write-protect faults to userspace for millisecond post-copy live VM migration; KSM saves VM RAM via COW deduplication but leaks secrets via COW timing side channels.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <UserfaultfdLiveMigrationSvg />
              <div className="panel-box" style={{ borderLeft: '3px solid var(--purple)', padding: '0.65rem 0.85rem' }}>
                <div className="panel-box-title">KSM (Kernel Same-Page Merging) — Deduplication vs. Cross-VM Timing Side Channels</div>
                <div className="lab-grid-2" style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <div>
                    <strong>How it works:</strong> Background daemon <code>ksmd</code> scans <code>MADV_MERGEABLE</code>{' '}
                    pages, indexes content in stable/unstable red-black trees, and merges identical 4 KiB frames across
                    VMs into one shared read-only COW frame — saving <strong>20–50% RAM</strong> on dense homogeneous KVM hosts.
                  </div>
                  <div>
                    <strong style={{ color: 'var(--danger)' }}>Why public clouds disable KSM:</strong> A co-resident
                    attacker VM writes a guessed 4 KiB secret, waits for <code>ksmd</code> to merge it, then times a
                    single store (~20 ns normal vs. ~2,000 ns COW fault!) — revealing whether a victim VM holds that exact page!
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['userfaultfd', 'UFFDIO_COPY', 'post-copy migration', 'KSM', 'MADV_MERGEABLE', 'side channel'],
          notes: (
            <>
              <p>
                <strong><code>userfaultfd</code></strong> turns hardware page faults into a programmable userspace
                IPC mechanism. In QEMU/KVM <strong>post-copy live migration</strong>, instead of pausing a busy VM
                while copying gigabytes of dirty pages, the hypervisor resumes the VM on the destination host in
                milliseconds; any page not yet copied triggers a <code>userfaultfd</code> event that fetches that
                single 4 KiB page on demand over TCP/RDMA while a background thread streams the rest.
              </p>
              <Callout kind="pitfall" title="KSM Disabled on Multi-Tenant Public Clouds">
                Because a malicious guest VM can craft a 4 KiB page containing a candidate cryptographic key or
                ASLR pointer, wait for <code>ksmd</code> to merge it, and time a single store instruction (~20 ns
                normal write vs. ~2,000 ns COW fault!) to detect whether a co-resident victim VM owns an identical
                page, public clouds disable KSM across untrusted tenants.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: Userfaultfd',
              authors: 'Andrea Arcangeli, Mike Rapoport',
              note: 'Documentation/admin-guide/mm/userfaultfd.rst',
            },
          ],
        },
        {
          id: 'dirty-cow-and-foll-pin',
          title: 'Kernel Races & DMA Safety: Dirty COW (CVE-2016-5195) and FOLL_PIN',
          subtitle: 'Step through how an infamous 9-year Linux COW race escalated privileges — and why RDMA/NVMe DMA cannot share ordinary COW refcounts.',
          tag: 'Security & DMA Internals',
          takeaway: 'Dirty COW exploited a retry window where FOLL_WRITE was cleared; Linux 5.6+ FOLL_PIN guarantees COW never detaches a DMA-pinned frame.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ padding: '0.5rem 0.75rem', background: 'var(--bg-subtle)', borderLeft: '3px solid var(--accent)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong style={{ color: 'var(--accent)' }}>What is GUP (<code>get_user_pages()</code>)?</strong>{' '}
                  When the kernel or a hardware device doing <strong>DMA</strong> (Direct Memory Access — NIC/RDMA,
                  NVMe <code>O_DIRECT</code>, Ch 6–7) needs to read or write a user buffer directly by physical
                  address, it calls <code>get_user_pages()</code> to walk the process’s PTEs, resolve the backing{' '}
                  <code>struct page*</code>, and pin its refcount so the frame cannot be freed or moved mid-transfer.
                </div>
              </div>
              <CodeWalkthrough
                title="Dirty COW Race (CVE-2016-5195) & Modern FOLL_PIN DMA Safety"
                filename="mm/gup.c"
                language="c"
                code={DIRTY_COW_CODE}
                steps={[
                  {
                    title: 'Thread A requests forced write to read-only file mapping',
                    lines: [2, 3, 5, 6],
                    tag: 'Setup',
                    explanation:
                      'Via /proc/self/mem (or ptrace), Thread A calls get_user_pages() with FOLL_FORCE | FOLL_WRITE on a private read-only mmap of /etc/passwd. faultin_page() triggers a normal COW break to create a private writable copy.',
                  },
                  {
                    title: 'The fatal state-dropping bug + madvise(MADV_DONTNEED) race',
                    lines: [7, 8, 9, 10],
                    tag: 'CVE-2016-5195',
                    explanation:
                      'Because faultin_page() assumed the COW copy was done, it cleared FOLL_WRITE before looping to retry. Concurrently, Thread B calls madvise(MADV_DONTNEED) (discarding/zapping the PTE, §4.5), reverting it to the clean read-only file page!',
                  },
                  {
                    title: 'Retry returns & mutates the read-only page cache!',
                    lines: [12, 13],
                    tag: 'Privilege Escalation',
                    explanation:
                      'On retry, FOLL_WRITE is gone! follow_page_mask() happily faults back in the original READ-ONLY page-cache frame of /etc/passwd and hands it to the write loop, silently overwriting a root-owned file!',
                  },
                  {
                    title: 'Modern fixes: FOLL_COW + FOLL_PIN (pin_user_pages)',
                    lines: [15, 16, 17, 18, 19, 20, 21],
                    tag: 'Linux 5.6+ Hardening',
                    explanation:
                      'Linus Torvalds fixed Dirty COW with explicit FOLL_COW validation. Separately, RDMA/NVMe DMA uses pin_user_pages(FOLL_PIN), biasing refcount by +1024 so do_wp_page() detects folio_maybe_dma_pinned() and never lets fork() COW silently detach a frame while hardware NIC/GPU DMA is writing to it!',
                  },
                ]}
              />
            </div>
          ),
          terms: ['Dirty COW', 'CVE-2016-5195', 'FOLL_FORCE', 'FOLL_COW', 'FOLL_PIN', 'pin_user_pages', 'folio_maybe_dma_pinned', 'GUP'],
          notes: (
            <>
              <Callout kind="pitfall" title="Security Impact of Dirty COW (CVE-2016-5195) in Containers">
                Because the kernel page cache (Ch 6) is shared across namespaces, Dirty COW allowed an unprivileged
                process (or a compromised container mapping a read-only host binary, a <strong>SUID</strong>{' '}
                root-privileged executable like <code>/usr/bin/passwd</code>, or the kernel-mapped{' '}
                <strong>VDSO</strong> shared library page) to overwrite read-only root-owned files in RAM —
                achieving instant local root privilege escalation and container escape on unpatched Linux &lt;
                4.8.3 hosts!
              </Callout>
              <p>
                <strong>Why <code>FOLL_PIN</code> solved a decade-long silent data-corruption bug:</strong> Suppose
                a process submits an asynchronous <strong>RDMA</strong> (Remote Direct Memory Access over a NIC)
                receive or <code>O_DIRECT</code> (bypassing kernel page cache, Ch 6) NVMe read into buffer{' '}
                <code>buf</code> (hardware <strong>DMA</strong>, Ch 7, writes straight to physical frame{' '}
                <code>PFN X</code>), and another thread concurrently calls <code>fork()</code>.
              </p>
              <p>
                Under legacy <code>get_user_pages()</code>, <code>fork()</code> marked the parent’s PTE read-only.
                If the parent touched a nearby byte on the same 4 KiB page while DMA was in flight,{' '}
                <code>do_wp_page()</code> saw <code>refcount &gt; 1</code>, allocated a <em>new</em> frame{' '}
                <code>PFN Y</code> for the parent, and left the hardware DMA writing straight into orphaned{' '}
                <code>PFN X</code> — the parent never saw its incoming network/disk data!
              </p>
              <p>
                Linux 5.6 introduced <code>pin_user_pages()</code> (<code>FOLL_PIN</code>) and Linux 5.9 taught{' '}
                <code>fork()</code> (<code>copy_present_pte()</code>) to <strong>eagerly copy</strong> any
                DMA-pinned anonymous page into the child during <code>fork()</code>, leaving the parent’s PTE
                exclusively attached to the DMA-pinned frame at all times.
              </p>
            </>
          ),
          references: [
            {
              label: 'CVE-2016-5195 (Dirty COW) Fix Commit 19be0eaffa3ac7d8eb6784ad9bdbc7d67ed8e619',
              authors: 'Linus Torvalds',
              venue: 'Linux Kernel 4.8.3',
              year: 2016,
            },
            {
              label: 'pin_user_pages() and Related Calls (FOLL_PIN)',
              authors: 'John Hubbard, David Hildenbrand',
              venue: 'Linux Kernel Documentation (mm/pin_user_pages.rst)',
              year: 2020,
            },
          ],
        },
        {
          id: 'demand-paging-cow-check',
          title: 'Retrieval Check: Container Memory Accounting & COW Semantics',
          subtitle: 'Diagnose a production Kubernetes capacity alert involving pre-forked workers.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A host with 16 GiB physical RAM runs 20 pre-forked Python workers. Each worker shares 600 MiB of read-only/COW parent model weights and holds 150 MiB of private dirty heap. A dashboard alerts that Sum(RSS) = 15.0 GiB (94% RAM!), threatening imminent OOM."
              prompt="What is the TRUE physical DRAM consumed by all 20 workers, and how much RAM is freed immediately if you kill 1 worker?"
              options={[
                {
                  id: 'a',
                  label: '15.0 GiB actual RAM; killing 1 worker frees 750 MiB',
                  detail: 'Treats RSS as non-overlapping private RAM',
                },
                {
                  id: 'b',
                  label: '3.6 GiB actual RAM (Sum of PSS); killing 1 worker frees 150 MiB (USS)',
                  detail: '600 MiB shared once + 20 × 150 MiB private = 3.6 GiB',
                },
                {
                  id: 'c',
                  label: '3.0 GiB actual RAM (Sum of USS); killing 1 worker frees 180 MiB (PSS)',
                  detail: 'Ignores the 600 MiB shared base',
                },
                {
                  id: 'd',
                  label: '12.0 GiB actual RAM; killing 1 worker frees 600 MiB',
                  detail: 'Assumes fork() eagerly copied the 600 MiB model',
                },
              ]}
              correctId="b"
              explanation="Each worker’s PSS is 150 + (600 / 20) = 180 MiB, so Sum(PSS) = 20 × 180 MiB = 3.6 GiB (one 600 MiB shared copy + 3,000 MiB private across 20 workers). Killing 1 worker only drops the shared frames’ refcount from 20 → 19 (0 shared bytes freed) and reclaims only that worker’s USS = 150 MiB!"
            />
          ),
          terms: ['RSS', 'PSS', 'USS', 'refcount', 'pre-forked workers'],
          notes: (
            <p>
              Note one notorious Python gotcha in production: CPython reference-counting mutates the{' '}
              <code>ob_refcnt</code> header inside every Python object even on <em>reads</em>, which gradually
              dirties shared COW pages after <code>fork()</code> — causing USS to drift upward toward RSS unless
              you call <code>gc.freeze()</code> or use shared-memory buffers (<code>mmap</code>/NumPy/Arrow)!
            </p>
          ),
        },
      ],
    },
  ],
};
