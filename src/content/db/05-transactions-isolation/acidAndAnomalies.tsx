import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, SequenceDiagram } from '@/primitives';

function TransactionLifecycleSvg() {
  return (
    <svg
      viewBox="0 0 780 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Transaction lifecycle state machine: BEGIN enters Active, COMMIT transitions through Partially Committed to Committed, and any error or explicit ROLLBACK transitions through Failed to Aborted"
    >
      <defs>
        <marker id="tx-arr-accent" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent)" />
        </marker>
        <marker id="tx-arr-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--ok)" />
        </marker>
        <marker id="tx-arr-danger" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left SQL Box */}
      <rect x="14" y="24" width="234" height="186" rx="10" fill="var(--bg-code)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="14" y="24" width="234" height="28" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="131" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Multi-Statement Bank Transfer
      </text>
      <text x="26" y="72" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        BEGIN;
      </text>
      <text x="26" y="94" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        UPDATE accounts
      </text>
      <text x="36" y="109" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        SET bal = bal - 100 WHERE id=1;
      </text>
      <text x="26" y="131" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        UPDATE accounts
      </text>
      <text x="36" y="146" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        SET bal = bal + 100 WHERE id=2;
      </text>
      <text x="26" y="170" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        COMMIT;
      </text>
      <text x="86" y="170" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        -- or ABORT / ROLLBACK
      </text>
      <rect x="26" y="182" width="210" height="20" rx="4" fill="var(--warn-soft)" />
      <text x="131" y="196" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--warn)">
        Crash mid-way? Must undo debit!
      </text>

      {/* Arrow into Active */}
      <line x1="248" y1="116" x2="286" y2="116" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#tx-arr-accent)" />
      <text x="267" y="108" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        BEGIN
      </text>

      {/* ACTIVE */}
      <rect x="290" y="88" width="116" height="56" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="348" y="112" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        ACTIVE
      </text>
      <text x="348" y="129" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Reads &amp; Writes
      </text>

      {/* Path up to Partially Committed */}
      <path d="M 406 102 L 456 64" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#tx-arr-ok)" />
      <text x="424" y="72" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        COMMIT
      </text>

      {/* PARTIALLY COMMITTED */}
      <rect x="460" y="34" width="134" height="52" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="527" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        PARTIALLY
      </text>
      <text x="527" y="71" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        COMMITTED
      </text>

      {/* Path to COMMITTED */}
      <line x1="594" y1="60" x2="642" y2="60" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#tx-arr-ok)" />
      <text x="618" y="51" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        fsync OK
      </text>

      {/* COMMITTED */}
      <rect x="646" y="34" width="120" height="52" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="706" y="57" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        COMMITTED
      </text>
      <text x="706" y="73" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Durable &amp; Visible
      </text>

      {/* Path down to FAILED */}
      <path d="M 406 130 L 456 168" fill="none" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#tx-arr-danger)" />
      <text x="419" y="164" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        error / crash
      </text>

      <path d="M 527 86 L 527 148" fill="none" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#tx-arr-danger)" />
      <text x="568" y="122" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        constraint / disk fail
      </text>

      {/* FAILED */}
      <rect x="460" y="152" width="134" height="52" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="527" y="174" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        FAILED
      </text>
      <text x="527" y="190" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Cannot proceed
      </text>

      {/* Path to ABORTED */}
      <line x1="594" y1="178" x2="642" y2="178" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#tx-arr-danger)" />
      <text x="618" y="169" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        undo all
      </text>

      {/* ABORTED */}
      <rect x="646" y="152" width="120" height="52" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="706" y="175" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        ABORTED
      </text>
      <text x="706" y="191" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Zero side effects
      </text>
    </svg>
  );
}

function ConflictSerializabilitySvg() {
  return (
    <svg
      viewBox="0 0 780 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a conflict-serializable interleaved schedule with an acyclic precedence graph versus a non-serializable schedule whose precedence graph has a cycle T1 to T2 to T1"
    >
      <defs>
        <marker id="cs-arr-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--ok)" />
        </marker>
        <marker id="cs-arr-danger" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* LEFT PANEL: Conflict Serializable S1 */}
      <rect x="10" y="8" width="370" height="234" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.8" />
      <rect x="10" y="8" width="370" height="28" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="195" y="26" textAnchor="middle" fontSize="11.3" fontWeight="700" fill="var(--ok)">
        Schedule S1: Conflict Serializable (Equivalent to T1 → T2)
      </text>

      <text x="26" y="56" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">T1:</text>
      <text x="58" y="56" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">R(A) W(A)</text>
      <text x="218" y="56" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">R(B) W(B)</text>

      <text x="26" y="80" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">T2:</text>
      <text x="136" y="80" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">R(A) W(A)</text>
      <text x="294" y="80" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">R(B) W(B)</text>

      <path d="M 102 60 L 136 72" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#cs-arr-ok)" />
      <text x="102" y="98" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">WR/WW on A: T1 → T2</text>

      <path d="M 262 60 L 294 72" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#cs-arr-ok)" />
      <text x="242" y="98" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">WR/WW on B: T1 → T2</text>

      <line x1="26" y1="112" x2="364" y2="112" stroke="var(--border)" strokeWidth="1" />
      <text x="195" y="130" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
        PRECEDENCE GRAPH (DIRECTED ACYCLIC GRAPH — DAG)
      </text>

      <circle cx="115" cy="168" r="23" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="115" y="172" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">T1</text>

      <circle cx="275" cy="168" r="23" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="275" y="172" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">T2</text>

      <line x1="140" y1="168" x2="247" y2="168" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#cs-arr-ok)" />
      <text x="194" y="160" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        A, B
      </text>

      <rect x="22" y="206" width="346" height="24" rx="6" fill="var(--ok-soft)" />
      <text x="195" y="222" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--ok)">
        Zero cycles! Swapping non-conflicting ops yields serial T1; T2
      </text>

      {/* RIGHT PANEL: Non-Serializable S2 */}
      <rect x="400" y="8" width="370" height="234" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.8" />
      <rect x="400" y="8" width="370" height="28" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="585" y="26" textAnchor="middle" fontSize="11.3" fontWeight="700" fill="var(--danger)">
        Schedule S2: NOT Serializable (Cycle T1 → T2 → T1)
      </text>

      <text x="416" y="56" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">T1:</text>
      <text x="448" y="56" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">R(A) W(A)</text>
      <text x="684" y="56" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">R(B) W(B)</text>

      <text x="416" y="80" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">T2:</text>
      <text x="526" y="80" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">R(A) W(A)</text>
      <text x="606" y="80" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">R(B) W(B)</text>

      <path d="M 492 60 L 524 72" stroke="var(--danger)" strokeWidth="1.5" markerEnd="url(#cs-arr-danger)" />
      <text x="478" y="98" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">On A: T1 → T2</text>

      <path d="M 652 72 L 684 60" stroke="var(--danger)" strokeWidth="1.5" markerEnd="url(#cs-arr-danger)" />
      <text x="634" y="98" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">On B: T2 → T1</text>

      <line x1="416" y1="112" x2="754" y2="112" stroke="var(--border)" strokeWidth="1" />
      <text x="585" y="130" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        PRECEDENCE GRAPH (CYCLE DETECTED!)
      </text>

      <circle cx="505" cy="168" r="23" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="505" y="172" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">T1</text>

      <circle cx="665" cy="168" r="23" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="665" y="172" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">T2</text>

      <path d="M 528 156 Q 585 132 640 156" fill="none" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#cs-arr-danger)" />
      <text x="585" y="142" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        conflict on A
      </text>

      <path d="M 642 180 Q 585 204 530 180" fill="none" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#cs-arr-danger)" />
      <text x="585" y="201" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        conflict on B
      </text>

      <rect x="420" y="206" width="330" height="24" rx="6" fill="var(--danger-soft)" />
      <text x="585" y="222" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--danger)">
        Cycle! Impossible to produce via ANY serial order
      </text>
    </svg>
  );
}

function WorkedConflictExampleSvg() {
  return (
    <svg
      viewBox="0 0 780 262"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Numerical conflict serializability trace with A=100, B=100, T1 transferring 50 and T2 applying 10 percent interest: S1 yields 220 dollars via non-conflicting swaps, S2 loses 5 dollars yielding 215, plus a 3-transaction topological sort DAG"
    >
      <defs>
        <marker id="wk-ok" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--ok)" />
        </marker>
        <marker id="wk-acc" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Top Setup Strip */}
      <rect x="10" y="6" width="760" height="28" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="390" y="24" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Start: A=$100, B=$100 ($200) · T1: Transfer $50 (A-50, B+50) · T2: +10% Interest (×1.1) · Any Serial = $220!
      </text>

      {/* Left: Adjacent Non-Conflicting Swap Proof for S1 */}
      <rect x="10" y="44" width="376" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="198" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        S1 Swaps Into Serial T1; T2 → A=$55, B=$165 ($220 ✓)
      </text>
      <text x="24" y="83" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Start S1: R1(A) W1(A=50) [R2(A) W2(A=55)]
      </text>
      <text x="24" y="96" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {'             '}[R1(B) W1(B=150)] R2(B) W2(B=165)
      </text>
      <rect x="24" y="106" width="348" height="34" rx="6" fill="var(--ok-soft)" />
      <text x="198" y="121" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Swap adjacent ops on DIFFERENT items (A ≠ B):
      </text>
      <text x="198" y="134" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Move R1(B), W1(B) past R2(A), W2(A) — zero conflicts!
      </text>
      <text x="24" y="158" fontSize="9.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        2. Serial T1: R1(A=100) W1(A=50) R1(B=100) W1(B=150)
      </text>
      <text x="24" y="175" fontSize="9.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        3. Serial T2: R2(A=50) W2(A=55) R2(B=150) W2(B=165)
      </text>
      <rect x="24" y="187" width="348" height="56" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="198" y="203" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Contrast S2 (Cycle): T1: A=50 → T2: A=55, B=110
      </text>
      <text x="198" y="217" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        → T1 adds +50 to B=160 (T1→T2 on A, T2→T1 on B)
      </text>
      <text x="198" y="232" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Final S2: A=$55, B=$160 → $215 ($5 VANISHED!)
      </text>

      {/* Right: 3-Transaction Precedence Graph & Topological Sort */}
      <rect x="398" y="44" width="372" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="584" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        3-Txn Precedence Graph → Topological Sort
      </text>
      <text x="584" y="83" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Conflicts: W1(A)→R2(A), W2(B)→R3(B), W1(C)→W3(C)
      </text>

      {/* Nodes T1, T2, T3 */}
      <circle cx="460" cy="144" r="22" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="460" y="148" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">T1</text>

      <circle cx="584" cy="122" r="22" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="584" y="126" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">T2</text>

      <circle cx="708" cy="144" r="22" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
      <text x="708" y="148" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">T3</text>

      {/* Edges */}
      <line x1="482" y1="138" x2="559" y2="125" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#wk-ok)" />
      <text x="518" y="122" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">A</text>

      <line x1="606" y1="125" x2="683" y2="138" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#wk-ok)" />
      <text x="646" y="122" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">B</text>

      <path d="M 480 156 Q 584 186 686 156" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#wk-acc)" />
      <text x="584" y="182" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">C (T1 → T3)</text>

      <rect x="412" y="206" width="344" height="28" rx="6" fill="var(--ok-soft)" />
      <text x="584" y="224" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        No cycle! Unique topological sort ⇒ Serial T1 ; T2 ; T3
      </text>
    </svg>
  );
}

