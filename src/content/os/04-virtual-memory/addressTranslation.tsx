import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, Derivation, Fragment, SequenceDiagram } from '@/primitives';
import { PageTableWalkerLab } from './labs/PageTableWalkerLab';
import { TlbReachLab } from './labs/TlbReachLab';

function ProcessAddressSpaceSvg() {
  return (
    <svg
      viewBox="0 0 820 275"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Single process virtual address space from 0 to max showing Code, Data, Heap growing up, free gap, and Stack growing down"
    >
      <defs>
        <marker id="asArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="asArrowPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: Virtual Address Space column */}
      <text x="200" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        One Process’s Virtual Address Space
      </text>

      {/* Address axis labels */}
      <text x="86" y="43" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        max (High)
      </text>
      <text x="86" y="256" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0x0000 (Low)
      </text>
      <line x1="94" y1="36" x2="94" y2="256" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Outer box */}
      <rect x="104" y="32" width="194" height="228" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Stack (top, grows down) */}
      <rect x="112" y="39" width="178" height="38" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.2" />
      <text x="201" y="55" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Stack
      </text>
      <text x="201" y="69" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Call frames, local vars
      </text>
      <line x1="201" y1="79" x2="201" y2="96" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#asArrowPurple)" />
      <text x="212" y="92" fontSize="9.5" fontWeight="600" fill="var(--purple)">
        grows down
      </text>

      {/* Huge Unmapped Free Gap */}
      <rect x="116" y="102" width="170" height="38" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="201" y="119" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-muted)">
        Free / Unmapped Gap
      </text>
      <text x="201" y="133" textAnchor="middle" fontSize="9" fill="var(--text-faint)">
        (0 bytes of DRAM used!)
      </text>

      {/* Heap (grows up) */}
      <line x1="201" y1="163" x2="201" y2="146" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#asArrowOk)" />
      <text x="212" y="158" fontSize="9.5" fontWeight="600" fill="var(--ok)">
        grows up
      </text>
      <rect x="112" y="165" width="178" height="34" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.2" />
      <text x="201" y="180" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Heap (malloc / new)
      </text>
      <text x="201" y="193" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Dynamic objects &amp; buffers
      </text>

      {/* Static Data */}
      <rect x="112" y="203" width="178" height="22" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.1" />
      <text x="201" y="218" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--warn)">
        Static Data (.data / .bss)
      </text>

      {/* Code (.text) */}
      <rect x="112" y="229" width="178" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="201" y="245" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Code (.text · Read-Only)
      </text>

      {/* Right: Why this abstraction exists */}
      <text x="568" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Why Every Program Thinks It Owns Memory 0 .. max
      </text>

      <rect x="336" y="34" width="466" height="66" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="352" y="55" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. Transparency (Simple Programming Model)
      </text>
      <text x="352" y="72" fontSize="10" fill="var(--text-secondary)">
        Compilers emit fixed virtual addresses without knowing what other programs run
      </text>
      <text x="352" y="87" fontSize="10" fill="var(--text-secondary)">
        or where physical DRAM happens to be free at launch time.
      </text>

      <rect x="336" y="112" width="466" height="66" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="352" y="133" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. Isolation &amp; Protection (No Wild Pointers Across Processes)
      </text>
      <text x="352" y="150" fontSize="10" fill="var(--text-secondary)">
        A bug in Process A cannot corrupt Process B or the OS kernel — each process
      </text>
      <text x="352" y="165" fontSize="10" fill="var(--text-secondary)">
        only sees addresses translated by its own hardware mapping.
      </text>

      <rect x="336" y="190" width="466" height="66" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="352" y="211" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        3. Room to Grow Both Ways
      </text>
      <text x="352" y="228" fontSize="10" fill="var(--text-secondary)">
        Placing Heap low (growing up) and Stack high (growing down) maximizes room
      </text>
      <text x="352" y="243" fontSize="10" fill="var(--text-secondary)">
        for both to expand dynamically — IF the OS avoids allocating the empty gap!
      </text>
    </svg>
  );
}

function BaseAndBoundsSvg() {
  return (
    <svg
      viewBox="0 0 820 286"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Base and Bounds hardware relocation checking VA less than Bounds and computing PA equals Base plus VA, showing wasted gap in contiguous RAM"
    >
      <defs>
        <marker id="bbArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="bbArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="bbArrowDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Top: Hardware Translation Path */}
      <text x="410" y="19" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Hardware Dynamic Relocation: PA = Base + VA (with Bounds Check)
      </text>

      {/* CPU box */}
      <rect x="18" y="34" width="136" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="86" y="55" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        CPU Instruction
      </text>
      <text x="86" y="75" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        VA = 0x0400
      </text>

      <line x1="154" y1="63" x2="188" y2="63" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#bbArrowAccent)" />

      {/* Bounds Check box */}
      <rect x="190" y="30" width="176" height="66" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="278" y="51" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        1. Bounds Check
      </text>
      <text x="278" y="68" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        VA &lt; Bounds?
      </text>
      <text x="278" y="84" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (0x0400 &lt; 0x4000)
      </text>

      {/* Fail path down */}
      <line x1="278" y1="96" x2="278" y2="118" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#bbArrowDanger)" />
      <text x="290" y="111" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        NO (VA ≥ Bounds)
      </text>
      <rect x="198" y="120" width="160" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x="278" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Hardware Trap → SIGSEGV
      </text>

      {/* Pass path right */}
      <line x1="366" y1="63" x2="416" y2="63" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#bbArrowOk)" />
      <text x="391" y="55" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        YES
      </text>

      {/* Base Adder */}
      <rect x="418" y="30" width="168" height="66" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="502" y="51" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        2. Add Base Register
      </text>
      <text x="502" y="68" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        PA = Base + VA
      </text>
      <text x="502" y="84" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Base = 0x8000 (32 KiB)
      </text>

      <line x1="586" y1="63" x2="626" y2="63" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#bbArrowOk)" />

      {/* Physical Address output */}
      <rect x="628" y="34" width="174" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="715" y="55" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Physical DRAM Addr
      </text>
      <text x="715" y="75" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        PA = 0x8400
      </text>

      {/* Bottom: Why Base + Bounds breaks */}
      <rect x="18" y="160" width="784" height="114" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="180" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Why Base + Bounds Breaks: Giant Contiguous Physical Allocation Wastes the Empty Gap
      </text>

      {/* Physical RAM horizontal strip */}
      <rect x="34" y="194" width="110" height="44" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="89" y="214" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-secondary)">
        OS Kernel
      </text>
      <text x="89" y="229" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0x0000..0x3FFF
      </text>

      <rect x="148" y="194" width="90" height="44" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" strokeDasharray="3 2" />
      <text x="193" y="219" textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">
        Free (16 KiB)
      </text>

      {/* Process A contiguous slice */}
      <rect x="242" y="190" width="430" height="52" rx="6" fill="none" stroke="var(--accent)" strokeWidth="2" />
      <rect x="246" y="194" width="66" height="44" rx="3" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="279" y="220" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Code
      </text>

      <rect x="315" y="194" width="64" height="44" rx="3" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="347" y="220" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Heap
      </text>

      <rect x="382" y="194" width="218" height="44" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 3" />
      <text x="491" y="214" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        WASTED EMPTY GAP IN RAM!
      </text>
      <text x="491" y="229" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Must reserve physical DRAM even when unused
      </text>

      <rect x="603" y="194" width="65" height="44" rx="3" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="635" y="220" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        Stack
      </text>

      <rect x="676" y="194" width="110" height="44" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="731" y="214" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-secondary)">
        Process B
      </text>
      <text x="731" y="229" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0xC000..0xFFFF
      </text>

      <text x="457" y="262" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        ↑ Process A Base = 0x8000 · Bounds = 16 KiB (Internal Fragmentation + Hard to Grow!) ↑
      </text>
    </svg>
  );
}

function SegmentationSvg() {
  return (
    <svg
      viewBox="0 0 820 296"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Segmentation placing Code, Heap, and Stack independently via a Segment Table, contrasted with external fragmentation checkerboard RAM"
    >
      <defs>
        <marker id="segArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="segArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="segArrowPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left Panel: Segment Table + Independent Placement */}
      <rect x="12" y="12" width="424" height="272" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="224" y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Segmentation: One (Base, Limit, Perm) Pair per Region
      </text>

      {/* Segment Table */}
      <rect x="24" y="45" width="234" height="122" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <rect x="24" y="45" width="234" height="24" rx="6" fill="var(--bg-subtle)" />
      <text x="58" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Segment
      </text>
      <text x="116" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Base
      </text>
      <text x="168" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Limit
      </text>
      <text x="224" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Perm
      </text>

      {/* Row 0: Code */}
      <rect x="28" y="73" width="226" height="26" rx="4" fill="var(--accent-soft)" />
      <text x="58" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        0: Code
      </text>
      <text x="116" y="90" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        32 KiB
      </text>
      <text x="168" y="90" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        4 KiB
      </text>
      <text x="224" y="90" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        R-X
      </text>

      {/* Row 1: Heap */}
      <rect x="28" y="103" width="226" height="26" rx="4" fill="var(--ok-soft)" />
      <text x="58" y="120" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        1: Heap
      </text>
      <text x="116" y="120" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        48 KiB
      </text>
      <text x="168" y="120" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        6 KiB
      </text>
      <text x="224" y="120" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        RW-
      </text>

      {/* Row 2: Stack */}
      <rect x="28" y="133" width="226" height="26" rx="4" fill="var(--purple-soft)" />
      <text x="58" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        2: Stack
      </text>
      <text x="116" y="150" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        60 KiB
      </text>
      <text x="168" y="150" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        4 KiB
      </text>
      <text x="224" y="150" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        RW- ↓
      </text>

      {/* Mini Physical RAM on right side of left panel */}
      <text x="364" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-secondary)">
        Physical RAM
      </text>
      <rect x="308" y="60" width="112" height="164" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <rect x="314" y="66" width="100" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="364" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Code (32K)
      </text>
      <text x="364" y="108" textAnchor="middle" fontSize="8.8" fill="var(--text-faint)">
        (other proc / free)
      </text>
      <rect x="314" y="118" width="100" height="34" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="364" y="139" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Heap (48K)
      </text>
      <text x="364" y="166" textAnchor="middle" fontSize="8.8" fill="var(--text-faint)">
        (other proc / free)
      </text>
      <rect x="314" y="176" width="100" height="30" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="364" y="195" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        Stack (60K)
      </text>

      {/* Arrows from Segment Table to RAM */}
      <path d="M 254 86 C 278 86, 286 80, 312 80" fill="none" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#segArrowAccent)" />
      <path d="M 254 116 C 280 116, 286 135, 312 135" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#segArrowOk)" />
      <path d="M 254 146 C 280 146, 286 191, 312 191" fill="none" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#segArrowPurple)" />

      {/* Win banner */}
      <rect x="24" y="234" width="396" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="222" y="250" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Solves the Empty Gap + Enables Code Sharing
      </text>
      <text x="222" y="264" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Unallocated space between Heap &amp; Stack consumes 0 bytes of physical RAM.
      </text>

      {/* Right Panel: External Fragmentation Checkerboard */}
      <rect x="448" y="12" width="360" height="272" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="628" y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        The Fatal Flaw: External Fragmentation
      </text>
      <text x="628" y="50" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        64 MiB Physical RAM after processes allocate &amp; exit
      </text>

      {/* Checkerboard RAM vertical bars */}
      <rect x="472" y="60" width="312" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="628" y="76" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-secondary)">
        Allocated: Proc A Heap (12 MiB)
      </text>

      <rect x="472" y="88" width="312" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeDasharray="4 2" />
      <text x="628" y="103" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Free Hole #1 — 8 MiB
      </text>

      <rect x="472" y="114" width="312" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="628" y="130" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-secondary)">
        Allocated: Proc B Stack (10 MiB)
      </text>

      <rect x="472" y="142" width="312" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeDasharray="4 2" />
      <text x="628" y="158" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Free Hole #2 — 12 MiB
      </text>

      <rect x="472" y="170" width="312" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="628" y="186" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-secondary)">
        Allocated: Proc C Code (10 MiB)
      </text>

      <rect x="472" y="198" width="312" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeDasharray="4 2" />
      <text x="628" y="214" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Free Hole #3 — 12 MiB
      </text>

      {/* Failure box */}
      <rect x="464" y="232" width="328" height="42" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
      <text x="628" y="249" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        32 MiB Total Free (8 + 12 + 12) → 16 MiB Alloc FAILS!
      </text>
      <text x="628" y="265" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        No contiguous 16 MiB hole exists; compacting RAM stalls the CPU.
      </text>
    </svg>
  );
}

function PagesAndFramesSvg() {
  return (
    <svg
      viewBox="0 0 820 312"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Virtual memory chopped into 4 KiB pages mapped to scattered 4 KiB physical page frames, with worked VA 0x3A24 to PA 0x7A24 bit split"
    >
      <defs>
        <marker id="pgArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="pgArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="pgArrowTeal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
        <marker id="pgArrowPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* TOP: Pages -> Frames */}
      <text x="128" y="19" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Virtual Memory (4 KiB Pages)
      </text>
      <rect x="20" y="28" width="216" height="132" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <rect x="30" y="36" width="196" height="25" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="128" y="53" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Page 0 (VPN 0x0 · 0x0000..0FFF)
      </text>
      <rect x="30" y="66" width="196" height="25" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="128" y="83" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Page 1 (VPN 0x1 · 0x1000..1FFF)
      </text>
      <rect x="30" y="96" width="196" height="25" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" strokeDasharray="3 2" />
      <text x="128" y="113" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        Page 2 (VPN 0x2 · Unmapped)
      </text>
      <rect x="30" y="126" width="196" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="128" y="143" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Page 3 (VPN 0x3 · 0x3000..3FFF)
      </text>

      {/* Center explanation */}
      <rect x="274" y="42" width="252" height="62" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="400" y="62" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Every Frame Is Fungible (4 KiB)
      </text>
      <text x="400" y="79" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Any free physical frame can hold ANY page!
      </text>
      <text x="400" y="94" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Zero external fragmentation — no compaction!
      </text>

      {/* Right: Physical RAM Frames */}
      <text x="682" y="19" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Physical DRAM (4 KiB Page Frames)
      </text>
      <rect x="564" y="28" width="236" height="132" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <rect x="574" y="36" width="104" height="25" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="626" y="53" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        PFN 0x0 (OS)
      </text>
      <rect x="686" y="36" width="104" height="25" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="738" y="53" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        PFN 0x1 (Free)
      </text>

      <rect x="574" y="66" width="104" height="25" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="626" y="83" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        PFN 0x2 (Pg 0)
      </text>
      <rect x="686" y="66" width="104" height="25" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="738" y="83" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        PFN 0x3 (Proc B)
      </text>

      <rect x="574" y="96" width="104" height="25" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="626" y="113" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        PFN 0x4 (Free)
      </text>
      <rect x="686" y="96" width="104" height="25" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="738" y="113" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        PFN 0x5 (Pg 1)
      </text>

      <rect x="574" y="126" width="104" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="626" y="143" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        PFN 0x6 (Free)
      </text>
      <rect x="686" y="126" width="104" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="738" y="143" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        PFN 0x7 (Pg 3)
      </text>

      {/* Mapping arrows */}
      <path d="M 226 48 C 254 48, 252 34, 400 34 C 520 34, 540 78, 572 78" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 2" markerEnd="url(#pgArrowAccent)" />
      <path d="M 226 139 C 380 139, 540 168, 684 146" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#pgArrowOk)" />

      {/* BOTTOM: Worked Concrete Address-Splitting Example */}
      <rect x="16" y="174" width="788" height="130" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="194" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Worked Address Translation: VA = 0x3A24 → PA = 0x7A24 (4 KiB = 2¹² B → 12 Offset Bits = 3 Hex Digits)
      </text>

      {/* VA Split Box */}
      <text x="148" y="213" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
        Virtual Address (VA = 0x3A24)
      </text>
      <rect x="44" y="220" width="90" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="89" y="236" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        VPN = 0x3
      </text>
      <text x="89" y="250" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        which page
      </text>

      <rect x="138" y="220" width="114" height="36" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="195" y="236" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
        Offset = 0xA24
      </text>
      <text x="195" y="250" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        byte inside 4 KiB
      </text>

      {/* Page Table Translate Pill */}
      <line x1="89" y1="256" x2="89" y2="274" stroke="var(--purple)" strokeWidth="1.8" />
      <path d="M 89 274 L 314 274" fill="none" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#pgArrowPurple)" />
      <rect x="316" y="216" width="214" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="423" y="235" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Page Table Lookup
      </text>
      <text x="423" y="251" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        VPN 0x3  →  PFN 0x7
      </text>
      <path d="M 530 238 L 578 238" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#pgArrowOk)" />

      {/* Offset pass-through arrow */}
      <path d="M 195 256 L 195 289 L 732 289 L 732 258" fill="none" stroke="var(--teal)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#pgArrowTeal)" />
      <text x="464" y="284" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--teal)">
        Low 12 offset bits (0xA24) pass through UNCHANGED!
      </text>

      {/* PA Output Box */}
      <text x="684" y="213" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Physical Address (PA = 0x7A24)
      </text>
      <rect x="580" y="220" width="92" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="626" y="236" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        PFN = 0x7
      </text>
      <text x="626" y="250" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        which frame
      </text>

      <rect x="676" y="220" width="112" height="36" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="732" y="236" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
        Offset = 0xA24
      </text>
      <text x="732" y="250" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        exact same byte!
      </text>
    </svg>
  );
}

