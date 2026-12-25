import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';

function MshrArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 840 275"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Non-blocking L1d cache using Miss Status Holding Registers (MSHRs) to overlap multiple in-flight misses"
    >
      <defs>
        <marker
          id="mshrArrowBlue"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="mshrArrowWarn"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker
          id="mshrArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* OoO Core / Load-Store Queue */}
      <text x="105" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        OoO Load/Store Queue (LSQ)
      </text>
      <rect
        x="16"
        y="30"
        width="178"
        height="226"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
      />
      <rect x="28" y="44" width="154" height="32" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="105" y="64" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        LD R1, [0x4000] → MISS
      </text>
      <rect x="28" y="84" width="154" height="32" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="105" y="104" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        LD R2, [0x4018] → MERGE
      </text>
      <rect x="28" y="124" width="154" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="105" y="144" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        LD R3, [0x1080] → L1 HIT!
      </text>
      <rect x="28" y="164" width="154" height="32" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="105" y="184" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        LD R4, [0x9200] → MISS
      </text>
      <text x="105" y="220" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Hit-under-miss &amp;
      </text>
      <text x="105" y="234" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        miss-under-miss active!
      </text>

      {/* L1d Cache Tag/Data */}
      <text x="305" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        L1d SRAM Array
      </text>
      <rect
        x="236"
        y="30"
        width="138"
        height="102"
        rx="8"
        fill="var(--bg-elevated)"
        stroke="var(--ok)"
        strokeWidth="1.5"
      />
      <text x="305" y="54" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--ok)">
        Tag + Data Lookup
      </text>
      <text x="305" y="75" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        4–5 cyc hit path
      </text>
      <text x="305" y="96" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Never stalls on misses
      </text>
      <text x="305" y="114" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        (serves R3 immediately!)
      </text>

      {/* MSHR Table */}
      <text x="530" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        MSHR / Line Fill Buffer (12–24 Entries)
      </text>
      <rect
        x="412"
        y="30"
        width="236"
        height="226"
        rx="8"
        fill="var(--bg-elevated)"
        stroke="var(--accent)"
        strokeWidth="1.6"
      />
      {/* Table Header */}
      <rect x="422" y="40" width="216" height="22" rx="4" fill="var(--bg-subtle)" />
      <text x="454" y="55" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">
        Entry
      </text>
      <text x="512" y="55" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">
        64 B Line Addr
      </text>
      <text x="594" y="55" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">
        Waiters (Sub-entries)
      </text>

      {/* MSHR 0 - Coalesced secondary miss! */}
      <rect x="422" y="68" width="216" height="44" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="454" y="87" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        #0
      </text>
      <text x="512" y="87" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        0x4000
      </text>
      <text x="594" y="84" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        R1 (+0x00)
      </text>
      <text x="594" y="100" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        R2 (+0x18) coalesced!
      </text>

      {/* MSHR 1 */}
      <rect x="422" y="118" width="216" height="32" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="454" y="138" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        #1
      </text>
      <text x="512" y="138" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        0x9200
      </text>
      <text x="594" y="138" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        R4 (+0x00)
      </text>

      {/* MSHR 2 */}
      <rect x="422" y="156" width="216" height="32" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="454" y="176" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        #2
      </text>
      <text x="512" y="176" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        0xC840
      </text>
      <text x="594" y="176" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        HW Prefetch
      </text>

      {/* Ellipsis */}
      <text x="530" y="207" textAnchor="middle" fontSize="10" fill="var(--text-faint)">
        ⋮ up to 16–24 concurrent misses ⋮
      </text>
      <rect x="422" y="218" width="216" height="28" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="3 3" />
      <text x="530" y="236" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        #15 [FREE — ready for next miss]
      </text>

      {/* Lower Memory Hierarchy */}
      <text x="758" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        L2 / L3 / DRAM
      </text>
      <rect
        x="690"
        y="30"
        width="136"
        height="226"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
      />
      <rect x="702" y="54" width="112" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="758" y="73" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        L2 / L3 Fabric
      </text>
      <text x="758" y="89" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Pipelined bursts
      </text>
      <rect x="702" y="122" width="112" height="54" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="758" y="144" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        DRAM Banks
      </text>
      <text x="758" y="160" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        10+ requests in flight
      </text>
      <text x="758" y="206" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--ok)">
        MLP = 10–16×
      </text>
      <text x="758" y="222" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Overlaps 75 ns waits
      </text>
      <text x="758" y="236" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        into 1 latency window
      </text>

      {/* Arrows */}
      <path d="M 194 78 L 234 78" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#mshrArrowBlue)" />
      <path d="M 234 114 C 214 114, 214 140, 184 140" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#mshrArrowOk)" />
      <path d="M 374 88 L 410 88" fill="none" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#mshrArrowWarn)" />
      <path d="M 648 92 L 688 92" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#mshrArrowBlue)" />
      <path d="M 648 134 L 688 134" fill="none" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#mshrArrowWarn)" />
      <path d="M 648 172 L 688 172" fill="none" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#mshrArrowWarn)" />
      {/* Fill return path */}
      <path
        d="M 688 232 C 668 232, 668 258, 530 264 C 360 268, 305 230, 305 135"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="1.8"
        strokeDasharray="5 3"
        markerEnd="url(#mshrArrowOk)"
      />
      <text x="315" y="254" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        64 B fill wakes R1 + R2 &amp; installs into L1d
      </text>
    </svg>
  );
}

