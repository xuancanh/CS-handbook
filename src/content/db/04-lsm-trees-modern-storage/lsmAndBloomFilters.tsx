import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function BTreeWriteBottleneckGraphic() {
  return (
    <svg
      viewBox="0 0 860 225"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="B+Tree random write bottleneck showing a 100-byte update forcing a full 16 KiB page rewrite and random I/O"
    >
      <defs>
        <marker id="lsmArrRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="lsmArrBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Incoming random small update */}
      <rect x="14" y="28" width="176" height="168" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="102" y="52" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        OLTP (Online Tx) Writes
      </text>
      {[
        { y: 68, txt: 'UPDATE k=9041 (100 B)' },
        { y: 102, txt: 'INSERT k=1182 (100 B)' },
        { y: 136, txt: 'UPDATE k=5509 (100 B)' },
      ].map((op) => (
        <g key={op.txt}>
          <rect x="26" y={op.y} width="152" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x="102" y={op.y + 17} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent)">
            {op.txt}
          </text>
        </g>
      ))}
      <text x="102" y="182" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Random keys (UUIDs, hashes)
      </text>

      {/* Arrow to B+Tree */}
      <path d="M 190 112 L 236 112" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#lsmArrBlue)" />

      {/* Center: B+Tree Leaf Pages in Buffer Pool -> Disk */}
      <rect x="242" y="16" width="328" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="406" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        B+Tree In-Place Page Updates (Ch. 4)
      </text>

      {/* Root & Internal */}
      <rect x="346" y="48" width="120" height="24" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="406" y="64" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Root / Internal
      </text>
      <path d="M 378 72 L 300 98" stroke="var(--border-strong)" strokeWidth="1.5" />
      <path d="M 406 72 L 406 98" stroke="var(--border-strong)" strokeWidth="1.5" />
      <path d="M 434 72 L 512 98" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Three scattered 16 KiB Leaf Pages (spaced with clean 14px gaps) */}
      {[
        { x: 254, label: 'Leaf #14', key: 'k=1182', bytes: '16 KiB' },
        { x: 360, label: 'Leaf #892', key: 'k=5509', bytes: '16 KiB' },
        { x: 466, label: 'Leaf #4012', key: 'k=9041', bytes: '16 KiB' },
      ].map((leaf) => (
        <g key={leaf.label}>
          <rect x={leaf.x} y="100" width="92" height="66" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
          <text x={leaf.x + 46} y="117" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
            {leaf.label}
          </text>
          {/* Tiny 100-byte slice inside huge 16 KiB page */}
          <rect x={leaf.x + 7} y="124" width="78" height="12" rx="3" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <rect x={leaf.x + 33} y="124" width="12" height="12" rx="2" fill="var(--danger)" />
          <text x={leaf.x + 46} y="150" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
            DIRTY: {leaf.bytes}
          </text>
          <text x={leaf.x + 46} y="161" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            ({leaf.key}: 100 B)
          </text>
        </g>
      ))}

      <text x="406" y="186" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        300 B logical update ⇒ 48 KiB written (160× Write Amp / WA!)
      </text>
      <text x="406" y="201" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Plus page splits + read-modify-write if leaf is evicted from Buffer Pool
      </text>

      {/* Arrow to Hardware Consequences */}
      <path d="M 570 112 L 614 112" fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#lsmArrRed)" />

      {/* Right: Storage Costs */}
      <rect x="620" y="28" width="226" height="168" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="733" y="52" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Hardware Penalties
      </text>
      <text x="634" y="76" fontSize="9.5" fontWeight="700" fill="var(--text)">
        1. Random I/O Cliff
      </text>
      <text x="634" y="91" fontSize="8.6" fill="var(--text-secondary)">
        HDD: ~150 IOPS (IO/s) vs 200 MB/s seq.
      </text>
      <text x="634" y="112" fontSize="9.4" fontWeight="700" fill="var(--text)">
        2. SSD Garbage Collection (GC)
      </text>
      <text x="634" y="126" fontSize="8.3" fill="var(--text-secondary)">
        NAND writes 4 KiB pages, erases MB
      </text>
      <text x="634" y="138" fontSize="8.3" fill="var(--text-secondary)">
        blocks ⇒ Flash Translation Layer (FTL)
      </text>
      <text x="634" y="150" fontSize="8.3" fill="var(--text-secondary)">
        copies live pages (GC) on overwrites.
      </text>
      <text x="634" y="172" fontSize="9.4" fontWeight="700" fill="var(--text)">
        3. Page Fragmentation
      </text>
      <text x="634" y="186" fontSize="8.5" fill="var(--text-secondary)">
        Random inserts leave leaves ~69% full.
      </text>
    </svg>
  );
}

function AppendOnlyInsightSvg() {
  return (
    <svg
      viewBox="0 0 860 280"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="The Append-Only Insight showing random writes buffered and sorted in RAM then flushed sequentially as an immutable run"
    >
      <defs>
        <marker id="appArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="appArrAcc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Step 1: Random Arrivals */}
      <rect x="16" y="24" width="194" height="170" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="113" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. Random Writes Arrive
      </text>
      {[
        { y: 64, k: 'k=89 → "fox"', tone: 'var(--accent)' },
        { y: 94, k: 'k=12 → "cat"', tone: 'var(--accent)' },
        { y: 124, k: 'k=45 → "owl"', tone: 'var(--accent)' },
        { y: 154, k: 'k=12 → "dog"', tone: 'var(--warn)' },
      ].map((r) => (
        <g key={r.y}>
          <rect x="30" y={r.y} width="166" height="23" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x="113" y={r.y + 15} textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="600" fill={r.tone}>
            {r.k}
          </text>
        </g>
      ))}

      <path d="M 210 108 L 254 108" fill="none" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#appArrAcc)" />

      {/* Step 2: Buffer & Sort in RAM */}
      <rect x="260" y="24" width="236" height="170" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="378" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        2. Buffer &amp; Sort in RAM
      </text>
      <text x="378" y="64" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Overwrite duplicate k=12 in memory!
      </text>

      {[
        { y: 78, txt: 'k=12 → "dog"  (coalesced!)' },
        { y: 108, txt: 'k=45 → "owl"' },
        { y: 138, txt: 'k=89 → "fox"' },
      ].map((r) => (
        <g key={r.y}>
          <rect x="278" y={r.y} width="200" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
          <text x="378" y={r.y + 16} textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text)">
            {r.txt}
          </text>
        </g>
      ))}
      <text x="378" y="182" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
        Zero random disk reads or writes!
      </text>

      <path d="M 496 108 L 542 108" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#appArrOk)" />
      <text x="519" y="98" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Flush
      </text>

      {/* Step 3: Sequential Immutable Disk Write */}
      <rect x="548" y="24" width="296" height="170" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="696" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        3. One Sequential Contiguous Write
      </text>
      <text x="696" y="64" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Immutable sorted file (e.g., 64 MiB chunk)
      </text>

      {/* Contiguous block strip */}
      <rect x="566" y="82" width="260" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="652" y1="82" x2="652" y2="126" stroke="var(--ok-border)" strokeWidth="1.2" />
      <line x1="738" y1="82" x2="738" y2="126" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="609" y="108" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        k=12:"dog"
      </text>
      <text x="695" y="108" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        k=45:"owl"
      </text>
      <text x="782" y="108" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        k=89:"fox"
      </text>

      <text x="696" y="148" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        100% Packed Pages · Zero Seeks · SSD-Aligned
      </text>
      <text x="696" y="166" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        No 69%-full leaf fragmentation; matches multi-MB
      </text>
      <text x="696" y="180" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        NVMe flash erase blocks cleanly.
      </text>

      {/* Bottom Trade-off Callout Bar */}
      <rect x="16" y="212" width="828" height="52" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="430" y="233" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        THE CORE LSM-TREE (LOG-STRUCTURED MERGE-TREE) INSIGHT (O&apos;Neil et al., 1996): NEVER MODIFY IN PLACE
      </text>
      <text x="430" y="252" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Instead of patching old pages in place, append sorted batches sequentially — then merge &amp; deduplicate files asynchronously in the background.
      </text>
    </svg>
  );
}

