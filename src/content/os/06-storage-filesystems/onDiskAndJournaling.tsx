import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart } from '@/primitives';
import { CrashConsistencyLab } from './labs/CrashConsistencyLab';

function HddVsNandFlashSvg() {
  return (
    <svg
      viewBox="0 0 840 286"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side physics comparison of Spinning Disk HDDs with mechanical seek and rotation latency versus NAND Flash SSDs with 4-16 KiB pages and 2-16 MiB erase blocks"
    >
      <defs>
        <marker id="hvnArrowWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="hvnArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* LEFT PANEL: HDD */}
      <rect x="14" y="12" width="396" height="262" rx="9" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="212" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Spinning Disk (HDD) — Mechanical Latency
      </text>

      {/* Platter visual */}
      <circle cx="114" cy="126" r="58" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.8" />
      <circle cx="114" cy="126" r="45" fill="none" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 2" />
      <circle cx="114" cy="126" r="32" fill="none" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 2" />
      <circle cx="114" cy="126" r="19" fill="none" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 2" />
      <circle cx="114" cy="126" r="8" fill="var(--border-strong)" />

      {/* Highlighted target sector arc on r=45 */}
      <path d="M 114 81 A 45 45 0 0 1 153 103" fill="none" stroke="var(--warn)" strokeWidth="6.5" strokeLinecap="round" />
      <text x="114" y="59" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        Target sector on track
      </text>

      {/* Rotation arrow */}
      <path d="M 60 152 A 60 60 0 0 1 56 106" fill="none" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#hvnArrowWarn)" />
      <text x="114" y="199" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Spins 7,200 RPM (~4.2 ms avg wait)
      </text>

      {/* Actuator arm + seek arrow */}
      <circle cx="190" cy="172" r="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="186" y1="167" x2="147" y2="112" stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="147" cy="112" r="3.5" fill="var(--accent)" />
      <path
        d="M 134 100 Q 152 94 162 110"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.4"
        markerStart="url(#hvnArrowAccent)"
        markerEnd="url(#hvnArrowAccent)"
      />
      <text x="186" y="96" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--accent)">
        Seek arm
      </text>

      {/* HDD metrics card */}
      <rect x="216" y="50" width="180" height="148" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="226" y="70" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        Seek:      ~4–8 ms
      </text>
      <text x="226" y="89" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Rotation:  ~4.2 ms
      </text>
      <text x="226" y="108" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Random 4K: ~150 IOPS
      </text>
      <text x="226" y="127" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Seq read:  ~200 MB/s
      </text>
      <line x1="226" y1="140" x2="386" y2="140" stroke="var(--border)" />
      <text x="226" y="157" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        Overwrite: IN-PLACE ✓
      </text>
      <text x="226" y="173" fontSize="8.7" fill="var(--text-muted)">
        Magnetic bits flip directly
      </text>
      <text x="226" y="189" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Unit: 512 B / 4 KiB sector
      </text>

      {/* HDD bottom banner */}
      <rect x="28" y="210" width="368" height="52" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="40" y="231" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        Sequential access is ~100× faster than random seeks!
      </text>
      <text x="40" y="249" fontSize="9.1" fill="var(--text-secondary)">
        → Motivates locality block groups, contiguous extents &amp; read-ahead.
      </text>

      {/* RIGHT PANEL: NAND FLASH SSD */}
      <rect x="430" y="12" width="396" height="262" rx="9" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="628" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        NAND Flash SSD — Asymmetric Physics
      </text>

      {/* Erase Block diagram */}
      <rect x="444" y="50" width="196" height="148" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="542" y="68" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--teal)">
        Erase Block #7 (2–16 MiB)
      </text>
      <text x="542" y="81" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        256–1024 Pages (4–16 KiB each)
      </text>

      {/* 4x3 grid of NAND pages */}
      {/* Row 1 */}
      <rect x="454" y="90" width="41" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="474.5" y="106" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">P0</text>
      <rect x="499" y="90" width="41" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="519.5" y="106" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">P1</text>
      <rect x="544" y="90" width="41" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="564.5" y="106" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">P2</text>
      <rect x="589" y="90" width="41" height="26" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="609.5" y="106" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">P3 ✗</text>

      {/* Row 2 */}
      <rect x="454" y="121" width="41" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="474.5" y="137" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">P4</text>
      <rect x="499" y="121" width="41" height="26" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="519.5" y="137" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">P5 ✗</text>
      <rect x="544" y="121" width="41" height="26" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="564.5" y="137" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">P6 ✗</text>
      <rect x="589" y="121" width="41" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="609.5" y="137" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">P7</text>

      {/* Row 3 */}
      <rect x="454" y="152" width="41" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="474.5" y="168" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">P8</text>
      <rect x="499" y="152" width="41" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="519.5" y="168" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">P9</text>
      <rect x="544" y="152" width="41" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="564.5" y="168" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">P10</text>
      <rect x="589" y="152" width="41" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="609.5" y="168" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">P11</text>

      <text x="542" y="191" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        <tspan fill="var(--ok)" fontWeight="700">■ Valid</tspan>
        {'   '}
        <tspan fill="var(--danger)" fontWeight="700">■ Stale</tspan>
        {'   '}
        <tspan fill="var(--text-muted)">□ Free (Erased)</tspan>
      </text>

      {/* NAND 3 iron rules card */}
      <rect x="650" y="50" width="164" height="148" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="660" y="69" fontSize="9.3" fontWeight="700" fill="var(--teal)">
        1. Read / Program Page
      </text>
      <text x="660" y="83" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        4–16 KiB (~25–100 µs)
      </text>

      <text x="660" y="105" fontSize="9.3" fontWeight="700" fill="var(--danger)">
        2. NO In-Place Overwrite!
      </text>
      <text x="660" y="119" fontSize="8.6" fill="var(--text-secondary)">
        Must write to fresh page
      </text>

      <text x="660" y="141" fontSize="9.3" fontWeight="700" fill="var(--warn)">
        3. Erase WHOLE Block
      </text>
      <text x="660" y="155" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2–16 MiB (~2–5 ms)
      </text>
      <text x="660" y="169" fontSize="8.2" fill="var(--text-muted)">
        Finite Program/Erase (~1K–3K)
      </text>

      <text x="660" y="189" fontSize="8.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Random: 100K–1M+ IOPS
      </text>

      {/* NAND bottom banner */}
      <rect x="444" y="210" width="368" height="52" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="456" y="231" fontSize="9.6" fontWeight="700" fill="var(--teal)">
        Zero moving parts — random reads match sequential speed!
      </text>
      <text x="456" y="249" fontSize="9.3" fill="var(--text-secondary)">
        → Erase-before-write forces out-of-place logging inside every SSD.
      </text>
    </svg>
  );
}

function SsdFtlGcSvg() {
  return (
    <svg
      viewBox="0 0 840 282"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Inside an SSD showing Host OS LBA write and TRIM commands translated by the DRAM FTL mapping table into out-of-place NAND page writes and background Garbage Collection copying live pages before erasing a block"
    >
      <defs>
        <marker id="ftlArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ftlArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="ftlArrowDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* 1. Host OS */}
      <rect x="14" y="16" width="178" height="202" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="103" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        1. Host OS (ext4/XFS)
      </text>
      <text x="103" y="50" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        Flat LBA block interface
      </text>

      <rect x="26" y="66" width="154" height="48" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="103" y="86" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        WRITE LBA 42 (&quot;v2&quot;)
      </text>
      <text x="103" y="103" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        OS thinks in-place overwrite
      </text>

      <rect x="26" y="128" width="154" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="103" y="148" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        TRIM / DISCARD
      </text>
      <text x="103" y="165" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        LBA 19 (deleted file)
      </text>

      <text x="103" y="203" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Unaware of flash erase blocks
      </text>

      {/* 2. FTL Mapping Table */}
      <rect x="224" y="16" width="232" height="202" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="340" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        2. FTL Map (SSD DRAM)
      </text>
      <text x="340" y="50" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        Logical LBA → Physical Page (PPA)
      </text>

      <rect x="236" y="64" width="208" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="245" y="79" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        LBA 19 → UNMAPPED ✓
      </text>
      <text x="245" y="93" fontSize="8.5" fill="var(--text-muted)">
        TRIM tells GC: Blk0:P3 is dead!
      </text>

      <rect x="236" y="108" width="208" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="245" y="124" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        LBA 42: Blk0:P1 ✗ → Blk1:P0
      </text>
      <text x="245" y="139" fontSize="8.5" fill="var(--text-muted)">
        Out-of-place write; Blk0:P1 stale
      </text>

      <rect x="236" y="156" width="208" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="245" y="176" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        LBA 88: Blk0:P2 → Blk1:P1 (GC)
      </text>

      <text x="340" y="206" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ~1 GiB DRAM per 1 TiB SSD (4K map)
      </text>

      {/* 3. NAND Flash & GC */}
      <rect x="488" y="16" width="338" height="202" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="657" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        3. NAND Erase Blocks &amp; Background GC
      </text>

      {/* Erase Block #0 (GC Victim) */}
      <rect x="502" y="48" width="310" height="62" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="512" y="62" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        Erase Block #0 (GC Victim → ERASE after live copy)
      </text>

      <rect x="512" y="69" width="68" height="32" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="546" y="83" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">P0: Stale</text>
      <text x="546" y="95" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">old data</text>

      <rect x="586" y="69" width="68" height="32" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="620" y="83" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">P1: Stale</text>
      <text x="620" y="95" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">old LBA 42</text>

      <rect x="660" y="69" width="68" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="694" y="83" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">P2: LIVE</text>
      <text x="694" y="95" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">LBA 88</text>

      <rect x="734" y="69" width="68" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="768" y="83" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">P3: TRIM</text>
      <text x="768" y="95" textAnchor="middle" fontSize="7.8" fill="var(--ok)">skipped ✓</text>

      {/* Erase Block #1 (Active Append Block) */}
      <rect x="502" y="144" width="310" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="512" y="158" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Blk #1 (Active)
      </text>

      <rect x="512" y="165" width="68" height="32" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="546" y="179" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">P0: LBA 42</text>
      <text x="546" y="191" textAnchor="middle" fontSize="7.8" fill="var(--text)">new &quot;v2&quot;</text>

      <rect x="586" y="165" width="68" height="32" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="620" y="179" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">P1: LBA 88</text>
      <text x="620" y="191" textAnchor="middle" fontSize="7.8" fill="var(--danger)">GC copy!</text>

      <rect x="660" y="165" width="68" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="694" y="185" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">P2: Free</text>

      <rect x="734" y="165" width="68" height="32" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <text x="768" y="185" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">P3: Free</text>

      {/* GC copy arrow cleanly routed between Blk0:P2 and Blk1:P1 */}
      <path d="M 694 101 C 694 132, 620 124, 620 162" fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#ftlArrowDanger)" />
      <text x="506" y="131" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        GC copies LIVE LBA 88 →
      </text>

      {/* Inter-stage arrows */}
      <line x1="180" y1="90" x2="233" y2="122" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ftlArrowAccent)" />
      <line x1="180" y1="150" x2="233" y2="84" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#ftlArrowOk)" />
      <path d="M 444 128 C 474 128, 472 181, 509 181" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ftlArrowAccent)" />

      {/* Bottom Formula & Levers Bar */}
      <rect x="14" y="230" width="812" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="247" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        WAF (Write Amplification) = NAND Bytes Written ÷ Host Bytes Written   (1.1× seq  vs.  3–10× random/full)
      </text>
      <text x="420" y="263" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Kept low by: Over-Provisioning (7–28% spare NAND) · TRIM / DISCARD · Sequential / F2FS / ZNS writes
      </text>
    </svg>
  );
}