function ClassicAnomaliesTimelineSvg() {
  const items = [
    {
      num: '1',
      title: 'Dirty Read (Uncommitted WR)',
      color: 'var(--danger)',
      bg: 'var(--danger-soft)',
      t1: 'W(bal=$0) ─────────── ABORT ($500)',
      t2: '       R(bal=$0) → declines card!',
      note: 'Reads uncommitted state that never existed',
    },
    {
      num: '2',
      title: 'Dirty Write (Uncommitted WW)',
      color: 'var(--danger)',
      bg: 'var(--danger-soft)',
      t1: 'W(car=A) ───────── W(inv=A) COMMIT',
      t2: '     W(car=B) W(inv=B) COMMIT',
      note: 'Mixed halves! Blocked at ALL levels',
    },
    {
      num: '3',
      title: 'Non-Repeatable Read (Fuzzy RW)',
      color: 'var(--warn)',
      bg: 'var(--warn-soft)',
      t1: 'R(bal=$500) ────────── R(bal=$400)?!',
      t2: '         W(bal=$400) COMMIT',
      note: 'Same row changes mid-transaction',
    },
    {
      num: '4',
      title: 'Read Skew (Cross-Row Fracture)',
      color: 'var(--warn)',
      bg: 'var(--warn-soft)',
      t1: 'R(A=$500) ─────────── R(B=$600) → $1100?!',
      t2: '      A=$400, B=$600 COMMIT',
      note: 'Each row read ONCE, yet sum is fractured!',
    },
    {
      num: '5',
      title: 'Phantom Read (Predicate Range)',
      color: 'var(--purple)',
      bg: 'var(--purple-soft)',
      t1: 'COUNT(rm=101)→0 ────── COUNT(rm=101)→1?!',
      t2: '          INSERT(rm=101) COMMIT',
      note: 'New row matches WHERE; row lock misses it',
    },
    {
      num: '6',
      title: 'Lost Update (Read-Modify-Write)',
      color: 'var(--accent)',
      bg: 'var(--accent-soft)',
      t1: 'R(qty=10) ── W(11) COMMIT',
      t2: '  R(qty=10) ──────── W(11) COMMIT (lost!)',
      note: 'Second commit clobbers first increment',
    },
  ];

  return (
    <svg
      viewBox="0 0 780 312"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Six classic isolation anomaly timelines: Dirty Read, Dirty Write, Non-Repeatable Read, Read Skew, Phantom Read, and Lost Update"
    >
      {items.map((item, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = col === 0 ? 8 : 398;
        const y = 6 + row * 102;
        return (
          <g key={item.num}>
            <rect x={x} y={y} width="374" height="94" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.3" />
            <rect x={x} y={y} width="374" height="24" rx="9" fill={item.bg} />
            <text x={x + 12} y={y + 16} fontSize="10.6" fontWeight="700" fill={item.color}>
              {item.num}. {item.title}
            </text>
            <text x={x + 12} y={y + 42} fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">
              T1: {item.t1}
            </text>
            <text x={x + 12} y={y + 59} fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--purple)">
              T2: {item.t2}
            </text>
            <text x={x + 12} y={y + 81} fontSize="9.4" fill="var(--text-secondary)">
              → {item.note}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function WriteSkewTimelineSvg() {
  return (
    <svg
      viewBox="0 0 780 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Doctors on call write skew timeline where T1 and T2 both read count equals 2 from the same frozen state, update disjoint rows Alice and Bob to false, and both commit leaving zero doctors on call"
    >
      <rect x="16" y="10" width="748" height="32" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="390" y="30" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Initial Table: Alice(on_call=true), Bob(on_call=true) · Business Invariant: COUNT(on_call=true) &gt;= 1
      </text>

      <line x1="88" y1="62" x2="742" y2="62" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="748" y="66" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">t</text>

      <text x="20" y="104" fontSize="12" fontWeight="700" fill="var(--accent)">T1 (Alice)</text>
      <rect x="96" y="82" width="164" height="38" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="178" y="99" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        SELECT COUNT(*) → 2
      </text>
      <text x="178" y="113" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        2 &gt;= 2 → safe to leave!
      </text>

      <rect x="330" y="82" width="186" height="38" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="423" y="99" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        UPDATE Alice → false
      </text>
      <text x="423" y="113" textAnchor="middle" fontSize="9.3" fill="var(--warn)">
        WriteSet(T1) = {'{Alice}'}
      </text>

      <rect x="540" y="82" width="84" height="38" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="582" y="105" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        COMMIT ✓
      </text>

      <text x="20" y="168" fontSize="12" fontWeight="700" fill="var(--purple)">T2 (Bob)</text>
      <rect x="148" y="146" width="164" height="38" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="230" y="163" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        SELECT COUNT(*) → 2
      </text>
      <text x="230" y="177" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Same frozen read: 2 &gt;= 2!
      </text>

      <rect x="434" y="146" width="186" height="38" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="527" y="163" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        UPDATE Bob → false
      </text>
      <text x="527" y="177" textAnchor="middle" fontSize="9.3" fill="var(--warn)">
        WriteSet(T2) = {'{Bob}'}
      </text>

      <rect x="642" y="146" width="110" height="38" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="697" y="163" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        COMMIT ✓?!
      </text>
      <text x="697" y="177" textAnchor="middle" fontSize="9" fill="var(--danger)">
        No WW overlap!
      </text>

      <rect x="16" y="202" width="748" height="38" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="390" y="219" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        WRITE SKEW RESULT: Alice = false, Bob = false → 0 Doctors On Call!
      </text>
      <text x="390" y="234" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Neither serial order (T1;T2 nor T2;T1) can produce 0 doctors — yet Disjoint Write Sets slip past same-row checks!
      </text>
    </svg>
  );
}

function SnapshotIsolationFcwSvg() {
  return (
    <svg
      viewBox="0 0 780 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side Snapshot Isolation trace showing First-Committer-Wins aborting a same-row Lost Update with SQLSTATE 40001 while allowing disjoint-row Write Skew to commit"
    >
      {/* Left: Same-Row Lost Update PREVENTED */}
      <rect x="10" y="8" width="372" height="226" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.8" />
      <rect x="10" y="8" width="372" height="28" rx="10" fill="var(--ok-soft)" />
      <text x="196" y="26" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Same Row (Lost Update) → BLOCKED by FCW!
      </text>

      <text x="24" y="54" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Both freeze Snapshot @ t=10: inventory(sku='X', qty=5)
      </text>

      <rect x="24" y="66" width="344" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="36" y="83" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        T1: SELECT qty→5 · UPDATE sku='X' SET qty=4 · COMMIT ✓
      </text>
      <text x="36" y="100" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        WriteSet(T1) = {'{sku=X}'} · Committed @ t=12 (1st!)
      </text>

      <rect x="24" y="120" width="344" height="54" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="36" y="137" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        T2: SELECT qty→5 · UPDATE sku='X' SET qty=4 → ABORT!
      </text>
      <text x="36" y="153" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        WriteSet(T1) ∩ WriteSet(T2) = {'{sku=X}'} ≠ ∅
      </text>
      <text x="36" y="167" fontSize="9.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        ERROR: SQLSTATE 40001 (serialization_failure)
      </text>

      <rect x="24" y="186" width="344" height="36" rx="6" fill="var(--ok-soft)" />
      <text x="196" y="202" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        First-Committer-Wins stops Lost Updates!
      </text>
      <text x="196" y="216" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        App catches 40001, retries T2 → reads qty=4 → writes qty=3 ✓
      </text>

      {/* Right: Disjoint-Row Write Skew ALLOWED */}
      <rect x="398" y="8" width="372" height="226" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.8" />
      <rect x="398" y="8" width="372" height="28" rx="10" fill="var(--danger-soft)" />
      <text x="584" y="26" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Disjoint Rows (Write Skew) → SLIPS PAST FCW!
      </text>

      <text x="412" y="54" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Both freeze Snapshot @ t=10: Alice=true, Bob=true
      </text>

      <rect x="412" y="66" width="344" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="424" y="83" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        T1: COUNT(*)→2 · UPDATE Alice=false · COMMIT ✓
      </text>
      <text x="424" y="100" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        WriteSet(T1) = {'{Alice}'} · Committed at t=12
      </text>

      <rect x="412" y="120" width="344" height="54" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="424" y="137" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">
        T2: COUNT(*)→2 · UPDATE Bob=false · COMMIT ✓?!
      </text>
      <text x="424" y="153" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        WriteSet(T1) ∩ WriteSet(T2) = {'{Alice} ∩ {Bob}'} = ∅
      </text>
      <text x="424" y="167" fontSize="9.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Zero WW overlap → FCW approves BOTH commits!
      </text>

      <rect x="412" y="186" width="344" height="36" rx="6" fill="var(--danger-soft)" />
      <text x="584" y="202" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Result: Alice=false, Bob=false (0 On Call!)
      </text>
      <text x="584" y="216" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        SI ignores read-write overlaps → needs SERIALIZABLE!
      </text>
    </svg>
  );
}

function AdyaTaxonomySvg() {
  return (
    <svg
      viewBox="0 0 780 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Adya 1999 lock-independent Direct Serialization Graph taxonomy showing ww, wr, and rw edges and the G0, G1, G2-item, and G2 anomaly classes"
    >
      <defs>
        <marker id="adya-r" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--danger)" />
        </marker>
        <marker id="adya-w" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--warn)" />
        </marker>
        <marker id="adya-p" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Edge Legend Bar */}
      <rect x="10" y="6" width="760" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="390" y="21" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        Direct Serialization Graph (DSG) Edges
      </text>
      <text x="390" y="37" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ww (T2 overwrites T1) · wr (T2 reads T1’s write) · rw (anti-dep: T1 read BEFORE T2 overwrote)
      </text>

      {/* 4 Cards across */}
      {[
        {
          x: 10,
          code: 'G0 — Write Cycle',
          sub: 'Dirty Write',
          color: 'var(--danger)',
          bg: 'var(--danger-soft)',
          edge1: 'ww (X)',
          edge2: 'ww (Y)',
          rule: 'Cycle of ww edges only',
          level: 'Blocked by READ COMMITTED+',
          marker: 'url(#adya-r)',
          dashed: false,
        },
        {
          x: 204,
          code: 'G1 (a/b/c)',
          sub: 'Dirty / Fractured Read',
          color: 'var(--warn)',
          bg: 'var(--warn-soft)',
          edge1: 'wr (aborted/mid)',
          edge2: 'ww / wr cycle',
          rule: 'Aborted, intermediate, or wr/ww cycle',
          level: 'Blocked by READ COMMITTED+',
          marker: 'url(#adya-w)',
          dashed: false,
        },
        {
          x: 398,
          code: 'G2-item',
          sub: 'Item Anti-Dep Cycle',
          color: 'var(--purple)',
          bg: 'var(--purple-soft)',
          edge1: 'rw (row X)',
          edge2: 'rw / wr / ww',
          rule: 'Cycle w/ ≥1 item rw-edge (Write Skew!)',
          level: 'Allowed by SI! Needs SERIALIZABLE',
          marker: 'url(#adya-p)',
          dashed: true,
        },
        {
          x: 592,
          code: 'G2 — General',
          sub: 'Predicate Anti-Dep',
          color: 'var(--accent)',
          bg: 'var(--accent-soft)',
          edge1: 'rw (WHERE pred)',
          edge2: 'rw / wr / ww',
          rule: 'Cycle w/ predicate rw-edge (Phantoms)',
          level: 'Blocked ONLY by SERIALIZABLE',
          marker: 'url(#adya-p)',
          dashed: true,
        },
      ].map((card) => (
        <g key={card.code}>
          <rect x={card.x} y="56" width="178" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <rect x={card.x} y="56" width="178" height="36" rx="9" fill={card.bg} />
          <text x={card.x + 89} y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill={card.color}>
            {card.code}
          </text>
          <text x={card.x + 89} y="86" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {card.sub}
          </text>

          {/* Mini 2-node cycle */}
          <circle cx={card.x + 42} cy="128" r="15" fill="var(--bg-subtle)" stroke={card.color} strokeWidth="1.6" />
          <text x={card.x + 42} y="132" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">T1</text>

          <circle cx={card.x + 136} cy="128" r="15" fill="var(--bg-subtle)" stroke={card.color} strokeWidth="1.6" />
          <text x={card.x + 136} y="132" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">T2</text>

          <path
            d={`M ${card.x + 58} 119 Q ${card.x + 89} 102 ${card.x + 119} 119`}
            fill="none"
            stroke={card.color}
            strokeWidth="1.7"
            strokeDasharray={card.dashed ? '4 2' : undefined}
            markerEnd={card.marker}
          />
          <text x={card.x + 89} y="107" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill={card.color}>
            {card.edge1}
          </text>

          <path
            d={`M ${card.x + 120} 137 Q ${card.x + 89} 154 ${card.x + 59} 137`}
            fill="none"
            stroke={card.color}
            strokeWidth="1.7"
            strokeDasharray={card.dashed ? '4 2' : undefined}
            markerEnd={card.marker}
          />
          <text x={card.x + 89} y="159" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill={card.color}>
            {card.edge2}
          </text>

          <text x={card.x + 89} y="184" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
            {card.rule}
          </text>
          <rect x={card.x + 10} y="196" width="158" height="24" rx="5" fill={card.bg} />
          <text x={card.x + 89} y="212" textAnchor="middle" fontSize="8" fontWeight="700" fill={card.color}>
            {card.level}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const acidAndAnomaliesTopic: Topic = {
  id: 'acid-and-anomalies',
  number: '6.1',
  title: 'ACID, Serializability & Isolation Anomalies',
  summary:
    'Formalize transactions and ACID honestly, prove conflict serializability with worked numerical traces, dissect every concurrency anomaly up through Write Skew, and master Snapshot Isolation, Adya’s taxonomy, and TOCTOU exploits.',
  status: 'ready',
  sections: [
    {
      id: 'acid-serializability-anomalies',
      number: '6.1.1',
      title: 'Transactions, ACID, Serializability & Anomalies',
      depth: 'concept',
      summary:
        'What a transaction guarantees, the honest engineering meaning of each ACID letter, conflict serializability via worked precedence graphs, and all six classic anomalies plus Write Skew.',
      prerequisites: [
        'Chapters 1–5: tables, rows/tuples, slotted pages, buffer pool, B+Trees/LSM-Trees',
        'Chapter 4: locks vs. latches distinction',
      ],
      terms: [
        'Transaction',
        'ACID',
        'Atomicity',
        'Consistency',
        'Isolation',
        'Durability',
        'Schedule',
        'Conflict Serializability',
        'Precedence Graph',
        'Dirty Read',
        'Dirty Write',
        'Non-Repeatable Read',
        'Read Skew',
        'Phantom Read',
        'Lost Update',
        'Write Skew',
      ],
      slides: [
        {
          id: 'what-is-a-transaction',
          title: 'What Is a Transaction? (BEGIN / COMMIT / ABORT)',
          subtitle:
            'A transaction bundles multiple logical reads and writes into one indivisible unit of work across concurrent clients and sudden crashes.',
          tag: 'Core Abstraction',
          takeaway:
            'Latches (Ch 4) protect physical page bytes for nanoseconds; transactions coordinate logical multi-row operations across COMMIT or ABORT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div className="lab-banner" style={{ padding: '0.45rem 0.7rem', fontSize: '0.78rem' }}>
                <div>
                  <strong>What Is a Transaction?</strong> One indivisible logical unit of work (<code>BEGIN</code> →{' '}
                  <code>COMMIT</code> or <code>ABORT</code>). Unlike physical <strong>latches</strong> (nanosecond RAM
                  byte locks protecting one 8 KiB page), transactions enforce multi-row business rules across crashes
                  and concurrent clients.
                </div>
              </div>
              <TransactionLifecycleSvg />
            </div>
          ),
          terms: ['Transaction', 'BEGIN', 'COMMIT', 'ABORT', 'Rollback'],
          notes: (
            <>
              <p>
                In Chapters 3–5 we built pages, a buffer pool, B+Trees, and LSM-Trees, and used short-lived{' '}
                <strong>latches</strong> (Chapter 4) to stop two threads from corrupting the same 8 KiB page in RAM.
                Latches protect physical bytes for nanoseconds — they know nothing about business logic spanning
                multiple statements or multiple tables.
              </p>
              <p>
                A <strong>transaction</strong> is a sequence of logical database operations bracketed by{' '}
                <code>BEGIN</code> and either <code>COMMIT</code> (make all changes permanent and visible) or{' '}
                <code>ABORT</code> / <code>ROLLBACK</code> (erase every partial change as if the transaction never
                ran). The DBMS must guarantee that a mid-transfer crash after debiting Account 1 never leaves $100
                missing, and that a concurrent audit query never observes the half-finished transfer.
              </p>
              <Callout kind="invariant" title="Single-Statement vs. Multi-Statement Transactions">
                Even a single <code>UPDATE</code> without an explicit <code>BEGIN</code> runs inside an implicit
                single-statement transaction (<em>autocommit mode</em>). Explicit <code>BEGIN ... COMMIT</code>{' '}
                blocks extend that same atomic boundary across multiple SQL statements and application round-trips.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Transaction Concept: Virtues and Limitations',
              authors: 'Jim Gray',
              venue: 'VLDB',
              year: 1981,
              note: 'Classic articulation of transaction boundaries, atomicity, and durability.',
            },
          ],
        },
        {
          id: 'acid-unpacked-honestly',
          title: 'ACID Unpacked Honestly (Especially "C")',
          subtitle:
            'Step through what each letter of ACID actually guarantees in real database engines — and where the acronym misleads engineers.',
          tag: 'ACID Model',
          fragments: 3,
          takeaway:
            'A, I, and D are enforced by database subsystems (WAL + concurrency control); C is an application invariant that ACID only preserves if every transaction obeys it.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    A — Atomicity (All-or-Nothing)
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Either <strong>all</strong> writes of a transaction commit, or <strong>none</strong> do. On an{' '}
                    <code>ABORT</code> or power failure, the DBMS undoes every partial write.
                  </p>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--accent)' }}>
                    Not CPU compare-and-swap (CAS, a hardware atomic instruction)! Means &quot;Abortability&quot; via WAL undo
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%', borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    C — Consistency (Application Invariants)
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    <strong>Honest truth:</strong> C is <em>not</em> a magic concurrency property! It means the app’s
                    invariants (e.g., debits = credits, <code>on_call &gt;= 1</code>) hold before and after each txn.
                  </p>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--warn)' }}>
                    DB only checks declared constraints (FK/CHECK/UNIQUE) — buggy SQL still commits!
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    I — Isolation (Concurrent ≡ Serial)
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Concurrent transactions must produce the same result as if they executed{' '}
                    <strong>serially</strong>, one at a time — though real DBs weaken this by default for speed!
                  </p>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--purple)' }}>
                    Enforced by Concurrency Control (locking &amp; versioning)
                  </div>
                </div>
              </Fragment>

              <Fragment index={3} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    D — Durability (Survives Crashes)
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Once the DBMS sends <code>COMMIT OK</code> to the client, those mutations survive process crashes
                    and power loss via non-volatile storage.
                  </p>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--ok)' }}>
                    Enforced by Write-Ahead Logging (WAL — append-only disk log) + fsync crash recovery (Ch 7)
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['ACID', 'Atomicity', 'Consistency', 'Isolation', 'Durability'],
          notes: (
            <>
              <p>
                Theo Haerder and Andreas Reuter coined the acronym <strong>ACID</strong> in 1983 to summarize Jim
                Gray’s transaction properties. In systems engineering, it is critical not to conflate the letters:
              </p>
              <ul>
                <li>
                  <strong>Atomicity ≠ Isolation:</strong> In OS/multithreading, "atomic" (like a CPU{' '}
                  <code>compare-and-swap</code> / CAS instruction) means indivisible with respect to other threads. In
                  databases, <em>Atomicity</em> is strictly about <strong>failure handling</strong> (all writes or zero
                  writes on abort/crash), while <em>Isolation</em> handles concurrent observers.
                </li>
                <li>
                  <strong>Consistency in ACID ≠ Consistency in CAP:</strong> In distributed systems (Chapter 10), the{' '}
                  <strong>CAP theorem</strong>’s "C" means <em>Linearizability</em> (every replica immediately returns
                  the latest committed write for a single object). ACID’s "C" means application-level data integrity
                  (valid state → valid state). If your application writes a bug that debits $100 and forgets the credit,
                  PostgreSQL will happily commit it with full A, I, and D!
                </li>
              </ul>
              <Callout kind="pitfall" title="ACID Marketing vs. Reality">
                Most "ACID-compliant" relational databases default to <strong>Read Committed</strong> (PostgreSQL,
                Oracle, SQL Server) or <strong>Repeatable Read</strong> (MySQL InnoDB) — <em>not</em> full
                Serializability! Always verify the exact isolation level, not just the "ACID" label.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Principles of Transaction-Oriented Database Recovery',
              authors: 'Theo Haerder & Andreas Reuter',
              venue: 'ACM Computing Surveys',
              year: 1983,
              note: 'Coined the ACID acronym and formalized recovery requirements.',
            },
          ],
        },
        {
          id: 'schedules-conflict-serializability',
          title: 'Schedules, Conflicts & Precedence Graphs',
          subtitle:
            'How do we mathematically prove an interleaved concurrent execution is safe? Check whether its conflict graph is acyclic.',
          tag: 'Formal Theory',
          takeaway:
            'A concurrent schedule is Conflict Serializable if and only if its Precedence (Serialization) Graph is a Directed Acyclic Graph (DAG) with zero cycles.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div className="lab-grid-3" style={{ gap: '0.55rem' }}>
                <div className="panel-box" style={{ padding: '0.5rem 0.65rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>1. Schedule</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    An interleaved sequence of <code>R(X)</code> and <code>W(X)</code> ops from concurrent txns. A{' '}
                    <strong>serial schedule</strong> runs one txn completely before the next.
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.5rem 0.65rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>2. Conflicting Pair</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    Two ops from <em>different</em> txns on the <em>same</em> item <code>X</code> where ≥ 1 is a write:{' '}
                    <strong>RW</strong>, <strong>WR</strong>, or <strong>WW</strong>. (RR never conflicts!)
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.5rem 0.65rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>3. Precedence Edge</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    Draw edge <code>Ti → Tj</code> if <code>Ti</code> runs an op conflicting with and <em>preceding</em>{' '}
                    an op of <code>Tj</code>. Zero cycles (a <strong>DAG</strong>) ⇔ Conflict Serializable!
                  </div>
                </div>
              </div>
              <ConflictSerializabilitySvg />
            </div>
          ),
          terms: ['Schedule', 'Serial Schedule', 'Conflict Equivalence', 'Conflict Serializability', 'Precedence Graph'],
          notes: (
            <>
              <p>
                Running transactions one-by-one (a <strong>serial schedule</strong>) is trivially correct but leaves
                multi-core CPUs and NVMe queues idle. We want <strong>interleaved schedules</strong> that deliver high
                throughput while guaranteeing the exact same final state as <em>some</em> serial order.
              </p>
              <p>
                Two schedules are <strong>conflict equivalent</strong> if they contain the same operations and order
                every pair of conflicting operations (<code>RW</code>, <code>WR</code>, <code>WW</code> on the same
                object) identically. Equivalently, you can transform one into the other solely by swapping adjacent{' '}
                <em>non-conflicting</em> operations. A schedule is <strong>conflict serializable</strong> if it is
                conflict equivalent to at least one serial schedule.
              </p>
              <h4>Why Precedence Graphs Work</h4>
              <p>
                Every edge <code>Ti → Tj</code> is a mandatory ordering constraint: in any equivalent serial schedule,{' '}
                <code>Ti</code> must appear before <code>Tj</code>. If the graph has no cycle (a{' '}
                <strong>DAG — Directed Acyclic Graph</strong>), any <strong>topological sort</strong> of the vertices
                gives a valid equivalent serial order. If there is a cycle (<code>T1 → T2 → T1</code>), <code>T1</code>{' '}
                would have to run both before and after <code>T2</code> — impossible!
              </p>
              <Callout kind="research" title="Conflict vs. View Serializability">
                A slightly broader class called <strong>View Serializability</strong> allows certain schedules with
                "blind writes" (<code>W(X)</code> without first reading <code>X</code>) even when the precedence graph
                has a cycle. However, testing View Serializability is <strong>NP-complete</strong>, whereas Conflict
                Serializability is testable in polynomial time and is what practical locking and validation protocols
                target.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Notions of Consistency and Predicate Locks in a Database System',
              authors: 'K. P. Eswaran, J. N. Gray, R. A. Lorie, & I. L. Traiger',
              venue: 'Communications of the ACM',
              year: 1976,
              note: 'Formalized serializability, schedules, and two-phase locking.',
            },
          ],
        },
        {
          id: 'worked-conflict-serializability',
          title: 'Worked Example: Conflict Serializability & Topological Sort in Action',
          subtitle:
            'Plug real dollars into S1 vs. S2 (A=$100, B=$100) to see $5 vanish in a cycle — and swap adjacent non-conflicting ops to prove S1 ≡ T1; T2.',
          tag: 'Worked Example',
          takeaway:
            'Both serial orders (T1;T2 and T2;T1) yield $220 total; cyclic S2 yields $215 because T2 applied 10% interest to A AFTER T1’s debit but to B BEFORE T1’s credit!',
          visual: <WorkedConflictExampleSvg />,
          terms: ['Conflict Equivalence', 'Adjacent Non-Conflicting Swap', 'Topological Sort', 'Precedence Graph'],
          notes: (
            <>
              <p>
                Always test abstract serializability theorems with concrete arithmetic:
              </p>
              <ul>
                <li>
                  <strong>Serial <code>T1 ; T2</code>:</strong> <code>T1</code> moves $50 so <code>A=$50, B=$150</code>.
                  Then <code>T2</code> adds 10% interest → <code>A=$55, B=$165</code> (<strong>Total = $220</strong>).
                </li>
                <li>
                  <strong>Serial <code>T2 ; T1</code>:</strong> <code>T2</code> adds 10% interest so{' '}
                  <code>A=$110, B=$110</code>. Then <code>T1</code> moves $50 → <code>A=$60, B=$160</code> (
                  <strong>Total = $220</strong>). Notice the two serial orders produce different individual balances, and{' '}
                  <em>both</em> are considered valid serializable outcomes!
                </li>
                <li>
                  <strong>Interleaved <code>S2</code> (Cycle):</strong> <code>T1</code> debits <code>A</code> to $50;{' '}
                  <code>T2</code> adds 10% to <code>A</code> ($55) and <code>B</code> ($110); finally <code>T1</code>{' '}
                  credits <code>B</code> by +$50 ($160). Final total is <strong>$215</strong> — $5 of interest on the $50
                  in transit vanished into thin air!
                </li>
              </ul>
                <Callout kind="invariant" title="Topological Sort Rule">
                For any acyclic precedence graph (even with 3+ transactions), repeatedly pick any vertex with in-degree
                0 (no incoming edges), append it to the serial order, and delete its outgoing edges. In the 3-transaction
                example (<code>T1→T2</code>, <code>T2→T3</code>, <code>T1→T3</code>), the unique topological sort is{' '}
                <code>T1 ; T2 ; T3</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'serializability-hierarchy-vsr-fsr',
          title: 'Serializability Hierarchy: FSR ⊃ VSR ⊃ CSR & Polygraph Complexity',
          subtitle:
            'Why real databases enforce Conflict Serializability (polynomial-time DAG) rather than View or Final-State Serializability (NP-complete).',
          tag: 'Complexity Theory',
          fragments: 3,
          takeaway:
            'Strict inclusion FSR ⊃ VSR ⊃ CSR holds when blind writes exist; Papadimitriou (1979) proved testing View Serializability (VSR) is NP-complete via polygraphs, so engines target CSR.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-3" style={{ gap: '0.55rem' }}>
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.52rem 0.68rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.8rem', marginBottom: '0.18rem' }}>
                      1. CSR (Conflict Serializable)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Same conflict order (<code>RW/WR/WW</code>) as a serial schedule. Tested in{' '}
                      <MathFormula tex="O(V + E)" /> via Precedence Graph acyclicity.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.52rem 0.68rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.8rem', marginBottom: '0.18rem' }}>
                      2. VSR (View Serializable)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Same initial reads, reads-from (<code>WR</code>) edges, and final writes as a serial schedule.
                      Strictly larger (<MathFormula tex="\text{VSR} \supset \text{CSR}" />) via <strong>blind writes</strong>!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.52rem 0.68rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', fontSize: '0.8rem', marginBottom: '0.18rem' }}>
                      3. FSR (Final-State Serializable)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Produces the same final DB state as a serial schedule (<MathFormula tex="\text{FSR} \supset \text{VSR}" />
                      ), ignoring intermediate dead reads on uninterpreted schemas.
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderColor: 'var(--accent-border)', background: 'var(--bg-subtle)' }}>
                  <div className="lab-grid-2" style={{ gap: '0.6rem', alignItems: 'center' }}>
                    <div className="mono" style={{ minWidth: 0, fontSize: '0.72rem', background: 'var(--bg-code)', padding: '0.45rem 0.58rem', borderRadius: 6, lineHeight: 1.5 }}>
                      <strong style={{ color: 'var(--purple)' }}>Blind-Write Example (In VSR, NOT in CSR!):</strong><br />
                      S: R1(X) · W2(X) · W1(X) · W3(X)<br />
                      Cycle in Precedence Graph: <span style={{ color: 'var(--danger)' }}>T1 ↔ T2</span> (RW + WW)<br />
                      Yet View-Equivalent to Serial: <span style={{ color: 'var(--ok)', fontWeight: 700 }}>T1 ; T2 ; T3 ✓</span>
                    </div>
                    <div style={{ minWidth: 0, fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong style={{ color: 'var(--danger)' }}>Papadimitriou (JACM 1979):</strong> Testing{' '}
                      <strong>VSR</strong> membership encodes each blind write as a disjunctive choice pair in a{' '}
                      <strong>Polygraph</strong> — deciding if an acyclic choice exists is{' '}
                      <strong>NP-complete</strong>! Thus every practical scheduler (Two-Phase Locking [2PL],
                      Serializable Snapshot Isolation [SSI], Optimistic Concurrency Control [OCC]) enforces{' '}
                      <strong>CSR</strong> (or its subsets).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Conflict Serializability (CSR)', 'View Serializability (VSR)', 'Final-State Serializability (FSR)', 'Blind Write', 'Polygraph', 'Papadimitriou Theorem'],
          notes: (
            <>
              <p>
                In formal concurrency control theory (Papadimitriou, <em>JACM</em> 1979; Bernstein, Hadzilacos &amp;
                Goodman, 1987), three nested equivalence classes characterize serializability over uninterpreted
                transactions:
              </p>
              <p>
                <MathFormula display tex="\text{FSR} \;\supsetneq\; \text{VSR} \;\supsetneq\; \text{CSR}" />
              </p>
              <ul>
                <li>
                  <strong>Conflict Serializability (<MathFormula tex="\text{CSR}" />):</strong> Preserves the order of
                  every conflicting pair (<code>RW</code>, <code>WR</code>, <code>WW</code>). Equivalent to an acyclic
                  Precedence Graph, testable in <MathFormula tex="O(V + E)" /> polynomial time.
                </li>
                <li>
                  <strong>View Serializability (<MathFormula tex="\text{VSR}" />):</strong> Two schedules are{' '}
                  <em>view equivalent</em> if (1) every transaction reads the same initial values, (2) every{' '}
                  <code>R(X)</code> reads from the same <code>W(X)</code> (identical <code>reads-from</code> relation),
                  and (3) the same transaction performs the final <code>W(X)</code>. In{' '}
                  <code>S = R1(X) W2(X) W1(X) W3(X)</code>, <code>T2</code> and <code>T3</code> perform{' '}
                  <em>blind writes</em> (writing <code>X</code> without reading it first). The Precedence Graph has a
                  cycle <code>T1 → T2</code> (from <code>R1(X)</code> before <code>W2(X)</code>) and{' '}
                  <code>T2 → T1</code> (from <code>W2(X)</code> before <code>W1(X)</code>), so{' '}
                  <MathFormula tex="S \notin \text{CSR}" />. Yet in serial <code>T1; T2; T3</code>, <code>T1</code>{' '}
                  still reads the initial <code>X</code> and <code>T3</code> still performs the final write — so{' '}
                  <MathFormula tex="S \in \text{VSR}" />! (Without blind writes, <MathFormula tex="\text{VSR} = \text{CSR}" />.)
                </li>
                <li>
                  <strong>Final-State Serializability (<MathFormula tex="\text{FSR}" />):</strong> Only requires the
                  final database state to match some serial order; strictly larger than <MathFormula tex="\text{VSR}" />{' '}
                  when a transaction reads a dirty/non-serial value that does not affect final live outputs (dead
                  reads).
                </li>
              </ul>
              <Callout kind="research" title="Papadimitriou’s Polygraph Theorem (JACM 1979)">
                Why doesn&apos;t PostgreSQL or InnoDB run a View-Serializable scheduler? Papadimitriou proved that
                deciding whether a schedule is in <MathFormula tex="\text{VSR}" /> (or <MathFormula tex="\text{FSR}" />)
                reduces from 3-SAT via a <strong>Polygraph</strong> — a directed graph augmented with{' '}
                <em>biparental choice edges</em> representing where a blind write can be placed before a reader or
                after a writer. Finding an acyclic resolution is <strong>NP-complete</strong>, forcing all real-time
                schedulers to enforce <MathFormula tex="\text{CSR}" /> (with the notable exception of the{' '}
                <em>Thomas Write Rule</em> under Timestamp Ordering, which safely exploits one local blind-write
                shortcut!).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Serializability of Concurrent Database Updates',
              authors: 'Christos H. Papadimitriou',
              venue: 'Journal of the ACM (JACM)',
              year: 1979,
              note: 'Proved CSR ⊂ VSR ⊂ FSR and NP-completeness of testing View Serializability via polygraphs.',
            },
          ],
        },
        {
          id: 'classic-isolation-anomalies',
          title: 'The Six Classic Isolation Anomalies',
          subtitle:
            'When a DBMS weakens isolation for speed, six concrete concurrency bugs appear — including Dirty Writes and Read Skew that ANSI SQL-92 left out.',
          tag: 'Concurrency Bugs',
          takeaway:
            'Dirty Reads/Writes expose uncommitted state; Non-Repeatable Reads & Read Skew fracture reads across commits; Phantoms add matching rows; Lost Updates clobber increments.',
          visual: <ClassicAnomaliesTimelineSvg />,
          terms: ['Dirty Read', 'Dirty Write', 'Non-Repeatable Read', 'Read Skew', 'Phantom Read', 'Lost Update'],
          notes: (
            <>
              <p>
                Memorize the sharp distinction between all six classic anomalies:
              </p>
              <ul>
                <li>
                  <strong>Dirty Write (#2):</strong> Two uncommitted transactions overwrite the same rows in opposite
                  orders (e.g., Buyer A wins the car listing while Buyer B gets the invoice) and break rollback
                  semantics if the first writer aborts after the second overwrote its value. Every production DBMS
                  blocks Dirty Writes at <em>all</em> isolation levels (even <code>READ UNCOMMITTED</code> holds write
                  locks until commit).
                </li>
                <li>
                  <strong>Read Skew (#4):</strong> <code>T1</code> reads Account A ($500) before a $100 transfer
                  commits, then reads Account B ($600) <em>after</em> the transfer commits — observing $1,100 total when
                  only $1,000 ever existed! Notice <code>T1</code> only read each row <em>once</em>, yet still observed
                  a fractured cross-row state (lethal for database backups and financial audits).
                </li>
              </ul>
              <Callout kind="production" title="Atomic SQL Updates vs. App Read-Modify-Write">
                Under <code>READ COMMITTED</code>, executing a single atomic statement like{' '}
                <code>UPDATE counters SET val = val + 1 WHERE id = 1</code> avoids Lost Updates in PostgreSQL and MySQL
                because the DB acquires an exclusive row lock and re-evaluates against the latest committed row. Lost
                Updates strike when your application runs <code>SELECT val</code>, adds <code>1</code> in Go/Java, and
                sends <code>UPDATE SET val = 11</code>!
              </Callout>
            </>
          ),
        },
        {
          id: 'write-skew-anomaly',
          title: 'Write Skew: When Disjoint Row Writes Break Multi-Row Invariants',
          subtitle:
            'Even if every transaction reads a frozen, consistent point-in-time view and same-row write collisions are blocked, multi-row invariants can STILL break.',
          tag: 'Write Skew',
          takeaway:
            'Write Skew happens when two concurrent transactions read an overlapping precondition and update DISJOINT rows — bypassing every same-row write conflict check.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <WriteSkewTimelineSvg />
              <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem', borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', fontSize: '0.78rem', marginBottom: '0.18rem' }}>
                    Write Skew Defined (Disjoint-Row Race)
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                    <strong>Write Skew</strong> occurs when two concurrent transactions read an overlapping precondition,
                    then update <strong>disjoint rows</strong> — bypassing same-row write locks and breaking a
                    multi-row invariant.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem', borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', fontSize: '0.78rem', marginBottom: '0.18rem' }}>
                    Isomorphic Trace: Checking + Savings Overdraft
                  </div>
                  <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text)', lineHeight: 1.44 }}>
                    checking=$600, savings=$600 (rule: sum &gt;= $0)<br />
                    T1 reads $1,200 → checking -= $1,000 ($-400)<br />
                    T2 reads $1,200 → savings -= $1,000 ($-400) → sum = -$800!
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['Write Skew', 'Disjoint Write Set', 'Multi-Row Invariant'],
          notes: (
            <>
              <p>
                <strong>Write Skew</strong> is a generalization of Lost Update across <em>two or more distinct rows</em>.
                Trace both classic scenarios step-by-step to see the exact same structural bug:
              </p>
              <ol>
                <li>
                  <strong>Hospital On-Call Trace:</strong> Both Alice and Bob are on call (<code>on_call = true</code>),
                  and policy requires <code>COUNT(on_call = true) &gt;= 1</code>. Both click &quot;Leave Shift&quot;
                  concurrently: each runs <code>SELECT COUNT(*)</code>, sees <code>2</code>, assumes the other doctor
                  covers, and updates <em>only its own row</em> (<code>T1</code> sets Alice false; <code>T2</code> sets
                  Bob false). Because <code>{'{Alice} ∩ {Bob} = ∅'}</code>, both commit and <strong>0 doctors</strong>{' '}
                  remain on call!
                </li>
                <li>
                  <strong>Checking + Savings Overdraft Trace:</strong> Suppose <code>checking = $600</code> and{' '}
                  <code>savings = $600</code> with a shared overdraft rule <code>checking + savings &gt;= $0</code>.
                  Concurrent withdrawals of <code>$1,000</code> each query <code>SUM(bal)</code>, observe{' '}
                  <code>$1,200 &gt;= $1,000</code>, and deduct from <em>different accounts</em> (<code>T1</code> debits{' '}
                  <code>checking</code> to <code>-$400</code>; <code>T2</code> debits <code>savings</code> to{' '}
                  <code>-$400</code>). Again, their write sets are disjoint (<code>{'{checking} ∩ {savings} = ∅'}</code>),
                  so same-row conflict checks approve both commits — leaving <code>-$800</code> total!
                </li>
              </ol>
              <Callout kind="pitfall" title="Where Write Skew Hides in Real Production Apps">
                Write Skew is not an academic toy — it causes: (1) <strong>double-booking</strong> a meeting room when
                checking overlapping time ranges before <code>INSERT</code>, (2) <strong>double-spending</strong> across
                linked checking + savings accounts with a shared overdraft limit, (3) claiming a{' '}
                <strong>unique username</strong> via <code>SELECT</code>-then-<code>INSERT</code> without a{' '}
                <code>UNIQUE</code> index, and (4) exceeding a shared team quota or budget cap.
              </Callout>
              <Callout kind="production" title="Pragmatic Workaround Below SERIALIZABLE">
                If you cannot run <code>SERIALIZABLE</code>, you can stop Write Skew on existing rows by{' '}
                <strong>materializing a write conflict</strong> with{' '}
                <code>SELECT * FROM doctors WHERE on_call = true FOR UPDATE</code>. Locking every row the precondition
                depends on forces <code>T2</code> to wait until <code>T1</code> commits and then re-read Alice’s
                updated row! (If no rows exist yet — as in room booking — lock a parent row like{' '}
                <code>rooms(id=101) FOR UPDATE</code> or enforce an exclusion constraint.)
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Critique of ANSI SQL Isolation Levels',
              authors: 'H. Berenson, P. Bernstein, J. Gray, J. Melton, E. O’Neil, & P. O’Neil',
              venue: 'ACM SIGMOD',
              year: 1995,
              note: 'Identified Write Skew (A5B) as the fatal gap of frozen-snapshot isolation.',
            },
          ],
        },
        {
          id: 'check-concept-anomalies',
          title: 'Retrieval Check: Diagnosing a Multi-Account Overdraft Bug',
          subtitle: 'Predict → Observe → Explain — apply your anomaly taxonomy to a real fintech incident.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="Account state: checking = $600, savings = $600 (Invariant: checking + savings >= $0). Both T1 and T2 read a frozen, consistent committed view of both accounts: T1 runs SELECT SUM(bal) -> $1,200 >= $1,000 -> UPDATE checking SET bal = bal - 1000 -> COMMIT. T2 runs SELECT SUM(bal) -> $1,200 >= $1,000 -> UPDATE savings SET bal = bal - 1000 -> COMMIT. Final committed state: checking = -$400, savings = -$400 (total = -$800!)."
              prompt="Which isolation anomaly occurred, and why did same-row write-conflict checks fail to stop it?"
              options={[
                {
                  id: 'a',
                  label: 'Dirty Read',
                  detail: 'T2 read T1’s uncommitted negative balance before T1 aborted.',
                },
                {
                  id: 'b',
                  label: 'Lost Update',
                  detail: 'T2 overwrote the exact same checking row that T1 had just modified.',
                },
                {
                  id: 'c',
                  label: 'Write Skew',
                  detail: 'T1 and T2 read overlapping rows to verify a cross-row invariant, then updated DISJOINT rows ({checking} ∩ {savings} = ∅), so no write-write collision occurred.',
                },
                {
                  id: 'd',
                  label: 'Non-Repeatable Read',
                  detail: 'T1 queried the checking row twice and received two different balances.',
                },
              ]}
              correctId="c"
              explanation="This is textbook Write Skew. Both transactions read a consistent view of {checking, savings}, saw a combined $1,200, and then wrote to completely disjoint rows (T1 wrote checking; T2 wrote savings). Because their write sets do not intersect ({checking} ∩ {savings} = ∅), same-row write conflict detection sees zero overlap and commits both — breaking the cross-row invariant."
            />
          ),
          terms: ['Write Skew', 'Lost Update', 'Disjoint Write Set'],
          notes: (
            <>
              <p>
                Walk through why every alternative fails here: it is <strong>not a Dirty Read</strong> because both{' '}
                <code>T1</code> and <code>T2</code> read the committed <code>$600 + $600</code> state and neither
                aborted; it is <strong>not a Non-Repeatable Read</strong> because neither transaction queried the same
                row twice; and it is <strong>not a Lost Update</strong> because <code>T1</code> modified{' '}
                <code>checking</code> while <code>T2</code> modified <code>savings</code>.
              </p>
              <p>
                Recognizing that boundary between <strong>Lost Update</strong> (same-row write collision) and{' '}
                <strong>Write Skew</strong> (overlapping reads + disjoint writes,{' '}
                <code>{'WriteSet(T1) ∩ WriteSet(T2) = ∅'}</code>) explains why Snapshot Isolation alone cannot enforce
                multi-row invariants in Section 6.1.2.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'ansi-levels-snapshot-isolation',
      number: '6.1.2',
      title: 'ANSI SQL Levels, Snapshot Isolation, Adya’s Taxonomy & TOCTOU',
      depth: 'mechanism',
      summary:
        'Why ANSI SQL-92 was broken (Berenson et al., SIGMOD 1995), first-principles Snapshot Isolation & First-Committer-Wins, Adya’s lock-independent G0/G1/G2 taxonomy, production isolation behavior across engines, and ACIDRain TOCTOU double-spend exploits.',
      prerequisites: ['Section 6.1.1: ACID, conflict serializability, classic anomalies, and Write Skew'],
      terms: [
        'ANSI SQL-92 Isolation Levels',
        'Read Uncommitted',
        'Read Committed',
        'Repeatable Read',
        'Serializable',
        'Snapshot Isolation',
        'First-Committer-Wins',
        'SQLSTATE 40001',
        'Adya Taxonomy (G0/G1/G2)',
        'ACIDRain / TOCTOU',
      ],
      slides: [
        {
          id: 'ansi-sql-92-table',
          title: 'ANSI SQL-92 Isolation Levels — And Why the Standard Was Broken',
          subtitle:
            'Berenson et al. (SIGMOD 1995) proved ANSI SQL-92 missed Dirty Writes, Lost Updates, Read Skew, Snapshot Isolation, and Write Skew.',
          tag: 'SIGMOD 1995 Critique',
          fragments: 2,
          takeaway:
            'Preventing the 3 ANSI SQL-92 phenomena (Dirty Read, Non-Repeatable Read, Phantom) does NOT guarantee Serializability — Snapshot Isolation blocks all three yet still permits Write Skew!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.7rem', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.77rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid var(--border-strong)', textAlign: 'left' }}>
                      <th style={{ padding: '0.38rem 0.45rem' }}>Isolation Level</th>
                      <th style={{ padding: '0.38rem 0.45rem' }}>Dirty Read</th>
                      <th style={{ padding: '0.38rem 0.45rem' }}>Non-Rep. Read</th>
                      <th style={{ padding: '0.38rem 0.45rem' }}>Phantom</th>
                      <th style={{ padding: '0.38rem 0.45rem', color: 'var(--purple)' }}>Lost Update*</th>
                      <th style={{ padding: '0.38rem 0.45rem', color: 'var(--purple)' }}>Write Skew*</th>
                    </tr>
                  </thead>
                  <tbody className="mono" style={{ fontSize: '0.73rem' }}>
                    {[
                      { level: 'READ UNCOMMITTED', dr: 'Possible', nr: 'Possible', ph: 'Possible', lu: 'Possible', ws: 'Possible', hi: false },
                      { level: 'READ COMMITTED', dr: 'Prevented', nr: 'Possible', ph: 'Possible', lu: 'Possible', ws: 'Possible', hi: false },
                      { level: 'REPEATABLE READ (ANSI)', dr: 'Prevented', nr: 'Prevented', ph: 'Possible', lu: 'Ambiguous!', ws: 'Possible', hi: false },
                      { level: 'SNAPSHOT ISOLATION (SI)*', dr: 'Prevented', nr: 'Prevented', ph: 'Prevented†', lu: 'Prevented', ws: 'POSSIBLE!', hi: true },
                      { level: 'SERIALIZABLE', dr: 'Prevented', nr: 'Prevented', ph: 'Prevented', lu: 'Prevented', ws: 'Prevented', hi: false },
                    ].map((row) => (
                      <tr
                        key={row.level}
                        style={{
                          borderBottom: '1px solid var(--border)',
                          background: row.hi ? 'var(--warn-soft)' : 'transparent',
                        }}
                      >
                        <td style={{ padding: '0.38rem 0.45rem', fontWeight: 700, color: 'var(--text)' }}>{row.level}</td>
                        {[row.dr, row.nr, row.ph, row.lu, row.ws].map((cell, cIdx) => {
                          const ok = cell.startsWith('Prevented');
                          const danger = cell === 'POSSIBLE!' || cell === 'Ambiguous!';
                          return (
                            <td
                              key={`${row.level}-${cIdx}`}
                              style={{
                                padding: '0.38rem 0.45rem',
                                fontWeight: ok || danger ? 700 : 400,
                                color: ok ? 'var(--ok)' : danger ? 'var(--danger)' : 'var(--text-muted)',
                              }}
                            >
                              {cell}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                  * Omitted from ANSI SQL-92; exposed by Berenson et al. (SIGMOD 1995). † SI prevents read-only phantoms,
                  but permits predicate-based Write Skew ("phantom write skew").
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.52rem 0.7rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', fontSize: '0.8rem' }}>
                      Flaw #1: Lock-Centric Blind Spots
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      ANSI SQL-92 assumed pessimistic locking and listed only 3 phenomena — omitting{' '}
                      <strong>Dirty Writes</strong>, <strong>Lost Updates</strong>, <strong>Read Skew</strong>, and{' '}
                      <strong>Write Skew</strong>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.52rem 0.7rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>
                      Flaw #2: Snapshot Isolation Breaks the Ladder
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <strong>Snapshot Isolation (SI)</strong> reads a frozen point-in-time snapshot + enforces{' '}
                      <strong>First-Committer-Wins</strong>, blocking all 3 ANSI phenomena yet permitting{' '}
                      <strong>Write Skew</strong>!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['ANSI SQL-92 Isolation Levels', 'Berenson Critique', 'Snapshot Isolation', 'First-Committer-Wins'],
          notes: (
            <>
              <p>
                In 1995, Hal Berenson, Phil Bernstein, Jim Gray, Jim Melton, Elizabeth O’Neil, and Patrick O’Neil
                published <em>"A Critique of ANSI SQL Isolation Levels"</em> at ACM SIGMOD — one of the most influential
                database papers ever written. They proved two devastating flaws in the SQL-92 standard:
              </p>
              <ol>
                <li>
                  The standard’s informal prose definitions of <code>P1</code> (Dirty Read), <code>P2</code> (Fuzzy
                  Read), and <code>P3</code> (Phantom) were ambiguous and omitted Dirty Writes (<code>P0</code>), Lost
                  Updates (<code>P4</code>), Read Skew (<code>A5A</code>), and Write Skew (<code>A5B</code>).
                </li>
                <li>
                  Multi-version databases (like Oracle and PostgreSQL) implemented{' '}
                  <strong>Snapshot Isolation (SI)</strong>, which is strictly incomparable to ANSI’s locking levels: it
                  eliminates Dirty Reads, Non-Repeatable Reads, Read Skew, Lost Updates, and read-only Phantoms, yet
                  still allows <strong>Write Skew</strong>!
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'A Critique of ANSI SQL Isolation Levels',
              authors: 'H. Berenson, P. Bernstein, J. Gray, J. Melton, E. O’Neil, & P. O’Neil',
              venue: 'ACM SIGMOD',
              year: 1995,
            },
          ],
        },
        {
          id: 'snapshot-isolation-fcw-trace',
          title: 'Snapshot Isolation & First-Committer-Wins: Same-Row vs. Disjoint-Row',
          subtitle:
            'Trace the two rules of Snapshot Isolation — a frozen point-in-time snapshot plus First-Committer-Wins — to see exactly what it blocks and what slips through.',
          tag: 'Snapshot Isolation',
          takeaway:
            'First-Committer-Wins aborts concurrent writes to the SAME row with SQLSTATE 40001 (serialization_failure), stopping Lost Updates — but stays blind to DISJOINT-row Write Skew.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div className="lab-banner" style={{ padding: '0.45rem 0.7rem', fontSize: '0.79rem' }}>
                <div>
                  <strong>Snapshot Isolation (SI) Two Rules:</strong> (1) Every read sees a single{' '}
                  <strong>frozen committed snapshot</strong> taken at the txn’s first query (unlike{' '}
                  <code>READ COMMITTED</code>, which grabs a fresh snapshot per statement); (2){' '}
                  <strong>First-Committer-Wins (FCW)</strong> aborts any concurrent writer modifying the{' '}
                  <em>same row</em> with <code>SQLSTATE 40001</code> (<code>serialization_failure</code>).
                </div>
              </div>
              <SnapshotIsolationFcwSvg />
            </div>
          ),
          terms: ['Snapshot Isolation', 'First-Committer-Wins', 'SQLSTATE 40001', 'Lost Update', 'Write Skew'],
          notes: (
            <>
              <p>
                Standard SQL defines <strong><code>SQLSTATE 40001</code> (<code>serialization_failure</code>)</strong> as
                the universal error code telling an application: <em>"Your transaction could not be serialized safely
                against concurrent activity — roll back and retry cleanly from <code>BEGIN</code>."</em>
              </p>
              <p>
                Notice how cleanly Snapshot Isolation separates the two write-conflict families:
              </p>
              <ul>
                <li>
                  <strong>Same-row overlap (<code>WriteSet(T1) ∩ WriteSet(T2) ≠ ∅</code>):</strong> Caught 100% of the
                  time by First-Committer-Wins → <strong>Lost Updates are impossible</strong> under pure Snapshot
                  Isolation!
                </li>
                <li>
                  <strong>Disjoint-row overlap (<code>WriteSet(T1) ∩ WriteSet(T2) = ∅</code>):</strong> Invisible to
                  First-Committer-Wins → <strong>Write Skew still commits!</strong> Fixing Write Skew without blocking
                  readers requires tracking <em>read-write</em> conflicts (taught in Section 6.2.3).
                </li>
              </ul>
              <Callout kind="production" title="First-Updater-Wins vs. First-Committer-Wins">
                In practice, PostgreSQL implements <strong>First-Updater-Wins</strong> (a locking variant of FCW): when{' '}
                <code>T2</code> tries to <code>UPDATE</code> a row that uncommitted <code>T1</code> has locked,{' '}
                <code>T2</code> waits for <code>T1</code>. If <code>T1</code> commits, <code>T2</code> immediately aborts
                with <code>SQLSTATE 40001</code>; if <code>T1</code> aborts, <code>T2</code> proceeds!
              </Callout>
            </>
          ),
        },
        {
          id: 'adya-anomaly-taxonomy',
          title: 'Adya’s Lock-Independent Anomaly Taxonomy (G0, G1, G2-item, G2)',
          subtitle:
            'Atul Adya’s 1999 MIT PhD thesis replaced ANSI’s ambiguous prose with exact dependency-graph cycles that work for ANY concurrency architecture.',
          tag: 'Formal Taxonomy',
          takeaway:
            'Adya defines isolation purely by forbidden cycles in the Direct Serialization Graph (ww, wr, rw edges) — allowing black-box verifiers like Jepsen/Elle to catch real DB bugs.',
          visual: <AdyaTaxonomySvg />,
          terms: ['Adya Taxonomy (G0/G1/G2)', 'Direct Serialization Graph', 'Anti-Dependency (rw)', 'Jepsen / Elle'],
          notes: (
            <>
              <p>
                Why did ANSI SQL-92 fail? Because it tried to define isolation using prose tied to locking engines.
                <strong> Atul Adya’s 1999 MIT PhD thesis</strong> (supervised by Barbara Liskov) redefined every
                isolation level purely in terms of cycles in the <strong>Direct Serialization Graph (DSG)</strong> over
                committed transactions using three edge types:
              </p>
              <ul>
                <li>
                  <strong><code>ww</code> (Write-Write):</strong> <code>T2</code> overwrites a version written by{' '}
                  <code>T1</code>. A <code>ww</code>-only cycle is <strong><code>G0</code> (Dirty Write)</strong>.
                </li>
                <li>
                  <strong><code>wr</code> (Write-Read):</strong> <code>T2</code> reads a version written by{' '}
                  <code>T1</code>. Reading aborted writes (<code>G1a</code>), intermediate writes (<code>G1b</code>), or
                  forming a <code>ww/wr</code> cycle (<code>G1c</code> — Circular Information Flow / Read Skew) defines{' '}
                  <strong><code>G1</code></strong>.
                </li>
                <li>
                  <strong><code>rw</code> (Read-Write Anti-Dependency):</strong> <code>T1</code> reads version{' '}
                  <code>x1</code>, and <code>T2</code> creates a newer version <code>x2</code> (so <code>T1</code> must
                  serialize <em>before</em> <code>T2</code>). A cycle containing at least one item <code>rw</code>-edge
                  is <strong><code>G2-item</code></strong> (item Write Skew); a cycle containing a predicate{' '}
                  <code>rw</code>-edge is <strong><code>G2</code></strong> (Phantoms &amp; predicate Write Skew).
                </li>
              </ul>
              <Callout kind="research" title="Real-World Isolation Bugs Caught by Jepsen / Elle (PVLDB 2020)">
                Kyle Kingsbury and Peter Alvaro’s <strong>Elle</strong> checker (PVLDB 2020) infers Adya’s exact{' '}
                <code>ww</code>, <code>wr</code>, and <code>rw</code> dependency graphs directly from black-box client
                histories using append-list transactions. Running Elle against production databases uncovered real{' '}
                <strong><code>G1c</code></strong> and <strong><code>G2-item</code></strong> isolation violations across
                widely deployed engines — including PostgreSQL 12.3 (a subtle serializable read-only / snapshot edge bug),
                MySQL/MariaDB, TiDB, Dgraph, and Fauna — proving that formal graph-based testing catches concurrency bugs
                unit tests miss!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Weak Consistency: A Generalized Theory and Optimistic Implementations for Distributed Transactions',
              authors: 'Atul Adya',
              venue: 'MIT PhD Thesis (MIT/LCS/TR-786)',
              year: 1999,
            },
            {
              label: 'Elle: Inferring Isolation Anomalies from Experimental Observations',
              authors: 'Kyle Kingsbury & Peter Alvaro',
              venue: 'PVLDB',
              year: 2020,
              note: 'Black-box Jepsen isolation checker built directly on Adya’s G0/G1/G2 graph definitions.',
            },
          ],
        },
        {
          id: 'production-isolation-mapping',
          title: 'What Isolation Level Names Actually Mean in Production DBs',
          subtitle:
            'Warning: identical SQL keywords ("REPEATABLE READ", "SERIALIZABLE") deliver radically different guarantees across engines.',
          tag: 'Production Map',
          fragments: 1,
          takeaway:
            'Never trust SQL keyword names blindly: Oracle "SERIALIZABLE" is only Snapshot Isolation, PostgreSQL "REPEATABLE READ" is Snapshot Isolation, and InnoDB mixes snapshot reads with current-row updates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.52rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.7rem', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.75rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid var(--border-strong)', textAlign: 'left' }}>
                      <th style={{ padding: '0.36rem 0.42rem' }}>Engine</th>
                      <th style={{ padding: '0.36rem 0.42rem' }}>Default</th>
                      <th style={{ padding: '0.36rem 0.42rem' }}>REPEATABLE READ</th>
                      <th style={{ padding: '0.36rem 0.42rem' }}>SERIALIZABLE</th>
                      <th style={{ padding: '0.36rem 0.42rem' }}>Production Gotcha</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem 0.42rem', fontWeight: 700, color: 'var(--accent)' }}>PostgreSQL</td>
                      <td className="mono" style={{ padding: '0.4rem 0.42rem', fontSize: '0.71rem' }}>READ COMMITTED</td>
                      <td style={{ padding: '0.4rem 0.42rem' }}>
                        <strong>Snapshot Isolation</strong> (<code>40001</code> stops Lost Updates; allows Write Skew)
                      </td>
                      <td style={{ padding: '0.4rem 0.42rem' }}>
                        <strong>True Serializability</strong> (non-blocking <strong>SSI</strong>)
                      </td>
                      <td style={{ padding: '0.4rem 0.42rem', color: 'var(--text-secondary)' }}>
                        <code>READ UNCOMMITTED</code> maps to <code>READ COMMITTED</code>.
                      </td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem 0.42rem', fontWeight: 700, color: 'var(--teal)' }}>MySQL InnoDB</td>
                      <td className="mono" style={{ padding: '0.4rem 0.42rem', fontSize: '0.71rem' }}>REPEATABLE READ</td>
                      <td style={{ padding: '0.4rem 0.42rem' }}>
                        Snapshot <code>SELECT</code>; range-locked <em>current</em> writes
                      </td>
                      <td style={{ padding: '0.4rem 0.42rem' }}>
                        <strong>True Serializability</strong> (pessimistic 2PL locks)
                      </td>
                      <td style={{ padding: '0.4rem 0.42rem', color: 'var(--text-secondary)' }}>
                        <code>UPDATE</code> uses latest row, not snapshot!
                      </td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.4rem 0.42rem', fontWeight: 700, color: 'var(--danger)' }}>Oracle</td>
                      <td className="mono" style={{ padding: '0.4rem 0.42rem', fontSize: '0.71rem' }}>READ COMMITTED</td>
                      <td style={{ padding: '0.4rem 0.42rem', color: 'var(--text-muted)' }}>Not offered</td>
                      <td style={{ padding: '0.4rem 0.42rem', color: 'var(--danger)', fontWeight: 600 }}>
                        Only Snapshot Isolation! (Allows Write Skew)
                      </td>
                      <td style={{ padding: '0.4rem 0.42rem', color: 'var(--text-secondary)' }}>
                        <code>ORA-08177</code> on WW overlap; permits <code>G2</code> skew.
                      </td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.4rem 0.42rem', fontWeight: 700, color: 'var(--ok)' }}>SQLite</td>
                      <td className="mono" style={{ padding: '0.4rem 0.42rem', fontSize: '0.71rem' }}>SERIALIZABLE</td>
                      <td style={{ padding: '0.4rem 0.42rem', color: 'var(--text-muted)' }}>Always serializable</td>
                      <td style={{ padding: '0.4rem 0.42rem' }}>
                        <strong>Single-Writer Lock</strong> (WAL snapshot readers + 1 writer)
                      </td>
                      <td style={{ padding: '0.4rem 0.42rem', color: 'var(--text-secondary)' }}>
                        Zero write concurrency (<code>SQLITE_BUSY</code>).
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="lab-banner lab-banner--warn" style={{ padding: '0.45rem 0.68rem', fontSize: '0.76rem' }}>
                  <strong>Rule of Thumb:</strong> Always verify the underlying engine guarantee (Snapshot Isolation vs.
                  2PL vs. SSI) rather than trusting the SQL keyword — especially on Oracle <code>SERIALIZABLE</code> and
                  InnoDB mixed snapshot/current reads.
                </div>
              </Fragment>
            </div>
          ),
          terms: ['PostgreSQL', 'MySQL InnoDB', 'Oracle', 'SQLite', 'Snapshot Isolation', 'SQLSTATE 40001'],
          notes: (
            <>
              <p>
                Notice how deceptive SQL standard names are in real deployments (we will dissect the exact locking and
                versioning engines behind every row of this table in Section 6.2):
              </p>
              <ul>
                <li>
                  <strong>PostgreSQL <code>REPEATABLE READ</code></strong> is actually <em>stronger</em> than ANSI
                  SQL-92 <code>REPEATABLE READ</code>: because it implements Snapshot Isolation, it prevents Phantoms
                  and Lost Updates (aborting concurrent updates to the same row with <code>SQLSTATE 40001</code>).
                </li>
                <li>
                  <strong>MySQL InnoDB <code>REPEATABLE READ</code></strong> mixes two read models: plain{' '}
                  <code>SELECT</code> reads from a frozen snapshot, while <code>UPDATE</code> / <code>DELETE</code> /{' '}
                  <code>SELECT ... FOR UPDATE</code> read the <em>latest committed</em> row version. That means if{' '}
                  <code>T2</code> runs a plain <code>SELECT</code> (seeing old version <code>v1</code>) and then updates
                  that row without aborting, it can silently overwrite a concurrent commit!
                </li>
                <li>
                  <strong>Oracle <code>SERIALIZABLE</code></strong> is historically famous: Oracle named its Snapshot
                  Isolation engine <code>SERIALIZABLE</code> before Berenson et al. (1995) showed SI allows Write Skew,
                  and kept the name for backwards compatibility.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'security-toctou-acidrain',
          title: 'Security & TOCTOU Lens: Parallel Double-Spend Exploits (ACIDRain)',
          subtitle:
            'Weak isolation is not just a data-integrity bug — attackers weaponize concurrent HTTP requests against READ COMMITTED apps to drain balances and reuse coupons.',
          tag: 'Security Lens',
          takeaway:
            'Time-of-Check-to-Time-of-Use (TOCTOU) races under READ COMMITTED let attackers double-spend balances via parallel HTTP bursts; defend with atomic SQL predicates, UNIQUE constraints, FOR UPDATE, or SERIALIZABLE.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div className="lab-banner lab-banner--warn" style={{ padding: '0.4rem 0.68rem', fontSize: '0.78rem' }}>
                <div>
                  <strong>TOCTOU (Time-of-Check-to-Time-of-Use):</strong> A concurrency security race where an app checks
                  a condition (e.g., <code>bal &gt;= 100</code>) and acts on it later — after a parallel request has
                  already invalidated the checked state.
                </div>
              </div>
              <SequenceDiagram
                title="ACIDRain Attack: 2 Parallel POST /withdraw Requests Under READ COMMITTED"
                actors={[
                  { id: 'atk', label: 'Attacker', sublabel: '2 parallel HTTP/2 reqs' },
                  { id: 'api', label: 'App Server', sublabel: 'READ COMMITTED' },
                  { id: 'db', label: 'Database', sublabel: 'bal = $100' },
                ]}
                steps={[
                  {
                    from: 'atk',
                    to: 'api',
                    label: 'Fire Req #1 & Req #2 simultaneously (withdraw $100)',
                    detail: 'HTTP/2 single-packet bursts make two app workers enter BEGIN within microseconds of each other.',
                  },
                  {
                    from: 'api',
                    to: 'db',
                    label: 'T1 & T2: SELECT bal FROM accounts WHERE id = 7',
                    detail: 'Both transactions read the committed balance $100 before either has written anything.',
                    kind: 'normal',
                  },
                  {
                    from: 'db',
                    to: 'api',
                    label: 'Returns $100 to BOTH T1 and T2 (check passes twice!)',
                    detail: 'App code checks if (bal >= 100) — BOTH workers pass the Time-of-Check!',
                    kind: 'fault',
                  },
                  {
                    from: 'api',
                    to: 'db',
                    label: 'T1 & T2: UPDATE accounts SET bal = bal - 100; COMMIT',
                    detail: 'T1 commits bal=$0; T2 then applies bal - 100 to $0 → bal = -$100, dispensing $200 from a $100 account!',
                    kind: 'fault',
                  },
                ]}
              />
              <div className="lab-grid-4" style={{ gap: '0.45rem' }}>
                <div className="panel-box" style={{ padding: '0.42rem 0.55rem' }}>
                  <div className="mono" style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--ok)' }}>1. Atomic Guard</div>
                  <div className="mono" style={{ fontSize: '0.66rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                    UPDATE ... SET bal=bal-100 WHERE id=7 AND bal&gt;=100
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.42rem 0.55rem' }}>
                  <div className="mono" style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--accent)' }}>2. UNIQUE Index</div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                    Enforce <code>UNIQUE(coupon_id, user_id)</code> in DB for single-use redemptions.
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.42rem 0.55rem' }}>
                  <div className="mono" style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--warn)' }}>3. FOR UPDATE</div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                    <code>SELECT bal ... FOR UPDATE</code> serializes T2 behind T1’s commit.
                  </div>
                </div>
                <div className="panel-box" style={{ padding: '0.42rem 0.55rem' }}>
                  <div className="mono" style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--purple)' }}>4. SERIALIZABLE</div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                    Prevents cross-row TOCTOU + retries cleanly on <code>SQLSTATE 40001</code>.
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['ACIDRain', 'TOCTOU', 'Double-Spend', 'SELECT FOR UPDATE', 'UNIQUE Constraint'],
          notes: (
            <>
              <p>
                In <strong>"ACIDRain: Concurrency-Related Attacks on Database-Backed Web Applications" (ACM SIGMOD
                2017)</strong>, Todd Warszawski and Peter Bailis audited 12 popular open-source e-commerce platforms
                (including Magento, Spree, and OpenCart) and discovered <strong>22 high-severity concurrency exploits</strong>
                — allowing attackers to overdraw gift cards, redeem single-use coupons dozens of times, and bypass
                inventory limits simply by sending synchronized parallel HTTP requests!
              </p>
              <Callout kind="pitfall" title="Why CHECK (bal >= 0) Alone Is Good, But Not Always Enough">
                Adding a database <code>CHECK (bal &gt;= 0)</code> constraint stops a single-account negative balance at
                the DB layer, and <code>UNIQUE(coupon_id, user_id)</code> stops duplicate coupon rows. However, for
                multi-row invariants (like a shared team budget across 20 users), you MUST serialize access using{' '}
                <code>SELECT ... FOR UPDATE</code> on a parent row or <code>ISOLATION LEVEL SERIALIZABLE</code>!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'ACIDRain: Concurrency-Related Attacks on Database-Backed Web Applications',
              authors: 'Todd Warszawski & Peter Bailis',
              venue: 'ACM SIGMOD',
              year: 2017,
              note: 'Cataloged 22 real-world TOCTOU / weak-isolation security exploits across 12 production web apps.',
            },
          ],
        },
        {
          id: 'check-mechanism-isolation',
          title: 'Retrieval Check: Concurrent Row Updates in PostgreSQL REPEATABLE READ',
          subtitle: 'Predict → Observe → Explain — test your understanding of First-Committer-Wins vs. Read Committed.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="PostgreSQL running at REPEATABLE READ (Snapshot Isolation). Initial row: inventory(sku='X', qty=5). T1 (xid=201): BEGIN; UPDATE inventory SET qty = qty - 1 WHERE sku = 'X'; COMMIT; -- commits qty=4. T2 (xid=202, started BEFORE T1 committed): BEGIN; SELECT qty FROM inventory WHERE sku='X'; -- sees 5. Next, T2 runs: UPDATE inventory SET qty = qty - 1 WHERE sku = 'X';"
              prompt="What happens to T2 when it executes the UPDATE on sku='X' under PostgreSQL REPEATABLE READ?"
              options={[
                {
                  id: 'a',
                  label: 'T2 silently overwrites T1, writing qty = 4 (Lost Update)',
                  detail: 'Snapshot Isolation allows concurrent writes to the same row to overwrite each other.',
                },
                {
                  id: 'b',
                  label: 'T2 aborts with SQLSTATE 40001 (First-Committer-Wins)',
                  detail: 'PostgreSQL detects that sku="X" was updated and committed after T2’s snapshot began, aborting T2 to prevent a Lost Update.',
                },
                {
                  id: 'c',
                  label: 'T2 silently re-evaluates on T1’s committed row and writes qty = 3',
                  detail: 'PostgreSQL refreshes T2’s snapshot automatically and applies qty - 1 to 4.',
                },
                {
                  id: 'd',
                  label: 'T2 succeeds immediately without waiting because Snapshot Isolation removes all row write locks',
                  detail: 'Snapshot Isolation never coordinates concurrent writers on the same row.',
                },
              ]}
              correctId="b"
              explanation="In PostgreSQL REPEATABLE READ (Snapshot Isolation), concurrent writers on the SAME row still coordinate via row-level write locks, and once T1 commits, PostgreSQL’s First-Committer-Wins check sees the target row was modified after T2’s snapshot began — immediately aborting T2 with ERROR: could not serialize access due to concurrent update (SQLSTATE 40001). Behavior (C) only happens under READ COMMITTED via EvalPlanQual (PostgreSQL’s row re-check mechanism that re-evaluates an UPDATE against the latest committed row version)."
            />
          ),
          terms: ['First-Committer-Wins', 'Snapshot Isolation', 'SQLSTATE 40001', 'Lost Update', 'EvalPlanQual'],
          notes: (
            <>
              <p>
                Trace what happened inside PostgreSQL step-by-step to bust two persistent myths at once: (1) Snapshot
                Isolation eliminates reader–writer blocking, <em>not</em> writer–writer row locks — if <code>T1</code>{' '}
                had still been uncommitted when <code>T2</code> ran <code>UPDATE</code>, <code>T2</code> would have
                waited behind <code>T1</code>’s row lock (First-Updater-Wins) until <code>T1</code> committed or aborted.
                (2) Because <code>T1</code> already committed <code>qty = 4</code> after <code>T2</code>’s frozen
                snapshot started, PostgreSQL refuses to silently re-read <code>qty = 4</code> (unlike{' '}
                <code>READ COMMITTED</code>’s <code>EvalPlanQual</code> re-evaluation in Option C) and aborts{' '}
                <code>T2</code> with <code>SQLSTATE 40001</code> (<code>serialization_failure</code>). Therefore,
                applications using PostgreSQL <code>REPEATABLE READ</code> must wrap transactions in a retry loop just
                like <code>SERIALIZABLE</code>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
