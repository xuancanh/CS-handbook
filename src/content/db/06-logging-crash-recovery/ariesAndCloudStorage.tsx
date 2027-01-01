import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';
import { AriesRecoveryLab } from './labs/AriesRecoveryLab';

/* ============================================================
   Section 7.2.1 Visual SVGs
   ============================================================ */

function AriesThreePhasesSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="ARIES 3-Phase Crash Recovery Timeline: Phase 1 Analysis scans forward from Checkpoint to Crash; Phase 2 Redo scans forward from min(recLSN) to Crash repeating history; Phase 3 Undo scans backward from Crash following prevLSN and next-undo pointers while writing CLRs"
    >
      <defs>
        <marker
          id="aries62_arrAcc"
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
          id="aries62_arrWarn"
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
          id="aries62_arrPurp"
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

      {/* WAL Bar */}
      <rect x="20" y="20" width="780" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="34" y="46" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        LSN 0 …
      </text>

      {/* Key Landmarks on WAL */}
      <line x1="196" y1="16" x2="196" y2="232" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 3" />
      <rect x="110" y="26" width="172" height="30" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="196" y="45" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        min(recLSN) (oldest dirty)
      </text>

      <line x1="364" y1="16" x2="364" y2="232" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 3" />
      <rect x="296" y="26" width="136" height="30" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="364" y="45" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Last Checkpoint
      </text>

      <line x1="658" y1="16" x2="658" y2="232" stroke="var(--danger)" strokeWidth="2" />
      <rect x="614" y="26" width="88" height="30" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="658" y="45" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        ⚡ CRASH
      </text>

      <rect x="708" y="26" width="84" height="30" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="750" y="45" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        + CLRs
      </text>

      {/* Phase 1: Analysis */}
      <rect x="20" y="78" width="780" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="32" y="104" fontSize="10" fontWeight="700" fill="var(--accent)">
        Phase 1: Analysis
      </text>
      <path d="M 366 100 L 652 100" stroke="var(--accent)" strokeWidth="2.8" markerEnd="url(#aries62_arrAcc)" />
      <text x="510" y="93" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--accent)">
        Forward scan: Rebuild ATT (Losers) &amp; DPT (min recLSN) →
      </text>

      {/* Phase 2: Redo */}
      <rect x="20" y="132" width="780" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="32" y="158" fontSize="10" fontWeight="700" fill="var(--warn)">
        Phase 2: Redo
      </text>
      <path d="M 198 154 L 652 154" stroke="var(--warn)" strokeWidth="2.8" markerEnd="url(#aries62_arrWarn)" />
      <text x="425" y="147" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--warn)">
        Forward scan from min(recLSN): REPEAT HISTORY (Winners + Losers!) →
      </text>

      {/* Phase 3: Undo */}
      <rect x="20" y="186" width="780" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="32" y="212" fontSize="10" fontWeight="700" fill="var(--purple)">
        Phase 3: Undo
      </text>
      <path d="M 654 208 L 154 208" stroke="var(--purple)" strokeWidth="2.8" markerEnd="url(#aries62_arrPurp)" />
      <text x="415" y="201" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--purple)">
        ← Backward via prevLSN / undoNextLSN: Roll back Losers &amp; append CLRs
      </text>
    </svg>
  );
}

function AriesDataStructuresSvg() {
  return (
    <svg
      viewBox="0 0 820 256"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="The three ARIES recovery data structures: WAL Log Records on disk, Active Transaction Table tracking loser lastLSN, and Dirty Page Table tracking earliest recLSN versus page header pageLSN"
    >
      {/* Box 1: WAL Record Struct */}
      <rect x="14" y="12" width="792" height="72" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="28" y="32" fontSize="10.2" fontWeight="700" fill="var(--text)">
        1. On-Disk WAL Record Format (Every Log Entry)
      </text>
      {[
        { x: 28, w: 84, k: 'LSN', v: '64-bit addr', bg: 'var(--accent-soft)', bd: 'var(--accent)' },
        { x: 118, w: 92, k: 'prevLSN', v: 'same txn ←', bg: 'var(--purple-soft)', bd: 'var(--purple)' },
        { x: 216, w: 72, k: 'txnId', v: 'T1 / T2', bg: 'var(--bg-elevated)', bd: 'var(--border-strong)' },
        { x: 294, w: 94, k: 'type', v: 'UPD/CLR/CMT', bg: 'var(--warn-soft)', bd: 'var(--warn)' },
        { x: 394, w: 78, k: 'pageId', v: 'P1 / P2', bg: 'var(--bg-elevated)', bd: 'var(--border-strong)' },
        { x: 478, w: 184, k: 'Undo / Redo Payload', v: 'Slot 2: $500 ↔ $400', bg: 'var(--ok-soft)', bd: 'var(--ok)' },
        { x: 668, w: 124, k: 'undoNextLSN', v: 'CLRs only!', bg: 'var(--purple-soft)', bd: 'var(--purple)' },
      ].map((f) => (
        <g key={f.k}>
          <rect x={f.x} y="40" width={f.w} height="34" rx="4" fill={f.bg} stroke={f.bd} />
          <text x={f.x + f.w / 2} y="54" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {f.k}
          </text>
          <text x={f.x + f.w / 2} y="68" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {f.v}
          </text>
        </g>
      ))}

      {/* Box 2: ATT */}
      <rect x="14" y="96" width="252" height="148" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="140" y="116" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        2. Active Txn Table (ATT)
      </text>
      <text x="140" y="131" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        In-flight txns &amp; Undo start points
      </text>
      <rect x="26" y="140" width="228" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="36" y="155" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">
        txnId   status         lastLSN
      </text>
      <rect x="26" y="166" width="228" height="24" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="36" y="182" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        T2      ACTIVE (Loser) 60
      </text>
      <rect x="26" y="194" width="228" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="36" y="210" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        T1      COMMITTED      70 (END drops)
      </text>
      <text x="140" y="234" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Only ACTIVE/ABORTING enter Undo!
      </text>

      {/* Box 3: DPT */}
      <rect x="280" y="96" width="252" height="148" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="406" y="116" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        3. Dirty Page Table (DPT)
      </text>
      <text x="406" y="131" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Earliest un-flushed edit per RAM page
      </text>
      <rect x="292" y="140" width="228" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="302" y="155" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">
        pageId   recLSN (NEVER overwritten!)
      </text>
      <rect x="292" y="166" width="228" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="302" y="182" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--warn)">
        P1       30  ← min(recLSN)
      </text>
      <rect x="292" y="194" width="228" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="302" y="210" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        P2       50
      </text>
      <text x="406" y="234" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Redo starts at min(DPT.recLSN) = 30
      </text>

      {/* Box 4: recLSN vs pageLSN Contrast */}
      <rect x="546" y="96" width="260" height="148" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="676" y="116" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Key Contrast: recLSN vs. pageLSN
      </text>
      <rect x="560" y="128" width="232" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="570" y="145" fontSize="8.7" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        DPT[P1].recLSN = 30 (OLDEST)
      </text>
      <text x="570" y="161" fontSize="8.3" fill="var(--text-secondary)">
        First dirty edit since last clean flush
      </text>
      <rect x="560" y="180" width="232" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="570" y="197" fontSize="8.7" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        P1.pageLSN = 60 (NEWEST)
      </text>
      <text x="570" y="213" fontSize="8.3" fill="var(--text-secondary)">
        Stored in page header; advances every edit
      </text>
      <text x="676" y="237" textAnchor="middle" fontSize="8.2" fontWeight="600" fill="var(--text-muted)">
        Disk pageLSN ≥ L means L is already durable!
      </text>
    </svg>
  );
}

function ClrUndoNextLsnSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Compensation Log Record pointer chain showing how CLR 80 sets undoNextLSN equal to 30 so that even after a second crash during recovery, ARIES jumps straight past LSN 60 without ever undoing it twice"
    >
      <defs>
        <marker
          id="aries62_clrJump"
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
          id="aries62_clrPrev"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      {/* Main Container */}
      <rect x="14" y="12" width="792" height="226" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="30" y="34" fontSize="11" fontWeight="700" fill="var(--text)">
        How CLR + undoNextLSN Defeats Repeated Crashes During Recovery
      </text>

      {/* LSN 30 */}
      <rect x="34" y="82" width="160" height="82" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="114" y="100" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        LSN 30 (UPDATE)
      </text>
      <text x="114" y="117" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        T2: A $500 → $400
      </text>
      <text x="114" y="134" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        P1=$400, pageLSN=30
      </text>
      <text x="114" y="151" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        prevLSN = null
      </text>

      {/* LSN 60 */}
      <rect x="234" y="82" width="160" height="82" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="314" y="100" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        LSN 60 (UPDATE)
      </text>
      <text x="314" y="117" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        T2: A $400 → $250
      </text>
      <text x="314" y="134" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        P1=$250, pageLSN=60
      </text>
      <text x="314" y="151" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        prev=30 · UNDONE!
      </text>

      {/* Crash #1 marker */}
      <line x1="414" y1="70" x2="414" y2="178" stroke="var(--danger)" strokeWidth="2" strokeDasharray="3 2" />
      <text x="414" y="64" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--danger)">
        ⚡ Crash #1
      </text>

      {/* CLR 80 */}
      <rect x="434" y="82" width="174" height="82" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="521" y="100" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        LSN 80 (CLR!)
      </text>
      <text x="521" y="117" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Undo(60): $250 → $400
      </text>
      <text x="521" y="134" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        P1=$400, pageLSN=80
      </text>
      <text x="521" y="151" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        undoNextLSN = 30
      </text>

      {/* Crash #2 marker */}
      <line x1="628" y1="70" x2="628" y2="178" stroke="var(--danger)" strokeWidth="2.4" />
      <rect x="596" y="45" width="76" height="20" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="634" y="58" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--danger)">
        ⚡ Crash #2!
      </text>

      {/* CLR 100 */}
      <rect x="648" y="82" width="142" height="82" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="719" y="100" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        LSN 100 (CLR)
      </text>
      <text x="719" y="117" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Undo(30): $400 → $500
      </text>
      <text x="719" y="134" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        P1=$500, pageLSN=100
      </text>
      <text x="719" y="151" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        undoNextLSN = null
      </text>

      {/* prevLSN arrow 60 -> 30 */}
      <path d="M 234 124 L 198 124" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#aries62_clrPrev)" />

      {/* Big green undoNextLSN jump arrow from CLR 80 directly to LSN 30 (skipping 60!) */}
      <path
        d="M 521 164 C 521 214, 114 214, 114 168"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.6"
        markerEnd="url(#aries62_clrJump)"
      />
      <rect x="210" y="192" width="268" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="344" y="208" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--ok)">
        Reboot #2 Undo: Follow undoNextLSN=30 (SKIPS 60!)
      </text>
    </svg>
  );
}

/* ============================================================
   Section 7.2.2 Visual SVGs
   ============================================================ */