function LinearPageTableSvg() {
  return (
    <svg
      viewBox="0 0 820 292"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Per-process linear page table array in DRAM indexed by VPN storing PFN and Valid, R/W, U/S, NX permission bits, raising space and speed problems"
    >
      <defs>
        <marker id="ptArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ptArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: CPU & PTBR */}
      <text x="104" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. MMU Indexing
      </text>
      <rect x="16" y="32" width="176" height="62" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="104" y="52" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        CPU emits VA = 0x3A24
      </text>
      <text x="104" y="70" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        VPN = 3 · Off = 0xA24
      </text>
      <text x="104" y="85" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Index row #3 of Page Table
      </text>

      <rect x="16" y="108" width="176" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="104" y="128" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        PTBR / CR3 (Control Reg 3)
      </text>
      <text x="104" y="145" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        Page-Table Root Base PA
      </text>
      <text x="104" y="159" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Switched per process
      </text>

      <rect x="16" y="180" width="176" height="96" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="104" y="200" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        PTE Address Formula
      </text>
      <text x="104" y="220" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        PTBR + VPN × 8 B
      </text>
      <text x="104" y="241" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        1. Read PTE from DRAM
      </text>
      <text x="104" y="255" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        2. Check Valid &amp; Perm bits
      </text>
      <text x="104" y="269" textAnchor="middle" fontSize="9" fill="var(--ok)">
        3. Output PA = 0x7A24
      </text>

      {/* Center: Linear Page Table Array */}
      <text x="404" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        2. Per-Process Page Table (Array in DRAM)
      </text>
      <rect x="224" y="32" width="360" height="244" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Table Header */}
      <rect x="224" y="32" width="360" height="28" rx="8" fill="var(--bg-subtle)" />
      <text x="256" y="50" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        VPN
      </text>
      <text x="304" y="50" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Valid
      </text>
      <text x="356" y="50" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        R/W
      </text>
      <text x="406" y="50" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        U/S
      </text>
      <text x="454" y="50" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        NX
      </text>
      <text x="530" y="50" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        PFN (Frame)
      </text>

      {/* Row 0 */}
      <rect x="232" y="66" width="344" height="32" rx="4" fill="var(--bg-subtle)" />
      <text x="256" y="86" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">0</text>
      <text x="304" y="86" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">1</text>
      <text x="356" y="86" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">0 (RO)</text>
      <text x="406" y="86" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">1 (U)</text>
      <text x="454" y="86" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">0 (X)</text>
      <text x="530" y="86" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">0x2 (Code)</text>

      {/* Row 1 */}
      <rect x="232" y="103" width="344" height="32" rx="4" fill="var(--bg-subtle)" />
      <text x="256" y="123" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">1</text>
      <text x="304" y="123" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">1</text>
      <text x="356" y="123" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">1 (RW)</text>
      <text x="406" y="123" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">1 (U)</text>
      <text x="454" y="123" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">1</text>
      <text x="530" y="123" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--purple)">0x5 (Heap)</text>

      {/* Row 2 (Invalid) */}
      <rect x="232" y="140" width="344" height="32" rx="4" fill="var(--danger-soft)" opacity="0.7" />
      <text x="256" y="160" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">2</text>
      <text x="304" y="160" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">0</text>
      <text x="356" y="160" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">—</text>
      <text x="406" y="160" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">—</text>
      <text x="454" y="160" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">—</text>
      <text x="530" y="160" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--danger)">Unmapped (#PF)</text>

      {/* Row 3 (ACTIVE LOOKUP!) */}
      <rect x="232" y="177" width="344" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="256" y="199" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">3</text>
      <text x="304" y="199" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">1</text>
      <text x="356" y="199" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">1 (RW)</text>
      <text x="406" y="199" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">1 (U)</text>
      <text x="454" y="199" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">1</text>
      <text x="530" y="199" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">0x7 ✓ HIT</text>

      {/* Row 4..N */}
      <rect x="232" y="218" width="344" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="3 2" />
      <text x="404" y="234" textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">
        ⋯ millions / billions of mostly Valid=0 entries ⋯
      </text>

      <text x="404" y="264" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Each row = 1 Page-Table Entry (PTE, 8 bytes on x86-64)
      </text>

      {/* Connecting arrow from CPU/PTBR to Row 3 */}
      <path d="M 192 63 C 210 63, 206 195, 230 195" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ptArrowOk)" />

      {/* Right: Two Immediate Problems */}
      <text x="704" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        3. Two Immediate Problems
      </text>

      <rect x="602" y="34" width="204" height="114" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="704" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Problem A: Too Big (Space)
      </text>
      <text x="614" y="74" fontSize="9.5" fill="var(--text-secondary)">
        A flat array allocates a slot for
      </text>
      <text x="614" y="89" fontSize="9.5" fill="var(--text-secondary)">
        EVERY possible VPN — even empty
      </text>
      <text x="614" y="104" fontSize="9.5" fill="var(--text-secondary)">
        holes! On 64-bit: 512 GiB / proc!
      </text>
      <text x="614" y="132" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        → Fix (§4.1.2): Multi-Level Tree
      </text>

      <rect x="602" y="162" width="204" height="114" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="704" y="182" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Problem B: Too Slow (Speed)
      </text>
      <text x="614" y="202" fontSize="9.5" fill="var(--text-secondary)">
        Page Table lives in DRAM! Every
      </text>
      <text x="614" y="217" fontSize="9.5" fill="var(--text-secondary)">
        single load/store now takes 2+
      </text>
      <text x="614" y="232" fontSize="9.5" fill="var(--text-secondary)">
        RAM reads (PTE + actual data)!
      </text>
      <text x="614" y="260" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        → Fix (§4.1.2): TLB Cache
      </text>
    </svg>
  );
}

function TwoLevelPageTableSvg() {
  return (
    <svg
      viewBox="0 0 820 306"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Two-level page table intuition showing Page Directory pointing only to allocated Page Tables while Valid equals 0 subtrees consume zero bytes"
    >
      <defs>
        <marker id="mlArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="mlArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="mlArrowTeal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Top: Virtual Address Split */}
      <text x="410" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        2-Level Tree Intuition: Split VPN into [Directory Index | Table Index]
      </text>
      <rect x="190" y="26" width="144" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="262" y="46" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        PD Index = 1
      </text>
      <rect x="338" y="26" width="144" height="32" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="410" y="46" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        PT Index = 2
      </text>
      <rect x="486" y="26" width="144" height="32" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="558" y="46" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
        Offset = 0x040
      </text>

      {/* Level 1: Page Directory */}
      <text x="132" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Level 1: Page Directory (CR3)
      </text>
      <rect x="22" y="92" width="220" height="196" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />

      <rect x="32" y="102" width="200" height="28" rx="4" fill="var(--bg-subtle)" />
      <text x="132" y="120" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        PD[0]: V=1 → PT #0 (Code)
      </text>

      <rect x="32" y="136" width="200" height="32" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="132" y="156" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        PD[1]: V=1 → PT #1 (Heap)
      </text>

      <rect x="32" y="175" width="200" height="66" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeDasharray="4 3" />
      <text x="132" y="198" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        PD[2 .. 1022]: V = 0
      </text>
      <text x="132" y="215" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Unallocated subtrees!
      </text>
      <text x="132" y="230" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        Consume 0 bytes in RAM!
      </text>

      <rect x="32" y="248" width="200" height="28" rx="4" fill="var(--bg-subtle)" />
      <text x="132" y="266" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        PD[1023]: V=1 → PT #Z (Stack)
      </text>

      {/* Level 2: Page Table #1 */}
      <text x="418" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Level 2: Page Table #1
      </text>
      <rect x="306" y="92" width="224" height="128" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />

      <rect x="316" y="102" width="204" height="24" rx="4" fill="var(--bg-subtle)" />
      <text x="418" y="118" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        PT[0]: V=0 (unmapped)
      </text>
      <rect x="316" y="131" width="204" height="24" rx="4" fill="var(--bg-subtle)" />
      <text x="418" y="147" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        PT[1]: V=1 · PFN = 0x19
      </text>
      <rect x="316" y="160" width="204" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="418" y="178" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        PT[2]: V=1 · PFN = 0x42 ✓
      </text>
      <text x="418" y="208" textAnchor="middle" fontSize="9" fill="var(--text-faint)">
        ⋯ PT[3..1023] ⋯
      </text>

      {/* Ghost / unallocated subtrees callout */}
      <rect x="306" y="232" width="224" height="56" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="418" y="253" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text-muted)">
        1,021 Child Page Tables Skipped!
      </text>
      <text x="418" y="270" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        No RAM allocated until a page inside is mapped.
      </text>

      {/* Level 3: Physical Frame */}
      <text x="700" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Physical Frame (4 KiB)
      </text>
      <rect x="598" y="92" width="204" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="700" y="114" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Frame PFN = 0x42
      </text>
      <rect x="614" y="124" width="172" height="104" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="700" y="144" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        0x42000 (start of frame)
      </text>
      <rect x="622" y="156" width="156" height="36" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="700" y="172" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
        + Offset 0x040
      </text>
      <text x="700" y="186" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        PA = 0x42040
      </text>
      <text x="700" y="216" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        0x42FFF (end of frame)
      </text>
      <text x="700" y="250" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        x86-64 generalizes this exact
      </text>
      <text x="700" y="264" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        idea to 4 levels (9+9+9+9+12)!
      </text>

      {/* Arrows */}
      <path d="M 262 58 L 262 70 L 16 70 L 16 152 L 30 152" fill="none" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#mlArrowAccent)" />
      <path d="M 232 152 C 268 152, 272 134, 304 134" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#mlArrowAccent)" />
      <path d="M 520 174 C 556 174, 560 174, 596 174" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#mlArrowOk)" />
      <path d="M 558 58 L 558 70 L 700 70 L 700 90" fill="none" stroke="var(--teal)" strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#mlArrowTeal)" />
    </svg>
  );
}

function TlbHitMissSvg() {
  return (
    <svg
      viewBox="0 0 820 314"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="TLB hardware associative cache showing fast 1-cycle TLB Hit path, slow page-table walk TLB Miss path with refill, and context-switch stale TLB hazard"
    >
      <defs>
        <marker id="tlbArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="tlbArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="tlbArrowWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* CPU */}
      <rect x="14" y="34" width="126" height="82" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="77" y="57" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        CPU Load/Store
      </text>
      <text x="77" y="77" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        VA = VPN | Off
      </text>
      <text x="77" y="97" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Every memory op
      </text>

      <line x1="140" y1="75" x2="176" y2="75" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#tlbArrowAccent)" />

      {/* TLB Hardware Cache */}
      <rect x="178" y="14" width="302" height="134" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="329" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        TLB (Translation Lookaside Buffer)
      </text>

      {/* TLB Table */}
      <rect x="190" y="42" width="278" height="94" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="212" y="58" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">V</text>
      <text x="266" y="58" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">VPN</text>
      <text x="334" y="58" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">PFN</text>
      <text x="394" y="58" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">Perm</text>
      <text x="442" y="58" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">PCID</text>
      <line x1="194" y1="63" x2="464" y2="63" stroke="var(--border)" />

      <rect x="194" y="67" width="270" height="20" rx="3" fill="var(--ok-soft)" />
      <text x="212" y="81" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">1</text>
      <text x="266" y="81" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">0x5555</text>
      <text x="334" y="81" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">0x1042</text>
      <text x="394" y="81" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">RW U</text>
      <text x="442" y="81" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">#1</text>

      <text x="212" y="102" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">1</text>
      <text x="266" y="102" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">0x7f10</text>
      <text x="334" y="102" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">0x2088</text>
      <text x="394" y="102" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">R-X U</text>
      <text x="442" y="102" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">#1</text>

      <text x="212" y="122" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">1</text>
      <text x="266" y="122" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">0x7fff</text>
      <text x="334" y="122" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">0x3891</text>
      <text x="394" y="122" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">RW U</text>
      <text x="442" y="122" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">#1</text>

      {/* Fast Path: TLB HIT */}
      <line x1="480" y1="75" x2="526" y2="75" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#tlbArrowOk)" />
      <text x="503" y="66" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        HIT!
      </text>

      <rect x="528" y="18" width="278" height="124" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="667" y="40" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Fast Path: TLB Hit (~1 Cycle)
      </text>
      <text x="542" y="62" fontSize="9.4" fill="var(--text-secondary)">
        1. Parallel CAM (Content-Addressable Mem) match
      </text>
      <text x="542" y="80" fontSize="9.8" fill="var(--text-secondary)">
        2. Verifies R/W/U/X permission bits
      </text>
      <text x="542" y="98" fontSize="9.8" fill="var(--text-secondary)">
        3. Outputs PA = PFN | Offset immediately
      </text>
      <text x="667" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        0 extra DRAM page-table reads!
      </text>

      {/* Slow Path: TLB MISS */}
      <path d="M 278 148 L 278 178" fill="none" stroke="var(--warn)" strokeWidth="2.2" markerEnd="url(#tlbArrowWarn)" />
      <text x="242" y="167" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        MISS
      </text>

      <rect x="14" y="180" width="466" height="122" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="247" y="201" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Slow Path: TLB Miss (~10–100+ Cycles · Hardware Page Walk)
      </text>
      <text x="30" y="223" fontSize="9.8" fill="var(--text-secondary)">
        1. MMU Page-Table Walker reads CR3 → PML4 → PDPT → PD → PT in RAM
      </text>
      <text x="30" y="242" fontSize="9.8" fill="var(--text-secondary)">
        2. If Valid=0 or permission denied → traps #PF to OS kernel
      </text>
      <text x="30" y="261" fontSize="9.8" fill="var(--text-secondary)">
        3. Otherwise extracts (PFN, Perm), inserts into TLB (evicting an old slot)
      </text>
      <text x="30" y="280" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        4. Next hits on that 4 KiB page take ~1 cycle (spatial/temporal locality!)
      </text>

      {/* Refill arrow back up into TLB */}
      <path d="M 398 180 L 398 150" fill="none" stroke="var(--warn)" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#tlbArrowWarn)" />
      <text x="444" y="169" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        Refill TLB
      </text>

      {/* Bottom Right: Context Switch Stale TLB Hazard */}
      <rect x="502" y="180" width="304" height="122" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="654" y="201" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Context-Switch Hazard: Stale Entries!
      </text>
      <text x="518" y="222" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Proc A: VPN 0x5555 → PFN 0x1042
      </text>
      <text x="518" y="239" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Proc B: VPN 0x5555 → PFN 0x1043
      </text>
      <text x="518" y="261" fontSize="9.4" fill="var(--text-secondary)">
        Switching A → B without flushing TLB would let
      </text>
      <text x="518" y="276" fontSize="9.4" fill="var(--text-secondary)">
        B read A’s RAM! Fix: flush TLB OR tag with
      </text>
      <text x="518" y="291" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        PCID (Process-Context ID) / ASID (Addr Space ID)
      </text>
    </svg>
  );
}

