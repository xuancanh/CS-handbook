import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function WalVsShadowPagingSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of System R Shadow Paging copy-on-write page table root swap versus Write-Ahead Logging in-place pages, plus modern LMDB and Neon Pageserver CoW evolution"
    >
      <defs>
        <marker id="sp61_arrOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="sp61_arrWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: System R Shadow Paging */}
      <rect x="12" y="8" width="390" height="202" rx="9" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="207" y="28" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        System R Shadow Paging (Lorie, 1977)
      </text>
      <text x="207" y="42" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Copy-on-Write (CoW) Page Table · Root Swap on Commit (No WAL)
      </text>

      <rect x="28" y="54" width="160" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="108" y="70" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text-muted)">
        Shadow Page Table (Clean)
      </text>
      <text x="40" y="87" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">P1 → Blk 10 (old)</text>
      <text x="40" y="102" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">P2 → Blk 20 (shared)</text>

      <rect x="226" y="54" width="160" height="62" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="306" y="70" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        Current Page Table (Dirty)
      </text>
      <text x="238" y="87" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--warn)" fontWeight="700">P1 → Blk 94 (new CoW!)</text>
      <text x="238" y="102" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">P2 → Blk 20 (shared)</text>

      <rect x="28" y="128" width="358" height="70" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="40" y="145" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Why Shadow Paging Failed Multi-Writer OLTP:
      </text>
      <text x="40" y="161" fontSize="8.3" fill="var(--text-secondary)">
        1. Force-at-commit: must flush P1 + full Page Table path before root swap.
      </text>
      <text x="40" y="175" fontSize="8.3" fill="var(--text-secondary)">
        2. Clustering shattered: adjacent P1, P2 scatter to random blocks.
      </text>
      <text x="40" y="189" fontSize="8.3" fill="var(--text-secondary)">
        3. Single root blocks concurrent writers &amp; needs garbage collection.
      </text>

      {/* Right: WAL + Modern CoW Engines */}
      <rect x="418" y="8" width="390" height="202" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="613" y="28" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        WAL (In-Place) &amp; Modern CoW Rebirth
      </text>
      <text x="613" y="42" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Keep sequential commit I/O + clustering, or separate WAL from CoW
      </text>

      <rect x="434" y="54" width="358" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="446" y="71" fontSize="9" fontWeight="700" fill="var(--ok)">
        Write-Ahead Log (PostgreSQL / InnoDB / SQL Server):
      </text>
      <text x="446" y="87" fontSize="8.3" fill="var(--text-secondary)">
        Commits flush 1 tiny sequential WAL record (No-Force!); pages update in
      </text>
      <text x="446" y="101" fontSize="8.3" fill="var(--text-secondary)">
        place later, keeping physical clustering &amp; concurrent multi-writer locks.
      </text>

      <rect x="434" y="122" width="358" height="76" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="446" y="139" fontSize="9" fontWeight="700" fill="var(--accent)">
        Modern CoW Engines That Overcame System R’s Limits:
      </text>
      <text x="446" y="156" fontSize="8.3" fill="var(--text-secondary)">
        • <tspan fontWeight="700" fill="var(--text)">LMDB (B+Tree CoW):</tspan> Uses 1-writer mutex for lock-free zero-copy
      </text>
      <text x="454" y="169" fontSize="8.3" fill="var(--text-secondary)">
        readers &amp; crash-safe root-meta toggle (no WAL needed!).
      </text>
      <text x="446" y="185" fontSize="8.3" fill="var(--text-secondary)">
        • <tspan fontWeight="700" fill="var(--text)">Neon Pageserver:</tspan> Compute logs WAL only; async S3 CoW layers do GC!
      </text>
    </svg>
  );
}

/* ============================================================
   Section 7.1.1 Visual SVGs
   ============================================================ */

function CrashTransferFailureSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Power failure during a $100 bank transfer causes two mirror-image hazards: Broken Atomicity when an uncommitted dirty page reaches disk, and Lost Durability when a committed dirty page vanishes from volatile RAM"
    >
      <defs>
        <marker
          id="wal61_arrRed"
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
          id="wal61_arrWarn"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: Failure 1 - Broken Atomicity (Uncommitted Leak) */}
      <rect
        x="14"
        y="12"
        width="386"
        height="226"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--danger-border)"
        strokeWidth="1.5"
      />
      <text x="207" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Hazard A: Broken Atomicity (Uncommitted Page Flushed)
      </text>
      <text x="207" y="49" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Transfer T1 ($100 from A → B) has NOT committed yet!
      </text>

      {/* RAM Box Left */}
      <rect x="30" y="60" width="354" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="42" y="76" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Volatile Main Memory (DRAM) Buffer Pool (Lost on Power Cut ⚡)
      </text>
      <rect x="42" y="84" width="154" height="26" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="119" y="101" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        P1 (A): $500 → $400
      </text>
      <rect x="210" y="84" width="162" height="26" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="291" y="101" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        P2 (B): $500 (not +$100)
      </text>

      {/* Arrow flush P1 */}
      <path d="M 119 118 L 119 148" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#wal61_arrRed)" />
      <text x="128" y="137" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Evicted to make room!
      </text>

      {/* Disk Box Left */}
      <rect x="30" y="152" width="354" height="74" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="42" y="169" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Disk After Reboot: $100 Vanished Into Thin Air!
      </text>
      <text x="42" y="188" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Disk P1 (A) = $400   |   Disk P2 (B) = $500
      </text>
      <text x="42" y="206" fontSize="9" fill="var(--text-secondary)">
        Total = $900 ≠ $1,000! We MUST UNDO uncommitted T1&apos;s P1 write.
      </text>

      {/* Right: Failure 2 - Lost Durability (Committed Stuck in RAM) */}
      <rect
        x="420"
        y="12"
        width="386"
        height="226"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--warn-border)"
        strokeWidth="1.5"
      />
      <text x="613" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        Hazard B: Lost Durability (Committed Page Still in RAM)
      </text>
      <text x="613" y="49" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        T1 updated A &amp; B, returned COMMIT OK to client, then power fails!
      </text>

      {/* RAM Box Right */}
      <rect x="436" y="60" width="354" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="448" y="76" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Volatile Main Memory (DRAM): T1 COMMITTED ✓ — Wiped by ⚡
      </text>
      <rect x="448" y="84" width="154" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="525" y="101" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        P1 (A): $400 (dirty)
      </text>
      <rect x="616" y="84" width="162" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="697" y="101" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        P2 (B): $600 (dirty)
      </text>

      {/* Blocked flush */}
      <path d="M 613 118 L 613 148" stroke="var(--warn)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#wal61_arrWarn)" />
      <text x="624" y="137" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        ⚡ Crash before background flush!
      </text>

      {/* Disk Box Right */}
      <rect x="436" y="152" width="354" height="74" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="448" y="169" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        Disk After Reboot: Committed Transfer Disappeared!
      </text>
      <text x="448" y="188" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Disk P1 (A) = $500   |   Disk P2 (B) = $500
      </text>
      <text x="448" y="206" fontSize="9" fill="var(--text-secondary)">
        Client got &quot;Confirmed&quot;, yet disk forgot it! We MUST REDO T1.
      </text>
    </svg>
  );
}

function StealForceMatrixSvg() {
  return (
    <svg
      viewBox="0 0 820 274"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="2 by 2 Buffer Pool Policy Matrix comparing Steal versus No-Steal and Force versus No-Force, showing why Steal plus No-Force achieves peak runtime performance at the cost of requiring both Undo and Redo recovery"
    >
      {/* Column headers */}
      <text x="322" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        NO-STEAL
      </text>
      <text x="322" y="39" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Uncommitted dirty pages pinned in RAM until COMMIT
      </text>

      <text x="643" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        STEAL (Allow Eviction)
      </text>
      <text x="643" y="39" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Buffer pool MAY flush uncommitted dirty pages anytime
      </text>

      {/* Row headers */}
      <rect x="12" y="52" width="154" height="96" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="89" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        FORCE
      </text>
      <text x="89" y="102" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        COMMIT must flush ALL
      </text>
      <text x="89" y="116" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        modified data pages
      </text>
      <text x="89" y="130" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        synchronously to disk
      </text>

      <rect x="12" y="158" width="154" height="106" rx="6" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="89" y="194" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        NO-FORCE
      </text>
      <text x="89" y="212" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        COMMIT leaves dirty
      </text>
      <text x="89" y="226" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        data pages in RAM;
      </text>
      <text x="89" y="240" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        flushed lazily later
      </text>

      {/* Cell 1: NO-STEAL + FORCE */}
      <rect x="176" y="52" width="292" height="96" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="192" y="74" fontSize="10.2" fontWeight="700" fill="var(--text)">
        No Undo · No Redo
      </text>
      <text x="192" y="92" fontSize="9.1" fill="var(--ok)">
        ✓ Trivial crash recovery (nothing to repair!)
      </text>
      <text x="192" y="110" fontSize="9.1" fill="var(--danger)">
        ✗ Slowest runtime: random page I/O on every commit
      </text>
      <text x="192" y="126" fontSize="9.1" fill="var(--danger)">
        ✗ Txns larger than Buffer Pool RAM hit Out-of-Memory!
      </text>

      {/* Cell 2: STEAL + FORCE */}
      <rect x="480" y="52" width="326" height="96" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="496" y="74" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Undo Required · No Redo
      </text>
      <text x="496" y="92" fontSize="9.1" fill="var(--ok)">
        ✓ Handles huge transactions (&gt; Buffer Pool RAM)
      </text>
      <text x="496" y="110" fontSize="9.1" fill="var(--danger)">
        ✗ Commit stalls on random page writes (slow OLTP)
      </text>
      <text x="496" y="126" fontSize="9.1" fill="var(--text-muted)">
        Needs Undo log to erase stolen uncommitted pages
      </text>

      {/* Cell 3: NO-STEAL + NO-FORCE */}
      <rect x="176" y="158" width="292" height="106" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="192" y="182" fontSize="10.2" fontWeight="700" fill="var(--text)">
        No Undo · Redo Required
      </text>
      <text x="192" y="200" fontSize="9.1" fill="var(--ok)">
        ✓ Fast commits (append-only sequential redo log)
      </text>
      <text x="192" y="218" fontSize="9.1" fill="var(--danger)">
        ✗ Still cannot run bulk UPDATEs exceeding RAM!
      </text>
      <text x="192" y="236" fontSize="9.1" fill="var(--text-muted)">
        Pins uncommitted pages in RAM until commit
      </text>

      {/* Cell 4: STEAL + NO-FORCE (WINNER) */}
      <rect
        x="480"
        y="158"
        width="326"
        height="106"
        rx="8"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="2.2"
      />
      <text x="496" y="179" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        ★ STEAL + NO-FORCE (Production Standard)
      </text>
      <text x="496" y="197" fontSize="9.2" fontWeight="600" fill="var(--text)">
        Undo + Redo via Write-Ahead Log (WAL)
      </text>
      <text x="496" y="215" fontSize="9" fill="var(--text-secondary)">
        ✓ Fastest OLTP: sequential WAL append on commit
      </text>
      <text x="496" y="232" fontSize="9" fill="var(--text-secondary)">
        ✓ Unlimited txn size: dirty pages evicted freely
      </text>
      <text x="506" y="248" fontSize="8.6" fill="var(--text-muted)">
        (PostgreSQL, MySQL InnoDB, SQL Server)
      </text>
    </svg>
  );
}

function WalTwoGoldenRulesSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Write-Ahead Logging Two Golden Rules: Rule 1 flushes the WAL record to disk before its dirty data page can be written; Rule 2 flushes all transaction WAL records including COMMIT before acknowledging the client"
    >
      <defs>
        <marker
          id="wal61_ruleAcc"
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
          id="wal61_ruleOk"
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
          id="wal61_rulePurp"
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

      {/* Top Row: Volatile RAM */}
      <rect x="16" y="12" width="788" height="92" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="30" y="31" fontSize="10" fontWeight="700" fill="var(--text-muted)">
        VOLATILE RAM (Lost on Power Failure)
      </text>

      <rect x="34" y="42" width="230" height="50" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="149" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        WAL Log Buffer (Sequential)
      </text>
      <text x="149" y="79" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        [Rec #1: T1 P2] [Rec #2: T1 COMMIT]
      </text>

      <rect x="314" y="42" width="236" height="50" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="432" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Buffer Pool (Dirty Data Pages)
      </text>
      <text x="432" y="79" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Dirty P1 (Rec #0) | Dirty P2 (Rec #1)
      </text>

      <rect x="598" y="42" width="190" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="693" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        SQL Client Session
      </text>
      <text x="693" y="79" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Awaiting COMMIT ACK
      </text>

      {/* Bottom Row: Non-Volatile Disk */}
      <rect x="16" y="148" width="788" height="90" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="30" y="167" fontSize="10" fontWeight="700" fill="var(--text-muted)">
        STABLE STORAGE (NVMe SSD / Disk — Survives Crash)
      </text>

      <rect x="34" y="178" width="336" height="48" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="202" y="197" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Append-Only WAL File (Sequential fsync)
      </text>
      <text x="202" y="214" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Sequential WAL Segment | Synced thru Rec #2
      </text>

      <rect x="414" y="178" width="374" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="601" y="197" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Heap &amp; Index Data Files (Random Page Writes)
      </text>
      <text x="601" y="214" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Flushed lazily by background writer / checkpointer
      </text>

      {/* Step 1: Log Buffer -> WAL File */}
      <path d="M 149 92 L 149 175" stroke="var(--purple)" strokeWidth="2.4" markerEnd="url(#wal61_rulePurp)" />
      <rect x="40" y="114" width="218" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="149" y="130" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--purple)">
        FIRST: Flush WAL via fsync()!
      </text>

      {/* Rule 1 Gate: WAL -> Data Page Flush */}
      <path d="M 432 92 L 432 175" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 3" markerEnd="url(#wal61_ruleAcc)" />
      <rect x="292" y="114" width="268" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="426" y="130" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--accent)">
        RULE 1: Log record on disk BEFORE page flush!
      </text>

      {/* Rule 2 Gate: WAL -> Client ACK */}
      <path d="M 370 198 C 560 198, 693 150, 693 95" fill="none" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#wal61_ruleOk)" />
      <rect x="562" y="114" width="236" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="680" y="130" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        RULE 2: ACK client ONLY after COMMIT fsync!
      </text>
    </svg>
  );
}

function PhysiologicalLoggingSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Physical byte-level logging, Logical SQL-level logging, and Physiological page-physical plus intra-page-logical logging showing why slotted-page compaction breaks pure physical logging"
    >
      {/* Card 1: Physical */}
      <rect x="14" y="14" width="254" height="222" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="141" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        1. Pure Physical Logging
      </text>
      <text x="141" y="52" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Raw before/after bytes at exact offset
      </text>
      <rect x="28" y="64" width="226" height="44" rx="5" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="38" y="81" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Page 7, bytes [7812..7820]:
      </text>
      <text x="38" y="98" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        0x01F4 → 0x0190 (raw diff)
      </text>
      <text x="28" y="130" fontSize="9.1" fontWeight="700" fill="var(--danger)">
        Why it breaks on Slotted Pages:
      </text>
      <text x="28" y="147" fontSize="8.9" fill="var(--text-secondary)">
        • Another txn triggers in-page compaction
      </text>
      <text x="28" y="162" fontSize="8.9" fill="var(--text-secondary)">
        • Tuple moves from offset 7812 → 8040!
      </text>
      <text x="28" y="177" fontSize="8.9" fill="var(--text-secondary)">
        • Undoing byte 7812 now CORRUPTS
      </text>
      <text x="28" y="192" fontSize="8.9" fill="var(--text-secondary)">
        another row! (Needs page-level locks!)
      </text>
      <text x="28" y="220" fontSize="8.8" fontWeight="600" fill="var(--text-muted)">
        Huge logs for B+Tree splits too.
      </text>

      {/* Card 2: Logical */}
      <rect x="283" y="14" width="254" height="222" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" />
      <text x="410" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        2. Pure Logical Logging
      </text>
      <text x="410" y="52" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        High-level SQL operation statement
      </text>
      <rect x="297" y="64" width="226" height="44" rx="5" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="307" y="81" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        UPDATE accts SET bal = bal - 100
      </text>
      <text x="307" y="98" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        WHERE id = 42 AND ts &lt; NOW();
      </text>
      <text x="297" y="130" fontSize="9.1" fontWeight="700" fill="var(--warn)">
        Why it breaks on Crash Recovery:
      </text>
      <text x="297" y="147" fontSize="8.9" fill="var(--text-secondary)">
        • Non-deterministic: NOW(), RANDOM()
      </text>
      <text x="297" y="162" fontSize="8.9" fill="var(--text-secondary)">
        • Multi-page crash: 3 of 10 pages flushed,
      </text>
      <text x="297" y="177" fontSize="8.9" fill="var(--text-secondary)">
        7 not — re-running SQL double-applies!
      </text>
      <text x="297" y="192" fontSize="8.9" fill="var(--text-secondary)">
        • Impossible to know which pages ran.
      </text>
      <text x="297" y="220" fontSize="8.8" fontWeight="600" fill="var(--text-muted)">
        Used for SQL replication streams, not crash WAL.
      </text>

      {/* Card 3: Physiological (Winner) */}
      <rect
        x="552"
        y="14"
        width="254"
        height="222"
        rx="8"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="2"
      />
      <text x="679" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. ★ Physiological Logging
      </text>
      <text x="679" y="52" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Physical to Page + Logical within Page
      </text>
      <rect x="566" y="64" width="226" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="576" y="81" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Page 7 (physical page_id)
      </text>
      <text x="576" y="98" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Slot 2: col[bal] $500 → $400
      </text>
      <text x="566" y="130" fontSize="9.1" fontWeight="700" fill="var(--ok)">
        Best of Both Worlds (ARIES Standard):
      </text>
      <text x="566" y="147" fontSize="8.9" fill="var(--text-secondary)">
        ✓ Compaction-safe: Slot 2 stays valid
      </text>
      <text x="566" y="162" fontSize="8.9" fill="var(--text-secondary)">
        even if tuple bytes shift inside Page 7!
      </text>
      <text x="566" y="177" fontSize="8.9" fill="var(--text-secondary)">
        ✓ Self-contained on 1 page → per-page log
      </text>
      <text x="566" y="192" fontSize="8.9" fill="var(--text-secondary)">
        version makes replay idempotent (safe 2×)!
      </text>
      <text x="566" y="220" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Used by PostgreSQL, InnoDB, DB2, SQL Server.
      </text>
    </svg>
  );
}

/* ============================================================
   Section 7.1.2 Visual SVGs
   ============================================================ */

function LsnAnatomySvg() {
  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Log Sequence Number (LSN) architecture linking WAL records via prevLSN backward chains, Buffer Pool data page headers via pageLSN, the flushedLSN write-ahead barrier, and the on-disk Master Record pointing to the latest checkpoint"
    >
      <defs>
        <marker
          id="wal61_lsnPrev"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
        <marker
          id="wal61_lsnLink"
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
          id="wal61_lsnOk"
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

      {/* Top: WAL Stream */}
      <rect x="14" y="12" width="792" height="122" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="28" y="31" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Write-Ahead Log (Monotonically Increasing 64-bit Byte Offset = LSN)
      </text>

      {/* WAL Records */}
      {[
        { x: 28, lsn: 'LSN 30', prev: 'prev: —', body: 'T2 UPD P1', tone: 'var(--border-strong)', bg: 'var(--bg-elevated)' },
        { x: 184, lsn: 'LSN 40', prev: 'CKPT', body: 'Checkpoint', tone: 'var(--ok)', bg: 'var(--ok-soft)' },
        { x: 340, lsn: 'LSN 50', prev: 'prev: —', body: 'T1 UPD P2', tone: 'var(--accent)', bg: 'var(--accent-soft)' },
        { x: 496, lsn: 'LSN 60', prev: 'prev: 30', body: 'T2 UPD P1', tone: 'var(--purple)', bg: 'var(--purple-soft)' },
        { x: 652, lsn: 'LSN 70', prev: 'prev: 50', body: 'T1 COMMIT', tone: 'var(--warn)', bg: 'var(--warn-soft)' },
      ].map((r) => (
        <g key={r.lsn}>
          <rect x={r.x} y="44" width="142" height="58" rx="6" fill={r.bg} stroke={r.tone} strokeWidth="1.5" />
          <text x={r.x + 10} y="62" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {r.lsn}
          </text>
          <text x={r.x + 132} y="62" textAnchor="end" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {r.prev}
          </text>
          <text x={r.x + 10} y="84" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {r.body}
          </text>
        </g>
      ))}

      {/* prevLSN backward curve 60 -> 30 */}
      <path
        d="M 567 102 C 567 126, 99 126, 99 105"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="1.8"
        strokeDasharray="4 2"
        markerEnd="url(#wal61_lsnPrev)"
      />
      <rect x="276" y="110" width="148" height="18" rx="3" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="350" y="122" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        T2 prevLSN chain (Undo!)
      </text>

      {/* flushedLSN Vertical Barrier */}
      <line x1="645" y1="36" x2="645" y2="132" stroke="var(--danger)" strokeWidth="2.4" strokeDasharray="4 2" />
      <rect x="566" y="18" width="158" height="19" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="645" y="31" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--danger)">
        flushedLSN = 60 (On Disk)
      </text>
      <text x="729" y="31" textAnchor="start" fontSize="8.2" fill="var(--text-muted)">
        RAM only ↓
      </text>

      {/* Bottom Left: Master Record */}
      <rect x="14" y="152" width="234" height="100" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="131" y="173" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Master Record (Fixed Disk Block)
      </text>
      <text x="131" y="194" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        lastCheckpointLSN = 40
      </text>
      <text x="131" y="214" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        PostgreSQL: pg_control file
      </text>
      <text x="131" y="230" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Tells crash recovery where to start!
      </text>
      <path d="M 196 152 L 246 104" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#wal61_lsnOk)" />

      {/* Bottom Middle: Buffer Pool Page P1 (Safe to Flush) */}
      <rect x="266" y="152" width="260" height="100" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="396" y="172" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Buffer Pool Frame: Page P1 (Header)
      </text>
      <rect x="282" y="182" width="228" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="396" y="198" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        pageLSN = 60  |  checksum  |  slots
      </text>
      <text x="396" y="223" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        ✓ pageLSN (60) ≤ flushedLSN (60)
      </text>
      <text x="396" y="239" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        WAL Rule 1 satisfied → Safe to evict P1!
      </text>
      <path d="M 466 152 L 548 104" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#wal61_lsnLink)" />

      {/* Bottom Right: Buffer Pool Page P2 (Blocked if pageLSN > flushedLSN) */}
      <rect x="544" y="152" width="262" height="100" rx="8" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="675" y="172" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Unflushed Page P9 (LSN 75 in RAM WAL)
      </text>
      <rect x="560" y="182" width="230" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="675" y="198" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        pageLSN = 75  |  dirty = true
      </text>
      <text x="675" y="223" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        ✗ pageLSN (75) &gt; flushedLSN (60)
      </text>
      <text x="675" y="239" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Eviction MUST flush WAL to ≥ 75 first!
      </text>
    </svg>
  );
}