function ViptLookupSvg() {
  return (
    <svg
      viewBox="0 0 840 270"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="VIPT L1 data cache indexing in parallel with L1 dTLB translation using page-offset bits 11 to 6"
    >
      <defs>
        <marker
          id="viptArrowBlue"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="viptArrowWarn"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker
          id="viptArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Virtual Address Bar */}
      <text x="420" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        48-Bit Virtual Address (VA) from Load Address Generation Unit (AGU)
      </text>
      <rect x="60" y="28" width="400" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="260" y="44" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        VPN [47:12] — 36 bits (Translated by dTLB)
      </text>
      <text x="260" y="57" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Changes during VA → PA translation
      </text>

      {/* Page Offset Bracket [11:0] */}
      <rect x="464" y="28" width="160" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="544" y="44" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        Set Index [11:6]
      </text>
      <text x="544" y="57" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        6 bits (64 sets)
      </text>

      <rect x="628" y="28" width="152" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="704" y="44" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Line Offset [5:0]
      </text>
      <text x="704" y="57" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        6 bits (64 B)
      </text>

      {/* 4 KiB Page Offset invariant highlight */}
      <path d="M 466 68 L 466 76 L 778 76 L 778 68" fill="none" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="622" y="90" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        4 KiB Page Offset [11:0] — INVARIANT across VA → PA! (Zero virtual aliasing)
      </text>

      {/* Left Path: L1 dTLB */}
      <rect x="92" y="106" width="220" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="202" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        L1 dTLB (64–128 entries)
      </text>
      <text x="202" y="146" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        VPN[47:12] → PFN[51:12]
      </text>
      <text x="202" y="162" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Completes in Cycle 1 (parallel!)
      </text>

      {/* Right Path: L1d Set Decoder */}
      <rect x="430" y="106" width="250" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="555" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        L1d Tag + Data SRAM (64 Sets × 8 Ways)
      </text>
      <text x="555" y="146" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Decode Set[11:6] → read 8 tags + 8 lines
      </text>
      <text x="555" y="162" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Starts IMMEDIATELY in Cycle 1!
      </text>

      {/* Bottom: Parallel 8-Way Physical Tag Comparators */}
      <rect x="210" y="202" width="380" height="54" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="400" y="224" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        8× Parallel Physical Tag Comparators (PFN == Way[0..7].Tag?)
      </text>
      <text x="400" y="242" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Hit way selects 64 B line → Offset[5:0] muxes register value (~4 cyc total!)
      </text>

      {/* Arrows */}
      <path d="M 202 64 L 202 104" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#viptArrowBlue)" />
      <path d="M 544 94 L 544 104" fill="none" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#viptArrowWarn)" />
      <path d="M 202 174 C 202 225, 202 229, 208 229" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#viptArrowBlue)" />
      <path d="M 555 174 L 555 200" fill="none" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#viptArrowWarn)" />
      <path d="M 704 94 C 756 94, 756 229, 594 229" fill="none" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#viptArrowOk)" />

      {/* Parallel badge */}
      <rect x="330" y="128" width="82" height="24" rx="12" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="371" y="144" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        IN PARALLEL
      </text>
    </svg>
  );
}

function VmTlbAliasingSvg() {
  return (
    <svg
      viewBox="0 0 840 348"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Virtual to physical address translation through the dTLB keeping 12-bit 4 KiB page offset invariant, plus concrete two-virtual-address diagrams of homonym and synonym cache aliasing bugs"
    >
      <defs>
        <marker
          id="vmArrowAccent"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="vmArrowDanger"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker
          id="vmArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Section: VA -> PA Translation via dTLB */}
      <text x="16" y="18" fontSize="11.4" fontWeight="700" fill="var(--text)">
        1. Virtual-to-Physical Translation (4 KiB Pages): dTLB Translates Upper Bits Only
      </text>
      <rect x="16" y="28" width="808" height="104" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />

      {/* Virtual Address */}
      <text x="30" y="47" fontSize="9.2" fontWeight="700" fill="var(--text-secondary)">
        Virtual Address (VA):
      </text>
      <rect x="30" y="54" width="164" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="112" y="74" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        VPN [47:12] (36b)
      </text>
      <rect x="198" y="54" width="118" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="257" y="74" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Offset [11:0]
      </text>

      {/* dTLB Box */}
      <line x1="194" y1="68" x2="348" y2="68" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#vmArrowAccent)" />
      <rect x="352" y="42" width="144" height="52" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="424" y="62" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        dTLB Cache
      </text>
      <text x="424" y="78" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        VPN → PFN (+ASID)
      </text>
      <line x1="496" y1="68" x2="528" y2="68" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#vmArrowAccent)" />

      {/* Physical Address */}
      <text x="532" y="47" fontSize="9.2" fontWeight="700" fill="var(--text-secondary)">
        Physical Address (PA):
      </text>
      <rect x="532" y="54" width="160" height="32" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="612" y="74" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        PFN [51:12] (40b)
      </text>
      <rect x="696" y="54" width="114" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="753" y="74" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Offset [11:0]
      </text>

      {/* Bypass invariant line for Offset [11:0] */}
      <path d="M 257 86 L 257 112 L 753 112 L 753 88" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#vmArrowOk)" />
      <text x="505" y="125" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Bits [11:0] (4 KiB Page Offset) pass straight through UNCHANGED!
      </text>

      {/* Bottom Left: Homonym Bug */}
      <text x="16" y="156" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        2. Homonym Bug (Same VA → Different PAs)
      </text>
      <rect x="16" y="166" width="396" height="170" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="28" y="186" fontSize="9.2" fill="var(--text)">
        Occurs in <tspan fontWeight="700">VIVT</tspan> caches (Virtually Indexed, Virtually Tagged):
      </text>

      <rect x="28" y="198" width="174" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="115" y="214" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Proc A: VA 0x4000
      </text>
      <text x="115" y="229" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        → Physical PA 0x1000
      </text>

      <rect x="28" y="246" width="174" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="115" y="262" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Proc B: VA 0x4000
      </text>
      <text x="115" y="277" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        → Physical PA 0x9000
      </text>

      <line x1="202" y1="217" x2="236" y2="236" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#vmArrowDanger)" />
      <line x1="202" y1="265" x2="236" y2="246" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#vmArrowDanger)" />

      <rect x="240" y="208" width="160" height="66" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="320" y="228" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        VIVT Tag Collision!
      </text>
      <text x="320" y="245" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Proc B reads Proc A’s
      </text>
      <text x="320" y="260" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        cached secret line!
      </text>

      <text x="28" y="305" fontSize="8.8" fill="var(--text-secondary)">
        <tspan fontWeight="700">Fix:</tspan> Flush L1 on every context switch (slow!), tag lines with
      </text>
      <text x="28" y="321" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        ASID/PCID, OR use Physical Tags (VIPT / PIPT)!
      </text>

      {/* Bottom Right: Synonym / Aliasing Bug */}
      <text x="428" y="156" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        3. Synonym Bug (2 VAs → Same PA, Capacity/Ways &gt; 4 KiB)
      </text>
      <rect x="428" y="166" width="396" height="170" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="440" y="186" fontSize="9.2" fill="var(--text)">
        Suppose 64 KiB, 8-way L1d needs <tspan fontFamily="var(--font-mono)" fontWeight="700">VA[12:6]</tspan> (bit 12 is in VPN!):
      </text>

      <rect x="440" y="198" width="168" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="524" y="214" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        VA₁ = 0x0000 (bit12=0)
      </text>
      <text x="524" y="229" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        mmap → PA 0x5000
      </text>

      <rect x="440" y="246" width="168" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="524" y="262" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        VA₂ = 0x1000 (bit12=1)
      </text>
      <text x="524" y="277" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        mmap → SAME PA 0x5000
      </text>

      <line x1="608" y1="217" x2="640" y2="217" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#vmArrowAccent)" />
      <line x1="608" y1="265" x2="640" y2="265" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#vmArrowDanger)" />

      <rect x="644" y="198" width="168" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="728" y="214" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Set 0: PA 0x5000 = 42
      </text>
      <text x="728" y="229" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        (updated via VA₁!)
      </text>

      <rect x="644" y="246" width="168" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="728" y="262" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Set 64: PA 0x5000 = 0
      </text>
      <text x="728" y="277" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        (STALE duplicate via VA₂!)
      </text>

      <text x="440" y="305" fontSize="8.8" fill="var(--text-secondary)">
        <tspan fontWeight="700">Root cause:</tspan> Set Index used VA bit 12 (which differs across aliases).
      </text>
      <text x="440" y="321" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Fix (Next Slide): Keep Set Index strictly inside bits [11:0]!
      </text>
    </svg>
  );
}