function OnDiskLayoutAndExtentsSvg() {
  return (
    <svg
      viewBox="0 0 840 286"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="On-disk partition layout showing Superblock, Group Descriptors, Block Bitmap, Inode Bitmap, Inode Table, and Data Blocks alongside side-by-side diagrams of Unix FFS indirect block pointers versus ext4 extent trees"
    >
      <defs>
        <marker id="odlArrowWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="odlArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Top Panel: On-Disk Partition / Block Group Layout */}
      <rect x="14" y="10" width="812" height="84" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="26" y="27" fontSize="10.2" fontWeight="700" fill="var(--text)">
        1. Classic On-Disk Block-Group Layout (ext2 / ext4 / FFS) — Flat Array of 4 KiB LBAs
      </text>

      <rect x="26" y="36" width="102" height="48" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="77" y="56" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--warn)">Superblock</text>
      <text x="77" y="72" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">FS magic, size</text>

      <rect x="134" y="36" width="102" height="48" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="185" y="56" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">Group Desc.</text>
      <text x="185" y="72" textAnchor="middle" fontSize="8" fill="var(--text-muted)">Group pointers</text>

      <rect x="242" y="36" width="124" height="48" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="304" y="56" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--danger)">Block Bitmap</text>
      <text x="304" y="72" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">1 bit/blk (0=free)</text>

      <rect x="372" y="36" width="118" height="48" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="431" y="56" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--purple)">Inode Bitmap</text>
      <text x="431" y="72" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">1 bit/inode</text>

      <rect x="496" y="36" width="134" height="48" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="563" y="56" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--accent)">Inode Table</text>
      <text x="563" y="72" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Fixed 256 B structs</text>

      <rect x="636" y="36" width="178" height="48" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="725" y="56" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">Data Blocks (~98%)</text>
      <text x="725" y="72" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">4 KiB file &amp; dir payloads</text>

      {/* Bottom Left: FFS / ext2 / ext3 Indirect Block Pointers */}
      <rect x="14" y="106" width="398" height="170" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="213" y="125" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        2A. FFS / ext2 / ext3: Indirect Block Pointer Tree
      </text>

      <rect x="26" y="136" width="118" height="110" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="85" y="152" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">Inode (15 ptrs)</text>
      <text x="34" y="169" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">Direct [0..11]</text>
      <text x="34" y="183" fontSize="7.7" fill="var(--text-muted)">→ 48 KiB direct</text>
      <text x="34" y="200" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--warn)">Single Indirect</text>
      <text x="34" y="216" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">Double Indirect</text>
      <text x="34" y="232" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--purple)">Triple Indirect</text>

      <rect x="168" y="138" width="106" height="44" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="221" y="155" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">1K ptrs (4 KiB)</text>
      <text x="221" y="171" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">Covers 4 MiB</text>

      <rect x="168" y="196" width="106" height="48" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="221" y="213" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">L1 → 1K L2 blks</text>
      <text x="221" y="229" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">1M ptrs (4 GiB)</text>

      <rect x="296" y="138" width="104" height="106" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="348" y="158" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">Data Blocks</text>
      <text x="348" y="177" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">4B ptr per 4K!</text>
      <text x="348" y="196" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">1 GiB file =</text>
      <text x="348" y="212" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">262,144 ptrs</text>
      <text x="348" y="228" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">(257 meta blks)</text>

      <line x1="144" y1="196" x2="165" y2="162" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#odlArrowWarn)" />
      <line x1="144" y1="214" x2="165" y2="216" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#odlArrowWarn)" />
      <line x1="274" y1="160" x2="293" y2="160" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#odlArrowWarn)" />
      <line x1="274" y1="220" x2="293" y2="220" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#odlArrowWarn)" />

      <text x="213" y="266" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        1 pointer per 4 KiB block → megabytes of metadata + slow unlink()!
      </text>

      {/* Bottom Right: ext4 Extent Tree */}
      <rect x="428" y="106" width="398" height="170" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="627" y="125" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        2B. Modern ext4 (Fourth Extended FS) / XFS: Extent Tree
      </text>

      <rect x="442" y="138" width="194" height="106" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="539" y="155" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--accent)">Inode (4 Inline Extents = 48 B)</text>
      <rect x="452" y="163" width="174" height="22" rx="3" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="539" y="178" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        ee_block=0 · len=32K · LBA=8000
      </text>
      <rect x="452" y="190" width="174" height="22" rx="3" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="539" y="205" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        ee_block=32K · len=32K · LBA=50K
      </text>
      <text x="539" y="232" textAnchor="middle" fontSize="7.9" fill="var(--ok)" fontWeight="700">
        12 B record maps up to 128 MiB!
      </text>

      <rect x="664" y="138" width="148" height="106" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="738" y="157" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">Contiguous Run</text>
      <rect x="676" y="166" width="124" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="738" y="184" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        LBA 8000 .. 40767
      </text>
      <text x="738" y="211" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        128 MiB in 1 extent!
      </text>
      <text x="738" y="229" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        (XFS: 16 B → 8 GiB!)
      </text>

      <line x1="636" y1="175" x2="661" y2="175" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#odlArrowAccent)" />

      <text x="627" y="266" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        (logical_offset, length, physical_start) shrinks metadata &gt;250×!
      </text>
    </svg>
  );
}

function CrashConsistencyPrimerSvg() {
  return (
    <svg
      viewBox="0 0 840 286"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Crash-consistency primer showing why a 3-block file append tears on single-sector hardware, contrasted with JBD2 Write-Ahead Logging (TxB, metadata, TxE commit, checkpoint) and Copy-on-Write shadow paging Uberblock flips"
    >
      <defs>
        <marker id="ccpArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ccpArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top Panel: The Torn Multi-Block Problem */}
      <rect x="14" y="10" width="812" height="74" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="28" y="29" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        The Problem: Appending 4 KiB Mutates 3 Separate Disk Blocks, Yet Hardware Only Writes 1 Sector Atomically!
      </text>
      <rect x="28" y="38" width="166" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="111" y="54" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">1. Data Block #42</text>
      <text x="111" y="67" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">Payload bytes (&quot;TX&quot;)</text>

      <rect x="206" y="38" width="166" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="289" y="54" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">2. Block Bitmap</text>
      <text x="289" y="67" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">bit[42]: 0 → 1</text>

      <rect x="384" y="38" width="166" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="467" y="54" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">3. Inode #502</text>
      <text x="467" y="67" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">size=8K, ext=[#17,#42]</text>

      <text x="562" y="47" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        ⚡ Crash mid-append →
      </text>
      <text x="562" y="60" fontSize="8.2" fill="var(--text-secondary)">
        Cross-links, space leaks, or stale data!
      </text>
      <text x="562" y="73" fontSize="8.2" fill="var(--text-secondary)">
        Offline <tspan fontFamily="var(--font-mono)">fsck</tspan> (FS check) = O(disk) hours.
      </text>

      {/* Bottom Left: Write-Ahead Logging (ext4 JBD2) */}
      <rect x="14" y="96" width="448" height="180" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="28" y="116" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        Solution A: Write-Ahead Logging (ext4 JBD2 Journal)
      </text>
      <text x="28" y="131" fontSize="8.4" fill="var(--text-muted)">
        Log metadata transaction sequentially BEFORE modifying home LBAs (O(journal) ms mount!)
      </text>

      {/* WAL Ring Blocks */}
      <rect x="28" y="144" width="66" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="61" y="163" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">TxB #7</text>
      <text x="61" y="178" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">Tx Begin</text>

      <rect x="102" y="144" width="128" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="166" y="163" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">Inode + Bitmap</text>
      <text x="166" y="178" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">Journal copies</text>

      <rect x="238" y="144" width="94" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="285" y="163" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">TxE #7 ✓</text>
      <text x="285" y="178" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">CRC32C+FLUSH</text>

      <line x1="332" y1="166" x2="354" y2="166" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ccpArrowAccent)" />

      <rect x="358" y="144" width="90" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="403" y="163" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">Checkpoint</text>
      <text x="403" y="178" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">Home LBAs</text>

      <rect x="28" y="198" width="420" height="66" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="38" y="215" fontSize="8.5" fill="var(--text)">
        • <tspan fontWeight="700" fill="var(--ok)">Replay rule:</tspan> Complete <tspan fontFamily="var(--font-mono)">TxB..TxE</tspan> → replay to home LBAs; missing <tspan fontFamily="var(--font-mono)">TxE</tspan> → discard!
      </text>
      <text x="38" y="233" fontSize="8.5" fill="var(--text)">
        • <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">data=writeback:</tspan> Commits metadata BEFORE data flush → stale-data leak risk!
      </text>
      <text x="38" y="251" fontSize="8.5" fill="var(--text)">
        • <tspan fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">data=ordered (default):</tspan> Forces Data #42 to NAND BEFORE <tspan fontFamily="var(--font-mono)">TxE</tspan> commits ✓
      </text>

      {/* Bottom Right: Copy-on-Write Shadow Paging (ZFS / Btrfs) */}
      <rect x="476" y="96" width="350" height="180" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="490" y="116" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Solution B: Copy-on-Write (ZFS / Btrfs)
      </text>
      <text x="490" y="131" fontSize="8.4" fill="var(--text-muted)">
        NEVER overwrite in place — write shadow spine, flip 1 root!
      </text>

      <rect x="490" y="144" width="144" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="562" y="162" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Uberblock gen=100</text>
      <text x="562" y="177" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">Old tree untouched!</text>

      <line x1="634" y1="166" x2="656" y2="166" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ccpArrowOk)" />

      <rect x="660" y="144" width="152" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="736" y="162" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Uberblock gen=101 ✓</text>
      <text x="736" y="177" textAnchor="middle" fontSize="7.7" fill="var(--text)">1 atomic root swap!</text>

      <rect x="490" y="198" width="322" height="66" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="500" y="215" fontSize="8.5" fill="var(--text)">
        1. Write Data #42 + shadow tree nodes to <tspan fontWeight="700">free space</tspan>.
      </text>
      <text x="500" y="233" fontSize="8.5" fill="var(--text)">
        2. <tspan fontFamily="var(--font-mono)">NVMe FLUSH</tspan> → write checksummed <tspan fontFamily="var(--font-mono)">gen=101</tspan> root.
      </text>
      <text x="500" y="251" fontSize="8.5" fill="var(--ok)" fontWeight="700">
        Zero journal replay, zero fsck — O(1) instant mount!
      </text>
    </svg>
  );
}