function SharpVsFuzzyCheckpointSvg() {
  return (
    <svg
      viewBox="0 0 820 254"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Timeline comparing Sharp Stop-the-World Checkpoints that freeze all OLTP traffic versus ARIES Fuzzy Checkpoints that capture live ATT and DPT snapshots without blocking concurrent transactions"
    >
      {/* Top: Sharp Checkpoint */}
      <rect x="14" y="12" width="792" height="106" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="28" y="32" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Naive Approach: Sharp (Stop-the-World) Checkpoint
      </text>
      <text x="790" y="32" textAnchor="end" fontSize="9" fontWeight="600" fill="var(--danger)">
        p99 Latency Spike: Seconds to Minutes!
      </text>

      {/* Timeline bar */}
      <line x1="34" y1="74" x2="786" y2="74" stroke="var(--border-strong)" strokeWidth="2" />
      <rect x="42" y="52" width="160" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="122" y="71" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        Normal OLTP Traffic
      </text>
      <text x="122" y="86" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        T1, T2 running…
      </text>

      <rect x="206" y="46" width="388" height="56" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="400" y="67" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        ⛔ FREEZE ALL NEW TRANSACTIONS
      </text>
      <text x="400" y="83" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        1. Drain active txns  →  2. Flush ALL dirty pages (GBs!)  →  3. Write Checkpoint
      </text>
      <text x="400" y="96" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        Unusable in production OLTP!
      </text>

      <rect x="604" y="52" width="178" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="693" y="71" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        OLTP Resumes
      </text>
      <text x="693" y="86" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Users already timed out!
      </text>

      {/* Bottom: Fuzzy Checkpoint */}
      <rect x="14" y="132" width="792" height="110" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="28" y="153" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Production Standard: ARIES Fuzzy Checkpoint (Zero Traffic Freeze)
      </text>
      <text x="790" y="153" textAnchor="end" fontSize="9" fontWeight="700" fill="var(--ok)">
        Non-blocking · Continuous OLTP
      </text>

      {/* Concurrent txn bars */}
      <rect x="42" y="166" width="590" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="52" y="179" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        T1 (keeps running right across BEGIN &amp; END checkpoint!)
      </text>

      <rect x="272" y="191" width="460" height="20" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="282" y="204" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--purple)">
        T2 (starts mid-ckpt, edits P5 — caught by post-BEGIN WAL scan!)
      </text>

      {/* BEGIN and END checkpoint vertical markers */}
      <line x1="216" y1="160" x2="216" y2="236" stroke="var(--ok)" strokeWidth="2.4" />
      <rect x="116" y="216" width="200" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="216" y="229" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        BEGIN_CHECKPOINT (LSN 40)
      </text>

      <line x1="566" y1="160" x2="566" y2="236" stroke="var(--ok)" strokeWidth="2.4" />
      <rect x="406" y="216" width="320" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="566" y="229" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        END_CHECKPOINT (ATT + DPT) → Update MasterRecord
      </text>
    </svg>
  );
}

function GroupCommitPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 132"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Group Commit batches 50 to 500 concurrent committing transactions in the in-memory WAL log buffer and commits them all with a single sequential write and fsync barrier"
    >
      <defs>
        <marker
          id="wal61_gcArr"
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

      <rect x="12" y="8" width="220" height="116" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="122" y="26" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Concurrent Committing Txns
      </text>
      {['T101 COMMIT', 'T102 COMMIT', 'T103 COMMIT', '… T228 COMMIT'].map((t, idx) => (
        <g key={t}>
          <rect
            x="28"
            y={34 + idx * 21}
            width="188"
            height="17"
            rx="4"
            fill="var(--accent-soft)"
            stroke="var(--accent-border)"
          />
          <text
            x="122"
            y={46 + idx * 21}
            textAnchor="middle"
            fontSize="8.3"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {t}
          </text>
        </g>
      ))}

      <path d="M 232 66 L 274 66" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#wal61_gcArr)" />

      {/* WAL Buffer Batch */}
      <rect x="278" y="10" width="248" height="112" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="402" y="29" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Group Commit Leader (1 Batch)
      </text>
      <text x="402" y="46" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        1. All 128 txns append to RAM WAL buffer
      </text>
      <text x="402" y="61" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        2. Leader issues ONE sequential write()
      </text>
      <text x="402" y="76" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--ok)">
        3. ONE fsync() flushes all 128 commits!
      </text>
      <text x="402" y="95" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        128 × ~120 B = 15 KiB → ~250 µs total
      </text>
      <text x="402" y="111" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
        Amortized cost: ~2 µs / commit!
      </text>

      <path d="M 526 66 L 568 66" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#wal61_gcArr)" />

      {/* Disk + Wakeup */}
      <rect x="572" y="10" width="236" height="112" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="690" y="29" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        NVMe SSD WAL + Wake All
      </text>
      <rect x="588" y="40" width="204" height="30" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="690" y="59" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        flushedLSN += 15,360 B
      </text>
      <text x="690" y="89" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--ok)">
        ✓ Leader wakes all 128 waiting clients
      </text>
      <text x="690" y="106" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        100% strict ACID Durability preserved!
      </text>
    </svg>
  );
}

/* ============================================================
   Topic 7.1 Export
   ============================================================ */