function VirtualAddressSpacesSvg() {
  return (
    <svg
      viewBox="0 0 820 260"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Two virtual address spaces mapped onto physical RAM frames with shared libc"
    >
      <defs>
        <marker id="arrowBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="arrowGreen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="arrowPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Process A */}
      <text x="110" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Process A (Virtual Space)
      </text>
      <rect x="20" y="32" width="180" height="210" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <rect x="32" y="44" width="156" height="32" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="110" y="64" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        0x5555...0000 (Heap A)
      </text>
      <rect x="32" y="92" width="156" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="110" y="112" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        0x7f10...0000 (libc RO)
      </text>
      <text x="110" y="156" textAnchor="middle" fontSize="10" fill="var(--text-faint)">
        ⋯ ~128 TiB unmapped sparse hole ⋯
      </text>
      <rect x="32" y="190" width="156" height="32" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="110" y="210" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        0x7fff...e000 (Stack A)
      </text>

      {/* Physical RAM */}
      <text x="410" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Physical DRAM (4 KiB Frames)
      </text>
      <rect x="315" y="32" width="190" height="210" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="328" y="44" width="164" height="30" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="410" y="63" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        PFN 0x1042 (Proc A Heap)
      </text>
      <rect x="328" y="82" width="164" height="30" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="410" y="101" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        PFN 0x1043 (Proc B Heap)
      </text>
      <rect x="328" y="120" width="164" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="410" y="140" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        PFN 0x2088 (Shared libc!)
      </text>
      <rect x="328" y="160" width="164" height="30" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="410" y="179" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        PFN 0x3891 (Proc A Stack)
      </text>
      <rect x="328" y="198" width="164" height="30" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="410" y="217" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        PFN 0x3904 (Proc B Stack)
      </text>

      {/* Process B */}
      <text x="710" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Process B (Virtual Space)
      </text>
      <rect x="620" y="32" width="180" height="210" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <rect x="632" y="44" width="156" height="32" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="710" y="64" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        0x5555...0000 (Heap B)
      </text>
      <rect x="632" y="92" width="156" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="710" y="112" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        0x7f88...0000 (libc RO)
      </text>
      <text x="710" y="156" textAnchor="middle" fontSize="10" fill="var(--text-faint)">
        ⋯ Same VA, different RAM! ⋯
      </text>
      <rect x="632" y="190" width="156" height="32" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="710" y="210" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">
        0x7fff...e000 (Stack B)
      </text>

      {/* Mapping Arrows */}
      <path d="M 188 60 C 250 60, 260 59, 326 59" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#arrowBlue)" />
      <path d="M 188 108 C 255 108, 265 136, 326 136" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#arrowGreen)" />
      <path d="M 188 206 C 255 206, 265 175, 326 175" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#arrowBlue)" />

      <path d="M 632 60 C 570 60, 560 97, 494 97" fill="none" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#arrowPurple)" />
      <path d="M 632 108 C 565 108, 555 136, 494 136" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#arrowGreen)" />
      <path d="M 632 206 C 565 206, 555 213, 494 213" fill="none" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#arrowPurple)" />
    </svg>
  );
}

function CanonicalLayoutAndPsSvg() {
  return (
    <svg
      viewBox="0 0 820 302"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="x86-64 48-bit canonical virtual address space showing kernel upper half with physmap, non-canonical hole raising #GP, user lower half, and how the Page Size (PS) bit terminates walks early for 2 MiB and 1 GiB huge pages"
    >
      <defs>
        <marker id="canonArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="canonOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* LEFT PANEL: 64-bit Canonical Virtual Address Map */}
      <rect x="12" y="10" width="388" height="282" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="206" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. 48-Bit Canonical Address Space (Sign-Ext of Bit 47)
      </text>

      {/* Kernel Upper Half */}
      <rect x="26" y="42" width="222" height="84" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="137" y="59" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Kernel Upper Half (128 TiB · U/S=0)
      </text>
      <text x="137" y="74" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        0xFFFF_8000_0000_0000 .. FFFF_FFFF
      </text>
      <text x="137" y="90" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        • Kernel .text, vmalloc, stacks
      </text>
      <text x="137" y="105" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--purple)">
        • physmap: direct 1:1 map of all DRAM
      </text>
      <text x="137" y="119" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        PML4[256..511] shared across processes
      </text>

      {/* Non-Canonical Hole */}
      <rect x="26" y="134" width="222" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 3" />
      <text x="137" y="153" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Non-Canonical Hole (Invalid!)
      </text>
      <text x="137" y="169" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Bits [63:48] ≠ sign-ext(bit 47)
      </text>
      <text x="137" y="184" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Hardware traps #GP before walk!
      </text>

      {/* User Lower Half */}
      <rect x="26" y="200" width="222" height="80" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="137" y="218" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        User Lower Half (128 TiB · U/S=1)
      </text>
      <text x="137" y="233" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        0x0000_0000_0000_0000 .. 0000_7FFF
      </text>
      <text x="137" y="249" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        • Process Code, Heap, mmap, Stack
      </text>
      <text x="137" y="264" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        PML4[0..255] private per process
      </text>

      {/* Right annotations inside Left Panel */}
      <rect x="256" y="42" width="134" height="84" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="323" y="60" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Bit 47 = 1
      </text>
      <text x="323" y="75" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [63:48] = 0xFFFF
      </text>
      <text x="323" y="94" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Stays mapped on
      </text>
      <text x="323" y="108" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        syscalls (U/S=0)
      </text>

      <rect x="256" y="200" width="134" height="80" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="323" y="220" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Bit 47 = 0
      </text>
      <text x="323" y="235" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [63:48] = 0x0000
      </text>
      <text x="323" y="254" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Switched per proc
      </text>
      <text x="323" y="268" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        via CR3 register
      </text>

      {/* RIGHT PANEL: How PS=1 (Page Size Bit 7) Stops the Walk Early */}
      <rect x="412" y="10" width="396" height="282" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="610" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        2. Early Termination via Bit 7 (PS = Page Size)
      </text>

      {/* Row 1: 4 KiB */}
      <text x="426" y="54" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Standard 4 KiB Page (4 Levels · 12-bit offset)
      </text>
      <rect x="426" y="61" width="66" height="30" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="459" y="80" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">PML4</text>
      <path d="M 492 76 L 510 76" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#canonArr)" />

      <rect x="512" y="61" width="66" height="30" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="545" y="75" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">PDPT</text>
      <text x="545" y="86" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">PS=0</text>
      <path d="M 578 76 L 596 76" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#canonArr)" />

      <rect x="598" y="61" width="66" height="30" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="631" y="75" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">PD</text>
      <text x="631" y="86" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">PS=0</text>
      <path d="M 664 76 L 682 76" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#canonArr)" />

      <rect x="684" y="61" width="110" height="30" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="739" y="75" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">PT → 4 KiB</text>
      <text x="739" y="86" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">offset [11:0]</text>

      {/* Row 2: 2 MiB Huge Page */}
      <text x="426" y="118" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        2 MiB Huge Page (3 Levels · PD PS=1 skips PT!)
      </text>
      <rect x="426" y="125" width="66" height="30" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="459" y="144" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">PML4</text>
      <path d="M 492 140 L 510 140" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#canonArr)" />

      <rect x="512" y="125" width="66" height="30" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="545" y="139" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">PDPT</text>
      <text x="545" y="150" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">PS=0</text>
      <path d="M 578 140 L 596 140" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#canonOk)" />

      <rect x="598" y="125" width="196" height="30" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="696" y="139" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">PD (PS=1) → 2 MiB Frame</text>
      <text x="696" y="150" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">21-bit offset [20:0] · 0 leaf PT!</text>

      {/* Row 3: 1 GiB Huge Page */}
      <text x="426" y="182" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        1 GiB Huge Page (2 Levels · PDPT PS=1 skips PD &amp; PT!)
      </text>
      <rect x="426" y="189" width="66" height="30" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="459" y="208" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">PML4</text>
      <path d="M 492 204 L 510 204" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#canonOk)" />

      <rect x="512" y="189" width="282" height="30" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="653" y="203" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">PDPT (PS=1) → 1 GiB Frame</text>
      <text x="653" y="214" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">30-bit offset [29:0] · used by Linux physmap!</text>

      {/* Bottom Hardware Control Register Mini-Key */}
      <rect x="426" y="232" width="368" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="610" y="249" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Key CPU Control Registers for the Walk Ahead:
      </text>
      <text x="610" y="264" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        CR3 = PML4 base · CR2 = faulting VA on #PF
      </text>
      <text x="610" y="275" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        CR0.WP=1 (kernel honors R/W=0) · EFER.NXE=1 (enables NX)
      </text>
    </svg>
  );
}

function VmaVsPageTablesSvg() {
  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of VMAs (coarse kernel software map of legal virtual ranges) versus Hardware Page Tables (fine 4 KiB physical mappings populated lazily on page faults)"
    >
      <defs>
        <marker id="vmaArrAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="vmaArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Kernel VMA Map */}
      <rect x="12" y="10" width="356" height="244" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="190" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Map 1: VMAs (Kernel Software Truth)
      </text>
      <text x="190" y="45" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        struct vm_area_struct — ~10s to 100s of coarse ranges
      </text>

      <rect x="26" y="58" width="328" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="38" y="74" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        VMA #1: [0x400000 .. 0x450000)
      </text>
      <text x="38" y="88" fontSize="8.8" fill="var(--text-secondary)">
        VM_READ | VM_EXEC · File: /usr/bin/app (.text)
      </text>

      <rect x="26" y="102" width="328" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="38" y="118" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        VMA #2: [0x55550000 .. 0x95550000) (1 GiB!)
      </text>
      <text x="38" y="132" fontSize="8.8" fill="var(--text-secondary)">
        VM_READ | VM_WRITE · Anonymous Heap (brk / mmap)
      </text>

      <rect x="26" y="146" width="328" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="38" y="162" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        VMA #3: [0x7fff_ff000000 .. 0x7fff_fffff000)
      </text>
      <text x="38" y="176" fontSize="8.8" fill="var(--text-secondary)">
        VM_READ | VM_WRITE | VM_GROWSDOWN · Stack
      </text>

      <rect x="26" y="192" width="328" height="50" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="190" y="210" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
        Answers: “What is LEGAL to access?”
      </text>
      <text x="190" y="226" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Created immediately on mmap()/brk() · inspected via
      </text>
      <text x="190" y="238" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--accent)">
        /proc/&lt;pid&gt;/maps  (stored in Linux’s Maple Tree)
      </text>

      {/* Center Bridge */}
      <rect x="380" y="76" width="78" height="114" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="419" y="96" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        On #PF
      </text>
      <text x="419" y="114" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        1. Lookup
      </text>
      <text x="419" y="127" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        VMA(CR2)
      </text>
      <text x="419" y="146" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        2. Legal?
      </text>
      <text x="419" y="160" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        Populate
      </text>
      <text x="419" y="173" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        4K PTE!
      </text>
      <path d="M 368 122 L 378 122" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#vmaArrAccent)" />
      <path d="M 458 122 L 468 122" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#vmaArrOk)" />

      {/* Right: Hardware Page Tables */}
      <rect x="470" y="10" width="338" height="244" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="639" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Map 2: Page Tables (Hardware MMU Cache)
      </text>
      <text x="639" y="45" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        PML4 → PDPT → PD → PT — per-4 KiB physical frames
      </text>

      <rect x="484" y="58" width="310" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="639" y="78" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        0x55550000 → PFN 0x1042 (P=1, RW=1)
      </text>

      <rect x="484" y="96" width="310" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" strokeDasharray="4 2" />
      <text x="639" y="116" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        0x55551000 → P=0 (not touched yet! 0 RAM)
      </text>

      <rect x="484" y="134" width="310" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" strokeDasharray="4 2" />
      <text x="639" y="154" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        ⋯ 262,142 other heap pages: P=0 ⋯
      </text>

      <rect x="484" y="176" width="310" height="66" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="639" y="195" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
        Answers: “Which DRAM frame backs this 4 KiB?”
      </text>
      <text x="639" y="212" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Walked directly by CPU hardware on TLB miss.
      </text>
      <text x="639" y="227" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Only populated lazily when pages are faulted in!
      </text>
    </svg>
  );
}

function KptiDualPml4Svg() {
  return (
    <svg
      viewBox="0 0 820 156"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="KPTI Dual PML4 architecture showing User Shadow PML4 mapping only user space and a tiny entry trampoline, switching to Full Kernel PML4 on syscall with PCID NOFLUSH"
    >
      <defs>
        <marker id="kptiArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="kptiRet" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: User-Mode Shadow PML4 */}
      <rect x="12" y="10" width="316" height="136" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="170" y="29" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Ring 3: User Shadow PML4 (PCID = N + 1)
      </text>
      <rect x="26" y="38" width="288" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--danger)" strokeDasharray="3 2" />
      <text x="170" y="57" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        Upper Half: UNMAPPED (4K entry trampoline only)
      </text>
      <rect x="26" y="74" width="288" height="30" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="170" y="93" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Lower Half: Full User Process Space (U/S=1)
      </text>
      <text x="170" y="128" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Speculative Meltdown reads to kernel VAs see P=0 → blocked!
      </text>

      {/* Middle: Syscall / Sysexit CR3 Switch */}
      <path d="M 332 54 L 482 54" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#kptiArr)" />
      <text x="407" y="45" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        SYSCALL / IRQ
      </text>
      <text x="407" y="68" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        mov CR3, kern_pml4 | NOFLUSH
      </text>

      <path d="M 484 102 L 334 102" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#kptiRet)" />
      <text x="407" y="94" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        SYSRET / IRETQ (Int. Return)
      </text>
      <text x="407" y="117" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        PCID keeps user TLB warm!
      </text>

      {/* Right: Kernel-Mode Full PML4 */}
      <rect x="488" y="10" width="320" height="136" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="648" y="29" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        Ring 0: Full Kernel PML4 (PCID = N)
      </text>
      <rect x="502" y="38" width="292" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="648" y="57" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        Upper Half: Full Kernel + physmap (U/S=0)
      </text>
      <rect x="502" y="74" width="292" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="648" y="93" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Lower Half: User Space (NX=1, for copy_from_user)
      </text>
      <text x="648" y="128" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Modern CPUs with RDCL_NO fix Meltdown in silicon → KPTI off!
      </text>
    </svg>
  );
}

function DirectSegmentsSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparing 5-level LA57 radix walks (5 memory reads) against Direct Segments hardware Base+Limit+Offset bypass register (0 page-walk memory reads) and Range TLBs"
    >
      <defs>
        <marker id="dsArrDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="dsArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Row: LA57 5-Level Radix Walk */}
      <rect x="12" y="10" width="796" height="92" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="26" y="30" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        LA57 (Intel/AMD 5-Level Paging): 57-bit VA (128 PiB) → 5 Dependent Memory Reads on Cold TLB Miss!
      </text>
      {(['PML5', 'P4D', 'PDPT', 'PD', 'PT'] as const).map((lvl, idx) => {
        const x = 26 + idx * 124;
        return (
          <g key={lvl}>
            <rect x={x} y="42" width="92" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
            <text x={x + 46} y="62" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
              L{idx + 1}: {lvl}
            </text>
            {idx < 4 && (
              <path d={`M ${x + 92} 58 L ${x + 122} 58`} stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#dsArrDanger)" />
            )}
          </g>
        );
      })}
      <path d="M 614 58 L 644 58" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#dsArrDanger)" />
      <rect x="646" y="42" width="146" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="719" y="62" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        PA (5 walks + data!)
      </text>
      <text x="26" y="92" fontSize="8.8" fill="var(--text-secondary)">
        Adds a 5th level (P4D / PML5, +9 bits = 57-bit VAs) for multi-terabyte machines — making TLB misses even costlier!
      </text>

      {/* Bottom Row: Direct Segments + Range Translations */}
      <rect x="12" y="116" width="796" height="102" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="26" y="136" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Research SOTA: Direct Segments (ISCA ’13) &amp; Range TLBs (RMM, ISCA ’15) — 0 Page Walks for Contiguous Heaps!
      </text>

      <rect x="26" y="148" width="142" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="97" y="166" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        Incoming VA
      </text>
      <text x="97" y="182" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Inside 256 GiB heap?
      </text>

      <path d="M 168 170 L 204 170" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#dsArrOk)" />

      <rect x="206" y="146" width="260" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="336" y="164" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Direct Segment Hardware Registers
      </text>
      <text x="336" y="182" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        if (BASE ≤ VA &lt; LIMIT): PA = VA + OFFSET
      </text>

      <path d="M 466 170 L 502 170" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#dsArrOk)" />

      <rect x="504" y="148" width="288" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="648" y="166" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        1-Cycle PA · 0 TLB Misses · 0 Page Walks!
      </text>
      <text x="648" y="182" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Falls back to normal 4K/2M paging for sparse libs &amp; stack
      </text>

      <text x="26" y="209" fontSize="8.8" fill="var(--text-secondary)">
        Redundant Memory Mappings (RMM) generalizes this to arbitrary contiguous ranges (Range TLB) without 2 MiB/1 GiB alignment limits.
      </text>
    </svg>
  );
}