function F2fsNatMultiHeadSvg() {
  return (
    <svg
      viewBox="0 0 840 256"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Copy-on-Write wandering-tree cascade versus F2FS Node Address Table indirection and 6-stream hot/warm/cold multi-head append-only logging aligned to NVMe ZNS flash zones"
    >
      <defs>
        <marker id="f2fsArrowDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="f2fsArrowTeal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Left: CoW Wandering-Tree Cascade */}
      <rect x="14" y="10" width="272" height="236" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="150" y="30" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Pure CoW: Wandering-Tree Cascade
      </text>
      <text x="150" y="45" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        1 leaf edit rewrites every ancestor!
      </text>

      <rect x="64" y="58" width="172" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="150" y="78" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">4. New Root / Uberblock</text>

      <rect x="64" y="104" width="172" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="150" y="124" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">3. New Indirect Node</text>

      <rect x="64" y="150" width="172" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="150" y="170" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">2. New Inode Block</text>

      <rect x="64" y="196" width="172" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="150" y="216" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">1. New Data Block (4K)</text>

      <line x1="150" y1="196" x2="150" y2="184" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#f2fsArrowDanger)" />
      <line x1="150" y1="150" x2="150" y2="138" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#f2fsArrowDanger)" />
      <line x1="150" y1="104" x2="150" y2="92" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#f2fsArrowDanger)" />

      {/* Right: F2FS NAT Indirection + 6 Multi-Head Append-Only Streams */}
      <rect x="302" y="10" width="524" height="236" rx="8" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="564" y="30" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--teal)">
        Linux F2FS: NAT Indirection (Stops Cascade!) + 6 Hot/Warm/Cold Log Heads
      </text>

      {/* NAT Box */}
      <rect x="316" y="44" width="214" height="114" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="423" y="61" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--teal)">
        Node Address Table (NAT)
      </text>
      <text x="423" y="75" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Fixed-location map: node_id → LBA
      </text>
      <text x="328" y="96" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        nid #10 (Inode)    → LBA 1200
      </text>
      <text x="328" y="114" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
        nid #42 (Direct)   → LBA 9042 ✓
      </text>
      <text x="328" y="132" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        nid #99 (Indirect) → LBA 4110
      </text>
      <text x="423" y="150" textAnchor="middle" fontSize="7.9" fill="var(--ok)" fontWeight="700">
        Parent stores nid #42 → NO cascade!
      </text>

      {/* What is a Node gloss */}
      <rect x="316" y="168" width="214" height="66" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="326" y="185" fontSize="8.4" fontWeight="700" fill="var(--teal)">
        What is an F2FS &quot;Node&quot;?
      </text>
      <text x="326" y="200" fontSize="8" fill="var(--text-secondary)">
        Metadata block (Inode, Direct, or
      </text>
      <text x="326" y="213" fontSize="8" fill="var(--text-secondary)">
        Indirect block) with stable <tspan fontFamily="var(--font-mono)">nid</tspan>.
      </text>
      <text x="326" y="226" fontSize="8" fill="var(--text-secondary)">
        Data blocks hold raw file bytes.
      </text>

      {/* 6 Active Log Heads mapped to ZNS Zones */}
      <rect x="556" y="44" width="256" height="190" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="684" y="61" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        6 Append-Only Log Heads ↔ NVMe ZNS Zones
      </text>

      <rect x="568" y="72" width="232" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="578" y="88" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        HOT  Node/Data → ZNS Zone 0 (WAL, dirs)
      </text>

      <rect x="568" y="102" width="232" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="578" y="118" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        WARM Node/Data → ZNS Zone 1 (App files)
      </text>

      <rect x="568" y="132" width="232" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="578" y="148" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        COLD Node/Data → ZNS Zone 2 (Media/GC)
      </text>

      <text x="684" y="177" textAnchor="middle" fontSize="8.2" fill="var(--text)">
        Blocks with matching lifetimes die together!
      </text>
      <text x="684" y="194" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        → Zone resets cleanly with ~0 GC copy!
      </text>
      <text x="684" y="213" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        1:1 zone match removes SSD FTL double-GC
      </text>

      {/* Arrow NAT -> Log Heads */}
      <line x1="530" y1="110" x2="554" y2="110" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#f2fsArrowTeal)" />
    </svg>
  );
}