function LsmArchitectureGraphic() {
  return (
    <svg
      viewBox="0 0 860 318"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="LSM-Tree architecture: client writes to Write-Ahead Log (WAL) and RAM MemTable, freezes into Immutable MemTable, flushes sequentially to L0 SSTables, and compacts into L1 and L2"
    >
      <defs>
        <marker id="archArrAcc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="archArrWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="archArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="archArrPurp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* RAM Zone */}
      <rect x="14" y="10" width="832" height="104" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="10" fontWeight="700" fill="var(--accent)" letterSpacing="0.04em">
        VOLATILE MEMORY (RAM)
      </text>

      {/* Client Write */}
      <rect x="28" y="42" width="136" height="58" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="96" y="66" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Put(k, v)
      </text>
      <text x="96" y="84" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Step 1: WAL + Insert
      </text>

      {/* Arrow Client -> MemTable */}
      <path d="M 164 71 L 214 71" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#archArrAcc)" />

      {/* Active MemTable */}
      <rect x="220" y="38" width="236" height="66" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="338" y="57" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Active MemTable (In-Memory Table)
      </text>
      <text x="338" y="74" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        SkipList (Express-Lane Sorted List)
      </text>
      <text x="338" y="92" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        e.g., 64 MiB · O(log M) insert &amp; lookup
      </text>

      {/* Freeze Arrow */}
      <path d="M 456 71 L 520 71" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#archArrAcc)" />
      <text x="488" y="62" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">
        Full →
      </text>
      <text x="488" y="84" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Freeze
      </text>

      {/* Immutable MemTable */}
      <rect x="526" y="38" width="218" height="66" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="5 3" />
      <text x="635" y="57" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        Immutable MemTable
      </text>
      <text x="635" y="74" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Read-only snapshot in RAM
      </text>
      <text x="635" y="92" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Awaiting background flush
      </text>

      {/* Disk Zone */}
      <rect x="14" y="128" width="832" height="180" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="148" fontSize="9.8" fontWeight="700" fill="var(--text-muted)" letterSpacing="0.03em">
        PERSISTENT STORAGE (NVMe SSD / DISK) · SSTables (Sorted String Tables)
      </text>

      {/* Crash Log / WAL (Left) */}
      <path d="M 96 100 L 96 156" fill="none" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#archArrWarn)" />
      <rect x="28" y="160" width="154" height="132" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="105" y="180" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Write-Ahead Log
      </text>
      <text x="105" y="195" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        (WAL / Crash Log)
      </text>
      <text x="105" y="218" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        [k=89,"fox"]
      </text>
      <text x="105" y="233" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        [k=12,"dog"]
      </text>
      <text x="105" y="248" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        [k=42, †]
      </text>
      <text x="105" y="271" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Replayed only on crash;
      </text>
      <text x="105" y="283" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        deleted after flush!
      </text>

      {/* Sequential Flush Arrow: Immutable MemTable -> L0 */}
      <path d="M 635 104 L 635 154" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#archArrOk)" />
      <text x="720" y="142" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Sequential Flush (Immutable)
      </text>

      {/* L0 SSTables (Overlapping) */}
      <rect x="206" y="158" width="624" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="220" y="182" fontSize="10" fontWeight="700" fill="var(--warn)">
        L0 (Overlapping)
      </text>
      {[
        { x: 350, label: 'SST-6 [k15..k70]' },
        { x: 500, label: 'SST-5 [k10..k65]' },
        { x: 650, label: 'SST-4 [k08..k82]' },
      ].map((s) => (
        <g key={s.label}>
          <rect x={s.x} y="165" width="140" height="26" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
          <text x={s.x + 70} y="182" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text)">
            {s.label}
          </text>
        </g>
      ))}

      {/* Compaction Arrow L0 -> L1 */}
      <path d="M 515 198 L 515 212" fill="none" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#archArrPurp)" />
      <text x="618" y="209" fontSize="8.2" fontWeight="700" fill="var(--purple)">
        Background Merge-Sort (Compaction)
      </text>

      {/* L1 SSTables (Disjoint) */}
      <rect x="206" y="213" width="624" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="220" y="236" fontSize="10" fontWeight="700" fill="var(--purple)">
        L1 (Disjoint)
      </text>
      {[
        { x: 350, label: 'SST-3 [k01..k35]' },
        { x: 500, label: 'SST-2 [k36..k68]' },
        { x: 650, label: 'SST-1 [k69..k99]' },
      ].map((s) => (
        <g key={s.label}>
          <rect x={s.x} y="219" width="140" height="26" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
          <text x={s.x + 70} y="236" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text)">
            {s.label}
          </text>
        </g>
      ))}

      {/* L2 SSTables (10x Larger Disjoint) */}
      <rect x="206" y="259" width="624" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="220" y="282" fontSize="10" fontWeight="700" fill="var(--teal)">
        L2 (10× Larger)
      </text>
      {[
        { x: 350, w: 108, label: '[k01..k24]' },
        { x: 466, w: 108, label: '[k25..k49]' },
        { x: 582, w: 108, label: '[k50..k74]' },
        { x: 698, w: 108, label: '[k75..k99]' },
      ].map((s) => (
        <g key={s.label}>
          <rect x={s.x} y="265" width={s.w} height="26" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
          <text x={s.x + s.w / 2} y="282" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text)">
            {s.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SstableAnatomySvg() {
  return (
    <svg
      viewBox="0 0 860 318"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="On-disk anatomy of an SSTable showing Data Blocks with prefix compression and restart points, Probabilistic Filter Block, Sparse Index Block, and Fixed-Size Footer"
    >
      <defs>
        <marker id="sstArrBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sstArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Title Strip */}
      <text x="20" y="22" fontSize="11" fontWeight="700" fill="var(--text)">
        Immutable SSTable File Layout (e.g., 64 MiB RocksDB / LevelDB BlockBasedTable)
      </text>

      {/* Main Horizontal File Bar */}
      {/* Data Blocks */}
      <rect x="20" y="34" width="440" height="106" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="240" y="51" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        DATA BLOCKS (4–16 KiB each · Sorted KV Pairs + Prefix Compression)
      </text>
      {[
        { x: 32, title: 'Block 0', range: 'k01 .. k28', off: 'off: 0' },
        { x: 174, title: 'Block 1', range: 'k29 .. k61', off: 'off: 4096' },
        { x: 316, title: 'Block 2', range: 'k62 .. k98', off: 'off: 8192' },
      ].map((b) => (
        <g key={b.title}>
          <rect x={b.x} y="58" width="132" height="46" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
          <text x={b.x + 66} y="73" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
            {b.title}
          </text>
          <text x={b.x + 66} y="87" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
            {b.range}
          </text>
          <text x={b.x + 66} y="99" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">
            {b.off}
          </text>
        </g>
      ))}
      {/* Prefix compression + restart point mini-diagram inside Data Blocks */}
      <rect x="32" y="110" width="416" height="23" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="240" y="125" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        <tspan fontWeight="700" fill="var(--ok)">Restart[0]:</tspan> &quot;user:42:a&quot; → <tspan fill="var(--text-muted)">(shared=8,&quot;b&quot;)</tspan> → <tspan fontWeight="700" fill="var(--ok)">Restart[1]:</tspan> &quot;user:43:a&quot;
      </text>

      {/* Filter Block */}
      <rect x="468" y="34" width="128" height="106" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="532" y="58" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">
        FILTER BLOCK
      </text>
      <text x="532" y="79" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Probabilistic
      </text>
      <text x="532" y="94" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Bloom Filter
      </text>
      <text x="532" y="110" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        (derived in §5.1.2)
      </text>
      <text x="532" y="128" textAnchor="middle" fontSize="8.2" fontWeight="600" fill="var(--teal)">
        Pinned in RAM
      </text>

      {/* Sparse Index Block */}
      <rect x="604" y="34" width="150" height="106" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="679" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        SPARSE INDEX
      </text>
      <text x="679" y="76" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        k28 → Block 0 (0)
      </text>
      <text x="679" y="92" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        k61 → Block 1 (4096)
      </text>
      <text x="679" y="108" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        k98 → Block 2 (8192)
      </text>
      <text x="679" y="128" textAnchor="middle" fontSize="8" fontWeight="600" fill="var(--accent)">
        Pinned in RAM
      </text>

      {/* Footer */}
      <rect x="762" y="34" width="78" height="106" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="801" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        FOOTER
      </text>
      <text x="801" y="86" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        48 B fixed
      </text>
      <text x="801" y="103" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Index &amp; Filter
      </text>
      <text x="801" y="116" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        offsets+magic
      </text>

      {/* Curved pointer from Sparse Index -> Block 1 */}
      <path
        d="M 679 140 C 679 178, 240 178, 240 144"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeDasharray="5 3"
        markerEnd="url(#sstArrBlue)"
      />
      <rect x="378" y="159" width="212" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="484" y="174" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Get(k45): Binary search → Block 1!
      </text>

      {/* Bottom: 3-Step Lookup Pipeline */}
      <rect x="20" y="198" width="260" height="106" rx="8" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.4" />
      <text x="34" y="220" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        Step 1: Check Filter Block (RAM)
      </text>
      <text x="34" y="240" fontSize="8.9" fill="var(--text-secondary)">
        Ask the in-memory filter (§5.1.2) if
      </text>
      <text x="34" y="255" fontSize="8.9" fill="var(--text-secondary)">
        k45 can possibly exist in this SSTable.
      </text>
      <text x="34" y="278" fontSize="8.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
        Most misses stop here (0 disk I/O)!
      </text>

      <path d="M 280 251 L 302 251" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sstArrBlue)" />

      <rect x="306" y="198" width="256" height="106" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="320" y="220" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Step 2: Binary Search Sparse Index
      </text>
      <text x="320" y="240" fontSize="8.9" fill="var(--text-secondary)">
        1 index entry per 4 KiB Data Block
      </text>
      <text x="320" y="255" fontSize="8.9" fill="var(--text-secondary)">
        (tiny: ~0.5% of file size, cached in RAM).
      </text>
      <text x="320" y="278" fontSize="8.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        k28 &lt; k45 ≤ k61 ⇒ offset 4096
      </text>

      <path d="M 562 251 L 584 251" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#sstArrOk)" />

      <rect x="588" y="198" width="252" height="106" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="602" y="220" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Step 3: Single 4 KiB Disk Read
      </text>
      <text x="602" y="240" fontSize="8.9" fill="var(--text-secondary)">
        Fetch only Block 1 (4 KiB), decompress,
      </text>
      <text x="602" y="255" fontSize="8.9" fill="var(--text-secondary)">
        and binary search restart points in RAM.
      </text>
      <text x="602" y="278" fontSize="8.9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Exactly 1 disk read per matching SST!
      </text>
    </svg>
  );
}

function PointLookupTombstonesSvg() {
  return (
    <svg
      viewBox="0 0 860 338"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Point lookup search order from newest MemTable through L0, L1, and L2 showing concrete read traces and how a Delete Tombstone overrides older SSTable values"
    >
      <defs>
        <marker id="tombArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left vertical timeline: Search Order Newest -> Oldest */}
      <rect x="18" y="20" width="96" height="258" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="66" y="44" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        SEARCH
      </text>
      <text x="66" y="59" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        ORDER
      </text>
      <text x="66" y="84" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        NEWEST
      </text>
      <path d="M 66 94 L 66 236" fill="none" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#tombArr)" />
      <text x="66" y="258" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text-muted)">
        OLDEST
      </text>

      {/* Tier 1: MemTable */}
      <rect x="132" y="20" width="440" height="52" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="148" y="42" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        1. MemTable (RAM)
      </text>
      <text x="148" y="60" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        k=25:"v2"  ·  k=42:† (TOMBSTONE)
      </text>
      <rect x="444" y="32" width="116" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="502" y="50" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        STOP! Deleted
      </text>

      {/* Tier 2: L0 Overlapping */}
      <rect x="132" y="88" width="440" height="58" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="148" y="108" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        2. L0 SSTables (Check ALL overlapping files newest → oldest!)
      </text>
      <rect x="144" y="115" width="204" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="246" y="131" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        SST-6 (new): k=42:"v2", k=70:"v8"
      </text>
      <rect x="356" y="115" width="202" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="457" y="131" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        SST-5 (old): k=10, k=42:"v1"
      </text>

      {/* Tier 3: L1 Disjoint */}
      <rect x="132" y="162" width="440" height="50" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="148" y="182" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        3. L1 SSTables (Disjoint key ranges ⇒ check AT MOST 1 file)
      </text>
      <text x="148" y="200" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        SST-3 [k01..k40] (skip)   ·   SST-4 [k41..k99]: k=80:"z8"
      </text>

      {/* Tier 4: L2 Disjoint */}
      <rect x="132" y="228" width="440" height="50" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="148" y="248" fontSize="10.2" fontWeight="700" fill="var(--teal)">
        4. L2 SSTables (Bottommost level — stale k=42:"v0" still sits here!)
      </text>
      <text x="148" y="266" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        SST-1 [k01..k50]: k=05, k=42:"v0" (shadowed!)   ·   SST-2 [k51..k99]
      </text>

      {/* Right Column: Delete Semantics Box */}
      <rect x="592" y="20" width="250" height="258" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="717" y="46" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Why Deletes Write a Tombstone (†)
      </text>
      <text x="608" y="74" fontSize="9.2" fontWeight="700" fill="var(--text)">
        1. SSTables Are Immutable
      </text>
      <text x="608" y="90" fontSize="8.8" fill="var(--text-secondary)">
        You cannot open SST-1 in L2 and
      </text>
      <text x="608" y="104" fontSize="8.8" fill="var(--text-secondary)">
        erase k=42 in place (that would
      </text>
      <text x="608" y="118" fontSize="8.8" fill="var(--text-secondary)">
        bring back random disk writes!).
      </text>

      <text x="608" y="144" fontSize="9.2" fontWeight="700" fill="var(--text)">
        2. Deletion = Append Marker
      </text>
      <text x="608" y="160" fontSize="8.8" fill="var(--text-secondary)">
        Delete(k42) writes a tagged record
      </text>
      <text x="608" y="174" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        (k42, seq=99, TYPE_DELETION †)
      </text>
      <text x="608" y="188" fontSize="8.4" fill="var(--text-secondary)">
        with monotonic write seq into RAM.
      </text>

      <text x="608" y="214" fontSize="9.2" fontWeight="700" fill="var(--text)">
        3. Safe Tombstone Reclaim Rule
      </text>
      <text x="608" y="230" fontSize="8.8" fill="var(--text-secondary)">
        Compaction may ONLY drop † at the
      </text>
      <text x="608" y="244" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        bottommost level (L2)
      </text>
      <text x="608" y="258" fontSize="8.8" fill="var(--text-secondary)">
        — otherwise old k=42:&quot;v0&quot; resurrects!
      </text>

      {/* Bottom Concrete Write + Lookup Trace Bar */}
      <rect x="18" y="290" width="824" height="38" rx="7" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="430" y="306" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Concrete Trace: Put(k=25,&quot;v2&quot;) → WAL+MemTable  |  Get(k=25) → MemTable HIT (0 I/O)  |  Get(k=70) → MemTable miss → L0/SST-6 HIT
      </text>
      <text x="430" y="321" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Get(k=80) → MemTable miss → L0 miss → L1/SST-3 skip → L1/SST-4 HIT (&quot;z8&quot;)  |  Get(k=42) → MemTable † (STOP, ignores L0/L2!)
      </text>
    </svg>
  );
}

function RangeScanAndManifestVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <BitField
        title="InternalKey Binary Format (RocksDB / LevelDB)"
        wordWidthLabel="var bytes + 64-bit trailer"
        defaultSelectedId="seq"
        segments={[
          {
            id: 'user-key',
            bits: '0..L-1',
            name: 'user_key (ASC)',
            value: '"k42"',
            widthWeight: 3,
            tone: 'accent',
            description:
              'Arbitrary byte string sorted lexicographically ascending (memcmp). Keeps all versions of the same user key physically adjacent inside MemTables and SSTables.',
            hardwareEffect:
              'Enables binary search and prefix compression across sorted Data Blocks.',
          },
          {
            id: 'seq',
            bits: '63:8 (56b)',
            name: 'seq_num (DESC)',
            value: '99 → 17 → 2',
            widthWeight: 3,
            tone: 'purple',
            description:
              'Monotonic 56-bit write sequence counter sorted DESCENDING (newest first!). Seeking to (user_key, snapshot_seq) lands immediately on the newest visible version for that snapshot.',
            hardwareEffect:
              'Powers both Point Get shadowing and MVCC (Multi-Version Concurrency Control) read snapshots without extra pointers.',
          },
          {
            id: 'type',
            bits: '7:0 (8b)',
            name: 'ValueType',
            value: '0x00=† | 0x01=Put',
            widthWeight: 2,
            tone: 'danger',
            description:
              'Distinguishes a live Put (0x01) from a Delete Tombstone (0x00) or Merge operand so iterators know whether to return a value or suppress older versions.',
            hardwareEffect:
              'Packed into the low byte of the 8-byte trailer alongside seq_num: (seq << 8) | type.',
          },
        ]}
      />

      <svg
        viewBox="0 0 860 218"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        role="img"
        aria-label="LSM Range Scan Min-Heap Merging Iterator on the left and 4-step Atomic Crash-Safe MANIFEST Compaction Commit on the right"
      >
        <defs>
          <marker id="rngArrAcc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
          <marker id="rngArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
        </defs>

        {/* Left Panel: Merging Iterator (Min-Heap) */}
        <rect x="10" y="6" width="430" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
        <text x="24" y="26" fontSize="10.4" fontWeight="700" fill="var(--accent)">
          1. Range Scan: Merging Iterator (Min-Heap)
        </text>
        <text x="24" y="41" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          Seek(&quot;k20&quot;) .. &quot;k50&quot; opens 1 cursor per overlapping run:
        </text>

        {/* Source iterators */}
        {[
          { y: 50, lbl: 'MemTable', head: 'k25:v2 (s=19)', tone: 'var(--accent-soft)', bd: 'var(--accent)' },
          { y: 80, lbl: 'L0 SST-6', head: 'k42:†  (s=17)', tone: 'var(--warn-soft)', bd: 'var(--warn)' },
          { y: 110, lbl: 'L1 SST-3', head: 'k25:v1 (s=8)', tone: 'var(--purple-soft)', bd: 'var(--purple)' },
          { y: 140, lbl: 'L2 SST-1', head: 'k42:old (s=2)', tone: 'var(--teal-soft)', bd: 'var(--teal)' },
        ].map((it) => (
          <g key={it.lbl}>
            <rect x="24" y={it.y} width="172" height="23" rx="4" fill={it.tone} stroke={it.bd} />
            <text x="32" y={it.y + 15} fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
              {it.lbl}: {it.head}
            </text>
            <path d={`M 196 ${it.y + 11} L 230 105`} fill="none" stroke="var(--accent)" strokeWidth="1.3" />
          </g>
        ))}

        {/* Min-Heap Box */}
        <rect x="232" y="62" width="194" height="86" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
        <text x="329" y="80" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">
          Min-Heap Merge
        </text>
        <text x="329" y="94" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          Order: (user_key ASC, seq DESC)
        </text>
        <text x="244" y="112" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
          ✓ Emit k25:v2 (skip k25:v1!)
        </text>
        <text x="244" y="128" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
          ✗ Drop k42:† &amp; k42:old
        </text>
        <text x="244" y="142" fontSize="8.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
          ✓ Emit k48:z4
        </text>

        <text x="24" y="182" fontSize="8.3" fill="var(--text-secondary)">
          Cost: O(k log F) across F overlapping runs — explains why
        </text>
        <text x="24" y="196" fontSize="8.3" fill="var(--text-secondary)">
          unfiltered LSM range scans do more work than B+Tree leaf scans!
        </text>

        {/* Right Panel: Atomic Crash-Safe Compaction (MANIFEST) */}
        <rect x="454" y="6" width="396" height="206" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
        <text x="468" y="26" fontSize="10.4" fontWeight="700" fill="var(--ok)">
          2. Atomic Crash-Safe Compaction (MANIFEST Log)
        </text>
        <text x="468" y="41" fontSize="8.4" fill="var(--text-muted)">
          What if power fails mid-compaction? Never corrupt the live file set:
        </text>

        {[
          { y: 50, n: 'Step 1', txt: 'Write & fsync() new SSTables + parent directory', tone: 'var(--bg-elevated)', bd: 'var(--border-strong)', col: 'var(--text)' },
          { y: 88, n: 'Step 2', txt: 'Append & fsync() atomic VersionEdit (+new, −old) to MANIFEST', tone: 'var(--ok-soft)', bd: 'var(--ok)', col: 'var(--ok)' },
          { y: 126, n: 'Step 3', txt: 'Swap live Version pointer in RAM (new readers see new SSTs)', tone: 'var(--accent-soft)', bd: 'var(--accent-border)', col: 'var(--accent)' },
          { y: 164, n: 'Step 4', txt: 'unlink() old SSTs ONLY after active snapshots drop refcounts', tone: 'var(--purple-soft)', bd: 'var(--purple-border)', col: 'var(--purple)' },
        ].map((s, idx) => (
          <g key={s.n}>
            <rect x="468" y={s.y} width="368" height="30" rx="5" fill={s.tone} stroke={s.bd} strokeWidth={idx === 1 ? '1.7' : '1.2'} />
            <text x="478" y={s.y + 19} fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill={s.col}>
              {s.n}:
            </text>
            <text x="520" y={s.y + 19} fontSize="8.3" fill="var(--text)">
              {s.txt}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function BloomFilterWorkedSvg() {
  const bits = [0, 1, 0, 1, 1, 0, 1, 0]; // 8-bit (1-byte) filter after "apple" (1,6) and "mango" (3,4)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      <svg
        viewBox="0 0 860 250"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        role="img"
        aria-label="Worked 8-bit Bloom filter showing zero false negatives for peach and a false positive collision for grape"
      >
        {/* Top: Inserted Keys */}
        <rect x="18" y="10" width="404" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
        <text x="32" y="30" fontSize="10" fontWeight="700" fill="var(--accent)">
          INSERTED INTO 8-BIT FILTER (m = 8 bits / 1 B, k = 2 hashes)
        </text>
        <text x="32" y="51" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
          &quot;apple&quot; → h₁=1, h₂=6     ·     &quot;mango&quot; → h₁=3, h₂=4
        </text>

        <rect x="438" y="10" width="404" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <text x="452" y="30" fontSize="9.6" fontWeight="700" fill="var(--text)">
          GOLDEN INVARIANT · False-Positive Rate (FPR) vs. 0% FN
        </text>
        <text x="452" y="51" fontSize="9.4" fill="var(--text-secondary)">
          Any bit = 0 ⇒ <tspan fontWeight="700" fill="var(--ok)">100% ABSENT (0% FN)</tspan>  |  All bits = 1 ⇒ <tspan fontWeight="700" fill="var(--warn)">MAYBE PRESENT</tspan>
        </text>

        {/* Middle: 8-bit Array */}
        {bits.map((val, idx) => {
          const x = 116 + idx * 80;
          const isPeachZero = idx === 5;
          const isGrapeHit = idx === 3 || idx === 6;
          return (
            <g key={idx}>
              <text x={x + 32} y="92" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                bit {idx}
              </text>
              <rect
                x={x}
                y="98"
                width="64"
                height="40"
                rx="6"
                fill={
                  isPeachZero
                    ? 'var(--teal-soft)'
                    : isGrapeHit
                    ? 'var(--danger-soft)'
                    : val
                    ? 'var(--accent-soft)'
                    : 'var(--bg-elevated)'
                }
                stroke={
                  isPeachZero
                    ? 'var(--teal)'
                    : isGrapeHit
                    ? 'var(--danger)'
                    : val
                    ? 'var(--accent)'
                    : 'var(--border-strong)'
                }
                strokeWidth={isPeachZero || isGrapeHit ? '2.2' : '1.4'}
              />
              <text
                x={x + 32}
                y="124"
                textAnchor="middle"
                fontSize="14"
                fontFamily="var(--font-mono)"
                fontWeight="700"
                fill={val ? 'var(--text)' : 'var(--text-faint)'}
              >
                {val}
              </text>
            </g>
          );
        })}

        {/* Bottom Left: True Negative ("peach") */}
        <rect x="18" y="158" width="404" height="82" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
        <text x="34" y="179" fontSize="10.5" fontWeight="700" fill="var(--teal)">
          Query 1: Get(&quot;peach&quot;) → h₁=1 (bit=1), h₂=5 (bit=0)
        </text>
        <text x="34" y="200" fontSize="9.3" fill="var(--text)">
          Bit 5 is <tspan fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">0</tspan> ⇒ &quot;peach&quot; was NEVER inserted into this SSTable!
        </text>
        <text x="34" y="222" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--teal)">
          RESULT: SKIP ENTIRE SSTABLE (0 DISK I/O · GUARANTEED SAFE)
        </text>

        {/* Bottom Right: False Positive ("grape") */}
        <rect x="438" y="158" width="404" height="82" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
        <text x="454" y="179" fontSize="10.5" fontWeight="700" fill="var(--danger)">
          Query 2: Get(&quot;grape&quot;) → h₁=3 (bit=1), h₂=6 (bit=1)
        </text>
        <text x="454" y="200" fontSize="9.3" fill="var(--text)">
          Bits 3 (&quot;mango&quot;) &amp; 6 (&quot;apple&quot;) collided ⇒ Filter says &quot;Maybe!&quot;
        </text>
        <text x="454" y="222" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
          RESULT: FALSE POSITIVE → +1 WASTED DISK READ (STILL CORRECT!)
        </text>
      </svg>
    </div>
  );
}

function PrefixBloomSvg() {
  return (
    <svg
      viewBox="0 0 410 132"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Prefix Bloom Filter hashing composite key prefix user:42 so Seek(user:42:) skips SSTables without matching records"
    >
      <defs>
        <marker id="pmrArrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>
      <text x="6" y="16" fontSize="9.2" fill="var(--text-muted)">
        Full-key Bloom fails on Seek(&quot;user:42:&quot;) because suffix is unknown.
      </text>
      <rect x="6" y="28" width="128" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="70" y="46" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        user:42
      </text>
      <rect x="134" y="28" width="108" height="28" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="188" y="46" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        :msg:09
      </text>
      <path d="M 70 56 L 70 76 L 138 76" fill="none" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#pmrArrOk)" />
      <rect x="142" y="64" width="260" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="272" y="81" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Hash(&quot;user:42&quot;) → SSTable Prefix Filter
      </text>
      <text x="6" y="114" fontSize="8.9" fill="var(--text-secondary)">
        Seek(&quot;user:42:&quot;) skips every SSTable holding zero rows for user:42!
      </text>
    </svg>
  );
}

function RibbonFilterSvg() {
  return (
    <svg
      viewBox="0 0 412 132"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Ribbon Filter vs Bloom Filter bit budget comparison showing ~7.0 bits per key versus 9.58 bits per key and 6.64 info-theoretic minimum"
    >
      <text x="6" y="16" fontSize="8.8" fill="var(--text-muted)">
        Solves banded Galois Field GF(2) mod-2 XOR system (w=64–128b) at build!
      </text>
      {[
        { y: 28, lbl: 'Standard Bloom', w: 178, val: '9.58 ≈ 10.0 BPE', fill: 'var(--accent)' },
        { y: 55, lbl: 'RocksDB Ribbon', w: 126, val: '~7.0 BPE (−27–30%!)', fill: 'var(--purple)' },
        { y: 82, lbl: 'Info-Theory Min', w: 118, val: 'log₂(1/0.01) = 6.64 BPE', fill: 'var(--teal)' },
      ].map((bar) => (
        <g key={bar.lbl}>
          <text x="6" y={bar.y + 13} fontSize="8.8" fontWeight="700" fill="var(--text)">
            {bar.lbl}
          </text>
          <rect x="104" y={bar.y + 2} width={bar.w} height="15" rx="3" fill={bar.fill} />
          <text x={110 + bar.w} y={bar.y + 13} fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
            {bar.val}
          </text>
        </g>
      ))}
      <text x="6" y="116" fontSize="8.7" fill="var(--text-secondary)">
        Hybrid: fast Bloom on churning L0–L2; compact Ribbon on cold deep levels.
      </text>
    </svg>
  );
}

export const lsmAndBloomFiltersTopic: Topic = {
  id: 'lsm-and-bloom-filters',
  number: '5.1',
  title: 'LSM-Tree Architecture & Bloom Filters',
  summary:
    'Why B+Tree in-place updates suffer severe random I/O and write amplification, how Log-Structured Merge-Trees turn random writes into sequential SSTable flushes, how immutable lookups and delete tombstones work, and how Bloom & Ribbon filters eliminate wasted disk reads.',
  status: 'ready',
  sections: [
    {
      id: 'lsm-tree-fundamentals',
      number: '5.1.1',
      title: 'The Write Bottleneck, Append-Only Design & LSM Building Blocks',
      depth: 'concept',
      summary:
        'From B+Tree page-level write amplification to the append-only LSM-tree architecture: MemTable, crash log, immutable SSTable anatomy, point-lookup search order, and delete tombstones.',
      prerequisites: [
        'Chapter 3 (Disk Pages, Slotted Layouts & Buffer Pool)',
        'Chapter 4 (B+Trees & Random vs. Sequential I/O)',
      ],
      terms: [
        'Write Amplification',
        'LSM-Tree',
        'Log-Structured Merge-Tree',
        'MemTable',
        'SkipList',
        'Immutable MemTable',
        'SSTable',
        'Sorted String Table',
        'Sparse Index Block',
        'Tombstone',
        'InternalKey',
        'Merging Iterator',
        'MANIFEST',
      ],
      slides: [
        {
          id: 'btree-write-bottleneck',
          title: 'The B+Tree Write Bottleneck: Page-Level Write Amplification',
          subtitle:
            'Modifying 100 bytes in a B+Tree leaf page forces a full 8–16 KiB random disk rewrite — crushing throughput and wearing out SSDs.',
          tag: 'Motivating Problem',
          fragments: 2,
          takeaway:
            'In-place B+Tree updates rewrite an entire 8–16 KiB page for every tiny random mutation, creating >100× page-level Write Amplification and random I/O stalls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0}>
                <BTreeWriteBottleneckGraphic />
              </Fragment>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.7rem 0.9rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Formal Definition: Write Amplification (WA)
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\text{WA} = \frac{\text{Physical Bytes Written to Storage}}{\text{Logical Bytes Written by Application}}" />
                      . Modifying <code>100 B</code> on a <code>16 KiB</code> B+Tree leaf page forces a{' '}
                      <strong>163.8×</strong> page-level write amplification — before even counting Write-Ahead Log
                      (WAL) writes or SSD Flash Translation Layer (FTL) garbage collection.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.7rem 0.9rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      When B+Trees Hurt Most
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      When write keys are <strong>non-sequential</strong> (UUIDs, user IDs, secondary indexes) and the
                      working set exceeds the Buffer Pool (Ch. 3), every update triggers a <em>random disk read</em> to
                      load the target leaf plus a <em>random 16 KiB dirty-page writeback</em>.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Write Amplification', 'random I/O', 'page-level update', 'SSD wear', 'page fragmentation'],
          notes: (
            <>
              <p>
                In Chapter 4, we saw why <strong>B+Trees</strong> excel at reads: a 3-to-4 level tree indexes hundreds
                of millions of rows with predictable <MathFormula tex="O(\log_B N)" /> page lookups and sequential
                range scans across linked leaf pages.
              </p>
              <p>
                However, B+Trees update data <strong>in place</strong> on fixed-size 8–16 KiB pages (Chapter 3). When
                a write-heavy workload inserts or updates <em>random keys</em> (such as UUIDs, session tokens, or
                secondary index entries) whose working set exceeds the Buffer Pool:
              </p>
              <ol>
                <li>
                  <strong>Read-Modify-Write Penalty:</strong> The engine must first perform a random disk read to load
                  the target 16 KiB leaf page into a Buffer Pool frame before applying a 100-byte change.
                </li>
                <li>
                  <strong>Massive Page-Level Write Amplification (WA):</strong> Even though the user changed only 100
                  bytes, the dirty page must eventually be flushed back as a full 16 KiB block — writing{' '}
                  <code>16,384 / 100 ≈ 164×</code> more bytes to storage than the application wrote!
                </li>
                <li>
                  <strong>SSD Flash Translation Layer (FTL) Wear &amp; Fragmentation:</strong> Modern NVMe SSDs can only
                  erase flash in multi-megabyte <em>erase blocks</em>. Scattered random 4–16 KiB overwrites force the SSD
                  controller to constantly copy live pages elsewhere before erasing blocks, compounding device-level
                  write amplification and shortening drive lifespan. Meanwhile, random B+Tree splits leave leaf pages
                  only ~69% full on average (<MathFormula tex="\ln 2 \approx 0.693" />).
                </li>
              </ol>
              <Callout kind="invariant" title="Random vs. Sequential Bandwidth Gap Still Matters on NVMe">
                On spinning HDDs, sequential throughput (~200 MB/s) beats random 4 KiB I/O (~0.6 MB/s) by over 300×.
                Even on modern PCIe Gen4/Gen5 NVMe SSDs, large sequential writes sustain 5–14 GB/s with minimal FTL
                garbage collection, whereas sustained random overwrites trigger severe thermal and GC-induced tail
                latency cliffs.
              </Callout>
            </>
          ),
        },
        {
          id: 'append-only-insight',
          title: 'The Append-Only Insight: Turning Random Writes into Sequential Writes',
          subtitle:
            'Buffer random writes in RAM, sort them in memory, and flush them to disk as one contiguous, immutable sorted run.',
          tag: 'Core Idea',
          takeaway:
            'Log-Structured Merge-Trees (LSM-Trees) eliminate random disk writes by buffering and sorting mutations in RAM, then flushing dense sequential files to disk.',
          visual: <AppendOnlyInsightSvg />,
          terms: ['append-only storage', 'sequential write', 'write coalescing', 'LSM-Tree'],
          notes: (
            <>
              <p>
                If random in-place disk writes are slow and destructive, what is the fastest possible way to write data
                to any block storage device (HDD or SSD)? <strong>Sequential append-only writes.</strong>
              </p>
              <p>
                In 1996, Patrick O&apos;Neil, Edward Cheng, Dieter Gawlick, and Elizabeth O&apos;Neil formalized the{' '}
                <strong>Log-Structured Merge-Tree (LSM-Tree)</strong> around two complementary ideas:
              </p>
              <ul>
                <li>
                  <strong>Absorb &amp; Coalesce in RAM:</strong> Keep incoming random writes in a sorted in-memory
                  buffer. If the same hot key (<code>k=12</code>) is updated 50 times before a flush, only the single
                  newest version ever touches disk!
                </li>
                <li>
                  <strong>Flush Sequentially, Never Modify In Place:</strong> When the memory buffer fills, stream it
                  out in sorted key order as a single contiguous, immutable disk file packed to 100% density (zero page
                  splits, zero half-empty leaves, ideal for block compression).
                </li>
              </ul>
              <Callout kind="production" title="Where LSM-Trees Power Production Today">
                LSM-Trees are the storage backbone of <strong>RocksDB</strong> (Meta, CockroachDB Pebble, TiKV,
                MyRocks, Kafka Streams state stores), <strong>LevelDB</strong>, <strong>Apache Cassandra</strong>,{' '}
                <strong>ScyllaDB</strong>, <strong>HBase</strong>, and <strong>ClickHouse MergeTree</strong>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Log-Structured Merge-Tree (LSM-Tree)',
              authors: "Patrick O'Neil, Edward Cheng, Dieter Gawlick, Elizabeth O'Neil",
              venue: 'Acta Informatica',
              year: 1996,
            },
          ],
        },
        {
          id: 'lsm-building-blocks',
          title: 'LSM-Tree Building Blocks: MemTable, Crash Log & Immutable SSTables',
          subtitle:
            'How modern LSM engines (RocksDB, LevelDB, Cassandra) split live writes across RAM and tiered immutable disk files.',
          tag: 'Architecture',
          fragments: 3,
          takeaway:
            'Every write hits an append-only crash log + sorted RAM MemTable; full MemTables freeze and flush sequentially into immutable on-disk SSTables merged by background compaction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <Fragment index={0}>
                <LsmArchitectureGraphic />
              </Fragment>

              <div className="lab-grid-3" style={{ gap: '0.6rem' }}>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem', minWidth: 0 }}>
                    <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)' }}>
                      1. MemTable + WAL (Write-Ahead Log)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Appends sequentially to an on-disk Write-Ahead Log (WAL) for durability and inserts into a RAM{' '}
                      <strong>MemTable</strong> (in-memory sorted table) — typically a <strong>SkipList</strong>{' '}
                      (express-lane pointers for <MathFormula tex="O(\log M)" /> inserts &amp; lock-free reads).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem', minWidth: 0 }}>
                    <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--warn)' }}>
                      2. Freeze &amp; Flush → SSTable
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Once full, the MemTable freezes as immutable and flushes in one sequential write to an immutable{' '}
                      <strong>SSTable</strong> (Sorted String Table) in <code>L0</code>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.55rem 0.75rem', minWidth: 0 }}>
                    <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--purple)' }}>
                      3. Background Compaction
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      A merge-sort worker combines overlapping SSTables into larger, non-overlapping levels (
                      <code>L1…Lk</code>), discarding overwritten versions and tombstones.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['MemTable', 'SkipList', 'Immutable MemTable', 'Append-Only Crash Log', 'SSTable', 'Compaction'],
          notes: (
            <>
              <p>
                Let&apos;s define every concrete component of a modern LSM storage engine before tracing reads or
                compaction:
              </p>
              <ul>
                <li>
                  <strong>Append-Only Crash Log (on disk):</strong> Because RAM is volatile, every incoming{' '}
                  <code>Put(k, v)</code> or <code>Delete(k)</code> is first appended sequentially to an on-disk log
                  file. If the server loses power, the engine replays this log to reconstruct the lost MemTable. Once
                  the MemTable is safely flushed to disk as an SSTable, its corresponding crash log segment is discarded.
                  (We study full transactional Write-Ahead Logging and ARIES crash recovery in Chapter 7.)
                </li>
                <li>
                  <strong>MemTable (in RAM):</strong> A mutable, in-memory sorted data structure — typically a{' '}
                  <strong>SkipList</strong> (used by RocksDB/LevelDB for lock-free concurrent reads and simple range
                  iteration) or Red-Black tree. Inserts and point lookups run in <MathFormula tex="O(\log M)" /> memory
                  time with zero disk I/O.
                </li>
                <li>
                  <strong>Immutable MemTable (in RAM):</strong> When the Active MemTable reaches its size budget (e.g.,
                  64 MiB), the engine atomically freezes it as read-only and immediately allocates a fresh Active
                  MemTable so foreground writers never block while disk flushing runs.
                </li>
                <li>
                  <strong>SSTable — Sorted String Table (on disk):</strong> An immutable file containing key-value
                  records sorted strictly by key. Newly flushed SSTables land in <strong>Level 0 (L0)</strong>. Because
                  different MemTables receive writes across the full key space, <code>L0</code> SSTables have{' '}
                  <strong>overlapping key ranges</strong>.
                </li>
                <li>
                  <strong>Compaction (background):</strong> Because accumulating thousands of SSTables would make reads
                  terribly slow and waste space on stale overwrites, background threads periodically{' '}
                  <strong>merge-sort</strong> SSTables into deeper levels (<code>L1, L2, …</code>), keeping only the
                  newest version of each key.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'sstable-on-disk-anatomy',
          title: 'SSTable On-Disk Anatomy: Data Blocks, Sparse Index & Filter Block',
          subtitle:
            'Why searching a 64 MiB immutable SSTable on disk requires only a single 4 KiB disk read — not log₂(N) seeks.',
          tag: 'File Format',
          takeaway:
            'Pinning each SSTable’s compact Filter Block and Sparse Index Block in RAM turns a 64 MiB file lookup into either 0 disk reads (Bloom skip) or 1 single 4 KiB Data Block read.',
          visual: <SstableAnatomySvg />,
          terms: ['Data Block', 'Sparse Index Block', 'Filter Block', 'Footer', 'prefix compression', 'restart point'],
          notes: (
            <>
              <p>
                An <strong>SSTable</strong> is not a giant flat text file that you scan linearly. Production SSTables
                (such as LevelDB/RocksDB&apos;s <code>BlockBasedTable</code>) divide the file into four purposeful
                regions:
              </p>
              <ol>
                <li>
                  <strong>Data Blocks (typically 4 KiB–16 KiB each):</strong> Contiguous blocks of sorted key-value
                  entries. Because adjacent keys share long prefixes (e.g., <code>user:10042:a</code>,{' '}
                  <code>user:10042:b</code>), each block stores delta-prefixed keys and emits full uncompressed{' '}
                  <strong>restart points</strong> every ~16 keys so the CPU can binary-search inside the block after
                  loading it!
                </li>
                <li>
                  <strong>Filter Block:</strong> Stores a compact probabilistic <strong>Bloom Filter</strong> (next
                  section) summarizing all keys in the SSTable so lookups for absent keys skip the file entirely.
                </li>
                <li>
                  <strong>Sparse Index Block:</strong> Instead of indexing every single key, it stores only{' '}
                  <strong>one separator key + (file_offset, block_size) handle per Data Block</strong>. For a 64 MiB
                  SSTable with 4 KiB Data Blocks, that is only 16,384 index entries (~300 KiB — less than 0.5% of the
                  file!), easily pinned in RAM or the block cache.
                </li>
                <li>
                  <strong>Fixed-Size Footer:</strong> Located at the exact end of the file (e.g., 48 bytes), containing
                  a magic number and byte offsets pointing to the Sparse Index and Metaindex/Filter blocks so the engine
                  can open any SSTable in one tail read.
                </li>
              </ol>
              <Callout kind="production" title="Block Cache vs. OS Page Cache">
                RocksDB caches decompressed Data Blocks (and optionally Index/Filter blocks) in a dedicated userspace{' '}
                <strong>Block Cache</strong> (sharded LRU / HyperClockCache), avoiding repeated LZ4/Zstd decompression
                on hot blocks and working cleanly with <code>O_DIRECT</code> (Chapter 3).
              </Callout>
              <Callout kind="pitfall" title="Production Cliff: Uncached Index/Filter Blocks &amp; K8s Pod OOMKills">
                By default in RocksDB, <code>cache_index_and_filter_blocks = false</code> keeps every open SSTable&apos;s
                Sparse Index and Bloom Filter pinned in untracked C++ heap memory <em>outside</em>{' '}
                <code>block_cache</code>! Total pod RSS becomes{' '}
                <code>block_cache + (write_buffer_size × max_write_buffer_number × column_families) + uncached index/filter blocks</code>.
                On multi-terabyte nodes or multi-CF workloads, unbudgeted filter/index blocks routinely blow past{' '}
                Kubernetes <code>memory.max</code> and trigger <code>OOMKilled</code>. Fix: set{' '}
                <code>cache_index_and_filter_blocks = true</code>,{' '}
                <code>pin_l0_filter_and_index_blocks_in_cache = true</code>, and share a single{' '}
                <code>WriteBufferManager</code> across Column Families so memtables count against the block cache cap!
              </Callout>
            </>
          ),
        },
        {
          id: 'point-lookup-tombstones',
          title: 'Point Lookup Path & Delete Tombstones',
          subtitle:
            'Because immutable SSTables cannot be patched in place, deletes append a tombstone record and reads scan strictly newest-to-oldest.',
          tag: 'Read & Delete Semantics',
          takeaway:
            'Deletes append a Tombstone (†) to the MemTable, reads check newest-to-oldest and stop at the first hit, and tombstones can only be purged during compaction at the bottommost level.',
          visual: <PointLookupTombstonesSvg />,
          terms: ['Point Lookup', 'Tombstone', 'shadowing', 'bottommost compaction', 'L0 overlap'],
          notes: (
            <>
              <p>
                Immutability makes writes blazingly fast, but it introduces a subtle twist for{' '}
                <strong>updates, deletes, and reads</strong>: multiple versions of the same key can coexist across
                different tiers simultaneously!
              </p>
              <h4>1. Point Lookup Order (Newest → Oldest)</h4>
              <p>
                To serve <code>Get(k)</code>, the engine must return the <em>most recent</em> version of <code>k</code>:
              </p>
              <ol>
                <li>Check the <strong>Active MemTable</strong> (RAM), then any <strong>Immutable MemTables</strong>.</li>
                <li>
                  Check <strong>all L0 SSTables</strong> whose <code>[min_key, max_key]</code> covers <code>k</code>,
                  strictly from <strong>newest file to oldest file</strong> (because L0 files have overlapping key
                  ranges!).
                </li>
                <li>
                  Check <strong>L1, then L2, …, down to Lk</strong>. In Leveled Compaction, SSTables within any level{' '}
                  <MathFormula tex="L_i \;(i \ge 1)" /> have strictly <em>non-overlapping</em> key ranges, so binary
                  searching the level&apos;s file manifest narrows the search to <strong>at most 1 SSTable per level</strong>!
                </li>
                <li>
                  <strong>Short-Circuit Stop:</strong> The moment <code>k</code> is found — whether a normal value or
                  a Tombstone — stop immediately!
                </li>
              </ol>
              <h4>2. Why Delete Must Write a Tombstone (<code>†</code>)</h4>
              <p>
                Deleting <code>k=42</code> cannot erase the bytes inside <code>L2/SST-1</code> because SSTables are
                immutable. Instead, <code>Delete(k=42)</code> appends a small marker record called a{' '}
                <strong>Tombstone</strong> (<code>k=42 → †</code>) into the MemTable. Any future <code>Get(k=42)</code>{' '}
                hits the tombstone first and immediately returns <code>NOT FOUND</code>.
              </p>
              <Callout kind="pitfall" title="The Ghost-Key Resurrection Bug">
                Suppose <code>L0</code> holds tombstone <code>k=42 → †</code> and <code>L2</code> holds old value{' '}
                <code>k=42 → &quot;v0&quot;</code>. When compaction merges <code>L0 → L1</code>, it{' '}
                <strong>MUST keep the tombstone in L1</strong>! If <code>L0 → L1</code> prematurely dropped{' '}
                <code>†</code>, the next <code>Get(k=42)</code> would fall through to <code>L2</code> and resurrect
                the deleted value <code>&quot;v0&quot;</code>! A tombstone can only be safely garbage-collected when
                compaction reaches the <strong>bottommost level</strong> (or proves no older level overlaps that key).
                Next, we examine the exact InternalKey layout, range-scan merging, and the atomic <code>MANIFEST</code>{' '}
                file that tracks every level&apos;s live SSTables.
              </Callout>
            </>
          ),
        },
        {
          id: 'range-scans-and-manifest',
          title: 'Range Scans (Merging Iterator) & Atomic MANIFEST Crash Safety',
          subtitle:
            'How LSM engines order multi-version InternalKeys, merge overlapping runs via a min-heap for range queries, and commit compactions atomically across crashes.',
          tag: 'Range Scans & Durability',
          takeaway:
            'LSM range scans open iterators over MemTable + overlapping SSTables and merge them via a min-heap ordered by (user_key ASC, seq DESC); compactions commit atomically via an fsynced MANIFEST VersionEdit.',
          visual: <RangeScanAndManifestVisual />,
          terms: ['InternalKey', 'sequence number', 'Merging Iterator', 'min-heap', 'MANIFEST', 'VersionEdit'],
          notes: (
            <>
              <h4>1. Physical InternalKey Ordering: <code>(user_key ASC, seq_num DESC, type)</code></h4>
              <p>
                Inside MemTables and SSTables, RocksDB and LevelDB do not store bare user keys. Every record is tagged
                with a 64-bit trailer packing a monotonic <strong>56-bit sequence number</strong> (incremented on every
                write batch) and an <strong>8-bit ValueType</strong> (<code>0x01 = Put</code>,{' '}
                <code>0x00 = Deletion †</code>). Crucially, sequence numbers sort in <strong>descending</strong> order:
                if key <code>k25</code> was written at <code>seq=8</code> and updated at <code>seq=19</code>, then{' '}
                <code>(k25, 19, Put)</code> always appears immediately <em>before</em> <code>(k25, 8, Put)</code>. A
                read snapshot at <code>snapshot_seq</code> simply seeks to <code>(user_key, snapshot_seq)</code> and
                reads the very first visible version!
              </p>
              <h4>2. Range Scans via a Min-Heap Merging Iterator</h4>
              <p>
                Unlike a B+Tree that walks one contiguous doubly linked leaf chain, a range scan{' '}
                <code>Seek(&quot;k20&quot;) .. &quot;k50&quot;</code> in an LSM-tree may find relevant keys scattered
                across the MemTable, multiple overlapping <code>L0</code> files, and one file per level{' '}
                <code>L1..Lk</code>. The engine opens one child iterator per overlapping run and places their current
                heads into a <strong>Min-Heap</strong> ordered by <code>(user_key ASC, seq DESC)</code>:
              </p>
              <ol>
                <li>Pop the smallest <code>(user_key, seq)</code> from the heap and advance that child iterator.</li>
                <li>
                  If it is a live <code>Put</code>, emit it — then skip any subsequent older versions of the same{' '}
                  <code>user_key</code> popped next from deeper levels.
                </li>
                <li>
                  If it is a <code>Deletion †</code>, emit nothing and skip all shadowed older versions of that key!
                </li>
              </ol>
              <p>
                Merging <MathFormula tex="F" /> overlapping iterators costs <MathFormula tex="O(\log F)" /> per key and
                touches disk blocks across multiple files — which explains why LSM short range scans are heavier than
                B+Trees and why millions of uncompacted tombstones can cripple scans (Section 5.2.2).
              </p>
              <h4>3. Crash-Safe Compaction via the Atomic <code>MANIFEST</code> Log</h4>
              <p>
                Compaction reads old SSTables and writes brand-new SSTables. If power fails halfway through, the engine
                must neither lose data nor expose half-written files. RocksDB/LevelDB maintain an append-only metadata
                log called the <strong><code>MANIFEST</code></strong> (pointed to by a tiny <code>CURRENT</code> file):
              </p>
              <ol>
                <li>Stream out and <code>fsync()</code> the new SSTable files + parent directory.</li>
                <li>
                  Append a single atomic <strong><code>VersionEdit</code></strong> record (listing added &amp; deleted
                  SSTable file numbers per level) to <code>MANIFEST</code> and <code>fsync()</code> it — this is the
                  sole commit point!
                </li>
                <li>
                  Atomically swap the live in-memory <code>Version</code> pointer so new reads see the compacted files.
                </li>
                <li>
                  Decrement reference counts on the old SSTables and <code>unlink()</code> them from disk{' '}
                  <strong>only</strong> after every active reader/snapshot referencing the old <code>Version</code> finishes.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'lsm-concept-check',
          title: 'Concept Check: Why Didn’t Deleting 80% of Keys Free Disk Space?',
          subtitle: 'Apply immutability, tombstones, and bottommost compaction rules to a real production surprise.',
          tag: 'Retrieval Check',
          takeaway:
            'In an LSM-tree, deletes initially consume MORE disk space (by writing tombstones) and only reclaim old data once compaction carries those tombstones to the bottommost level.',
          visual: (
            <CheckQuestion
              scenario="An engineer deletes 80 million obsolete rows (80% of a 100 GB RocksDB table) using Delete(k). Ten minutes later, disk usage has risen from 100 GB to 104 GB instead of shrinking to 20 GB."
              prompt="Why did disk usage INCREASE after deleting 80% of the table, and when will the 80 GB actually be reclaimed?"
              options={[
                {
                  id: 'a',
                  label: 'RocksDB forgot to fsync the deletions, so the OS page cache still holds the old pages.',
                  detail: 'Blames OS caching rather than SSTable immutability.',
                },
                {
                  id: 'b',
                  label: 'Deletes append immutable Tombstone records (+4 GB) without modifying existing SSTables; old values are only purged once compaction merges the tombstones down to the bottommost level.',
                  detail: 'Immutability prevents in-place erasure and prevents premature tombstone drops above Lmax.',
                },
                {
                  id: 'c',
                  label: 'LSM-trees can never reclaim deleted space; you must export and reload the database.',
                  detail: 'Ignores background compaction.',
                },
                {
                  id: 'd',
                  label: 'Deleting keys triggers B+Tree leaf splits that double the file size.',
                  detail: 'Confuses B+Tree page splits with LSM behavior.',
                },
              ]}
              correctId="b"
              explanation="Because SSTables are immutable, each Delete(k) appends a Tombstone marker into the MemTable and flushes it to L0 — temporarily adding ~4 GB of tombstone records! Intermediate compactions (L0→L1→L2) must preserve those tombstones so older copies in the bottommost level cannot resurrect. Disk space is finally freed when compaction merges those tombstones with the bottommost level and discards both the old values and the tombstones."
            />
          ),
          terms: ['Tombstone', 'bottommost compaction', 'space reclamation'],
          notes: (
            <>
              <p>
                This is one of the most common on-call surprises when operating an LSM-tree engine: engineers expect{' '}
                <code>DELETE</code> to work like <code>rm</code> and immediately free disk blocks, yet disk usage{' '}
                <strong>grows</strong> from 100 GB to 104 GB. Why? Because SSTables are <strong>immutable</strong>,
                every <code>Delete(k)</code> must append a new <strong>Tombstone</strong> record into the MemTable
                (~4 GB across 80M rows), flush it to <code>L0</code>, and preserve it through intermediate compactions (
                <code>L0 → L1</code>) so older values in <code>Lmax</code> cannot resurrect. Space is only reclaimed when
                compaction carries those tombstones all the way down to the bottommost level and discards both the
                obsolete rows and the tombstones together.
              </p>
              <p>
                Why the distractors fail: <strong>(A)</strong> misattributes the 4 GB growth to OS page-cache syncing
                rather than physical tombstone records; <strong>(C)</strong> wrongly claims LSM-trees cannot reclaim
                deleted space without a full dump/reload, ignoring background bottommost compaction; and{' '}
                <strong>(D)</strong> confuses LSM immutable append-only flushes with B+Tree in-place leaf splits. When
                a disk is already at 95% capacity, running bulk point deletes can push the node to 100% — which is why
                Section 5.2.2 introduces Range Tombstones and TTL-based FIFO/Time-Window compaction.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'bloom-filters-and-lab',
      number: '5.1.2',
      title: 'Bloom Filters, Optimal Math, Prefix Bloom & Ribbon Filters',
      depth: 'mechanism',
      summary:
        'Solving the LSM negative-lookup read amplification problem with Bloom filters: bit-array mechanics, exact derivation of k* and ~10 bits/key, Kirsch–Mitzenmacher double hashing, Prefix Bloom, and RocksDB Ribbon filters (with Monkey level-aware sizing following in §5.2.1).',
      prerequisites: [
        'Section 5.1.1 (MemTable, SSTables, L0–Lk Lookup Path, Tombstones, Range Scans)',
      ],
      terms: [
        'Bloom Filter',
        'False Positive Rate',
        'False Negative',
        'optimal hash count',
        'Kirsch–Mitzenmacher double hashing',
        'Prefix Bloom Filter',
        'Ribbon Filter',
        'Range Filter',
      ],
      slides: [
        {
          id: 'bloom-filter-worked-example',
          title: 'Bloom Filters from First Principles: Zero False Negatives',
          subtitle:
            'Without Bloom filters, looking up a non-existent key checks every L0 file plus every level L1..Lk — up to 10–15 wasted disk reads!',
          tag: 'Probabilistic Filter',
          takeaway:
            'A Bloom Filter is a compact bit array that guarantees 0% false negatives (bit=0 ⇒ definitely absent, 0 disk I/O) while trading a tiny, tunable false-positive rate (~1%).',
          visual: <BloomFilterWorkedSvg />,
          terms: ['Bloom Filter', 'False Negative', 'False Positive', 'negative lookup'],
          notes: (
            <>
              <p>
                Consider a <strong>negative lookup</strong> — calling <code>Get(&quot;peach&quot;)</code> for a key
                that does not exist in the database (extremely common in caches, deduplication checks, and existence
                queries). In an LSM-tree with 8 overlapping <code>L0</code> SSTables and 6 levels <code>L1–L6</code>,
                checking the disk for each SSTable whose <code>[min, max]</code> covers <code>&quot;peach&quot;</code>{' '}
                would perform up to <strong>14 random disk reads</strong> just to return <code>NOT FOUND</code>!
              </p>
              <h4>How an 8-Bit (1-Byte) Bloom Filter Works (Burton H. Bloom, 1970)</h4>
              <ol>
                <li>
                  Allocate an array of <MathFormula tex="m = 8" /> bits (just 1 byte!), initially all <code>0</code>, and
                  choose <MathFormula tex="k = 2" /> independent hash functions{' '}
                  <MathFormula tex="h_1(x), h_2(x) \in \{0, \dots, 7\}" />.
                </li>
                <li>
                  <strong>Insert(x):</strong> When building an SSTable during flush/compaction, set all{' '}
                  <MathFormula tex="k" /> positions <MathFormula tex="\text{bits}[h_i(x)] \leftarrow 1" />. Inserting{' '}
                  <code>&quot;apple&quot;</code> (1, 6) and <code>&quot;mango&quot;</code> (3, 4) produces{' '}
                  <code>[0, 1, 0, 1, 1, 0, 1, 0]</code>.
                </li>
                <li>
                  <strong>MightContain(q):</strong> To test query key <code>q</code>, inspect the{' '}
                  <MathFormula tex="k" /> bit positions <MathFormula tex="h_1(q), h_2(q)" />:
                  <ul>
                    <li>
                      If <strong>any bit is 0</strong> (like bit 5 for <code>&quot;peach&quot;</code> where{' '}
                      <code>h₁=1, h₂=5</code>): <code>q</code> was <strong>definitely never inserted</strong>. Skip the
                      SSTable with <strong>zero disk I/O</strong>! False negatives are mathematically impossible (0%).
                    </li>
                    <li>
                      If <strong>all k bits are 1</strong> (like bits 3 and 6 for <code>&quot;grape&quot;</code>):{' '}
                      <code>q</code> is <em>probably</em> present — or those bits were set by other keys (a{' '}
                      <strong>False Positive</strong>). The engine performs 1 disk read to confirm; correctness is never
                      violated, only 1 extra I/O is spent!
                    </li>
                  </ul>
                </li>
              </ol>
              <Callout kind="invariant" title="Standard Bloom Filters Do Not Support Deletion">
                Flipping a <code>1</code> bit back to <code>0</code> could erase a bit shared by another key and create
                illegal false negatives! That fits LSM-trees like a glove: every SSTable is <strong>immutable</strong>,
                so its Bloom filter is built once at file creation and never mutated!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Space/Time Trade-offs in Hash Coding with Allowable Errors',
              authors: 'Burton H. Bloom',
              venue: 'Communications of the ACM',
              year: 1970,
            },
          ],
        },
        {
          id: 'bloom-filter-derivation',
          title: 'Mathematical Derivation: Optimal Hash Count k* & ~10 Bits/Key',
          subtitle:
            'Deriving the exact relationship between bit budget (m/n), hash count (k), and false-positive probability (p).',
          tag: 'Cost Model Derivation',
          takeaway:
            'At optimal k* = (m/n) ln 2, exactly 50% of bits are 1 and 1% false-positive rate costs just 9.58 ≈ 10 bits/key (~1.25 bytes/key); every +4.8 bits/key cuts false positives by 10×.',
          visual: (
            <Derivation
              title="Bloom Filter False-Positive Rate & Optimal Sizing (m bits, n keys, k hashes)"
              steps={[
                {
                  label: 'Probability a Specific Bit Remains 0 After 1 Hash',
                  tex: 'P(\\text{bit} = 0 \\text{ after 1 hash}) = 1 - \\frac{1}{m}',
                  note: 'Assuming uniform independent hashing across m bit slots, each hash misses a given bit with probability 1 − 1/m.',
                },
                {
                  label: 'Probability a Specific Bit Remains 0 After Inserting n Keys (kn Hashes)',
                  tex: 'P(\\text{bit} = 0) = \\left(1 - \\frac{1}{m}\\right)^{kn} \\approx e^{-kn/m}',
                  note: 'Using the standard identity (1 − 1/m)^m → e⁻¹ for large m. Thus the fraction of bits set to 1 is roughly 1 − e^(−kn/m).',
                },
                {
                  label: 'False-Positive Probability for an Absent Key (Asymptotic / Poissonized)',
                  tex: 'p_{\\text{Bloom}} \\approx \\left(1 - e^{-kn/m}\\right)^k \\quad (\\text{finite-}m\\text{ exact } p > p_{\\text{Bloom}};\\text{ Bose et al., IPL 2008})',
                  note: 'Treating the k probed bits as independent under asymptotic Poissonization yields Bloom’s classic formula. Bose et al. (2008) proved that conditioning across set bits makes the true finite-m FPR strictly slightly higher.',
                },
                {
                  label: 'Optimal Hash Count k* Minimizing p (Differentiate ln p w.r.t. k)',
                  tex: 'k^* = \\frac{m}{n}\\ln 2 \\approx 0.693\\,\\frac{m}{n} \\quad \\Longrightarrow \\quad P(\\text{bit}=0) = e^{-\\ln 2} = \\frac{1}{2}',
                  note: 'Too few hashes leave too few checks; too many hashes saturate the bit array with 1s. Optimum occurs when exactly 50% of bits are 1!',
                },
                {
                  label: 'Bits Per Entry (BPE / Bits per Key) Required for Target False-Positive Rate (FPR) p',
                  tex: 'p = \\left(\\frac{1}{2}\\right)^{k^*} \\implies \\text{BPE} = \\frac{m}{n} = -\\frac{\\ln p}{(\\ln 2)^2} \\approx 1.44\\log_2\\!\\left(\\frac{1}{p}\\right) \\implies \\mathbf{9.58 \\approx 10\\text{ BPE}} \\text{ at } p=1\\%',
                  note: 'Plug in p = 0.01: 1.44 × log₂(100) ≈ 9.58 BPE (bits per entry/key) with k* = 7. Every +4.8 BPE reduces FPR by 10× (15 BPE → 0.1%, 20 BPE → 0.01%).',
                },
              ]}
            />
          ),
          terms: ['optimal hash count', 'bits per key', 'False Positive Rate', '10 bits/key rule'],
          notes: (
            <>
              <p>
                Notice how stunningly compact a Bloom filter is: at RocksDB&apos;s classic default of{' '}
                <strong>10 bits/key</strong> (1.25 bytes per key, <MathFormula tex="k = 7" />), a database holding{' '}
                <strong>1 billion keys</strong> (perhaps 1 TB of data on SSD) needs only{' '}
                <strong>~1.25 GiB of RAM</strong> to keep Bloom filters for every single SSTable resident in memory!
              </p>
              <p>
                With a 1% false-positive rate per SSTable across 14 candidate files (8 L0 + 6 levels), expected wasted
                disk reads on a negative lookup plummet from <strong>14.0 disk reads</strong> down to{' '}
                <MathFormula tex="14 \times 0.01 = 0.14" /> disk reads — a <strong>100× speedup</strong>!
              </p>
              <Callout kind="production" title="Kirsch–Mitzenmacher Double Hashing &amp; Cache-Line-Local Bloom Filters">
                Computing 7 independent cryptographic hashes per lookup would waste CPU cycles. Kirsch &amp; Mitzenmacher
                (ESA 2006 / Random Structures &amp; Algorithms 2008) proved that just{' '}
                <strong>two independent hashes</strong> suffice to preserve asymptotic false-positive performance via{' '}
                <strong>double hashing</strong>:{' '}
                <MathFormula tex="h_i(x) = \bigl(h_a(x) + i \cdot h_b(x)\bigr) \bmod m" /> (requiring{' '}
                <MathFormula tex="\gcd(h_b(x), m) = 1" />, e.g., odd <MathFormula tex="h_b(x)" /> for power-of-2{' '}
                <MathFormula tex="m" />). Production engines compute a single 64-bit hash (e.g., XXH3), split it into{' '}
                <MathFormula tex="h_a, h_b" />, and in RocksDB <code>format_version=5</code> pack all{' '}
                <MathFormula tex="k" /> probes inside one 64-byte (512-bit) CPU cache line — causing at most{' '}
                <strong>1 L3/DRAM cache miss</strong> instead of 7!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Space/Time Trade-offs in Hash Coding with Allowable Errors',
              authors: 'Burton H. Bloom',
              venue: 'Communications of the ACM',
              year: 1970,
            },
            {
              label: 'Less Hashing, Same Performance: Building a Better Bloom Filter',
              authors: 'Adam Kirsch, Michael Mitzenmacher',
              venue: 'ESA 2006 / Random Structures & Algorithms',
              year: 2008,
            },
            {
              label: 'On the false-positive rate of Bloom filters',
              authors: 'Prosenjit Bose, Hua Guo, Evangelos Kranakis, Anil Maheshwari, Pat Morin, Jason Morrison, Michiel Smid, Yihui Tang',
              venue: 'Information Processing Letters',
              year: 2008,
            },
          ],
        },
        {
          id: 'prefix-bloom-and-ribbon',
          title: 'Production Filters: Prefix Bloom, RocksDB Ribbon & Range Filters',
          subtitle:
            'Extending probabilistic pruning to composite-key prefix scans, cutting filter RAM ~30% near the log₂(1/p) bound with Ribbon, and pruning arbitrary ranges with SuRF/Rosetta.',
          tag: 'Production Engineering',
          fragments: 1,
          takeaway:
            'Prefix Bloom filters accelerate composite-key seeks; Ribbon filters solve a banded GF(2) linear system to approach the Carter et al. log₂(1/p) space bound (~7.0 vs. 9.58 bits/key at 1% FPR).',
          visual: (
            <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
              <Fragment index={0} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', padding: '0.6rem 0.72rem', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.82rem', marginBottom: '0.25rem' }}>
                    1. Prefix Bloom Filter (Composite-Key Range Seeks)
                  </div>
                  <PrefixBloomSvg />
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', padding: '0.6rem 0.72rem', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.82rem', marginBottom: '0.25rem' }}>
                    2. Ribbon vs. Bloom (BPE @ 1% False-Positive Rate / FPR)
                  </div>
                  <RibbonFilterSvg />
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Prefix Bloom Filter', 'Ribbon Filter', 'Range Filter', 'composite key'],
          notes: (
            <>
              <p>
                Standard full-key Bloom filters solve exact <code>Get(k)</code> lookups, but three production advances
                broadened what probabilistic filters can prune and how tightly they pack into RAM:
              </p>
              <h4>1. Prefix Bloom Filters for Composite-Key Range Scans</h4>
              <p>
                Real schemas pack multi-part keys like <code>(tenant_id, user_id, timestamp)</code> and run short range
                scans such as <code>Seek(&quot;user:42:&quot;)</code>. A full-key Bloom filter cannot help because you
                don&apos;t know the full timestamp suffix! Configuring a <strong>prefix extractor</strong> tells the
                SSTable builder to also insert <code>&quot;user:42&quot;</code> into the Bloom filter, allowing range
                iterators to skip every SSTable that contains no records for <code>user:42</code>.
              </p>
              <h4>2. RocksDB Ribbon Filters (Dillinger &amp; Walzer, 2021; Dong et al., USENIX FAST 2021)</h4>
              <p>
                By Carter et al. (STOC 1978), any approximate membership structure with false-positive rate{' '}
                <MathFormula tex="p" /> requires at least <MathFormula tex="\log_2(1/p)" /> bits per key — the{' '}
                <em>information-theoretic lower bound</em> (~6.64 bits at <MathFormula tex="p=1\%" />). Standard Bloom
                filters spend <MathFormula tex="1 / (\ln 2)^2 \approx 1.44\times" /> that minimum (~9.58 bits/key).{' '}
                <strong>Ribbon Filters</strong> (<em>Rapid Incremental Boolean Banding ON the fly</em>) hash each key
                to a contiguous <MathFormula tex="w" />-bit row vector (width <MathFormula tex="w \in \{64, 128\}" />)
                starting at position <MathFormula tex="s(x)" /> plus a <MathFormula tex="b" />-bit result fingerprint{' '}
                <MathFormula tex="r(x)" /> (where <MathFormula tex="2^{-b} = p" />), and solve the sparse banded linear
                system <MathFormula tex="A \cdot Z = R" /> over <MathFormula tex="\text{GF}(2)" /> at SSTable build
                time via Gaussian elimination / back-substitution. A query simply tests whether the cache-local{' '}
                <MathFormula tex="\text{GF}(2)" /> XOR dot product matches <MathFormula tex="r(q)" />, achieving{' '}
                <strong>~7.0 bits/key at 1% FPR (~27–30% less RAM)</strong>! Because solving costs slightly more build
                CPU than setting Bloom bits, RocksDB&apos;s hybrid policy uses fast Bloom filters on churning{' '}
                <code>L0–L2</code> SSTables and compact Ribbon filters on massive, cold deep levels (whose level-aware
                bit-budgeting under <strong>Monkey</strong> is derived right after Leveled Compaction in §5.2.1).
              </p>
              <Callout kind="research" title="Arbitrary Range Queries Beyond Prefixes: Range Filters (SuRF & Rosetta)">
                What if a query asks for an arbitrary non-prefix interval like <code>Seek([&quot;k120&quot;, &quot;k145&quot;])</code>?
                Neither Full-Key nor Prefix Bloom filters can prune it. <strong>SuRF</strong> (Succinct Range Filter —
                Zhang et al., SIGMOD 2018) replaces Bloom filters with a fast succinct trie of truncated key prefixes,
                while <strong>Rosetta</strong> (Luo et al., SIGMOD 2020) layers hierarchical dyadic-interval Bloom
                filters — enabling probabilistic pruning for arbitrary range queries!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Exact and Approximate Membership Testers',
              authors: 'Larry Carter, Robert Floyd, John Gill, George Markowsky, Mark Wegman',
              venue: 'ACM STOC',
              year: 1978,
            },
            {
              label: 'Ribbon Filter: Practically Smaller than Bloom and Xor',
              authors: 'Peter C. Dillinger, Stefan Walzer',
              venue: 'arXiv:2103.02515 (SEA 2022)',
              year: 2021,
            },
            {
              label: 'Evolution of Development Priorities in Key-value Stores Serving Large-scale Applications: The RocksDB Experience',
              authors: 'Siying Dong, Andrew Kryczka, Yanqin Jin, Michael Stumm',
              venue: 'USENIX FAST',
              year: 2021,
            },
            {
              label: 'SuRF: Practical Range Query Filtering with Fast Succinct Tries',
              authors: 'Huanchen Zhang, Hyeontaek Lim, Viktor Leis, David G. Andersen, Michael Kaminsky, Kimberly Keeton, Andrew Pavlo',
              venue: 'ACM SIGMOD',
              year: 2018,
            },
          ],
        },
        {
          id: 'bloom-mechanism-check',
          title: 'Mechanism Check: Bloom Saturation, Prefix Seeks & Ribbon Space Savings',
          subtitle: 'Reasoning about optimal hash count k*, composite-key range seeks, and GF(2) Ribbon filters.',
          tag: 'Retrieval Check',
          takeaway:
            'Pushing k past k* = (m/n) ln 2 saturates >50% of bits to 1 and WORSENS false positives; Prefix Bloom skips SSTables on composite prefixes; Ribbon cuts filter RAM ~30%.',
          visual: (
            <CheckQuestion
              scenario="An SSTable stores 10 million composite keys (tenant_id, user_id, timestamp) with a 10 bits/key Bloom filter (k* = 7, 1% FPR). An engineer complains that (1) Seek('tenant7:user42:') still reads every SSTable, and (2) suggests raising k from 7 to 20 hashes (keeping 10 bits/key fixed) to cut false positives further."
              prompt="Why does Seek('tenant7:user42:') ignore the full-key Bloom filter, what happens if k increases to 20, and how can RocksDB shrink this filter's RAM by ~30% at the same 1% FPR?"
              options={[
                {
                  id: 'a',
                  label: 'Raising k to 20 lowers FPR to 0.01%, and Prefix Bloom only works if timestamps are hashed first.',
                  detail: 'Assumes more hash functions always improve a fixed-size Bloom filter.',
                },
                {
                  id: 'b',
                  label: 'Full-key Bloom cannot match unknown suffixes so you need a Prefix Bloom extractor on (tenant_id, user_id); raising k to 20 saturates the bit array past 50% ones and WORSENS FPR; switching to a Ribbon filter cuts RAM to ~7.0 bits/key.',
                  detail: 'Applies optimal k* = (m/n) ln 2, prefix extraction, and banded GF(2) Ribbon compression.',
                },
                {
                  id: 'c',
                  label: 'Increasing k to 20 causes false negatives unless you also enable cache_index_and_filter_blocks.',
                  detail: 'Bloom filters never produce false negatives regardless of k.',
                },
                {
                  id: 'd',
                  label: 'A standard Bloom filter already accelerates arbitrary range scans, so only increasing m/n fixes the seek.',
                  detail: 'Full-key Bloom hashes the entire key including the timestamp suffix.',
                },
              ]}
              correctId="b"
              explanation="Full-key Bloom filters hash the full (tenant_id, user_id, timestamp) tuple, so Seek('tenant7:user42:') cannot probe the filter without a Prefix Extractor. Meanwhile, at 10 bits/key the optimal hash count is k* = 10 × ln(2) ≈ 7 (50% bits set to 1); raising k to 20 sets ~86% of bits to 1 (1 - e^-2 ≈ 0.865), causing (0.865)^20 ≈ 5.5% FPR — 5× WORSE! Finally, replacing Bloom with a RocksDB Ribbon filter packs fingerprints via a banded GF(2) linear system down to ~7.0 bits/key (~30% less RAM at 1% FPR)."
            />
          ),
          terms: ['optimal hash count', 'Prefix Bloom Filter', 'Ribbon Filter', 'False Positive Rate'],
          notes: (
            <>
              <p>
                Walk through the three parts of this diagnostic: First, a standard full-key Bloom filter hashes the
                entire <code>(tenant_id, user_id, timestamp)</code> tuple, so a prefix seek with an unknown timestamp
                suffix cannot probe it — you must register a <strong>Prefix Extractor</strong> on{' '}
                <code>(tenant_id, user_id)</code> so RocksDB inserts the prefix hash into the filter. Second, at a fixed{' '}
                <code>10 bits/key</code> budget, the optimal hash count is <MathFormula tex="k^* = 10 \ln 2 \approx 7" />,
                where half of all bits are <code>1</code>; pushing <MathFormula tex="k" /> up to <code>20</code> sets
                ~86.5% of bits to <code>1</code>, jumping the false-positive rate from ~1% to{' '}
                <MathFormula tex="0.865^{20} \approx 5.5\%" /> (5× worse!). Third, RocksDB <strong>Ribbon filters</strong>{' '}
                solve a banded <MathFormula tex="\text{GF}(2)" /> XOR system at build time to cut memory from ~9.58 to
                ~7.0 bits/key (~30% savings) at the same 1% FPR.
              </p>
              <p>
                Why the distractors fail: <strong>(A)</strong> wrongly assumes more hashes always reduce FPR and
                misunderstands prefix hashing; <strong>(C)</strong> falsely claims extra hashes can cause false
                negatives (Bloom filters have 0% FN regardless of <MathFormula tex="k" />); and <strong>(D)</strong>{' '}
                misses that full-key Bloom filters cannot match partial prefix queries at all.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