function TornPagesDefenseSvg() {
  return (
    <svg
      viewBox="0 0 820 256"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Torn page corruption from partial 4 KiB sector writes on an 8 or 16 KiB database page, solved by PostgreSQL full_page_writes or MySQL InnoDB Doublewrite Buffer"
    >
      {/* Top: The Torn Page Hazard */}
      <rect x="14" y="10" width="792" height="82" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        The Physical Hazard: Torn (Fractured) Page Write
      </text>
      <text x="28" y="47" fontSize="9" fill="var(--text-secondary)">
        OS/SSD writes atomically in 4 KiB (or 512 B) sectors, NOT 8 KiB / 16 KiB DB pages! If power drops mid-write:
      </text>
      <rect x="28" y="56" width="210" height="26" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="133" y="73" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        First 4 KiB: NEW (pageLSN=80)
      </text>
      <rect x="242" y="56" width="210" height="26" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="347" y="73" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Second 4 KiB: STALE OLD BYTES!
      </text>
      <text x="468" y="73" fontSize="8.9" fontWeight="700" fill="var(--danger)">
        → Slot dir ≠ tuples! Physiological Redo FAILS!
      </text>

      {/* Bottom Left: PostgreSQL full_page_writes */}
      <rect x="14" y="106" width="388" height="138" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="208" y="127" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Defense A: PostgreSQL full_page_writes = on
      </text>
      <text x="30" y="147" fontSize="9" fill="var(--text-secondary)">
        • On the{' '}
        <tspan fontWeight="700" fill="var(--text)">
          first
        </tspan>{' '}
        modification to any 8 KiB page after a
      </text>
      <text x="38" y="161" fontSize="9" fill="var(--text-secondary)">
        checkpoint, log the{' '}
        <tspan fontWeight="700" fill="var(--text)">
          entire 8 KiB Full-Page Image (FPI)
        </tspan>{' '}
        to WAL!
      </text>
      <text x="30" y="180" fontSize="9" fill="var(--text-secondary)">
        • On recovery, Redo overwrites any torn disk page with the
      </text>
      <text x="38" y="194" fontSize="9" fill="var(--text-secondary)">
        intact FPI first, then replays compact delta records on top.
      </text>
      <rect x="30" y="206" width="356" height="26" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="208" y="223" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--warn)">
        Post-checkpoint WAL write spike! (Mitigated via compression)
      </text>

      {/* Bottom Right: MySQL InnoDB Doublewrite Buffer */}
      <rect x="418" y="106" width="388" height="138" rx="8" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="612" y="127" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Defense B: MySQL InnoDB Doublewrite Buffer
      </text>
      <text x="434" y="147" fontSize="9" fill="var(--text-secondary)">
        •{' '}
        <tspan fontWeight="700" fill="var(--text)">
          Step 1:
        </tspan>{' '}
        Flush dirty 16 KiB pages sequentially to a contiguous
      </text>
      <text x="442" y="161" fontSize="9" fill="var(--text-secondary)">
        on-disk{' '}
        <tspan fontWeight="700" fill="var(--text)">
          Doublewrite Buffer
        </tspan>{' '}
        +{' '}
        <tspan fontFamily="var(--font-mono)" fill="var(--text)">
          fsync()
        </tspan>{' '}
        (fast sequential I/O!).
      </text>
      <text x="434" y="180" fontSize="9" fill="var(--text-secondary)">
        •{' '}
        <tspan fontWeight="700" fill="var(--text)">
          Step 2:
        </tspan>{' '}
        Write pages to their real data-file offsets (tablespaces).
      </text>
      <text x="442" y="194" fontSize="9" fill="var(--text-secondary)">
        If Step 2 tears a page, recovery copies the intact page from Step 1!
      </text>
      <rect x="434" y="206" width="356" height="26" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="612" y="223" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--purple)">
        Keeps Redo WAL tiny, but writes every dirty page 2× to disk!
      </text>
    </svg>
  );
}

function HardwareDurabilityStackSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Four-layer storage write stack showing where committed WAL data is lost if barriers are skipped: Application RAM Buffer, OS Page Cache, SSD Volatile DRAM Cache, and Non-Volatile NAND Flash"
    >
      <defs>
        <marker
          id="aries62_hwDown"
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
          id="aries62_hwOk"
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

      {/* Layer 1 */}
      <rect x="20" y="12" width="440" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="34" y="31" fontSize="10" fontWeight="700" fill="var(--danger)">
        Layer 1: DBMS Process RAM (WAL Log Buffer)
      </text>
      <text x="34" y="46" fontSize="8.8" fill="var(--text-secondary)">
        VOLATILE — Lost on process crash (kill -9), OOM, or power cut.
      </text>

      {/* Layer 2 */}
      <rect x="20" y="72" width="440" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="34" y="91" fontSize="10" fontWeight="700" fill="var(--warn)">
        Layer 2: Linux Kernel Page Cache (RAM)
      </text>
      <text x="34" y="106" fontSize="8.8" fill="var(--text-secondary)">
        VOLATILE — write() stops HERE! Survives kill -9, LOST on power cut / kernel panic!
      </text>

      {/* Layer 3 */}
      <rect x="20" y="132" width="440" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeDasharray="5 3" />
      <text x="34" y="151" fontSize="10" fontWeight="700" fill="var(--warn)">
        Layer 3: SSD / HDD Controller Volatile DRAM Cache
      </text>
      <text x="34" y="166" fontSize="8.5" fill="var(--text-secondary)">
        VOLATILE unless Enterprise Power-Loss Protection (PLP) Capacitors drain it!
      </text>

      {/* Layer 4 */}
      <rect x="20" y="192" width="440" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="34" y="212" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Layer 4: Non-Volatile NAND Flash / Magnetic Platter
      </text>
      <text x="34" y="228" fontSize="8.8" fill="var(--text-secondary)">
        TRUE DURABILITY — Survives full datacenter power loss!
      </text>

      {/* Right side: Syscalls & Hardware Barriers */}
      <rect x="488" y="12" width="314" height="226" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="645" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Barriers That Punch Through Caches
      </text>

      <rect x="504" y="46" width="282" height="48" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="516" y="64" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        write() alone
      </text>
      <text x="516" y="81" fontSize="8.7" fill="var(--text-secondary)">
        Copies Layer 1 → Layer 2 ONLY. Zero crash durability!
      </text>

      <rect x="504" y="104" width="282" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="516" y="122" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        fsync() / fdatasync()
      </text>
      <text x="516" y="138" fontSize="8.7" fill="var(--text-secondary)">
        Flushes Layer 2 → Layer 3 AND sends NVMe FLUSH /
      </text>
      <text x="516" y="152" fontSize="8.7" fill="var(--text-secondary)">
        SATA FLUSH CACHE to drain Layer 3 → Layer 4!
      </text>

      <rect x="504" y="172" width="282" height="56" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="516" y="190" fontSize="9.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        O_DIRECT | O_DSYNC (Data-Sync)
      </text>
      <text x="516" y="206" fontSize="8.6" fill="var(--text-secondary)">
        O_DIRECT skips OS cache; O_DSYNC uses NVMe Forced
      </text>
      <text x="516" y="220" fontSize="8.6" fill="var(--text-secondary)">
        Unit Access (FUA) so write() waits until Layer 4!
      </text>

      {/* Vertical arrows between layers */}
      <path d="M 240 56 L 240 70" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#aries62_hwDown)" />
      <path d="M 240 116 L 240 130" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#aries62_hwDown)" />
      <path d="M 240 176 L 240 190" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#aries62_hwOk)" />
    </svg>
  );
}

function LogIsTheDatabaseSvg() {
  return (
    <svg
      viewBox="0 0 820 260"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Cloud-native Log-Is-the-Database architecture comparing Amazon Aurora shipping only compact WAL redo records to a 6-node 3-AZ storage fleet with 4-of-6 write quorum versus Neon decoupling Safekeepers and Pageserver for instant copy-on-write branching"
    >
      <defs>
        <marker
          id="aries62_cldOk"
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
          id="aries62_cldPurp"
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

      {/* Left: Amazon Aurora */}
      <rect x="14" y="12" width="388" height="236" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="208" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Amazon Aurora (Verbitski et al., SIGMOD 2017)
      </text>
      <text x="208" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        &quot;The Log Is the Database&quot; — Zero Dirty Page Network Writes!
      </text>

      {/* Compute Node */}
      <rect x="34" y="58" width="348" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="208" y="76" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        Primary Compute Node (SQL + Buffer Pool)
      </text>
      <text x="208" y="92" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Ships ONLY ~100 B WAL redo records — NO 8/16 KiB pages!
      </text>

      {/* Arrow down */}
      <path d="M 122 102 L 122 128" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#aries62_cldOk)" />
      <text x="132" y="119" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        4/6 Write Quorum (Vw=4, Vr=3 → 4+3 &gt; 6 overlap!)
      </text>

      {/* 3 AZs x 2 nodes */}
      {[
        { x: 34, az: 'AZ-1', n1: 'N1 ✓', n2: 'N2 ✓' },
        { x: 154, az: 'AZ-2', n1: 'N3 ✓', n2: 'N4 ✓' },
        { x: 274, az: 'AZ-3', n1: 'N5', n2: 'N6' },
      ].map((a) => (
        <g key={a.az}>
          <rect x={a.x} y="132" width="108" height="60" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
          <text x={a.x + 54} y="148" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text-muted)">
            {a.az}
          </text>
          <rect x={a.x + 8} y="155" width="42" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x={a.x + 29} y="173" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
            {a.n1}
          </text>
          <rect x={a.x + 58} y="155" width="42" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x={a.x + 79} y="173" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
            {a.n2}
          </text>
        </g>
      ))}

      <rect x="34" y="202" width="348" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="208" y="216" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Storage Nodes materialize pages asynchronously from Redo log!
      </text>
      <text x="208" y="230" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Tolerates AZ+1 failure; crash recovery drops from minutes to &lt; 5 s!
      </text>

      {/* Right: Neon Serverless Postgres */}
      <rect x="418" y="12" width="388" height="236" rx="8" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="612" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Neon (Serverless PostgreSQL)
      </text>
      <text x="612" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Decoupled WAL Quorum + Multi-Version Page Store + S3
      </text>

      {/* Stateless Compute */}
      <rect x="438" y="58" width="348" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="612" y="75" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Stateless Postgres Compute (Scale-to-Zero!)
      </text>
      <text x="612" y="90" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Writes WAL → Safekeepers | Reads (pageId, LSN) ← Pageserver
      </text>

      <path d="M 520 98 L 520 124" stroke="var(--purple)" strokeWidth="2.2" markerEnd="url(#aries62_cldPurp)" />
      <path d="M 700 124 L 700 100" stroke="var(--purple)" strokeWidth="2.2" markerEnd="url(#aries62_cldPurp)" />

      {/* Safekeepers + Pageserver */}
      <rect x="438" y="128" width="166" height="62" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="521" y="146" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--purple)">
        Safekeepers (Paxos Voting)
      </text>
      <text x="521" y="162" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Majority-vote WAL consensus
      </text>
      <text x="521" y="176" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        before COMMIT ACK (quorum)
      </text>

      <rect x="618" y="128" width="168" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="702" y="146" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--purple)">
        Pageserver + S3 Layers
      </text>
      <text x="702" y="162" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Reconstructs any page at
      </text>
      <text x="702" y="176" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        any historical LSN on demand!
      </text>

      <rect x="438" y="202" width="348" height="34" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="612" y="216" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--purple)">
        O(1) Copy-on-Write Branching (Shared Base + New Deltas)
      </text>
      <text x="612" y="230" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Fork a 10 TB prod DB at LSN X for CI by creating an LSN pointer!
      </text>
    </svg>
  );
}

function PitrArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Backup and Point-in-Time Recovery architecture combining pg_basebackup physical snapshots with continuous WAL archiving to immutable WORM storage, contrasted with physical streaming replication standbys"
    >
      <defs>
        <marker
          id="aries62_pitrAcc"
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
          id="aries62_pitrOk"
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
          id="aries62_pitrWarn"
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

      {/* Top Left: Primary DB */}
      <rect x="14" y="12" width="218" height="104" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="123" y="33" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Primary Database (Live)
      </text>
      <text x="123" y="51" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Base Data Files + /pg_wal
      </text>
      <rect x="28" y="62" width="190" height="42" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="123" y="79" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        14:30:00 UTC: DROP TABLE users!
      </text>
      <text x="123" y="95" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        (Valid SQL → replays to standby!)
      </text>

      {/* Top Right: Streaming Replica (Not enough for logical drops) */}
      <path d="M 232 48 L 288 48" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#aries62_pitrWarn)" />
      <text x="260" y="38" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--warn)">
        WAL TCP
      </text>
      <rect x="292" y="12" width="234" height="104" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="409" y="33" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Physical Streaming Replica (HA)
      </text>
      <text x="409" y="51" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Protects against disk/host death (RPO≈0)
      </text>
      <rect x="306" y="62" width="206" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="409" y="79" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        ✗ Applies DROP TABLE in &lt;10 ms!
      </text>
      <text x="409" y="95" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Replication ≠ Backup!
      </text>

      {/* Immutable WORM Archive */}
      <path d="M 526 48 L 570 48" stroke="none" />
      <rect x="546" y="12" width="260" height="104" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="676" y="33" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Immutable WORM Backup Vault (S3 Lock)
      </text>
      <text x="676" y="52" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        pg_basebackup / pgBackRest (00:00)
      </text>
      <text x="676" y="69" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        + archive_command WAL (00:00→14:30)
      </text>
      <text x="676" y="88" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Write-Once-Read-Many: blocks delete /
      </text>
      <text x="676" y="102" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        ransomware overwrite for N days!
      </text>

      {/* Bottom: PITR Recovery Timeline */}
      <rect x="14" y="132" width="792" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="28" y="152" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Point-in-Time Recovery (PITR) Timeline: Base Snapshot + WAL Replay → Target Second
      </text>

      <rect x="28" y="164" width="176" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="116" y="182" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        1. Restore Base Backup
      </text>
      <text x="116" y="198" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Snapshot @ 00:00 (LSN 100)
      </text>

      <path d="M 204 186 L 238 186" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#aries62_pitrAcc)" />

      <rect x="242" y="164" width="246" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="365" y="182" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        2. Replay Archived WAL Segments
      </text>
      <text x="365" y="198" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        00:00 → recovery_target_time=&apos;14:29:59&apos;
      </text>

      <path d="M 488 186 L 522 186" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#aries62_pitrOk)" />

      <rect x="526" y="164" width="128" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="590" y="182" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        3. STOP &amp; Promote!
      </text>
      <text x="590" y="198" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        users table intact!
      </text>

      <rect x="668" y="164" width="124" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 2" />
      <text x="730" y="182" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        14:30:00 Skipped
      </text>
      <text x="730" y="198" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        DROP TABLE ignored
      </text>
    </svg>
  );
}