function CowMerkleTreeSvg() {
  return (
    <svg
      viewBox="0 0 840 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Copy-on-Write shadow paging tree with Uberblock gen=100 and gen=101 sharing unchanged subtrees and embedding parent-to-child Merkle checksums"
    >
      <defs>
        <marker id="cowOld" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="cowNew" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Old Uberblock (Snapshot gen=100) */}
      <rect x="85" y="14" width="210" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="190" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">
        Uberblock gen=100 (Snapshot)
      </text>
      <text x="190" y="48" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        root=#10 · csum=0xA10F
      </text>

      {/* New Uberblock (Active gen=101) */}
      <rect x="520" y="14" width="235" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="637" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Uberblock gen=101 (Atomic Flip ✓)
      </text>
      <text x="637" y="48" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        root=#89 · csum=0x44B2
      </text>

      {/* Old Indirect Node */}
      <rect x="95" y="96" width="190" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="190" y="116" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Root #10 (v100)
      </text>
      <text x="190" y="133" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        [ptr:#17|h1, ptr:#20|h2]
      </text>

      {/* New CoW Shadow Indirect Node */}
      <rect x="530" y="96" width="215" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="637" y="116" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Shadow Root #89 (v101)
      </text>
      <text x="637" y="133" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        [ptr:#17|h1, ptr:#42|h3]
      </text>

      {/* Shared Unmodified Block #17 */}
      <rect x="38" y="184" width="215" height="50" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="145" y="205" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Block #17 (SHARED O(1)!)
      </text>
      <text x="145" y="222" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Unchanged · hash = h1
      </text>

      {/* Old Block #20 (preserved for snapshot) */}
      <rect x="295" y="184" width="215" height="50" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="402" y="205" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Old Block #20 (v100)
      </text>
      <text x="402" y="222" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Kept if snapshot pinned · h2
      </text>

      {/* New CoW Data Block #42 */}
      <rect x="552" y="184" width="248" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="676" y="205" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        New CoW Block #42 ("TX_NEW")
      </text>
      <text x="676" y="222" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Written to free space · hash = h3
      </text>

      {/* Arrows */}
      <line x1="190" y1="58" x2="190" y2="93" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#cowOld)" />
      <line x1="637" y1="58" x2="637" y2="93" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#cowNew)" />

      {/* Old root to #17 and #20 */}
      <line x1="160" y1="144" x2="145" y2="181" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#cowOld)" />
      <line x1="230" y1="144" x2="365" y2="181" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#cowOld)" />

      {/* New root to SHARED #17 and NEW #42 */}
      <path d="M 575 144 C 460 164, 300 162, 190 182" fill="none" stroke="var(--ok)" strokeWidth="2" strokeDasharray="5 3" markerEnd="url(#cowNew)" />
      <line x1="665" y1="144" x2="676" y2="181" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#cowNew)" />
    </svg>
  );
}

export const onDiskAndJournalingTopic: Topic = {
  id: 'on-disk-and-journaling',
  number: '6.3',
  title: 'On-Disk Layouts, Journaling & CoW File Systems',
  summary:
    'Evolution from Unix FFS indirect blocks to ext4 extents and XFS Allocation Groups, interactive power-loss simulation of JBD2 journaling vs. CoW shadow paging, Merkle tree checksums (ZFS/Btrfs), and Log-Structured Flash FS (LFS/F2FS).',
  status: 'ready',
  sections: [
    {
      id: 'on-disk-layouts-ffs-ext4-xfs',
      number: '6.3.1',
      title: 'Storage Hardware Physics, SSD FTL & On-Disk Evolution (FFS → ext4 → XFS)',
      depth: 'mechanism',
      summary:
        'How HDD mechanical seek/rotation and NAND Flash erase-block physics (plus SSD FTL garbage collection & TRIM) shape on-disk layouts — from FFS indirect blocks to ext4 extents and XFS Allocation Groups.',
      prerequisites: ['Section 6.1.1 (VFS Inodes)', 'Section 6.2.1 (Page Cache & Writeback)'],
      terms: ['HDD', 'NAND flash', 'erase block', 'FTL', 'garbage collection', 'write amplification', 'over-provisioning', 'TRIM', 'FFS', 'cylinder group', 'indirect blocks', 'ext4 extent tree', 'delalloc', 'mballoc', 'XFS Allocation Group', 'B+tree'],
      slides: [
        {
          id: 'hdd-vs-nand-flash-physics',
          title: 'How Storage Media Actually Work: Spinning Disks (HDD) vs. NAND Flash SSDs',
          subtitle: 'Every filesystem design — from 1984 FFS cylinder groups to modern F2FS — is dictated by the physical laws of spinning platters vs. charge-trap NAND silicon.',
          tag: 'Storage Hardware Physics',
          takeaway: 'HDDs pay ~5–10 ms per random seek but overwrite sectors in place; NAND Flash has zero seek penalty but cannot overwrite a 4–16 KiB page without erasing a whole 2–16 MiB erase block.',
          visual: <HddVsNandFlashSvg />,
          terms: ['HDD', 'seek time', 'rotational latency', 'NAND flash', 'flash page', 'erase block', 'P/E cycles', 'IOPS'],
          notes: (
            <>
              <p>
                Before studying how filesystems lay out blocks on disk, you must understand the two radically different
                physical devices sitting underneath the OS block layer:
              </p>
              <ul>
                <li>
                  <strong>Spinning Disks (HDD):</strong> Data lives on concentric magnetic tracks across spinning metal
                  platters (5,400–7,200 RPM). Serving a random 4 KiB read requires (1) mechanically swinging the actuator
                  arm to the target track (<strong>seek time</strong>, ~4–8 ms) and (2) waiting for the platter to spin
                  the sector under the head (<strong>rotational latency</strong>, ~4.17 ms average at 7,200 RPM). That
                  limits an HDD to ~100–200 random IOPS (~0.8 MB/s!) versus ~200 MB/s sequential — a{' '}
                  <strong>&gt;100× locality penalty</strong>. On the plus side, magnetic polarity can be overwritten{' '}
                  <em>in-place</em> indefinitely.
                </li>
                <li>
                  <strong>NAND Flash SSDs:</strong> Data is stored as trapped electrical charge in solid-state floating-gate
                  or charge-trap transistors — classified by bits stored per cell: <strong>SLC</strong> (1 bit),{' '}
                  <strong>MLC</strong> (2 bits), <strong>TLC</strong> (3 bits), and <strong>QLC</strong> (4 bits; higher
                  density lowers $/GB at the cost of slower writes and lower endurance). With zero moving parts, random
                  reads complete in tens of microseconds (100K–1M+ IOPS). However, flash physics enforces an asymmetric
                  rule: you read and program (write) in <strong>4–16 KiB pages</strong>, yet you{' '}
                  <strong>cannot overwrite a page in-place</strong> (programming only transitions erased <code>1</code>{' '}
                  bits to <code>0</code>). Resetting cells back to <code>1</code> requires applying a high-voltage pulse
                  to an entire <strong>2–16 MiB erase block</strong> (256–1,024 pages, ~2–5 ms), which gradually wears out
                  the silicon oxide — finite <strong>Program/Erase (P/E) cycle endurance</strong> (~1,000–3,000 P/E cycles
                  for TLC, ~300–1,000 for QLC).
                </li>
              </ul>
              <Callout kind="invariant" title="Why OSes Still Talk Flat Overwriteable LBAs">
                Because decades of operating systems and databases expect a flat array of in-place overwriteable 512 B or
                4 KiB <strong>Logical Block Addresses (LBAs)</strong>, every conventional SSD hides NAND’s erase-before-write
                constraint behind an onboard CPU, DRAM, and firmware called the <strong>Flash Translation Layer (FTL)</strong>{' '}
                — which we unpack on the next slide.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Operating Systems: Three Easy Pieces — Ch. 37 (Hard Disk Drives) & Ch. 44 (Flash-based SSDs)',
              authors: 'Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau',
              venue: 'OSTEP',
            },
          ],
        },
        {
          id: 'ssd-ftl-gc-write-amplification',
          title: 'Inside an SSD: The Flash Translation Layer (FTL), Garbage Collection & Write Amplification',
          subtitle: 'Every conventional SSD secretly runs a log-structured remapping layer in firmware — explaining latency spikes, drive wear, over-provisioning, and TRIM.',
          tag: 'SSD Internals',
          takeaway: 'Out-of-place SSD writes require an FTL LBA→PPA map and background Garbage Collection, inflating Write Amplification (WAF) unless over-provisioning and TRIM keep erase blocks clean.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <SsdFtlGcSvg />
              <div className="panel-box" style={{ padding: '0.48rem 0.78rem', background: 'var(--bg-subtle)', fontSize: '0.74rem', color: 'var(--text-secondary)', borderLeft: '3px solid var(--warn)', lineHeight: 1.48 }}>
                <strong style={{ color: 'var(--text)' }}>Acronyms &amp; NVMe Ops Check:</strong>{' '}
                <strong>ext4</strong> = Fourth Extended Filesystem (Linux’s default disk FS) ·{' '}
                <strong>F2FS</strong> = Flash-Friendly File System (append-only flash FS, §6.3.3) ·{' '}
                <strong>ZNS</strong> = Zoned Namespaces (SSD interface exposing append-only flash zones).{' '}
                <code className="mono">nvme get-feature -f 0x06 /dev/nvme0n1</code> (verify Volatile Write Cache vs. PLP) ·{' '}
                <code className="mono">mount -o discard</code> (sync per-unlink TRIM stalls IOPS!) vs. batched <code className="mono">fstrim.timer</code> / <code className="mono">discard=async</code>.
              </div>
            </div>
          ),
          terms: ['FTL', 'LBA', 'out-of-place write', 'garbage collection', 'write amplification', 'WAF', 'over-provisioning', 'TRIM', 'DISCARD', 'nvme get-feature', 'discard=async'],
          notes: (
            <>
              <p>
                To present an overwriteable block device on top of non-overwritable NAND flash, the SSD’s{' '}
                <strong>Flash Translation Layer (FTL)</strong> operates a complete hidden log-structured storage engine:
              </p>
              <ul>
                <li>
                  <strong>Logical-to-Physical (LBA → PPA) Mapping &amp; Out-of-Place Writes:</strong> When ext4 overwrites{' '}
                  <code>LBA 42</code>, the FTL never modifies the old flash page (<code>Blk0:P1</code>). Instead, it
                  writes the new bytes sequentially into the next free erased page (<code>Blk1:P0</code>), updates its
                  DRAM mapping table (<code>42 → Blk1:P0</code>), and marks <code>Blk0:P1</code> <strong>stale</strong>.
                  (Storing 4-byte mappings for every 4 KiB LBA requires ~1 GiB of SSD DRAM per 1 TiB of capacity — why
                  cheap DRAM-less SSDs collapse under random writes!)
                </li>
                <li>
                  <strong>Garbage Collection (GC) &amp; Write Amplification (WAF):</strong> Before a partially stale erase
                  block can be erased and reused, the SSD’s background <strong>Garbage Collector</strong> must read every
                  still-<strong>LIVE</strong> page out of the victim block, copy it to a fresh active block, update the
                  FTL table, and finally erase the victim. Those extra internal copies raise the{' '}
                  <strong>Write Amplification Factor (<code>WAF = NAND bytes written ÷ Host bytes written</code>)</strong>{' '}
                  from ~1.1× (sequential workloads) to 3–10× (random overwrites on a nearly full SSD) — burning finite
                  P/E wear and triggering 10–100 ms tail-latency spikes when GC competes with foreground reads!
                </li>
                <li>
                  <strong>Over-Provisioning (OP):</strong> Enterprise NVMe drives keep 7%–28% of physical NAND invisible
                  to the OS so the GC always has spare erased blocks and victim blocks with very few live pages to copy.
                  Never run write-heavy databases on SSDs filled above ~80–85%.
                </li>
                <li>
                  <strong>Why <code>TRIM</code> / NVMe <code>Deallocate</code> Matters:</strong> When you delete a 50 GiB
                  file in ext4/XFS, the OS only clears bits in filesystem bitmaps — it never writes to those LBAs. Without{' '}
                  <code>TRIM</code> (periodic <code>fstrim.timer</code> or <code>mount -o discard</code>), the SSD has no
                  idea those LBAs are dead and its GC keeps copying deleted garbage forever!
                </li>
              </ul>
              <Callout kind="production" title="Setting Up F2FS, ZNS SSDs & NVMe Durability">
                Notice the punchline: a conventional SSD’s FTL is literally an embedded log-structured filesystem! In
                Section 6.3.3 we will see how <strong>Linux F2FS</strong> and <strong>NVMe Zoned Namespaces (ZNS)</strong>{' '}
                align host writes directly with flash erase zones to slash double GC write amplification — and in Section
                6.4 why enterprise SSDs need <strong>power-loss protection (PLP) capacitors</strong> to flush their
                volatile DRAM FTL mapping table safely on sudden power loss.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Design Tradeoffs for SSD Performance',
              authors: 'Nitin Agrawal, Vijayan Prabhakaran, Ted Wobber, John D. Davis, Mark Manasse & Rina Panigrahy',
              venue: 'USENIX ATC',
              year: 2008,
            },
          ],
        },
        {
          id: 'on-disk-layout-indirect-vs-extents',
          title: 'Inside an On-Disk Filesystem: Superblock, Bitmaps, Indirect Blocks vs. Extent Trees',
          subtitle: 'Visualize how a flat array of disk LBAs is partitioned into metadata and data — and how contiguous extents replace millions of per-block pointers.',
          tag: 'On-Disk Structure',
          takeaway: 'Every block-group filesystem tracks free space in bitmaps and file locations in an inode table; replacing per-4K indirect pointers with (offset, len, start) extents compresses large-file metadata >250×.',
          visual: <OnDiskLayoutAndExtentsSvg />,
          terms: ['superblock', 'block bitmap', 'inode bitmap', 'inode table', 'indirect blocks', 'extent tree', 'ee_block', 'mballoc', 'bmbt_rec_t'],
          notes: (
            <>
              <p>
                Before comparing ext4 vs. XFS or simulating crashes, picture what actually lives on raw disk sectors:
              </p>
              <ul>
                <li>
                  <strong>Superblock &amp; Group Descriptors:</strong> Volume-level header storing magic number, block
                  size (4 KiB), total inodes/blocks, and pointers to each block group (replicated across groups for
                  recovery).
                </li>
                <li>
                  <strong>Block Bitmap &amp; Inode Bitmap:</strong> Compact bit arrays (1 bit per 4 KiB data block or
                  inode slot: <code>0</code> = free, <code>1</code> = allocated). Notice on Section 6.3.2’s crash lab why
                  a file append must update <em>both</em> the Block Bitmap and the Inode Table!
                </li>
                <li>
                  <strong>Inode Table &amp; Block Maps:</strong> Fixed-size array of on-disk inodes (typically 256 B on
                  ext4). To map a file’s logical blocks to physical LBAs:
                  <ul>
                    <li>
                      <strong>Classic Indirect Blocks (FFS / ext2 / ext3):</strong> Each inode stores 12 direct block
                      pointers (48 KiB) plus a <em>single indirect</em> block (holding 1,024 × 4 B pointers → 4 MiB), a{' '}
                      <em>double indirect</em> tree (1,024² → 4 GiB), and a <em>triple indirect</em> tree (→ 4 TiB).
                    </li>
                    <li>
                      <strong>Contiguous Extent Trees (ext4 / XFS):</strong> Instead of listing every 4 KiB LBA
                      individually, ext4 stores 12-byte <code>ext4_extent</code> tuples{' '}
                      <code>(ee_block = logical start, ee_len = block count, ee_start = physical LBA)</code> — paired
                      with ext4’s multi-block allocator (<strong><code>mballoc</code></strong>) to grab contiguous runs.
                      XFS takes this further with 16-byte B+tree extent records (<strong><code>bmbt_rec_t</code></strong>)
                      covering up to 8 GiB in a single record!
                    </li>
                  </ul>
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'ffs-ext4-xfs-evolution',
          title: 'Three Generations of On-Disk Block Mapping',
          subtitle: 'From per-block pointer arrays (1984) to contiguous extent trees (ext4) and sharded per-AG B+trees (XFS).',
          tag: 'On-Disk Architecture',
          fragments: 2,
          takeaway: 'Replacing per-block pointers with (logical, length, physical) extents shrinks metadata by >250×; sharding free space into AGs unlocks multi-core scaling.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    1. Unix FFS / ext2 / ext3
                  </div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.8rem', color: 'var(--text)' }}>
                    <strong>Locality:</strong> Cylinder / Block Groups keep inodes near their data.
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>Inode holds 12 direct + single/double/triple <strong>indirect block pointers</strong> (1 pointer per 4 KiB block).</li>
                    <li><strong>Bottleneck:</strong> A 1 GiB contiguous file requires 262,144 pointers (257 metadata blocks) and <em>O(N)</em> block-by-block bitmap updates on <code>unlink()</code>!</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    2. Linux ext4 — Fourth Extended FS (Extent Trees)
                  </div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.8rem', color: 'var(--text)' }}>
                    <strong>Mapping:</strong> 12-byte <code>ext4_extent</code> = <code>(ee_block, ee_len ≤ 128 MiB, ee_start)</code>.
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>4 inline extents inside the inode cover up to <strong>512 MiB</strong> with zero extra metadata blocks!</li>
                    <li><strong>Delayed Allocation (<code>delalloc</code>):</strong> Defers physical block placement until writeback so <code>mballoc</code> allocates one contiguous extent instead of fragmented 4 KiB chunks.</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. XFS (Allocation Groups + B+trees)
                  </div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.8rem', color: 'var(--text)' }}>
                    <strong>Sharding:</strong> Volume split into independent <strong>Allocation Groups (AGs)</strong>.
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <li>Each AG has its own lock, <strong>dual free-space B+trees</strong> (indexed by both offset AND extent size!), and dynamic inode B+trees (never runs out of fixed inode slots!).</li>
                    <li>16-byte extent covers up to <strong>8 GiB</strong>; excels at parallel multi-core I/O (databases, Kafka, HPC).</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['FFS', 'indirect blocks', 'ext4_extent', 'delalloc', 'mballoc', 'XFS Allocation Groups', 'free-space B+tree'],
          notes: (
            <>
              <p>
                McKusick et al.’s 1984 <strong>Berkeley Fast File System (FFS)</strong> was a landmark leap over the
                original Unix V7 filesystem: it introduced <strong>cylinder groups</strong> (later called block groups
                in ext2/ext4) to place a directory’s inodes and data blocks physically close together, cutting mechanical
                seek times by an order of magnitude.
              </p>
              <p>
                Yet FFS’s <strong>indirect-block array</strong> scaled poorly once files grew to gigabytes and terabytes.
                Every single 4 KiB block required its own 4-byte pointer, bloating metadata reads on random access and
                making <code>rm</code> of a 100 GiB file take seconds while freeing 26 million bitmap bits.
              </p>
              <Callout kind="production" title="Why XFS Uses TWO Free-Space B+trees Per Allocation Group">
                Each XFS Allocation Group maintains the exact same free extents in <em>two</em> synchronized B+trees:
                (1) <code>bno</code> tree sorted by <strong>starting block number</strong> (enabling O(log N) coalescing
                with adjacent freed extents and locality placement near a parent inode), and (2) <code>cnt</code> tree
                sorted by <strong>extent length</strong> (enabling O(log N) best-fit contiguous allocation without scanning
                giant bitmaps!). This is why XFS remains the default RHEL filesystem and a top choice for high-concurrency
                PostgreSQL, RocksDB, and Kafka brokers.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Fast File System for UNIX',
              authors: 'Marshall K. McKusick, William N. Joy, Samuel J. Leffler & Robert S. Fabry',
              venue: 'ACM Transactions on Computer Systems (TOCS)',
              year: 1984,
            },
            {
              label: 'Scalability in the XFS File System',
              authors: 'Adam Sweeney, Doug Doucette, Wei Hu, Curtis Anderson, Mike Nishimoto & Geoff Peck',
              venue: 'USENIX ATC',
              year: 1996,
            },
            {
              label: 'The New ext4 Filesystem: Current Status and Future Plans',
              authors: 'Avantika Mathur, Mingming Cao, Suparna Bhattacharya, Andreas Dilger, Alex Tomas & Laurent Vivier',
              venue: 'Ottawa Linux Symposium (OLS)',
              year: 2007,
            },
          ],
        },
        {
          id: 'extent-metadata-overhead',
          title: 'Quantifying Extent Compression: Metadata Footprint for a 1 GiB Contiguous File',
          subtitle: 'Compare the external metadata bytes required to map 262,144 contiguous 4 KiB data blocks across FFS/ext3, ext4, and XFS.',
          tag: 'Cost Model',
          takeaway: 'Extents reduce block-mapping metadata for large files from megabytes of indirect blocks down to a few bytes.',
          visual: (
            <MetricChart
              title="Block-Mapping Metadata Size for a 1 GiB Contiguous File (4 KiB Block Size)"
              defaultScale="log"
              items={[
                {
                  label: 'FFS / ext3 Indirect Blocks',
                  sublabel: '1 single + 1 double + 255 leaf indirect blocks (257 × 4 KiB)',
                  value: 1052672,
                  displayValue: '1,028 KiB',
                  tone: 'danger',
                },
                {
                  label: 'ext4 Extent Tree (1 leaf block)',
                  sublabel: '8 extents (128 MiB max each) = 96 B inside 1 leaf block (4 KiB)',
                  value: 4096,
                  displayValue: '4 KiB (96 B used)',
                  tone: 'accent',
                },
                {
                  label: 'XFS Inline B+tree Extent',
                  sublabel: '1 single 16-byte bmbt_rec_t (covers up to 8 GiB) inline in inode!',
                  value: 16,
                  displayValue: '16 B (0 extra blks)',
                  tone: 'ok',
                },
              ]}
              footnote="With 4 KiB blocks and 4 B pointers, each FFS/ext3 indirect block holds 1,024 pointers: 12 direct + 1,024 single + 255 × 1,024 double-indirect leaves = 257 metadata blocks (1,028 KiB). Toggle Linear vs. Log₁₀ scale to see the 65,792× compression!"
            />
          ),
          terms: ['indirect block overhead', 'ext4_extent', 'bmbt_rec_t', 'extent compression'],
          notes: (
            <>
              <p>
                A 1 GiB file divided into 4 KiB blocks contains <code>1 GiB ÷ 4 KiB = 262,144</code> data blocks. Walking
                each bar in the chart above shows why contiguous extent descriptors compress metadata by orders of magnitude:
              </p>
              <ol>
                <li>
                  <strong>FFS / ext3 Indirect Blocks (<code>1,028 KiB</code> = 257 metadata blocks):</strong> Each 4 KiB
                  indirect block holds <code>4,096 B ÷ 4 B = 1,024</code> block pointers. The inode covers 12 direct blocks
                  (48 KiB), the single indirect block covers 1,024 blocks (4 MiB), and the remaining{' '}
                  <code>262,144 − 1,036 = 261,108</code> blocks require <code>255</code> leaf indirect blocks indexed by
                  1 double indirect block — totaling <code>1 + 1 + 255 = 257</code> external 4 KiB blocks (
                  <code>1,028 KiB</code>).
                </li>
                <li>
                  <strong>ext4 Extent Tree (<code>4 KiB</code> block, <code>96 B</code> used):</strong> Each 12-byte{' '}
                  <code>ext4_extent</code> record maps up to <code>32,768</code> contiguous blocks (128 MiB). Mapping
                  1 GiB requires <code>8</code> extents (<code>8 × 12 B = 96 B</code>). Because the inode only holds 4
                  inline extents (512 MiB), ext4 allocates <strong>1 external 4 KiB extent-tree leaf block</strong> —
                  cutting external metadata blocks by <code>257×</code>.
                </li>
                <li>
                  <strong>XFS Inline B+tree Extent (<code>16 B</code>, 0 extra blocks):</strong> XFS’s 16-byte{' '}
                  <code>bmbt_rec_t</code> record uses a 21-bit block count, covering up to ~8 GiB in one record. The
                  entire 1 GiB file fits inside <strong>1 inline 16-byte record</strong> inside the inode itself —{' '}
                  <code>65,792×</code> smaller than <code>1,028 KiB</code>!
                </li>
              </ol>
              <p>
                Note that extent trees shine when files are mostly contiguous — which is precisely why ext4 pairs extent
                trees with <strong>delayed allocation (<code>delalloc</code>)</strong> and XFS pairs them with{' '}
                <strong>speculative preallocation</strong> (automatically doubling contiguous preallocated extents as a
                file grows sequentially). In the pathological worst case where every single 4 KiB block is fragmented to
                a non-adjacent disk location, an extent tree degrades to ~3× the size of indirect pointers (12 B per
                extent vs. 4 B per pointer).
              </p>
            </>
          ),
        },
        {
          id: 'ssd-ftl-extents-check',
          title: 'Retrieval Check: SSD Write Amplification, TRIM & Over-Provisioning',
          subtitle: 'Diagnose why a write-heavy NVMe SSD suddenly develops 50 ms tail-latency spikes at 95% disk utilization.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A production database runs on a 2 TiB NVMe SSD mounted without periodic TRIM (fstrim). Over 6 months of heavy random overwrites and table drops, filesystem usage reaches 95% (leaving only 100 GiB free). Suddenly, read p99 latency spikes from 0.2 ms to 45 ms and SMART counters show NAND bytes written are 6× higher than host bytes written (WAF = 6.0)."
              prompt="What internal SSD mechanism is causing BOTH the 6× Write Amplification and the 45 ms read-latency spikes?"
              options={[
                {
                  id: 'a',
                  label: 'With almost no free erased blocks and missing TRIM hints, the SSD FTL’s Garbage Collector must constantly copy many live (and un-TRIM’d deleted!) pages out of nearly-full erase blocks before erasing them — competing with foreground reads',
                  detail: 'High utilization + missing TRIM starves the FTL of clean erase blocks, driving WAF and GC pauses sky-high',
                },
                {
                  id: 'b',
                  label: 'NAND flash actuator arms must mechanically seek across 95% of the platter diameter on every read',
                  detail: 'SSDs suffer mechanical rotational latency as capacity fills',
                },
                {
                  id: 'c',
                  label: 'ext4 automatically switches from extent trees back to triple-indirect blocks once disk usage passes 90%',
                  detail: 'Indirect block lookups cause 6× write amplification in NAND',
                },
                {
                  id: 'd',
                  label: 'The SSD’s FTL stops performing out-of-place writes above 90% and falls back to slow in-place NAND overwrites',
                  detail: 'In-place NAND overwrites take 45 ms per 4 KiB page',
                },
              ]}
              correctId="a"
              explanation="NAND flash physically cannot overwrite pages in-place; every overwrite goes to a fresh erased page while the old page turns stale. When an SSD is 95% full and lacks TRIM/DISCARD notifications for deleted files, nearly every victim erase block contains mostly 'live' pages that the FTL Garbage Collector must read and rewrite before erasing the block — inflating WAF to 6× and blocking foreground reads behind 2–5 ms erase operations! Keeping SSD utilization ≤80–85%, enabling weekly fstrim.timer, and using enterprise over-provisioning prevent this cliff."
            />
          ),
          terms: ['WAF', 'FTL', 'garbage collection', 'TRIM', 'over-provisioning', 'erase block'],
          notes: (
            <p>
              This is one of the most common real-world storage-fleet incidents: a drive looks healthy in{' '}
              <code>df -h</code> at 93% full, yet latency collapses because internal FTL Garbage Collection has run out
              of clean erase-block headroom.
            </p>
          ),
        },
      ],
    },
    {
      id: 'journaling-and-crash-consistency',
      number: '6.3.2',
      title: 'Crash Consistency: JBD2 Journaling Modes vs. Copy-on-Write',
      depth: 'mechanism',
      summary:
        'Why multi-block updates tear on single-sector hardware, WAL (TxB/TxE) vs. CoW foundations, hands-on power-loss simulation of JBD2 journaling and CoW shadow paging, and ext4 mode trade-offs.',
      prerequisites: ['Section 6.3.1 (On-Disk Layouts & Bitmaps)', 'Section 6.2.2 (Dirty Writeback)'],
      terms: ['crash consistency', 'JBD2', 'write-ahead logging', 'TxB', 'TxE', 'data=ordered', 'data=journal', 'data=writeback', 'checkpoint', 'shadow paging', 'Uberblock', 'fsck'],
      slides: [
        {
          id: 'crash-consistency-wal-primer',
          title: 'The Crash-Consistency Problem: Sector Atomicity, fsck, WAL (TxB/TxE) & CoW',
          subtitle: 'Why appending 4 KiB can corrupt an unjournaled filesystem — and the two core protocols (Write-Ahead Logging vs. Copy-on-Write) you will test in the interactive lab next.',
          tag: 'Crash Consistency Primer',
          takeaway: 'Hardware writes only one sector atomically; WAL (JBD2 TxB→Metadata→TxE) recovers in O(journal), while CoW flips one checksummed Uberblock in O(1).',
          visual: <CrashConsistencyPrimerSvg />,
          terms: ['sector atomicity', 'fsck', 'JBD2', 'TxB', 'TxE', 'CRC32C', 'NVMe FLUSH', 'Uberblock', 'wandering-tree'],
          notes: (
            <>
              <p>
                Appending a single 4 KiB block to a file requires updating <strong>three separate on-disk blocks</strong>{' '}
                (from Section 6.3.1): (1) the new <strong>Data Block #42</strong>, (2) the <strong>Block Bitmap</strong>{' '}
                (<code>bit[42] = 1</code>), and (3) <strong>Inode #502</strong> (<code>size += 4096</code>, adding extent{' '}
                <code>#42</code>). Because storage hardware only guarantees single-sector (512 B / 4 KiB) atomicity and
                reorders writes freely, sudden power loss between these updates causes cross-linked corruption, leaked
                blocks, or security leaks of stale deleted sectors!
              </p>
              <p>
                Early Unix ran offline <strong><code>fsck</code></strong> (filesystem checker) on reboot, scanning every
                inode and bitmap on the volume — an <strong>O(disk size)</strong> crawl taking hours on multi-TB drives.
                Modern filesystems eliminate full-disk scans with two mechanisms (all vocabulary used in the lab next):
              </p>
              <ul>
                <li>
                  <strong>Write-Ahead Logging — Linux ext4 <code>JBD2</code> (Journaling Block Device v2):</strong>{' '}
                  Writes a sequential transaction to a circular journal ring: <strong><code>TxB</code></strong>{' '}
                  (Transaction Begin header) → copies of updated metadata blocks → <strong><code>TxE</code></strong>{' '}
                  (Transaction End commit record sealed with a hardware <strong><code>CRC32C</code></strong> checksum and{' '}
                  <strong><code>NVMe FLUSH</code></strong>, the disk-cache barrier detailed in Section 6.4.1). Only{' '}
                  <em>after</em> commit does JBD2 copy metadata to its home LBAs (<strong>checkpointing</strong>). On
                  crash, mount recovery scans only the tiny journal (<em>O(journal)</em>, milliseconds): committed{' '}
                  <code>TxB..TxE</code> transactions are replayed; incomplete ones are discarded. In{' '}
                  <code>data=writeback</code>, metadata can commit before data hits disk (stale-data leak!); in{' '}
                  <code>data=ordered</code> (ext4 default), data is forced to disk <em>before</em> <code>TxE</code>.
                </li>
                <li>
                  <strong>Copy-on-Write (CoW) Shadow Paging (ZFS / Btrfs):</strong> Never overwrites live blocks in
                  place. Writes new data plus a brand-new path of ancestor tree nodes to free space (the{' '}
                  <strong>wandering-tree</strong> update, each parent embedding its child’s <strong>Merkle checksum</strong>,
                  Section 6.3.3), flushes, then performs <strong>one atomic flip</strong> of the root{' '}
                  <strong><code>Uberblock</code></strong> (<code>gen=100 → gen=101</code>). Zero replay!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'crash-consistency-lab',
          title: 'Interactive Crash-Consistency Power-Loss Simulator',
          subtitle: 'Step through a file append across four filesystem designs and click "Cut Power Now!" at any step to inspect exact mount recovery.',
          tag: 'Flagship Interactive Lab',
          takeaway: 'Crash consistency requires enforcing a strict ordering invariant: log-before-modify (JBD2/WAL) or write-new-before-pointer-swap (CoW).',
          visual: <CrashConsistencyLab />,
          terms: ['JBD2', 'data=writeback', 'data=ordered', 'CoW shadow paging', 'Uberblock', 'garbage data leak', 'orphan block'],
          notes: (
            <>
              <p>Try these four experiments in the simulator above to internalize every classic crash-consistency failure:</p>
              <ol>
                <li>
                  <strong>No Journaling (<code>Inode → Bitmap → Data</code>) → Cut Power at Step 1:</strong> Observe
                  simultaneous <em>cross-link metadata corruption</em> (Inode #502 references #42 while <code>bit[42]=0</code>)
                  AND <em>stale data exposure</em>. Even switching to <code>Data → Bitmap → Inode</code> and cutting
                  power at Step 2 still leaks Block #42!
                </li>
                <li>
                  <strong>JBD2 <code>data=writeback</code> → Cut Power at Step 2:</strong> Notice why metadata-only
                  journaling without data ordering is a <em>security vulnerability</em>: JBD2 replays the committed
                  inode/bitmap cleanly, pointing <code>ledger.dat</code> at uninitialized stale bytes from a previously
                  deleted file!
                </li>
                <li>
                  <strong>JBD2 <code>data=ordered</code> → Cut Power at EVERY Step (0–4):</strong> Because Data Block #42
                  is forced to NAND <em>before</em> the journal transaction commits, every single crash point yields
                  either a clean 4 KiB atomic rollback (Steps 0–2) or a clean 8 KiB atomic replay with valid payload
                  (Steps 3–4).
                </li>
                <li>
                  <strong>CoW Shadow Paging (ZFS/Btrfs) → Cut Power at Step 2 vs. Step 3:</strong> Zero journal replay
                  and zero <code>fsck</code>! Power loss at Step 2 discards the unreachable shadow spine in <em>O(1)</em>;
                  Step 3 atomically flips the self-checksummed Uberblock from <code>gen=100</code> to <code>gen=101</code>.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'jbd2-modes-comparison',
          title: 'Linux ext4 JBD2 Journaling Modes: Durability vs. Write Amplification',
          subtitle: 'Why data=ordered is the universal Linux default, when data=journal helps, and why FS journaling does NOT replace a database WAL.',
          tag: 'Journaling Internals',
          fragments: 2,
          takeaway: 'JBD2 data=ordered avoids data=journal’s 2× data write amplification while preventing data=writeback’s stale-block leaks.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    data=journal (Full WAL)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>Logs <strong>both</strong> file data blocks AND metadata to the JBD2 journal before checkpointing.</li>
                    <li><strong>Pro:</strong> Atomic data + metadata even on in-place overwrites; sequential journal writes can actually speed up small sync random writes.</li>
                    <li><strong>Con:</strong> <strong>2× write amplification</strong> on every data byte; disables <code>delalloc</code>.</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    data=ordered (ext4 Default)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>Journals <strong>metadata only</strong>, but forces newly allocated data blocks to disk <em>before</em> the journal commit record (<code>TxE</code>).</li>
                    <li><strong>Pro:</strong> 1× data write; zero stale-block leaks on crash; fast mount replay.</li>
                    <li><strong>Caveat:</strong> In-place overwrites (without new allocation) are NOT ordered — apps still need <code>fsync()</code>!</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    data=writeback (Unordered)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>Journals metadata only with <strong>zero ordering barrier</strong> between data flush and journal commit.</li>
                    <li><strong>Pro:</strong> Avoids stalling journal commits on slow data flushes.</li>
                    <li><strong>Con:</strong> Crash after commit exposes <strong>stale deleted bytes</strong> inside newly extended files!</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['JBD2', 'data=journal', 'data=ordered', 'data=writeback', 'auto_da_alloc', 'write amplification'],
          notes: (
            <>
              <p>
                Linux’s <code>JBD2</code> journal offers three mount-time modes (<code>mount -o data=...</code>) that
                trade off write amplification against crash-time data safety:
              </p>
              <ul>
                <li>
                  <strong><code>data=journal</code> (Full WAL, 2× writes):</strong> Logs <em>both</em> file data and
                  metadata to the journal before checkpointing to home LBAs. Protects even in-place overwrites from torn
                  blocks, but doubles every data write and disables delayed allocation (<code>delalloc</code>).
                </li>
                <li>
                  <strong><code>data=ordered</code> (ext4 Default, 1× writes):</strong> Logs only metadata, yet enforces a
                  barrier forcing newly allocated data blocks to disk <em>before</em> the journal commit record (
                  <code>TxE</code>) hits NAND. Prevents stale deleted sectors from leaking after a crash without paying
                  2× data write amplification.
                </li>
                <li>
                  <strong><code>data=writeback</code> (Unordered, 1× writes):</strong> Logs only metadata with zero
                  ordering barrier for data blocks. Fastest when journal commits would otherwise stall behind large data
                  flushes, but crashes after metadata commit expose uninitialized stale bytes in newly extended files.
                </li>
              </ul>
              <Callout kind="pitfall" title="The 2009 ext4 Zero-Length File Incident & auto_da_alloc">
                When ext4 first shipped with <strong>delayed allocation (<code>delalloc</code>)</strong> enabled alongside{' '}
                <code>data=ordered</code>, users suffered widespread <strong>zero-byte config files</strong> after power
                loss! Why? Apps wrote <code>open("cfg.tmp") → write() → close() → rename("cfg.tmp", "cfg")</code>{' '}
                <em>without</em> calling <code>fsync()</code>. With <code>delalloc</code>, no blocks were allocated yet
                at <code>rename()</code> time, so the journal committed the <code>rename</code> while the new data still
                sat unallocated in RAM! Theodore Ts'o added the <code>auto_da_alloc</code> heuristic so ext4
                automatically triggers data allocation/writeback on rename-over-existing-file and truncate-write-close —
                a pragmatic workaround, though POSIX still strictly requires explicit <code>fsync()</code> (Section 6.4.1).
              </Callout>
              <Callout kind="invariant" title="Why Databases & Raft/etcd Still Need Their Own WAL">
                Filesystem journaling only guarantees <strong>filesystem structural consistency</strong> (valid inodes,
                bitmaps, and directories). It does NOT make multi-file or multi-page application mutations atomic
                (e.g., updating a B-tree leaf + index page + free list in PostgreSQL, or appending a Raft term/log entry
                in etcd). Databases therefore maintain their own application-level WAL + checksums on top of ext4/XFS.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Journaling the Linux ext2fs Filesystem (JBD / JBD2)',
              authors: 'Stephen C. Tweedie',
              venue: 'LinuxExpo',
              year: 1998,
            },
            {
              label: 'Delayed Allocation and the Zero-Length File Problem',
              authors: 'Jonathan Corbet (covering Theodore Ts’o)',
              venue: 'LWN.net',
              year: 2009,
            },
          ],
        },
        {
          id: 'soft-updates-and-fscq-crash-hoare-logic',
          title: 'Soft Updates (1994) & Formal Crash Verification (FSCQ / Crash Hoare Logic)',
          subtitle: 'Beyond WAL and CoW: ordering in-place metadata updates without a journal, and mathematically proving crash recovery with Coq.',
          tag: 'Graduate Seminar',
          fragments: 1,
          takeaway: 'Soft Updates orders async metadata writes in memory without a WAL (at the cost of cycle tracking & background fsck); FSCQ uses Crash Hoare Logic in Coq to prove zero crash-consistency bugs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ overflowX: 'auto' }}>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Crash Consistency Paradigm</th>
                      <th>Mechanism</th>
                      <th>Write Amp &amp; Sync</th>
                      <th>Residual Hazard / Trade-off</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 650, color: 'var(--accent)' }}>WAL / JBD2 (ext4, XFS)</td>
                      <td style={{ fontSize: '0.76rem' }}>Write redo/undo log sequentially before in-place checkpoint</td>
                      <td className="mono">1×–2×</td>
                      <td style={{ fontSize: '0.76rem' }}>Simple, fast replay; journal head serializes sync ops</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 650, color: 'var(--purple)' }}>Soft Updates (Ganger &amp; Patt 1994)</td>
                      <td style={{ fontSize: '0.76rem' }}>Dependency graph enforces: (1) init target before pointer, (2) clear pointer before free, (3) never reuse freed resource early</td>
                      <td className="mono">1× (no log!)</td>
                      <td style={{ fontSize: '0.76rem' }}>Complex cycle rollback (two files in one block); leaks unreferenced blocks until background <code>fsck</code></td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 650, color: 'var(--ok)' }}>CoW Shadow Paging (ZFS, Btrfs)</td>
                      <td style={{ fontSize: '0.76rem' }}>Write new tree path out-of-place, flip root Uberblock atomically</td>
                      <td className="mono">Wandering tree</td>
                      <td style={{ fontSize: '0.76rem' }}>Zero-cost snapshots &amp; Merkle checksums; random-write fragmentation</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderLeft: '3px solid var(--teal)', padding: '0.55rem 0.78rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.2rem' }}>
                    Machine-Checked Crash Safety: FSCQ &amp; Crash Hoare Logic (Chen et al., SOSP 2015)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Standard Hoare logic <code>&#123;P&#125; C &#123;Q&#125;</code> ignores power loss mid-execution.{' '}
                    <strong>Crash Hoare Logic (CHL)</strong> extends every specification to{' '}
                    <code>&#123;P&#125; C &#123;Q, C_crash&#125;</code> plus an asynchronous disk-reordering model — proving
                    in <strong>Coq</strong> that <code>Recovery(disk_after_crash)</code> always restores a valid prefix
                    state!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Soft Updates', 'Ganger and Patt', 'dependency ordering', 'Crash Hoare Logic', 'FSCQ', 'Coq verification'],
          notes: (
            <>
              <p>
                Before journaling dominated Linux (ext3/ext4, XFS), BSD FFS pioneered <strong>Soft Updates</strong>{' '}
                (Ganger &amp; Patt, 1994; McKusick &amp; Ganger, 1999): instead of writing metadata twice to a WAL, the
                kernel tracks fine-grained per-pointer dependencies in buffer-cache memory so an asynchronous write
                scheduler never leaves a dangling pointer on disk (e.g., never point a directory entry at an
                uninitialized inode). When cyclic block-sharing dependencies arise (two files sharing one metadata
                block), Soft Updates temporarily <em>rolls back</em> the conflicting in-RAM change before DMA and
                re-applies it afterward!
              </p>
              <Callout kind="research" title="Why FSCQ (SOSP 2015) Changed Storage Verification">
                Even battle-tested Linux filesystems regularly suffer subtle crash-recovery bugs (like forgetting to{' '}
                <code>fsync()</code> a parent directory after <code>rename()</code>). <strong>FSCQ</strong> proved in
                the Coq theorem prover that every disk write ordering permitted by an NVMe/SATA write cache preserves
                Crash Hoare Logic invariants — inspiring subsequent verified storage engines (Yggdrasil, Perennial).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Metadata Update Performance in File Systems (Soft Updates)',
              authors: 'Gregory R. Ganger & Yale N. Patt',
              venue: 'USENIX OSDI',
              year: 1994,
            },
            {
              label: 'Using Crash Hoare Logic for Certifying the FSCQ File System',
              authors: 'Haogang Chen, Daniel Ziegler, Tej Chajed, Adam Chlipala, M. Frans Kaashoek & Nickolai Zeldovich',
              venue: 'ACM SOSP',
              year: 2015,
            },
          ],
        },
        {
          id: 'jbd2-crash-consistency-check',
          title: 'Retrieval Check: JBD2 data=writeback vs. data=ordered Under Power Loss',
          subtitle: 'Verify the exact security and integrity bug prevented by Linux ext4’s default journaling mode.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An SRE mounts a multi-tenant ext4 volume with data=writeback hoping to speed up append-heavy workloads. A process appends 4 KiB (newly allocated Block #42) to /var/app/report.log. JBD2 writes TxB, the updated Inode + Block Bitmap, and the TxE commit block to the journal — then power fails BEFORE Block #42’s payload leaves kernel DRAM."
              prompt="What happens after reboot when ext4 replays the JBD2 journal?"
              options={[
                {
                  id: 'a',
                  label: 'JBD2 replays the committed metadata cleanly, so report.log grows by 4 KiB and points to Block #42 — silently exposing uninitialized stale bytes from whatever deleted file previously occupied Block #42',
                  detail: 'Metadata is 100% consistent (fsck says clean!), yet user data is corrupted / leaked',
                },
                {
                  id: 'b',
                  label: 'JBD2 detects that Block #42 was not written and automatically rolls back the committed TxE transaction',
                  detail: 'JBD2 metadata journals checksum file data blocks inside TxE',
                },
                {
                  id: 'c',
                  label: 'The volume refuses to mount and requires a full O(disk) offline fsck to repair cross-linked inodes',
                  detail: 'data=writeback breaks metadata consistency on crash',
                },
                {
                  id: 'd',
                  label: 'ext4 automatically recovers the missing 4 KiB payload from the journal because data=writeback logs both data and metadata',
                  detail: 'Only data=ordered omits data from the journal',
                },
              ]}
              correctId="a"
              explanation="In data=writeback, JBD2 logs ONLY metadata and imposes zero ordering between data block writeback and TxE journal commits. Because TxE reached disk, mount recovery faithfully replays the bitmap and inode update — leaving metadata consistent while pointing the newly extended file at stale, previously deleted sectors on disk (a severe data-corruption and multi-tenant security bug!). ext4’s default data=ordered prevents this by flushing newly allocated data blocks to disk BEFORE committing TxE."
            />
          ),
          terms: ['JBD2', 'data=writeback', 'data=ordered', 'TxE', 'stale data leak', 'journal replay'],
          notes: (
            <p>
              This is why <code>data=ordered</code> is the universal Linux default: it writes file data only once (1×
              write amplification, unlike <code>data=journal</code>’s 2×) while strictly eliminating stale-block leaks
              on file extensions.
            </p>
          ),
        },
      ],
    },
    {
      id: 'cow-trees-and-lfs-f2fs',
      number: '6.3.3',
      title: 'CoW Merkle Trees (ZFS / Btrfs) & Log-Structured Flash FS (LFS / F2FS)',
      depth: 'sota',
      summary:
        'End-to-end data integrity via parent-stored Merkle checksums and O(1) snapshots in ZFS/Btrfs, plus Sprite LFS (1991) reborn for modern NAND flash and ZNS SSDs in Linux F2FS.',
      prerequisites: ['Section 6.3.2 (Journaling & Crash Consistency)'],
      terms: ['Copy-on-Write', 'Merkle tree', 'Uberblock', 'ZFS', 'Btrfs', 'silent data corruption', 'wandering tree', 'LFS', 'F2FS', 'NAT', 'ZNS SSD'],
      slides: [
        {
          id: 'cow-merkle-trees',
          title: 'Copy-on-Write Shadow Paging & Merkle Tree Checksums (ZFS / Btrfs)',
          subtitle: 'Storing each block’s checksum inside its PARENT pointer catches silent bit rot, phantom writes, and misdirected controller writes.',
          tag: 'State of the Art',
          takeaway: 'Parent-stored Merkle checksums detect misdirected/phantom writes that self-checksummed blocks miss — and give O(1) atomic snapshots for free.',
          visual: <CowMerkleTreeSvg />,
          terms: ['Merkle tree', 'Uberblock', 'ZFS', 'Btrfs', 'bit rot', 'misdirected write', 'O(1) snapshot', 'wandering tree'],
          notes: (
            <>
              <p>
                Traditional RAID and disk sectors store CRC checksums <em>inside</em> each sector alongside its data.
                That catches media bit flips, but completely fails against two silent enterprise failures:
              </p>
              <ul>
                <li>
                  <strong>Phantom writes:</strong> The drive reports write completion, yet the write silently never hits
                  the platter/NAND — leaving old valid data with a valid old checksum!
                </li>
                <li>
                  <strong>Misdirected writes:</strong> Buggy storage controller / <strong>HBA</strong> (Host Bus Adapter)
                  or SSD firmware writes a valid sector to the <em>wrong</em> LBA — again passing a per-sector CRC!
                </li>
              </ul>
              <p>
                <strong>ZFS</strong> (Bonwick &amp; Moore) and <strong>Btrfs</strong> (Rodeh et al.) solve this by
                storing every block’s checksum (Fletcher4 / SHA-256 / xxHash / BLAKE2b) inside its{' '}
                <strong>parent block pointer</strong>, forming a full <strong>Merkle tree</strong> rooted at the
                self-checksummed Uberblock/Superblock. On any read, ZFS hashes the returned block and compares it against
                the parent’s expected hash; on mismatch, ZFS transparently fetches a mirror/<strong>RAID-Z</strong>{' '}
                parity copy and <strong>self-heals</strong> the corrupt block!
              </p>
              <Callout kind="production" title="RAID 0/1/5/6 & Why ZFS Invented RAID-Z (The RAID-5 Write Hole)">
                Classic disk arrays trade capacity vs. redundancy: <strong>RAID 0</strong> (striping, zero redundancy),{' '}
                <strong>RAID 1</strong> (mirroring, 50% capacity), and <strong>RAID 5 / 6</strong> (1 or 2 XOR parity
                blocks per fixed-width stripe). Traditional in-place RAID-5 suffers from the infamous{' '}
                <strong>RAID-5 write hole</strong>: if power fails after updating a data block but <em>before</em>{' '}
                updating its parity block on another disk, the stripe’s parity becomes silently out-of-sync — corrupting
                rebuilt data if a drive later fails! ZFS’s <strong>RAID-Z</strong> eliminates the write hole completely
                because Copy-on-Write writes every full stripe + parity atomically to <em>new</em> free space and never
                overwrites live stripes in place.
              </Callout>
              <Callout kind="pitfall" title="Three Classic CoW Trade-Offs in Production">
                <ol>
                  <li>
                    <strong>Wandering-tree write amplification:</strong> Updating one 4 KiB leaf requires writing new
                    copies of every ancestor node up to the root (mitigated by batching dirty trees into 5-second ZFS
                    Transaction Groups — TXGs).
                  </li>
                  <li>
                    <strong>Random-write fragmentation:</strong> Overwriting random 8 KiB pages inside a large PostgreSQL
                    or VM disk image on CoW fragments extents heavily unless tuned (disabling data CoW via{' '}
                    <code>nodatacow</code> on Btrfs, or matching ZFS’s logical block size <code>recordsize=8k</code> to
                    PostgreSQL’s 8 KiB page size).
                  </li>
                  <li>
                    <strong>100%-full ENOSPC paradox:</strong> Because even <em>deleting</em> a file on a CoW tree must
                    allocate new tree nodes to record the deletion, ZFS/Btrfs reserve hidden slack metadata space so you
                    can still <code>rm</code> files on a full volume!
                  </li>
                </ol>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'BTRFS: The Linux B-Tree Filesystem',
              authors: 'Ohad Rodeh, Josef Bacik & Chris Mason',
              venue: 'ACM Transactions on Storage (TOS)',
              year: 2013,
            },
            {
              label: 'End-to-end Data Integrity for File Systems: A ZFS Case Study',
              authors: 'Yupu Zhang, Abhishek Rajimwale, Andrea C. Arpaci-Dusseau & Remzi H. Arpaci-Dusseau',
              venue: 'USENIX FAST',
              year: 2010,
            },
          ],
        },
        {
          id: 'lfs-and-f2fs',
          title: 'Log-Structured File Systems (SOSP 1991) & Linux F2FS for Modern Flash',
          subtitle: 'How Sprite LFS’s sequential log was reborn for NAND flash: F2FS’s NAT stops CoW wandering-tree cascades, while 6-stream hot/warm/cold heads align 1:1 with ZNS SSD zones.',
          tag: 'Flash Storage SOTA',
          takeaway: 'F2FS breaks CoW’s wandering-tree tax via its Node Address Table (NAT) and slashes flash GC via 6 hot/warm/cold append-only streams aligned to NVMe ZNS zones.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <F2fsNatMultiHeadSvg />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.6rem 0.8rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.25rem' }}>
                    Sprite LFS (Rosenblum &amp; Ousterhout, SOSP 1991)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    Buffered random writes into one sequential append-only log with an <code>imap</code> indirection map.
                    Its Achilles heel on HDDs was the <strong>Segment Cleaner</strong> (GC), whose live-block copying
                    spiked write amplification above ~80% utilization.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', padding: '0.6rem 0.8rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.25rem' }}>
                    Linux F2FS (Lee et al., USENIX FAST 2015) &amp; NVMe ZNS
                  </div>
                  <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    Designed specifically for flash: <strong>NAT</strong> maps node IDs (inodes/direct/indirect blocks) to
                    LBAs, while <strong>6 hot/warm/cold heads</strong> map 1:1 to append-only <strong>NVMe ZNS</strong>{' '}
                    zones — eliminating double &quot;log-on-log&quot; FTL garbage collection!
                  </p>
                </div>
              </div>
            </div>
          ),
          terms: ['LFS', 'Sprite LFS', 'imap', 'segment cleaner', 'F2FS', 'NAT', 'multi-head logging', 'FTL', 'write amplification', 'ZNS SSD', 'ZenFS'],
          notes: (
            <>
              <p>
                Rosenblum &amp; Ousterhout’s 1991 Sprite LFS struggled on spinning HDDs because sequential reads of
                previously randomly-written files fragmented across the log and segment cleaning fought foreground I/O.
                Two decades later, <strong>NAND Flash SSDs</strong> reversed those physics completely: random reads on
                flash have zero mechanical seek penalty, while flash hardware <em>physically forbids</em> in-place page
                overwrites!
              </p>
              <p>
                In F2FS, every metadata block — an <strong>inode block</strong>, a <strong>direct node block</strong>{' '}
                (holding data-block pointers), or an <strong>indirect node block</strong> — is called a{' '}
                <strong>node</strong> and addressed by a stable integer <code>node_id</code> rather than a physical LBA.
                The fixed-location <strong>Node Address Table (NAT)</strong> translates <code>node_id → physical LBA</code>.
                Updating a direct node appends the new node to the log and updates one NAT entry — breaking CoW’s
                ancestor-to-root wandering-tree cascade!
              </p>
              <Callout kind="research" title="Eliminating 'Log-on-Log' Write Amplification with ZNS SSDs & XRP (OSDI 2022)">
                When a log-structured application (RocksDB LSM-tree) runs on a log-structured filesystem (F2FS) atop a
                conventional SSD whose Flash Translation Layer (FTL) runs a <em>third</em> hidden log-structured GC,
                misaligned segment boundaries cause <strong>compounding write amplification</strong> (Yang et al.,
                USENIX INFLOW 2014). <strong>NVMe Zoned Namespaces (ZNS)</strong> remove the SSD’s internal remapping FTL
                and expose physical append-only flash zones directly to Linux F2FS — or to{' '}
                <strong>ZenFS</strong> (RocksDB’s direct ZNS storage plugin). Meanwhile,{' '}
                <strong>XRP (eXpress Resubmission Path, Zhong et al., OSDI 2022)</strong> pushes user-supplied{' '}
                <strong>eBPF index-traversal functions</strong> down into the NVMe interrupt/block driver so multi-hop
                B-tree/LSM point lookups resubmit the next NVMe read directly from Ring 0 — bypassing the VFS/syscall
                boundary to double throughput and halve tail latency!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Design and Implementation of a Log-Structured File System',
              authors: 'Mendel Rosenblum & John K. Ousterhout',
              venue: 'ACM SOSP',
              year: 1991,
            },
            {
              label: 'F2FS: A New File System for Flash Storage',
              authors: 'Changman Lee, Dongho Sim, Joo-Young Hwang & Sangyeun Cho',
              venue: 'USENIX FAST',
              year: 2015,
            },
            {
              label: 'Don’t Stack Your Log On My Log',
              authors: 'Jingpei Yang, Ned Plasson, Greg Gillis, Nisha Talagala & Swaminathan Sundararaman',
              venue: 'USENIX INFLOW',
              year: 2014,
            },
            {
              label: 'XRP: In-Kernel Storage Functions with eBPF',
              authors: 'Yuhong Zhong, Haoyu Li, Yu Jian Wu, Ioannis Zarkadas, Jeffrey Tao, Evan Mesterhazy, Michael Makris, Junfeng Yang, Amy Tai, Ryan Stutsman & Asaf Cidon',
              venue: 'USENIX OSDI',
              year: 2022,
            },
          ],
        },
        {
          id: 'cow-merkle-f2fs-check',
          title: 'Retrieval Check: Why ZFS / Btrfs Store Checksums in Parent Pointers',
          subtitle: 'Contrast end-to-end Merkle trees against per-sector disk CRCs on real enterprise failure modes.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A buggy storage controller (HBA) firmware experiences a misdirected write: when updating LBA 4200, it accidentally writes the valid new block (with a valid CRC) to LBA 4201, leaving LBA 4200 untouched with its old valid block and valid old CRC."
              prompt="Why does ZFS / Btrfs detect and self-heal this silent corruption on read, whereas traditional per-sector disk CRCs miss it completely?"
              options={[
                {
                  id: 'a',
                  label: 'ZFS/Btrfs embed each child block’s expected hash inside its PARENT block pointer (a Merkle tree); when reading LBA 4200, the stale block’s hash mismatches the parent’s expected hash, triggering automatic self-healing from mirror/RAID-Z',
                  detail: 'Separating the checksum from the data block catches both phantom writes and misdirected writes',
                },
                {
                  id: 'b',
                  label: 'ZFS stores two identical copies of the CRC inside the same 4 KiB data sector so one always survives',
                  detail: 'Self-checksummed sectors detect phantom writes automatically',
                },
                {
                  id: 'c',
                  label: 'ZFS forces synchronous fsck scans on every read() syscall to verify all block bitmaps',
                  detail: 'Bitmap checks detect misdirected controller writes',
                },
                {
                  id: 'd',
                  label: 'ZFS disables SSD write caching entirely so firmware bugs cannot reorder LBAs',
                  detail: 'Disabling write caches prevents misdirected writes in HBA firmware',
                },
              ]}
              correctId="a"
              explanation="When a checksum lives inside the same sector as its data, both a phantom write (old data + old CRC still intact!) and a misdirected write (wrong block + its own valid CRC!) pass validation silently. By storing every block’s checksum inside its PARENT pointer up to the Uberblock (a Merkle tree), ZFS and Btrfs verify that the drive returned the exact version of the exact block the parent expects — catching bit rot, phantom writes, and misdirected writes alike."
            />
          ),
          terms: ['Merkle tree', 'parent checksum', 'phantom write', 'misdirected write', 'ZFS', 'RAID-Z'],
          notes: (
            <p>
              This architectural insight (Zhang et al., USENIX FAST 2010) is why ZFS combines volume management (RAID-Z)
              and the filesystem into one stack: only the filesystem knows the expected Merkle hash of every block and
              can command the mirror/parity layer to fetch and rewrite the good copy automatically.
            </p>
          ),
        },
      ],
    },
  ],
};