function HardwarePrefetcherSvg() {
  return (
    <svg
      viewBox="0 0 840 338"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Hardware prefetcher hierarchy showing L1 IP-Stride table, L2 Stream prefetcher halting at 4 KiB page boundary, and Best-Offset plus Apple DMP pointer-chasing prefetchers alongside software prefetch hints"
    >
      <defs>
        <marker
          id="pfArrowAccent"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="pfArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="pfArrowPurple"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Panel 1: L1 IP-Stride */}
      <rect x="16" y="10" width="260" height="236" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="30" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        1. L1 IP-Stride Prefetcher
      </text>
      <text x="28" y="45" fontSize="8.8" fill="var(--text-muted)">
        Tracks per-PC (RIP) load delta Δ
      </text>

      <rect x="28" y="56" width="236" height="68" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="38" y="72" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        PC (RIP)     Last Addr   Stride Δ
      </text>
      <text x="38" y="90" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        0x4012A0     0x8000      +128 B
      </text>
      <text x="38" y="106" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        0x4012A0     0x8080      +128 B ✓
      </text>

      {/* Stride trace */}
      <text x="28" y="144" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Demand: 0x8000 → 0x8080 → 0x8100
      </text>
      <line x1="146" y1="154" x2="146" y2="176" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#pfArrowAccent)" />
      <rect x="28" y="180" width="236" height="52" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="146" y="199" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Prefetch 0x8180, 0x8200!
      </text>
      <text x="146" y="218" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Great for fixed-stride struct loops
      </text>

      {/* Panel 2: L2 Streamer + 4 KiB Page Wall */}
      <rect x="290" y="10" width="260" height="236" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="302" y="30" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        2. L2 Streamer &amp; 4 KiB Page Wall
      </text>
      <text x="302" y="45" fontSize="8.8" fill="var(--text-muted)">
        Deep fills up to 20+ lines ahead
      </text>

      {/* Cache line blocks in Page N */}
      <text x="302" y="66" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Physical Page N (4 KiB = 64 lines):
      </text>
      {[
        { lbl: 'L60', kind: 'demand' },
        { lbl: 'L61', kind: 'pf' },
        { lbl: 'L62', kind: 'pf' },
        { lbl: 'L63', kind: 'pf' },
      ].map((b, i) => (
        <g key={b.lbl}>
          <rect
            x={302 + i * 48}
            y="74"
            width="43"
            height="34"
            rx="4"
            fill={b.kind === 'demand' ? 'var(--accent-soft)' : 'var(--ok-soft)'}
            stroke={b.kind === 'demand' ? 'var(--accent)' : 'var(--ok)'}
          />
          <text
            x={323.5 + i * 48}
            y="95"
            textAnchor="middle"
            fontSize="8.8"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={b.kind === 'demand' ? 'var(--accent)' : 'var(--ok)'}
          >
            {b.lbl}
          </text>
        </g>
      ))}

      {/* 4 KiB Page Wall */}
      <line x1="498" y1="68" x2="498" y2="146" stroke="var(--danger)" strokeWidth="2.5" strokeDasharray="4 2" />
      <rect x="504" y="74" width="36" height="34" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="522" y="90" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        STOP
      </text>
      <text x="522" y="102" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        4KiB
      </text>

      <line x1="324" y1="118" x2="486" y2="118" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#pfArrowOk)" />
      <text x="404" y="134" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Speculative stream halts at page edge!
      </text>

      <rect x="302" y="152" width="236" height="80" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="312" y="170" fontSize="9.1" fontWeight="700" fill="var(--warn)">
        Why halt at 4 KiB?
      </text>
      <text x="312" y="186" fontSize="8.4" fill="var(--text-secondary)">
        L2 sees Physical Addresses — next virtual
      </text>
      <text x="312" y="200" fontSize="8.4" fill="var(--text-secondary)">
        page may map to an unrelated frame!
      </text>
      <text x="312" y="218" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        2 MiB Huge Pages remove 511/512 walls!
      </text>

      {/* Panel 3: BOP + Apple DMP */}
      <rect x="564" y="10" width="260" height="236" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="576" y="30" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        3. Best-Offset (BOP) &amp; Apple DMP
      </text>
      <text x="576" y="45" fontSize="8.8" fill="var(--text-muted)">
        Scoring offsets &amp; chasing pointers
      </text>

      <rect x="576" y="56" width="236" height="52" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="586" y="74" fontSize="9" fontWeight="700" fill="var(--text)">
        BOP (Michaud, HPCA 2016):
      </text>
      <text x="586" y="90" fontSize="8.4" fill="var(--text-secondary)">
        Scores candidate offsets (+1..+256 lines)
      </text>
      <text x="586" y="102" fontSize="8.4" fill="var(--text-secondary)">
        for timeliness against recent misses.
      </text>

      <rect x="576" y="118" width="236" height="114" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="586" y="136" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        DMP (Data-Memory-Dependent):
      </text>
      <rect x="586" y="144" width="102" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="637" y="161" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Line: [0x7F10..]
      </text>
      <line x1="688" y1="157" x2="714" y2="157" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#pfArrowPurple)" />
      <rect x="718" y="144" width="84" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="760" y="161" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        Prefetch *ptr
      </text>
      <text x="586" y="188" fontSize="8.4" fill="var(--text-secondary)">
        Inspects loaded data for pointer addresses
      </text>
      <text x="586" y="202" fontSize="8.4" fill="var(--text-secondary)">
        to chase <tspan fontFamily="var(--font-mono)">a[b[i]]</tspan> — but creates
      </text>
      <text x="586" y="218" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        GoFetch crypto side channel (2024)!
      </text>

      {/* Bottom Bar: Software Prefetching */}
      <rect x="16" y="258" width="808" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="30" y="278" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Software Prefetching: <tspan fontFamily="var(--font-mono)" fill="var(--accent)">__builtin_prefetch(addr, rw, locality)</tspan> → x86 <tspan fontFamily="var(--font-mono)">PREFETCHT0</tspan> (all levels) / <tspan fontFamily="var(--font-mono)">PREFETCHNTA</tspan> (non-temporal)
      </text>
      <text x="30" y="297" fontSize="9.1" fill="var(--ok)">
        ✓ Wins: Batched hash-table / B-tree / graph lookups where software knows key[i+8] before pointer chase begins.
      </text>
      <text x="30" y="314" fontSize="9.1" fill="var(--danger)">
        ✕ Hurts: Sequential loops (HW streamer already wins), adding extra µops, untimely cache pollution, or saturating MSHRs.
      </text>
    </svg>
  );
}