export const addressTranslationTopic: Topic = {
  id: 'address-translation',
  number: '4.1',
  title: 'Virtual Memory and Address Translation',
  summary:
    'From first-principles address spaces, Base+Bounds, segmentation, pages, page tables, and TLBs to multi-level radix trees, TLB reach math, interactive 4-level x86-64 hardware page walks, SMP TLB shootdowns, and modern Maple Tree / PKU / Direct Segments.',
  status: 'ready',
  sections: [
    {
      id: 'virtual-memory-concept',
      number: '4.1.1',
      title: 'Address Spaces, Base + Bounds, Segmentation & Paging Basics',
      depth: 'concept',
      summary:
        'Build virtual memory from first principles: what an address space is, how Base+Bounds and Segmentation evolved, why fixed-size Pages & Page Frames eliminate external fragmentation, and how a Page Table maps VPNs to PFNs.',
      prerequisites: ['Chapter 1 (OS Foundations)', 'Chapter 2 (Processes & Execution)'],
      terms: [
        'virtual memory',
        'address space',
        'base and bounds',
        'dynamic relocation',
        'segmentation',
        'external fragmentation',
        'page',
        'page frame',
        'VPN',
        'PFN',
        'page table',
        'PTE',
        'MMU',
      ],
      slides: [
        {
          id: 'what-is-address-space',
          title: 'What Is an Address Space?',
          subtitle: 'Every running program gets the illusion of owning a private, contiguous memory range from 0 to max — code and heap low, stack high.',
          tag: 'First Principles',
          takeaway: 'An address space is the running program’s private illusion of contiguous memory from 0 to max — code and heap low, stack high, separated by a huge unmapped gap.',
          visual: <ProcessAddressSpaceSvg />,
          terms: ['address space', 'virtual address', 'code segment', 'heap', 'stack'],
          notes: (
            <>
              <p>
                Early computers ran one program at a time directly against physical DRAM addresses. The instant
                operating systems began time-sharing multiple programs in RAM simultaneously, raw physical
                addressing broke down: two programs compiled to run at address <code>0x1000</code> collided, and
                any wild pointer bug in one program could overwrite the OS or another user’s data.
              </p>
              <p>
                The OS solves this by giving every process an <strong>address space</strong> — an easy-to-use
                abstraction of physical memory containing three classic regions:
              </p>
              <ul>
                <li>
                  <strong>Code (<code>.text</code>) &amp; Static Data (<code>.data</code>/<code>.bss</code>):</strong>{' '}
                  Fixed-size instructions and global variables placed at low virtual addresses.
                </li>
                <li>
                  <strong>Heap:</strong> Dynamically allocated memory (<code>malloc</code>, <code>new</code>,
                  runtime GC heaps) starting above static data and <strong>growing upward</strong> toward higher
                  addresses.
                </li>
                <li>
                  <strong>Stack:</strong> Function call frames, local variables, and return addresses placed at
                  the top of user space and <strong>growing downward</strong> toward lower addresses.
                </li>
              </ul>
              <p>
                Every pointer printed by <code>printf("%p", ptr)</code> is a <strong>virtual address (VA)</strong>{' '}
                inside this private illusion — never a raw DRAM location. The hardware{' '}
                <strong>Memory Management Unit (MMU)</strong> silently translates every VA into a real{' '}
                <strong>physical address (PA)</strong> on every instruction fetch, load, and store.
              </p>
            </>
          ),
        },
        {
          id: 'base-and-bounds-relocation',
          title: 'Early Virtual Memory: Base + Bounds (Dynamic Relocation)',
          subtitle: 'The simplest hardware MMU uses just two registers — Base and Bounds — to relocate and protect an entire process in one cycle.',
          tag: 'Evolution · Step 1',
          takeaway: 'Base + Bounds translates PA = Base + VA in one hardware add, but forces the OS to reserve one giant contiguous physical block — wasting RAM on the empty gap between heap and stack.',
          visual: <BaseAndBoundsSvg />,
          terms: ['base and bounds', 'dynamic relocation', 'bounds check', 'internal fragmentation'],
          notes: (
            <>
              <p>
                How could hardware implement virtual address spaces with minimal transistors? In the 1960s,
                systems added two privileged CPU registers per core — <strong>Base</strong> and{' '}
                <strong>Bounds</strong> (also called <em>Limit</em>) — saved and restored by the OS on every
                context switch:
              </p>
              <ol>
                <li>
                  <strong>Protection check:</strong> On every memory access to virtual address <code>VA</code>,
                  hardware checks <code>0 ≤ VA &lt; Bounds</code>. If out of range, the CPU raises a hardware
                  exception (trapping to the OS, which terminates the process with <code>SIGSEGV</code>).
                </li>
                <li>
                  <strong>Relocation add:</strong> If valid, the MMU adds <code>PA = Base + VA</code> and sends{' '}
                  <code>PA</code> to DRAM.
                </li>
              </ol>
              <Callout kind="pitfall" title="Why Base + Bounds Fails for Real Programs">
                Because the entire virtual space must sit in <strong>one single contiguous slice</strong> of
                physical RAM, the OS is forced to physically allocate the giant empty gap between Heap and Stack
                (massive <strong>internal fragmentation</strong>). Worse, if a process’s heap grows past{' '}
                <code>Bounds</code> and another process sits right next door in DRAM, the OS must stall the
                process and copy its entire memory image to a larger hole!
              </Callout>
            </>
          ),
        },
        {
          id: 'segmentation-and-fragmentation',
          title: 'Segmentation: Separate Base + Bounds per Region',
          subtitle: 'Giving Code, Heap, and Stack their own independent (Base, Limit, Perm) entries eliminates the wasted gap — but introduces external fragmentation.',
          tag: 'Evolution · Step 2',
          takeaway: 'Segmentation eliminates wasted gaps by placing Code, Heap, and Stack independently in RAM, but variable-sized regions create external fragmentation (checkerboard RAM).',
          visual: <SegmentationSvg />,
          terms: ['segmentation', 'segment table', 'external fragmentation', 'compaction'],
          notes: (
            <>
              <p>
                <strong>Segmentation</strong> generalizes Base + Bounds from <em>one</em> register pair per
                process to <strong>one (Base, Limit, Permissions) entry per logical segment</strong> — typically
                Code, Heap, and Stack — stored in a per-process <strong>Segment Table</strong>. The top bits of
                the virtual address select which segment to look up; the remaining bits are the offset within
                that segment.
              </p>
              <p>Segmentation unlocked three genuine breakthroughs:</p>
              <ul>
                <li>
                  <strong>Sparse address spaces:</strong> The huge unused gap between Heap and Stack is no
                  longer mapped in physical RAM at all.
                </li>
                <li>
                  <strong>Per-region permissions:</strong> Code can be marked <code>R-X</code> (read/execute,
                  no writes), while Heap and Stack are marked <code>RW-</code> (non-executable).
                </li>
                <li>
                  <strong>Code sharing:</strong> Two processes running the same binary simply point their Code
                  segment’s <code>Base</code> at the same physical copy in RAM.
                </li>
              </ul>
              <Callout kind="pitfall" title="Why Variable-Size Segmentation Loses to External Fragmentation">
                As processes launch, grow their heaps, and exit, physical RAM fractures into a checkerboard of
                variable-sized holes (<strong>external fragmentation</strong>). Even when <strong>32 MiB</strong>{' '}
                of total RAM is free across scattered 8 MiB and 12 MiB holes, a new <strong>16 MiB</strong>{' '}
                segment allocation fails! Fixing it requires stopping processes and <em>compacting</em> RAM by
                copying megabytes of live data — prohibitively expensive.
              </Callout>
            </>
          ),
        },
        {
          id: 'what-is-page-and-frame',
          title: 'What Is a Page and a Page Frame?',
          subtitle: 'Paging chops virtual memory into fixed-size 4 KiB pages and physical DRAM into matching 4 KiB page frames — making every frame fungible.',
          tag: 'Core Abstraction',
          takeaway: 'Fixed-size paging makes every 4 KiB DRAM frame fungible (zero external fragmentation), and VA = (VPN | Offset) translates VPN → PFN while the low 12 offset bits pass through unchanged.',
          visual: <PagesAndFramesSvg />,
          terms: ['page', 'page frame', 'paging', 'VPN', 'PFN', 'page offset', 'internal fragmentation'],
          notes: (
            <>
              <p>
                Instead of allocating variable-sized chunks, <strong>paging</strong> slices both spaces into
                uniform fixed-size blocks (standard size: <strong>4 KiB = 4,096 bytes = 2¹² B</strong>):
              </p>
              <ul>
                <li>
                  <strong>Page:</strong> A 4 KiB chunk of a process’s <em>virtual</em> address space, identified
                  by its <strong>Virtual Page Number (VPN)</strong>.
                </li>
                <li>
                  <strong>Page Frame:</strong> A matching 4 KiB slot of <em>physical</em> DRAM, identified by its{' '}
                  <strong>Physical Frame Number (PFN)</strong>.
                </li>
              </ul>
              <p>
                Walk through the concrete translation <code>VA = 0x3A24</code> above: because each page is{' '}
                <code>4,096 = 0x1000</code> bytes (<span className="mono">2<sup>12</sup></span>), the lowest{' '}
                <strong>12 bits (3 hex digits)</strong> are the byte <strong>offset</strong> inside the page (
                <code>0xA24</code>), and the upper bits are the <strong>VPN</strong> (<code>0x3</code>). The MMU
                maps <code>VPN 0x3 → PFN 0x7</code> and concatenates the <em>exact same offset</em> to form{' '}
                <code>PA = (0x7 &lt;&lt; 12) | 0xA24 = 0x7A24</code>.
              </p>
              <p>
                Why did 4 KiB become the historic default — and what is the page-size trade-off?
              </p>
              <ul>
                <li>
                  <strong>Too small (e.g., 512 B):</strong> Page tables grow 8× larger, and each TLB entry covers
                  8× less memory, exploding TLB miss rates.
                </li>
                <li>
                  <strong>Too large (e.g., 2 MiB everywhere):</strong> Small mappings (a 12 KiB shared library
                  data segment or 8 KiB thread stack) suffer massive <strong>internal fragmentation</strong>,
                  and demand-paging or swapping a single dirty byte forces I/O on 2 MiB.
                </li>
              </ul>
              <Callout kind="production" title="Modern Hybrid Page Sizes">
                x86-64 supports <strong>4 KiB, 2 MiB, and 1 GiB</strong> simultaneously in the same page-table
                tree; Apple Silicon ARM64 uses <strong>16 KiB</strong> base pages (cutting page-table overhead
                and quadrupling L1 TLB reach compared to 4 KiB).
              </Callout>
            </>
          ),
        },
        {
          id: 'what-is-page-table',
          title: 'What Is a Page Table? (Linear Lookup Array & PTE Bits)',
          subtitle: 'Each process needs a map from VPN → PFN plus permission bits — the simplest design is a linear array in DRAM, which immediately reveals two huge engineering challenges.',
          tag: 'Core Data Structure',
          takeaway: 'A page table is a per-process array in DRAM mapping each VPN to a PFN + permission bits — simple conceptually, but a flat array is both too large (space) and too slow (extra DRAM access per load).',
          visual: <LinearPageTableSvg />,
          terms: ['page table', 'PTE', 'PTBR', 'CR3', 'Valid bit', 'permission bits'],
          notes: (
            <>
              <p>
                To translate <code>VPN → PFN</code> for thousands or millions of pages, the OS maintains a{' '}
                <strong>per-process Page Table</strong> stored in physical DRAM, with a privileged CPU register (
                <code>PTBR</code> / <code>CR3</code> on x86-64, <code>TTBR0</code> on ARM64) holding its physical
                base address. On a context switch, the kernel simply updates <code>CR3</code> to point to the
                next process’s page table.
              </p>
              <p>
                Each slot in the array is a <strong>Page-Table Entry (PTE)</strong> storing both the{' '}
                <strong>PFN</strong> and hardware control bits:
              </p>
              <ul>
                <li>
                  <strong>Valid / Present (<code>V</code> or <code>P</code>):</strong> Is this virtual page
                  currently mapped to a physical frame? If <code>0</code>, accessing it traps a{' '}
                  <strong>Page Fault (<code>#PF</code>)</strong> to the kernel.
                </li>
                <li>
                  <strong>Protection bits (<code>R/W</code>, <code>U/S</code>, <code>NX</code>):</strong> Enforce
                  read-only code, kernel/user isolation, and non-executable stacks/heaps in hardware on every
                  access.
                </li>
                <li>
                  <strong>Tracking bits (<code>Accessed</code>, <code>Dirty</code>):</strong> Set automatically
                  by hardware so the OS knows which pages are hot or modified (used by Page Replacement in §4.4).
                </li>
              </ul>
              <Callout kind="invariant" title="Setting Up Section 4.1.2: Space & Speed">
                A simple flat page table works on tiny toy machines, but fails catastrophically on real CPUs for
                two reasons: (1) allocating a flat slot for every possible 64-bit VPN wastes{' '}
                <strong>512 GiB per process</strong> (solved by <strong>Multi-Level Radix Page Tables</strong>),
                and (2) reading the PTE from DRAM on every memory reference cuts memory speed in half (solved by
                the hardware <strong>TLB</strong>).
              </Callout>
            </>
          ),
        },
        {
          id: 'why-virtual-memory',
          title: 'Multi-Process Isolation, Shared Frames & Quick Check',
          subtitle: 'Putting paging together across two processes: identical virtual addresses map to private physical frames while shared libc.so reuses a single physical frame.',
          tag: 'Synthesis & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <VirtualAddressSpacesSvg />
              <CheckQuestion
                scenario="A system uses fixed-size 4 KiB (0x1000-byte) pages. Process A reads virtual address VA = 0x3A24, and its Page Table maps VPN 0x3 → PFN 0x7 (Valid=1, RW). Meanwhile, a rival system using variable-sized segmentation has 32 MiB of free RAM split across scattered 8 MiB and 12 MiB holes."
                prompt="What physical address does Process A’s load translate to under paging, and why does paging succeed on a 16 MiB heap allocation where segmentation fails?"
                options={[
                  {
                    id: 'a',
                    label: 'PA = 0xAA24 (0x7000 + 0x3A24); paging shifts segments dynamically with Base + Bounds',
                    detail: 'Confuses Base+Bounds addition with VPN|Offset bit concatenation',
                  },
                  {
                    id: 'b',
                    label: 'PA = 0x7A24; the low 12 offset bits (0xA24) pass through unchanged, and paging backs 16 MiB with 4,096 scattered 4 KiB frames (zero external fragmentation)',
                    detail: 'VPN 0x3 → PFN 0x7 while offset 0xA24 is preserved; any free 4 KiB frame fits any page',
                  },
                  {
                    id: 'c',
                    label: 'PA = 0x7A24; paging automatically compacts physical RAM in the background on every malloc()',
                    detail: 'Paging eliminates external fragmentation without ever needing contiguous physical compaction',
                  },
                  {
                    id: 'd',
                    label: 'PA = 0x37A4; paging hashes the virtual address into a physical frame bucket',
                    detail: 'Offset bits inside a page are never hashed or altered during translation',
                  },
                ]}
                correctId="b"
                explanation="With 4 KiB (2¹²) pages, the low 12 bits (3 hex digits: 0xA24) are the byte offset inside the page and pass straight through unchanged, while the upper bits (VPN = 0x3) look up PFN = 0x7 → PA = (0x7 << 12) | 0xA24 = 0x7A24. Because every 4 KiB frame is fungible, a 16 MiB heap can use any 4,096 scattered free frames with zero external fragmentation and zero RAM compaction."
              />
            </div>
          ),
          terms: ['virtual address', 'physical frame', 'PFN', 'shared memory', 'isolation', 'ASLR', 'Copy-on-Write'],
          notes: (
            <>
              <p>
                With per-process page tables in place, a single layer of hardware indirection simultaneously
                solves four hard systems problems across all running processes:
              </p>
              <ol>
                <li>
                  <strong>Strict memory isolation:</strong> Process A cannot even <em>name</em> Process B’s
                  physical heap frame (<code>PFN 0x1043</code>) because no entry in A’s page tables points to it.
                </li>
                <li>
                  <strong>Transparent relocation &amp; ASLR:</strong> Both Process A and Process B can place
                  their stacks at <code>0x7fffffffe000</code> and link code at identical virtual offsets without
                  colliding in RAM. Conversely, the OS can randomize virtual layout (ASLR) without moving
                  physical data.
                </li>
                <li>
                  <strong>Sparse address spaces:</strong> A 64-bit process places its code/heap low and its
                  stack/shared libraries near the top of the 128 TiB user space with terabytes of unmapped gap
                  between them — consuming zero physical RAM for the unmapped gap.
                </li>
                <li>
                  <strong>Zero-copy sharing &amp; Copy-on-Write:</strong> Read-only code pages (such as{' '}
                  <code>libc.so</code> mapped into 500 containers) point to a <em>single</em> physical frame{' '}
                  (<code>PFN 0x2088</code>), saving gigabytes of DRAM.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'radix-tables-and-tlb',
      number: '4.1.2',
      title: 'Multi-Level Radix Page Tables, TLB & Huge Pages',
      depth: 'mechanism',
      summary:
        'Why flat page tables fail catastrophically on 64-bit CPUs, how multi-level trees compress sparse spaces, what a TLB is and how hits/misses work, and why TLB reach drives huge-page adoption.',
      prerequisites: ['Section 4.1.1 (Address Spaces & Paging Basics)'],
      terms: ['radix tree', 'multi-level page table', 'page directory', 'TLB', 'STLB', 'TLB hit', 'TLB miss', 'TLB reach', 'huge pages', 'page-walk cache'],
      slides: [
        {
          id: 'two-level-page-table-intuition',
          title: 'How a Multi-Level Page Table Works (2-Level Visual Intuition)',
          subtitle: 'Instead of allocating one giant flat array, put a Page Directory on top — unmapped subtrees set Valid=0 and consume zero bytes of RAM.',
          tag: 'Visual Intuition',
          takeaway: 'A multi-level page table turns the flat array into a sparse tree: unmapped address ranges set Valid=0 in the parent directory so child tables consume 0 bytes.',
          visual: <TwoLevelPageTableSvg />,
          terms: ['multi-level page table', 'page directory', 'sparse tree', 'Valid=0'],
          notes: (
            <>
              <p>
                Think of a multi-level page table like a <strong>book’s table of contents</strong>: if chapters
                2 through 1022 are completely blank, you don’t print 1,021 blank chapters — you simply mark them
                empty (<code>Valid = 0</code>) in the directory and print only the chapters that actually contain
                content!
              </p>
              <ol>
                <li>
                  <strong>Split the VPN into level indices:</strong> In a 2-level table (like classic 32-bit
                  x86), the upper bits of the VPN index the <strong>Page Directory (Level 1)</strong>, and the
                  next bits index the target <strong>Page Table (Level 2)</strong>.
                </li>
                <li>
                  <strong>Follow only valid pointers:</strong> The hardware reads <code>PD[1]</code>, sees{' '}
                  <code>V=1</code>, follows its physical pointer to <code>Page Table #1</code>, reads{' '}
                  <code>PT[2]</code>, extracts <code>PFN = 0x42</code>, and appends <code>Offset = 0x040</code>{' '}
                  → <code>PA = 0x42040</code>.
                </li>
                <li>
                  <strong>Zero RAM for empty gaps:</strong> Because <code>PD[2..1022]</code> all have{' '}
                  <code>V=0</code>, the OS never allocates those 1,021 leaf page tables at all — shrinking a
                  sparse process’s page tables by 99.9%+.
                </li>
              </ol>
              <p>
                On 64-bit x86-64, this exact same mechanism simply extends from 2 levels to <strong>4 levels</strong>{' '}
                (derived next, and explored interactively in Section 4.1.3). The trade-off is time: every extra
                level adds another dependent memory read unless cached in hardware.
              </p>
            </>
          ),
        },
        {
          id: 'flat-vs-radix-derivation',
          title: 'Worked Derivation: Radix Trees vs. Inverted Tables & Software TLBs',
          subtitle: 'Why 64-bit CPUs use 4-level radix trees instead of 512 GiB flat arrays — and the two classical alternatives (Inverted/Hashed tables & Software TLBs).',
          tag: 'Worked Derivation',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Derivation
                title="Flat Linear Page Table vs. 4-Level x86-64 Radix Page Table"
                steps={[
                  {
                    label: 'Count total 4 KiB virtual pages in a 48-bit address space',
                    tex: 'N_{\\text{pages}} = \\frac{2^{48}\\text{ B}}{2^{12}\\text{ B/page}} = 2^{36} \\approx 6.87 \\times 10^{10}\\text{ pages}',
                    note: 'Standard 4-level x86-64 paging uses the low 48 address bits (256 TiB total: 128 TiB user + 128 TiB kernel; bits [63:48] sign-extend bit 47 — called canonical addresses, detailed in §4.1.3).',
                  },
                  {
                    label: 'Compute memory required by a flat linear page table (8 bytes per PTE)',
                    tex: '\\text{Size}_{\\text{flat}} = 2^{36} \\times 8\\text{ B} = 2^{39}\\text{ B} = 512\\text{ GiB per process!}',
                    note: 'A single "Hello World" process would need 512 GiB of contiguous physical RAM just to store its empty page-table entries.',
                  },
                  {
                    label: 'Pack exactly 512 PTEs into one 4 KiB page-table frame',
                    tex: '\\frac{4096\\text{ B/frame}}{8\\text{ B/PTE}} = 512 = 2^9\\text{ entries per table} \\implies 9\\text{ VA bits per level}',
                    note: 'Making each table node exactly one 4 KiB physical page means the OS allocates page tables with its ordinary page allocator — zero variable-size allocations.',
                  },
                  {
                    label: 'Divide 36 VPN bits into 4 radix levels of 9 bits each',
                    tex: '36\\text{ VPN bits} = 9\\text{ (PML4)} + 9\\text{ (PDPT)} + 9\\text{ (PD)} + 9\\text{ (PT)}, \\quad +\\, 12\\text{ (offset)} = 48\\text{ bits}',
                    note: 'Any unallocated subtree has a single Present=0 entry in its parent — the entire subtree consumes 0 bytes! A tiny process mapping 1 MiB needs just 4 tables = 16 KiB instead of 512 GiB.',
                  },
                ]}
              />
              <div className="panel-box" style={{ padding: '0.5rem 0.75rem', background: 'var(--bg-subtle)', borderLeft: '3px solid var(--purple)' }}>
                <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong style={{ color: 'var(--text)' }}>Alternatives to Hardware Radix Trees:</strong>{' '}
                  <strong>Inverted / Hashed Page Tables</strong> (IBM POWER, PA-RISC) keep <em>one</em> global hash table
                  sized <span className="mono">O(Physical RAM)</span> instead of per-process trees (saving RAM, but hash
                  collisions complicate sharing). <strong>Software-Managed TLBs</strong> (MIPS, Alpha, SPARC) omit a
                  hardware walker: a TLB miss traps to an OS handler that walks any structure in software and executes{' '}
                  <code>tlbwr</code> (flexible, but slower misses &amp; recursive TLB-miss hazard).
                </div>
              </div>
            </div>
          ),
          terms: ['radix tree', '512 GiB', 'PML4', 'PDPT', 'PD', 'PT', '48-bit virtual address', 'canonical address', 'inverted page table', 'hashed page table', 'software-managed TLB'],
          notes: (
            <>
              <p>
                A 4-level page table (named <code>PML4 → PDPT → PD → PT</code> on x86-64) is simply a{' '}
                <strong>sparse radix tree</strong> with branching factor 512 (<span className="mono">2<sup>9</sup></span>).
                It trades space for time: without hardware translation caching (introduced next), every memory
                access would require <strong>4 sequential dependent pointer dereferences</strong> in physical
                memory before the CPU even knows the target physical address of the user’s load!
              </p>
              <Callout kind="invariant" title="Page Tables Are Indexed by Physical Addresses">
                The hardware page-table walker reads <code>CR3</code> (a physical address) and dereferences
                physical addresses inside <code>PML4 → PDPT → PD → PT</code>. It cannot use virtual addresses to
                walk the page table itself, or every lookup would recurse infinitely.
              </Callout>
              <p>
                When the kernel needs to inspect or mutate a process’s page tables in C, it converts each
                table’s physical address to a kernel virtual address via the kernel’s <strong>direct physical
                map</strong> (<code>physmap</code> / <code>__va(pa)</code> — a 1:1 mapping of all physical DRAM
                in the kernel’s upper half, shown in §4.1.3).
              </p>
            </>
          ),
        },
        {
          id: 'what-is-a-tlb',
          title: 'What Is a TLB (Translation Lookaside Buffer)?',
          subtitle: 'To avoid walking multi-level page tables on every load/store, the MMU caches recent VPN → PFN translations inside a tiny, ultra-fast on-chip hardware cache.',
          tag: 'Hardware Cache',
          takeaway: 'A TLB hit returns PFN + permissions in ~1 cycle with 0 extra RAM reads; a TLB miss triggers a hardware page-table walk + refill; context switches require flushing or PCID (Process-Context ID) / ASID (Address Space ID) tagging.',
          visual: <TlbHitMissSvg />,
          terms: ['TLB', 'Translation Lookaside Buffer', 'TLB hit', 'TLB miss', 'CAM', 'context switch', 'PCID', 'ASID'],
          notes: (
            <>
              <p>
                A <strong>Translation Lookaside Buffer (TLB)</strong> — despite its historic name — is simply an{' '}
                <strong>on-chip hardware cache of recent virtual-to-physical page translations</strong> living
                inside each CPU core’s MMU. It exploits <strong>spatial locality</strong> (sequential bytes live
                on the same 4 KiB page) and <strong>temporal locality</strong> (hot code, stack, and index pages
                are accessed repeatedly).
              </p>
              <ul>
                <li>
                  <strong>TLB Hit (~99%+ of accesses, ~1 cycle):</strong> The MMU checks the incoming{' '}
                  <code>VPN</code> against all TLB entries in parallel. On a match, it verifies permissions (
                  <code>R/W/U/X</code>) and immediately forms <code>PA = PFN | Offset</code> —{' '}
                  <strong>zero extra RAM reads!</strong>
                </li>
                <li>
                  <strong>TLB Miss (~10–100+ cycles):</strong> When <code>VPN</code> is absent, the hardware
                  page-table walker traverses the multi-level page table in memory (up to 4 reads on x86-64),
                  inserts the resulting <code>(VPN → PFN, Perm)</code> entry into the TLB, and restarts the
                  translation.
                </li>
              </ul>
              <Callout kind="pitfall" title="Why Context Switches Make TLB Entries Stale">
                Both Process A and Process B use the <em>same</em> virtual addresses (e.g.,{' '}
                <code>VPN 0x5555</code>), but map them to completely different physical frames (
                <code>PFN 0x1042</code> vs. <code>PFN 0x1043</code>). When the OS context-switches from A to B,
                A’s cached TLB entries become <strong>stale</strong>. Historically, reloading <code>CR3</code>{' '}
                flushed the entire TLB (causing a burst of cold misses); modern CPUs instead tag every TLB entry
                with a hardware <strong>PCID (x86-64)</strong> or <strong>ASID (ARM64)</strong> so multiple
                processes coexist safely in the TLB without flushing!
              </Callout>
            </>
          ),
        },
        {
          id: 'tlb-reach-lab',
          title: 'The TLB Hierarchy, Huge Pages, and the TLB Reach Crisis',
          subtitle: 'Explore how 4 KiB pages starve modern L2 STLBs on gigabyte/terabyte heaps — and how 2 MiB / 1 GiB huge pages recover lost cycles.',
          tag: 'Interactive Calculator',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.6rem' }}>
                <div className="panel-box" style={{ padding: '0.5rem 0.75rem', background: 'var(--bg-subtle)', borderLeft: '3px solid var(--accent)' }}>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                    <strong style={{ color: 'var(--text)' }}>Huge-Page Walk Depth &amp; PWC:</strong> Setting{' '}
                    <code>PS=1</code> stops the 4-level walk early — <strong>2 MiB</strong> at <code>PD</code> (3 levels) and{' '}
                    <strong>1 GiB</strong> at <code>PDPT</code> (2 levels, §4.1.3). On a local STLB miss, the MMU{' '}
                    <strong>Page-Walk Cache (PWC)</strong> serves cached upper <code>PML4/PDPT/PD</code> entries, cutting a 4-read walk to ~1–1.3 DRAM reads.
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.5rem 0.75rem', background: 'var(--bg-subtle)', borderLeft: '3px solid var(--purple)' }}>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                    <strong style={{ color: 'var(--text)' }}>Worked EAT (DRAM-bound, L3 miss):</strong> With{' '}
                    <span className="mono">t_TLB = 1 ns</span>, <span className="mono">t_DRAM = 80 ns</span>,{' '}
                    <span className="mono">2%</span> miss rate, and a 4-level cold walk (<span className="mono">320 ns</span>):{' '}
                    <strong className="mono" style={{ color: 'var(--accent)' }}>EAT = 1 + 80 + 0.02×320 = 87.4 ns (+9.3%)</strong>{' '}
                    (on 1 ns L1 data, 2% cold walks cost <strong>7×+</strong>!).
                  </div>
                </div>
              </div>
              <TlbReachLab />
            </div>
          ),
          terms: ['TLB', 'dTLB', 'iTLB', 'STLB', 'TLB reach', 'EAT', '2 MiB huge page', '1 GiB huge page', 'page-walk cache'],
          notes: (
            <>
              <p>
                If every memory instruction executed a 4-level page-table walk, every single load or store would
                turn into <strong>5 DRAM accesses</strong> (4× slowdown plus massive memory-bus saturation).
                CPUs avoid this using a hierarchy of hardware translation caches:
              </p>
              <ul>
                <li>
                  <strong>L1 iTLB &amp; L1 dTLB:</strong> ~64–128 entries, 0–1 cycle hit latency. They are looked
                  up in parallel with <strong>VIPT (Virtually Indexed, Physically Tagged)</strong> L1 data-cache
                  indexing: because the 12-bit page offset is unchanged by translation, the CPU indexes the L1
                  cache set from the low offset bits at the exact same moment the TLB translates the upper VPN to
                  the physical tag!
                </li>
                <li>
                  <strong>L2 Unified STLB (Shared TLB):</strong> ~1,024–2,048 entries (~7–12 cycles hit). With
                  4 KiB pages, a 1,536-entry STLB covers only <strong>6 MiB of RAM</strong>!
                </li>
                <li>
                  <strong>Page-Walk Caches (PWC / PDE caches):</strong> Dedicated tiny MMU caches holding
                  recently used PML4, PDPT, and PD entries. On an STLB miss within the same 2 MiB or 1 GiB
                  region, the PWC skips the first 2–3 levels of the walk, reducing a 4-memory-read walk to a
                  single leaf PT read.
                </li>
              </ul>
              <Callout kind="production" title="Why Databases & AI Runtimes Demand Huge Pages">
                DRAM capacity per server grew from 4 GiB to 1–4 TiB over two decades, while L2 STLB capacity
                barely doubled because <strong>associative CAM (Content-Addressable Memory)</strong> circuits —
                hardware comparators that check every cached VPN tag in parallel in 1 cycle — burn disproportionate
                silicon area and power. Workloads with random access over large heaps (PostgreSQL shared buffers,
                Redis, JVM/Go heaps, graph analytics) regularly lose <strong>10%–35% of total CPU cycles to
                page-table walks</strong> on 4 KiB pages. Switching to 2 MiB pages expands TLB reach by{' '}
                <strong>512×</strong> (6 MiB → 3 GiB) and cuts page-walk depth from 4 levels to 3!
              </Callout>
            </>
          ),
        },
        {
          id: 'tlb-and-huge-pages-check',
          title: 'Retrieval Check: TLB Hits, Misses & 512× Huge-Page Reach',
          subtitle: 'Verify your mental model of TLB translation latency and why huge pages rescue large-heap workloads.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A server CPU has a 1,024-entry L2 STLB. An in-memory analytics engine performs uniform random reads across a 1 GiB hash table. With 4 KiB pages, over 25% of CPU cycles are spent inside the MMU page-table walker; switching the heap to 2 MiB huge pages eliminates almost all page walks."
              prompt="What happens on a TLB hit vs. a TLB miss, and why does switching from 4 KiB to 2 MiB pages eliminate the page-walk storm on this 1 GiB hash table?"
              options={[
                {
                  id: 'a',
                  label: 'Hit takes ~1 cycle (0 RAM reads); miss walks tables; 2 MiB expands 1,024-entry reach 512× (4 MiB → 2 GiB)',
                  detail: '1,024 × 4 KiB = 4 MiB (0.4% of 1 GiB) vs. 1,024 × 2 MiB = 2 GiB (covers 100% of the 1 GiB heap!)',
                },
                {
                  id: 'b',
                  label: 'Hit still reads DRAM once for permissions; 2 MiB pages pack 512× more entries inside the STLB array',
                  detail: 'TLB entries cache permissions on-chip (0 DRAM reads on hit), and huge pages keep entry count fixed while enlarging bytes per entry',
                },
                {
                  id: 'c',
                  label: 'Miss triggers a kernel #PF page fault every time; 2 MiB pages bypass hardware virtual memory checks',
                  detail: 'x86-64/ARM64 handle TLB misses in hardware without trapping to the OS unless the PTE is invalid/protected',
                },
                {
                  id: 'd',
                  label: '2 MiB pages expand reach by 4× because they skip all four levels of the x86-64 radix page-table tree',
                  detail: '2 MiB / 4 KiB = 512× reach expansion, and 2 MiB pages use 3 levels (PML4 → PDPT → PD with PS=1), skipping only the leaf PT level',
                },
              ]}
              correctId="a"
              explanation="On a TLB hit, the MMU translates VPN → PFN and checks permissions directly in on-chip hardware in ~1 cycle with 0 extra memory accesses. On a TLB miss, the hardware walker traverses the multi-level page table in memory and refills the TLB. Because 2 MiB / 4 KiB = 512, each TLB entry covers 512× more memory: 1,024 entries jump from 4 MiB reach (constant misses on a 1 GiB random-access table) to 2 GiB reach (the entire 1 GiB hash table fits inside the TLB simultaneously!)."
            />
          ),
          terms: ['TLB hit', 'TLB miss', 'TLB reach', '2 MiB huge page', '512x'],
          notes: (
            <p>
              Keep the single formula <code>TLB Reach = (# TLB Entries) × (Page Size)</code> in your pocket for
              every systems performance diagnosis: whenever <code>Working Set Size &gt;&gt; TLB Reach</code>{' '}
              under random access, expect <code>dTLB-load-misses</code> and{' '}
              <code>dtlb_load_misses.walk_active</code> in <code>perf stat</code> to dominate CPU stalls.
            </p>
          ),
        },
      ],
    },
    {
      id: 'x86-64-page-walk-internals',
      number: '4.1.3',
      title: 'x86-64 4-Level Page-Table Walk, PTEs & SMP TLB Shootdowns',
      depth: 'internals',
      summary:
        'Hands-on hardware page-table walk from CR3 through PML4 → PDPT → PD → PT, exact PTE and #PF error-code bitfields, PCID/ASID tagging, and the multi-core TLB shootdown protocol.',
      prerequisites: ['Section 4.1.2 (Radix Page Tables & TLBs)', 'Chapter 2 (Processes & Execution)'],
      terms: ['CR3', 'CR2', 'PML4', 'PDPT', 'PD', 'PT', 'PTE', 'NX', 'PS', '#PF', 'PCID', 'ASID', 'TLB shootdown', 'invlpg', 'IPI'],
      slides: [
        {
          id: 'x86-64-canonical-and-huge-pages',
          title: 'x86-64 48-Bit Canonical Layout, Kernel Half & Huge-Page PS Bit',
          subtitle: 'Before stepping through individual PTE bits, see how x86-64 splits 64-bit addresses into User vs. Kernel halves and terminates huge-page walks early.',
          tag: 'Architecture Map',
          takeaway: 'Canonical 48-bit addresses sign-extend bit 47 into [63:48] (invalid holes trap #GP); setting bit 7 (PS=1) in PD or PDPT stops the walk early for 2 MiB or 1 GiB huge pages.',
          visual: <CanonicalLayoutAndPsSvg />,
          terms: ['canonical address', '#GP', 'physmap', 'PS bit', '2 MiB huge page', '1 GiB huge page', 'CR0.WP', 'EFER.NXE', 'CR2'],
          notes: (
            <>
              <p>
                Although x86-64 registers hold 64-bit pointers, standard 4-level paging translates only the low{' '}
                <strong>48 bits</strong> (256 TiB). To prevent software from stashing arbitrary tag data in unused
                upper bits that future 57-bit/64-bit CPUs will need, the hardware enforces{' '}
                <strong>canonical form</strong>: bits <code>[63:48]</code> must equal copies of bit 47 (all{' '}
                <code>0x0000</code> for User Space or all <code>0xFFFF</code> for Kernel Space). Accessing an
                address inside the middle non-canonical hole immediately raises a{' '}
                <strong>General Protection Fault (<code>#GP</code>)</strong> before the MMU even starts walking
                page tables.
              </p>
              <ul>
                <li>
                  <strong>Shared Kernel Upper Half &amp; <code>physmap</code>:</strong> Every process’s upper
                  PML4 entries (<code>PML4[256..511]</code>) point to the same kernel page tables marked{' '}
                  <code>U/S=0</code> (Supervisor-only). That means a syscall or interrupt can enter Ring 0
                  immediately without swapping <code>CR3</code> (unless KPTI is active, §4.1.4). Inside that upper
                  half sits <code>physmap</code> — a 1 GiB-huge-page 1:1 linear mapping of all physical DRAM so
                  kernel C code can read/write any physical page-table frame via <code>__va(pa)</code>.
                </li>
                <li>
                  <strong>Early Termination with <code>PS=1</code> (Page Size, bit 7):</strong> When the MMU
                  encounters <code>PS=1</code> in a <code>PD</code> entry, it stops after 3 levels and treats bits{' '}
                  <code>[20:0]</code> as a 21-bit offset into a 2 MiB huge page (skipping the leaf <code>PT</code>
                  ). Setting <code>PS=1</code> in a <code>PDPT</code> entry stops after 2 levels for a 1 GiB huge
                  page.
                </li>
                <li>
                  <strong>Control Registers You’ll See Next:</strong> <code>CR3</code> holds the physical base of
                  PML4; <code>CR2</code> latches the exact faulting VA whenever <code>#PF</code> triggers;{' '}
                  <code>CR0.WP=1</code> forces even Ring 0 kernel writes to honor read-only (<code>R/W=0</code>)
                  pages; and <code>IA32_EFER.NXE=1</code> activates the No-Execute (<code>NX</code>) bit.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'pte-and-pf-bitfields',
          title: 'x86-64 Leaf PTE & #PF Hardware Error Code Bitfields',
          subtitle: 'Click any bit range below to inspect exact hardware semantics used by the MMU and Linux fault handler.',
          tag: 'Hardware Bitfields',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <BitField
                title="x86-64 4 KiB Leaf Page-Table Entry (PTE) — Note: Bit 7 is PS in PD/PDPT!"
                wordWidthLabel="64-bit PTE"
                defaultSelectedId="pfn"
                segments={[
                  {
                    id: 'nx',
                    bits: '63',
                    name: 'NX',
                    value: '0/1',
                    widthWeight: 0.65,
                    tone: 'danger',
                    description: 'No-Execute (Execute Disable). Blocks instruction fetches from this page when IA32_EFER.NXE=1.',
                    hardwareEffect: 'Raises #PF with I/D=1 (bit 4) on instruction fetch.',
                  },
                  {
                    id: 'pk',
                    bits: '62:59',
                    name: 'PKEY',
                    value: '0..15',
                    widthWeight: 0.85,
                    tone: 'purple',
                    description: '4-bit Protection Key (Intel PKU [Protection Keys for Userspace]/MPK — user-space memory domains, §4.1.4). Selects 2 bits (Access Disable / Write Disable) in the user-writable PKRU register.',
                    hardwareEffect: 'Raises #PF with PK=1 (bit 5) if PKRU denies read or write.',
                  },
                  {
                    id: 'avl',
                    bits: '58:52',
                    name: 'OS Avail',
                    value: 'sw',
                    widthWeight: 0.85,
                    tone: 'default',
                    description: 'Ignored by hardware. Linux uses software bits (e.g., _PAGE_SPECIAL, _PAGE_SOFT_DIRTY, _PAGE_DEVMAP).',
                  },
                  {
                    id: 'pfn',
                    bits: '51:12',
                    name: 'Physical Frame Number (PFN)',
                    value: '40 bits',
                    widthWeight: 3.1,
                    tone: 'accent',
                    description: 'Upper bits of the 4 KiB-aligned physical address (shifted left by 12 to form PA[51:12]). Unused bits above MAXPHYADDR (the CPU’s physical bus width, e.g. 46–52 bits) must be 0.',
                    hardwareEffect: 'Non-zero bits above MAXPHYADDR raise #PF with RSVD=1 (bit 3).',
                  },
                  {
                    id: 'g',
                    bits: '8',
                    name: 'G',
                    value: '0/1',
                    widthWeight: 0.5,
                    tone: 'teal',
                    description: 'Global page. Prevents TLB flush when CR3 (Control Register 3, page-table root) is reloaded (used for shared kernel mappings when KPTI [Kernel Page-Table Isolation], §4.1.4, is off).',
                  },
                  {
                    id: 'ps',
                    bits: '7',
                    name: 'PS/PAT',
                    value: '0/1',
                    widthWeight: 0.65,
                    tone: 'purple',
                    description: 'In PD/PDPT entries: PS=1 (Page Size) stops the walk early for 2 MiB / 1 GiB huge pages! In 4 KiB leaf PTEs: selects Page Attribute Table (PAT) cacheability.',
                  },
                  {
                    id: 'd',
                    bits: '6',
                    name: 'D',
                    value: '0/1',
                    widthWeight: 0.5,
                    tone: 'warn',
                    description: 'Dirty bit. Atomically set by hardware (via locked RMW) on the first write through this PTE.',
                    hardwareEffect: 'Used by OS page reclaim/writeback (§4.4) to know whether a page must be flushed to disk/swap.',
                  },
                  {
                    id: 'a',
                    bits: '5',
                    name: 'A',
                    value: '0/1',
                    widthWeight: 0.5,
                    tone: 'warn',
                    description: 'Accessed bit. Atomically set by hardware on any read, write, or instruction fetch.',
                    hardwareEffect: 'Polled and cleared by kernel reclaim (MGLRU [Multi-Gen LRU] / kswapd, §4.4) to estimate working-set hotness.',
                  },
                  {
                    id: 'us',
                    bits: '2',
                    name: 'U/S',
                    value: '0/1',
                    widthWeight: 0.55,
                    tone: 'ok',
                    description: 'User/Supervisor: 1 allows Ring 3 access; 0 restricts page exclusively to Ring 0 kernel.',
                  },
                  {
                    id: 'rw',
                    bits: '1',
                    name: 'R/W',
                    value: '0/1',
                    widthWeight: 0.55,
                    tone: 'ok',
                    description: 'Read/Write: 1 allows writes; 0 makes page read-only (enforced in kernel too when CR0.WP=1).',
                  },
                  {
                    id: 'p',
                    bits: '0',
                    name: 'P',
                    value: '0/1',
                    widthWeight: 0.5,
                    tone: 'danger',
                    description: 'Present bit. When P=0, hardware ignores ALL other 63 bits — OS stores swap entry (§4.4.2) or migration metadata in bits [63:1]!',
                    hardwareEffect: 'Raises #PF with P=0 (bit 0).',
                  },
                ]}
              />

              <BitField
                title="x86-64 #PF Exception Error Code (Pushed onto Kernel Stack by CPU)"
                wordWidthLabel="Low bits [5:0]"
                defaultSelectedId="pf-p"
                segments={[
                  {
                    id: 'pf-pk',
                    bits: '5',
                    name: 'PK',
                    value: '0/1',
                    tone: 'purple',
                    description: '1 = Protection-key violation (PKRU Access/Write Disable denied access to a present user page, §4.1.4).',
                  },
                  {
                    id: 'pf-id',
                    bits: '4',
                    name: 'I/D',
                    value: '0/1',
                    tone: 'danger',
                    description: '1 = Caused by an instruction fetch (typically NX=1 or SMEP — Supervisor Mode Execution Prevention blocking kernel from executing user pages).',
                  },
                  {
                    id: 'pf-rsvd',
                    bits: '3',
                    name: 'RSVD',
                    value: '0/1',
                    tone: 'warn',
                    description: '1 = Reserved bit set to 1 in a paging-structure entry (e.g., bit set above MAXPHYADDR).',
                  },
                  {
                    id: 'pf-us',
                    bits: '2',
                    name: 'U/S',
                    value: '0/1',
                    tone: 'accent',
                    description: '1 = Fault occurred in User mode (CPL=3); 0 = Fault occurred in Kernel mode (CPL=0).',
                  },
                  {
                    id: 'pf-wr',
                    bits: '1',
                    name: 'W/R',
                    value: '0/1',
                    tone: 'ok',
                    description: '1 = Caused by a write access; 0 = Caused by a read access.',
                  },
                  {
                    id: 'pf-p',
                    bits: '0',
                    name: 'P',
                    value: '0/1',
                    tone: 'danger',
                    description: '0 = Non-present page (demand paging / swap-in / unmapped); 1 = Page-level protection violation (e.g. write to RO page / SIGSEGV).',
                  },
                ]}
              />
            </div>
          ),
          terms: ['PTE', 'PS bit', 'Dirty bit', 'Accessed bit', 'NX bit', 'PKEY', 'swap PTE', 'CR0.WP', 'SMEP', 'MAXPHYADDR'],
          notes: (
            <>
              <p>
                Notice a subtle, critical trick in bit 0 (<code>P</code>): when <code>P=0</code>, the CPU
                hardware ignores bits <code>[63:1]</code> completely. Operating systems exploit all 63 remaining
                bits to pack <strong>non-present swap entries</strong> (swap device type + offset on disk, §4.4.2)
                or <strong>migration entries</strong> (while NUMA balancing or memory compaction moves a physical
                frame, §4.3), requiring zero extra RAM to remember where an evicted or moving page lives.
              </p>
              <p>
                Also note how the <strong>Accessed (<code>A</code>) and Dirty (<code>D</code>) bits</strong> are
                maintained: on x86-64, the MMU sets <code>A</code> and <code>D</code> directly in DRAM via
                atomic read-modify-write cycles — meaning hardware writes to your page tables even while your
                code is only reading user memory! (Some RISC architectures historically trapped to software to
                emulate A/D bits; ARMv8.1 added optional hardware A/D management.)
              </p>
            </>
          ),
        },
        {
          id: 'interactive-page-table-walker',
          title: 'Interactive 4-Level x86-64 Page-Table Walker & Fault Injector',
          subtitle: 'Now put the canonical layout and PTE bitfields to work: run Auto Walk, inject #PF faults, or toggle PD PS=1 for 2 MiB huge pages.',
          tag: 'Flagship Interactive Lab',
          takeaway: 'Effective x86-64 permissions combine every level: U/S = AND(all), R/W = AND(all), NX = OR(all).',
          visual: <PageTableWalkerLab />,
          terms: ['CR3', 'CR2', 'PML4', 'PDPT', 'PD', 'PT', 'PS=1', 'NX=1', '#PF error code', 'EPT'],
          notes: (
            <>
              <p>
                Try the following concrete experiments in the live hardware walker above:
              </p>
              <ol>
                <li>
                  <strong>Step through a valid 4 KiB walk:</strong> Click <em>Back</em> to Stage 0 and step
                  forward through L1 (<code>PML4</code>) → L2 (<code>PDPT</code>) → L3 (<code>PD</code>) → L4
                  (<code>PT</code>). Notice how each 9-bit slice multiplies by 8 bytes (PTE size) and adds to
                  the physical base address of that table.
                </li>
                <li>
                  <strong>Trigger a Copy-on-Write protection fault (previewing §4.2):</strong> Select{' '}
                  <em>User Write</em> and toggle <code>Leaf R/W = 0</code>. Watch the walk complete all 4 levels
                  and abort at <code>PT</code> with <code>#PF Error Code = 0x07 (0b00111)</code> — meaning{' '}
                  <code>P=1</code> (present), <code>W/R=1</code> (write), <code>U/S=1</code> (user). In §4.2,
                  we’ll see how Linux’s fault handler (<code>handle_mm_fault()</code> → <code>do_wp_page()</code>)
                  uses that exact bitmask to lazily copy a shared read-only page on first write!
                </li>
                <li>
                  <strong>Trigger a demand-paging fault:</strong> Reset, toggle <code>Leaf P = 0</code>. Notice{' '}
                  <code>P=0</code> in the error code (<code>0x06</code> for user write) and <code>CR2</code>{' '}
                  latched to the faulting virtual address.
                </li>
                <li>
                  <strong>Observe 2 MiB Huge Pages:</strong> Reset, toggle <code>PD PS = 1</code>. Watch the PT
                  level disappear completely — bits <code>[20:0]</code> become a 21-bit offset directly into a
                  2 MiB-aligned physical frame, saving 1 full level of memory reads and 512 leaf PTEs!
                </li>
                <li>
                  <strong>Test W^X / NX enforcement:</strong> Select <em>User Exec (IF)</em> and toggle{' '}
                  <code>Leaf NX = 1</code>. Notice bit 4 (<code>I/D=1</code>) sets in the <code>#PF</code> error
                  code (<code>0x15</code>).
                </li>
              </ol>
              <Callout kind="invariant" title="Hierarchical Permission Composition on x86-64">
                Hardware checks permissions at <strong>every level</strong> of the walk, not just the leaf PTE.
                Effective access requires: <code>U/S = AND(all levels)</code>, <code>R/W = AND(all levels)</code>,
                and <code>NX = OR(all levels)</code>. Clearing <code>U/S=0</code> or setting <code>NX=1</code> on
                a single PML4 entry locks out 512 GiB of address space in one write.
              </Callout>
              <Callout kind="production" title="Cloud VMs & Extended Page Tables (EPT): The 24-Read 2D Walk (Preview of Ch 10)">
                Inside a cloud VM (AWS EC2, GCP, KVM), the guest OS translates Guest Virtual Addresses → Guest
                Physical Addresses via a 4-level guest walk, while the host hypervisor translates every Guest
                Physical Address → Host Physical Address via a second 4-level <strong>Extended Page Table (EPT /
                NPT)</strong> walk! On a cold nested TLB miss, every one of the 4 guest table levels requires a
                4-level host EPT walk, plus 4 reads to translate the final guest data frame: up to{' '}
                <strong>4 × 4 + 4 + 4 = 24 sequential memory reads</strong> per miss! That 2D multiplication is
                why huge pages (2 MiB / 1 GiB) yield even larger latency wins inside virtualized cloud instances
                than on bare metal (explored fully in Chapter 10, Hardware Virtualization).
              </Callout>
            </>
          ),
        },
        {
          id: 'pcid-and-tlb-shootdowns',
          title: 'PCID / ASID Tagging and the SMP TLB Shootdown Protocol',
          subtitle: 'TLBs are NOT hardware-coherent across CPU cores — changing or unmapping a PTE requires an explicit cross-core invalidation dance.',
          tag: 'SMP Internals',
          visual: (
            <SequenceDiagram
              title="SMP TLB Shootdown During munmap() / mprotect() on Multi-Core x86-64"
              actors={[
                { id: 'c0', label: 'Core 0 (Mutator)', sublabel: 'Running munmap(VA)' },
                { id: 'ram', label: 'Shared Page Table', sublabel: 'In Coherent DRAM' },
                { id: 'c1', label: 'Core 1 (Sibling)', sublabel: 'Same Process · Stale TLB' },
              ]}
              steps={[
                {
                  from: 'c0',
                  to: 'ram',
                  label: 'Clear PTE (P=0) + local invlpg(VA)',
                  detail:
                    'Core 0 clears the PTE in RAM and flushes its own local TLB. Crucial hazard: Core 1’s private TLB is NOT snooped by MESI (Modified-Exclusive-Shared-Invalid) cache coherence and still caches the old VA → PFN mapping!',
                  cost: '~50–150 ns',
                },
                {
                  from: 'c0',
                  to: 'c1',
                  label: 'Send synchronous TLB Flush IPI (Inter-Processor Interrupt)',
                  detail:
                    'Core 0 checks mm_cpumask(mm) (bitmask of cores running this process’s mm_struct address space), writes the flush range into a per-CPU CSD (Call Single Data) payload, and fires an Inter-Processor Interrupt via the Local APIC (per-core interrupt controller, Ch 7).',
                  cost: '~1–3 µs IPI delivery',
                },
                {
                  from: 'c1',
                  to: 'c1',
                  label: 'Interrupt user thread → execute invlpg(VA)',
                  detail:
                    'Core 1 traps out of whatever code it was executing into the kernel IPI handler and invalidates the stale TLB entry for VA (or entire PCID if range exceeds threshold).',
                  cost: '~0.5–2 µs',
                },
                {
                  from: 'c1',
                  to: 'c0',
                  label: 'Write completion ACK (release)',
                  detail:
                    'Core 1 signals completion back to Core 0 so Core 0 knows no core in the system can translate VA to the old frame anymore.',
                  kind: 'return',
                  cost: 'Sync barrier',
                },
                {
                  from: 'c0',
                  to: 'ram',
                  label: 'NOW safe to free / reuse physical PFN',
                  detail:
                    'Only AFTER receiving ACKs from every core in mm_cpumask may Core 0 return the physical frame to the buddy allocator (§4.3). Freeing earlier would let Core 1 write into another process’s newly allocated page!',
                  cost: 'Total shootdown ~2–10 µs',
                },
              ]}
            />
          ),
          terms: ['TLB shootdown', 'PCID', 'ASID', 'IPI', 'invlpg', 'mm_struct', 'mm_cpumask', 'use-after-free'],
          notes: (
            <>
              <p>
                CPU data caches (L1/L2/L3) are kept automatically coherent across cores by hardware MESI/MOESI
                snooping protocols. <strong>TLBs are NOT hardware-coherent</strong> on x86-64 (though ARM64
                provides broadcast <code>TLBI IS</code> instructions in hardware, and AMD added <code>INVLPGB</code>{' '}
                broadcast invalidation on Zen 3+). On standard x86-64 Linux, software must explicitly coordinate
                multi-core TLB invalidation via <strong>TLB shootdowns</strong> across every core listed in the
                process’s <code>mm_struct</code> (Linux’s per-process address-space descriptor) active-CPU mask (
                <code>mm_cpumask</code>).
              </p>
              <Callout kind="pitfall" title="Why TLB Shootdowns Destroy Multi-Threaded Allocator Scaling">
                If a 64-core server runs a multi-threaded service whose memory allocator calls{' '}
                <code>munmap()</code> or <code>madvise(MADV_DONTNEED)</code> (telling the kernel to discard
                freed pages, §4.5) frequently, every call interrupts all 63 sibling cores with an IPI, stalls
                Core 0 waiting for the slowest sibling (even one inside an IRQ-disabled critical section!), and
                drops throughput off a cliff. Modern allocators (jemalloc, tcmalloc) batch <code>madvise</code>{' '}
                calls aggressively specifically to amortize TLB shootdowns.
              </Callout>
              <h4>How PCID (x86-64) and ASID (ARM64/RISC-V) Avoid Context-Switch Flushes</h4>
              <p>
                Historically, reloading <code>CR3</code> on a context switch flushed every non-global TLB entry
                so Process B could never hit Process A’s cached translations. Modern CPUs tag each TLB entry
                with a 12-bit <strong>PCID</strong> (Process Context Identifier, x86-64) or 8/16-bit{' '}
                <strong>ASID</strong> (ARM64/RISC-V). When switching <code>CR3</code> with bit 63
                (<code>NOFLUSH</code>) set, Process A’s TLB entries stay warm across short context switches —
                and crucially, PCID is what makes <strong>KPTI</strong> (switching page tables on every syscall,
                §4.1.4) affordable instead of catastrophic.
              </p>
            </>
          ),
          references: [
            {
              label: 'Intel 64 and IA-32 Architectures Software Developer’s Manual, Vol. 3A (Ch. 4: Paging)',
              authors: 'Intel Corporation',
              note: 'Authoritative specification of 4-level/5-level paging, PTE bits, #PF error codes, and PCID.',
            },
            {
              label: 'Latr: Lazy Translation Coherence',
              authors: 'Mohan Kumar Kumar, Steffen Maass, Sanidhya Kashyap, Jan Veselý, Zi Yan, Taesoo Kim, Abhishek Bhattacharjee, Tushar Krishna',
              venue: 'ASPLOS',
              year: 2018,
            },
          ],
        },
        {
          id: 'vm-internals-check',
          title: 'Retrieval Check: Decoding a Copy-on-Write #PF Error Code',
          subtitle: 'Test your hardware page-walk intuition without peeking back at the walker.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="After fork(), a User Mode (Ring 3) thread executes a store instruction to a Copy-on-Write heap page whose leaf PTE has P=1, R/W=0, U/S=1, NX=0."
              prompt="Which exact x86-64 #PF hardware error code does the CPU push onto the kernel stack?"
              options={[
                {
                  id: 'a',
                  label: '0x06 (0b00110) — P=0, W/R=1, U/S=1',
                  detail: 'Non-present user write fault',
                },
                {
                  id: 'b',
                  label: '0x07 (0b00111) — P=1, W/R=1, U/S=1',
                  detail: 'Present protection violation on a user write',
                },
                {
                  id: 'c',
                  label: '0x03 (0b00011) — P=1, W/R=1, U/S=0',
                  detail: 'Present protection violation on a kernel write',
                },
                {
                  id: 'd',
                  label: '0x15 (0b10101) — I/D=1, U/S=1, P=1',
                  detail: 'NX instruction-fetch violation',
                },
              ]}
              correctId="b"
              explanation="Because the COW page IS present in RAM (bit 0: P=1), the faulting access is a write (bit 1: W/R=1), and it originated in User Mode (bit 2: U/S=1), the CPU pushes 0b00111 = 0x07. Linux sees VM_WRITE in the VMA alongside a write protection fault on a present read-only PTE and invokes do_wp_page() to allocate a private copy."
            />
          ),
          terms: ['#PF error code', '0x07', 'Copy-on-Write', 'do_wp_page'],
          notes: (
            <p>
              Distinguishing <code>0x06</code> (demand paging, <code>P=0</code>) from <code>0x07</code> (protection
              fault on present page, <code>P=1</code>) is the very first branch inside the x86-64 page-fault
              handler. You can verify this live by toggling <code>Leaf R/W = 0</code> with <em>User Write</em>{' '}
              in the interactive Page-Table Walker lab above!
            </p>
          ),
        },
      ],
    },
    {
      id: 'vm-state-of-the-art',
      number: '4.1.4',
      title: 'Maple Tree, Per-VMA Locking, KPTI, PKU/MTE & Direct Segments',
      depth: 'sota',
      summary:
        'How modern Linux 6.x removes the global mmap_lock bottleneck, how hardware isolates memory inside a single process (PKU/MTE/CHERI), and research eliminating radix page walks.',
      prerequisites: ['Section 4.1.3 (x86-64 Page-Table Walk & TLB Shootdowns)'],
      terms: ['Maple Tree', 'per-VMA locking', 'mmap_lock', 'KPTI', 'Meltdown', 'Intel PKU', 'MPK', 'ARM MTE', 'CHERI', 'Direct Segments', 'LA57'],
      slides: [
        {
          id: 'vmas-vs-page-tables',
          title: 'VMAs vs. Page Tables: Two Maps of One Address Space',
          subtitle: 'Before diving into Linux 6.x Maple Trees and demand paging, separate the kernel’s coarse logical map (VMAs) from the hardware’s fine 4 KiB physical map (Page Tables).',
          tag: 'Foundational Bridge',
          takeaway: 'VMAs record which virtual ranges and permissions are legal (software truth); Page Tables map individual 4 KiB pages to physical frames lazily on demand (hardware cache).',
          visual: <VmaVsPageTablesSvg />,
          terms: ['VMA', 'vm_area_struct', 'page table', '/proc/pid/maps', 'lazy allocation'],
          notes: (
            <>
              <p>
                A classic point of confusion when reading OS kernels is: <em>“If every process already has a Page
                Table, why does Linux also maintain VMAs?”</em> Because the two structures answer completely
                different questions:
              </p>
              <ul>
                <li>
                  <strong>VMAs (<code>struct vm_area_struct</code>) = Legal Contract:</strong> When a process calls{' '}
                  <code>mmap()</code> for a 1 GiB heap, Linux creates <strong>one ~200-byte VMA</strong> recording{' '}
                  <code>[start, end)</code>, permissions (<code>VM_READ | VM_WRITE</code>), and backing store
                  (anonymous RAM or a file + offset). You can inspect every VMA of any running process via{' '}
                  <code>cat /proc/&lt;pid&gt;/maps</code>.
                </li>
                <li>
                  <strong>Page Tables (<code>PML4 → PT</code>) = Resident Hardware Cache:</strong> The CPU’s MMU
                  cannot read kernel C structs — it only walks 4 KiB PTEs. Yet creating 262,144 PTEs up front for
                  an untouched 1 GiB <code>mmap()</code> would waste megabytes and milliseconds. So PTEs start
                  empty (<code>P=0</code>) and are filled lazily when instructions fault!
                </li>
                <li>
                  <strong>How they cooperate on <code>#PF</code>:</strong> When the MMU traps <code>#PF</code>,
                  Linux searches the process’s VMA tree for <code>CR2</code>. If no VMA covers it (or permissions
                  forbid the access), Linux delivers <code>SIGSEGV</code>. If a legal VMA exists, Linux allocates
                  the backing frame and installs the leaf PTE (detailed in §4.2).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'maple-tree-and-per-vma-locks',
          title: 'Linux 6.x Scaling: Maple Tree & Per-VMA Locking',
          subtitle: 'Eliminating the decades-old single-writer mmap_lock bottleneck that serialized page faults against mmap()/munmap().',
          tag: 'Linux 6.x Production',
          fragments: 1,
          takeaway: 'Maple Tree (6.1) + Per-VMA Locking (6.4+) move parallel page faults onto lockless RCU VMA lookups.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title">Legacy Linux (&lt; 6.1): Red-Black Tree + Global mmap_lock</div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li>VMAs (<code>struct vm_area_struct</code>) lived in a Red-Black tree guarded by one per-process <code>rwsem</code> (reader-writer semaphore, Ch 5) called <code>mmap_lock</code>.</li>
                    <li>Every page fault took <code>mmap_read_lock()</code>, bouncing a shared atomic counter cache line across cores.</li>
                    <li>A single thread calling <code>mmap()</code>/<code>munmap()</code> took <code>mmap_write_lock()</code>, stalling <strong>every concurrent page fault across all 100+ threads</strong>!</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title">Modern Linux (6.1–6.4+): Maple Tree + Per-VMA Locks</div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Maple Tree (6.1):</strong> Cache-friendly B-tree safe for <strong>RCU</strong> (Read-Copy-Update — lock-free reader synchronization, Ch 5), storing non-overlapping VA ranges with high fan-out.</li>
                    <li><strong>Per-VMA Locking (6.4+):</strong> Page faults walk the Maple Tree under <code>rcu_read_lock()</code> (zero shared atomic writes!), acquire only the target VMA’s fine-grained lock, and resolve the fault without touching <code>mmap_lock</code>!</li>
                    <li>Falls back to <code>mmap_lock</code> only on rare structural conflicts (e.g., concurrent VMA split/merge).</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Maple Tree', 'per-VMA locking', 'mmap_lock', 'RCU', 'rwsem', 'vm_area_struct'],
          notes: (
            <>
              <p>
                Because every page fault must first look up the faulting address in the process’s VMA tree, for
                over 20 years Linux’s per-process <code>mmap_lock</code> (a reader-writer semaphore, or{' '}
                <code>rwsem</code>, Ch 5) was one of the worst scalability bottlenecks on high-core-count
                servers: even taking a read lock atomically increments a shared counter, causing severe cache-line
                ping-pong across sockets, while a single <code>munmap()</code> blocked all faulting threads.
              </p>
              <p>
                <strong>Plain-English RCU intuition (explored deeply in Ch 5):</strong> Read-Copy-Update lets
                readers traverse a tree with <em>zero locks and zero atomic writes</em>, while writers build
                updated nodes out-of-band, publish them with a single pointer swap, and defer freeing old nodes
                until every active reader finishes. Replacing the RB-tree with the RCU-safe{' '}
                <strong>Maple Tree</strong> (Liam Howlett, Matthew Wilcox — Linux 6.1) unlocked{' '}
                <strong>per-VMA locking</strong> (Suren Baghdasaryan — Linux 6.4+). On parallel page-fault
                workloads (databases, JVM/Go allocations, large builds), fault throughput scales nearly linearly
                with core count because concurrent faults on disjoint VMAs share zero lock cache lines.
              </p>
            </>
          ),
        },
        {
          id: 'kpti-pku-mte-direct-segments',
          title: 'Hardware Isolation & Memory Safety: KPTI, Intel PKU/MPK, ARM MTE & CHERI',
          subtitle: 'Modern CPUs reinforce page tables against speculative leaks (Meltdown), enable 6 ns intra-process sandboxes, and catch heap corruption in silicon.',
          tag: 'Hardware Security SOTA',
          fragments: 1,
          takeaway: 'KPTI (Kernel Page-Table Isolation) isolates kernel page tables via dual PML4s + PCID; PKU (Protection Keys for Userspace) switches intra-process permissions in ~6 ns without syscalls; ARM MTE (Memory Tagging Extension) and CHERI catch memory-safety bugs in hardware.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0} focusMode="highlight">
                <KptiDualPml4Svg />
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.6rem 0.7rem', height: '100%' }}>
                    <div className="panel-box-title">Intel PKU / MPK (~6 ns)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Tags PTEs with a 4-bit key (0..15). User code flips read/write permissions per key via{' '}
                      <code>WRPKRU</code> in <strong>~20 cycles</strong> — zero syscall, zero TLB shootdown!
                      Isolates TLS (Thread-Local Storage) keys &amp; V8/Wasm sandboxes.
                    </p>
                  </div>

                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.6rem 0.7rem', height: '100%' }}>
                    <div className="panel-box-title">ARM MTE (v8.5+ Tagging)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Assigns a 4-bit color tag to every <strong>16-byte memory granule</strong> (aligned 16 B
                      block) and top pointer bits; tag mismatch catches use-after-free &amp; overflows in silicon
                      (deployed on Android).
                    </p>
                  </div>

                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.6rem 0.7rem', height: '100%' }}>
                    <div className="panel-box-title">CHERI Capabilities</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Replaces raw 64-bit integer pointers with <strong>128-bit hardware-enforced fat
                      capabilities</strong> carrying unforgeable base, bounds, and permissions — blocking spatial
                      memory corruption architecturally.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['KPTI', 'KAISER', 'Meltdown', 'PKU', 'MPK', 'WRPKRU', 'ARM MTE', '16-byte granule', 'CHERI'],
          notes: (
            <>
              <p>
                Page tables alone operate at coarse 4 KiB granularity and historically mapped the kernel inside
                every process’s upper PML4. Modern hardware extensions close both the speculative and sub-page
                security gaps:
              </p>
              <ul>
                <li>
                  <strong>Why KPTI matters operationally:</strong> Meltdown (CVE-2017-5754) let user code
                  speculatively read mapped <code>U/S=0</code> kernel memory before the permission check retired.
                  KPTI (based on KAISER) splits each process into two PML4 roots — removing kernel mappings while
                  in Ring 3 and relying on <strong>PCID</strong> so CR3 switches don’t flush user TLBs. Newer
                  Intel/AMD CPUs set the <code>RDCL_NO</code> CPUID feature flag (meaning Meltdown is fixed in
                  silicon), letting Linux disable KPTI automatically and reclaim 5–15% syscall-heavy throughput.
                </li>
                <li>
                  <strong>Limitations of Intel PKU/MPK:</strong> Only 16 keys exist per process, and because{' '}
                  <code>WRPKRU</code> is an unprivileged user instruction, isolating untrusted native code
                  requires binary inspection or <strong>CFI (Control-Flow Integrity — restricting indirect jumps
                  so untrusted code cannot jump to a stray <code>WRPKRU</code> gadget)</strong> (ERIM, USENIX
                  Security 2019).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'KAISER: Hiding Kernel Addresses from Userspace',
              authors: 'Daniel Gruss, Moritz Lipp, Michael Schwarz, Richard Fellner, Clémentine Maurice, Stefan Mangard',
              venue: 'ESSOS',
              year: 2017,
              note: 'Basis of Linux Kernel Page-Table Isolation (KPTI).',
            },
            {
              label: 'ERIM: Secure, Efficient In-process Isolation with Protection Keys (MPK)',
              authors: 'Anjo Vahldiek-Oberwagner, Eslam Elnikety, Nuno O. Duarte, Michael Sammler, Peter Druschel, Deepak Garg',
              venue: 'USENIX Security',
              year: 2019,
            },
            {
              label: 'CHERI: A Hybrid Capability-System Architecture for Scalable Software Compartmentalization',
              authors: 'Jonathan Woodruff, Robert N. M. Watson, David Chisnall, Simon W. Moore, et al.',
              venue: 'ISCA',
              year: 2014,
            },
          ],
        },
        {
          id: 'la57-direct-segments-ranges',
          title: 'Beating the 4-Level Walk: LA57, Direct Segments, Ranges & Mitosis',
          subtitle: 'As servers scale past 4 TiB of DRAM and multi-socket NUMA, 5-level paging worsens TLB miss latency — driving range hardware and NUMA page-table replication.',
          tag: 'Translation Research SOTA',
          takeaway: 'LA57 adds a 5th radix level (P4D / PML5) for 128 PiB VAs; Direct Segments/Range TLBs bypass walks for contiguous heaps; Mitosis replicates page tables per NUMA socket.',
          visual: <DirectSegmentsSvg />,
          terms: ['LA57', '5-level paging', 'P4D', 'PML5', 'Direct Segments', 'RMM', 'Range TLB', 'Mitosis'],
          notes: (
            <>
              <p>
                Why did Intel and AMD introduce <strong>LA57 (5-Level Paging)</strong>? With 48-bit virtual
                addresses, Linux’s kernel upper half (128 TiB) can only map ~64 TiB of physical DRAM in{' '}
                <code>physmap</code>. Adding a 5th 9-bit radix level — called <strong>PML5</strong> in Intel
                hardware (and <code>P4D</code>, Page 4th Directory, in Linux’s portable page-table macros) —
                expands virtual addresses to <strong>57 bits (128 PiB)</strong> and physical RAM support to 4 PiB.
                The catch: every cold TLB miss now chains <strong>5 dependent memory reads</strong> (and up to
                35 reads under nested VM EPT!).
              </p>
              <p>
                <strong>Beyond deep radix trees &amp; remote NUMA walks:</strong> Research systems like{' '}
                <strong>Direct Segments</strong> (Basu et al., ISCA 2013) and{' '}
                <strong>Redundant Memory Mappings (RMM)</strong> (Karakostas et al., ISCA 2015) pair paging with a
                hardware Base+Limit+Offset range translator to collapse translation overhead to ~0% on big-memory
                heaps. On multi-socket NUMA servers, <strong>Mitosis</strong> (Achard et al., ASPLOS 2020) shows
                that even local DRAM accesses suffer 2×+ slowdowns if the 4-level page tables live on a remote
                socket — solving it by <strong>replicating page tables per NUMA node</strong> (updating CR3 per
                socket lazily/eagerly).
              </p>
            </>
          ),
          references: [
            {
              label: 'Efficient Virtual Memory for Big Memory Servers (Direct Segments)',
              authors: 'Arkaprava Basu, Jayneel Gandhi, Jichuan Chang, Mark D. Hill, Michael M. Swift',
              venue: 'ISCA',
              year: 2013,
            },
            {
              label: 'Redundant Memory Mappings for Fast Access to Large Memories (RMM)',
              authors: 'Vasileios Karakostas, Jayneel Gandhi, Furkan Ayar, Adrián Cristal, Mark D. Hill, Kathryn S. McKinley, Mario Nemirovsky, Michael M. Swift, Osman Ünsal',
              venue: 'ISCA',
              year: 2015,
            },
            {
              label: 'Mitosis: Transparently Self-Replicating Page-Tables for Large-Memory Machines',
              authors: 'Reto Achermann, Ashish Panwar, Abhishek Bhattacharjee, Timothy Roscoe, Jayneel Gandhi',
              venue: 'ASPLOS',
              year: 2020,
            },
          ],
        },
        {
          id: 'vm-sota-check',
          title: 'Retrieval Check: Maple Tree Locking, KPTI & Intel PKU',
          subtitle: 'Synthesize modern Linux VMA scaling and hardware isolation mechanisms.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 96-core Linux 6.6 server runs a high-throughput multi-threaded WebAssembly host that (a) experiences frequent concurrent page faults across disjoint worker heaps while another thread occasionally calls munmap(), and (b) needs to switch read/write access to an in-process 4 MiB cryptographic key vault millions of times per second."
              prompt="Which pair of modern VM mechanisms solves (a) VMA fault scalability and (b) nanosecond intra-process permission toggling without TLB shootdowns?"
              options={[
                {
                  id: 'a',
                  label: 'Legacy Red-Black tree + mmap_lock for (a), and mprotect() syscalls for (b)',
                  detail: 'mmap_lock serializes all faulting threads during munmap(), and mprotect() triggers µs syscalls + 96-core TLB shootdowns',
                },
                {
                  id: 'b',
                  label: 'Maple Tree RCU lookup + per-VMA locks for (a), and Intel PKU/MPK (WRPKRU) for (b)',
                  detail: 'Disjoint VMA faults proceed without contending on mmap_lock; WRPKRU flips per-thread key permissions in ~6 ns with 0 shootdowns',
                },
                {
                  id: 'c',
                  label: 'KPTI dual PML4 roots for (a), and LA57 5-level paging for (b)',
                  detail: 'KPTI isolates kernel from user (mitigating Meltdown) and LA57 enlarges VA width; neither removes mmap_lock or toggles intra-process perms in 6 ns',
                },
                {
                  id: 'd',
                  label: 'Direct Segments for (a), and turning off PCID for (b)',
                  detail: 'Disabling PCID worsens TLB flush cost and does not provide intra-process permission domains',
                },
              ]}
              correctId="b"
              explanation="Linux 6.4+ walks the RCU-safe Maple Tree locklessly and locks only the specific target VMA, letting concurrent faults on disjoint heaps scale across 96 cores without hitting global mmap_lock. For nanosecond intra-process permission toggling, Intel PKU/MPK updates the thread-local PKRU register via unprivileged WRPKRU (~20 cycles / ~6 ns) with zero kernel trap and zero cross-core TLB shootdowns — whereas mprotect() would broadcast IPIs to all 96 cores on every toggle!"
            />
          ),
          terms: ['Maple Tree', 'per-VMA locking', 'RCU', 'PKU', 'WRPKRU', 'TLB shootdown'],
          notes: (
            <p>
              Notice how this question ties together all of Section 4.1: VMAs (software ranges), Page Tables
              (hardware mappings), TLB Shootdowns (why <code>mprotect()</code> cannot scale at millions of
              toggles/sec on 96 cores), and modern Linux 6.x + CPU silicon extensions.
            </p>
          ),
        },
      ],
    },
  ],
};