function CdcLogicalDecodingSvg() {
  return (
    <svg
      viewBox="0 0 820 242"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Change Data Capture pipeline decoding committed WAL records via pgoutput and Debezium into Kafka versus the Dual-Write bug and the abandoned replication slot ENOSPC crash"
    >
      <defs>
        <marker
          id="aries62_cdcOk"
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
          id="aries62_cdcAcc"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Top: Safe CDC Pipeline */}
      <rect x="14" y="10" width="792" height="114" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Zero-Loss CDC: Commit Once to DB → Decode Logical WAL (wal_level = logical)
      </text>

      <rect x="28" y="42" width="160" height="66" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="108" y="61" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
        1. ACID Txn Commit
      </text>
      <text x="108" y="78" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Orders + Outbox / Table
      </text>
      <text x="108" y="94" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Single WAL fsync (atomic!)
      </text>

      <path d="M 188 75 L 218 75" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#aries62_cdcAcc)" />

      <rect x="222" y="42" width="188" height="66" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="316" y="61" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        2. pgoutput Slot Decoder
      </text>
      <text x="316" y="78" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Reorders committed WAL
      </text>
      <text x="316" y="94" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Drops uncommitted aborts!
      </text>

      <path d="M 410 75 L 440 75" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#aries62_cdcOk)" />

      <rect x="444" y="42" width="168" height="66" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="528" y="61" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        3. Debezium Connector
      </text>
      <text x="528" y="78" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Streams row events &amp;
      </text>
      <text x="528" y="94" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        ACKs LSN back to slot
      </text>

      <path d="M 612 75 L 642 75" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#aries62_cdcOk)" />

      <rect x="646" y="42" width="144" height="66" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="718" y="61" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        4. Kafka / Consumers
      </text>
      <text x="718" y="78" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        At-least-once ordered
      </text>
      <text x="718" y="94" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Zero Dual-Write drift!
      </text>

      {/* Bottom: Abandoned Replication Slot ENOSPC Outage */}
      <rect x="14" y="136" width="792" height="96" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="156" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        Production Outage Trap: Abandoned Replication Slot Pins WAL Horizon → Primary ENOSPC Crash!
      </text>

      <rect x="28" y="168" width="214" height="50" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="135" y="187" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Slot &quot;debezium_old&quot; DEAD
      </text>
      <text x="135" y="204" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        restart_lsn pinned @ 0/1200000
      </text>

      <rect x="256" y="168" width="332" height="50" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="422" y="187" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        /pg_wal CANNOT recycle ANY segment ≥ restart_lsn!
      </text>
      <text x="422" y="204" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        WAL grows 0/1200000 → 0/9F0000000 (100% disk full!)
      </text>

      <rect x="602" y="168" width="190" height="50" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="697" y="187" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--ok)">
        Defense: Guardrails
      </text>
      <text x="697" y="204" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        max_slot_wal_keep_size
      </text>
    </svg>
  );
}

/* ============================================================
   Topic 7.2 Export
   ============================================================ */