export const walAndDurabilityTopic: Topic = {
  id: 'wal-and-durability',
  number: '7.1',
  title: 'Crash Durability, Steal/No-Force & Write-Ahead Logging',
  summary:
    'Why volatile buffer pools shatter naive ACID guarantees, Härder & Reuter’s Steal/Force 2×2 matrix, Write-Ahead Logging’s Two Golden Rules, Physiological Logging, LSN linkage, Fuzzy Checkpoints, and Group Commit.',
  status: 'ready',
  sections: [
    /* ========================================================
       Section 7.1.1 — Concept (7 slides)
       ======================================================== */
    {
      id: 'steal-no-force-wal-rules',
      number: '7.1.1',
      title: 'Crash Failures, Steal/No-Force & Write-Ahead Logging',
      depth: 'concept',
      summary:
        'Build crash durability from first principles: how power loss creates the twin Undo/Redo problems, the Steal/No-Force buffer pool policy matrix, WAL’s Two Golden Rules, and why slotted pages demand Physiological Logging.',
      prerequisites: [
        'Chapter 3 (Fixed-size pages, slotted-page compaction, buffer pool dirty pages & eviction)',
        'Chapter 6 (Transactions, ACID Atomicity & Durability, COMMIT & ABORT)',
      ],
      terms: [
        'crash recovery',
        'Undo',
        'Redo',
        'Steal',
        'No-Steal',
        'Force',
        'No-Force',
        'Write-Ahead Logging',
        'WAL',
        'physical logging',
        'logical logging',
        'physiological logging',
      ],
      slides: [
        {
          id: 'crash-problem-worked-transfer',
          title: 'Why Power Loss Breaks Naive Buffer Pools',
          subtitle:
            'In Chapter 3 we buffered dirty pages in fast volatile DRAM; in Chapter 6 we promised Atomicity and Durability. Power failure puts those two goals on a direct collision course.',
          tag: 'Motivating Problem',
          fragments: 3,
          takeaway:
            'A volatile buffer pool creates two mirror-image crash hazards: uncommitted pages leaked to disk (need Undo) and committed pages lost in RAM (need Redo).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CrashTransferFailureSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Undo Problem (Atomicity)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If the buffer pool evicts dirty page <code>P1</code> (holding Account A)
                      belonging to an <strong>uncommitted</strong> transaction <code>T1</code> and
                      power fails, disk reflects half a transfer. Recovery must{' '}
                      <strong>Undo</strong> it.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Redo Problem (Durability)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If transaction <code>T1</code> returns <code>COMMIT OK</code> while dirty
                      pages <code>P1</code> (A) and <code>P2</code> (B) sit only in volatile{' '}
                      <strong>DRAM</strong> (main memory) and power fails, those edits vanish.
                      Recovery must <strong>Redo</strong> them.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. The Core Tension
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      We want RAM speed for random page updates <em>and</em> disk safety across
                      sudden power loss, kernel panics, or OOM kills.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['crash recovery', 'Undo', 'Redo'],
          notes: (
            <>
              <p>
                In Chapter 3, we built a <strong>Buffer Pool Manager</strong> in DRAM so the
                database avoids paying ~50 µs–10 ms of disk I/O on every row read or update. In
                Chapter 6, we defined the <strong>ACID</strong> contract: every transaction must be{' '}
                <strong>Atomic</strong> (all-or-nothing) and <strong>Durable</strong> (once{' '}
                <code>COMMIT</code> returns to the client, its effects survive any subsequent
                crash).
              </p>
              <p>
                Consider a classic <code>$100</code> bank transfer <code>T1</code> moving money from
                Account A (stored on page <code>P1</code>) to Account B (stored on page{' '}
                <code>P2</code>), illustrated in the two panels above:
              </p>
              <ul>
                <li>
                  <strong>Left Panel — Hazard A (Broken Atomicity):</strong> <code>T1</code> debits
                  Account A (<code>$500 → $400</code>) in the volatile DRAM buffer pool. Before{' '}
                  <code>T1</code> credits Account B or commits, memory pressure forces the buffer
                  pool to evict dirty page <code>P1</code> to disk. Power fails immediately
                  afterward. On reboot, disk shows <code>P1 = $400</code> and <code>P2 = $500</code>{' '}
                  (total <code>$900 ≠ $1,000</code>) — <code>$100</code> vanished! The recovery
                  manager needs enough durable information to <strong>Undo</strong> (roll back){' '}
                  <code>T1</code>&apos;s partial effect.
                </li>
                <li>
                  <strong>Right Panel — Hazard B (Lost Durability):</strong> <code>T1</code> updates
                  both <code>P1 ($400)</code> and <code>P2 ($600)</code> in DRAM and tells the
                  client <code>COMMIT OK</code>. Because writing random data pages to disk is slow,
                  the buffer pool holds <code>P1</code> and <code>P2</code> dirty in RAM. Power
                  fails 5 milliseconds later before the background flush runs. On reboot, both disk
                  accounts still hold <code>$500</code> even though the client saw{' '}
                  <code>Confirmed</code>. The recovery manager must <strong>Redo</strong> (re-apply){' '}
                  <code>T1</code>&apos;s committed edits.
                </li>
              </ul>
              <Callout kind="invariant" title="Crash Recovery’s Formal Goal">
                After any fail-stop crash (power loss, OS crash, process kill), recovery must leave
                the database containing <strong>all</strong> modifications of every transaction that
                committed before the crash (Durability) and <strong>none</strong> of the
                modifications of any transaction that did not commit before the crash (Atomicity).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Principles of Transaction-Oriented Database Recovery',
              authors: 'Theo Härder & Andreas Reuter',
              venue: 'ACM Computing Surveys, Vol. 15, No. 4',
              year: 1983,
              note: 'Canonical paper that coined the ACID acronym and classified crash recovery mechanisms.',
            },
          ],
        },
        {
          id: 'steal-force-matrix',
          title: 'The 2×2 Buffer Pool Policy Matrix: Steal vs. Force',
          subtitle:
            'Härder & Reuter (1983) showed that every database recovery architecture is determined by two independent buffer pool policy decisions.',
          tag: 'Taxonomy',
          fragments: 2,
          takeaway:
            'Steal governs whether uncommitted dirty pages may be written to disk (requiring Undo); Force governs whether COMMIT must flush dirty data pages (avoiding Redo).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StealForceMatrixSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Axis 1: Steal vs. No-Steal (Controls Undo)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Steal:</strong> Buffer pool <em>may</em> evict and flush a frame
                      holding uncommitted edits → needs <strong>Undo</strong>.{' '}
                      <strong>No-Steal:</strong> Uncommitted dirty pages stay pinned in RAM until
                      commit → no Undo needed.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Axis 2: Force vs. No-Force (Controls Redo)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Force:</strong> Every page dirtied by a transaction must be flushed to
                      disk before <code>COMMIT</code> returns → no Redo needed.{' '}
                      <strong>No-Force:</strong> Pages flush lazily → needs <strong>Redo</strong>.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Steal', 'No-Steal', 'Force', 'No-Force'],
          notes: (
            <>
              <p>
                Every storage engine faces two orthogonal questions about how its Buffer Pool
                Manager interacts with the Transaction Manager:
              </p>
              <ol>
                <li>
                  <strong>Steal Policy:</strong> Can the buffer pool &quot;steal&quot; a frame
                  containing an <em>uncommitted</em> transaction&apos;s dirty page and write it to
                  disk to free up RAM for another query?
                  <ul>
                    <li>
                      <code>NO-STEAL</code> forbids flushing uncommitted pages. Recovery never needs{' '}
                      <strong>Undo</strong> because uncommitted data can never pollute disk.
                    </li>
                    <li>
                      <code>STEAL</code> permits flushing uncommitted pages at any time. Recovery{' '}
                      <strong>must support Undo</strong> to scrub uncommitted pages after a crash.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Force Policy:</strong> Must the engine &quot;force&quot; every data page
                  modified by a committing transaction to disk before telling the client{' '}
                  <code>COMMIT OK</code>?
                  <ul>
                    <li>
                      <code>FORCE</code> flushes every touched heap and B+Tree page synchronously at
                      commit. Recovery never needs <strong>Redo</strong> because committed pages are
                      already on disk.
                    </li>
                    <li>
                      <code>NO-FORCE</code> lets dirty data pages linger in RAM so multiple commits
                      can coalesce edits to the same hot page before a single background write.
                      Recovery <strong>must support Redo</strong>.
                    </li>
                  </ul>
                </li>
              </ol>
              <Callout kind="research" title="Härder & Reuter (1983)">
                In their landmark 1983 <em>ACM Computing Surveys</em> paper, Theo Härder and Andreas
                Reuter introduced both the <strong>ACID</strong> acronym and this exact 2×2
                Steal/Force taxonomy, proving that recovery complexity trades off directly against
                normal-operation throughput.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Principles of Transaction-Oriented Database Recovery',
              authors: 'Theo Härder & Andreas Reuter',
              venue: 'ACM Computing Surveys',
              year: 1983,
            },
          ],
        },
        {
          id: 'why-steal-no-force',
          title: 'Why Every Production RDBMS Chooses Steal + No-Force',
          subtitle:
            'No-Steal + Force makes crash recovery trivial — so why do PostgreSQL, MySQL InnoDB, SQL Server, and Oracle all choose the hardest quadrant?',
          tag: 'Trade-Off',
          fragments: 3,
          takeaway:
            'Steal + No-Force maximizes normal-case OLTP speed (1 sequential log flush instead of N random page flushes) and supports transactions larger than RAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Disk I/O Cost of a 5-Page OLTP Transaction Commit (1 Heap + 4 Index Pages)"
                defaultScale="log"
                items={[
                  {
                    label: 'Force (HDD)',
                    sublabel: 'Hard Disk Drive: 5 random 8 KiB seeks (~8 ms each)',
                    value: 40000,
                    displayValue: '~40,000 µs',
                    tone: 'danger',
                  },
                  {
                    label: 'Force (NVMe SSD)',
                    sublabel: 'Non-Volatile Memory Express SSD: 5 random writes + flush',
                    value: 900,
                    displayValue: '~900 µs',
                    tone: 'warn',
                  },
                  {
                    label: 'No-Force + WAL (NVMe)',
                    sublabel: '1 sequential 400 B log append + fsync() OS disk flush',
                    value: 180,
                    displayValue: '~180 µs',
                    tone: 'accent',
                  },
                  {
                    label: 'No-Force + Group Commit',
                    sublabel: '100 commits amortized over 1 fsync() (transactions/sec: TPS)',
                    value: 2,
                    displayValue: '~2 µs / txn',
                    tone: 'ok',
                  },
                ]}
                footnote="Illustrative commit-path storage latency for Online Transaction Processing (OLTP). No-Force also coalesces 1,000 updates to a hot counter page into ONE eventual disk write!"
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why No-Steal Fails
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A batch job updating 50M rows (<code>40 GB</code> of dirty pages) on a{' '}
                      <code>16 GB</code> buffer pool simply cannot fit in RAM —{' '}
                      <code>NO-STEAL</code> aborts with Out-Of-Memory!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why Force Fails
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Updating 1 row with 4 secondary B+Tree indexes dirties 5 scattered 8–16 KiB
                      pages. <code>FORCE</code> pays 40–80 KiB of random I/O per commit instead of
                      one compact ~300 B sequential log record.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Optimize the 99.999% Case
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Crashes are rare; commits happen millions of times per minute.{' '}
                      <strong>Steal + No-Force</strong> converts random writes into sequential log
                      appends and pays the Undo/Redo cost only after crashes.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Steal', 'No-Force', 'write coalescing'],
          notes: (
            <>
              <p>
                A fundamental systems engineering principle is to{' '}
                <strong>optimize for the common case (normal execution)</strong> and push complexity
                into the rare case (crash recovery).
              </p>
              <ul>
                <li>
                  <strong>Write Coalescing under No-Force:</strong> Suppose 500 transactions per
                  second update different rows on the same hot 8 KiB B+Tree leaf page. Under{' '}
                  <code>FORCE</code>, the database must write that 8 KiB page to disk 500 times per
                  second (4 MB/s for one hot page). Under <code>NO-FORCE</code>, those 500 updates
                  modify the same RAM frame and only emit tiny sequential log records; the
                  background writer flushes the 8 KiB page once every few seconds.
                </li>
                <li>
                  <strong>Unbounded Transaction Footprint under Steal:</strong> Long-running ETL
                  loads, schema migrations (<code>ALTER TABLE</code>), and bulk{' '}
                  <code>DELETE</code> statements routinely dirty far more pages than fit in the
                  buffer pool. <code>STEAL</code> lets the eviction policy (Clock-Sweep / LRU-K from
                  Chapter 3) reclaim dirty frames smoothly without stalling or failing large
                  transactions.
                </li>
              </ul>
              <Callout kind="production" title="Every Major OLTP Engine Uses Steal + No-Force">
                PostgreSQL, MySQL InnoDB, SQLite (in WAL mode), Oracle, IBM DB2, and Microsoft SQL
                Server all run <strong>Steal + No-Force</strong> backed by a Write-Ahead Log.
                (PostgreSQL&apos;s MVCC design avoids in-place overwriting of old tuple versions, so
                it doesn&apos;t need traditional ARIES Undo to restore old values on crash —
                aborted tuples are simply invisible via transaction status metadata and cleaned later
                by <code>VACUUM</code> — yet it still enforces strict WAL-before-page-flush!)
              </Callout>
            </>
          ),
        },
        {
          id: 'wal-two-golden-rules',
          title: 'Write-Ahead Logging (WAL): The Two Golden Rules',
          subtitle:
            'How can Steal + No-Force be 100% crash-safe? By recording every change in an append-only Write-Ahead Log on stable storage strictly BEFORE two critical events.',
          tag: 'Core Invariant',
          fragments: 3,
          takeaway:
            'WAL Rule 1 (Log before Page Eviction) guarantees Atomicity/Undo; WAL Rule 2 (Log before Commit ACK) guarantees Durability/Redo.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <WalTwoGoldenRulesSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      What Is a WAL?
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A <strong>Write-Ahead Log (WAL)</strong> is a sequential, append-only file on
                      durable storage recording every modification&apos;s <em>before-image</em>{' '}
                      (Undo) and <em>after-image</em> (Redo), plus <code>COMMIT</code>/
                      <code>ABORT</code> markers.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Golden Rule 1 (Enables Steal)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Flush a change&apos;s WAL record to stable disk <strong>BEFORE</strong> its
                      dirty data page is written to disk. Guarantees we can always{' '}
                      <strong>Undo</strong> a stolen uncommitted page!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Golden Rule 2 (Enables No-Force)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Flush all WAL records of a transaction — including its <code>COMMIT</code>{' '}
                      record — to stable disk via <code>fsync()</code> (the OS durable disk-flush
                      barrier) <strong>BEFORE</strong> sending the commit acknowledgment (
                      <code>ACK</code>) to the client. Guarantees we can always{' '}
                      <strong>Redo</strong> it!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Write-Ahead Logging', 'WAL', 'WAL Rule 1', 'WAL Rule 2'],
          notes: (
            <>
              <p>
                A <strong>Write-Ahead Log (WAL)</strong> turns random, multi-page disk durability
                into a single sequential append stream. Every time a transaction modifies a page in
                the buffer pool, it first creates a compact log record in an in-memory{' '}
                <strong>WAL Log Buffer</strong>.
              </p>
              <p>
                The entire correctness of crash recovery rests on strictly enforcing two ordering
                barriers (known as the <strong>WAL Protocol</strong>):
              </p>
              <ol>
                <li>
                  <strong>Rule 1 — Force-Log-Before-Page-Flush (Undo Safety):</strong> Before the
                  buffer pool evicts or checkpoints a dirty data page <code>P</code> to disk, every
                  WAL record describing modifications present on <code>P</code> must already be
                  durable on disk. <em>Why?</em> If <code>P</code> hit disk first and power failed
                  before the log record reached disk, recovery would have no record of the old
                  before-image and could never undo the uncommitted modification!
                </li>
                <li>
                  <strong>Rule 2 — Force-Log-At-Commit (Redo Safety):</strong> A transaction is not
                  considered committed — and the server must NEVER return <code>COMMIT OK</code> to
                  the client — until all of its log records, ending with its <code>COMMIT</code>{' '}
                  record, have been durably flushed (<code>fsync()</code>) to the WAL on disk.{' '}
                  <em>Why?</em> Once the <code>COMMIT</code> record is on disk, even if every dirty
                  data page in RAM vanishes one microsecond later, recovery can replay the WAL to
                  reconstruct every committed page.
                </li>
              </ol>
              <Callout kind="pitfall" title="What About PostgreSQL synchronous_commit = off?">
                Setting <code>synchronous_commit = off</code> intentionally relaxes{' '}
                <strong>Rule 2</strong>: the server returns <code>COMMIT OK</code> as soon as the{' '}
                <code>COMMIT</code> record sits in the RAM WAL buffer, flushing asynchronously every
                few milliseconds. It <em>never</em> breaks database consistency (Rule 1 is still
                strictly enforced!), so you never get corrupted tables — but a crash can lose the
                last few milliseconds of acknowledged transactions.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'PostgreSQL 16 Documentation — Write-Ahead Logging (WAL) Reliability',
              venue: 'PostgreSQL Global Development Group',
            },
          ],
        },
        {
          id: 'wal-worked-transfer-trace',
          title: 'Worked Trace: How WAL Repairs Hazard A & Hazard B',
          subtitle:
            'Step through the $100 transfer (P1: $500→$400, P2: $500→$600) with concrete Log Sequence Numbers (LSN 10, 20, 30) and page/dirty-table states.',
          tag: 'Worked Trace',
          takeaway:
            'Each WAL update carries an LSN, before-image (Undo), and after-image (Redo); pageLSN and flushedLSN enforce Rule 1 before eviction and guide idempotent Redo after a commit.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-banner" style={{ padding: '0.45rem 0.72rem', fontSize: '0.78rem' }}>
                <span>
                  <strong>Key Counters:</strong> Each log entry gets a sequential{' '}
                  <strong>LSN (Log Sequence Number)</strong> (<code>10, 20, 30</code>). Each page
                  header stores <code>pageLSN</code> (newest edit applied); RAM tracks{' '}
                  <code>flushedLSN</code> (newest WAL durable on disk) and the{' '}
                  <strong>Dirty Page Table (DPT)</strong> (un-flushed pages + earliest{' '}
                  <code>recLSN</code>).
                </span>
              </div>
              <StateTrace
                title="Tracing $100 Transfer T1 Through WAL Rule 1 (Undo) & Rule 2 (Redo)"
                columns={['Storage Component', 'Current State', 'Change']}
                steps={[
                  {
                    label: '1. RAM Edits',
                    summary:
                      'T1 debits P1 (Account A: $500→$400, LSN 10) and credits P2 (Account B: $500→$600, LSN 20) in RAM. Both pages enter the Dirty Page Table (DPT).',
                    state: {
                      'RAM Buffer Pool': 'P1=$400 (dirty, pageLSN=10), P2=$600 (dirty, pageLSN=20)',
                      'Dirty Page Table (RAM)': '{ P1: recLSN=10, P2: recLSN=20 }',
                      'RAM WAL Buffer': '[LSN 10: T1, P1, $500→$400], [LSN 20: T1, P2, $500→$600]',
                      'Disk WAL (flushedLSN)': 'empty (flushedLSN = 0)',
                      'Disk Data Pages': 'P1=$500 (pageLSN=0), P2=$500 (pageLSN=0)',
                      'Client Status': 'T1 in progress (no COMMIT)',
                    },
                  },
                  {
                    label: '2. Hazard A (Steal)',
                    status: 'fault',
                    summary:
                      'Eviction steals P1 to disk! Rule 1 checks P1.pageLSN (10) > flushedLSN (0), forcing LSN 10 to Disk WAL (flushedLSN=10) BEFORE P1 writes. Power fails before T1 commits!',
                    state: {
                      'RAM Buffer Pool': 'WIPED by power loss!',
                      'Dirty Page Table (RAM)': 'WIPED (rebuilt on reboot)',
                      'RAM WAL Buffer': 'WIPED (LSN 20 lost; T1 never committed)',
                      'Disk WAL (flushedLSN)': '[LSN 10: T1, P1, before=$500, after=$400] (flushedLSN = 10)',
                      'Disk Data Pages': 'P1=$400 (pageLSN=10, stolen!), P2=$500 (pageLSN=0)',
                      'Client Status': 'No COMMIT ACK — must UNDO LSN 10',
                    },
                  },
                  {
                    label: '3. Hazard A Fixed',
                    status: 'ok',
                    summary:
                      'On reboot, recovery sees LSN 10 in Disk WAL with NO COMMIT record. It applies LSN 10’s before-image ($500) onto P1 — Atomicity restored!',
                    state: {
                      'RAM Buffer Pool': 'Warm recovery buffer',
                      'Dirty Page Table (RAM)': 'Clean after recovery',
                      'RAM WAL Buffer': '—',
                      'Disk WAL (flushedLSN)': '[LSN 10: T1, P1, before=$500, after=$400] (No COMMIT)',
                      'Disk Data Pages': 'P1=$500 (UNDONE!), P2=$500 (Total = $1,000)',
                      'Client Status': 'T1 cleanly rolled back',
                    },
                  },
                  {
                    label: '4. Hazard B (No-Force)',
                    status: 'fault',
                    summary:
                      'Now suppose T1 appends [LSN 30: T1 COMMIT]. Rule 2 fsync()s LSN 10, 20, 30 to Disk WAL (flushedLSN=30) and ACKs client, while P1/P2 stay dirty in RAM. Power fails!',
                    state: {
                      'RAM Buffer Pool': 'WIPED (dirty P1=$400, P2=$600 lost!)',
                      'Dirty Page Table (RAM)': 'Was { P1:10, P2:20 } — WIPED',
                      'RAM WAL Buffer': 'Flushed to disk before ACK',
                      'Disk WAL (flushedLSN)': '[LSN 10: P1 $500→$400], [LSN 20: P2 $500→$600], [LSN 30: COMMIT] (flushedLSN=30)',
                      'Disk Data Pages': 'P1=$500 (pageLSN=0), P2=$500 (pageLSN=0) — stale!',
                      'Client Status': 'Received COMMIT OK! (Must REDO LSN 10 & 20)',
                    },
                  },
                  {
                    label: '5. Hazard B Fixed',
                    status: 'ok',
                    summary:
                      'On reboot, recovery sees [LSN 30: T1 COMMIT] and disk pageLSN (0) < 10, 20. It replays LSN 10 & 20 after-images onto P1 and P2 — Durability restored!',
                    state: {
                      'RAM Buffer Pool': 'Reconstructed P1=$400 (pageLSN=10), P2=$600 (pageLSN=20)',
                      'Dirty Page Table (RAM)': 'Clean after flush',
                      'RAM WAL Buffer': '—',
                      'Disk WAL (flushedLSN)': '[LSN 10, 20, 30] (T1 COMMIT durable)',
                      'Disk Data Pages': 'P1=$400 (pageLSN=10), P2=$600 (pageLSN=20) — Total $1,000',
                      'Client Status': 'COMMIT OK 100% honored',
                    },
                  },
                ]}
              />
            </div>
          ),
          terms: ['before-image', 'after-image', 'Undo', 'Redo'],
          notes: (
            <>
              <p>
                Walk step-by-step through the five states in the trace above to see how{' '}
                <code>LSN 10</code>, <code>LSN 20</code>, and <code>LSN 30</code> coordinate with{' '}
                <code>pageLSN</code>, <code>flushedLSN</code>, and the Dirty Page Table (DPT) to
                guarantee both Atomicity and Durability:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (RAM Edits):</strong> <code>T1</code> updates <code>P1</code> (
                  <code>$500 → $400</code>, creating <code>LSN 10</code>) and <code>P2</code> (
                  <code>$500 → $600</code>, creating <code>LSN 20</code>) only in DRAM. Both pages
                  enter the DPT with their first dirtying LSNs (<code>P1: recLSN=10</code>,{' '}
                  <code>P2: recLSN=20</code>), while <code>flushedLSN</code> on disk is still{' '}
                  <code>0</code>.
                </li>
                <li>
                  <strong>Steps 2–3 (Hazard A — Steal &amp; Undo):</strong> When eviction steals
                  uncommitted <code>P1</code>, WAL Rule 1 checks <code>P1.pageLSN (10) &gt; flushedLSN (0)</code>{' '}
                  and forces <code>LSN 10</code> to disk first (advancing <code>flushedLSN = 10</code>
                  ). After power fails, reboot finds <code>LSN 10</code> in the Disk WAL without any{' '}
                  <code>COMMIT</code> record, so recovery applies <code>LSN 10</code>&apos;s{' '}
                  <code>$500</code> before-image onto <code>P1</code>.
                </li>
                <li>
                  <strong>Steps 4–5 (Hazard B — No-Force &amp; Redo):</strong> When <code>T1</code>{' '}
                  instead commits, it appends <code>LSN 30 (COMMIT)</code>, and WAL Rule 2 calls{' '}
                  <code>fsync()</code> so <code>flushedLSN</code> reaches <code>30</code> before the
                  client receives <code>COMMIT OK</code>. After power wipes RAM, reboot sees{' '}
                  <code>LSN 30 (COMMIT)</code> and checks disk <code>pageLSN (0) &lt; 10, 20</code>,
                  replaying both after-images cleanly.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'physical-logical-physiological-logging',
          title: 'Physical vs. Logical vs. Physiological Logging',
          subtitle:
            'What exactly goes inside a WAL record? Pure byte offsets shatter on slotted-page compaction, while pure SQL breaks on partial crashes.',
          tag: 'Log Granularity',
          fragments: 3,
          takeaway:
            'Physiological logging is physical to the page_id and logical within the page (slot/key), surviving slotted-page compaction while staying idempotent per page.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <PhysiologicalLoggingSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.76rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Byte Coupling vs. Concurrency
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Pure byte offsets force coarse page-level locks so no other transaction can
                      shift offsets; physiological <code>(page_id, slot)</code> indirection keeps
                      fine row-level locks safe.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.76rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      SQL Binlog vs. Crash WAL
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Statement logs (like MySQL&apos;s SQL <em>binlog</em> for replication) cannot
                      tell which of 10 pages flushed before a crash—engines pair them with a
                      separate physiological redo log for crash safety.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.76rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Intact-Page Assumption
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because intra-page actions read the slot directory, the page itself must never
                      be half-written—a physical hazard solved in Section 7.2.2!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['physical logging', 'logical logging', 'physiological logging'],
          notes: (
            <>
              <p>
                Recall from Chapter 3 that inside a <strong>Slotted Page</strong>, tuples can be
                physically shifted toward the end of the page during{' '}
                <strong>in-page compaction</strong> while keeping their Record ID (<code>RID =
                (page_id, slot_num)</code>) invariant.
              </p>
              <p>
                Now imagine two concurrent transactions <code>T1</code> and <code>T2</code> holding{' '}
                <strong>row-level locks</strong> (Chapter 6) on two different rows inside{' '}
                <code>Page 7</code>:
              </p>
              <ol>
                <li>
                  <code>T1</code> updates Row A (at byte offset <code>7812</code>) and logs a pure
                  physical record: <em>&quot;Page 7 bytes [7812..7820]: old=$500, new=$400&quot;</em>.
                </li>
                <li>
                  <code>T2</code> deletes Row B on <code>Page 7</code> and triggers slotted-page
                  compaction, sliding Row A to byte offset <code>8040</code> and reusing bytes{' '}
                  <code>7812..7820</code> for a newly inserted Row C.
                </li>
                <li>
                  <code>T1</code> now aborts! If the engine blindly applies the pure physical Undo
                  at byte offset <code>7812</code>, it overwrites Row C and silently corrupts the
                  page!
                </li>
              </ol>
              <p>
                <strong>Physiological Logging</strong> (introduced in Gray &amp; Reuter and
                formalized in ARIES) solves this cleanly: the log record specifies the{' '}
                <strong>physical page</strong> (<code>Page 7</code>), and inside that page describes
                the <strong>logical operation</strong> (<code>Slot 2: set balance = $500</code>).
                Even if Row A moved to offset <code>8040</code>, looking up <code>Slot 2</code> in
                Page 7&apos;s slot directory always finds Row A cleanly!
              </p>
              <Callout kind="invariant" title="Important Caveat: Page-Level Atomic State">
                Because a physiological record operates logically on a page&apos;s internal slot
                directory, the page itself must be in a <strong>physically consistent</strong>{' '}
                (non-torn) state before a physiological Redo/Undo is applied. We will see in Section
                7.2.2 how PostgreSQL (<code>full_page_writes</code>) and InnoDB (Doublewrite Buffer)
                guarantee this against partial sector writes!
              </Callout>
            </>
          ),
          references: [
            {
              label:
                'ARIES: A Transaction Recovery Method Supporting Fine-Granularity Locking and Partial Rollbacks Using Write-Ahead Logging',
              authors: 'C. Mohan, D. Haderle, B. Lindsay, H. Pirahesh & P. Schwarz',
              venue: 'ACM Transactions on Database Systems (TODS)',
              year: 1992,
            },
          ],
        },
        {
          id: 'check-steal-wal',
          title: 'Retrieval Check: Violating WAL Rule 1 Under Steal',
          subtitle: 'Predict the exact failure mode when buffer pool eviction races ahead of the WAL.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              scenario="Engine policy: STEAL + NO-FORCE. Buggy buffer pool flushes dirty Page P4 (modified by uncommitted T9: balance $1,000 → $0) to disk BEFORE T9's WAL UPDATE record is flushed from the RAM log buffer. Power immediately fails."
              prompt="When the database restarts, what ACID guarantee is permanently broken and why?"
              options={[
                {
                  id: 'a',
                  label: 'Durability is broken — committed changes on P4 were lost',
                  detail: 'Recovery lacks a Redo record for T9',
                },
                {
                  id: 'b',
                  label: 'Atomicity is broken — recovery cannot Undo T9’s stolen write on P4',
                  detail: 'Disk has $0, and no WAL record exists on disk containing the $1,000 before-image',
                },
                {
                  id: 'c',
                  label: 'Nothing breaks — T9 never wrote a COMMIT record so P4 auto-reverts',
                  detail: 'Storage engines discard uncommitted pages automatically without WAL records',
                },
                {
                  id: 'd',
                  label: 'Isolation is broken — another transaction read dirty P4 before the crash',
                  detail: 'Stealing a page releases T9’s exclusive 2PL lock',
                },
              ]}
              correctId="b"
              explanation="Violating WAL Rule 1 (flushing a dirty data page before its log record reaches stable disk) permanently breaks Atomicity. On reboot, disk Page P4 holds $0, the RAM WAL buffer was wiped by power loss, and the on-disk WAL contains zero mention of T9 or the original $1,000 balance. Recovery cannot Undo what was never logged!"
            />
          ),
          notes: (
            <>
              <p>
                Walk through why every distractor is wrong:
              </p>
              <ul>
                <li>
                  <strong>Why (B) is right:</strong> Because <code>P4</code> hit disk before its WAL
                  record left RAM, recovery finds <code>$0</code> on disk with no before-image in the
                  WAL to restore <code>$1,000</code> — permanently breaking Atomicity.
                </li>
                <li>
                  <strong>Why not (A)?</strong> <code>T9</code> never committed, so Durability does
                  not apply to <code>T9</code> — Atomicity does.
                </li>
                <li>
                  <strong>Why not (C)?</strong> Once an in-place page on disk is overwritten with{' '}
                  <code>$0</code>, the old <code>$1,000</code> bytes are physically gone unless a
                  WAL record (or copy-on-write snapshot) preserved them before the overwrite.
                </li>
                <li>
                  <strong>Why not (D)?</strong> Evicting a buffer pool frame does not release
                  logical 2PL transaction locks (locks live in the Lock Manager, independent of
                  buffer pool frames).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },

    /* ========================================================
       Section 7.1.2 — Mechanism (5 slides)
       ======================================================== */
    {
      id: 'lsns-checkpoints-group-commit',
      number: '7.1.2',
      title: 'LSN Architecture, Fuzzy Checkpoints & Group Commit',
      depth: 'mechanism',
      summary:
        'Connect WAL records to data pages using Log Sequence Numbers (LSN, prevLSN, pageLSN, flushedLSN, masterRecord), bound crash recovery time with non-blocking Fuzzy Checkpoints, and scale OLTP throughput 100× with Group Commit.',
      prerequisites: [
        'Section 7.1.1 (Steal/No-Force, WAL Golden Rules 1 & 2, Physiological Logging)',
      ],
      terms: [
        'Log Sequence Number',
        'LSN',
        'prevLSN',
        'pageLSN',
        'flushedLSN',
        'masterRecord',
        'Sharp Checkpoint',
        'Fuzzy Checkpoint',
        'Active Transaction Table',
        'Dirty Page Table',
        'Group Commit',
        'fsync',
      ],
      slides: [
        {
          id: 'lsn-anatomy-linkage',
          title: 'Log Sequence Numbers (LSNs): Linking WAL to Every Page',
          subtitle:
            'How does the engine enforce WAL Rule 1 in O(1) time and know during recovery whether a WAL record is already reflected on a disk page?',
          tag: 'Data Structures',
          fragments: 3,
          takeaway:
            'Five LSN pointers — LSN, prevLSN, pageLSN, flushedLSN, and masterRecord — wire the WAL, buffer pool, and disk pages into a single verifiable timeline.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <LsnAnatomySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      LSN &amp; prevLSN (In WAL)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Every WAL record gets a monotonic 64-bit <strong>LSN</strong> (its byte offset
                      in the log) plus <strong>prevLSN</strong> pointing backward to the{' '}
                      <em>same transaction&apos;s</em> previous record — forming an instant linked
                      list for Undo!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      pageLSN &amp; flushedLSN (Rule 1 Gate)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Every data page header stores <strong>pageLSN</strong> (newest edit applied to
                      that page). RAM tracks <strong>flushedLSN</strong> (newest WAL durable on
                      disk). Evicting a page requires <code>pageLSN ≤ flushedLSN</code>!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      masterRecord (Recovery Entry)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A fixed-location metadata block on disk (e.g., PostgreSQL{' '}
                      <code>pg_control</code>) storing the LSN of the latest completed checkpoint so
                      recovery knows where to begin scanning.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Log Sequence Number', 'LSN', 'prevLSN', 'pageLSN', 'flushedLSN', 'masterRecord'],
          notes: (
            <>
              <p>
                A <strong>Log Sequence Number (LSN)</strong> is a strictly increasing 64-bit integer
                — in PostgreSQL (<code>XLogRecPtr</code>) and InnoDB, it is literally the cumulative
                byte offset from the beginning of the WAL stream (e.g., <code>0/1A4F820</code>).
                Using byte offsets means LSNs are both unique global timestamps <em>and</em> direct
                file addresses!
              </p>
              <p>Five LSN fields coordinate the entire storage engine:</p>
              <ul>
                <li>
                  <strong><code>LSN</code> (per WAL record):</strong> Globally orders every logged
                  event across all transactions.
                </li>
                <li>
                  <strong><code>prevLSN</code> (per WAL record):</strong> Links all records of a
                  single transaction backward (<code>60 → 30 → null</code>). When rolling back{' '}
                  <code>T2</code>, the engine jumps straight along <code>T2</code>&apos;s chain
                  without scanning unrelated transactions&apos; records!
                </li>
                <li>
                  <strong><code>pageLSN</code> (inside every 8/16 KiB page header):</strong> Updated
                  whenever an in-memory modification touches the page. During Redo recovery, if a
                  disk page already has <code>pageLSN ≥ record.LSN</code>, that update is already on
                  disk and is skipped — making Redo <strong>idempotent</strong>!
                </li>
                <li>
                  <strong><code>flushedLSN</code> (single global atomic counter in RAM):</strong>{' '}
                  Updated immediately after each WAL <code>fsync()</code> completes. Before the
                  buffer pool writes any dirty page <code>P</code> to disk, it checks one integer
                  inequality: <code>if (P.pageLSN &gt; flushedLSN) flush_wal_up_to(P.pageLSN)</code>
                  . That single check enforces WAL Rule 1 with a lock-free atomic load on the fast
                  path (taking the WAL flush lock only when <code>pageLSN &gt; flushedLSN</code>)!
                </li>
                <li>
                  <strong><code>masterRecord</code> (fixed disk location):</strong> Atomically
                  updated after a checkpoint finishes so crash recovery does not have to scan the
                  entire log from LSN 0.
                </li>
              </ul>
              <p>
                Walk through the diagram above to verify how every number connects: the Master Record
                points to <code>LSN 40</code> (the last completed checkpoint); <code>T2</code>&apos;s
                record at <code>LSN 60</code> links backward via <code>prevLSN = 30</code>; the
                red barrier shows <code>flushedLSN = 60</code> (so <code>LSN 70</code> is still only
                in RAM); <code>P1</code> (<code>pageLSN = 60 ≤ 60</code>) is safe to evict under
                WAL Rule 1, whereas dirty <code>P9</code> (<code>pageLSN = 75 &gt; 60</code>) is
                blocked until the WAL flushes through at least <code>LSN 75</code>.
              </p>
              <Callout kind="production" title="Inspecting LSNs Live in PostgreSQL">
                In PostgreSQL, run <code>SELECT pg_current_wal_lsn(), pg_current_wal_flush_lsn();</code>{' '}
                to observe the gap between the WAL write pointer and <code>flushedLSN</code> in real
                time, or inspect any heap page&apos;s <code>lsn</code> header field with the{' '}
                <code>pageinspect</code> extension (<code>SELECT lsn FROM page_header(get_raw_page(&apos;accounts&apos;, 0));</code>).
              </Callout>
            </>
          ),
        },
        {
          id: 'wal-vs-shadow-paging',
          title: 'WAL vs. System R Shadow Paging (Lorie 1977) & Modern CoW Engines',
          subtitle:
            'If Copy-on-Write Shadow Paging gives instant crash recovery without a WAL, why did IBM abandon it for ARIES — and how do LMDB & Neon revive CoW?',
          tag: 'Mechanism Trade-Off',
          fragments: 2,
          takeaway:
            'System R Shadow Paging shattered physical clustering and forced multi-page flushes on commit; WAL won multi-writer OLTP, while LMDB (single-writer) and Neon (WAL + async CoW) bypass those limits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <WalVsShadowPagingSvg />
              <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.68rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', fontSize: '0.79rem', marginBottom: '0.15rem' }}>
                      Why System R Abandoned Shadow Paging for ARIES
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Every modified page needed a brand-new disk block (destroying sequential scan clustering),
                      required flushing dirty data + page-table blocks on commit (<strong>Force</strong>), and serialized
                      writers on the shared directory root.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.68rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.79rem', marginBottom: '0.15rem' }}>
                      How LMDB &amp; Neon Pageserver Overcome CoW Limits
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      <strong>LMDB</strong> (Lightning Memory-Mapped Database) embraces a single writer
                      (zero-copy memory-mapped <code>mmap</code> readers, dual meta-pages);{' '}
                      <strong>Neon</strong> keeps a pure sequential WAL on the write path and
                      materializes immutable Copy-on-Write (<code>CoW</code>) page layers
                      asynchronously in the Pageserver, offloading garbage collection (<code>GC</code>)!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Shadow Paging', 'Copy-on-Write (CoW)', 'System R', 'LMDB', 'Neon Pageserver'],
          notes: (
            <>
              <p>
                Before IBM built ARIES, <strong>System R</strong> initially used <strong>Shadow Paging</strong>{' '}
                (Raymond Lorie, <em>ACM TODS</em> 1977): instead of modifying database pages in place, the engine
                maintained two page tables — a durable <em>Shadow Page Table</em> pointing to the last committed blocks
                and a mutable <em>Current Page Table</em>. Updating a page allocated a fresh physical block, updated the
                Current Page Table, and atomically committed by flipping a single disk root pointer to the Current table.
              </p>
              <h4>Why Shadow Paging Lost Multi-Writer OLTP</h4>
              <ul>
                <li>
                  <strong>Destroyed Physical Clustering:</strong> Sequential leaf pages (<code>P1, P2, P3</code>) in a
                  B+Tree get relocated to scattered free blocks on every update, turning sequential range scans into
                  random seeks.
                </li>
                <li>
                  <strong>Force-Like Commit Cost &amp; Write Amplification:</strong> Modifying one 100-byte row forced
                  writing the entire 4 KiB data page <em>plus</em> the chain of copy-on-write page-table/B+Tree ancestor
                  nodes up to the root before the root pointer could swap.
                </li>
                <li>
                  <strong>Multi-Writer Bottleneck &amp; Complex GC:</strong> Two concurrent writers modifying different
                  rows on different branches still contended on a single global page-table root at commit, and orphaned
                  old blocks required mark-and-sweep or epoch garbage collection.
                </li>
              </ul>
              <Callout kind="production" title="Modern Copy-on-Write Rebirth: LMDB & Neon Pageserver">
                Two modern engines succeed with CoW specifically by changing the rules that broke System R: (1){' '}
                <strong>LMDB</strong> explicitly restricts writes to <em>one writer at a time</em> (eliminating root
                contention and WAL overhead) for read-heavy embedded key-value workloads with instant crash recovery via
                two alternating meta-pages; (2) <strong>Neon</strong> keeps multi-writer, No-Force sequential WAL on the
                primary compute path (via Safekeepers) and delegates CoW immutable image/delta layers to a disaggregated
                asynchronous <strong>Pageserver</strong> backed by object storage — getting instant branching and zero
                FPI spikes without hurting commit latency!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Physical Integrity in a Large Segmented Database',
              authors: 'Raymond A. Lorie',
              venue: 'ACM Transactions on Database Systems (TODS)',
              year: 1977,
              note: 'Introduced Shadow Paging in System R.',
            },
          ],
        },
        {
          id: 'sharp-vs-fuzzy-checkpoints',
          title: 'Checkpointing: ATT, DPT & Non-Blocking Fuzzy Checkpoints',
          subtitle:
            'Without checkpoints, recovery would replay terabytes of WAL. Fuzzy Checkpoints capture two compact tables (ATT & DPT) without freezing live OLTP traffic.',
          tag: 'Checkpointing',
          fragments: 3,
          takeaway:
            'Fuzzy Checkpoints log BEGIN_CHECKPOINT, snapshot ATT (txnId, lastLSN) & DPT (pageId, recLSN) online, and point masterRecord at BEGIN_CHECKPOINT so mid-checkpoint edits are never missed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <SharpVsFuzzyCheckpointSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      ATT: (txnId, status, lastLSN)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      The <strong>Active Transaction Table</strong> tracks every in-flight
                      transaction and its newest WAL <code>lastLSN</code>. Unlike Sharp Checkpoints,
                      OLTP traffic never pauses while snapshotting it.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      DPT: (pageId, recLSN)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      The <strong>Dirty Page Table</strong> tracks every dirty RAM page and its{' '}
                      <code>recLSN</code> — the <em>earliest</em> LSN that dirtied it since its last
                      disk flush (bounding where Redo must start).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.52rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why masterRecord → BEGIN?
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <code>masterRecord</code> stores <code>BEGIN_CHECKPOINT</code> (not{' '}
                      <code>END</code>), so recovery scans forward from <code>BEGIN</code> and sees
                      mid-checkpoint txns (<code>T2</code>) + recycles WAL safely before{' '}
                      <code>min(recLSN)</code>.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: [
            'Sharp Checkpoint',
            'Fuzzy Checkpoint',
            'Active Transaction Table',
            'Dirty Page Table',
            'recLSN',
          ],
          notes: (
            <>
              <p>
                A <strong>Checkpoint</strong> establishes a known recovery baseline so the DBMS can
                (1) bound crash recovery time (Recovery Time Objective, RTO) and (2) delete or
                recycle old WAL files once every dirty page from that era has reached disk.
              </p>
              <p>
                Two compact in-memory tables make Fuzzy Checkpoints work without stopping traffic:
              </p>
              <ul>
                <li>
                  <strong>Active Transaction Table (ATT):</strong> Tracks every currently
                  in-flight (uncommitted) transaction along with its most recent WAL record{' '}
                  (<code>lastLSN</code>).
                </li>
                <li>
                  <strong>Dirty Page Table (DPT):</strong> Tracks every page currently dirty in the
                  buffer pool along with its <code>recLSN</code> — the <em>earliest</em> LSN that
                  dirtied that page since it was last cleanly flushed to disk.
                </li>
              </ul>
              <p>
                Notice why a <strong>Fuzzy Checkpoint</strong> writes <em>both</em>{' '}
                <code>BEGIN_CHECKPOINT</code> and <code>END_CHECKPOINT</code>: because transactions
                keep executing while the checkpoint captures the ATT and DPT, the snapshot in{' '}
                <code>END_CHECKPOINT</code> may miss an update logged right after{' '}
                <code>BEGIN_CHECKPOINT</code>. By storing <code>BEGIN_CHECKPOINT</code>&apos;s LSN
                in <code>masterRecord</code> (only after <code>END_CHECKPOINT</code> is durable),
                crash recovery scans forward from <code>BEGIN_CHECKPOINT</code> and discovers every
                transaction and dirty page created mid-checkpoint!
              </p>
              <Callout kind="production" title="PostgreSQL Spread Checkpoints (checkpoint_completion_target)">
                PostgreSQL spreads dirty-page flushing smoothly across{' '}
                <code>checkpoint_completion_target = 0.9</code> (90% of{' '}
                <code>checkpoint_timeout</code>, default 5 minutes) instead of dumping all dirty
                buffers at once — preventing I/O saturation while still advancing the redo pointer
                so old 16 MiB <code>pg_wal</code> segments can be recycled.
              </Callout>
              <Callout kind="pitfall" title="SRE Alert: The WAL Truncation Horizon Outage">
                A storage engine can only recycle WAL segments older than{' '}
                <code>min(oldest DPT.recLSN, oldest active txn LSN, oldest replication slot LSN)</code>
                . In production, a forgotten idle-in-transaction <code>BEGIN</code> or an abandoned
                logical replication slot pins that truncation horizon indefinitely — filling{' '}
                <code>/pg_wal</code> to 100% (<code>ENOSPC</code>) and crashing the primary! (We
                dissect this exact outage in Topic 7.2.)
              </Callout>
            </>
          ),
        },
        {
          id: 'group-commit-fsync-amortization',
          title: 'Group Commit: Turning 1,000 TPS into 100,000+ TPS',
          subtitle:
            'WAL Rule 2 requires an fsync() on COMMIT. If one NVMe fsync takes ~250 µs, how can a single database commit 100,000+ ACID transactions per second?',
          tag: 'Throughput Engineering',
          fragments: 3,
          takeaway:
            'Group Commit amortizes one sequential WAL write + fsync() across 50–500 concurrent committing transactions, multiplying ACID throughput by 50–200×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <GroupCommitPipelineSvg />
              <div className="lab-grid-2" style={{ alignItems: 'stretch' }}>
                <MetricChart
                  title="Peak Durable ACID Commits/sec (~250 µs NVMe fsync)"
                  defaultScale="log"
                  items={[
                    {
                      label: '1 Txn / fsync (HDD)',
                      sublabel: '~8 ms rotational seek + flush',
                      value: 125,
                      displayValue: '~125 TPS',
                      tone: 'danger',
                    },
                    {
                      label: '1 Txn / fsync (NVMe)',
                      sublabel: 'Serialized per-commit fsync',
                      value: 4000,
                      displayValue: '~4,000 TPS',
                      tone: 'warn',
                    },
                    {
                      label: 'Group Commit (Batch 32)',
                      sublabel: '32 commits share 1 fsync',
                      value: 128000,
                      displayValue: '~128,000 TPS',
                      tone: 'accent',
                    },
                    {
                      label: 'Group Commit (Batch 128)',
                      sublabel: '128 commits / 15 KiB write',
                      value: 400000,
                      displayValue: '~400,000+ TPS',
                      tone: 'ok',
                    },
                  ]}
                />
                <div
                  className="panel-box"
                  style={{
                    padding: '0.6rem 0.78rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.48rem',
                  }}
                >
                  <Fragment index={1} focusMode="highlight">
                    <div>
                      <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.15rem' }}>
                        1. The fsync() Physics Wall
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        A single <code>fsync()</code> takes ~100–500 µs on NVMe (5–10 ms on HDD).
                        Flushing 1 commit at a time caps even a 64-core server at ~4,000 TPS!
                      </div>
                    </div>
                  </Fragment>
                  <Fragment index={2} focusMode="highlight">
                    <div>
                      <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.15rem' }}>
                        2. Piggybacking on In-Flight Flush
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        While Thread A runs <code>fsync()</code> for Batch #1, Threads B…Z append
                        their <code>COMMIT</code> records to the WAL buffer and wake together in
                        Batch #2!
                      </div>
                    </div>
                  </Fragment>
                  <Fragment index={3} focusMode="highlight">
                    <div>
                      <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.15rem' }}>
                        3. Zero Durability Compromise
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        Every client still waits until its <code>COMMIT</code> LSN ≤{' '}
                        <code>flushedLSN</code> — trading ~50–200 µs batching latency for 100× TPS.
                      </div>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          terms: ['Group Commit', 'fsync'],
          notes: (
            <>
              <p>
                <strong>Group Commit</strong> (originally developed in IBM IMS Fast Path and
                formalized in DeWitt et al., 1984) is one of the highest-leverage optimizations in
                database systems.
              </p>
              <p>
                Notice an astonishing property of SSDs and HDDs: flushing <code>128 bytes</code> via{' '}
                <code>fsync()</code> takes almost the <em>exact same wall-clock time</em> (~250 µs
                on enterprise NVMe) as flushing <code>16 KiB</code> of contiguous WAL records,
                because latency is dominated by command submission, PCIe round-trip, and SSD
                write-cache / Power-Loss Protection (PLP, covered in Section 7.2.2) flush barrier
                overhead rather than sequential byte transfer!
              </p>
              <p>
                Under high concurrency, Group Commit works automatically without even needing
                artificial timers:
              </p>
              <ol>
                <li>
                  Transaction <code>T1</code> appends its <code>COMMIT</code> record at{' '}
                  <code>LSN 1000</code>, acquires the WAL flush lock, and calls <code>fsync()</code>
                  .
                </li>
                <li>
                  During the 250 µs that <code>T1</code>&apos;s <code>fsync()</code> is in flight,
                  transactions <code>T2…T128</code> all finish executing, copy their{' '}
                  <code>COMMIT</code> records into the RAM WAL buffer (advancing the write pointer
                  to <code>LSN 16360</code>), and block on the flush queue.
                </li>
                <li>
                  When <code>T1</code> finishes, a single leader wakes up, writes{' '}
                  <code>LSN 1001..16360</code> in one <code>write()</code> + one{' '}
                  <code>fsync()</code>, advances <code>flushedLSN = 16360</code>, and wakes all
                  127 followers simultaneously!
                </li>
              </ol>
              <Callout kind="production" title="PostgreSQL commit_delay & InnoDB Group Commit">
                PostgreSQL automatically groups concurrent commits waiting on the{' '}
                <code>WALWriteLock</code>, and optionally exposes <code>commit_delay</code> (in
                microseconds) + <code>commit_siblings</code> to intentionally wait a few
                microseconds when multiple active backends are about to commit. MySQL InnoDB uses a
                3-stage binlog + redo-log group commit pipeline (Flush → Sync → Commit) to achieve
                100k+ durable TPS.
              </Callout>
            </>
          ),
        },
        {
          id: 'wal-normal-execution-sequence',
          title: 'End-to-End Trace: Normal Execution Under WAL + LSNs',
          subtitle:
            'Step through how a single transaction interacts with the Buffer Pool, WAL Buffer, Group Commit fsync, and Background Flusher.',
          tag: 'Protocol Trace',
          visual: (
            <SequenceDiagram
              title="Transaction T1 Commit & Lazy Page Eviction Under Steal/No-Force"
              actors={[
                { id: 'client', label: 'SQL Client', sublabel: 'Session T1' },
                { id: 'buf', label: 'Buffer Pool', sublabel: 'DRAM Frames' },
                { id: 'walbuf', label: 'WAL Buffer', sublabel: 'RAM + flushedLSN' },
                { id: 'disk', label: 'NVMe Disk', sublabel: 'WAL & Data Files' },
              ]}
              steps={[
                {
                  from: 'client',
                  to: 'buf',
                  label: '1. UPDATE Acct B (+$150 on P2)',
                  detail:
                    'T1 latches P2 in the Buffer Pool, modifies Slot 1 ($500 → $650), and marks P2 dirty.',
                  cost: '~100 ns',
                },
                {
                  from: 'buf',
                  to: 'walbuf',
                  label: '2. Append WAL Record [LSN 50: T1, P2, $500→$650]',
                  detail:
                    'Engine appends physiological record to RAM WAL Buffer and stamps P2.pageLSN = 50 (flushedLSN is still 40).',
                  cost: '~50 ns',
                },
                {
                  from: 'client',
                  to: 'walbuf',
                  label: '3. COMMIT T1 → Append [LSN 70: T1 COMMIT]',
                  detail:
                    'T1 appends its COMMIT record (prevLSN=50) to the RAM WAL Buffer and joins the active Group Commit batch.',
                  cost: '~50 ns',
                },
                {
                  from: 'walbuf',
                  to: 'disk',
                  label: '4. Group Commit write() + fsync() to WAL File',
                  detail:
                    'WAL Rule 2: Leader flushes LSN 41..70 sequentially to stable WAL file and advances flushedLSN = 70.',
                  cost: '~250 µs (batched)',
                },
                {
                  from: 'walbuf',
                  to: 'client',
                  label: '5. Return COMMIT OK to Client (P2 still dirty in RAM!)',
                  detail:
                    'No-Force in action: T1 is 100% durable even though dirty data page P2 has NOT been written to the heap file yet!',
                  kind: 'return',
                },
                {
                  from: 'buf',
                  to: 'disk',
                  label: '6. Later: Background Writer checks P2.pageLSN (50) ≤ flushedLSN (70) → Flush P2',
                  detail:
                    'WAL Rule 1 passes! Background checkpointer writes P2 to the heap file lazily and clears its dirty bit.',
                  cost: 'Async I/O',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk step-by-step through the sequence diagram above to see how the fast commit path
                (Steps 1–5) is completely decoupled from random data-page I/O (Step 6):
              </p>
              <ol>
                <li>
                  <strong>Steps 1–2 (In-Memory Update + WAL Append):</strong> <code>T1</code> latches{' '}
                  <code>P2</code> in the DRAM Buffer Pool, updates Slot 1 (<code>$500 → $650</code>
                  ), appends physiological record <code>LSN 50</code> to the RAM WAL Buffer, and
                  stamps <code>P2.pageLSN = 50</code> while <code>flushedLSN</code> on disk is
                  still <code>40</code>.
                </li>
                <li>
                  <strong>Steps 3–5 (WAL Rule 2 + Group Commit):</strong> <code>T1</code> appends{' '}
                  <code>LSN 70 (COMMIT, prevLSN = 50)</code> and joins the active Group Commit
                  batch. One batched <code>write() + fsync()</code> advances{' '}
                  <code>flushedLSN = 70</code>, allowing <code>COMMIT OK</code> to return to the
                  client even though dirty <code>P2</code> still sits only in RAM (No-Force).
                </li>
                <li>
                  <strong>Step 6 (WAL Rule 1 + Lazy Background Flush):</strong> Later, the
                  background writer checks <code>P2.pageLSN (50) ≤ flushedLSN (70)</code> and
                  safely writes <code>P2</code> to the heap file. Note that if memory pressure had
                  forced eviction of <code>P2</code> between Steps 2 and 4,{' '}
                  <code>50 &gt; 40</code> would have triggered an immediate WAL flush first!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-lsn-checkpoint',
          title: 'Retrieval Check: Fuzzy Checkpoints & LSN Recovery Bounds',
          subtitle: 'Diagnose why a transaction spanning a Fuzzy Checkpoint is never lost.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              scenario="A Fuzzy Checkpoint logs BEGIN_CHECKPOINT at LSN 1000, snapshots ATT & DPT, and logs END_CHECKPOINT at LSN 1050 (updating masterRecord → 1000). Transaction T7 started at LSN 1010, dirtied Page P9 at LSN 1020 (still in RAM), and committed at LSN 1080. Power fails at LSN 1090."
              prompt="Even though T7 was NOT present in the ATT or DPT snapshot taken just before LSN 1020, how does crash recovery know to Redo P9?"
              options={[
                {
                  id: 'a',
                  label: 'It cannot — Fuzzy Checkpoints lose transactions that start mid-checkpoint',
                  detail: 'Only Sharp Checkpoints are safe for concurrent writes',
                },
                {
                  id: 'b',
                  label: 'Recovery starts scanning forward from BEGIN_CHECKPOINT (LSN 1000) through LSN 1090',
                  detail: 'Scanning past LSN 1020 and LSN 1080 discovers T7, P9 (recLSN=1020), and T7’s COMMIT!',
                },
                {
                  id: 'c',
                  label: 'END_CHECKPOINT blocks T7 from starting until all dirty pages flush to disk',
                  detail: 'Fuzzy checkpoints pause new transactions during the snapshot window',
                },
                {
                  id: 'd',
                  label: 'Recovery scans every data page on disk to find pages with pageLSN = 0',
                  detail: 'Data pages maintain a list of missing transactions',
                },
              ]}
              correctId="b"
              explanation="masterRecord points to BEGIN_CHECKPOINT (LSN 1000), NOT END_CHECKPOINT (LSN 1050)! During recovery, the post-crash WAL scan seeds ATT & DPT from END_CHECKPOINT and then scans EVERY WAL record forward from BEGIN_CHECKPOINT (1000) to the end of the log (1090). It encounters LSN 1020 (adding P9 to DPT with recLSN=1020) and LSN 1080 (marking T7 committed), so Redo reliably restores P9!"
            />
          ),
          notes: (
            <>
              <p>
                This is the exact subtle invariant that makes Fuzzy Checkpoints lock-free and
                100% lossless:
              </p>
              <ul>
                <li>
                  <strong>Why (B) is right:</strong> Any transaction or dirty page that existed{' '}
                  <em>before</em> <code>BEGIN_CHECKPOINT (1000)</code> is captured in the{' '}
                  <code>END_CHECKPOINT (1050)</code> ATT/DPT snapshot (unless it already finished and
                  flushed). Any event that happened <em>after</em> <code>BEGIN_CHECKPOINT (1000)</code>{' '}
                  — including <code>T7</code> starting at <code>1010</code>, dirtying{' '}
                  <code>P9</code> at <code>1020</code>, and committing at <code>1080</code> —
                  appears in the WAL at <code>LSN &gt; 1000</code> and is therefore discovered during
                  the forward recovery scan from <code>masterRecord = 1000</code>!
                </li>
                <li>
                  <strong>Why not (A) or (C)?</strong> Fuzzy Checkpoints specifically avoid freezing
                  new transactions (unlike Sharp Checkpoints), and they never drop in-flight work
                  precisely because <code>masterRecord</code> points to{' '}
                  <code>BEGIN_CHECKPOINT</code>, not <code>END_CHECKPOINT</code>.
                </li>
                <li>
                  <strong>Why not (D)?</strong> Scanning every terabyte-scale data file on disk
                  looking for dirty pages would defeat the entire purpose of checkpointing; the WAL
                  scan reconstructs the Dirty Page Table in seconds.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