function LlcInclusionSvg() {
  return (
    <svg
      viewBox="0 0 840 326"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of multi-core Last-Level Cache inclusion policies: Inclusive with back-invalidation, Non-Inclusive Non-Exclusive (NINE) with Snoop Filter directory, and Exclusive victim L3 cache"
    >
      <defs>
        <marker
          id="llcArrowWarn"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker
          id="llcArrowAccent"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="llcArrowOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Column 1: Inclusive */}
      <rect x="16" y="10" width="260" height="304" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="146" y="31" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        1. Inclusive (L3 ⊇ L1 ∪ L2)
      </text>
      <text x="146" y="46" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Classic Intel Core / Xeon (up to Broadwell)
      </text>

      {/* Private L1/L2 */}
      <rect x="36" y="60" width="220" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="146" y="79" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Core Private L1 + L2
      </text>
      <text x="146" y="96" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Line X (HOT!) ← KILLED!
      </text>

      {/* Back-invalidation arrow */}
      <line x1="146" y1="148" x2="146" y2="112" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#llcArrowWarn)" />
      <rect x="64" y="118" width="164" height="20" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="146" y="131" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Back-Invalidation!
      </text>

      {/* Shared L3 */}
      <rect x="36" y="150" width="220" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="146" y="170" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        Shared L3 LLC (Holds Duplicate X)
      </text>
      <text x="146" y="187" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Line X evicted from L3 set →
      </text>
      <text x="146" y="201" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        must evict X from L1/L2 too!
      </text>

      <text x="28" y="234" fontSize="8.8" fill="var(--ok)">
        + L3 tags act as built-in snoop filter
      </text>
      <text x="28" y="250" fontSize="8.6" fill="var(--text-secondary)">
        {'  '}(L3 miss proves NO core holds line)
      </text>
      <text x="28" y="270" fontSize="8.8" fill="var(--danger)">
        − Wastes L3 space duplicating huge L2s
      </text>
      <text x="28" y="286" fontSize="8.8" fill="var(--danger)">
        − Back-invalidation kills hot L1 lines
      </text>
      <text x="28" y="303" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Effective cap = L3 only
      </text>

      {/* Column 2: Non-Inclusive / NINE */}
      <rect x="290" y="10" width="260" height="304" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="420" y="31" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        2. Non-Inclusive (NINE)
      </text>
      <text x="420" y="46" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Intel Skylake-SP, Ice Lake, Sapphire Rapids
      </text>

      {/* Private L1/L2 */}
      <rect x="310" y="60" width="220" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="420" y="79" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Core Private L1 + Large L2 (1–2 MiB)
      </text>
      <text x="420" y="96" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Line X (private, NOT copied in L3)
      </text>

      {/* Snoop Filter Directory */}
      <line x1="420" y1="108" x2="420" y2="146" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#llcArrowAccent)" />
      <rect x="310" y="150" width="118" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="369" y="170" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--accent)">
        Shared L3 Data
      </text>
      <text x="369" y="186" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Line Y, Z...
      </text>
      <text x="369" y="201" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        (May or may not hold X)
      </text>

      <rect x="434" y="150" width="96" height="62" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="482" y="169" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--purple)">
        Snoop Filter
      </text>
      <text x="482" y="184" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        X → Core 0
      </text>
      <text x="482" y="199" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        (Tag directory)
      </text>

      <text x="302" y="234" fontSize="8.8" fill="var(--ok)">
        + Scales to 1–2 MiB private L2/core
      </text>
      <text x="302" y="250" fontSize="8.6" fill="var(--text-secondary)">
        {'  '}without blowing up L3 capacity
      </text>
      <text x="302" y="270" fontSize="8.8" fill="var(--warn)">
        − Needs dedicated Snoop Filter SRAM
      </text>
      <text x="302" y="286" fontSize="8.8" fill="var(--warn)">
        − SF conflict evictions still snoop L2
      </text>
      <text x="302" y="303" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Effective cap ≈ L3 + most of Σ(L2)
      </text>

      {/* Column 3: Exclusive / Victim */}
      <rect x="564" y="10" width="260" height="304" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="694" y="31" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. Exclusive / Victim (L3 ∩ L2 = ∅)
      </text>
      <text x="694" y="46" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        AMD Zen 1–5 (L3 is an L2 Victim Cache)
      </text>

      {/* Private L1/L2 */}
      <rect x="584" y="60" width="220" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="694" y="79" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Core Private L1 + L2
      </text>
      <text x="694" y="96" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        New fills load here (skip L3!)
      </text>

      {/* Eviction spill arrow */}
      <line x1="650" y1="108" x2="650" y2="146" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#llcArrowOk)" />
      <line x1="738" y1="148" x2="738" y2="112" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="3 2" markerEnd="url(#llcArrowAccent)" />
      <text x="615" y="131" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        L2 evict
      </text>
      <text x="774" y="131" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--accent)">
        L3 hit
      </text>

      {/* Shared L3 */}
      <rect x="584" y="150" width="220" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="694" y="170" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Shared L3 Victim Cache
      </text>
      <text x="694" y="186" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Catches clean + dirty L2 victims!
      </text>
      <text x="694" y="201" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Shadow tags track cross-core sharing
      </text>

      <text x="576" y="234" fontSize="8.8" fill="var(--ok)">
        + Zero wasted duplicate bytes!
      </text>
      <text x="576" y="250" fontSize="8.6" fill="var(--text-secondary)">
        {'  '}Maximum aggregate on-die SRAM
      </text>
      <text x="576" y="270" fontSize="8.8" fill="var(--warn)">
        − Clean L2 evictions must write to L3
      </text>
      <text x="576" y="286" fontSize="8.8" fill="var(--warn)">
        − Sharing needs probe/shadow tags
      </text>
      <text x="576" y="303" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Effective cap = Σ(L2) + L3 (100%)
      </text>
    </svg>
  );
}