export const ariesAndCloudStorageTopic: Topic = {
  id: 'aries-and-cloud-storage',
  number: '7.2',
  title: 'ARIES Recovery, Physical Durability, Backups & Cloud Storage',
  summary:
    'Mohan et al.’s ARIES 3-phase crash recovery (Analysis, Redo Repeating History, Undo with CLRs & undoNextLSN), interactive double-crash lab, torn pages & WAL CRC-32C tails, NVMe fsync/FUA lies, engine comparison matrix, PITR/GitLab 2017, CDC/Debezium, and Aurora & Neon.',
  status: 'ready',
  sections: [
    /* ========================================================
       Section 7.2.1 — Internals (6 slides)
       ======================================================== */
    {
      id: 'aries-recovery-internals',
      number: '7.2.1',
      title: 'ARIES Recovery: Analysis, Repeating History & CLRs',
      depth: 'internals',
      summary:
        'Master the ARIES algorithm (Mohan et al., TODS 1992): the three recovery data structures (WAL, ATT, DPT with recLSN), phase-by-phase pseudocode with ToUndo max-heap ordering, why Redo repeats history for losers too, how CLRs and undoNextLSN guarantee idempotence across crashes during recovery, and an interactive simulator.',
      prerequisites: [
        'Topic 7.1 (Steal/No-Force, WAL Golden Rules, Physiological Logging, LSN/prevLSN/pageLSN/flushedLSN, Fuzzy Checkpoints)',
      ],
      terms: [
        'ARIES',
        'Repeating History',
        'Analysis Phase',
        'Redo Phase',
        'Undo Phase',
        'recLSN',
        'ToUndo',
        'Compensation Log Record',
        'CLR',
        'undoNextLSN',
        'idempotent recovery',
      ],
      slides: [
        {
          id: 'aries-overview-three-principles',
          title: 'ARIES Overview: Three Pillars of Production Crash Recovery',
          subtitle:
            'Published by C. Mohan et al. at IBM Research (ACM TODS, 1992), ARIES (Algorithms for Recovery and Isolation Exploiting Semantics) is the foundation of modern RDBMS recovery.',
          tag: 'Algorithm Blueprint',
          fragments: 3,
          takeaway:
            'ARIES rests on three pillars: Write-Ahead Logging, Repeating History during Redo (even for losers!), and Logging Changes during Undo via CLRs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <AriesThreePhasesSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Analysis &amp; WAL Tables
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Under <strong>Write-Ahead Logging (WAL)</strong>, every record carries a Log
                      Sequence Number (<strong>LSN</strong>) and <code>prevLSN</code> (previous
                      record of the same transaction). Phase 1 rebuilds the{' '}
                      <strong>ATT</strong> (Active Transaction Table) and <strong>DPT</strong>{' '}
                      (Dirty Page Table).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Repeating History (Redo)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Phase 2 replays <strong>every</strong> logged update starting from the
                      minimum recovery LSN (<code>min recLSN</code> — earliest un-flushed edit in
                      DPT), <em>including uncommitted loser transactions</em>, restoring exact
                      pre-crash pages!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Logging Undos (CLRs)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Phase 3 rolls back losers backward via <code>prevLSN</code>, logging each step
                      as a <strong>CLR</strong> (Compensation Log Record) whose{' '}
                      <code>undoNextLSN</code> pointer skips already-undone updates if power fails
                      again!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['ARIES', 'Repeating History', 'Analysis Phase', 'Redo Phase', 'Undo Phase'],
          notes: (
            <>
              <p>
                Why did <strong>ARIES</strong> (Mohan et al., 1992) replace earlier recovery
                algorithms across IBM DB2, Microsoft SQL Server, and MySQL InnoDB? Because earlier
                designs struggled to combine <em>fine-grained row-level locking</em>,{' '}
                <em>physiological logging</em>, <em>partial rollbacks (SAVEPOINTs)</em>, and{' '}
                <em>crashes during crash recovery</em>!
              </p>
              <p>
                Students often pause at ARIES&apos;s most counterintuitive rule:{' '}
                <strong>Why does Phase 2 (Redo) redo updates of UNCOMMITTED loser transactions</strong>{' '}
                that Phase 3 (Undo) is about to roll back milliseconds later?
              </p>
              <ol>
                <li>
                  <strong>Physiological Consistency:</strong> Suppose uncommitted <code>T2</code>{' '}
                  inserted a row into slotted page <code>P1</code> (at LSN 50), and then committed{' '}
                  <code>T1</code> inserted a second row onto the same page <code>P1</code> (at LSN
                  55, triggering compaction), and neither change reached disk before crash. You
                  cannot cleanly apply <code>T1</code>&apos;s physiological slot operation (LSN 55)
                  onto <code>P1</code> without first replaying <code>T2</code>&apos;s LSN 50!
                </li>
                <li>
                  <strong>Clean Undo Precondition:</strong> Repeating history brings every page to
                  the <em>exact</em> byte-for-byte state it held at the instant of the crash. That
                  means Phase 3 Undo sees the exact same clean preconditions as an ordinary runtime{' '}
                  <code>ROLLBACK</code>!
                </li>
              </ol>
              <Callout kind="research" title="Mohan et al. (ACM TODS, 1992)">
                C. Mohan, Don Haderle, Bruce Lindsay, Hamid Pirahesh, and Peter Schwarz published
                the 69-page ARIES paper in <em>ACM TODS</em> (March 1992). That foundational work
                earned C. Mohan the <strong>1996 ACM SIGMOD Innovations Award</strong> (now the
                Edgar F. Codd Innovations Award) and remains one of the most cited systems papers in
                computer science history.
              </Callout>
            </>
          ),
          references: [
            {
              label:
                'ARIES: A Transaction Recovery Method Supporting Fine-Granularity Locking and Partial Rollbacks Using Write-Ahead Logging',
              authors: 'C. Mohan, D. Haderle, B. Lindsay, H. Pirahesh & P. Schwarz',
              venue: 'ACM Transactions on Database Systems (TODS), Vol. 17, No. 1',
              year: 1992,
            },
          ],
        },
        {
          id: 'aries-data-structures-att-dpt',
          title: 'ARIES State Tables: WAL Format, ATT & DPT (recLSN vs. pageLSN)',
          subtitle:
            'After a crash wipes RAM, Phase 1 (Analysis) reconstructs two compact tables from the WAL so Redo and Undo touch only the minimum necessary disk pages.',
          tag: 'State Tables',
          fragments: 3,
          takeaway:
            'ATT identifies loser transactions (lastLSN to start Undo); DPT tracks each dirty page’s earliest recLSN (never overwritten), bounding Redo start at min(DPT.recLSN).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <AriesDataStructuresSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      ATT Lifecycle: COMMIT vs. END
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Seeded from checkpoint and updated per record: <code>COMMIT</code> marks a
                      transaction <code>COMMITTED</code>, and <code>END</code> removes it from ATT.
                      Remaining <code>ACTIVE</code> rows are <strong>losers</strong>!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      DPT: recLSN Is Never Overwritten
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      When clean page <code>P1</code> is first dirtied at <code>LSN 30</code>,{' '}
                      <code>DPT[P1].recLSN = 30</code>. Later edits (<code>LSN 60</code>) advance{' '}
                      <code>P1.pageLSN</code>, never <code>recLSN</code>!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Safe Conservative DPT
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Normal page flushes aren&apos;t logged, so DPT may list a page already flushed
                      before crash—safe because Redo checks disk <code>pageLSN</code> first!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Active Transaction Table', 'Dirty Page Table', 'recLSN'],
          notes: (
            <>
              <p>
                Pay close attention to the subtle difference between <code>pageLSN</code> and{' '}
                <code>recLSN</code> — confusing the two is the #1 bug in database recovery
                implementations:
              </p>
              <ul>
                <li>
                  <strong><code>pageLSN</code> (stored inside the page header):</strong> The{' '}
                  <strong>NEWEST</strong> LSN applied to that page. It advances on every update.
                </li>
                <li>
                  <strong><code>recLSN</code> (stored in the Dirty Page Table):</strong> The{' '}
                  <strong>OLDEST</strong> (earliest) un-flushed LSN that dirtied that page! When a
                  clean page <code>P1</code> is first dirtied at <code>LSN 30</code>,{' '}
                  <code>DPT[P1].recLSN = 30</code>. When <code>P1</code> is dirtied again at{' '}
                  <code>LSN 60</code>, <code>DPT[P1].recLSN</code> MUST remain <code>30</code> —
                  otherwise Redo would skip <code>LSN 30</code> if <code>P1</code> had never been
                  flushed!
                </li>
              </ul>
              <p>
                Notice also how smart the DPT makes Analysis: if <code>P1</code> was modified at{' '}
                <code>LSN 30</code>, <em>before</em> the Fuzzy Checkpoint at <code>LSN 40</code>,
                then <code>DPT[P1].recLSN = 30</code> is recorded inside the checkpoint, so{' '}
                <code>min(DPT.recLSN) = 30</code> is actually <strong>earlier</strong> than the
                checkpoint LSN (40)! Conversely, if all pages dirtied before the checkpoint had
                already been flushed, <code>min(DPT.recLSN)</code> is <em>after</em> the checkpoint.
              </p>
              <Callout kind="invariant" title="Conservative DPT Approximation">
                In Phase 1 Analysis, a page might be in the DPT even if the background writer
                flushed it cleanly right before the crash (since normal page flushes aren&apos;t
                logged). That&apos;s 100% safe: Redo checks the on-disk page header, sees{' '}
                <code>diskPage.pageLSN ≥ record.LSN</code>, and immediately skips it!
              </Callout>
            </>
          ),
        },
        {
          id: 'aries-phase-rules-pseudocode',
          title: 'ARIES State Machine: Analysis, Redo Filter & ToUndo Max-Heap',
          subtitle:
            'Walk through the exact algorithm rules for all log record types before running the interactive simulator.',
          tag: 'Algorithm Trace',
          takeaway:
            'Analysis updates ATT/DPT per log type; Redo skips records via 3 O(1) checks; Undo uses a ToUndo max-heap so multiple losers roll back in one backward log pass.',
          visual: (
            <CodeWalkthrough
              title="ARIES 3-Phase Recovery State Machine (C Pseudocode)"
              filename="aries_recovery.c"
              language="c"
              code={`// Phase 1: Analysis (forward from masterRecord = BEGIN_CHECKPOINT)
for (rec = wal_scan(masterRecord); rec != EOF; rec = next(rec)) {
  if (rec.txnId != NONE) {
    if (rec.type == COMMIT) att[rec.txnId].status = COMMITTED;
    else if (rec.type == END) delete att[rec.txnId];
    else { att[rec.txnId] = {ACTIVE, rec.lsn}; } // UPDATE/CLR/ABORT
  }
  if ((rec.type == UPDATE || rec.type == CLR) && !(rec.pageId in dpt))
    dpt[rec.pageId].recLSN = rec.lsn; // only on first dirtying!
}
// Phase 2: Redo (Repeating History from min(dpt.recLSN))
for (rec = wal_scan(min_recLSN(dpt)); rec != EOF; rec = next(rec)) {
  if (rec.type != UPDATE && rec.type != CLR) continue;
  if (!(rec.pageId in dpt) || rec.lsn < dpt[rec.pageId].recLSN) continue;
  Page *pg = fetch_disk_page(rec.pageId);
  if (pg->pageLSN >= rec.lsn) continue; // already durable on disk!
  apply_redo(pg, rec); pg->pageLSN = rec.lsn;
}
// Phase 3: Undo (single backward pass across ALL losers via max-heap)
Heap ToUndo = { att[t].lastLSN for t in att if att[t].status == ACTIVE }; // skip COMMITTED & 2PC PREPARED
while (!empty(ToUndo)) {
  LSN lsn = pop_max(ToUndo); LogRec rec = read_wal(lsn);
  if (rec.type == CLR) {
    if (rec.undoNextLSN != NULL) push(ToUndo, rec.undoNextLSN); // skip!
    else append_end(rec.txnId); // rollback finished prior to crash!
  } else {
    Page *pg = fetch_page(rec.pageId);
    LSN clr_lsn = append_clr(rec.txnId, rec.undoNextLSN = rec.prevLSN);
    apply_undo(pg, rec); pg->pageLSN = clr_lsn;
    if (rec.prevLSN != NULL) push(ToUndo, rec.prevLSN);
    else append_end(rec.txnId);
  }
}`}
              steps={[
                {
                  title: 'Phase 1: ATT Updates per Record Type',
                  tag: 'Analysis',
                  lines: [2, 3, 4, 5, 6, 7],
                  explanation:
                    'Starting from BEGIN_CHECKPOINT (seeded by END_CHECKPOINT tables), COMMIT sets status=COMMITTED, END deletes the row from ATT, and any UPDATE/CLR/ABORT inserts or advances att[txnId].lastLSN.',
                },
                {
                  title: 'Phase 1: DPT First-Dirty Rule',
                  tag: 'Analysis',
                  lines: [8, 9],
                  explanation:
                    'Only UPDATE and CLR records modify pages. If pageId is NOT yet in DPT, insert it with recLSN = rec.lsn. Never overwrite an existing recLSN!',
                },
                {
                  title: 'Phase 2: The 3 Redo Skip Conditions',
                  tag: 'Redo',
                  lines: [11, 12, 13, 14, 15, 16, 17],
                  explanation:
                    'Starting from min(dpt.recLSN), skip without disk I/O if (1) pageId ∉ DPT or (2) rec.lsn < DPT[pageId].recLSN. Otherwise read page and skip if (3) disk pageLSN ≥ rec.lsn. Replays winners, losers, and CLRs!',
                },
                {
                  title: 'Phase 3: Multi-Loser ToUndo Max-Heap',
                  tag: 'Undo',
                  lines: [19, 20, 21, 22],
                  explanation:
                    'Instead of rolling back one loser at a time (random backward WAL seeks), ARIES puts every ACTIVE loser’s lastLSN into a max-heap (excluding COMMITTED and Two-Phase Commit (2PC) PREPARED in-doubt transactions) and always pops the globally largest LSN—reading the WAL sequentially backward once!',
                },
                {
                  title: 'Phase 3: CLR Bypass vs. Undo + CLR',
                  tag: 'Undo',
                  lines: [23, 24, 25, 26, 27, 28, 29, 30, 31, 32],
                  explanation:
                    'If popped record is a CLR, never undo it—push rec.undoNextLSN if non-null, or emit END(rec.txnId) if undoNextLSN == NULL (rollback completed before crash!). For an UPDATE, undo it on the page, write a CLR with undoNextLSN = rec.prevLSN, stamp pageLSN = clr_lsn, and push rec.prevLSN (or emit END when null).',
                },
              ]}
            />
          ),
          terms: ['Analysis Phase', 'Redo Phase', 'Undo Phase', 'ToUndo'],
          notes: (
            <>
              <p>
                Walk through the three phases of the C pseudocode above carefully: Phase 1
                (Analysis, lines 2–10) scans forward from the checkpoint&apos;s{' '}
                <code>masterRecord</code> to identify losers in the Active Transaction Table (ATT)
                and earliest un-flushed edits in the Dirty Page Table (DPT); Phase 2 (Redo, lines
                12–18) scans forward from <code>min(dpt.recLSN)</code> and uses three fast checks
                to skip already-durable pages before replaying any remaining winner, loser, or CLR
                record; and Phase 3 (Undo, lines 20–32) pops the largest LSN from a{' '}
                <code>ToUndo</code> max-heap so all loser transactions roll back in one sequential
                backward pass.
              </p>
              <p>
                Notice why <code>ToUndo</code> uses a <strong>max-heap</strong> across all loser
                transactions simultaneously: if loser <code>T2</code> wrote LSNs 30 and 60 while
                loser <code>T4</code> wrote LSN 55, popping the max LSN processes{' '}
                <code>60 → 55 → 30</code> in strictly decreasing LSN order. On spinning disks or
                sequentially cached WAL files, that avoids thrashing backward and forward through
                the log!
              </p>
              <Callout kind="invariant" title="COMMITTED, CLR-NULL & 2PC PREPARED Edge Cases">
                During Analysis/Undo: (1) <code>COMMITTED</code> transactions don&apos;t need Undo—ARIES
                emits their <code>END</code> record and clears them from ATT; (2) a popped{' '}
                <code>CLR</code> with <code>undoNextLSN == NULL</code> means the loser&apos;s final
                update was already undone before a second crash, so Phase 3 emits <code>END</code>{' '}
                rather than leaving it stranded in ATT; and (3) <strong>2PC <code>PREPARED</code></strong>{' '}
                (in-doubt) transactions are excluded from <code>ToUndo</code> so they retain locks
                until the distributed coordinator resolves commit or abort.
              </Callout>
            </>
          ),
        },
        {
          id: 'clrs-and-undo-next-lsn',
          title: 'Compensation Log Records (CLRs) & undoNextLSN',
          subtitle:
            'What happens if a second power failure strikes halfway through Phase 3 Undo? Without CLRs, crash recovery can double-undo records or enter an infinite rollback loop!',
          tag: 'Double-Crash Safety',
          fragments: 3,
          takeaway:
            'A CLR is a redo-only log record whose undoNextLSN pointer bypasses already-undone updates, making ARIES recovery strictly idempotent across repeated crashes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ClrUndoNextLsnSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      What Is a CLR?
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Whenever Undo reverses an update record <code>U</code>, it appends a{' '}
                      <strong>Compensation Log Record (CLR)</strong> describing the physical undo
                      action — and sets the modified page&apos;s <code>pageLSN = CLR.LSN</code>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      The Magic of undoNextLSN
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Every CLR sets <strong><code>undoNextLSN = U.prevLSN</code></strong> —
                      pointing straight to the <em>next</em> record that still needs to be undone,
                      leaping completely over <code>U</code>!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Golden Rule: Never Undo a CLR!
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      On Reboot #2: Redo <em>replays</em> CLRs (preserving prior rollback progress),
                      and Undo <em>never</em> undoes a CLR — it simply jumps to{' '}
                      <code>CLR.undoNextLSN</code>. Bounded work, zero infinite loops!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Compensation Log Record', 'CLR', 'undoNextLSN', 'idempotent recovery'],
          notes: (
            <>
              <p>
                Walk step-by-step through the double-crash timeline in the diagram above with
                concrete LSNs and page states:
              </p>
              <ol>
                <li>
                  <strong>Normal Run (LSN 30 &amp; LSN 60):</strong> Uncommitted transaction{' '}
                  <code>T2</code> debits Account A twice on page <code>P1</code>: first{' '}
                  <code>$500 → $400</code> at <code>LSN 30</code> (<code>P1=$400, pageLSN=30</code>
                  ), then <code>$400 → $250</code> at <code>LSN 60</code> (<code>prevLSN=30, P1=$250, pageLSN=60</code>
                  ). Then <strong>Crash #1</strong> cuts power before <code>T2</code> commits.
                </li>
                <li>
                  <strong>Recovery #1 Writes CLR 80, Then Crash #2 Strikes:</strong> Phase 3 Undo
                  reverses <code>LSN 60</code> (<code>$250 → $400</code>), stamps{' '}
                  <code>P1.pageLSN=80</code>, and appends <code>CLR 80</code> with{' '}
                  <code>undoNextLSN = 30</code> (pointing directly to <code>T2</code>&apos;s next
                  un-undone record). Immediately after <code>CLR 80</code> flushes to WAL,{' '}
                  <strong>Crash #2</strong> wipes RAM!
                </li>
                <li>
                  <strong>Recovery #2 Never Double-Undoes LSN 60:</strong> Phase 2 Redo replays{' '}
                  <code>CLR 80</code> (restoring <code>P1=$400, pageLSN=80</code>), and Phase 3
                  pops <code>CLR 80</code>, follows the green arrow <code>undoNextLSN = 30</code>{' '}
                  (jumping completely over <code>LSN 60</code>!), and appends <code>CLR 100</code>{' '}
                  (after e.g. concurrent loser <code>T4</code> logged <code>CLR 90</code>),
                  restoring <code>P1=$500, pageLSN=100</code>.
                </li>
              </ol>
              <p>
                Without CLRs and <code>undoNextLSN</code>, a naive database could lose rollback
                progress, try to &quot;undo an undo&quot; in an infinite loop, or apply{' '}
                <code>+$150</code> twice and corrupt Account A!
              </p>
              <Callout kind="invariant" title="Strict Monotonic Progress Across Arbitrary Crashes">
                Even if someone pulls the power plug 50 times in a row during recovery, every CLR
                written strictly shrinks the remaining undo chain via <code>undoNextLSN</code>. The
                total number of CLRs ever written for a loser transaction with <code>k</code>{' '}
                updates is <strong>at most k</strong> — guaranteed!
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
          id: 'aries-recovery-lab',
          title: 'Interactive Lab: Step-by-Step ARIES 3-Phase Recovery',
          subtitle:
            'Walk through Analysis, Repeating History (redoing winner T1 AND losers T2/T4!), and ToUndo max-heap Undo — then toggle "Crash During Undo!" to watch undoNextLSN skip LSN 60.',
          tag: 'Interactive Lab',
          takeaway:
            'Watch DPT.recLSN bound Redo, Repeating History replay uncommitted losers T2/T4, ToUndo pop [60, 55, 30], and CLR.undoNextLSN defeat double crashes.',
          visual: <AriesRecoveryLab />,
          notes: (
            <>
              <p>
                <strong>Experiment 1 — Standard 3-Phase Recovery (2 Concurrent Losers):</strong>
              </p>
              <ol>
                <li>
                  Start at <strong>0. Crash State</strong>: <code>P1</code> (<code>$400, pageLSN=30</code>)
                  holds stolen uncommitted <code>LSN 30</code> from loser <code>T2</code> (while{' '}
                  <code>LSN 60</code> sits only in WAL). <code>P2</code> (<code>$500, pageLSN=0</code>)
                  is missing committed <code>T1 (50)</code> and uncommitted loser <code>T4 (55)</code>.{' '}
                  <code>P3</code> (<code>$700</code>) is clean pre-checkpoint <code>T3</code>.
                </li>
                <li>
                  Step to <strong>1. Analysis</strong>: Checkpoint LSN 40 seeds{' '}
                  <code>ATT=&#123;T2:30&#125;</code> and <code>DPT=&#123;P1:30&#125;</code>. Scanning
                  50→70 adds winner <code>T1 (50→70)</code> and loser <code>T4 (55)</code>, adds{' '}
                  <code>P2 (recLSN=50)</code>, advances <code>T2.lastLSN=60</code> without overwriting{' '}
                  <code>P1.recLSN=30</code>, and initializes <code>ToUndo = [60 (T2), 55 (T4)]</code>.
                </li>
                <li>
                  Step to <strong>2. Redo</strong>: Redo starts at <code>min(recLSN)=30</code>{' '}
                  (never touching <code>T3</code> at LSN 10–20!). It skips <code>LSN 30</code>{' '}
                  (<code>30 ≥ 30</code>), and replays <code>50 (T1)</code>, <code>55 (loser T4!)</code>,
                  and <code>60 (loser T2!)</code> — proving Repeating History reconstructs exact pre-crash RAM!
                </li>
                <li>
                  Step through <strong>3a, 3b, 3c Undo</strong>: Watch the <code>ToUndo</code>{' '}
                  max-heap pop <code>60 (T2 → CLR 80)</code>, then interleave <code>55 (T4 → CLR 90 + END 95)</code>{' '}
                  ahead of <code>30 (T2 → CLR 100 + END 110)</code>!
                </li>
              </ol>
              <p>
                <strong>Experiment 2 — Toggle &quot;Crash During Undo!&quot;:</strong>
              </p>
              <p>
                Click <strong>Crash During Undo!</strong> and step past 3a. Power fails right after{' '}
                <code>CLR 80</code> hits WAL! On Reboot #2, Redo replays <code>50, 55, 60</code> AND{' '}
                <code>CLR 80</code> (restoring <code>P1=$400</code>); Undo pops <code>CLR 80</code>{' '}
                and jumps straight to <code>undoNextLSN=30</code> — never undoing <code>LSN 60</code> twice!
              </p>
            </>
          ),
        },
        {
          id: 'check-aries-recovery',
          title: 'Retrieval Check: ARIES Repeating History & CLR Idempotence',
          subtitle: 'Verify the exact mechanics of ARIES Phase 2 Redo and Phase 3 CLR skipping.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              scenario="During ARIES Phase 3 Undo of uncommitted transaction T2 (which wrote LSN 30 and LSN 60 on Page P1), ARIES undoes LSN 60 and flushes CLR 80 (undoNextLSN = 30) to disk. Power fails immediately before LSN 30 is undone, and before P1 is flushed to disk (disk P1 still has pageLSN = 60)."
              prompt="On the second reboot after this crash-during-recovery, what does ARIES do when it encounters CLR 80?"
              options={[
                {
                  id: 'a',
                  label: 'Phase 2 Redo skips CLR 80 because T2 is uncommitted; Phase 3 undoes LSN 60 again',
                  detail: 'Redo only replays records belonging to committed winner transactions',
                },
                {
                  id: 'b',
                  label: 'Phase 2 Redo replays CLR 80 (since P1.pageLSN 60 < 80); Phase 3 follows CLR 80.undoNextLSN = 30, skipping LSN 60',
                  detail: 'CLRs are redo-only and are never themselves undone',
                },
                {
                  id: 'c',
                  label: 'Phase 3 Undo undoes CLR 80 first, then undoes LSN 60, then undoes LSN 30',
                  detail: 'Undo reverses every record in T2’s prevLSN chain unconditionally',
                },
                {
                  id: 'd',
                  label: 'Recovery aborts and requires restoring from the last physical backup',
                  detail: 'ARIES cannot tolerate a second power loss during Phase 3',
                },
              ]}
              correctId="b"
              explanation="ARIES Phase 2 (Repeating History) replays ALL updates and CLRs whose LSN > disk pageLSN — so CLR 80 is redone on P1 (updating P1.pageLSN to 80 and preserving the rollback of LSN 60). Then Phase 3 sees T2.lastLSN = 80 is a CLR: ARIES NEVER undoes a CLR and instead jumps directly to CLR 80.undoNextLSN = 30, completely bypassing LSN 60!"
            />
          ),
          notes: (
            <>
              <p>
                Notice how Repeating History and CLRs work hand-in-hand here — walk through all
                four choices carefully:
              </p>
              <ul>
                <li>
                  <strong>Why (B) is right:</strong> Phase 2 (Repeating History) replays{' '}
                  <em>all</em> updates and CLRs whose LSN exceeds disk <code>pageLSN</code>, so{' '}
                  <code>CLR 80</code> is replayed onto <code>P1</code> (advancing{' '}
                  <code>P1.pageLSN</code> from <code>60</code> to <code>80</code> and preserving
                  the rollback of <code>LSN 60</code>). Phase 3 then pops <code>T2.lastLSN = 80</code>,
                  never undoes a CLR, and jumps straight to <code>CLR 80.undoNextLSN = 30</code>.
                </li>
                <li>
                  <strong>Why not (A)?</strong> If Phase 2 skipped <code>CLR 80</code> just because{' '}
                  <code>T2</code> was uncommitted, <code>P1</code> would still hold{' '}
                  <code>LSN 60</code>&apos;s dirty bytes while Phase 3 jumped past{' '}
                  <code>LSN 60</code> — leaving corrupted data!
                </li>
                <li>
                  <strong>Why not (C)?</strong> Undoing a CLR would re-apply the uncommitted{' '}
                  <code>LSN 60</code> mutation and defeat the entire point of CLRs.
                </li>
                <li>
                  <strong>Why not (D)?</strong> ARIES guarantees bounded, idempotent recovery across
                  arbitrary crashes during recovery without restoring from backups.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },

    /* ========================================================
       Section 7.2.2 — State of the Art (8 slides)
       ======================================================== */
    {
      id: 'torn-pages-hardware-cloud-storage',
      number: '7.2.2',
      title: 'Torn Pages, Hardware Lies, Backups/PITR, CDC & Cloud Storage',
      depth: 'sota',
      summary:
        'Bridge ARIES theory to silicon and production SRE operations: torn 8/16 KiB pages, WAL CRC-32C tails & POSIX O_DSYNC/FUA, engine recovery divergence (PG vs InnoDB vs SQL Server vs RocksDB), PITR & GitLab 2017, CDC/Debezium & abandoned-slot ENOSPC, and Aurora/Neon.',
      prerequisites: [
        'Section 7.2.1 (ARIES Analysis/Redo/Undo, physiological logging, pageLSN)',
      ],
      terms: [
        'torn page',
        'full_page_writes',
        'Full-Page Image',
        'Doublewrite Buffer',
        'CRC-32C',
        'write cache',
        'O_DSYNC',
        'O_DIRECT',
        'NVMe FLUSH',
        'FUA',
        'Force Unit Access',
        'Power-Loss Protection',
        'PITR',
        'WORM backup',
        'Debezium',
        'pgoutput',
        'replication slot',
        'Amazon Aurora',
        'quorum write',
        'Neon',
        'Safekeeper',
        'Pageserver',
      ],
      slides: [
        {
          id: 'torn-pages-fpw-doublewrite',
          title: 'Torn Pages: Defeating Partial 4 KiB / 512 B Sector Writes',
          subtitle:
            'ARIES assumes every 8 KiB or 16 KiB data page on disk is written atomically — but real disks and SSDs only write atomically in 512 B or 4 KiB sectors!',
          tag: 'Physical Corruption',
          fragments: 3,
          takeaway:
            'To protect physiological Redo from half-written torn pages, PostgreSQL logs 8 KiB Full-Page Images after checkpoints, while InnoDB stages writes through a Doublewrite Buffer.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <TornPagesDefenseSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.74rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Detecting Fractured Pages
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Every page header stores a page checksum (plus <code>pageLSN</code>). If a
                      4 KiB sector tears mid-write, checksum verification catches the mismatch
                      before physiological Redo corrupts the slot directory.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.74rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      PostgreSQL Tuning: FPW &amp; Compression
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      With <code>full_page_writes</code> (<code>FPW</code>) enabled, shortening{' '}
                      <code>checkpoint_timeout</code> resets Full-Page Image (<code>FPI</code>){' '}
                      tracking too often, spiking WAL 5–10×; enabling <code>wal_compression</code> (
                      <code>lz4</code>/<code>zstd</code>) shrinks each 8 KiB FPI 3–5×.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.74rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2× Page Writes vs. Atomic Storage
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      InnoDB&apos;s Doublewrite Buffer halves data-page write bandwidth (2× writes),
                      and can only be disabled on copy-on-write ZFS or hardware atomic-write NVMe.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['torn page', 'full_page_writes', 'Full-Page Image', 'Doublewrite Buffer'],
          notes: (
            <>
              <p>
                A <strong>Torn Page</strong> (also called a <em>fractured block</em> or{' '}
                <em>partial page write</em>) happens whenever a database&apos;s logical page size
                (PostgreSQL <code>8 KiB</code>, MySQL InnoDB <code>16 KiB</code>) exceeds the
                storage device&apos;s atomic write granularity (typically <code>512 B</code> or{' '}
                <code>4 KiB</code> on NVMe/SATA drives, and <code>4 KiB</code> filesystem blocks).
              </p>
              <p>
                Consider why PostgreSQL only needs a <strong>Full-Page Image (FPI)</strong> on the{' '}
                <em>first</em> modification after each checkpoint:
              </p>
              <ul>
                <li>
                  If a page is modified and flushed, and power fails mid-flush tearing the page on
                  disk, crash recovery starts replaying WAL from the last checkpoint — which is
                  guaranteed to encounter that page&apos;s intact <code>8 KiB</code> FPI first!
                  Recovery overwrites the entire torn <code>8 KiB</code> page from the FPI, then
                  safely applies all subsequent compact physiological deltas.
                </li>
                <li>
                  <strong>Production Tuning Lesson:</strong> If a DBA sets{' '}
                  <code>checkpoint_timeout = 30s</code> on a write-heavy PostgreSQL cluster, every
                  hot page triggers a new <code>8 KiB</code> FPI every 30 seconds — easily exploding
                  WAL volume by 5–10×! Raising <code>checkpoint_timeout</code> to 15–30 minutes and
                  enabling <code>wal_compression = zstd</code> (or <code>lz4</code>) dramatically
                  cuts WAL amplification.
                </li>
              </ul>
              <Callout kind="pitfall" title="Never Disable full_page_writes on Standard ext4/XFS!">
                Disabling <code>full_page_writes = off</code> in PostgreSQL (or{' '}
                <code>innodb_doublewrite = OFF</code> in MySQL) is ONLY safe if the underlying
                filesystem or NVMe drive natively guarantees atomic 8/16 KiB writes (such as
                copy-on-write ZFS with matching <code>recordsize</code>, or enterprise NVMe drives
                supporting atomic multi-sector writes exposed via Linux kernel atomic-write APIs).
                On ordinary ext4/XFS over EBS or SSDs, disabling it risks silent post-crash data
                corruption!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'PostgreSQL 16 Documentation — full_page_writes & wal_compression',
              venue: 'PostgreSQL Global Development Group',
            },
            {
              label: 'MySQL 8.0 Reference Manual — InnoDB Doublewrite Buffer',
              venue: 'Oracle Corporation',
            },
          ],
        },
        {
          id: 'hardware-durability-lies',
          title: 'Hardware Durability Lies: Write Caches, fsync() & NVMe FUA',
          subtitle:
            'Even a mathematically flawless ARIES implementation loses committed transactions if the OS page cache or SSD controller firmware lies about durability.',
          tag: 'Storage Reality',
          fragments: 3,
          takeaway:
            'True durability requires crossing EVERY volatile layer — app buffer, OS page cache, and drive DRAM cache — via fsync() or O_DIRECT|O_DSYNC + NVMe FUA on PLP hardware.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <HardwareDurabilityStackSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.74rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Zheng et al. (OSDI 2014)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <em>&quot;Torturing Databases for Fun and Profit&quot;</em> injected simulated
                      power faults &amp; write reordering across 8 production DBMSs — catching lost
                      commits and silent corruption when drives reordered unflushed writes!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.74rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      What O_DSYNC &amp; FUA Actually Do
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      POSIX <code>O_DSYNC</code> forces each <code>write()</code> to block until
                      file data reaches non-volatile media. Paired with <code>O_DIRECT</code>{' '}
                      (bypassing OS cache), Linux emits NVMe <strong>FUA (Forced Unit Access)</strong>
                      , a per-write hardware flag forcing that write straight to flash without
                      stalling unrelated drive writes!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.74rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Enterprise PLP Capacitors
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Enterprise NVMe drives carry onboard{' '}
                      <strong>Power-Loss Protection (PLP)</strong> tantalum capacitors that hold
                      power long enough to drain DRAM cache to NAND on power cut — making{' '}
                      <code>FLUSH</code> / <code>FUA</code> 10× faster and genuinely honest!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: [
            'write cache',
            'fsync',
            'O_DSYNC',
            'O_DIRECT',
            'NVMe FLUSH',
            'FUA',
            'Forced Unit Access',
            'Power-Loss Protection',
          ],
          notes: (
            <>
              <p>
                A database engine is only as durable as the lowest storage layer it actually
                flushes (walk top-to-bottom down Layers 1–4 in the diagram above):
              </p>
              <ol>
                <li>
                  <strong>Layer 2 — The OS Kernel Page Cache:</strong> A standard{' '}
                  <code>write()</code> syscall merely copies bytes from Layer 1 (process RAM) into
                  Linux&apos;s kernel page cache and returns in ~1 µs. Calling POSIX{' '}
                  <code>fsync()</code> (or <code>fdatasync()</code>, which skips non-essential file
                  timestamps) forces the OS to flush dirty kernel pages down to the drive and issue
                  an explicit hardware cache-flush command.
                </li>
                <li>
                  <strong>Layer 3 — The Storage Device&apos;s Volatile DRAM Write-Back Cache:</strong>{' '}
                  SSDs and HDDs buffer incoming writes in an onboard volatile DRAM write-back cache
                  so they can coalesce flash blocks and return completions early; without a barrier,
                  the controller can reorder writes or lose them on power failure. Calling{' '}
                  <code>NVMe FLUSH</code> (triggered by <code>fsync()</code>) drains the entire
                  drive cache to NAND flash, whereas <strong>NVMe Forced Unit Access (FUA)</strong>{' '}
                  (used via <code>O_DIRECT | O_DSYNC</code>) tags an individual write so the
                  controller commits that specific block directly to non-volatile NAND before
                  acknowledging it.
                </li>
              </ol>
              <p>
                In <strong>Zheng et al. (OSDI 2014)</strong>, researchers built a hardware-level
                power-fault emulator and tested real relational and NoSQL databases under simulated
                power loss and sector reordering. Multiple widely deployed configurations violated
                ACID Atomicity or Durability due to missing directory <code>fsync()</code> calls,
                reordered WAL-vs-data writes, or consumer drives ignoring flush commands!
              </p>
              <Callout kind="production" title="PostgreSQL wal_sync_method & Linux fsyncgate">
                PostgreSQL exposes <code>wal_sync_method</code> (defaulting to{' '}
                <code>fdatasync</code> on Linux, or <code>open_datasync</code> using{' '}
                <code>O_DSYNC</code>). Note also the infamous 2018 PostgreSQL{' '}
                <strong>&quot;fsyncgate&quot;</strong> incident: when Linux&apos;s{' '}
                <code>fsync()</code> returned <code>EIO</code> after a transient disk error, the
                kernel marked the failed dirty page clean in the page cache — so a retry of{' '}
                <code>fsync()</code> falsely returned <code>0 (OK)</code>! Modern PostgreSQL
                immediately triggers a <code>PANIC</code> and crash-recovers from WAL whenever any
                data-file <code>fsync()</code> returns an error.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Torturing Databases for Fun and Profit',
              authors:
                'M. Zheng, J. Tucek, D. Huang, F. Qin, M. Lillibridge, E. S. Yang, B. W. Zhao & S. Singh',
              venue: '11th USENIX Symposium on Operating Systems Design and Implementation (OSDI ’14)',
              year: 2014,
            },
          ],
        },
        {
          id: 'wal-checksums-and-posix-durability',
          title: 'Torn WAL Tails (CRC-32C) & POSIX Durable File Creation',
          subtitle:
            'Data pages can tear mid-write—and so can the WAL record at the exact instant power drops! How does recovery detect a half-written WAL tail and survive directory/EIO traps?',
          tag: 'Systems Internals',
          takeaway:
            'Every WAL record carries a CRC-32C checksum (stopping Redo cleanly at torn crash tails), and new WAL segments require parent-directory fsync() plus PANIC on EIO.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <BitField
                title="PostgreSQL XLogRecord Header (24 Bytes — Catching Torn WAL Tails)"
                wordWidthLabel="192-bit header"
                defaultSelectedId="crc"
                segments={[
                  {
                    id: 'len',
                    bits: '31:0',
                    name: 'xl_tot_len',
                    value: '32 B',
                    widthWeight: 1.2,
                    tone: 'accent',
                    description:
                      'Total byte length of this WAL record (header + payload). Recovery advances LSN by xl_tot_len to locate the next record.',
                  },
                  {
                    id: 'xid',
                    bits: '63:32',
                    name: 'xl_xid',
                    value: 'txnId',
                    widthWeight: 1.2,
                    tone: 'default',
                    description:
                      '32-bit transaction ID owning this record, used by Analysis to update ATT.',
                  },
                  {
                    id: 'prev',
                    bits: '127:64',
                    name: 'xl_prev',
                    value: 'prevLSN',
                    widthWeight: 2,
                    tone: 'purple',
                    description:
                      '64-bit pointer to this transaction’s previous WAL record (for backward Undo / chain validation).',
                  },
                  {
                    id: 'info',
                    bits: '143:128',
                    name: 'info+rmid',
                    value: 'flags',
                    widthWeight: 1,
                    tone: 'warn',
                    description:
                      'Resource manager ID (Heap, B-Tree, Xact) and subtype (INSERT, COMMIT, FPI).',
                  },
                  {
                    id: 'crc',
                    bits: '191:160',
                    name: 'xl_crc',
                    value: 'CRC-32C',
                    widthWeight: 1.4,
                    tone: 'danger',
                    description:
                      'Hardware-accelerated Castagnoli CRC-32C over the payload and header. If power fails mid-record write, xl_crc mismatches—telling recovery this is the torn crash tail and to stop scanning cleanly!',
                    hardwareEffect: 'Executed in 1 cycle/8B via x86 SSE4.2 CRC32 or ARMv8 CRC32C instructions.',
                  },
                ]}
              />
              <CodeWalkthrough
                title="Safe POSIX WAL Segment Creation, Flush & fsyncgate Handling"
                filename="wal_flush_posix.c"
                language="c"
                code={`int dir_fd = open("/pg_wal", O_RDONLY | O_DIRECTORY);
int fd = open("/pg_wal/000000010000000000000001", O_WRONLY | O_CREAT | O_DIRECT | O_DSYNC, 0600);
if (fsync(dir_fd) != 0) PANIC("directory entry not durable!"); // 1. Persist filename!
close(dir_fd);

// Write Group Commit batch (aligned for O_DIRECT)
if (pwrite(fd, wal_buf, batch_bytes, offset) != batch_bytes) PANIC("WAL write failed");
if (fdatasync(fd) != 0) { // EIO? NEVER retry & assume clean ("fsyncgate")!
  PANIC("WAL flush failed (errno=%d): crash-recover instead of corrupting DB!", errno);
}`}
                steps={[
                  {
                    title: 'Open with O_DIRECT | O_DSYNC',
                    tag: 'POSIX Flags',
                    lines: [2],
                    explanation:
                      'O_DIRECT bypasses the Linux kernel page cache; O_DSYNC ensures data reaches non-volatile media before write returns (typically mapped to NVMe FUA).',
                  },
                  {
                    title: 'fsync() the Parent Directory!',
                    tag: 'Metadata Durability',
                    lines: [1, 3, 4],
                    explanation:
                      'Creating a new WAL file only updates the directory entry in RAM! Without fsync(dir_fd), power loss can vanish the entire newly created WAL file even if its contents were flushed!',
                  },
                  {
                    title: 'pwrite() + fdatasync() + PANIC on EIO',
                    tag: 'fsyncgate Fix',
                    lines: [7, 8, 9, 10],
                    explanation:
                      'Because Linux clears dirty bits on EIO ("fsyncgate"), retrying fdatasync() can falsely succeed! Engines must immediately PANIC and recover from known-good WAL.',
                  },
                ]}
              />
            </div>
          ),
          terms: ['CRC-32C', 'O_DIRECT', 'O_DSYNC', 'fsync'],
          notes: (
            <>
              <p>
                Inspect both panels above together: the 24-byte <code>XLogRecord</code> header
                protects individual log records against partial writes, while the POSIX C code
                protects WAL segment creation and flush errors:
              </p>
              <ol>
                <li>
                  <strong>Torn WAL Record at the Crash Tail (<code>CRC-32C</code>):</strong>{' '}
                  <code>CRC-32C</code> is a hardware-accelerated 32-bit Castagnoli Cyclic
                  Redundancy Check stored in <code>xl_crc</code> and computed over the record
                  header and payload. If a flush writes only 2.5 KiB of a 4 KiB WAL record across a
                  sector boundary when power drops, recovery detects the <code>CRC-32C</code>{' '}
                  mismatch at the tail, recognizes it as an uncommitted crash-time partial write,
                  and stops scanning cleanly right before that record! (Zero-filled pre-allocated
                  WAL segments prevent reading stale recycled bytes from an older segment.)
                </li>
                <li>
                  <strong>Missing Parent-Directory <code>fsync()</code>:</strong> On POSIX
                  filesystems (ext4, XFS), <code>fdatasync(fd)</code> flushes the file&apos;s data
                  blocks to stable storage, <em>not</em> the parent directory entry mapping the
                  filename to its inode. Calling <code>fsync(dir_fd)</code> right after creating or
                  renaming a WAL segment guarantees the filename itself survives power loss.
                </li>
                <li>
                  <strong><code>O_DIRECT | O_DSYNC</code> &amp; <code>fsyncgate</code>:</strong>{' '}
                  Opening the WAL with <code>O_DIRECT | O_DSYNC</code> bypasses the OS page cache and
                  uses NVMe Forced Unit Access (FUA) per write, and calling <code>PANIC</code> on
                  any <code>fdatasync()</code> error avoids Linux&apos;s <code>fsyncgate</code>{' '}
                  trap (where retrying after <code>EIO</code> can falsely return <code>0</code>).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'log-is-the-database-aurora-neon',
          title: 'The Log Is the Database: Amazon Aurora & Neon',
          subtitle:
            'In cloud deployments, shipping both WAL records AND dirty 8/16 KiB pages + full-page writes across the network bottlenecks everything. What if compute ONLY writes the WAL?',
          tag: 'Cloud-Native SOTA',
          fragments: 3,
          takeaway:
            'Amazon Aurora and Neon push page materialization down into distributed log-structured storage — eliminating dirty-page network writes, full-page writes, and slow crash recovery.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <LogIsTheDatabaseSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.74rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Quorum Math: Vw + Vr &gt; N
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Aurora writes to <code>V_w = 4</code> of <code>N = 6</code> nodes across 3{' '}
                      <strong>Availability Zones (AZs</strong> — isolated datacenter failure domains)
                      and reads from <code>V_r = 3</code>. Because <code>4 + 3 &gt; 6</code>, every
                      read set overlaps at least 1 up-to-date node—cutting network I/O 7×!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.74rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Neon: Serverless &amp; O(1) Branches
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because Pageserver indexes immutable S3 layers by <code>(page_id, LSN)</code>,
                      stateless compute scales to zero and copy-on-write DB branching shares base
                      layers while writing only branch deltas.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.74rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Recovery Drops to Seconds
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Traditional ARIES replays gigabytes of WAL sequentially on one CPU after
                      reboot. Aurora &amp; Neon storage nodes apply redo continuously in parallel —
                      pages are already fresh!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Amazon Aurora', 'quorum write', 'Neon', 'Safekeeper', 'Pageserver'],
          notes: (
            <>
              <p>
                Consider a traditional primary database deployed on cloud block storage (like AWS
                EBS) with synchronous replication: a single 100-byte OLTP row update triggers{' '}
                <strong>write amplification across multiple network hops</strong> — the WAL record,
                the full-page image / doublewrite buffer write, the eventual dirty 8/16 KiB heap and
                index page flushes, plus shipping all of those to mirror replicas!
              </p>
              <p>
                <strong>Amazon Aurora</strong> (Verbitski et al., SIGMOD 2017) broke this bottleneck
                with a radical insight: <strong>&quot;The Log Is the Database.&quot;</strong>
              </p>
              <ul>
                <li>
                  The database compute engine <strong>never writes data pages to storage</strong>.
                  It only streams compact physiological WAL redo records across the network to 6
                  purpose-built storage nodes spread across 3 Availability Zones (2 per AZ).
                </li>
                <li>
                  Once <strong>4 of 6</strong> storage nodes durably persist the redo record (a{' '}
                  <code>V_w = 4</code> write quorum, tolerating an entire AZ outage plus 1
                  additional node failure while still serving reads via <code>V_r = 3</code> since{' '}
                  <code>V_w + V_r = 7 &gt; 6</code>), the transaction commits!
                </li>
                <li>
                  Each storage node asynchronously coalesces redo records into materialized data
                  pages in the background (and on demand if compute requests a page read). Because
                  redo records are append-only and checksummed, torn-page defenses like InnoDB&apos;s
                  Doublewrite Buffer or PostgreSQL&apos;s <code>full_page_writes</code> vanish
                  completely — slashing network I/O by <strong>7× or more</strong>!
                </li>
              </ul>
              <p>
                <strong>Neon</strong> applies the same log-centric paradigm to open-source
                PostgreSQL, cleanly splitting storage into two layers: <strong>Safekeepers</strong>{' '}
                (a fault-tolerant Paxos majority-voting consensus quorum across odd nodes that
                makes WAL immediately durable without relying on a single disk) and the{' '}
                <strong>Pageserver</strong> (which ingests WAL into immutable LSN-indexed delta and
                image layers stored on S3). Because every page version is keyed by{' '}
                <code>(page_id, LSN)</code>, creating a writable copy-on-write branch of a 10 TB
                production database for CI testing is an instant <code>O(1)</code> metadata pointer
                operation!
              </p>
              <Callout kind="research" title="Verbitski et al. (ACM SIGMOD, 2017)">
                In <em>&quot;Amazon Aurora: Design Considerations for High Throughput Cloud-Native
                Relational Databases&quot;</em> (SIGMOD 2017), the Aurora team demonstrated 5×
                higher SysBench write throughput than MySQL over mirrored EBS while cutting per-txn
                I/O operations by 7.4× and reducing crash recovery time from minutes to under 10
                seconds.
              </Callout>
            </>
          ),
          references: [
            {
              label:
                'Amazon Aurora: Design Considerations for High Throughput Cloud-Native Relational Databases',
              authors:
                'A. Verbitski, A. Gupta, D. Saha, M. Brahmadesam, K. Gupta, R. Mittal, S. Krishnamurthy, S. Maurice, T. Kharatishvili & X. Bao',
              venue: 'Proceedings of the 2017 ACM SIGMOD International Conference on Management of Data',
              year: 2017,
            },
            {
              label: 'Neon Architecture Documentation — Storage, Safekeepers & Pageserver',
              venue: 'Neon Inc.',
            },
          ],
        },
        {
          id: 'engine-recovery-matrix',
          title: 'Production Reality: How Real Engines Diverge from Textbook ARIES',
          subtitle:
            'ARIES is the conceptual blueprint, yet PostgreSQL, MySQL InnoDB, SQL Server/DB2, and RocksDB/SQLite make sharply different trade-offs.',
          tag: 'Engine Comparison',
          fragments: 1,
          takeaway:
            'Only SQL Server/DB2 run textbook ARIES with CLRs; PostgreSQL skips crash Undo via MVCC tuples, InnoDB splits Redo from Undo tablespaces, and RocksDB/SQLite use Redo-only logs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <table className="state-trace-table" style={{ fontSize: '0.75rem' }}>
                <thead>
                  <tr>
                    <th style={{ width: '16%' }}>Engine</th>
                    <th style={{ width: '22%' }}>WAL / Log Design</th>
                    <th style={{ width: '24%' }}>Crash Undo Strategy</th>
                    <th style={{ width: '20%' }}>Torn-Page Defense</th>
                    <th style={{ width: '18%' }}>Key Trade-Off</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                      PostgreSQL
                    </td>
                    <td>Redo-only physiological WAL</td>
                    <td>
                      <strong>No Undo / no CLRs:</strong> MVCC + <code>pg_xact</code> hides aborts;{' '}
                      <code>VACUUM</code> reclaims
                    </td>
                    <td>8 KiB FPI on 1st post-ckpt touch</td>
                    <td>O(1) rollback; FPI write spikes</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>
                      MySQL InnoDB
                    </td>
                    <td>Physiological Redo + SQL binlog</td>
                    <td>
                      Separate <strong>Undo Tablespaces</strong> (also Redo-logged!)
                    </td>
                    <td>16 KiB Doublewrite Buffer</td>
                    <td>Tiny Redo; 2× data writes</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>
                      SQL Server / DB2
                    </td>
                    <td>Canonical ARIES WAL</td>
                    <td>
                      <strong>Textbook ARIES:</strong> Analysis → Redo → Undo + CLRs
                    </td>
                    <td>Page checksums / torn-bits</td>
                    <td>No tuple bloat; slower aborts</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>
                      RocksDB / SQLite
                    </td>
                    <td>Redo-only append WAL</td>
                    <td>
                      <strong>No Undo:</strong> MemTable buffers until commit / frame index
                    </td>
                    <td>CRC-32C / frame checksums</td>
                    <td>Simple recovery; no in-place multi-page</td>
                  </tr>
                </tbody>
              </table>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.48rem 0.68rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.79rem' }}>
                      Why PostgreSQL Still Needs WAL Rule 1
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Enforces <code>pageLSN ≤ flushedLSN</code> so a stolen page never hits disk without its FPI and{' '}
                      <code>pg_xact</code> status records.
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.48rem 0.68rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.79rem' }}>
                      Why InnoDB Logs Undo Tablespace Writes
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Undo pages live outside the Redo stream, so mutations to Undo pages themselves are WAL-logged for
                      crash consistency.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A classic Staff-level systems interview distinction is knowing how each production
                engine in the comparison matrix above diverges from Mohan&apos;s canonical 1992
                ARIES paper:
              </p>
              <ul>
                <li>
                  <strong>PostgreSQL (Redo-Only WAL, No Crash Undo):</strong> Because PostgreSQL
                  implements append-only MVCC, an <code>UPDATE</code> writes a <em>new</em> tuple
                  version rather than overwriting the old one in place. If a transaction aborts or
                  crashes, its uncommitted tuples are simply invisible because <code>pg_xact</code>{' '}
                  (commit log) never marked that transaction ID committed! Thus PostgreSQL skips
                  CLRs and Phase 3 Undo on reboot, while still enforcing WAL Rule 1 so stolen pages
                  never hit disk without their 8 KiB Full-Page Images.
                </li>
                <li>
                  <strong>MySQL InnoDB (Doublewrite + Separate Undo Tablespaces):</strong> InnoDB
                  updates clustered B+Tree pages in place and copies old tuple values into dedicated{' '}
                  <strong>Undo Tablespaces</strong> (used for both MVCC reads and rollbacks). On
                  crash recovery, InnoDB first repairs any torn 16 KiB pages from its Doublewrite
                  Buffer, replays its physiological Redo log (reconstructing both data pages and
                  Undo pages!), and then rolls back active transactions using those Undo records.
                </li>
                <li>
                  <strong>SQL Server &amp; IBM DB2 (Textbook ARIES):</strong> Both implement
                  canonical three-phase ARIES (Analysis → Redo → Undo with CLRs and{' '}
                  <code>undoNextLSN</code>) directly on in-place pages, avoiding tuple bloat at the
                  cost of slower multi-step rollbacks on large aborts.
                </li>
                <li>
                  <strong>RocksDB &amp; SQLite WAL Mode (Append-Only Redo):</strong> RocksDB
                  buffers uncommitted writes in a WriteBatch/MemTable until commit and logs
                  append-only Redo records protected by <code>CRC-32C</code>; SQLite WAL mode
                  appends full modified pages to a separate <code>-wal</code> file with frame
                  checksums, ignoring any uncommitted tail frames on crash.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'backup-pitr-disaster-recovery',
          title: 'Backup, Point-in-Time Recovery (PITR) & Disaster Recovery',
          subtitle:
            'WAL + replicas survive hardware crashes, NOT accidental DROP TABLE or rm -rf. How do pg_basebackup, pgBackRest, and immutable WORM backups prevent catastrophic data loss?',
          tag: 'Disaster Recovery',
          fragments: 3,
          takeaway:
            'Streaming replicas mirror bad SQL instantly; true disaster recovery pairs base snapshots + continuous WAL archiving to immutable WORM storage for exact-second PITR.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <PitrArchitectureSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.74rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      RPO &amp; RTO Math
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>RPO (Recovery Point Objective</strong> — max data loss window) ={' '}
                      <code>archive_timeout</code> (e.g. 60s) or <code>0</code> with sync standby.{' '}
                      <strong>RTO (Recovery Time Objective</strong> — max downtime) ={' '}
                      <code>base_size / restore_bw</code> + WAL replay duration, bounded by
                      base-backup cadence. <strong>HA (High Availability)</strong> protects against
                      node loss, not bad SQL!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.74rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Immutable WORM &amp; Drills
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Ship <code>pgBackRest</code> snapshots + WAL to <strong>WORM</strong>{' '}
                      (Write-Once-Read-Many, S3 Object Lock) buckets in a separate account—and run
                      automated restore drills, because untested backups are Schrodinger backups.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.74rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      GitLab Outage (Jan 31, 2017)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      An engineer accidentally ran <code>rm -rf</code> on the primary Postgres data
                      dir (~300 GB lost) during replication debugging—and <strong>5 of 5</strong>{' '}
                      backup mechanisms failed, losing ~6 hours of production DB data!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['PITR', 'WORM backup'],
          notes: (
            <>
              <p>
                Staff SREs distinguish <strong>High Availability (HA)</strong> from{' '}
                <strong>Disaster Recovery (DR)</strong>:
              </p>
              <ul>
                <li>
                  <strong>Physical Streaming Replication (HA):</strong> Streams raw WAL bytes over
                  TCP to standby replicas for sub-second failover when a host dies. However, an
                  accidental <code>DROP TABLE</code> or <code>DELETE FROM users;</code> (without{' '}
                  <code>WHERE</code>) is a <em>valid</em> transaction — it replicates to every
                  standby within milliseconds!
                </li>
                <li>
                  <strong>Point-in-Time Recovery (PITR):</strong> Combines a periodic physical base
                  backup (<code>pg_basebackup</code> or parallel <code>pgBackRest</code>) with
                  continuous archiving of closed 16 MiB WAL segments to durable object storage. To
                  recover from a bad deploy at <code>14:30:00 UTC</code>, you restore the nightly
                  base backup and replay archived WAL with{' '}
                  <code>recovery_target_time = &apos;2026-01-15 14:29:59 UTC&apos;</code>!
                </li>
              </ul>
              <Callout kind="pitfall" title="Postmortem: GitLab.com Database Incident (Jan 31, 2017)">
                During heavy spam-induced DB load and broken replication, an exhausted engineer
                intended to wipe a stale secondary&apos;s data directory and accidentally ran{' '}
                <code>rm -rf</code> on the primary PostgreSQL data directory (~300 GB), deleting
                almost all of it before canceling. Worse, <strong>5 out of 5</strong> backup paths
                had silently failed: (1) nightly <code>pg_dump</code> was failing due to a
                PostgreSQL 9.2 vs. 9.6 version mismatch (and emails weren&apos;t delivered), (2)
                LVM snapshots were enabled on NFS/staging, not the DB host, (3) Azure disk
                snapshots were not enabled on the DB volume, (4) S3 sync bucket was empty, and (5)
                replication was broken. GitLab had to recover from a 6-hour-old LVM snapshot taken on
                a staging machine — causing an ~18-hour outage and permanent loss of ~6 hours of
                production issues, merge requests, and user data.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Postmortem of Database Outage of January 31 (2017)',
              authors: 'GitLab Engineering',
              venue: 'GitLab Official Blog',
              year: 2017,
            },
            {
              label: 'PostgreSQL 16 Documentation — Continuous Archiving and Point-in-Time Recovery (PITR)',
              venue: 'PostgreSQL Global Development Group',
            },
          ],
        },
        {
          id: 'cdc-logical-wal-decoding',
          title: 'Change Data Capture (CDC), Logical WAL & Slot Outages',
          subtitle:
            'How do Debezium and PostgreSQL pgoutput stream reliable database events to Kafka without dual-write bugs — and how can one forgotten replication slot take down production?',
          tag: 'CDC & Streaming',
          fragments: 3,
          takeaway:
            'Logical WAL decoding (pgoutput + Debezium) eliminates app dual-write drift, but an abandoned replication slot pins the WAL truncation horizon until /pg_wal hits ENOSPC.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <CdcLogicalDecodingSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.74rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Dual-Write Bug vs. Outbox
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Writing to DB and Kafka in two separate calls drops or ghosts events on crash.
                      Either write an <strong>Outbox</strong> row inside the same ACID txn or tail
                      the WAL directly—single source of truth!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.74rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Debezium + pgoutput Slots
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      With <code>wal_level = logical</code>, PostgreSQL&apos;s built-in{' '}
                      <code>pgoutput</code> plugin decodes committed WAL into logical{' '}
                      <code>INSERT/UPDATE/DELETE</code> row events streamed by{' '}
                      <strong>Debezium</strong> without polling tables.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.56rem 0.74rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Abandoned Slot ENOSPC Crash
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      If Debezium dies and leaves its slot active, Postgres pins{' '}
                      <code>restart_lsn</code> and refuses to recycle WAL—filling <code>/pg_wal</code>{' '}
                      to 100% (<code>ENOSPC</code>: Error No Space Left on Device / disk full) and
                      crashing the primary! Cap via <code>max_slot_wal_keep_size</code>.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Debezium', 'pgoutput', 'replication slot'],
          notes: (
            <>
              <p>
                <strong>Change Data Capture (CDC)</strong> turns the database&apos;s Write-Ahead Log
                into an authoritative event stream for search indexes, caches, and Kafka pipelines:
              </p>
              <ul>
                <li>
                  <strong>Why Dual-Write Always Fails:</strong> If your service commits a{' '}
                  <code>PostgreSQL</code> order and then calls <code>kafka.publish()</code>, any
                  process crash or network timeout between the two creates an unrecoverable split
                  brain. Even reversing the order breaks atomicity if the DB transaction later rolls
                  back!
                </li>
                <li>
                  <strong>Logical Decoding (<code>wal_level = logical</code>):</strong> Physical WAL
                  contains raw page/slot byte changes (useless to external microservices and bound to
                  exact PostgreSQL major versions). Logical decoding uses the reorder buffer inside
                  PostgreSQL to assemble only <em>committed</em> transactions&apos; row-level changes
                  via <code>pgoutput</code> and stream them to <strong>Debezium</strong>.
                </li>
              </ul>
              <Callout kind="pitfall" title="Most Common Production Postgres Outage: Abandoned Replication Slot">
                A PostgreSQL <strong>replication slot</strong> guarantees the primary will not
                delete any WAL segment newer than that consumer&apos;s <code>restart_lsn</code>. If a
                staging Debezium pod or analytical CDC job is deleted without dropping its slot,{' '}
                <code>restart_lsn</code> stays frozen forever while gigabytes of WAL pile up in{' '}
                <code>pg_wal/</code> until disk hits 100% (<code>ENOSPC</code>) and PostgreSQL
                panics! Always: (1) alert on{' '}
                <code>pg_wal_lsn_diff(pg_current_wal_lsn(), restart_lsn)</code> in{' '}
                <code>pg_replication_slots</code>, and (2) set{' '}
                <code>max_slot_wal_keep_size</code> (PostgreSQL 13+) so stalled slots invalidate
                before killing the primary!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'PostgreSQL 16 Documentation — Logical Decoding & Replication Slots',
              venue: 'PostgreSQL Global Development Group',
            },
            {
              label: 'Debezium Documentation — PostgreSQL Connector (pgoutput)',
              venue: 'Debezium / Red Hat',
            },
          ],
        },
        {
          id: 'wal-sizing-and-iops-budget',
          title: 'Apply Tomorrow: WAL Throughput, Slot Retention & Disk IOPS Math',
          subtitle:
            'How to size /pg_wal volume capacity, max_slot_wal_keep_size, checkpoint intervals, and AWS Elastic Block Store (EBS) provisioned IOPS (Input/Output Operations Per Second) before write spikes trigger ENOSPC or latency cliffs.',
          tag: 'Capacity Sizing',
          fragments: 2,
          takeaway:
            'Size /pg_wal for (2–3 × max_wal_size) + max_slot_wal_keep_size, compress Full-Page Images with zstd/lz4, and provision IOPS above peak Checkpointer + WAL flush demand.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <Derivation
                title="Production WAL Bandwidth, Retention & EBS IOPS Sizing Formulas"
                revealAllByDefault
                steps={[
                  {
                    label: 'WAL Generation Rate (Logical Deltas + Post-Checkpoint FPIs)',
                    tex: 'R_{\\text{WAL}} = \\text{TPS}_{\\text{w}} \\cdot \\overline{\\Delta} + N_{\\text{FPI/s}} \\cdot 8\\text{ KiB} \\cdot c_{\\text{comp}}',
                    note: 'Example: 5,000 TPS × 200 B = 1 MB/s deltas + 2,000 first-touch pages/s × 8 KiB × 0.25 (zstd/lz4) = 5 MB/s total (~18 GB/hr; 4× higher if compression is off!).',
                  },
                  {
                    label: 'WAL Volume & Replication Slot Retention Cap',
                    tex: 'V_{\\text{wal}} \\ge 2.5 \\cdot \\text{max\\_wal\\_size} + \\text{max\\_slot\\_wal\\_keep\\_size} + V_{\\text{headroom}}',
                    note: 'At 20 MB/s peak WAL (72 GB/hr), max_slot_wal_keep_size = 100 GB gives ~83 min of Debezium outage tolerance while guaranteeing /pg_wal never hits 100% ENOSPC.',
                  },
                  {
                    label: 'Provisioned Storage IOPS (EBS gp3 / NVMe Budget)',
                    tex: '\\text{IOPS}_{\\text{req}} = \\text{IOPS}_{\\text{WAL\\_fsync}} + \\text{IOPS}_{\\text{ckpt\\_dirty}} + \\text{IOPS}_{\\text{read\\_miss}}',
                    note: 'Group Commit caps WAL fsyncs (~500–4k IOPS), but Checkpointer dirty flushes + cache misses surge past AWS EBS gp3 baseline (3,000 IOPS / 125 MB/s)—provision headroom explicitly!',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div
                    className="panel-box"
                    style={{ padding: '0.56rem 0.74rem', borderColor: 'var(--accent-border)', minWidth: 0 }}
                  >
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Checkpoint &amp; FPI Amortization Knobs
                    </div>
                    <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      checkpoint_timeout = &apos;15min&apos;  # (or 30min)<br />
                      checkpoint_completion_target = 0.9<br />
                      wal_compression = &apos;zstd&apos;  # shrinks FPIs 3–5×
                    </div>
                  </div>
                  <div
                    className="panel-box"
                    style={{ padding: '0.56rem 0.74rem', borderColor: 'var(--warn-border)', minWidth: 0 }}
                  >
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      EBS gp3 / Burst-Credit Trap
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Legacy AWS Elastic Block Store (<code>EBS</code>) <code>gp2</code> volumes
                      deplete burst credits during bulk loads or checkpoints, stalling{' '}
                      <code>fsync()</code> for 100+ ms. Put <code>pg_wal</code> on <code>gp3</code>/<code>io2</code>{' '}
                      with provisioned <MathFormula tex="\ge 2\times" /> steady-state IOPS and monitor{' '}
                      <code>DiskQueueDepth</code>.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.81rem' }}>
                    <strong>Verify Live in SQL:</strong>{' '}
                    <code>SELECT wal_fpi, round(wal_bytes/1048576.0, 1) AS wal_mb FROM pg_stat_wal;</code> and{' '}
                    <code>SELECT slot_name, wal_status, pg_wal_lsn_diff(pg_current_wal_lsn(), restart_lsn) AS retained_bytes FROM pg_replication_slots;</code>
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['max_slot_wal_keep_size', 'wal_compression', 'checkpoint_completion_target'],
          notes: (
            <>
              <p>
                Walk through the three sizing equations in the derivation above and connect them to
                the two operational panels below:
              </p>
              <ul>
                <li>
                  <strong>1. WAL Bandwidth (<code>R_WAL</code>) &amp; FPI Dominance:</strong> On
                  random-update OLTP workloads, each dirty 8 KiB page emits one Full-Page Image on
                  its first modification after every checkpoint. Raising{' '}
                  <code>checkpoint_timeout</code> from 5 min to 15–30 min amortizes each FPI across
                  more updates, and enabling <code>wal_compression = zstd</code> shrinks those 8 KiB
                  images by 3–5×, cutting WAL disk bandwidth and S3 archive costs dramatically.
                </li>
                <li>
                  <strong>2. Volume Capacity (<code>V_wal</code>) &amp; Slot Caps:</strong> Never
                  mount <code>/pg_wal</code> without budgeting at least{' '}
                  <code>2.5 × max_wal_size</code> plus <code>max_slot_wal_keep_size</code> so a
                  stalled Debezium consumer can lag for your target maintenance window without ever
                  hitting 100% disk full (<code>ENOSPC</code>).
                </li>
                <li>
                  <strong>3. Dedicated <code>/pg_wal</code> &amp; Provisioned IOPS (<code>IOPS_req</code>):</strong>{' '}
                  Isolating <code>/pg_wal</code> on its own <code>gp3</code>/<code>io2</code> volume
                  prevents Checkpointer or <code>VACUUM</code> data-file flushes from queuing behind
                  sequential WAL <code>fsync()</code> barriers, and avoids <code>gp2</code> burst-credit
                  exhaustion stalls.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-torn-pages-cloud-storage',
          title: 'Retrieval Check: Post-Checkpoint WAL Spikes & Aurora Storage',
          subtitle: 'Diagnose a real-world Staff-level PostgreSQL WAL amplification incident.',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              scenario="On a high-write PostgreSQL 16 OLTP cluster (8 KiB pages on ext4 / NVMe), an engineer lowers checkpoint_timeout from 15 min to 1 min hoping to speed up crash recovery. Immediately, WAL generation jumps from 40 MB/s to 320 MB/s (8×!), saturating disk I/O and replication lag — even though SQL write TPS did not change."
              prompt="What caused the 8× WAL explosion, and why does Amazon Aurora avoid this exact phenomenon?"
              options={[
                {
                  id: 'a',
                  label: 'More frequent checkpoints forced PostgreSQL to switch from No-Force to Force mode',
                  detail: 'Short checkpoints disable the Buffer Pool',
                },
                {
                  id: 'b',
                  label: 'PostgreSQL full_page_writes logs a complete 8 KiB Full-Page Image on each page’s first touch after EVERY checkpoint; Aurora ships only redo records to log-structured storage nodes',
                  detail: 'Frequent checkpoints reset the “already logged FPI” flag for every hot page 15× more often!',
                },
                {
                  id: 'c',
                  label: 'Group Commit stops working whenever checkpoint_timeout is below 5 minutes',
                  detail: 'Checkpoints disable fsync batching',
                },
                {
                  id: 'd',
                  label: 'The Doublewrite Buffer doubled every WAL record size',
                  detail: 'PostgreSQL writes all WAL records twice sequentially',
                },
              ]}
              correctId="b"
              explanation="With full_page_writes = on (mandatory on ext4 to prevent 4 KiB torn pages), the FIRST update to any 8 KiB page after each checkpoint writes the entire 8 KiB page into the WAL instead of a ~100 B delta! Cutting checkpoint_timeout by 15× forces hot pages to emit full 8 KiB FPIs 15× more often. Amazon Aurora eliminates dirty-page writes from compute entirely — storage nodes materialize pages from append-only redo records, so Aurora never needs full-page writes or doublewrite buffers!"
            />
          ),
          notes: (
            <>
              <p>
                This is one of the most famous production PostgreSQL performance pitfalls encountered
                by Staff SREs and database engineers — walk through all four options:
              </p>
              <ul>
                <li>
                  <strong>Why (B) is right:</strong> With <code>full_page_writes = on</code>{' '}
                  (mandatory on ext4 to defend against 4 KiB torn pages), the <em>first</em>{' '}
                  modification to any 8 KiB page after each checkpoint writes the entire 8 KiB page
                  to WAL instead of a ~100 B delta. Cutting <code>checkpoint_timeout</code> 15×
                  resets that per-page flag 15× more often, exploding <code>wal_fpi</code> in{' '}
                  <code>pg_stat_wal</code>! Amazon Aurora eliminates dirty-page writes from compute
                  entirely, so it never needs Full-Page Images.
                </li>
                <li>
                  <strong>Why not (A)?</strong> Checkpoints do not switch PostgreSQL from No-Force to
                  Force mode; commits still only flush WAL records.
                </li>
                <li>
                  <strong>Why not (C)?</strong> Group Commit batches concurrent{' '}
                  <code>COMMIT</code> flushes independently of <code>checkpoint_timeout</code>.
                </li>
                <li>
                  <strong>Why not (D)?</strong> PostgreSQL does not use InnoDB&apos;s Doublewrite
                  Buffer, and the Doublewrite Buffer writes data pages twice, not WAL records.
                </li>
                <li>
                  <strong>How to diagnose &amp; fix:</strong> Check{' '}
                  <code>SELECT wal_fpi, wal_bytes FROM pg_stat_wal;</code>, raise{' '}
                  <code>checkpoint_timeout</code> (15–30 min) and <code>max_wal_size</code>, and
                  enable <code>wal_compression = lz4</code> or <code>zstd</code>. Never turn{' '}
                  <code>full_page_writes = off</code> on ext4/XFS!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