export const advancedCacheMicroarchTopic: Topic = {
  id: 'advanced-cache-microarch',
  number: '5.2',
  title: 'Non-Blocking Caches, VIPT & Prefetchers',
  summary:
    'Microarchitectural machinery behind real CPU caches: MSHRs (Kroft 1981) unlocking Memory-Level Parallelism, the VIPT L1 indexing trick that dictates 32/48/128 KiB L1d geometry, hardware prefetchers, and LLC inclusion policies.',
  status: 'ready',
  sections: [
    {
      id: 'mshr-vipt-prefetchers-llc',
      number: '5.2.1',
      title: 'MSHRs, VIPT L1 Indexing, Hardware Prefetchers & LLC Inclusion',
      depth: 'internals',
      summary:
        'How lockup-free caches sustain 16+ simultaneous misses, why L1d capacity equals Ways × Page Size, how stride/stream prefetchers mask cold misses, and why server CPUs shifted from Inclusive to Non-Inclusive/Exclusive L3.',
      prerequisites: [
        'Section 5.1 (Cache Geometry & 3Cs)',
        'Chapter 4 (Out-of-Order ROB, LSQ & MLP)',
      ],
      terms: [
        'MSHR',
        'non-blocking cache',
        'lockup-free cache',
        'hit-under-miss',
        'miss-under-miss',
        'MLP',
        'VIPT',
        'VIVT',
        'PIPT',
        'homonym',
        'synonym',
        'hardware prefetcher',
        'IP-stride prefetcher',
        'inclusive LLC',
        'non-inclusive LLC',
        'exclusive LLC',
      ],
      slides: [
        {
          id: 'mshr-non-blocking-caches',
          title: 'Non-Blocking Caches & MSHRs (Kroft, ISCA 1981)',
          subtitle:
            'Without MSHRs, an out-of-order CPU stalls on the very first cache miss. Miss Status Holding Registers overlap 10–24 misses in parallel to saturate DRAM bandwidth.',
          tag: 'Microarchitecture Internals',
          fragments: 1,
          takeaway:
            'MSHRs are the hardware engine of MLP: Little’s Law caps 1-core L1d demand bandwidth at 16×64 B / 75 ns ≈ 13.7 GB/s (vs. ~41.0 GB/s via L2’s 48-entry Superqueue).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0}>
                <MshrArchitectureSvg />
              </Fragment>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderLeft: '3px solid var(--accent)', padding: '0.5rem 0.75rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <MathFormula tex={String.raw`\text{BW}_{\text{L1d}} = \frac{16 \times 64\text{ B}}{75\text{ ns}} \approx \mathbf{13.7\text{ GB/s}} \quad\Big|\quad \text{BW}_{\text{L2}} = \frac{48 \times 64\text{ B}}{75\text{ ns}} \approx \mathbf{41.0\text{ GB/s}}`} />
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    Pointer-chasing (<MathFormula tex="\text{MLP}=1" />): <strong style={{ color: 'var(--danger)' }}>0.85 GB/s</strong>
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          terms: [
            'MSHR',
            'Line Fill Buffer',
            'MLP',
            'Kroft 1981',
            'hit-under-miss',
            'miss-under-miss',
            'secondary miss coalescing',
          ],
          notes: (
            <>
              <p>
                In Chapter 4, we saw how an out-of-order core’s Reorder Buffer (ROB, 300–600+
                entries) and Load/Store Queue discover independent memory loads ahead of a stalled
                instruction. That entire out-of-order window would be useless if the L1 data cache
                were <strong>blocking</strong> (freezing on the first miss until DRAM responded 75 ns
                later).
              </p>
              <p>
                In 1981, David Kroft introduced <strong>Lockup-Free (Non-Blocking) Caches</strong>{' '}
                built around <strong>Miss Status Holding Registers (MSHRs)</strong> (called{' '}
                <em>Line Fill Buffers / LFBs</em> on Intel cores and <em>Miss Address Buffers / MABs</em>{' '}
                on AMD Zen). On an L1d miss:
              </p>
              <ol>
                <li>
                  <strong>Primary miss allocation:</strong> Hardware allocates an MSHR entry holding
                  the missing 64 B physical line address, target cache way, and the waiting load’s
                  destination register &amp; byte offset, then issues a single read request to L2.
                  The L1d array immediately resumes serving subsequent loads (<strong>hit-under-miss</strong>{' '}
                  and <strong>miss-under-miss</strong>!).
                </li>
                <li>
                  <strong>Secondary miss coalescing:</strong> Before the 64 B line returns, a second
                  load to the <em>same</em> line (e.g., <code>0x4018</code> while <code>0x4000</code>{' '}
                  is in flight) matches the existing MSHR via associative CAM lookup and attaches as
                  a sub-entry — generating <strong>zero duplicate L2/DRAM traffic</strong>!
                </li>
                <li>
                  <strong>Wakeup &amp; critical-word-first fill:</strong> A 64 B cache line returns
                  from DRAM/L2 as multiple narrow bus beats (e.g., eight 8-byte transfers). With{' '}
                  <strong>critical-word-first</strong> delivery, memory sends the exact 8-byte word
                  the stalled load requested in the <em>very first beat</em>, waking all coalesced
                  waiters in the LSQ immediately while the remaining 56 bytes finish streaming into
                  L1d SRAM.
                </li>
                <li>
                  <strong>When MSHRs saturate (<code>FB_FULL</code> stall):</strong> If all 16 L1d
                  Line Fill Buffers are simultaneously occupied by in-flight misses, the next L1d
                  miss cannot allocate a buffer — stalling the load pipeline until a fill returns
                  (measurable directly via Intel’s <code>L1D_PEND_MISS.FB_FULL</code> counter in
                  Section 5.3.2!).
                </li>
              </ol>

              <p>
                By <strong>Little’s Law</strong>, single-core and multi-core DRAM bandwidth caps
                follow directly from the number of concurrent in-flight 64 B misses divided by round-trip
                DRAM latency (<MathFormula tex="75\text{ ns}" />):
              </p>
              <MathFormula
                display
                tex="\text{BW}_{\text{1-core, L1d}} = \frac{16 \times 64\text{ B}}{75\text{ ns}} \approx 13.7\text{ GB/s} \quad\Big|\quad \text{BW}_{\text{1-core, L2}} = \frac{48 \times 64\text{ B}}{75\text{ ns}} \approx 41.0\text{ GB/s}"
              />
              <MathFormula
                display
                tex="N_{\text{MSHR, channel}} \ge \frac{50\text{ GB/s} \times 75\text{ ns}}{64\text{ B}} \approx 59\text{ in-flight lines (across cores)}"
              />
              <Callout kind="production" title="Real Silicon MSHR Counts & Why Pointer-Chasing Is Slow">
                Intel Golden Cove / Raptor Cove provides <strong>16 L1d Line Fill Buffers</strong>{' '}
                plus a <strong>48-entry L2 Superqueue</strong> (the L2 cache’s own MSHR/request
                queue, which lets hardware L2 prefetchers overlap far more misses than L1d alone —
                pushing single-core streaming bandwidth from ~13.7 GB/s up to ~20–40 GB/s); AMD Zen 4
                provides <strong>22–24 L1d MABs</strong>. By contrast, linked-list pointer chasing (
                <code>p = p-&gt;next</code>) imposes a serial data dependency between every load,
                capping MLP at <strong>1</strong> (<MathFormula tex="64\text{ B} / 75\text{ ns} \approx 0.85\text{ GB/s}" />) —
                leaving 15 of 16 MSHRs idle and running &gt;10× slower!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Lockup-Free Instruction Fetch/Prefetch Cache Organization',
              authors: 'David Kroft',
              venue: 'ISCA',
              year: 1981,
              note: 'Original paper introducing Miss Status Holding Registers (MSHRs) and non-blocking caches.',
            },
            {
              label: 'MLP Yes! ILP No?',
              authors: 'Andrew Glew',
              venue: 'ASPLOS Wild and Crazy Idea Session',
              year: 1998,
              note: 'Classic architectural argument that overlapping cache misses (MLP) dominates single-thread memory performance.',
            },
          ],
        },
        {
          id: 'virtual-memory-tlb-refresher',
          title: 'Virtual Memory & TLB Primer: Why Caches Care About VA vs. PA',
          subtitle:
            'Every program load generates a Virtual Address (VA), but DRAM uses Physical Addresses (PA). Understanding 4 KiB pages, dTLB translation, homonyms, and synonyms unlocks modern L1 cache design.',
          tag: 'Virtual Memory Bridge',
          takeaway:
            'Translation changes only the upper Virtual Page Number (VPN → PFN) while leaving the low 12-bit 4 KiB page offset untouched — the exact invariant that prevents virtual aliasing.',
          visual: <VmTlbAliasingSvg />,
          terms: [
            'Virtual Memory',
            'VPN',
            'PFN',
            'dTLB',
            'ASID',
            'PCID',
            'mmap',
            'VIVT',
            'PIPT',
            'VIPT',
            'homonym',
            'synonym',
          ],
          notes: (
            <>
              <p>
                Before seeing how L1 caches achieve 4-cycle hits, we need a quick 60-second Virtual
                Memory refresher (covered deeply in Operating Systems): every process runs in its own
                private <strong>Virtual Address (VA)</strong> space divided into aligned{' '}
                <strong>4 KiB pages</strong> (4,096 B = <MathFormula tex="2^{12}" /> B). On every
                load, hardware translates the upper <strong>Virtual Page Number (VPN)</strong> bits{' '}
                <code>VA[47:12]</code> into a DRAM <strong>Physical Frame Number (PFN)</strong>{' '}
                <code>PA[51:12]</code> using a tiny, ultra-fast translation cache called the{' '}
                <strong>dTLB (Data Translation Lookaside Buffer)</strong>. Crucially, the low 12
                bits — the <strong>4 KiB Page Offset</strong> <code>[11:0]</code> — pass straight
                through <em>completely unchanged</em>.
              </p>
              <p>
                This forces L1 cache architects to choose whether to index and tag the cache using
                virtual or physical bits:
              </p>
              <ul>
                <li>
                  <strong>PIPT (Physically Indexed, Physically Tagged):</strong> Wait for the dTLB to
                  produce the PA, <em>then</em> look up L1d. Zero bugs, but serializing dTLB + L1d
                  adds 1–2 extra cycles to every L1 hit! (Great for L2/L3, too slow for L1.)
                </li>
                <li>
                  <strong>VIVT (Virtually Indexed, Virtually Tagged):</strong> Skip the dTLB on hits
                  by using VA bits for both index and tag — fast, but creates two notorious bugs:
                  <ul>
                    <li>
                      <strong>Homonyms:</strong> Two different processes use the <em>same VA</em>{' '}
                      (e.g., <code>0x4000</code>) pointing to <em>different PAs</em>. Without
                      flushing L1 on every context switch or tagging entries with an{' '}
                      <strong>ASID / PCID</strong> (Address Space ID on ARM / Process-Context ID on
                      x86), Process B reads Process A’s data!
                    </li>
                    <li>
                      <strong>Synonyms (Aliasing):</strong> Two different VAs map to the{' '}
                      <em>same PA</em> (e.g., shared memory or <code>mmap</code> mapping a file
                      twice). If the Set Index uses any VPN bit (like bit 12), the two VAs land in{' '}
                      <em>different sets</em> — creating two stale, inconsistent copies of the exact
                      same physical line!
                    </li>
                  </ul>
                </li>
              </ul>
              <Callout kind="invariant" title="Why the Next Slide Is One of Hardware’s Cleanest Tricks">
                <strong>VIPT (Virtually Indexed, Physically Tagged)</strong> combines the best of
                both worlds: index with the unchanged 12-bit page offset so synonyms are impossible,
                and compare physical tags once the parallel dTLB finishes so homonyms are impossible!
              </Callout>
            </>
          ),
        },
        {
          id: 'vipt-l1-cache-trick',
          title: 'The VIPT L1 Trick: Why L1d Size = Ways × Page Size',
          subtitle:
            'Indexing L1d strictly within the 12-bit 4 KiB page offset lets L1 SRAM decoding and dTLB translation run in parallel — with zero virtual aliasing!',
          tag: 'MMU × Cache Co-Design',
          fragments: 1,
          takeaway:
            'VIPT with Capacity / Ways ≤ Page Size gives PIPT correctness (zero synonyms/homonyms) at VIVT speed — dictating 32 KiB (8-way×4K), 48 KiB (12-way×4K), and 128 KiB (8-way×16K) L1d sizes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0}>
                <ViptLookupSvg />
              </Fragment>
              <Fragment index={1}>
                <div className="panel-box" style={{ borderLeft: '3px solid var(--ok)', padding: '0.5rem 0.75rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <MathFormula tex={String.raw`\frac{\text{L1d Capacity}}{\text{Ways}} \le \text{Page Size}`} />
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <strong>4 KiB pages:</strong> 8w → <strong>32 KiB</strong> · 12w → <strong>48 KiB</strong> (Zen 5/Xeon) &nbsp;|&nbsp; <strong>16 KiB pages:</strong> 8w → <strong>128 KiB</strong> (Apple M1–M4)
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['VIPT', 'VIVT', 'PIPT', 'page offset', 'synonym', 'homonym', '48 KiB 12-way'],
          notes: (
            <>
              <p>
                Every modern high-performance CPU eliminates both the serial dTLB penalty of PIPT and
                the homonym/synonym bugs of VIVT using a{' '}
                <strong>Virtually Indexed, Physically Tagged (VIPT)</strong> L1 cache constrained by
                one golden geometric invariant:
              </p>
              <MathFormula
                display
                tex="\text{Set Index Bits} + \text{Line Offset Bits} \le \log_2(\text{Page Size}) \iff \frac{\text{L1d Capacity}}{\text{Associativity (Ways)}} \le \text{Page Size}"
              />
              <p>
                Because the low 12 bits <code>[11:0]</code> of a 4 KiB page are{' '}
                <strong>identical in both VA and PA</strong>, restricting Set Index + Offset to bits{' '}
                <code>[11:0]</code> guarantees that <em>virtually indexing</em> selects the exact
                same set as <em>physically indexing</em>! In Cycle 1, L1d decodes the set and reads
                all <MathFormula tex="W" /> ways <em>at the exact same moment</em> the dTLB
                translates <code>VPN → PFN</code>. In Cycle 2, the freshly translated PFN compares
                directly against the physical tags — delivering PIPT correctness with zero extra TLB
                latency!
              </p>
              <Callout kind="production" title="Decoding Real CPU L1d Geometries Across Architectures">
                This single inequality explains the seemingly quirky L1d specs of every modern CPU:
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.1rem' }}>
                  <li>
                    <strong>Classic x86-64 (Skylake, Zen 1–4):</strong> 4 KiB pages ×{' '}
                    <strong>8 ways = 32 KiB L1d</strong> (64 sets × 64 B = 4 KiB).
                  </li>
                  <li>
                    <strong>Modern Intel (Sunny Cove, Golden Cove, Sapphire Rapids) &amp; Zen 5:</strong>{' '}
                    To expand L1d by 50% without exceeding 4 KiB per way, Intel/AMD raised
                    associativity from 8-way to <strong>12-way → 48 KiB L1d</strong> (12 × 4 KiB)!
                  </li>
                  <li>
                    <strong>Apple Silicon (M1–M4 Performance Cores):</strong> Because macOS/iOS uses{' '}
                    <strong>16 KiB base pages</strong> (14-bit page offset!), Apple effortlessly
                    ships a massive <strong>128 KiB, 8-way L1d</strong> (8 × 16 KiB = 128 KiB) with
                    zero virtual aliasing!
                  </li>
                </ul>
                Meanwhile, L2 and L3 caches are <strong>PIPT</strong> — since L1 lookup already
                translated the PA in parallel, L2/L3 receive the physical address directly with no
                size-to-associativity constraint.
              </Callout>
            </>
          ),
        },
        {
          id: 'hardware-software-prefetchers',
          title: 'Hardware & Software Prefetchers (Stride, Stream, BOP, DMP & GoFetch)',
          subtitle:
            'Hardware predicts future cache misses before the core executes the load — turning 75 ns cold DRAM reads into 1–4 ns cache hits while respecting 4 KiB page walls.',
          tag: 'Speculative Fill',
          takeaway:
            'L1 IP-Stride and L2 Stream prefetchers erase cold misses within 4 KiB page boundaries; software __builtin_prefetch wins only on irregular pointer/hash batches where hardware is blind.',
          visual: <HardwarePrefetcherSvg />,
          terms: [
            'IP-stride prefetcher',
            'L2 streamer',
            '4 KiB boundary',
            '2 MiB huge pages',
            'BOP',
            'DMP',
            'GoFetch',
            '__builtin_prefetch',
            'PREFETCHT0',
            'PREFETCHNTA',
          ],
          notes: (
            <>
              <p>
                Hardware prefetchers silently account for a massive share of real-world CPU speed —
                speculatively loading upcoming 64-byte lines ahead of demand loads:
              </p>
              <ul>
                <li>
                  <strong>L1 Next-Line &amp; IP-Stride Prefetcher:</strong> Indexes a small hardware
                  table by the load instruction’s program counter (<code>RIP</code> on x86-64). If
                  the instruction at <code>RIP</code> loads <code>A, A+Δ, A+2Δ</code>, hardware
                  speculatively fetches <code>A+3Δ</code> into L1d/L2 — ideal for strided struct
                  loops.
                </li>
                <li>
                  <strong>L2 Stream / Spatial Prefetcher (Streamer):</strong> Spots ascending or
                  descending multi-line bursts and pipelines fills 20+ lines ahead into L2.
                  Operating on physical addresses, it must <strong>halt at every 4 KiB page
                  boundary</strong> because the next virtual page may map to an unrelated physical
                  frame.
                </li>
                <li>
                  <strong>Best-Offset (BOP) &amp; Apple DMP:</strong> Modern L2/L3 prefetchers
                  score candidate offsets dynamically for timeliness (Michaud, HPCA 2016). Apple
                  M-series adds a <strong>Data-Memory-Dependent Prefetcher (DMP)</strong> that scans
                  fetched cache lines for 64-bit values resembling pointers and prefetches their
                  targets — accelerating indirect lookups like <code>a[b[i]]</code>.
                </li>
              </ul>
              <Callout kind="pitfall" title="Why 2 MiB Huge Pages Supercharge L2 Stream Prefetchers — And Linux THP Traps!">
                Standard Linux/Windows virtual memory maps RAM in 4 KiB pages, forcing physical L2
                stream prefetchers to reset every 64 cache lines. Enabling{' '}
                <strong>2 MiB huge pages</strong> removes 511 out of 512 page boundaries AND slashes
                dTLB misses — <strong>but never enable <code>THP=always</code> blindly!</strong>
                <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.1rem' }}>
                  <li>
                    <strong><code>khugepaged</code> compaction stalls (10–200 ms):</strong> Background defragmentation trying to assemble contiguous 2 MiB frames freezes latency-sensitive allocators.
                  </li>
                  <li>
                    <strong>512× <code>fork()</code> Copy-on-Write (COW) OOM explosion:</strong> In Redis <code>BGSAVE</code> or PostgreSQL, writing 1 byte to a 2 MiB THP page duplicates the entire 2 MiB frame instead of 4 KiB!
                  </li>
                  <li>
                    <strong>Decision Matrix:</strong> Use explicit <code>hugetlbfs</code> for static DB/DPDK buffers; <code>transparent_hugepage=madvise</code> for ML/JVM opt-in (<code>MADV_HUGEPAGE</code>); <code>never</code> for Redis/fork-heavy OLTP. Audit live via <code>cat /sys/kernel/mm/transparent_hugepage/enabled</code> &amp; <code>perf stat -e dTLB-load-misses,dtlb_load_misses.walk_active</code>.
                  </li>
                </ul>
              </Callout>
              <Callout kind="production" title="When Software Prefetching (__builtin_prefetch / PREFETCHT0/NTA) Wins vs. Hurts">
                C/C++/Rust expose hardware prefetch hints via{' '}
                <code>__builtin_prefetch(addr, rw, locality)</code> (compiling to x86{' '}
                <code>PREFETCHT0</code> for all cache levels or <code>PREFETCHNTA</code> for
                non-temporal single-use lines). Software prefetching genuinely beats hardware
                prefetchers in <strong>batched hash-table, B-tree, or graph lookups</strong> where
                the loop knows <code>bucket[i + 8]</code> ahead of time and overlaps 8 independent
                DRAM fetches. On sequential or strided arrays, manual prefetching usually{' '}
                <em>hurts</em>: it burns extra instruction µops, risks fetching too early/late
                (evicting useful lines), and competes with hardware MSHRs.
              </Callout>
              <Callout kind="research" title="When Prefetchers Become Side Channels (GoFetch, USENIX Sec 2024)">
                Chen et al. (<em>GoFetch</em>, USENIX Security 2024) demonstrated that because
                Apple’s DMP dereferences data-dependent values that look like pointers, an attacker
                crafting cryptographic inputs that assemble secret key bits into a chosen pointer
                value can leak constant-time cryptographic keys via cache-timing observations!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Best-Offset Hardware Prefetching',
              authors: 'Pierre Michaud',
              venue: 'HPCA',
              year: 2016,
            },
            {
              label: 'GoFetch: Breaking Constant-Time Cryptographic Implementations Using Data Memory-Dependent Prefetchers',
              authors: 'Boru Chen, Yingchen Wang, Pradyumna Shome, Christopher W. Fletcher, David Kohlbrenner, Riccardo Paccagnella, Daniel Genkin',
              venue: 'USENIX Security',
              year: 2024,
            },
          ],
        },
        {
          id: 'prefetchers-and-llc-inclusion',
          title: 'Multi-Core LLC Inclusion Policies: Inclusive vs. Non-Inclusive (NINE) vs. Exclusive',
          subtitle:
            'As private L2 caches grew from 256 KiB to 2 MiB per core, server CPUs had to rethink whether the shared L3 Last-Level Cache duplicates private lines or maximizes aggregate SRAM.',
          tag: 'Hierarchy Design',
          takeaway:
            'Inclusive L3s simplify snooping at the cost of wasted capacity and back-invalidations; modern Xeon (NINE + Snoop Filter) and AMD Zen (Exclusive victim L3) reclaim full on-die SRAM.',
          visual: <LlcInclusionSvg />,
          terms: [
            'inclusive LLC',
            'non-inclusive LLC',
            'NINE',
            'exclusive LLC',
            'victim cache',
            'snoop',
            'snoop filter',
            'back-invalidation',
          ],
          notes: (
            <>
              <p>
                Before Chapter 6 covers full multi-core cache coherence protocols (MESI/MOESI), two
                quick definitions explain why L3 inclusion matters: a <strong>coherence snoop</strong>{' '}
                is a probe message asking another core’s private L1/L2 whether it holds or modified
                a cache line, and a <strong>back-invalidation</strong> occurs when evicting a line
                from L3 forces private L1/L2 caches to immediately drop their copy too.
              </p>
              <ul>
                <li>
                  <strong>Inclusive (<MathFormula tex="\text{L3} \supseteq \text{L1} \cup \text{L2}" /> — Intel up to Broadwell):</strong>{' '}
                  Every line in any core’s L1/L2 is guaranteed to also exist in L3. An L3 tag miss
                  instantly proves <em>no core</em> holds the line (zero snoops needed!). Downside:
                  as private L2s grew to 1–2 MiB × 64 cores, duplicating L2 inside L3 wasted most of
                  L3 — and evicting a line from L3 triggered painful <strong>back-invalidations</strong>{' '}
                  of actively used L1 lines!
                </li>
                <li>
                  <strong>Non-Inclusive Non-Exclusive (NINE — Intel Skylake-SP through Sapphire Rapids):</strong>{' '}
                  A line may reside in L2 alone, L3 alone, or both. Intel avoids duplicating huge
                  1–2 MiB private L2s in L3 while tracking which cores hold private lines using a
                  dedicated <strong>Snoop Filter (SF)</strong> tag directory (only SF conflict
                  evictions trigger back-invalidations).
                </li>
                <li>
                  <strong>Exclusive / Victim (<MathFormula tex="\text{L3} \cap \text{L2} = \emptyset" /> — AMD Zen 1–5):</strong>{' '}
                  New DRAM fills bypass L3 straight into L1/L2; lines enter L3 only when evicted from
                  L2 (making L3 a giant victim cache). Effective on-die SRAM reaches the full{' '}
                  <code>Σ(L2) + L3</code> with zero duplication — trading extra clean L2→L3 write
                  traffic and shadow-tag probe directories to track lines shared across cores.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'mshr-vipt-check',
          title: 'Retrieval Check: Single-Core MSHR Bandwidth Limits & VIPT Geometry',
          subtitle:
            'Apply Little’s Law to diagnose why a single core cannot saturate a 50 GB/s DDR5 channel from L1d demand misses alone.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A single CPU core runs a random-access array workload with 64-byte cache lines and 75 ns round-trip DRAM latency. The core has 16 L1d MSHRs (Line Fill Buffers) and a 48-entry L2 Superqueue, connected to a 51.2 GB/s DDR5-6400 memory channel. The workload’s irregular access pattern defeats hardware L2 prefetchers, so only L1d demand misses are issued."
              prompt="What is the approximate single-core DRAM bandwidth ceiling imposed by the 16 L1d MSHRs — and why can sequential streaming reach ~35–41 GB/s on the same core?"
              options={[
                {
                  id: 'a',
                  label: '~0.85 GB/s — non-blocking caches still stall on the first DRAM miss until completion',
                  detail: 'Only 1 miss can be in flight per core',
                },
                {
                  id: 'b',
                  label: '51.2 GB/s — 16 L1d MSHRs already exceed the 59-line DDR5-6400 saturation point',
                  detail: '16 MSHRs fully saturate DDR5-6400',
                },
                {
                  id: 'c',
                  label: '~13.7 GB/s — and streaming stays capped at 13.7 GB/s because L2 cannot fetch alone',
                  detail: 'L2 Superqueue only holds writebacks, not prefetches',
                },
                {
                  id: 'd',
                  label: '~13.7 GB/s (16×64 B/75 ns); streaming uses L2 prefetcher + 48-entry queue (~41 GB/s)',
                  detail: 'Little’s Law caps throughput at (In-Flight Lines × 64 B) / Latency',
                },
              ]}
              correctId="d"
              explanation="By Little’s Law, 16 concurrent 64-byte L1d misses taking 75 ns each deliver at most (16 × 64 B) / 75 ns = 1,024 B / 75 ns ≈ 13.7 GB/s — well below a 51.2 GB/s DDR5 channel (which requires ~60 concurrent misses across cores). When the workload streams sequentially, the L2 hardware prefetcher injects additional misses into the 48-entry L2 Superqueue, raising single-core MLP up to (48 × 64 B) / 75 ns ≈ 41 GB/s!"
            />
          ),
          terms: ['Little’s Law', 'MSHR', 'L2 Superqueue', 'MLP', 'VIPT capacity'],
          notes: (
            <Callout kind="invariant" title="Bonus VIPT Sanity Check: 16 KiB Pages × 12 Ways">
              Test your VIPT intuition too: if a future ARM64 CPU uses <strong>16 KiB pages</strong>{' '}
              and upgrades L1d associativity to <strong>12 ways</strong>, what is the largest
              zero-aliasing VIPT L1d capacity it can build? Apply{' '}
              <MathFormula tex="C_{\max} = \text{Ways} \times \text{Page Size} = 12 \times 16\text{ KiB} = 192\text{ KiB}" />{' '}
              — keeping Set Index + Line Offset strictly inside the 14-bit page offset <code>[13:0]</code>!
            </Callout>
          ),
        },
      ],
    },
  ],
};
