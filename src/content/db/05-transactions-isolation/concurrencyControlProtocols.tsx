import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { BitField, CheckQuestion, Fragment, MathFormula, MetricChart, StateTrace } from '@/primitives';
import { MvccIsolationLab } from './labs/MvccIsolationLab';

function TwoPhaseLockingSvg() {
  return (
    <svg
      viewBox="0 0 780 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Two-Phase Locking curves comparing Basic 2PL growing and shrinking phases against Strict and Strong Strict (Rigorous) 2PL holding locks until COMMIT or ABORT"
    >
      {/* Left Panel: Basic 2PL */}
      <rect x="10" y="8" width="370" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="195" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Basic Two-Phase Locking (2PL)
      </text>

      <line x1="48" y1="168" x2="356" y2="168" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="48" y1="168" x2="48" y2="46" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="356" y="180" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">Time →</text>
      <text x="20" y="108" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)" transform="rotate(-90 20 108)">
        Locks Held
      </text>

      <line x1="194" y1="48" x2="194" y2="168" stroke="var(--purple)" strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="194" y="44" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Lock Point
      </text>

      <polygon points="56,168 56,148 110,118 156,84 194,64 194,168" fill="var(--accent-soft)" />
      <polygon points="194,64 238,96 282,130 326,168 194,168" fill="var(--warn-soft)" />
      <polyline points="56,148 110,118 156,84 194,64 238,96 282,130 326,168" fill="none" stroke="var(--accent)" strokeWidth="2.4" />
      <circle cx="194" cy="64" r="4.2" fill="var(--purple)" />

      <text x="122" y="146" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">Growing Phase</text>
      <text x="122" y="159" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Acquire only</text>
      <text x="256" y="146" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">Shrinking Phase</text>
      <text x="256" y="159" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Release only</text>

      <rect x="26" y="182" width="338" height="20" rx="5" fill="var(--danger-soft)" />
      <text x="195" y="195" textAnchor="middle" fontSize="9.4" fontWeight="600" fill="var(--danger)">
        Early X-lock release → T2 reads dirty data → Cascading Aborts!
      </text>

      {/* Right Panel: Strict / Strong Strict (Rigorous) 2PL */}
      <rect x="400" y="8" width="370" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.8" />
      <text x="585" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Strict &amp; Strong Strict (Rigorous) 2PL
      </text>

      <line x1="438" y1="168" x2="746" y2="168" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="438" y1="168" x2="438" y2="46" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="746" y="180" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">Time →</text>

      <line x1="712" y1="48" x2="712" y2="168" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="712" y="44" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        COMMIT / ABORT
      </text>

      <polygon points="446,168 446,148 500,114 560,80 618,64 712,64 712,168" fill="var(--ok-soft)" />
      <polyline points="446,148 500,114 560,80 618,64 712,64 712,168" fill="none" stroke="var(--ok)" strokeWidth="2.5" />
      <circle cx="712" cy="64" r="4.2" fill="var(--ok)" />

      <text x="576" y="124" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Hold ALL X-Locks Until COMMIT/ABORT
      </text>
      <text x="576" y="139" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Strong Strict 2PL (SS2PL / Rigorous) holds S &amp; X until COMMIT
      </text>
      <text x="576" y="154" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Atomic release on commit/abort
      </text>

      <rect x="412" y="182" width="346" height="20" rx="5" fill="var(--ok-soft)" />
      <text x="585" y="195" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--ok)">
        Conflict Serializable + Zero Dirty Reads + Zero Cascading Aborts!
      </text>
    </svg>
  );
}

function WaitForGraphSvg() {
  return (
    <svg
      viewBox="0 0 360 112"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 360, margin: '0 auto' }}
      role="img"
      aria-label="Wait-For Graph deadlock cycle where T1 waits on T2 for X(B) and T2 waits on T1 for X(A)"
    >
      <defs>
        <marker id="wfg-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--danger)" />
        </marker>
      </defs>
      <circle cx="78" cy="56" r="26" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="78" y="53" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">T1</text>
      <text x="78" y="67" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">holds X(A)</text>

      <circle cx="282" cy="56" r="26" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="282" y="53" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">T2</text>
      <text x="282" y="67" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">holds X(B)</text>

      <path d="M 106 42 Q 180 12 254 42" fill="none" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#wfg-arr)" />
      <text x="180" y="20" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        waits for X(B)
      </text>

      <path d="M 254 70 Q 180 100 106 70" fill="none" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#wfg-arr)" />
      <text x="180" y="102" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        waits for X(A) → DEADLOCK CYCLE!
      </text>
    </svg>
  );
}

function IntentLockTreeSvg() {
  return (
    <svg
      viewBox="0 0 380 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 380, margin: '0 auto' }}
      role="img"
      aria-label="Lock granularity hierarchy Database to Table to Page to Row showing T1 acquiring IS down to S on Row 42 while T2 acquires SIX on Table to read all rows and X-lock Row 99"
    >
      <defs>
        <marker id="il-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0.8 L5,3 L0,5.2 Z" fill="var(--border-strong)" />
        </marker>
      </defs>

      {/* Level 1: Database */}
      <rect x="86" y="6" width="208" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="190" y="21" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">Database (app_db)</text>
      <text x="190" y="35" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        T1: IS  ·  T2: IX (compatible ✓)
      </text>

      <line x1="190" y1="42" x2="190" y2="58" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#il-arr)" />

      {/* Level 2: Table */}
      <rect x="52" y="60" width="276" height="40" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="190" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">Table: orders</text>
      <text x="190" y="91" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        T1: IS  +  T2: SIX (S whole table + IX rows) ✓!
      </text>

      <line x1="130" y1="100" x2="98" y2="118" stroke="var(--border-strong)" strokeWidth="1.4" markerEnd="url(#il-arr)" />
      <line x1="250" y1="100" x2="282" y2="118" stroke="var(--border-strong)" strokeWidth="1.4" markerEnd="url(#il-arr)" />

      {/* Level 3: Pages */}
      <rect x="18" y="120" width="156" height="34" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="96" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">Page #12</text>
      <text x="96" y="148" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--accent)">T1: IS</text>

      <rect x="206" y="120" width="156" height="34" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="284" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">Page #47</text>
      <text x="284" y="148" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--warn)">T2: IX</text>

      <line x1="96" y1="154" x2="96" y2="170" stroke="var(--border-strong)" strokeWidth="1.4" markerEnd="url(#il-arr)" />
      <line x1="284" y1="154" x2="284" y2="170" stroke="var(--border-strong)" strokeWidth="1.4" markerEnd="url(#il-arr)" />

      {/* Level 4: Rows */}
      <rect x="18" y="172" width="156" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="96" y="188" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">Row #42 → T1: S</text>
      <text x="96" y="203" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">Allowed! T2 only reads here</text>

      <rect x="206" y="172" width="156" height="44" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="284" y="188" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">Row #99 → T2: X</text>
      <text x="284" y="203" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">Only modified row gets X!</text>
    </svg>
  );
}

function InnoDbNextKeySvg() {
  return (
    <svg
      viewBox="0 0 760 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="MySQL InnoDB B+Tree leaf index keys 10, 20, 30 showing Gap Locks (10,20) and (20,30) plus Record Locks on 20 and terminating Next-Key Lock (20,30] for query WHERE id BETWEEN 15 AND 25 FOR UPDATE"
    >
      <rect x="10" y="6" width="740" height="26" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="380" y="23" textAnchor="middle" fontSize="10.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        B+Tree Leaf Keys: [10, 20, 30]  ·  Query: SELECT * FROM t WHERE id BETWEEN 15 AND 25 FOR UPDATE
      </text>

      {/* (-inf, 10) */}
      <rect x="14" y="48" width="96" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="3 3" />
      <text x="62" y="68" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Gap (-∞, 10)</text>
      <text x="62" y="83" textAnchor="middle" fontSize="8.5" fill="var(--ok)">Unlocked</text>

      {/* Record 10 */}
      <rect x="118" y="48" width="54" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="145" y="74" textAnchor="middle" fontSize="12.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">10</text>

      {/* Gap (10, 20) */}
      <rect x="180" y="48" width="124" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 2" />
      <text x="242" y="67" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">GAP LOCK (10, 20)</text>
      <text x="242" y="82" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Blocks INSERT 15..19</text>

      {/* Record 20 */}
      <rect x="312" y="48" width="58" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="341" y="68" textAnchor="middle" fontSize="12.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">20</text>
      <text x="341" y="83" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">REC X</text>

      {/* Gap (20, 30) */}
      <rect x="378" y="48" width="128" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 2" />
      <text x="442" y="67" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">GAP LOCK (20, 30)</text>
      <text x="442" y="82" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Blocks INSERT 21..29</text>

      {/* Record 30 */}
      <rect x="514" y="48" width="124" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="576" y="67" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">30 (Terminator)</text>
      <text x="576" y="82" textAnchor="middle" fontSize="7.8" fill="var(--danger)">1st key &gt; 25 scanned!</text>

      {/* (30, +inf) */}
      <rect x="646" y="48" width="100" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="3 3" />
      <text x="696" y="68" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">Gap (30, +∞)</text>
      <text x="696" y="83" textAnchor="middle" fontSize="8.5" fill="var(--ok)">Unlocked</text>

      {/* Brackets */}
      <path d="M 180 98 L 180 108 L 370 108 L 370 98" fill="none" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="275" y="123" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Next-Key Lock #1: (10, 20]
      </text>

      <path d="M 378 98 L 378 108 L 638 108 L 638 98" fill="none" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="508" y="123" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">
        Terminating Next-Key Lock #2: (20, 30]
      </text>

      {/* Explanation bar */}
      <rect x="14" y="136" width="732" height="32" rx="6" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="380" y="150" textAnchor="middle" fontSize="9.5" fill="var(--text)">
        <tspan fontWeight="700" fill="var(--purple)">Why is Record 30 locked for BETWEEN 15 AND 25?</tspan> InnoDB scans forward until the first key &gt; 25 (key 30) and locks its
      </text>
      <text x="380" y="163" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        terminating Next-Key interval (20, 30] so no concurrent transaction can INSERT phantom id=25 inside the gap before 30!
      </text>
    </svg>
  );
}

function LockQueueConvoySvg() {
  return (
    <svg
      viewBox="0 0 760 158"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="PostgreSQL ACCESS EXCLUSIVE FIFO lock-queue convoy where a long analytics SELECT blocks ALTER TABLE, which in turn blocks every subsequent fast SELECT causing a full outage"
    >
      <defs>
        <marker id="lq-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="744" height="142" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="380" y="28" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        PostgreSQL FIFO Lock-Queue Pileup (How One 1ms ALTER TABLE Takes Down Production)
      </text>

      {/* Running holder */}
      <rect x="24" y="44" width="196" height="58" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="122" y="64" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">1. Running BI Query (3 min)</text>
      <text x="122" y="80" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">Holds: ACCESS SHARE</text>
      <text x="122" y="94" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Normal read on table &quot;users&quot;</text>

      <line x1="258" y1="73" x2="224" y2="73" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#lq-arr)" />

      {/* Waiting DDL */}
      <rect x="262" y="44" width="212" height="58" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="368" y="64" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">2. ALTER TABLE (WAITING!)</text>
      <text x="368" y="80" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">Wants: ACCESS EXCLUSIVE</text>
      <text x="368" y="94" textAnchor="middle" fontSize="8.5" fill="var(--danger)">Blocks FIFO queue behind it!</text>

      <line x1="512" y1="73" x2="478" y2="73" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#lq-arr)" />

      {/* Pileup of app queries */}
      <rect x="516" y="44" width="220" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="5 3" />
      <text x="626" y="64" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">3. 500 App SELECTs (STALLED!)</text>
      <text x="626" y="80" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">Want: ACCESS SHARE</text>
      <text x="626" y="94" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">Pool exhausted → 503 Outage!</text>

      <rect x="24" y="114" width="712" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="380" y="131" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Defense: SET lock_timeout = '2s'; ALTER TABLE ...; → fails fast &amp; retries cleanly without ever stalling readers!
      </text>
    </svg>
  );
}

function OccPipelineSvg() {
  return (
    <svg
      viewBox="0 0 780 126"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Optimistic Concurrency Control three-phase pipeline: Read Phase into private workspace, Validation Phase checking ReadSet against concurrent WriteSets, and Write Phase installing committed updates"
    >
      <defs>
        <marker id="occ-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent)" />
        </marker>
        <marker id="occ-arr-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--ok)" />
        </marker>
        <marker id="occ-arr-danger" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="218" height="86" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="123" y="30" textAnchor="middle" fontSize="11.3" fontWeight="700" fill="var(--accent)">1. Read Phase (Lock-Free)</text>
      <text x="123" y="49" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">Read tuples into private ReadSet</text>
      <text x="123" y="65" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">Buffer writes in private WriteSet</text>
      <text x="123" y="84" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent)">Zero lock-table traffic!</text>

      <line x1="232" y1="53" x2="274" y2="53" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#occ-arr)" />

      <rect x="278" y="10" width="224" height="86" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="390" y="30" textAnchor="middle" fontSize="11.3" fontWeight="700" fill="var(--purple)">2. Validation Phase (at COMMIT)</text>
      <text x="390" y="49" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">Assign commit timestamp TS(Ti)</text>
      <text x="390" y="65" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">Check ReadSet(Ti) ∩ WriteSet(Tj) = ∅?</text>
      <text x="390" y="84" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--purple)">Overlap? → ABORT &amp; RETRY!</text>

      <path d="M 390 96 L 390 116 L 123 116 L 123 100" fill="none" stroke="var(--danger)" strokeWidth="1.7" strokeDasharray="5 3" markerEnd="url(#occ-arr-danger)" />
      <text x="256" y="112" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        Validation Failed → Discard Workspace &amp; Restart (Risk: Livelock!)
      </text>

      <line x1="502" y1="53" x2="544" y2="53" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#occ-arr-ok)" />
      <text x="523" y="44" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">PASS</text>

      <rect x="548" y="10" width="218" height="86" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="657" y="30" textAnchor="middle" fontSize="11.3" fontWeight="700" fill="var(--ok)">3. Write Phase (Install)</text>
      <text x="657" y="49" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">Install private WriteSet into DB</text>
      <text x="657" y="65" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">Make new versions globally visible</text>
      <text x="657" y="84" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--ok)">Zero deadlocks possible!</text>
    </svg>
  );
}

function PostgresMvccHeapSvg() {
  return (
    <svg
      viewBox="0 0 780 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="PostgreSQL append-only heap page showing tuple versions v1, v2, v3 chained via t_ctid with t_xmin and t_xmax headers, HOT update avoiding secondary index writes, and exact Snapshot visibility formula including active xip list and own writes"
    >
      <defs>
        <marker id="pg-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent)" />
        </marker>
        <marker id="pg-arr-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Secondary B+Tree Index Box */}
      <rect x="14" y="14" width="186" height="214" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="107" y="36" textAnchor="middle" fontSize="11.3" fontWeight="700" fill="var(--text)">
        Secondary B+Tree Index
      </text>
      <text x="107" y="51" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (Ch 4: stores physical TID)
      </text>

      <rect x="28" y="66" width="158" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="107" y="82" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        email='alice@io'
      </text>
      <text x="107" y="96" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        TID → (Page 42, Slot 1)
      </text>

      <rect x="28" y="114" width="158" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="107" y="131" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        HOT Optimization!
      </text>
      <text x="107" y="145" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Unindexed col + same page →
      </text>
      <text x="107" y="160" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--ok)">
        0 secondary index writes!
      </text>

      <rect x="28" y="180" width="158" height="38" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="107" y="195" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--teal)">
        Visibility Map (2 bits/pg)
      </text>
      <text x="107" y="209" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        all-visible · all-frozen (IOS!)
      </text>

      {/* Arrow from Index to Slot 1 */}
      <line x1="186" y1="84" x2="252" y2="84" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#pg-arr)" />

      {/* Heap Page 42 */}
      <rect x="234" y="10" width="532" height="222" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <rect x="234" y="10" width="532" height="26" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="500" y="27" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        PostgreSQL 8 KiB Slotted Heap Page #42 (Append-Only O2N Chain)
      </text>

      {/* Version 1 */}
      <rect x="254" y="48" width="144" height="100" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="326" y="65" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">
        Slot 1 · v1 (DEAD)
      </text>
      <text x="266" y="84" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">t_xmin = 100</text>
      <text x="266" y="99" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">t_xmax = 105</text>
      <text x="266" y="114" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">t_ctid = (42, 2)</text>
      <text x="266" y="135" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">bal = $500 [HOT]</text>

      <line x1="398" y1="98" x2="432" y2="98" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#pg-arr-ok)" />
      <text x="415" y="90" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">ctid</text>

      {/* Version 2 */}
      <rect x="436" y="48" width="144" height="100" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="508" y="65" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text-muted)">
        Slot 2 · v2 (Old)
      </text>
      <text x="448" y="84" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">t_xmin = 105</text>
      <text x="448" y="99" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--warn)">t_xmax = 112</text>
      <text x="448" y="114" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">t_ctid = (42, 3)</text>
      <text x="448" y="135" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">bal = $400 [HOT]</text>

      <line x1="580" y1="98" x2="610" y2="98" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#pg-arr-ok)" />
      <text x="595" y="90" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">ctid</text>

      {/* Version 3 (Live) */}
      <rect x="614" y="48" width="138" height="100" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="683" y="65" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        Slot 3 · v3 (LIVE)
      </text>
      <text x="626" y="84" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">t_xmin = 112</text>
      <text x="626" y="99" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">t_xmax = 0 (∞)</text>
      <text x="626" y="114" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">t_ctid = (42, 3)</text>
      <text x="626" y="135" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">bal = $350</text>

      {/* Accurate Visibility Rule including xip[] and my_xid */}
      <rect x="244" y="160" width="512" height="60" rx="7" fill="var(--bg-code)" stroke="var(--border-strong)" />
      <text x="500" y="177" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Exact Visibility for Snap(snap_xmin, snap_xmax, xip[]) of txn my_xid:
      </text>
      <text x="500" y="194" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        1) Visible: t_xmin == my_xid OR (t_xmin committed ∧ t_xmin &lt; snap_xmax ∧ t_xmin ∉ xip[])
      </text>
      <text x="500" y="210" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--warn)">
        2) Alive:   t_xmax == 0 OR t_xmax aborted OR t_xmax ≥ snap_xmax OR t_xmax ∈ xip[]
      </text>
    </svg>
  );
}

function XidWraparoundClockSvg() {
  return (
    <svg
      viewBox="0 0 360 192"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 360, margin: '0 auto' }}
      role="img"
      aria-label="PostgreSQL 32-bit circular Transaction ID space showing 2.14 billion past visible XIDs, 2.14 billion future invisible XIDs, and the wraparound cliff where unfrozen old rows vanish"
    >
      <circle cx="180" cy="96" r="70" fill="none" stroke="var(--border-strong)" strokeWidth="13" />
      <path d="M 180 26 A 70 70 0 0 0 180 166" fill="none" stroke="var(--ok)" strokeWidth="13" strokeOpacity="0.45" />
      <path d="M 180 26 A 70 70 0 0 1 180 166" fill="none" stroke="var(--danger)" strokeWidth="13" strokeOpacity="0.38" />

      <circle cx="180" cy="26" r="6.5" fill="var(--accent)" stroke="var(--bg-elevated)" strokeWidth="2" />
      <text x="180" y="13" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">
        Current XID (t)
      </text>

      <circle cx="180" cy="166" r="6" fill="var(--danger)" />
      <text x="180" y="185" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        2³¹ Cliff (~2.14B txns) → Unfrozen rows vanish!
      </text>

      <text x="48" y="92" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">PAST</text>
      <text x="48" y="106" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">Visible</text>
      <text x="48" y="118" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">(2³¹ XIDs)</text>

      <text x="312" y="92" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">FUTURE</text>
      <text x="312" y="106" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">Invisible</text>
      <text x="312" y="118" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">(2³¹ XIDs)</text>

      <text x="180" y="90" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        32-bit XID
      </text>
      <text x="180" y="105" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        2³² ≈ 4.29B space
      </text>
      <text x="180" y="121" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--teal)">
        VACUUM FREEZE fixes!
      </text>
    </svg>
  );
}

function MultiXactInternalsSvg() {
  return (
    <svg
      viewBox="0 0 780 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="PostgreSQL MultiXact row-lock architecture mapping a tuple t_xmax MultiXactId through pg_multixact/offsets into pg_multixact/members with quadratic O(N^2) append amplification"
    >
      <defs>
        <marker id="mx-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--accent)" />
        </marker>
        <marker id="mx-arr-warn" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: Heap Tuple Header */}
      <rect x="10" y="10" width="222" height="164" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="121" y="30" textAnchor="middle" fontSize="10.4" fontWeight="750" fill="var(--accent)">
        Heap Tuple (Parent Row)
      </text>
      <rect x="24" y="42" width="194" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="121" y="59" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        t_xmax = mxid #4812
      </text>
      <text x="121" y="75" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--accent)">
        HEAP_XMAX_IS_MULTI
      </text>
      <text x="121" y="90" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        + HEAP_XMAX_LOCK_ONLY
      </text>
      <text x="121" y="121" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        1 locker fits in 32-bit t_xmax;
      </text>
      <text x="121" y="135" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        2+ lockers (e.g. Foreign Key
      </text>
      <text x="121" y="149" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        FOR KEY SHARE) use MultiXactId!
      </text>

      <line x1="232" y1="71" x2="262" y2="71" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#mx-arr)" />

      {/* Middle: pg_multixact/offsets */}
      <rect x="266" y="10" width="214" height="164" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="373" y="30" textAnchor="middle" fontSize="10.2" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--purple)">
        pg_multixact/offsets
      </text>
      <rect x="280" y="42" width="186" height="32" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="373" y="62" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        #4812 → offset 90,120
      </text>
      <rect x="280" y="81" width="186" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="373" y="101" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        #4813 → offset 90,123
      </text>
      <text x="373" y="135" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        SLRU cache (MultiXactOffsetSLRU)
      </text>
      <text x="373" y="151" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        32-bit space (max_age 400M)
      </text>

      <line x1="480" y1="58" x2="510" y2="58" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#mx-arr-warn)" />

      {/* Right: pg_multixact/members */}
      <rect x="514" y="10" width="256" height="164" rx="9" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="642" y="30" textAnchor="middle" fontSize="10.2" fontWeight="750" fontFamily="var(--font-mono)" fill="var(--danger)">
        pg_multixact/members
      </text>
      <rect x="528" y="42" width="228" height="44" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="642" y="58" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        [90,120] XID 501 (FOR KEY SH)
      </text>
      <text x="642" y="72" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        [90,121] XID 502 (FOR KEY SH)
      </text>
      <rect x="528" y="92" width="228" height="36" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="642" y="108" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        +XID 503 joins → new #4813 copies
      </text>
      <text x="642" y="121" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        501, 502, 503 → O(N²) members!
      </text>
      <text x="642" y="147" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        Members near 2³¹ (~2.14B) →
      </text>
      <text x="642" y="161" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Emergency autovacuum freeze!
      </text>
    </svg>
  );
}

function InnoDbUndoMvccSvg() {
  return (
    <svg
      viewBox="0 0 780 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="MySQL InnoDB MVCC architecture showing the newest tuple updated in place in the clustered B+Tree leaf with DB_TRX_ID and DB_ROLL_PTR pointing backward into the Undo Log rollback segment"
    >
      <defs>
        <marker id="inno-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--teal)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="236" height="142" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="132" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Clustered B+Tree Leaf (In-Place)
      </text>
      <text x="132" y="46" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Always holds NEWEST version!
      </text>

      <rect x="28" y="56" width="208" height="86" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="40" y="74" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">PK id=1 · bal=$350 (v3)</text>
      <text x="40" y="92" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">DB_TRX_ID  = 112 (6B)</text>
      <text x="40" y="109" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--teal)">DB_ROLL_PTR → Undo#92 (7B)</text>
      <text x="40" y="129" fontSize="9" fill="var(--text-muted)">Secondary idx stores PK=1 (0 bloat!)</text>

      <line x1="250" y1="96" x2="294" y2="96" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#inno-arr)" />
      <text x="272" y="86" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">N2O</text>

      <rect x="298" y="10" width="468" height="142" rx="10" fill="var(--bg-subtle)" stroke="var(--teal-border)" strokeWidth="1.8" />
      <text x="532" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        Rollback Segment / Undo Log (Older Delta Chain)
      </text>

      <rect x="314" y="46" width="194" height="86" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="411" y="65" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        Undo#92 · Delta to v2
      </text>
      <text x="326" y="84" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">bal was $400</text>
      <text x="326" y="101" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">DB_TRX_ID = 105</text>
      <text x="326" y="118" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--teal)">roll_ptr → Undo#41</text>

      <line x1="508" y1="89" x2="548" y2="89" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#inno-arr)" />

      <rect x="552" y="46" width="198" height="86" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="651" y="65" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        Undo#41 · Delta to v1
      </text>
      <text x="564" y="84" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">bal was $500</text>
      <text x="564" y="101" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">DB_TRX_ID = 100</text>
      <text x="564" y="118" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">roll_ptr = NULL</text>

      <rect x="14" y="162" width="752" height="26" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="390" y="179" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--warn)">
        ReadView (snapshot struct) kept open → blocks Purge Thread → History List Length (unpurged undo count) explodes!
      </text>
    </svg>
  );
}

function SsiDangerousStructureSvg() {
  return (
    <svg
      viewBox="0 0 780 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Serializable Snapshot Isolation dangerous structure showing two consecutive rw-antidependency edges T1 rw to T2 rw to T3 where T3 commits first and SSI aborts the uncommitted pivot T2 or another uncommitted participant such as T1"
    >
      <defs>
        <marker id="ssi-arr-danger" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="752" height="164" rx="10" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.8" />
      <text x="390" y="31" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        Cahill et al. (SIGMOD 2008) / PostgreSQL SSI Theorem: Every Non-Serializable SI Schedule Has a Dangerous Structure
      </text>

      {/* T1 */}
      <rect x="26" y="58" width="144" height="64" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="98" y="80" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">T1</text>
      <text x="98" y="96" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        holds SIREAD(X)
      </text>
      <text x="98" y="112" textAnchor="middle" fontSize="8.2" fill="var(--danger)">
        (aborted if T2 committed!)
      </text>

      <line x1="170" y1="90" x2="292" y2="90" stroke="var(--danger)" strokeWidth="2.3" strokeDasharray="6 3" markerEnd="url(#ssi-arr-danger)" />
      <text x="231" y="79" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        rw-antidependency
      </text>
      <text x="231" y="107" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        T2 overwrites X read by T1
      </text>

      {/* T2 (Pivot) */}
      <rect x="296" y="52" width="188" height="76" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2.2" />
      <text x="390" y="74" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">T2 (PIVOT)</text>
      <text x="390" y="91" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        in-conflict AND out-conflict
      </text>
      <text x="390" y="106" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--danger)">
        ABORT → SQLSTATE 40001
      </text>
      <text x="390" y="120" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        (or abort T1 if T2 committed 1st)
      </text>

      <line x1="484" y1="90" x2="604" y2="90" stroke="var(--danger)" strokeWidth="2.3" strokeDasharray="6 3" markerEnd="url(#ssi-arr-danger)" />
      <text x="544" y="79" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        rw-antidependency
      </text>
      <text x="544" y="107" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        T3 overwrites Y read by T2
      </text>

      {/* T3 */}
      <rect x="610" y="58" width="144" height="64" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="682" y="82" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">T3 (or T1!)</text>
      <text x="682" y="100" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        COMMITS FIRST ✓
      </text>

      <text x="390" y="158" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Abort rule: SSI aborts pivot T2 if still active; if T2 already committed before T1 finishes, SSI aborts uncommitted T1 instead!
      </text>
    </svg>
  );
}

function ReadOnlyAnomalySvg() {
  return (
    <svg
      viewBox="0 0 780 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Three-transaction Read-Only Anomaly under Snapshot Isolation where T1 deposits 20 to Y, T2 deducts 1 dollar fee from X after reading Y=0, and read-only T3 observes X=0 and Y=20 forming cycle T1 wr T3 rw T2 rw T1"
    >
      <defs>
        <marker id="ro-ok" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--ok)" />
        </marker>
        <marker id="ro-danger" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="10" y="6" width="760" height="26" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="390" y="23" textAnchor="middle" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Start: Checking X = $0, Savings Y = $0  ·  Rule: T2 charges -$1 overdraft fee on X ONLY if X + Y &lt; $20
      </text>

      {/* Left: Execution Timeline */}
      <rect x="10" y="42" width="440" height="176" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="230" y="60" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Snapshot Isolation Schedule (T3 Is 100% Read-Only!)
      </text>

      <text x="22" y="84" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">T1 (Deposit):</text>
      <rect x="122" y="70" width="144" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="194" y="84" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">W(Y=$20) · COMMIT ✓</text>

      <text x="22" y="122" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">T2 (Fee):</text>
      <rect x="96" y="108" width="112" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="152" y="122" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">R(X=0, Y=0)</text>
      <rect x="314" y="108" width="124" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="376" y="122" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">W(X=-$1) · COMMIT</text>

      <text x="22" y="160" fontSize="9.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">T3 (Audit RO):</text>
      <rect x="242" y="146" width="116" height="22" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="300" y="160" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--purple)">R(X=0, Y=$20) ✓</text>

      <rect x="22" y="178" width="416" height="30" rx="6" fill="var(--danger-soft)" />
      <text x="230" y="191" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--danger)">
        Impossible in ALL 6 serial orders! Final state is (X=-1, Y=20) —
      </text>
      <text x="230" y="203" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        T2;T1 yields T3∈{'{(0,0),(-1,0),(-1,20)}'}; T1;T2 never charges fee (X stays 0)!
      </text>

      {/* Right: Cycle + Dangerous Structure */}
      <rect x="462" y="42" width="308" height="176" rx="9" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="616" y="60" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Why 2 Consecutive rw-Edges Suffice
      </text>

      <circle cx="520" cy="108" r="21" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="520" y="112" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">T1</text>

      <circle cx="712" cy="108" r="21" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="712" y="112" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">T3</text>

      <circle cx="616" cy="170" r="21" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="616" y="174" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">T2</text>

      {/* T1 --wr--> T3 */}
      <line x1="542" y1="108" x2="688" y2="108" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ro-ok)" />
      <text x="616" y="100" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        wr (Y=$20)
      </text>

      {/* T3 --rw--> T2 */}
      <line x1="696" y1="124" x2="637" y2="159" stroke="var(--danger)" strokeWidth="2.1" strokeDasharray="5 2" markerEnd="url(#ro-danger)" />
      <text x="688" y="154" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        rw #1 (X)
      </text>

      {/* T2 --rw--> T1 */}
      <line x1="595" y1="159" x2="537" y2="124" stroke="var(--danger)" strokeWidth="2.1" strokeDasharray="5 2" markerEnd="url(#ro-danger)" />
      <text x="544" y="154" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">
        rw #2 (Y)
      </text>

      <text x="616" y="208" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        T3 --rw--&gt; T2 --rw--&gt; T1 → SSI aborts pivot T2!
      </text>
    </svg>
  );
}

export const concurrencyControlProtocolsTopic: Topic = {
  id: 'concurrency-control-protocols',
  number: '6.2',
  title: '2PL, OCC, MVCC & Serializable Snapshot Isolation',
  summary:
    'Master how real databases enforce isolation under the hood: Strict 2PL, deadlock detection & prevention traces, intent & InnoDB next-key locks, Zero-Downtime Online DDL, OCC, PostgreSQL vs. InnoDB MVCC internals, SSI, high-core/single-threaded engines, and the MVCC/SSI capstone lab.',
  status: 'ready',
  sections: [
    {
      id: 'two-phase-locking-and-occ',
      number: '6.2.1',
      title: 'Two-Phase Locking (2PL), Deadlocks, Granularity, Online DDL & OCC',
      depth: 'mechanism',
      summary:
        'Pessimistic locking (Strict/Rigorous 2PL & cascading aborts, Wait-For detection vs. Wait-Die/Wound-Wait worked traces, multi-granularity intent locks, InnoDB next-key/gap locks & SKIP LOCKED, Zero-Downtime Online DDL lock-queue convoys) contrasted with Optimistic Concurrency Control.',
      prerequisites: [
        'Section 6.1: Conflict Serializability, Precedence Graphs, and Phantom Reads',
        'Chapter 4: B+Tree leaf layouts and locks vs. latches distinction',
      ],
      terms: [
        'Shared Lock (S)',
        'Exclusive Lock (X)',
        'Two-Phase Locking (2PL)',
        'Strict 2PL',
        'Rigorous 2PL',
        'Cascading Abort',
        'Deadlock',
        'Wait-For Graph',
        'Wait-Die',
        'Wound-Wait',
        'Intent Lock (IS/IX/SIX)',
        'Next-Key Lock',
        'Gap Lock',
        'SKIP LOCKED',
        'Online DDL / lock_timeout',
        'Optimistic Concurrency Control (OCC)',
        'Livelock',
      ],
      slides: [
        {
          id: 'two-phase-locking-strict-2pl',
          title: 'Two-Phase Locking (2PL), Strict 2PL & Cascading Aborts',
          subtitle:
            'Pessimistic concurrency control prevents precedence-graph cycles proactively by forcing transactions to acquire Shared (S) or Exclusive (X) locks before touching rows.',
          tag: 'Pessimistic CC',
          takeaway:
            '2PL guarantees Conflict Serializability via Growing/Shrinking phases; Strict 2PL holds all X-locks until COMMIT/ABORT to eliminate Dirty Reads, Cascading Aborts, and Unrecoverable Schedules.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <TwoPhaseLockingSvg />
              <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.48rem 0.65rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.2rem', fontSize: '0.79rem' }}>2PL Lock Modes &amp; Strictness</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    • <strong><code>S</code> (Shared):</strong> Read lock; compatible with other <code>S</code> locks.<br />
                    • <strong><code>X</code> (Exclusive):</strong> Write lock; blocks ALL other <code>S</code> and <code>X</code> locks.<br />
                    • <strong>Strong Strict 2PL (<code>SS2PL</code> / Rigorous):</strong> Holds both <code>S</code> &amp; <code>X</code> until <code>COMMIT/ABORT</code>.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.48rem 0.65rem', borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.2rem', fontSize: '0.79rem', color: 'var(--danger)' }}>
                    Worked Trace: Why Basic 2PL Breaks Recovery
                  </div>
                  <div className="mono" style={{ fontSize: '0.69rem', color: 'var(--text)', lineHeight: 1.45 }}>
                    T1: W(A=50) → unlocks X(A) early!<br />
                    T2: R(A=50) → COMMIT ✓ (or still active)<br />
                    T1: ABORT! → If T2 open: <strong>Cascading Abort</strong>! If T2 committed: <strong>UNRECOVERABLE!</strong>
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['Shared Lock (S)', 'Exclusive Lock (X)', 'Two-Phase Locking (2PL)', 'Strict 2PL', 'Rigorous 2PL', 'Cascading Abort'],
          notes: (
            <>
              <p>
                <strong>Two-Phase Locking (2PL)</strong>, proven sound by Eswaran et al. (CACM 1976), enforces one simple
                discipline: once a transaction releases its first lock (entering the <strong>Shrinking Phase</strong>),
                it may never acquire another lock. Every conflicting pair orders transactions strictly by their{' '}
                <strong>Lock Points</strong> (peak lock instant) — a linear timeline cannot contain a cycle!
              </p>
              <h4>Schedule Recovery Hierarchy: Recoverable ⊃ ACA ⊃ Strict</h4>
              <ul>
                <li>
                  <strong>Recoverable:</strong> If <code>T2</code> reads a value written by <code>T1</code>,{' '}
                  <code>T1</code> must commit before <code>T2</code> commits (prevents unrecoverable commits).
                </li>
                <li>
                  <strong>ACA (Avoids Cascading Aborts):</strong> Transactions may only read committed values (so an
                  abort of <code>T1</code> never forces <code>T2</code> to abort).
                </li>
                <li>
                  <strong>Strict (Strict 2PL):</strong> Transactions may neither read <em>nor overwrite</em> uncommitted
                  writes — achieved by holding all <code>X</code>-locks until <code>COMMIT/ABORT</code>.{' '}
                  <strong>Strong Strict 2PL (Rigorous 2PL)</strong> holds both <code>S</code> and <code>X</code> locks
                  until <code>COMMIT/ABORT</code>, guaranteeing commit order equals serialization order.
                </li>
              </ul>
              <Callout kind="invariant" title="Recall Chapter 4: Locks vs. Latches">
                2PL locks are <em>logical</em> locks tracked in a Lock Manager hash table and held for milliseconds to
                seconds (transaction duration), supporting rollback and deadlock detection. Page <em>latches</em>{' '}
                protect physical buffer-pool bytes for nanoseconds during an index traversal and never participate in
                2PL.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Notions of Consistency and Predicate Locks in a Database System',
              authors: 'K. P. Eswaran, J. N. Gray, R. A. Lorie, & I. L. Traiger',
              venue: 'Communications of the ACM',
              year: 1976,
            },
          ],
        },
        {
          id: 'deadlocks-detection-prevention',
          title: 'Deadlocks: Wait-For Detection vs. Wait-Die & Wound-Wait',
          subtitle:
            '2PL eliminates serialization cycles, but waiting for locks introduces deadlocks. Engines either detect cycles after the fact or prevent cycles using transaction timestamps.',
          tag: 'Deadlocks',
          fragments: 1,
          takeaway:
            'Detection finds cycles in a Wait-For Graph and aborts a victim; Prevention assigns monotonic timestamps so wait edges only point one direction (Wait-Die or Wound-Wait).',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0, height: '100%', display: 'flex', flexDirection: 'column', gap: '0.48rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: 0 }}>
                  1. Deadlock Detection (Wait-For Graph)
                </div>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  Maintain a directed graph: edge <code>Ti → Tj</code> if <code>Ti</code> waits on a lock held by{' '}
                  <code>Tj</code>. Periodically run cycle detection (PostgreSQL runs after{' '}
                  <code>deadlock_timeout = 1s</code>; InnoDB checks eagerly on lock wait).
                </div>
                <WaitForGraphSvg />
                <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                  <strong>Victim selection:</strong> Abort the txn that is cheapest to roll back (youngest, fewest
                  modified rows, or fewest locks held).
                </div>
              </div>

              <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: 0 }}>
                    2. Deadlock Prevention (Timestamp Priority)
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Assign monotonic start timestamp <code>TS(Ti)</code> (older = smaller <code>TS</code> = higher
                    priority). When <code>T_req</code> requests a lock held by <code>T_hold</code>:
                  </div>

                  <table className="mono" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.72rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1.5px solid var(--border-strong)' }}>
                        <th style={{ textAlign: 'left', padding: '0.3rem 0.38rem' }}>Protocol</th>
                        <th style={{ textAlign: 'left', padding: '0.3rem 0.38rem' }}>Old req / Young hold</th>
                        <th style={{ textAlign: 'left', padding: '0.3rem 0.38rem' }}>Young req / Old hold</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.35rem 0.38rem', fontWeight: 700, color: 'var(--purple)' }}>
                          Wait-Die<br /><span style={{ fontWeight: 400, fontSize: '0.66rem', color: 'var(--text-muted)' }}>(Non-preemptive)</span>
                        </td>
                        <td style={{ padding: '0.35rem 0.38rem', color: 'var(--ok)', fontWeight: 600 }}>Old WAITS</td>
                        <td style={{ padding: '0.35rem 0.38rem', color: 'var(--danger)', fontWeight: 600 }}>Young DIES (self-abort)</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.35rem 0.38rem', fontWeight: 700, color: 'var(--accent)' }}>
                          Wound-Wait<br /><span style={{ fontWeight: 400, fontSize: '0.66rem', color: 'var(--text-muted)' }}>(Preemptive)</span>
                        </td>
                        <td style={{ padding: '0.35rem 0.38rem', color: 'var(--danger)', fontWeight: 600 }}>Old WOUNDS Young!</td>
                        <td style={{ padding: '0.35rem 0.38rem', color: 'var(--ok)', fontWeight: 600 }}>Young WAITS</td>
                      </tr>
                    </tbody>
                  </table>

                  <div
                    className="lab-banner lab-banner--ok"
                    style={{ padding: '0.42rem 0.6rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}
                  >
                    <strong>Anti-Starvation Rule:</strong> Aborted txns MUST restart with their{' '}
                    <strong>original <code>TS</code></strong> so they eventually become the oldest txn and are
                    guaranteed to finish!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Deadlock', 'Wait-For Graph', 'Victim Selection', 'Wait-Die', 'Wound-Wait'],
          notes: (
            <>
              <p>
                Why can neither <strong>Wait-Die</strong> nor <strong>Wound-Wait</strong> ever form a deadlock cycle?
                Because every waiting edge points strictly in one direction of timestamp order:
              </p>
              <ul>
                <li>
                  In <strong>Wait-Die</strong>, edges only point from <em>older → younger</em> (<code>TS(req) &lt; TS(hold)</code>).
                  A cycle would require an age strictly less than itself — impossible!
                </li>
                <li>
                  In <strong>Wound-Wait</strong>, edges only point from <em>younger → older</em> (<code>TS(req) &gt; TS(hold)</code>).
                  Again, strictly ordered timestamps forbid cycles!
                </li>
              </ul>
              <Callout kind="production" title="Why Wound-Wait Causes Fewer Aborts Than Wait-Die">
                In Wait-Die, if a young transaction restarts quickly while the old transaction still holds the lock, the
                young transaction immediately dies again (and again!) until the old one commits. In Wound-Wait, a young
                transaction simply <em>waits</em> for the older holder, causing far fewer wasted retries — which is why
                distributed systems like Google Spanner use Wound-Wait!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'System Level Concurrency Control for Distributed Database Systems',
              authors: 'D. J. Rosenkrantz, R. E. Stearns, & P. M. Lewis II',
              venue: 'ACM TODS',
              year: 1978,
              note: 'Introduced Wait-Die and Wound-Wait timestamp-based deadlock prevention.',
            },
          ],
        },
        {
          id: 'deadlock-prevention-trace',
          title: 'Worked Numerical Trace: Wait-Die vs. Wound-Wait (TS=10 vs. TS=25)',
          subtitle:
            'Step through both conflict directions between Old T1 (TS=10) and Young T2 (TS=25) to see why Wound-Wait avoids repeated abort loops.',
          tag: 'Worked Trace',
          takeaway:
            'Under Wait-Die, Old waits & Young dies (often repeatedly on restart); under Wound-Wait, Old preempts Young & Young waits peacefully — both preserve original TS on retry to prevent starvation.',
          visual: (
            <StateTrace
              title="Timestamp Deadlock Prevention Trace (Older = Smaller TS: T1=10, T2=25)"
              columns={['Protocol / Event', 'Lock & Txn State', 'Change']}
              steps={[
                {
                  label: 'Setup',
                  summary: 'T1 begins at TS=10 (older, higher priority). T2 begins at TS=25 (younger) and acquires X(Row_A).',
                  status: 'normal',
                  state: {
                    'T1 (TS=10)': 'ACTIVE (no locks)',
                    'T2 (TS=25)': 'ACTIVE (holds X(Row_A))',
                    'Wait-Die Action': 'No conflict yet',
                    'Wound-Wait Action': 'No conflict yet',
                  },
                },
                {
                  label: 'Old T1 req X(Row_A)',
                  summary: 'Older T1 (TS=10) requests X(Row_A) held by younger T2 (TS=25). Wait-Die lets T1 WAIT; Wound-Wait WOUNDS (aborts) T2!',
                  status: 'fault',
                  state: {
                    'T1 (TS=10)': 'Wait-Die: WAITS for T2 | Wound-Wait: ACQUIRES X(Row_A)!',
                    'T2 (TS=25)': 'Wait-Die: keeps running | Wound-Wait: ABORTED (keeps TS=25!)',
                    'Wait-Die Action': 'Edge T1(10) → T2(25) (old waits on young)',
                    'Wound-Wait Action': 'Preempts T2; T1 runs immediately',
                  },
                },
                {
                  label: 'T2 Retry (Original TS)',
                  summary: 'In Wound-Wait, T2 restarts keeping its ORIGINAL TS=25 (never bumped to 30!) and requests X(Row_A) while T1(10) holds it.',
                  status: 'normal',
                  state: {
                    'T1 (TS=10)': 'ACTIVE (holds X(Row_A))',
                    'T2 (TS=25)': 'Wait-Die: would DIE AGAIN! | Wound-Wait: WAITS calmly',
                    'Wait-Die Action': 'Young(25) req Old(10) → DIES immediately!',
                    'Wound-Wait Action': 'Edge T2(25) → T1(10) (young waits on old)',
                  },
                },
                {
                  label: 'T1 Commits → T2 Wins',
                  summary: 'T1 commits and releases X(Row_A). T2 wakes up, holds TS=25 (now the oldest active txn!), acquires X(Row_A), and commits with zero starvation.',
                  status: 'ok',
                  state: {
                    'T1 (TS=10)': 'COMMITTED ✓',
                    'T2 (TS=25)': 'ACQUIRES X(Row_A) → COMMITTED ✓',
                    'Wait-Die Action': 'Zero cycles (all edges Old → Young)',
                    'Wound-Wait Action': 'Zero cycles (all edges Young → Old) + fewer aborts!',
                  },
                },
              ]}
            />
          ),
          terms: ['Wait-Die', 'Wound-Wait', 'Original Timestamp', 'Starvation'],
          notes: (
            <>
              <p>
                Walk through Steps 2 and 3 in the trace carefully: at Step 2, older <code>T1 (TS=10)</code> needs{' '}
                <code>X(Row_A)</code> currently held by younger <code>T2 (TS=25)</code>. Under{' '}
                <strong>Wait-Die</strong>, <code>T1</code> passively waits; under <strong>Wound-Wait</strong>,{' '}
                <code>T1</code> preemptively aborts <code>T2</code> and runs immediately.
              </p>
              <p>
                At Step 3, notice what happens when <code>T2</code> restarts while <code>T1</code> is still holding{' '}
                <code>X(Row_A)</code>: under Wait-Die, young <code>T2</code> hits old <code>T1</code> and dies again
                and again until <code>T1</code> commits! Under Wound-Wait, young <code>T2</code> calmly waits for{' '}
                <code>T1</code> to finish. Equally crucial: <code>T2</code> MUST restart with its{' '}
                <strong>original <code>TS=25</code></strong> (never bumped to <code>TS=30</code>), otherwise a stream of
                newer transactions could keep preempting it forever (<strong>starvation</strong>).
              </p>
            </>
          ),
        },
        {
          id: 'multi-granularity-intent-locks',
          title: 'Multi-Granularity Intent Locks (IS, IX, SIX)',
          subtitle:
            'Gray et al. (1975): how a lock manager lets table-level locks and millions of row-level locks coexist in O(1) time without scanning the entire lock table.',
          tag: 'Lock Hierarchy',
          fragments: 2,
          takeaway:
            'Intent locks (IS, IX) advertise descendant locks on ancestor nodes top-down (DB → Table → Page → Row); SIX (S + IX) lets a txn scan a whole table while selectively X-locking a few rows.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: 0 }}>
                    Top-Down Acquisition Walkthrough
                  </div>
                  <IntentLockTreeSvg />
                </div>
              </Fragment>

              <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.3rem' }}>
                      Gray’s 5×5 Compatibility Matrix
                    </div>
                    <table className="mono" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.73rem', textAlign: 'center' }}>
                      <thead>
                        <tr style={{ borderBottom: '1.5px solid var(--border-strong)' }}>
                          <th style={{ textAlign: 'left', padding: '0.25rem' }}>Held\Req</th>
                          <th>IS</th>
                          <th>IX</th>
                          <th>S</th>
                          <th>SIX</th>
                          <th>X</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { row: 'IS', vals: [1, 1, 1, 1, 0] },
                          { row: 'IX', vals: [1, 1, 0, 0, 0] },
                          { row: 'S', vals: [1, 0, 1, 0, 0] },
                          { row: 'SIX', vals: [1, 0, 0, 0, 0] },
                          { row: 'X', vals: [0, 0, 0, 0, 0] },
                        ].map((r) => (
                          <tr key={r.row} style={{ borderBottom: '1px solid var(--border)' }}>
                            <td style={{ textAlign: 'left', fontWeight: 700, padding: '0.26rem' }}>{r.row}</td>
                            {r.vals.map((ok, i) => (
                              <td
                                key={`${r.row}-${i}`}
                                style={{
                                  padding: '0.26rem',
                                  fontWeight: 700,
                                  color: ok ? 'var(--ok)' : 'var(--danger)',
                                  background: ok ? 'var(--ok-soft)' : 'var(--danger-soft)',
                                }}
                              >
                                {ok ? '✓' : '✗'}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <strong>Intent Modes:</strong> <code>IS</code> (Intent Shared — reading a descendant),{' '}
                    <code>IX</code> (Intent Exclusive — writing a descendant), <code>SIX</code> (Shared table + IX rows).{' '}
                    <strong>Why is <code>SIX</code> compatible with <code>IS</code>?</strong>{' '}
                    <code>T2</code> scans every row in <code>orders</code> and updates 3 overdue rows. Taking <code>S</code>{' '}
                    on the whole table + <code>IX</code> (<code>SIX</code>) avoids 1M individual row <code>S</code>-locks.
                    Another reader <code>T1</code> holding <code>IS</code> can still read non-modified rows (like Row #42)
                    and will only block if it requests <code>S</code> on the exact row (#99) where <code>T2</code> placed{' '}
                    <code>X</code>!
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Intent Lock (IS/IX/SIX)', 'Multi-Granularity Locking', 'SIX Lock'],
          notes: (
            <>
              <p>
                Without <strong>Intent Locks</strong>, granting an exclusive table lock (e.g., for{' '}
                <code>ALTER TABLE</code>) would require scanning millions of row locks in the lock manager to verify no
                transaction holds a lock inside that table. With Intent Locks (Gray et al., 1975), a transaction updating
                Row #99 first acquires <code>IX</code> on the Database, Table, and Page in <code>O(1)</code>; when{' '}
                <code>ALTER TABLE</code> requests <code>X</code> on the Table, it checks the table’s lock mode in{' '}
                <code>O(1)</code>, sees <code>IX</code>, and immediately waits!
              </p>
              <Callout kind="invariant" title="Release Order Is Bottom-Up">
                Transactions always acquire intent locks <strong>top-down</strong> (<code>DB → Table → Page → Row</code>)
                and release locks <strong>bottom-up</strong> (<code>Row → Page → Table → DB</code>) — or atomically at{' '}
                <code>COMMIT/ABORT</code> under Strict 2PL.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Granularity of Locks and Degrees of Consistency in a Shared Data Base',
              authors: 'J. N. Gray, R. A. Lorie, G. R. Putzolu, & I. L. Traiger',
              venue: 'IFIP Working Conference on Modelling in Data Base Management Systems',
              year: 1975,
            },
          ],
        },
        {
          id: 'predicate-locking-vs-aries-kvl',
          title: 'Why Predicate Locking Failed — And How ARIES/KVL Bridges Phantoms',
          subtitle:
            'Eswaran et al. (1976) proposed locking arbitrary SQL predicates, but semantic overlap is intractable; Mohan’s ARIES/KVL (1990) & Index-Range Locking solve phantoms on physical B+Trees.',
          tag: 'Phantom Theory',
          fragments: 2,
          takeaway:
            'Testing arbitrary predicate intersections (P1 ∧ P2 ≠ ∅) is NP-hard/undecidable in general, so production DBMSs project predicates onto B+Tree index keys and gaps via ARIES/KVL or Next-Key Locks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                <Fragment index={0} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', padding: '0.55rem 0.72rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', fontSize: '0.82rem', marginBottom: '0.2rem' }}>
                      1. General Predicate Locking (Eswaran et al., 1976)
                    </div>
                    <div className="mono" style={{ fontSize: '0.71rem', background: 'var(--bg-code)', padding: '0.35rem 0.48rem', borderRadius: 5, marginBottom: '0.3rem' }}>
                      T1: WHERE age &gt; 30 AND hash(email) % 7 = 3<br />
                      T2: INSERT (age = 34, email = &quot;a@b.io&quot;)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <li>
                        Checking whether two arbitrary predicates overlap (<MathFormula tex="P_1 \land P_2 \neq \emptyset" />)
                        is <strong>NP-hard</strong> for general boolean formulas and <strong>undecidable</strong> with UDFs!
                      </li>
                      <li>
                        No physical hash bucket: every new <code>INSERT</code> must scan <em>all</em> active predicate
                        locks in <MathFormula tex="O(\text{active\_txns})" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', padding: '0.55rem 0.72rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.82rem', marginBottom: '0.2rem' }}>
                      2. ARIES/KVL (Mohan, SIGMOD 1990) &amp; Index-Range Locks
                    </div>
                    <div className="mono" style={{ fontSize: '0.71rem', background: 'var(--bg-code)', padding: '0.35rem 0.48rem', borderRadius: 5, marginBottom: '0.3rem' }}>
                      Key-Value Lock: Hash(index_id, key) + Gap/Next-Key
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      <li>
                        <strong>Project onto B+Tree keys:</strong> Instead of locking abstract SQL predicates, lock the
                        physical index keys and adjacent gaps traversed during the scan in <MathFormula tex="O(\log N)" />!
                      </li>
                      <li>
                        <strong>ARIES/KVL &amp; ARIES/IM (1990/1992):</strong> Locks <code>(key, next_key)</code> gaps
                        with instant-duration checks on inserts — enabling high-concurrency B+Tree splits without
                        false table locks.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2} focusMode="highlight">
                <div className="lab-banner lab-banner--warn" style={{ padding: '0.45rem 0.68rem', fontSize: '0.76rem' }}>
                  <strong>Production Catch:</strong> If a <code>WHERE</code> column has <em>no index</em>, the engine has no
                  B+Tree intervals to lock — InnoDB must lock <em>every</em> clustered-index record and gap (effectively a
                  table lock!). Predicate locks only become granular when backed by an index (or SSI <code>SIREAD</code>{' '}
                  relation/page locks in PostgreSQL).
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Predicate Locking', 'ARIES/KVL', 'Key-Range Locking', 'Phantom Read'],
          notes: (
            <>
              <p>
                In the landmark 1976 paper that introduced Two-Phase Locking, Eswaran, Gray, Lorie, and Traiger also
                proposed <strong>Predicate Locking</strong> to solve Phantom Reads: instead of locking existing rows, a
                transaction locks a logical predicate like <code>dept = &apos;ENG&apos; AND salary &gt; 150000</code>.
              </p>
              <p>
                Yet no mainstream OLTP engine ever implemented general Predicate Locking. Why? Testing whether an incoming{' '}
                <code>INSERT</code> or another query’s <code>WHERE</code> clause intersects an active predicate lock
                requires deciding satisfiability of <MathFormula tex="P_1 \land P_2" /> — which is NP-complete for
                arbitrary Boolean/arithmetic expressions, undecidable once user-defined functions or <code>LIKE</code>{' '}
                regexes appear, and cannot be indexed in a hash-based Lock Manager!
              </p>
              <Callout kind="research" title="Mohan’s ARIES/KVL (SIGMOD 1990) & Index-Range Bridge">
                C. Mohan solved this in <strong>ARIES/KVL (Key-Value Locking)</strong> by observing that every
                index-backed range scan walks concrete, sorted B+Tree leaf entries. By locking the physical index keys
                found plus the gap up to the next existing key (and having inserts check a <em>next-key lock</em> at
                instant or commit duration), ARIES/KVL reduces intractable semantic predicate locking to{' '}
                <MathFormula tex="O(1)" /> hash-table lock lookups per traversed key — directly inspiring InnoDB’s
                Next-Key Locking and SQL Server’s Key-Range Locking.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'ARIES/KVL: A Key-Value Locking Method for Concurrency Control of Multiaction Transactions Operating on B-Tree Indexes',
              authors: 'C. Mohan',
              venue: 'VLDB',
              year: 1990,
            },
          ],
        },
        {
          id: 'innodb-next-key-gap-locks',
          title: 'InnoDB Record, Gap, Next-Key Locks & SKIP LOCKED Queues',
          subtitle:
            'How MySQL InnoDB stops Phantom Reads without full table locks by locking B+Tree index intervals — plus Staff queue patterns.',
          tag: 'Range Locking',
          takeaway:
            'InnoDB combines Record + Gap locks into Next-Key intervals (prev, key] on B+Tree leaves (including the terminating key > upper bound); use FOR UPDATE SKIP LOCKED for high-throughput job queues.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <InnoDbNextKeySvg />
              <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.5rem 0.68rem', borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.2rem', fontSize: '0.79rem' }}>
                    Pitfall: Gap Locks + Insert Intention Deadlock
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    Gap Locks are purely inhibitory: <code>T1</code> and <code>T2</code> can <strong>both</strong> hold a
                    Gap Lock on <code>(10, 20)</code>. When both then run <code>INSERT id=15</code>, each requests an{' '}
                    <strong>Insert Intention Lock</strong> blocked by the other’s Gap Lock → instant deadlock!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.5rem 0.68rem', borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem', fontSize: '0.79rem' }}>
                    Staff Pattern: SKIP LOCKED &amp; NOWAIT Job Queues
                  </div>
                  <div className="mono" style={{ fontSize: '0.69rem', color: 'var(--text)', lineHeight: 1.45 }}>
                    SELECT id FROM jobs WHERE state='queued'<br />
                    ORDER BY id LIMIT 1 <strong>FOR UPDATE SKIP LOCKED</strong>;
                  </div>
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginTop: '0.18rem' }}>
                    Workers skip locked rows instead of stalling behind each other! (<code>NOWAIT</code> fails fast on
                    locked rows instead of waiting.)
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['Record Lock', 'Gap Lock', 'Next-Key Lock', 'Insert Intention Lock', 'SKIP LOCKED', 'NOWAIT'],
          notes: (
            <>
              <p>
                Row locks cannot lock a row that doesn’t exist yet! Rather than acquiring expensive table locks to block
                Phantom Reads, MySQL InnoDB exploits sorted B+Tree leaf pages (Chapter 4) to lock both existing index
                records (<strong>Record Lock</strong>) and the open gaps between keys (<strong>Gap Lock</strong>). A{' '}
                <strong>Next-Key Lock</strong> is simply the half-open interval <code>(prev_key, key]</code> covering one
                index record plus the gap immediately preceding it.
              </p>
              <Callout kind="pitfall" title="Why Many High-Scale MySQL Fleets Switch to READ COMMITTED">
                In MySQL InnoDB, <code>REPEATABLE READ</code> acquires Gap and Next-Key locks on index ranges, which
                causes frequent deadlocks under concurrent "check-then-insert" upserts and bulk inserts. Large fleets
                using row-based replication (binlog format <code>ROW</code>) frequently switch InnoDB to{' '}
                <code>READ COMMITTED</code> specifically to disable gap locks — or replace check-then-insert with atomic{' '}
                <code>INSERT ... ON DUPLICATE KEY UPDATE</code>!
              </Callout>
              <Callout kind="production" title="PostgreSQL & MySQL 8+ Job Queues with SKIP LOCKED">
                Before <code>SKIP LOCKED</code> (PostgreSQL 9.5+, MySQL 8.0+), building a SQL job queue caused massive
                lock contention as 50 workers fought over the top row. <code>FOR UPDATE SKIP LOCKED</code> lets each
                worker claim the next unlocked job in microseconds with zero lock waits!
              </Callout>
            </>
          ),
        },
        {
          id: 'zero-downtime-online-ddl',
          title: 'Zero-Downtime Online DDL & Lock-Queue Convoys',
          subtitle:
            'Why a seemingly harmless 1-millisecond ALTER TABLE can cause a total production outage — and the Staff playbook for zero-downtime schema migrations.',
          tag: 'Production SRE',
          fragments: 3,
          takeaway:
            'In PostgreSQL, a blocked ACCESS EXCLUSIVE DDL request queues every subsequent SELECT behind it (FIFO lock-queue pileup); always use lock_timeout + retry, CREATE INDEX CONCURRENTLY, Expand-and-Contract, or gh-ost / pt-osc.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <LockQueueConvoySvg />
              <div className="lab-grid-3" style={{ gap: '0.5rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.48rem 0.62rem', borderColor: 'var(--ok-border)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem', fontSize: '0.78rem' }}>
                      1. PostgreSQL Online Primitives
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      • Always set <code>lock_timeout = '2s'</code> + backoff retry loop before DDL.<br />
                      • <strong><code>CREATE INDEX CONCURRENTLY</code></strong> (2-pass scan; never blocks reads/writes).<br />
                      • PG 11+: <code>ADD COLUMN ... DEFAULT</code> is instant metadata-only!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.48rem 0.62rem', borderColor: 'var(--accent-border)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem', fontSize: '0.78rem' }}>
                      2. Expand-and-Contract Pattern
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Never rename/change a column type in place! <strong>Expand</strong> (add new col + dual-write) →{' '}
                      <strong>Backfill</strong> in small batches → switch reads → <strong>Contract</strong> (drop old col
                      with <code>lock_timeout</code>).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.48rem 0.62rem', borderColor: 'var(--teal-border)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.2rem', fontSize: '0.78rem' }}>
                      3. MySQL: gh-ost &amp; pt-osc
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      When InnoDB <code>ALGORITHM=INSTANT</code> can’t apply, use <strong><code>gh-ost</code></strong>{' '}
                      (GitHub’s triggerless binlog-streaming shadow table) or{' '}
                      <strong><code>pt-online-schema-change</code></strong> (trigger-based shadow table + atomic{' '}
                      <code>RENAME TABLE</code> swap).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['ACCESS EXCLUSIVE Lock', 'Lock-Queue Convoy', 'lock_timeout', 'CREATE INDEX CONCURRENTLY', 'Expand-and-Contract', 'gh-ost', 'pt-online-schema-change'],
          notes: (
            <>
              <p>
                One of the most common self-inflicted production outages at scaling tech companies happens during a
                routine schema migration: an engineer runs <code>ALTER TABLE users ADD COLUMN tier TEXT;</code> expecting
                it to take 2 milliseconds. Because PostgreSQL grants table locks in strict <strong>FIFO queue order</strong>{' '}
                (to prevent DDL starvation), if a 5-minute analytics query holds <code>ACCESS SHARE</code>, the{' '}
                <code>ALTER TABLE</code> waits for <code>ACCESS EXCLUSIVE</code> — and every single fast web{' '}
                <code>SELECT</code> arriving afterward lines up <em>behind</em> the waiting <code>ALTER TABLE</code>!
                Within 3 seconds, every app connection pool slot is blocked and the site returns HTTP 503.
              </p>
              <Callout kind="production" title="Staff PostgreSQL Safe-Migration Checklist">
                (1) Always run <code>SET lock_timeout = '2s';</code> so blocked DDL aborts harmlessly instead of forming
                a lock convoy. (2) Add foreign keys &amp; <code>CHECK</code> constraints as <code>NOT VALID</code> first
                (instant metadata lock), then run <code>VALIDATE CONSTRAINT</code> (takes only <code>SHARE UPDATE EXCLUSIVE</code>,
                non-blocking to reads/writes!). (3) Use <code>CREATE INDEX CONCURRENTLY</code> /{' '}
                <code>DROP INDEX CONCURRENTLY</code> — and verify the index is not marked <code>INVALID</code> if a
                duplicate key aborted the build.
              </Callout>
              <Callout kind="production" title="gh-ost vs. pt-online-schema-change in MySQL">
                Both tools create an empty shadow table with the new schema, copy rows in throttled chunks, stream live
                changes, and atomically swap tables via <code>RENAME TABLE</code>. Percona’s{' '}
                <code>pt-online-schema-change</code> uses synchronous SQL triggers (which add write-path latency and
                cannot pause cleanly), whereas GitHub’s <strong><code>gh-ost</code></strong> tails the MySQL binary log
                asynchronously — allowing operators to dynamically throttle or pause migrations if replica lag spikes!
              </Callout>
            </>
          ),
        },
        {
          id: 'optimistic-concurrency-control',
          title: 'Optimistic Concurrency Control (OCC) & Contention Crossover',
          subtitle:
            'Kung & Robinson (TODS 1981): when conflicts are rare, skip lock-table traffic entirely — run lock-free in a private workspace and validate at COMMIT.',
          tag: 'Optimistic CC',
          takeaway:
            'OCC crushes 2PL under low contention (zero lock overhead, zero deadlocks), but collapses into livelock and abort storms under hot-key contention where 2PL queuing wins decisively.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <OccPipelineSvg />
              <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                <div style={{ minWidth: 0 }}>
                  <MetricChart
                    title="Throughput: 2PL vs. OCC (Low vs. Hot-Key Contention)"
                    defaultScale="linear"
                    allowScaleToggle={false}
                    items={[
                      { label: 'OCC — Uniform Keys', sublabel: '0 lock overhead', value: 96, displayValue: '96k TPS', tone: 'ok' },
                      { label: '2PL — Uniform Keys', sublabel: 'Lock-table tax', value: 58, displayValue: '58k TPS', tone: 'accent' },
                      { label: '2PL — Single Hot Key', sublabel: 'Clean FIFO queue', value: 42, displayValue: '42k TPS', tone: 'purple' },
                      { label: 'OCC — Single Hot Key', sublabel: 'Abort storm / livelock', value: 7, displayValue: '7k TPS', tone: 'danger' },
                    ]}
                    footnote="Illustrative 32-core OLTP crossover pattern (Kung & Robinson 1981; Yu et al. VLDB 2014)."
                  />
                </div>
                <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem', padding: '0.52rem 0.68rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: 0, fontSize: '0.79rem' }}>
                    Worked 2-Txn OCC Validation Trace &amp; Livelock
                  </div>
                  <div className="mono" style={{ fontSize: '0.7rem', background: 'var(--bg-code)', padding: '0.38rem 0.48rem', borderRadius: 'var(--radius-xs)', lineHeight: 1.48 }}>
                    Initial X = 10:<br />
                    1. T1 reads X=10 → buffers W(X=15) in private WriteSet<br />
                    2. T2 reads X=10 → buffers W(X=20) in private WriteSet<br />
                    3. T1 validates (no prior commits) → COMMITS X=15 ✓<br />
                    4. T2 validates: ReadSet(T2)={'{X}'} ∩ WriteSet(T1)={'{X}'} ≠ ∅<br />
                    &nbsp;&nbsp;&nbsp;→ <span style={{ color: 'var(--danger)', fontWeight: 700 }}>ABORT T2!</span> Discard workspace &amp; retry!
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                    <strong style={{ color: 'var(--danger)' }}>Livelock:</strong> Under 64-thread hot-key contention,
                    transactions burn 100% CPU endlessly aborting and restarting each other with zero forward progress
                    (unlike deadlock, threads aren’t blocked — they’re spinning on doomed retries!).
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['Optimistic Concurrency Control (OCC)', 'Read Set', 'Write Set', 'Validation Phase', 'Livelock', 'Basic Timestamp Ordering'],
          notes: (
            <>
              <p>
                H. T. Kung and John T. Robinson introduced <strong>Optimistic Concurrency Control (OCC)</strong> in ACM
                TODS (1981) with a sharp observation: if you have 10 million accounts and 100 concurrent transactions,
                the probability two transactions touch the same account in the same millisecond is tiny. Paying lock-table
                mutex overhead on every read is pure tax when conflicts rarely occur — a principle exploited by modern
                in-memory engines (Section 6.2.3).
              </p>
              <h4>Backward vs. Forward Validation &amp; Timestamp Ordering Bridge</h4>
              <ul>
                <li>
                  <strong>Backward Validation:</strong> Check <code>ReadSet(Ti) ∩ WriteSet(Tj) = ∅</code> against every{' '}
                  <code>Tj</code> that committed during <code>Ti</code>’s lifetime.
                </li>
                <li>
                  <strong>Forward Validation:</strong> Check <code>WriteSet(Ti) ∩ ReadSet(Tk) = ∅</code> against
                  currently <em>active</em> transactions <code>Tk</code> — letting the engine choose whether to abort{' '}
                  <code>Ti</code> or the active reader.
                </li>
                <li>
                  <strong>Bridge to Basic Timestamp Ordering (BTO):</strong> Whereas OCC validates optimistically at{' '}
                  <code>COMMIT</code>, BTO stamps every tuple with <code>R-TS</code> and <code>W-TS</code> and checks
                  timestamp order on <em>every single read/write</em>, aborting immediately if an older transaction tries
                  to read or overwrite a newer timestamp — eliminating deadlocks at the cost of updating{' '}
                  <code>R-TS</code> on every read!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'On Optimistic Methods for Concurrency Control',
              authors: 'H. T. Kung & John T. Robinson',
              venue: 'ACM Transactions on Database Systems (TODS)',
              year: 1981,
            },
          ],
        },
        {
          id: 'timestamp-ordering-thomas-mvto',
          title: 'Timestamp Ordering: BTO, Thomas Write Rule & MVTO (Reed 1978)',
          subtitle:
            'Serialize transactions strictly by monotonic start timestamp TS(Ti) — no locks, no deadlocks, and one clever View-Serializable blind-write shortcut.',
          tag: 'Timestamp CC',
          fragments: 3,
          takeaway:
            'Basic T/O enforces CSR via per-tuple R-TS/W-TS checks; Thomas Write Rule skips obsolete writes to achieve VSR without aborts; MVTO keeps version chains so readers never overwrite or block.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.52rem' }}>
              <div className="lab-grid-3" style={{ gap: '0.52rem' }}>
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.52rem 0.65rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.8rem', marginBottom: '0.18rem' }}>
                      1. Basic Timestamp Ordering (BTO)
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', background: 'var(--bg-code)', padding: '0.35rem 0.45rem', borderRadius: 5, lineHeight: 1.48, marginBottom: '0.28rem' }}>
                      Read(X) by T:<br />
                      if TS(T) &lt; W-TS(X) → ABORT<br />
                      else R-TS(X) = max(R-TS, TS(T))<br />
                      <br />
                      Write(X) by T:<br />
                      if TS(T) &lt; R-TS(X) or W-TS(X) → ABORT<br />
                      else W-TS(X) = TS(T)
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                      Enforces <strong>Conflict Serializability (CSR)</strong> in timestamp order with zero deadlocks,
                      but aborts late writes and mutates <code>R-TS</code> on every read.
                    </div>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.52rem 0.65rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.8rem', marginBottom: '0.18rem' }}>
                      2. Thomas Write Rule (1979)
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', background: 'var(--bg-code)', padding: '0.35rem 0.45rem', borderRadius: 5, lineHeight: 1.48, marginBottom: '0.28rem' }}>
                      On Write(X) by T:<br />
                      if TS(T) &lt; R-TS(X) → ABORT<br />
                      if TS(T) &lt; W-TS(X):<br />
                      &nbsp;&nbsp;<span style={{ color: 'var(--ok)', fontWeight: 700 }}>IGNORE WRITE (no abort!)</span>
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                      If a newer write <code>W-TS(X) &gt; TS(T)</code> already landed and no reader saw the gap,{' '}
                      <code>T</code>’s write is obsolete — skipping it yields a <strong>View-Serializable (VSR)</strong>{' '}
                      schedule!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', padding: '0.52rem 0.65rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.8rem', marginBottom: '0.18rem' }}>
                      3. Multi-Version T/O (MVTO — Reed 1978)
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', background: 'var(--bg-code)', padding: '0.35rem 0.45rem', borderRadius: 5, lineHeight: 1.48, marginBottom: '0.28rem' }}>
                      Versions: (val, W-TS, R-TS)<br />
                      Read(X) picks version v_k with<br />
                      largest W-TS(v_k) ≤ TS(T)<br />
                      <br />
                      Write(X): fail if any v_k has<br />
                      W-TS(v_k) ≤ TS(T) &lt; R-TS(v_k)
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                      Creating immutable versions lets old readers travel back to{' '}
                      <code>max(W-TS ≤ TS(T))</code> with <strong>zero read aborts</strong>!
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={3} focusMode="highlight">
                <div className="lab-banner" style={{ padding: '0.42rem 0.68rem', fontSize: '0.75rem' }}>
                  <strong>Recovery Invariant:</strong> In pure BTO/MVTO, if <code>T2</code> reads a version written by
                  uncommitted <code>T1</code>, <code>T2</code> must buffer its commit (commit-dependency wait) until{' '}
                  <code>T1</code> commits to avoid unrecoverable schedules and cascading aborts!
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Basic Timestamp Ordering (BTO)', 'Thomas Write Rule', 'MVTO', 'R-TS / W-TS', 'View Serializability'],
          notes: (
            <>
              <p>
                Instead of letting transactions execute freely and checking conflicts via locks (2PL) or commit-time
                validation (OCC), <strong>Timestamp Ordering (T/O)</strong> fixes the serialization order <em>a priori</em>{' '}
                using a unique monotonic timestamp <MathFormula tex="\text{TS}(T_i)" /> assigned at <code>BEGIN</code>:
              </p>
              <ul>
                <li>
                  <strong>Basic Timestamp Ordering (BTO):</strong> Every tuple <MathFormula tex="X" /> stores{' '}
                  <MathFormula tex="\text{R-TS}(X)" /> (timestamp of the youngest reader) and{' '}
                  <MathFormula tex="\text{W-TS}(X)" /> (timestamp of the youngest writer). Any out-of-order access
                  (<MathFormula tex="\text{TS}(T) < \text{W-TS}(X)" /> on read, or{' '}
                  <MathFormula tex="\text{TS}(T) < \max(\text{R-TS}(X), \text{W-TS}(X))" /> on write) immediately aborts
                  and restarts <MathFormula tex="T" /> with a fresh timestamp.
                </li>
                <li>
                  <strong>Thomas Write Rule (1979):</strong> Notice that if{' '}
                  <MathFormula tex="\text{TS}(T) < \text{W-TS}(X)" /> (a younger transaction already wrote{' '}
                  <MathFormula tex="X" />) and <MathFormula tex="\text{TS}(T) \ge \text{R-TS}(X)" /> (no transaction
                  between <MathFormula tex="\text{TS}(T)" /> and <MathFormula tex="\text{W-TS}(X)" /> read the missing
                  value), <MathFormula tex="T" />’s write would have been overwritten immediately anyway in the serial
                  order! Ignoring the obsolete write avoids an abort and produces a{' '}
                  <strong>View-Serializable (VSR)</strong> (not necessarily CSR!) schedule.
                </li>
                <li>
                  <strong>Multi-Version Timestamp Ordering (MVTO — Reed 1978; Bernstein &amp; Goodman 1981):</strong>{' '}
                  By retaining multiple timestamped versions <MathFormula tex="(X_k, \text{W-TS}_k, \text{R-TS}_k)" />,
                  a reader <MathFormula tex="T" /> never aborts — it simply reads the version with the largest{' '}
                  <MathFormula tex="\text{W-TS}_k \le \text{TS}(T)" />. A write by <MathFormula tex="T" /> only aborts if
                  it would invalidate an existing reader inside the gap{' '}
                  <MathFormula tex="\text{W-TS}_k \le \text{TS}(T) < \text{R-TS}_k" /> (otherwise it inserts a new
                  version with <MathFormula tex="\text{W-TS} = \text{TS}(T)" />). MVTO is the theoretical ancestor of
                  modern multi-version engines like HyPer, Cicada, and CockroachDB!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Naming and Synchronization in a Decentralized Computer System',
              authors: 'David P. Reed',
              venue: 'MIT PhD Thesis (MIT/LCS/TR-205)',
              year: 1978,
              note: 'Introduced Multi-Version Timestamp Ordering (MVTO).',
            },
            {
              label: 'Concurrency Control in Distributed Database Systems',
              authors: 'Philip A. Bernstein & Nathan Goodman',
              venue: 'ACM Computing Surveys',
              year: 1981,
              note: 'Unified BTO, Thomas Write Rule, 2PL, and MVTO in a formal serializability framework.',
            },
          ],
        },
        {
          id: 'check-2pl-occ',
          title: 'Retrieval Check: Wound-Wait Deadlock Prevention Trace',
          subtitle: 'Predict → Observe → Explain — trace exact preemptive timestamp behavior.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="Engine uses Wound-Wait deadlock prevention (smaller TS = older transaction). T1 starts at TS = 10. T2 starts at TS = 25 and currently holds Exclusive Lock X(Row_7). Now T1 requests X(Row_7)."
              prompt="What happens immediately under Wound-Wait?"
              options={[
                {
                  id: 'a',
                  label: 'T1 waits in the lock queue until T2 commits or aborts',
                  detail: 'Older transactions always wait for younger holders (Wait-Die rule).',
                },
                {
                  id: 'b',
                  label: 'T1 aborts itself and restarts with a brand-new timestamp TS = 30',
                  detail: 'Requesting transaction yields to the existing lock holder.',
                },
                {
                  id: 'c',
                  label: 'T2 is preemptively aborted (wounded), T1 acquires X(Row_7), and T2 restarts keeping TS = 25',
                  detail: 'Older preempts younger; restarting with original TS prevents starvation.',
                },
                {
                  id: 'd',
                  label: 'Both T1 and T2 pause until the Wait-For Graph background detector wakes up',
                  detail: 'Deadlock prevention relies on periodic cycle detection.',
                },
              ]}
              correctId="c"
              explanation="In Wound-Wait (preemptive), when an older transaction (T1, TS=10) requests a lock held by a younger transaction (T2, TS=25), T1 wounds (aborts) T2 and takes X(Row_7). T2 restarts with its ORIGINAL timestamp TS=25 so it eventually becomes the oldest transaction in the system and cannot starve. Option (A) describes Wait-Die, not Wound-Wait."
            />
          ),
          terms: ['Wound-Wait', 'Wait-Die', 'Deadlock Prevention', 'Starvation'],
          notes: (
            <>
              <p>
                Here is a reliable mnemonic — read the two protocol names in order for the case where{' '}
                <strong>Old requests a lock held by Young</strong>: in <strong>Wait-Die</strong>, Old <em>Waits</em> (and
                Young <em>Dies</em> if it requests from Old); in <strong>Wound-Wait</strong>, Old <em>Wounds</em>{' '}
                (preemptively aborts) Young, while Young <em>Waits</em> peacefully if it requests from Old.
              </p>
              <p>
                Why are Options A, B, and D wrong? Option A describes non-preemptive Wait-Die; Option B would cause
                livelock/starvation if a restarted transaction received a fresher timestamp <code>TS = 30</code>; and
                Option D describes reactive <em>deadlock detection</em> (Wait-For Graph), whereas timestamp protocols{' '}
                <em>prevent</em> cycles upfront without any background detector.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'mvcc-storage-internals',
      number: '6.2.2',
      title: 'MVCC Storage Internals: PostgreSQL vs. MySQL InnoDB',
      depth: 'internals',
      summary:
        'How Multi-Version Concurrency Control lets readers and writers run without blocking each other — dissecting PostgreSQL append-only heaps, HeapTupleHeaderData bit layout & snapshot visibility traces, Visibility Maps, VACUUM/XID wraparound (Sentry 2015), and InnoDB Undo Logs (Uber 2016).',
      prerequisites: [
        'Chapter 3: Slotted heap pages & tuple headers',
        'Chapter 4: Clustered B+Tree (InnoDB) vs. Secondary Heap TID Indexes (PostgreSQL)',
        'Section 6.1.2: Snapshot Isolation',
      ],
      terms: [
        'MVCC',
        'Append-Only Version Storage',
        'Undo Log / Rollback Segment',
        't_xmin / t_xmax',
        't_ctid',
        'Visibility Map',
        'HOT (Heap-Only Tuple)',
        'VACUUM / Autovacuum',
        'XID Wraparound',
        'MultiXactId',
        'pg_multixact/offsets & members',
        'vacuum_multixact_freeze_min_age',
        'ReadView',
        'History List Length',
      ],
      slides: [
        {
          id: 'mvcc-core-insight',
          title: 'MVCC: Readers Never Block Writers, Writers Never Block Readers',
          subtitle:
            'Instead of overwriting a row in place and stalling readers behind X-locks, Multi-Version Concurrency Control keeps multiple physical versions of each logical tuple.',
          tag: 'MVCC Architecture',
          fragments: 2,
          takeaway:
            'MVCC decouples readers from writers via versioned tuples — four concrete storage choices (Wu et al., PVLDB 2017) dictate every engine’s performance and operational cliffs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.81rem' }}>
                  <div>
                    <strong>Golden MVCC (Multi-Version Concurrency Control) Invariant:</strong> Readers read an older
                    committed version while writers create a new version —{' '}
                    <strong>Readers never block Writers, Writers never block Readers</strong>.{' '}
                    <span style={{ color: 'var(--warn)', fontWeight: 600 }}>
                      (Concurrent writers on the SAME row still lock each other!)
                    </span>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.55rem 0.72rem', overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '2px solid var(--border-strong)', textAlign: 'left' }}>
                        <th style={{ padding: '0.42rem 0.5rem' }}>MVCC Design Axis</th>
                        <th style={{ padding: '0.42rem 0.5rem', color: 'var(--accent)' }}>Append-Only Heap (PostgreSQL)</th>
                        <th style={{ padding: '0.42rem 0.5rem', color: 'var(--teal)' }}>Delta / Undo Log (MySQL InnoDB, Oracle)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.45rem 0.5rem', fontWeight: 700 }}>1. Version Storage</td>
                        <td style={{ padding: '0.45rem 0.5rem' }}>
                          All versions live directly inside the main table’s 8 KiB heap pages.
                        </td>
                        <td style={{ padding: '0.45rem 0.5rem' }}>
                          Main table holds only the newest version in place; older deltas live in an <strong>Undo Log</strong>.
                        </td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.45rem 0.5rem', fontWeight: 700 }}>2. Chain Direction</td>
                        <td style={{ padding: '0.45rem 0.5rem' }}>
                          <strong>Oldest-to-Newest (<code>O2N</code>):</strong> Append at tail; hot reads may hop past
                          older dead versions.
                        </td>
                        <td style={{ padding: '0.45rem 0.5rem' }}>
                          <strong>Newest-to-Oldest (<code>N2O</code>):</strong> Hot OLTP reads hit the newest version in{' '}
                          <strong>0 hops</strong>!
                        </td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.45rem 0.5rem', fontWeight: 700 }}>3. Garbage Collection</td>
                        <td style={{ padding: '0.45rem 0.5rem' }}>
                          Background <strong><code>VACUUM</code></strong> scans heap + indexes to reclaim dead tuples.
                        </td>
                        <td style={{ padding: '0.45rem 0.5rem' }}>
                          Background Undo <strong><code>Purge</code></strong> threads reclaim obsolete rollback segments.
                        </td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.45rem 0.5rem', fontWeight: 700 }}>4. Secondary Indexes</td>
                        <td style={{ padding: '0.45rem 0.5rem' }}>
                          Store physical <strong>Tuple ID (<code>TID</code>)</strong>: fast 1-hop lookup, but moving a row
                          to a new slot forces updating <em>every</em> secondary index!
                        </td>
                        <td style={{ padding: '0.45rem 0.5rem' }}>
                          Store <strong>Logical Primary Key</strong>: zero secondary-index write amplification when
                          unindexed columns change!
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem', borderColor: 'var(--accent-border)' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)' }}>
                      PostgreSQL Trade-Off
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      O(1) instant <code>ROLLBACK</code>, but non-HOT updates amplify secondary indexes &amp; require <code>VACUUM</code>.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem', borderColor: 'var(--teal-border)' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--teal)' }}>
                      InnoDB Trade-Off
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      0-hop hot reads &amp; zero secondary-index write amp, but O(N) slow <code>ROLLBACK</code> &amp; HLL growth.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['MVCC', 'Version Storage', 'O2N', 'N2O', 'Garbage Collection'],
          notes: (
            <>
              <p>
                First proposed by David Reed in his 1978 MIT PhD thesis, <strong>Multi-Version Concurrency Control
                (MVCC)</strong> is now the dominant concurrency architecture across PostgreSQL, MySQL/InnoDB, Oracle,
                SQL Server (<strong>RCSI — Read Committed Snapshot Isolation</strong>), CockroachDB, and SAP HANA.
                Because analytical queries or backups can run for minutes without holding shared locks that stall OLTP
                writers, MVCC transforms mixed OLTP+reporting throughput.
              </p>
              <p>
                Wu et al. (PVLDB 2017) systematically benchmarked all four MVCC design axes and proved that{' '}
                <strong>Version Storage + Garbage Collection</strong> dominate performance far more than the concurrency
                protocol itself — explaining why PostgreSQL and MySQL InnoDB exhibit completely different operational
                cliffs in production!
              </p>
            </>
          ),
          references: [
            {
              label: 'An Empirical Evaluation of In-Memory Multi-Version Concurrency Control',
              authors: 'Y. Wu, J. Arulraj, J. Lin, R. Xian, & A. Pavlo',
              venue: 'PVLDB',
              year: 2017,
              note: 'Canonical 4-axis taxonomy of MVCC storage, ordering, GC, and index management.',
            },
          ],
        },
        {
          id: 'postgresql-mvcc-heap',
          title: 'PostgreSQL MVCC: Append-Only Heap, HOT & Exact Visibility Rules',
          subtitle:
            'In PostgreSQL, an UPDATE is internally a DELETE + INSERT into the 8 KiB heap file, chained forward via t_ctid and filtered against Snap(snap_xmin, snap_xmax, xip[]).',
          tag: 'PostgreSQL Internals',
          takeaway:
            'Visibility checks BOTH snapshot bounds (snap_xmax) AND the active-transaction list (xip[]) plus own writes (t_xmin == my_xid); HOT avoids secondary-index write amp on same-page updates.',
          visual: <PostgresMvccHeapSvg />,
          terms: ['t_xmin', 't_xmax', 't_ctid', 't_infomask', 'xip[]', 'HOT (Heap-Only Tuple)', 'Visibility Map', 'fillfactor'],
          notes: (
            <>
              <p>
                Why isn’t checking <code>t_xmin &lt; snap_xmax</code> sufficient for MVCC visibility? Suppose transaction{' '}
                <code>101</code> started early and was still running when your snapshot was taken at{' '}
                <code>snap_xmax = 105</code>. Because <code>101</code> is recorded in your snapshot’s active-transaction
                array <strong><code>xip[]</code></strong>, even if <code>101</code> commits 1 millisecond later, its
                writes MUST remain <strong>invisible</strong> to your snapshot! Conversely, your own uncommitted writes (
                <code>t_xmin == my_xid</code>) MUST be visible to your subsequent statements.
              </p>
              <Callout kind="production" title="Heap-Only Tuples (HOT) & Tuning fillfactor">
                Because PostgreSQL’s secondary B+Trees store physical <code>TID</code>s (Chapter 4), updating a single
                column on a table with 10 indexes normally forces 10 B+Tree inserts! <strong>HOT</strong> avoids this
                whenever (1) no indexed column changes and (2) the new tuple fits on the <em>same</em> 8 KiB heap page.
                For write-heavy tables (e.g., user sessions or job queues), Staff engineers set{' '}
                <code>ALTER TABLE jobs SET (fillfactor = 70)</code> so 30% of every page stays free for HOT updates!
              </Callout>
              <Callout kind="invariant" title="PostgreSQL’s Visibility Map (all-visible & all-frozen)">
                Because PostgreSQL secondary indexes do not store <code>t_xmin</code>/<code>t_xmax</code>, an{' '}
                <strong>Index-Only Scan</strong> normally couldn’t tell if a row is visible without fetching the heap
                page. PostgreSQL maintains a compact 2-bit-per-page <strong>Visibility Map (VM)</strong>: if a page’s{' '}
                <code>all-visible</code> bit is set, Index-Only Scans skip the heap completely; if{' '}
                <code>all-frozen</code> is set, anti-wraparound <code>VACUUM</code> skips scanning that page entirely!
              </Callout>
            </>
          ),
        },
        {
          id: 'mvcc-visibility-bitfield-trace',
          title: 'Worked Trace: HeapTupleHeaderData Layout & MVCC Snapshot Visibility',
          subtitle:
            'Inspect PostgreSQL’s 23-byte on-disk tuple header and evaluate 5 concrete tuple versions against Snapshot(snap_xmin=101, snap_xmax=105, xip={101, 103}).',
          tag: 'Worked Internals',
          takeaway:
            'Snapshot visibility handles five distinct cases cleanly: committed past (< snap_xmin), aborted, committed-but-in-xip[] (hidden!), active-deleter-in-xip[] (still visible!), and own uncommitted writes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <BitField
                title="PostgreSQL 23-Byte HeapTupleHeaderData (src/include/access/htup_details.h)"
                wordWidthLabel="23 bytes (184 bits)"
                defaultSelectedId="xmin"
                segments={[
                  {
                    id: 'xmin',
                    bits: '0..31',
                    name: 't_xmin',
                    value: '4 B',
                    widthWeight: 2,
                    tone: 'accent',
                    description: '32-bit Transaction ID (XID) that inserted this tuple version.',
                    hardwareEffect: 'Checked against snapshot xip[] and snap_xmax (or HEAP_XMIN_FROZEN hint bit).',
                  },
                  {
                    id: 'xmax',
                    bits: '32..63',
                    name: 't_xmax',
                    value: '4 B',
                    widthWeight: 2,
                    tone: 'warn',
                    description: '32-bit XID that deleted/updated this tuple (or 0 if live, or row-lock XID if locked).',
                    hardwareEffect: 'PostgreSQL stores row-level locks right inside t_xmax + t_infomask (0 lock-table RAM!).',
                  },
                  {
                    id: 'cid',
                    bits: '64..95',
                    name: 't_cid',
                    value: '4 B',
                    widthWeight: 1.8,
                    tone: 'default',
                    description: 'Command ID (t_cid) within the creating/deleting transaction (distinguishes statements inside one txn).',
                  },
                  {
                    id: 'ctid',
                    bits: '96..143',
                    name: 't_ctid',
                    value: '6 B',
                    widthWeight: 2.6,
                    tone: 'ok',
                    description: 'Physical (block_no: 4B, offset_no: 2B) pointing to the next newer version in the O2N chain (or self if newest).',
                    hardwareEffect: 'Followed during HOT chain traversal and UPDATE conflict re-checks.',
                  },
                  {
                    id: 'infomask2',
                    bits: '144..159',
                    name: 'infomask2',
                    value: '2 B',
                    widthWeight: 1.5,
                    tone: 'purple',
                    description: 'Attribute count (11 bits) + HOT flags (HEAP_HOT_UPDATED, HEAP_ONLY_TUPLE).',
                  },
                  {
                    id: 'infomask',
                    bits: '160..175',
                    name: 't_infomask',
                    value: '2 B',
                    widthWeight: 1.8,
                    tone: 'teal',
                    description: 'Hint bits: HEAP_XMIN_COMMITTED, HEAP_XMIN_INVALID, HEAP_XMIN_FROZEN, HEAP_XMAX_LOCK_ONLY.',
                    hardwareEffect: 'Avoids pg_xact commit-log lookups; first reader sets hint bits (dirtying the page!).',
                  },
                  {
                    id: 'hoff',
                    bits: '176..183',
                    name: 't_hoff',
                    value: '1 B',
                    widthWeight: 1,
                    tone: 'default',
                    description: 'Offset to user column payload (24 bytes with alignment padding, or more if NULL bitmap is present).',
                  },
                ]}
              />

              <StateTrace
                title="Evaluating 5 Tuple Versions Against Reader my_xid=104 · Snap(snap_xmin=101, snap_xmax=105, xip={101, 103})"
                columns={['Check Dimension', 'Evaluation', 'Transition']}
                steps={[
                  {
                    label: 'vA: xmin=98(C), xmax=0',
                    summary: '98 committed, 98 < snap_xmax(105), 98 ∉ xip[] → Created visible. xmax=0 → Not deleted. Verdict: VISIBLE!',
                    status: 'ok',
                    state: {
                      'Tuple Header': 't_xmin=98 (COMMITTED), t_xmax=0',
                      'Creator Check': 'PASS (98 < 105 ∧ 98 ∉ {101,103})',
                      'Deleter Check': 'PASS (t_xmax = 0)',
                      'Visibility Verdict': 'VISIBLE ✓',
                    },
                  },
                  {
                    label: 'vB: xmin=99(A), xmax=0',
                    summary: 'Creator xid=99 ABORTED in pg_xact (or HEAP_XMIN_INVALID hint bit set) → immediately discarded!',
                    status: 'fault',
                    state: {
                      'Tuple Header': 't_xmin=99 (ABORTED), t_xmax=0',
                      'Creator Check': 'FAIL (creator aborted!)',
                      'Deleter Check': 'Skipped',
                      'Visibility Verdict': 'INVISIBLE ✗ (Dead tuple)',
                    },
                  },
                  {
                    label: 'vC: xmin=101(C), xmax=0',
                    summary: 'Even though 101 < 105 AND 101 committed after our snapshot began, 101 ∈ xip={101,103}! Must stay hidden!',
                    status: 'fault',
                    state: {
                      'Tuple Header': 't_xmin=101 (COMMITTED later), t_xmax=0',
                      'Creator Check': 'FAIL (101 ∈ xip[] — in-flight at snap time!)',
                      'Deleter Check': 'Skipped',
                      'Visibility Verdict': 'INVISIBLE ✗ (Snapshot isolation!)',
                    },
                  },
                  {
                    label: 'vD: xmin=102(C), xmax=103',
                    summary: 'Creator 102 committed before snap (102 ∉ xip[]). Deleter 103 IS in xip={101,103} → deletion is invisible to us!',
                    status: 'ok',
                    state: {
                      'Tuple Header': 't_xmin=102 (COMMITTED), t_xmax=103 (ACTIVE)',
                      'Creator Check': 'PASS (102 < 105 ∧ 102 ∉ {101,103})',
                      'Deleter Check': 'PASS (deleter 103 ∈ xip[] → ignore delete!)',
                      'Visibility Verdict': 'VISIBLE ✓ (Pre-update row)',
                    },
                  },
                  {
                    label: 'vE: xmin=104(self), xmax=0',
                    summary: 'Creator t_xmin == my_xid (104) with earlier Command ID → a transaction ALWAYS sees its own writes!',
                    status: 'ok',
                    state: {
                      'Tuple Header': 't_xmin=104 (SELF, uncommitted), t_xmax=0',
                      'Creator Check': 'PASS (t_xmin == my_xid!)',
                      'Deleter Check': 'PASS (t_xmax = 0)',
                      'Visibility Verdict': 'VISIBLE ✓ (Own write)',
                    },
                  },
                ]}
              />
            </div>
          ),
          terms: ['HeapTupleHeaderData', 't_xmin', 't_xmax', 't_infomask', 'xip[]', 'Hint Bits'],
          notes: (
            <>
              <p>
                Notice an astonishing PostgreSQL engineering detail hidden inside <code>t_xmax</code> +{' '}
                <code>t_infomask</code>: PostgreSQL does <strong>not</strong> store row-level locks in RAM! If you lock
                10 million rows with <code>SELECT ... FOR UPDATE</code>, PostgreSQL never runs out of lock-table memory —
                it stamps your XID into each tuple’s <code>t_xmax</code> header with the <code>HEAP_XMAX_LOCK_ONLY</code>{' '}
                flag right on the heap page!
              </p>
              <Callout kind="pitfall" title="Why a Pure SELECT Can Dirty Heap Pages in PostgreSQL">
                The very first <code>SELECT</code> to inspect a newly committed row looks up <code>pg_xact</code> to
                confirm <code>t_xmin</code> committed, and then writes <code>HEAP_XMIN_COMMITTED</code> into{' '}
                <code>t_infomask</code> — dirtying the buffer-pool page and triggering disk writes even on a read-only
                query!
              </Callout>
            </>
          ),
        },
        {
          id: 'postgresql-vacuum-xid-wraparound',
          title: 'PostgreSQL’s Twin Cliffs: VACUUM Bloat, SubTransSLRU & XID Wraparound',
          subtitle:
            'Append-only MVCC makes ROLLBACK instant (O(1)), but shifts cleanup onto VACUUM — exposing autovacuum throttling, SubTransSLRU (SAVEPOINT) storms, and 32-bit XID wraparound (Sentry 2015).',
          tag: 'Production Cliffs',
          fragments: 1,
          takeaway:
            'Stale transactions/slots pin xmin, default autovacuum (scale_factor=0.2, cost_limit=200) falls behind on NVMe, >64 SAVEPOINTs thrash SubTransSLRU, and hitting 2³¹ XIDs halts writes.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: 0 }}>
                  Cliff 1: Dead Tuple Bloat, Autovacuum &amp; SubTransSLRU
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  <li>
                    <strong><code>VACUUM</code> (Background Garbage Collector):</strong> Marks dead slots older than the
                    global <code>xmin</code> horizon (oldest active Transaction ID, <code>XID</code>) reusable in the Free
                    Space Map (unlike <code>VACUUM FULL</code> [locking] or <code>pg_repack</code> [online]).
                  </li>
                  <li>
                    <strong>Throttling Cliff:</strong> Default <code>autovacuum_vacuum_scale_factor = 0.2</code> waits for
                    200M dead rows on a 1B-row table, and shared <code>autovacuum_vacuum_cost_limit = 200</code> caps NVMe
                    cleanup to ~8–20 MB/s!
                  </li>
                  <li>
                    <strong>Fatal Horizon &amp; <code>SAVEPOINT</code> Traps:</strong> One forgotten{' '}
                    <code>IDLE IN TRANSACTION</code> / stale <strong>replication slot</strong> pins <code>xmin</code> →
                    10× bloat; &gt;64 active subtransactions per backend overflow <code>pg_subtrans</code> SLRU cache →
                    cross-core <code>SubtransSLRU</code> LWLock storm!
                  </li>
                </ul>
              </div>

              <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%', display: 'flex', flexDirection: 'column', gap: '0.35rem', borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: 0 }}>
                    Cliff 2: 32-Bit XID (Transaction ID) Wraparound
                  </div>
                  <XidWraparoundClockSvg />
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                    PostgreSQL halts all writes ~3M XIDs before 2³¹ (
                    <code>database is not accepting commands to avoid wraparound data loss</code>) until{' '}
                    <code>VACUUM FREEZE</code> marks old rows frozen! (Famous real outage: <strong>Sentry, July 2015</strong>.)
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['VACUUM', 'Autovacuum', 'Dead Tuple Bloat', 'xmin Horizon', 'XID Wraparound', 'VACUUM FREEZE', 'Replication Slot'],
          notes: (
            <>
              <p>
                Why doesn’t PostgreSQL just make <code>t_xmin</code> and <code>t_xmax</code> 64 bits on disk? Every heap
                tuple would grow by 8 extra bytes — bloating a 1-billion-row table by 8 GB of RAM and SSD! Internally,
                PostgreSQL 14+ uses 64-bit <code>FullTransactionId</code> in memory and WAL, while keeping on-disk
                tuple headers 32-bit and relying on <strong>Freezing</strong> (plus the <strong>Visibility Map</strong>{' '}
                <code>all-frozen</code> bit so subsequent anti-wraparound vacuums skip already-frozen pages!).
              </p>
              <Callout kind="pitfall" title="Real-World Outage: Sentry’s July 2015 PostgreSQL XID Wraparound Incident">
                In July 2015, high write volume combined with autovacuum falling behind pushed Sentry’s primary
                PostgreSQL database right into the 2³¹ XID wraparound safety wall. PostgreSQL refused all write commands
                to protect data from vanishing into the "future" half of the 32-bit ring, forcing Sentry engineers into
                hours of emergency single-user mode <code>VACUUM FREEZE</code> downtime!
              </Callout>
              <Callout kind="pitfall" title="Production Cliff: Subtransaction (SAVEPOINT) SubTransSLRU Contention &amp; Autovacuum Starvation">
                <p>
                  Two frequent PostgreSQL OLTP meltdowns combine directly with MVCC visibility: (1) Nesting more than{' '}
                  <strong>64 active subtransactions</strong> (via SQL <code>SAVEPOINT</code> or ORM nested atomic blocks)
                  overflows PostgreSQL&apos;s fixed-size per-backend subtransaction cache into the global{' '}
                  <code>pg_subtrans</code> SLRU buffer pool; when combined with a long-running snapshot, backends stall
                  across all CPU cores fighting for <code>SubtransSLRU</code> LWLocks (famously dissected in GitLab&apos;s
                  2021 PostgreSQL outage). (2) On billion-row tables, leaving{' '}
                  <code>autovacuum_vacuum_scale_factor = 0.2</code> and shared{' '}
                  <code>autovacuum_vacuum_cost_limit = 200</code> starves cleanup on fast NVMe — tune hot tables to{' '}
                  <code>scale_factor = 0.01–0.02</code> and raise <code>cost_limit = 1000–4000</code>!
                </p>
              </Callout>
              <Callout kind="production" title="Staff SRE Monitoring Checklist">
                Always alert on: (1) <code>MAX(age(datfrozenxid))</code> approaching 1B (halfway to 2.14B), (2){' '}
                <code>idle_in_transaction_session_timeout</code> (set to e.g. 60s), and (3) inactive replication slots or
                replicas running <strong><code>hot_standby_feedback = on</code></strong> (a setting where a read replica
                tells the primary its oldest active query XID so the primary won’t vacuum rows the replica still needs —
                which lets a slow replica query bloat the primary!).
              </Callout>
            </>
          ),
        },
        {
          id: 'postgresql-multixact-internals',
          title: 'PostgreSQL MultiXact Row-Lock Internals & Member-Space Wraparound',
          subtitle:
            'Why concurrent FOR KEY SHARE / FOR SHARE locks on one tuple overflow t_xmax into pg_multixact/offsets & members — causing O(N²) member amplification and 2³¹ emergency freezes.',
          tag: 'Staff Internals',
          fragments: 2,
          takeaway:
            '2+ concurrent row lockers on the same tuple allocate a synthetic MultiXactId in pg_multixact/offsets & members with O(N²) copy-on-join amplification; monitor mxid_age(datminmxid) and tune vacuum_multixact_freeze_min_age before hitting the 2³¹ member freeze wall.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <MultiXactInternalsSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem' }}>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', padding: '0.52rem 0.7rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.25rem' }}>
                      1. Why MultiXact Allocates &amp; Amplifies O(N²)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <li>
                        A single row locker (including implicit <code>FOR KEY SHARE</code> on a parent Primary Key during
                        a child Foreign Key insert) fits in 32-bit <code>t_xmax</code> +{' '}
                        <code>HEAP_XMAX_LOCK_ONLY</code>.
                      </li>
                      <li>
                        When a <strong>2nd</strong> concurrent txn locks the same tuple (<code>FOR KEY SHARE</code>,{' '}
                        <code>FOR SHARE</code>, or <code>FOR KEY SHARE</code> + non-key <code>UPDATE</code>), Postgres
                        allocates a synthetic 32-bit <strong>MultiXact</strong> ID (<code>MultiXactId</code>, a
                        multi-transaction lock-array ID flagged by <code>HEAP_XMAX_IS_MULTI</code>) mapped via{' '}
                        <code>pg_multixact/offsets</code> (in an SLRU — Simple LRU page cache) to a member list in{' '}
                        <code>pg_multixact/members</code>.
                      </li>
                      <li>
                        <strong>Copy-on-Join Amplification:</strong> Each new concurrent locker allocates a{' '}
                        <strong>brand-new</strong> <code>MultiXactId</code> copying all existing members (
                        <code>1 + 2 + ... + N = O(N²)</code> member entries!), burning member space orders of
                        magnitude faster than <code>MultiXactId</code>s.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', padding: '0.52rem 0.7rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.25rem' }}>
                      2. 2³¹ Member Freeze Wall &amp; Tuning / Monitoring
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <li>
                        <strong>Emergency Autovacuum Freeze:</strong> When <code>pg_multixact/members</code> approaches{' '}
                        <code>2³¹</code> (~2.14B entries) or <code>mxid_age(datminmxid)</code> exceeds{' '}
                        <code>autovacuum_multixact_freeze_max_age</code> (default 400M), PostgreSQL triggers aggressive
                        emergency freeze vacuums (and stops accepting new MultiXacts at the hard limit).
                      </li>
                      <li>
                        <strong>Freeze Age Settings (GUCs):</strong> Lower{' '}
                        <code>vacuum_multixact_freeze_min_age</code> (default 5M) and{' '}
                        <code>vacuum_multixact_freeze_table_age</code> (150M) on hot Foreign-Key parent tables so{' '}
                        <code>VACUUM</code> clears dead <code>MultiXactId</code>s early and truncates{' '}
                        <code>pg_multixact/</code>.
                      </li>
                      <li>
                        <strong>Live Triage:</strong> Alert on <code>mxid_age(datminmxid)</code>,{' '}
                        <code>mxid_age(relminmxid)</code>, <code>txid_current()</code> /{' '}
                        <code>pg_current_xact_id()</code>, and <code>MultiXactMemberSLRU</code> waits.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: [
            'MultiXactId',
            'pg_multixact/offsets',
            'pg_multixact/members',
            'HEAP_XMAX_IS_MULTI',
            'vacuum_multixact_freeze_min_age',
            'mxid_age(datminmxid)',
          ],
          notes: (
            <>
              <p>
                Engineers who already alert on 32-bit <code>XID</code> wraparound (<code>age(datfrozenxid)</code>) are
                often blindsided by <strong>MultiXact member-space wraparound</strong>! Remember from the previous
                slide that PostgreSQL has only one 32-bit <code>t_xmax</code> field per tuple header. A single{' '}
                <code>SELECT ... FOR UPDATE</code> or <code>FOR KEY SHARE</code> stamps that transaction&apos;s XID
                directly into <code>t_xmax</code>.
              </p>
              <p>
                Every <code>INSERT</code> or <code>UPDATE</code> on a child table with a <code>FOREIGN KEY</code>{' '}
                implicitly acquires a <code>FOR KEY SHARE</code> lock on the referenced parent primary-key tuple so a
                concurrent <code>DELETE</code> cannot orphan the child before commit. If 80 worker connections
                concurrently insert orders for the same hot tenant/parent row, all 80 hold <code>FOR KEY SHARE</code>{' '}
                simultaneously: PostgreSQL creates 80 successive <code>MultiXactId</code>s inside{' '}
                <code>pg_multixact/offsets</code> and writes <code>1 + 2 + ... + 80 = 3,240</code> entries into{' '}
                <code>pg_multixact/members</code>! Under heavy hot-row FK or <code>FOR SHARE</code> contention, two
                distinct failures hit: first, backends thrash on <code>MultiXactOffsetSLRU</code> /{' '}
                <code>MultiXactMemberSLRU</code> LWLocks; second, member offsets race toward <code>2³¹</code> (~2.14B)
                while <code>MultiXactId</code> count is still tiny, forcing emergency anti-wraparound{' '}
                <code>autovacuum</code> across every table with unfrozen <code>relminmxid</code>.
              </p>
              <Callout kind="production" title="Staff MultiXact Monitoring &amp; Mitigation Playbook">
                <p>
                  Monitor both XID and MultiXact horizons together alongside live txid burn rate:
                  <br />
                  <code>SELECT datname, age(datfrozenxid) AS xid_age, mxid_age(datminmxid) AS mxid_age FROM pg_database ORDER BY 3 DESC;</code>
                  <br />
                  <code>SELECT relname, mxid_age(relminmxid) FROM pg_class WHERE relkind = &apos;r&apos; ORDER BY 2 DESC LIMIT 10;</code>
                  <br />
                  <code>SELECT pg_current_xact_id();</code> (or <code>txid_current()</code> on PG &lt; 13) +{' '}
                  <code>pg_stat_activity</code> for <code>wait_event LIKE &apos;MultiXact%&apos;</code>. Tune{' '}
                  <code>vacuum_multixact_freeze_min_age</code> (e.g. <code>500000</code>–<code>1000000</code> on hot
                  tables), lower <code>autovacuum_multixact_freeze_max_age</code> only with caution (lowering it triggers
                  anti-wraparound vacuums earlier), and eliminate hot single-row FK bottlenecks (shard hot parent rows
                  or drop redundant FKs on high-ingest telemetry tables).
                </p>
              </Callout>
            </>
          ),
        },
        {
          id: 'innodb-undo-log-mvcc',
          title: 'MySQL InnoDB MVCC: In-Place Clustered B+Tree & Undo Log Chains',
          subtitle:
            'InnoDB makes the exact opposite storage trade-off from PostgreSQL: overwrite the newest row in place and push old deltas into a Rollback Segment.',
          tag: 'InnoDB Internals',
          fragments: 1,
          takeaway:
            'InnoDB avoids heap bloat & secondary-index write amp via in-place updates + Undo Logs — but pays O(writes) on ABORT and suffers History List Length explosions when old ReadViews stay open.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <InnoDbUndoMvccSvg />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.48rem 0.68rem', overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.73rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1.5px solid var(--border-strong)', textAlign: 'left' }}>
                        <th style={{ padding: '0.28rem 0.42rem' }}>Dimension</th>
                        <th style={{ padding: '0.28rem 0.42rem', color: 'var(--accent)' }}>PostgreSQL (Append-Only Heap)</th>
                        <th style={{ padding: '0.28rem 0.42rem', color: 'var(--teal)' }}>MySQL InnoDB (In-Place Undo Log)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.3rem 0.42rem', fontWeight: 700 }}>Hot Read (Newest)</td>
                        <td style={{ padding: '0.3rem 0.42rem' }}>May traverse dead versions in heap until VACUUM</td>
                        <td style={{ padding: '0.3rem 0.42rem', color: 'var(--ok)', fontWeight: 600 }}>0 hops — always in-place in clustered B+Tree</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.3rem 0.42rem', fontWeight: 700 }}>Secondary Indexes</td>
                        <td style={{ padding: '0.3rem 0.42rem', color: 'var(--warn)' }}>Physical TID → write amp unless HOT fits on page</td>
                        <td style={{ padding: '0.3rem 0.42rem', color: 'var(--ok)', fontWeight: 600 }}>Logical Primary Key → 0 index updates if unindexed col</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.3rem 0.42rem', fontWeight: 700 }}>ABORT / Rollback</td>
                        <td style={{ padding: '0.3rem 0.42rem', color: 'var(--ok)', fontWeight: 600 }}>O(1) instant! Just flip 2 bits in pg_xact</td>
                        <td style={{ padding: '0.3rem 0.42rem', color: 'var(--danger)' }}>O(writes) — must synchronously replay undo log!</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.3rem 0.42rem', fontWeight: 700 }}>Long-Txn Cliff</td>
                        <td style={{ padding: '0.3rem 0.42rem' }}>Table/index bloat + 32-bit XID wraparound</td>
                        <td style={{ padding: '0.3rem 0.42rem' }}>Open <strong>ReadView</strong> stalls Purge → <strong>History List Length</strong> (unpurged undo txns) explodes!</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['InnoDB', 'DB_TRX_ID', 'DB_ROLL_PTR', 'Undo Log', 'ReadView', 'Purge Thread', 'History List Length'],
          notes: (
            <>
              <p>
                Notice how cleanly Chapter 4’s B+Tree architecture connects directly to Chapter 6’s MVCC internals!
                Because InnoDB tables are <strong>clustered B+Trees ordered by Primary Key</strong>, moving a row to a
                new physical address on every update would shatter the clustered index. Instead, InnoDB updates the row{' '}
                <strong>in place</strong>, writes the <em>before-image delta</em> into an <strong>Undo Log</strong>, and
                links the row to that undo record via its hidden 7-byte <code>DB_ROLL_PTR</code>.
              </p>
              <p>
                When a transaction opens a snapshot — an InnoDB <strong><code>ReadView</code></strong> (storing{' '}
                <code>m_up_limit_id</code>, <code>m_low_limit_id</code>, and active transaction list <code>m_ids</code>)
                — any row whose <code>DB_TRX_ID</code> is invisible causes the reader to walk <code>DB_ROLL_PTR</code>{' '}
                backward, applying undo deltas in RAM. The global metric <strong>History List Length (HLL)</strong>{' '}
                counts how many committed undo-log transaction segments are waiting to be reclaimed by the background
                Purge Thread; when HLL climbs into the millions due to a long-open ReadView, every query slows down!
              </p>
              <Callout kind="production" title="Real-World Validation: Uber’s 2016 Postgres-to-MySQL Postmortem">
                In July 2016, Uber Engineering published <em>"Why Uber Engineering Switched from Postgres to MySQL"</em>,
                citing MVCC Axis 4 as a primary pain point: on Uber’s heavily indexed trip tables, non-HOT{' '}
                <code>UPDATE</code>s in PostgreSQL had to append new physical <code>TID</code> pointers to{' '}
                <em>every</em> secondary index (causing heavy write amplification and replication WAL volume), whereas
                InnoDB’s logical Primary Key secondary indexes absorbed unindexed column updates with zero secondary
                index writes! (Note: PostgreSQL’s HOT and B+Tree deduplication in PG 13+ narrowed this gap for many
                workloads, but the fundamental physical-TID vs. logical-PK trade-off remains.)
              </Callout>
              <Callout kind="pitfall" title="Why Aborting a Huge Transaction Hurts in InnoDB (Unlike PostgreSQL)">
                In PostgreSQL, aborting a 10M-row <code>UPDATE</code> takes &lt;1 ms (flip 2 bits in{' '}
                <code>pg_xact</code>). In InnoDB, because those 10M rows were overwritten <em>in place</em> inside the
                clustered B+Tree, <code>ROLLBACK</code> must synchronously walk all 10M undo log records in reverse to
                restore old bytes — stalling the server for minutes!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-mvcc-internals',
          title: 'Retrieval Check: Diagnosing PostgreSQL vs. InnoDB MVCC Incidents',
          subtitle: 'Predict → Observe → Explain — apply MVCC storage axes to two classic 3 AM production pages.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="Incident A: An engineer opens BEGIN; SELECT ... in psql on a busy OLTP database, forgets to COMMIT, and goes to lunch for 6 hours. Incident B: A batch script runs UPDATE orders SET status='archived' on 10,000,000 rows, hits a constraint error on row 9,999,999, and issues ROLLBACK."
              prompt="How do PostgreSQL (Append-Only Heap) and MySQL InnoDB (In-Place Undo Log) behave in Incidents A and B?"
              options={[
                {
                  id: 'a',
                  label: 'Incident A causes 0 impact in both engines because MVCC readers never block writers; Incident B is O(1) in both.',
                  detail: 'Snapshots are free to keep open indefinitely.',
                },
                {
                  id: 'b',
                  label: 'Incident A pins PostgreSQL’s global xmin horizon (table/index dead-tuple bloat) and InnoDB’s oldest ReadView (History List Length explosion); Incident B is O(1) instant in PostgreSQL but O(N) slow undo replay in InnoDB.',
                  detail: 'Append-only vs. in-place undo storage directly dictates GC cliffs and rollback cost.',
                },
                {
                  id: 'c',
                  label: 'Incident A triggers immediate XID wraparound in InnoDB; Incident B is O(N) in PostgreSQL because VACUUM runs synchronously inside ROLLBACK.',
                  detail: 'PostgreSQL cleans dead tuples before returning from ROLLBACK.',
                },
                {
                  id: 'd',
                  label: 'Incident A stalls all concurrent writers behind shared S-locks in PostgreSQL; Incident B is O(1) in InnoDB by dropping the rollback segment.',
                  detail: 'Open transactions block OLTP writes in MVCC.',
                },
              ]}
              correctId="b"
              explanation="Even though MVCC readers never block writers with locks, an open snapshot pins the garbage-collection horizon in BOTH engines: PostgreSQL cannot VACUUM dead tuples newer than the pinned xmin (causing massive heap/index bloat), and InnoDB’s Purge Thread cannot reclaim rollback segments newer than the open ReadView (causing History List Length explosion). On Incident B, PostgreSQL’s append-only heap makes ROLLBACK O(1) (mark XID aborted in pg_xact; VACUUM cleans asynchronously), whereas InnoDB modified 10M rows in place and must synchronously apply 10M undo log records in reverse!"
            />
          ),
          terms: ['xmin Horizon', 'VACUUM Bloat', 'ReadView', 'History List Length', 'O(1) Rollback'],
          notes: (
            <>
              <p>
                Walk through both incidents across all four MVCC storage axes: in <strong>Incident A</strong>, neither
                engine blocks concurrent writers with read locks, yet keeping a snapshot open pins the garbage-collection
                watermark. PostgreSQL’s <code>VACUUM</code> cannot reclaim dead heap versions newer than the open{' '}
                <code>xmin</code> (bloating tables and indexes), while InnoDB’s Purge Thread cannot truncate rollback
                segments newer than the open <code>ReadView</code> (driving <strong>History List Length</strong> into the
                millions).
              </p>
              <p>
                In <strong>Incident B</strong>, PostgreSQL’s append-only heap makes <code>ROLLBACK</code>{' '}
                <code>O(1)</code> (just flip two commit-status bits in <code>pg_xact</code>), whereas InnoDB overwrote
                10 million clustered-index rows in place and must replay 10 million undo records backward before
                returning! Operational rule: always set <code>idle_in_transaction_session_timeout</code> and batch large
                updates.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'ssi-and-modern-concurrency',
      number: '6.2.3',
      title: 'Serializable Snapshot Isolation (SSI), Capstone Lab & Modern CC',
      depth: 'sota',
      summary:
        'How Cahill et al. (SIGMOD 2008) and PostgreSQL (Ports & Grittner VLDB 2012) achieved non-blocking true serializability via SSI, a worked 3-txn Read-Only Anomaly trace, the interactive MVCC/SSI Capstone Lab, and modern high-core & single-threaded engines (Silo, Cicada, Calvin, VoltDB/LMAX/kdb+).',
      prerequisites: [
        'Section 6.1.2: Snapshot Isolation, Adya G2 cycles & Write Skew',
        'Section 6.2.1–6.2.2: 2PL, OCC, and MVCC (t_xmin, t_xmax, xip[], t_ctid)',
      ],
      terms: [
        'Serializable Snapshot Isolation (SSI)',
        'SIREAD (Snapshot Isolation Read) Lock',
        'rw-Antidependency',
        'Dangerous Structure',
        'Read-Only Anomaly',
        'False-Positive Abort (SQLSTATE 40001)',
        'Silo (Epoch OCC)',
        'Cicada',
        'Deterministic Execution (Calvin)',
        'Single-Threaded Partitioned (VoltDB / LMAX / kdb+)',
      ],
      slides: [
        {
          id: 'ssi-cahill-ports-grittner',
          title: 'Serializable Snapshot Isolation (SSI): True Serializability Without Blocking',
          subtitle:
            'Cahill et al. (SIGMOD 2008) & Ports/Grittner (VLDB 2012 in PostgreSQL): keep full MVCC non-blocking reads, track rw-antidependencies via SIREAD locks, and abort dangerous structures.',
          tag: 'PostgreSQL SSI',
          fragments: 2,
          takeaway:
            'SSI detects two consecutive rw-antidependency edges (T1 --rw--> T2 --rw--> T3) using non-blocking Snapshot Isolation Read (SIREAD) locks — true serializability with zero reader-writer blocking.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <SsiDangerousStructureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.58rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      How SIREAD (Snapshot Isolation Read) Locks Work
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      • <strong><code>SIREAD</code></strong> (<em>Snapshot Isolation Read</em>) locks are{' '}
                      <em>non-blocking</em> metadata flags — writers never wait on them!<br />
                      • Track <strong><code>rw-antidependencies</code></strong> (<em>read-write anti-dependencies</em>:
                      <code>T1</code> read version <code>X</code> before concurrent <code>T2</code> overwrote it).<br />
                      • Retained even <em>after</em> a txn commits until all overlapping concurrent txns finish; escalates{' '}
                      <code>Tuple → Page → Relation</code> if shared memory fills.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.58rem 0.72rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      False Positives &amp; Mandatory 40001 Retries
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      • Flagging 2 consecutive <code>rw</code>-edges (without full global cycle search) + page escalation
                      yields occasional <strong>false-positive aborts</strong> (never false negatives!).<br />
                      • <strong>Rule:</strong> Every <code>SERIALIZABLE</code> client MUST retry idempotently on{' '}
                      <code>SQLSTATE 40001</code>.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Serializable Snapshot Isolation (SSI)', 'SIREAD (Snapshot Isolation Read) Lock', 'rw-Antidependency', 'Dangerous Structure', 'SQLSTATE 40001'],
          notes: (
            <>
              <p>
                Before 2008, database engineers faced a painful binary choice: accept Write Skew under fast Snapshot
                Isolation, or pay the heavy blocking and deadlock costs of Strict 2PL (with gap/predicate locks) for
                true <code>SERIALIZABLE</code> isolation.
              </p>
              <p>
                Building on Fekete et al.’s (ACM TODS 2005) graph-theoretic proof, <strong>Michael Cahill, Uwe Röhm, and
                Alan Fekete (ACM SIGMOD 2008)</strong> proved that under Snapshot Isolation, <em>every</em> cycle in the
                serialization graph MUST contain a <strong>dangerous structure</strong> of two adjacent{' '}
                <code>rw</code>-antidependency edges <code>T1 --rw--&gt; T2 --rw--&gt; T3</code> where{' '}
                <code>T3</code> commits first. Crucially, you do <em>not</em> need to store or search the full
                serialization graph — each transaction only tracks two flags (<code>in_conflict</code> and{' '}
                <code>out_conflict</code>)! If pivot <code>T2</code> is still uncommitted when the structure forms, SSI
                aborts <code>T2</code>; if <code>T2</code> already committed before <code>T1</code> finishes, SSI aborts{' '}
                <code>T1</code> instead.
              </p>
              <Callout kind="production" title="Read-Only Optimization in PostgreSQL SSI (Ports & Grittner, VLDB 2012)">
                PostgreSQL 9.1’s SSI implementation added a powerful optimization: transactions declared{' '}
                <code>BEGIN ISOLATION LEVEL SERIALIZABLE READ ONLY DEFERRABLE</code> wait briefly at startup for a
                "safe snapshot" with no concurrent dangerous writers, and then execute with{' '}
                <strong>zero <code>SIREAD</code> locks and zero risk of serialization abort</strong> — ideal for
                consistent backups (<code>pg_dump</code>) and long analytical reports!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Making Snapshot Isolation Serializable',
              authors: 'A. Fekete, D. Liarokapis, E. O’Neil, P. O’Neil, & D. Shasha',
              venue: 'ACM TODS',
              year: 2005,
            },
            {
              label: 'Serializable Isolation for Snapshot Databases',
              authors: 'M. J. Cahill, U. Röhm, & A. D. Fekete',
              venue: 'ACM SIGMOD',
              year: 2008,
            },
            {
              label: 'Serializable Snapshot Isolation in PostgreSQL',
              authors: 'D. R. K. Ports & K. Grittner',
              venue: 'PVLDB',
              year: 2012,
            },
          ],
        },
        {
          id: 'ssi-read-only-anomaly',
          title: 'Worked 3-Txn SSI Trace: The Read-Only Anomaly & Why 2 rw-Edges Suffice',
          subtitle:
            'Even a 100% read-only query can break Snapshot Isolation! Trace Fekete et al.’s famous 3-transaction anomaly and see why 1 rw-edge is safe while 2 consecutive edges are dangerous.',
          tag: 'Worked SSI Proof',
          fragments: 2,
          takeaway:
            'A single rw-antidependency (T2 --rw--> T1) is harmless (just means serial order T2; T1); two consecutive rw-edges (T3 --rw--> T2 --rw--> T1) can close a cycle even when T3 never writes a single byte!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <ReadOnlyAnomalySvg />
              <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.48rem 0.65rem', borderColor: 'var(--ok-border)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.18rem', fontSize: '0.78rem' }}>
                      Why 1 rw-Edge Alone Is Completely Safe
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Suppose only <code>T1</code> and <code>T2</code> ran (no <code>T3</code>). Edge{' '}
                      <code>T2 --rw--&gt; T1</code> simply places <code>T2</code> before <code>T1</code> in serial order{' '}
                      <code>T2 ; T1</code> — yielding <code>X=-$1, Y=$20</code>, 100% serializable!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.48rem 0.65rem', borderColor: 'var(--danger-border)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.18rem', fontSize: '0.78rem' }}>
                      Why 2 Consecutive rw-Edges Can Close a Cycle
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Read-only <code>T3</code> starts after <code>T1</code> commits (<code>T1 --wr--&gt; T3</code>) and
                      reads <code>X=0</code> before <code>T2</code> commits (<code>T3 --rw--&gt; T2</code>). That 2nd
                      consecutive <code>rw</code>-edge closes the cycle — SSI flags <code>T3 --rw--&gt; T2 --rw--&gt; T1</code>{' '}
                      and aborts <code>T2</code>!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Read-Only Anomaly', 'rw-Antidependency', 'Dangerous Structure', 'SSI'],
          notes: (
            <>
              <p>
                Many engineers mistakenly assume read-only transactions can never participate in a serialization anomaly
                under Snapshot Isolation because they read a consistent snapshot. Fekete, O’Neil, and O’Neil (SIGMOD
                Record 2004) disproved that myth with the exact 3-transaction <strong>Read-Only Anomaly</strong> shown on
                this slide!
              </p>
              <p>
                Why did Fekete et al. (ACM TODS 2005) prove that <em>every</em> cycle under Snapshot Isolation must
                contain <strong>two consecutive <code>rw</code>-edges</strong>? Because under Snapshot Isolation, any{' '}
                <code>ww</code> or <code>wr</code> edge <code>Ti → Tj</code> forces <code>commit(Ti) &lt; commit(Tj)</code>
                (in fact, <code>commit(Ti) &lt; start(Tj)</code> for <code>wr</code>). Only an <code>rw</code>-edge can
                point <em>backward</em> in commit time — and since a single <code>rw</code>-edge from a concurrent pair
                can only step back across one overlapping interval, you need at least two consecutive{' '}
                <code>rw</code>-edges to travel backward past a <code>wr</code>-edge and close a cycle!
              </p>
            </>
          ),
          references: [
            {
              label: 'A Read-Only Transaction Anomaly Under Snapshot Isolation',
              authors: 'A. Fekete, E. O’Neil, & P. O’Neil',
              venue: 'ACM SIGMOD Record',
              year: 2004,
            },
          ],
        },
        {
          id: 'mvcc-isolation-lab',
          title: 'Interactive Capstone Lab: Lost Update vs. Write Skew Under RC, SI & SSI',
          subtitle:
            'Now that you know MVCC headers (t_xmin/t_xmax/xip[]), First-Committer-Wins, SIREAD locks, and rw-cycles, toggle between Lost Update and Write Skew across all three isolation levels!',
          tag: 'Interactive Lab',
          takeaway:
            'Snapshot Isolation (FCW) stops same-row Lost Updates (40001) but lets disjoint-row Write Skew commit; only SSI tracks SIREAD + rw-cycles to stop both without blocking readers.',
          visual: <MvccIsolationLab />,
          terms: ['MVCC', 't_xmin / t_xmax', 'xip[]', 'First-Committer-Wins', 'SIREAD Lock', 'rw-Antidependency', 'SQLSTATE 40001'],
          notes: (
            <>
              <p>
                Use BOTH selectors at the top of the capstone lab — <strong>Scenario</strong> (Lost Update vs. Write
                Skew) and <strong>Isolation</strong> (Read Committed vs. Snapshot Isolation vs. SSI):
              </p>
              <ol>
                <li>
                  <strong>Scenario 1 — Lost Update (Same Row, <code>sku='GPU'</code>):</strong> Under Read Committed,{' '}
                  <code>T2</code>’s stale application literal overwrites <code>T1</code>’s decrement. Switch to{' '}
                  <strong>Snapshot Isolation</strong> — First-Committer-Wins immediately aborts <code>T2</code> at Step
                  6 with <code>SQLSTATE 40001</code> because <code>WriteSet(T1) ∩ WriteSet(T2) = {'{GPU}'} ≠ ∅</code>!
                </li>
                <li>
                  <strong>Scenario 2 — Write Skew (Disjoint Rows, <code>Alice</code> &amp; <code>Bob</code>):</strong>{' '}
                  Both Read Committed AND Snapshot Isolation commit 0 doctors on call because{' '}
                  <code>{'{Alice} ∩ {Bob} = ∅'}</code>! Switch to <strong>Serializable (SSI)</strong>: watch{' '}
                  <code>SIREAD</code> locks attach at Steps 2–3, <code>T2 --rw--&gt; T1</code> appear at Step 4,{' '}
                  <code>T1 --rw--&gt; T2</code> close the dangerous structure at Step 5, and PostgreSQL abort{' '}
                  <code>T2</code> at Step 7 with <code>SQLSTATE 40001</code> — keeping Bob on call!
                </li>
              </ol>
              <Callout kind="production" title="Mandatory Application Retry Loop">
                When <code>T2</code> receives <code>SQLSTATE 40001</code> (<code>serialization_failure</code>), the
                application catches it and retries <code>T2</code> cleanly from <code>BEGIN</code>. On retry,{' '}
                <code>T2</code> sees <code>Alice = false</code>, <code>COUNT(*) = 1</code>, and declines cleanly!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Serializable Snapshot Isolation in PostgreSQL',
              authors: 'Dan R. K. Ports & Kevin Grittner',
              venue: 'PVLDB',
              year: 2012,
            },
          ],
        },
        {
          id: 'modern-high-core-cc',
          title: 'Modern High-Core & Single-Threaded Lock-Free Engines',
          subtitle:
            'At 64–1,000 cores, centralized lock tables & global XID counters become the #1 scalability wall (Yu et al., VLDB 2014) — while HFT engines take the opposite extreme: 1 pinned thread!',
          tag: 'State of the Art',
          fragments: 3,
          takeaway:
            'High-core engines avoid global cache-line contention via epoch OCC (Silo), decentralized MVCC (Cicada), or pre-ordered Deterministic CC (Calvin) — while VoltDB/H-Store, LMAX & kdb+ eliminate locks entirely via single-threaded partitioned execution.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.52rem' }}>
              <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.78rem', padding: '0.42rem 0.65rem' }}>
                <div>
                  <strong>The Multicore Wall:</strong> Classic 2PL/MVCC mutates shared lock buckets or global{' '}
                  <code>next_xid</code> counters even on reads — triggering{' '}
                  <strong>MESI (CPU cache-coherence protocol) invalidation storms</strong> across CPU sockets!
                </div>
              </div>

              <div className="lab-grid-2" style={{ gap: '0.52rem' }}>
                <Fragment index={0} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', padding: '0.5rem 0.65rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.15rem', fontSize: '0.79rem' }}>
                      1. Silo (Tu et al., SOSP 2013) — Epoch In-Memory OCC
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      <li><strong>Zero shared writes on reads</strong> — no lock table, no global XID counter!</li>
                      <li>40 ms Epoch + per-tuple 64-bit <strong>Transaction-ID version word</strong> (<em>not</em> PG’s physical Tuple ID!).</li>
                      <li>~700K+ <strong>TPC-C</strong> (Online Transaction Processing [OLTP] benchmark) txns/sec on 32 cores.</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', padding: '0.5rem 0.65rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.15rem', fontSize: '0.79rem' }}>
                      2. Cicada (Lim et al., SIGMOD 2017) — Optimistic MVCC
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      <li>Loosely synchronized per-core clocks eliminate global timestamp bottlenecks.</li>
                      <li>Thread-local version pools &amp; inlined latest version for L1/L2 cache locality.</li>
                      <li>Contention-aware adaptive backoff prevents OCC livelock on hot keys!</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', padding: '0.5rem 0.65rem', borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.15rem', fontSize: '0.79rem' }}>
                      3. Calvin (SIGMOD 2012) — Deterministic Execution
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      <li>Consensus log fixes global txn order <em>before</em> execution starts.</li>
                      <li>Zero distributed <strong>2PC</strong> (Two-Phase Commit, Ch 10) locks &amp; zero deadlocks!</li>
                      <li>Needs read/write keys upfront (or a <strong>reconnaissance</strong> pre-read key-discovery pass).</li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={3} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', padding: '0.5rem 0.65rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.15rem', fontSize: '0.79rem' }}>
                      4. Single-Threaded Partitioned (VoltDB/H-Store, LMAX, kdb+)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      <li><strong>High-Frequency Trading (HFT) / ultra-low-latency extreme:</strong> 1 pinned CPU core owns 1 in-memory partition!</li>
                      <li>Executes in L1/L2 cache with <code>isolcpus</code>, <code>nohz_full</code> &amp; <code>mlockall()</code> → <strong>0 locks, 0 jitter</strong>!</li>
                      <li>Decouple <code>fsync()</code> via an async <code>O_DIRECT</code> ring-buffer logger off the hot thread!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Silo', 'Epoch-Based OCC', 'Cicada', 'Deterministic Execution', 'Calvin', 'VoltDB / H-Store', 'LMAX Disruptor', 'kdb+', 'MESI Cache Coherence', 'isolcpus', 'mlockall'],
          notes: (
            <>
              <p>
                In <em>"Staring into the Abyss"</em> (PVLDB 2014), Xiangyao Yu et al. scaled seven concurrency control
                algorithms on a 1,000-core simulator and uncovered a hardware reality: at high core counts, engines don’t
                bottleneck on logical row conflicts — they bottleneck on <strong>centralized metadata</strong>{' '}
                (lock-table latches, global timestamp counters, and CPU <strong>MESI cache-coherence</strong> invalidation
                traffic bouncing hot cache lines across sockets).
              </p>
              <p>
                <strong>Terminology Note (TID Disambiguation):</strong> In Chapters 3–4 and the PostgreSQL MVCC section,{' '}
                <code>TID</code> means physical <em>Tuple ID</em> <code>(block, offset)</code>. In Silo (Tu et al., SOSP
                2013), <code>TID</code> means a 64-bit <em>Transaction ID / version word</em> stored inline inside each
                record header (encoding the 40 ms epoch + commit sequence + lock bit).
              </p>
              <Callout kind="production" title="HFT & Financial Exchanges: Linux Core Pinning & Async O_DIRECT Ring Logging">
                Stonebraker et al. (VLDB 2007, <em>"The End of an Architectural Era"</em> / <strong>H-Store</strong>,
                commercialized as <strong>VoltDB</strong>) measured that ~90% of CPU cycles in a classic disk-oriented
                OLTP engine go to buffer-pool latching, locking, and logging — not actual work! When data fits in RAM and
                transactions are short, partition-local stored procedures (like an exchange matching engine in{' '}
                <strong>LMAX Disruptor</strong> or tick-analytics in <strong>kdb+</strong>) run a{' '}
                <strong>single pinned thread per partition</strong> — paired with strict Linux real-time OS hygiene:
                <ul>
                  <li>
                    <strong><code>isolcpus</code> + <code>nohz_full</code>:</strong> Carves dedicated physical cores out
                    of the Linux CFS scheduler and suppresses periodic 250–1000 Hz kernel timer tick interrupts so the
                    hot matching thread is never preempted mid-order.
                  </li>
                  <li>
                    <strong><code>mlockall(MCL_CURRENT | MCL_FUTURE)</code>:</strong> Pins all engine heap and ring
                    buffers in physical DRAM, guaranteeing zero major page faults or swap-in stalls.
                  </li>
                  <li>
                    <strong>Async <code>O_DIRECT</code> Ring-Buffer Logger:</strong> Never call synchronous{' '}
                    <code>fsync()</code> on the pinned matching thread! Instead, the hot thread writes serialized
                    command/WAL events into a lock-free single-producer/single-consumer (SPSC) memory ring buffer (and
                    replicates over RDMA/UDP multicast), while a dedicated background logger core drains batches via{' '}
                    <code>O_DIRECT</code> + <code>fdatasync()</code> (or NVMe CMB/NVDIMM) off the critical path.
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The End of an Architectural Era (It’s Time for a Complete Rewrite)',
              authors: 'M. Stonebraker, S. Madden, D. J. Abadi, S. Harizopoulos, N. Hachem, & P. Helland',
              venue: 'VLDB',
              year: 2007,
              note: 'Introduced H-Store / VoltDB’s single-threaded partitioned lock-free execution model.',
            },
            {
              label: 'Calvin: Fast Distributed Transactions for Partitioned Database Systems',
              authors: 'A. Thomson, T. Diamond, S.-C. Weng, K. Ren, P. Shao, & D. J. Abadi',
              venue: 'ACM SIGMOD',
              year: 2012,
            },
            {
              label: 'Speedy Transactions in Multicore In-Memory Databases',
              authors: 'S. Tu, W. Zheng, E. Kohler, B. Liskov, & S. Madden',
              venue: 'ACM SOSP',
              year: 2013,
            },
            {
              label: 'Staring into the Abyss: An Evaluation of Concurrency Control with One Thousand Cores',
              authors: 'X. Yu, G. Bezerra, A. Pavlo, S. Devadas, & M. Stonebraker',
              venue: 'PVLDB',
              year: 2014,
            },
            {
              label: 'Cicada: Dependably Fast Multi-Core In-Memory Transactions',
              authors: 'H. Lim, M. Kaminsky, & D. G. Andersen',
              venue: 'ACM SIGMOD',
              year: 2017,
            },
          ],
        },
        {
          id: 'protocol-selection-decision-matrix',
          title: 'Production Trade-Off Matrix: Choosing the Right Concurrency Control',
          subtitle:
            'Synthesize Chapter 6 into a Staff-level engineering cheat sheet for designing transactional workloads.',
          tag: 'Engineering Synthesis',
          fragments: 2,
          takeaway:
            'No single protocol dominates every workload: MVCC+SSI wins mixed read/write serializability, Strict 2PL wins extreme hot-key contention, single-threaded engines win HFT, and short txns protect every engine.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.52rem' }}>
              <div className="panel-box" style={{ padding: '0.5rem 0.68rem', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.74rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid var(--border-strong)', textAlign: 'left' }}>
                      <th style={{ padding: '0.35rem 0.42rem' }}>Protocol</th>
                      <th style={{ padding: '0.35rem 0.42rem' }}>Readers Block?</th>
                      <th style={{ padding: '0.35rem 0.42rem' }}>Deadlocks?</th>
                      <th style={{ padding: '0.35rem 0.42rem' }}>Hot-Key Behavior</th>
                      <th style={{ padding: '0.35rem 0.42rem' }}>Write Skew Safe?</th>
                      <th style={{ padding: '0.35rem 0.42rem' }}>Production Examples</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.36rem 0.42rem', fontWeight: 700 }}>Strict 2PL</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--danger)' }}>Yes (S vs X)</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--warn)' }}>Yes (detect/prevent)</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--ok)', fontWeight: 600 }}>Queues cleanly</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--ok)', fontWeight: 700 }}>Yes (w/ gap locks)</td>
                      <td style={{ padding: '0.36rem 0.42rem' }}>InnoDB SERIALIZABLE, IBM DB2</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.36rem 0.42rem', fontWeight: 700 }}>OCC / Silo</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--ok)' }}>No</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--ok)' }}>None</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--danger)', fontWeight: 600 }}>Abort storms</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--ok)', fontWeight: 700 }}>Yes</td>
                      <td style={{ padding: '0.36rem 0.42rem' }}>Silo, FoundationDB, TiKV opt</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.36rem 0.42rem', fontWeight: 700 }}>MVCC (SI)</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--ok)' }}>No</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--warn)' }}>WW locks only</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--warn)' }}>40001 on WW</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--danger)', fontWeight: 700 }}>NO (Allows!)</td>
                      <td style={{ padding: '0.36rem 0.42rem' }}>PG REPEATABLE READ, Oracle</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.36rem 0.42rem', fontWeight: 700, color: 'var(--purple)' }}>MVCC + SSI</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--ok)' }}>No</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--warn)' }}>WW locks only</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--warn)' }}>40001 retries</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--ok)', fontWeight: 700 }}>Yes (Zero block)</td>
                      <td style={{ padding: '0.36rem 0.42rem' }}>PostgreSQL SERIALIZABLE, Berkeley DB*</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.36rem 0.42rem', fontWeight: 700, color: 'var(--teal)' }}>1-Thread Partition</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--ok)' }}>Serial in RAM</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--ok)' }}>None</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--ok)', fontWeight: 600 }}>Zero aborts!</td>
                      <td style={{ padding: '0.36rem 0.42rem', color: 'var(--ok)', fontWeight: 700 }}>Yes (Serial)</td>
                      <td style={{ padding: '0.36rem 0.42rem' }}>VoltDB / H-Store, LMAX, kdb+</td>
                    </tr>
                  </tbody>
                </table>
                <div style={{ fontSize: '0.69rem', color: 'var(--text-muted)', marginTop: '0.28rem' }}>
                  * Note: Distributed <strong>CockroachDB</strong> achieves <code>SERIALIZABLE</code> via MVCC + Write
                  Intents + HLC Timestamp Cache + Read Refresh (<em>not</em> Cahill/PostgreSQL SSI — covered in Chapter 10!).
                </div>
              </div>

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.65rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem', fontSize: '0.78rem' }}>
                      Rule 1: Protect Invariants
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Multi-row invariants under <code>RC</code> or <code>SI</code> need explicit{' '}
                      <code>SELECT ... FOR UPDATE</code>, <code>UNIQUE</code> constraints, or <code>SERIALIZABLE</code>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.65rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.2rem', fontSize: '0.78rem' }}>
                      Rule 2: Respect Hot Rows
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Under extreme single-row contention, pessimistic row locks (<code>FOR UPDATE</code>) beat OCC/SSI
                      retry storms — or shard the counter!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.65rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.2rem', fontSize: '0.78rem' }}>
                      Rule 3: Never Hold Txns Open
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Never call external HTTP APIs inside <code>BEGIN ... COMMIT</code> — long txns pin MVCC GC
                      horizons, hold row locks, and trigger DDL lock convoys!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Strict 2PL', 'OCC', 'MVCC', 'SSI', 'SELECT FOR UPDATE'],
          notes: (
            <>
              <p>
                Read this matrix as an architectural decision tree: for general-purpose OLTP with mixed reads, reports, and
                strict multi-row invariants, <strong>MVCC + SSI</strong> wins because readers never block writers and
                Write Skew is eliminated (just pair it with a <code>SQLSTATE 40001</code> retry loop). When extreme
                single-row contention causes <code>40001</code> or OCC abort storms, switch that hot path to{' '}
                <strong>pessimistic row locks</strong> (<code>SELECT ... FOR UPDATE</code> / Strict 2PL) or shard the hot
                key; when workloads fit in RAM on partitioned cores (e.g., matching engines),{' '}
                <strong>single-threaded execution</strong> removes locking altogether. Across every protocol, keeping
                transactions short is the universal multiplier.
              </p>
              <p>
                With concurrency control mastered, one giant half of ACID remains unsolved: what happens when the power
                cord is yanked right after <code>COMMIT</code> (while dirty buffer-pool pages are still only in RAM) or
                mid-transaction (when half-written uncommitted pages were already flushed to disk)?{' '}
                <strong>Chapter 7 (Write-Ahead Logging, Crash Recovery &amp; ARIES)</strong> solves Atomicity and
                Durability completely!
              </p>
            </>
          ),
        },
        {
          id: 'live-3am-mvcc-lock-triage',
          title: 'Live 3 AM Triage: PostgreSQL & MySQL InnoDB Lock / MVCC Observability',
          subtitle:
            'Exact SQL diagnostics to catch DDL lock convoys, SubTransSLRU stalls, XID wraparound danger, and InnoDB History List Length explosions in real time.',
          tag: 'Live SRE Playbook',
          fragments: 1,
          takeaway:
            'In PostgreSQL, pair pg_stat_activity + pg_locks/pg_blocking_pids() + age(datfrozenxid); in MySQL InnoDB, inspect SHOW ENGINE INNODB STATUS\\G (History list length) and performance_schema.data_lock_waits.',
          visual: (
            <div className="lab-grid-2" style={{ gap: '0.6rem' }}>
              <Fragment index={0} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)', padding: '0.55rem 0.7rem', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.8rem', marginBottom: '0.28rem' }}>
                    1. PostgreSQL Live Lock &amp; Vacuum Triage
                  </div>
                  <div className="mono" style={{ fontSize: '0.69rem', background: 'var(--bg-code)', padding: '0.42rem 0.52rem', borderRadius: 5, lineHeight: 1.48 }}>
                    <div><strong style={{ color: 'var(--danger)' }}>-- Blocking trees, DDL convoys &amp; SubtransSLRU waits</strong></div>
                    <div>SELECT pid, wait_event_type, wait_event,</div>
                    <div>&nbsp;&nbsp;pg_blocking_pids(pid) AS blockers,</div>
                    <div>&nbsp;&nbsp;now() - xact_start AS age, left(query, 60)</div>
                    <div>FROM pg_stat_activity WHERE state != &apos;idle&apos; ORDER BY age DESC;</div>
                    <div style={{ marginTop: '0.2rem' }}><strong style={{ color: 'var(--warn)' }}>-- Un-granted locks &amp; XID wraparound / bloat backlog</strong></div>
                    <div>SELECT pid, relation::regclass, mode, granted FROM pg_locks WHERE NOT granted;</div>
                    <div>SELECT datname, age(datfrozenxid) AS xid_age, mxid_age(datminmxid) AS mxid_age FROM pg_database ORDER BY 2 DESC;</div>
                    <div>SELECT relname, n_dead_tup, last_autovacuum FROM pg_stat_user_tables ORDER BY 2 DESC LIMIT 10;</div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)', padding: '0.55rem 0.7rem', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)', fontSize: '0.8rem', marginBottom: '0.28rem' }}>
                    2. MySQL InnoDB Live Undo &amp; Lock Triage
                  </div>
                  <div className="mono" style={{ fontSize: '0.69rem', background: 'var(--bg-code)', padding: '0.42rem 0.52rem', borderRadius: 5, lineHeight: 1.48 }}>
                    <div><strong style={{ color: 'var(--teal)' }}>-- Check History list length (unpurged undo), Modified db pages &amp; Deadlocks</strong></div>
                    <div>SHOW ENGINE INNODB STATUS\G</div>
                    <div style={{ marginTop: '0.2rem' }}><strong style={{ color: 'var(--warn)' }}>-- Live row/gap lock contention (MySQL 8.0+)</strong></div>
                    <div>SELECT requesting_engine_transaction_id AS waiter,</div>
                    <div>&nbsp;&nbsp;blocking_engine_transaction_id AS blocker</div>
                    <div>FROM performance_schema.data_lock_waits;</div>
                    <div>SELECT engine_transaction_id, object_name, lock_type, lock_mode, lock_status</div>
                    <div>FROM performance_schema.data_locks LIMIT 20;</div>
                    <div style={{ marginTop: '0.2rem' }}><strong style={{ color: 'var(--danger)' }}>-- Long-open ReadViews pinning Purge</strong></div>
                    <div>SELECT trx_id, trx_started, trx_rows_locked FROM information_schema.innodb_trx ORDER BY trx_started;</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['pg_stat_activity', 'pg_locks', 'pg_blocking_pids', 'age(datfrozenxid)', 'SHOW ENGINE INNODB STATUS', 'data_lock_waits'],
          notes: (
            <>
              <p>
                At 3 AM during a latency or connection-pool storm, these queries immediately isolate the root cause:
              </p>
              <ul>
                <li>
                  In PostgreSQL, <code>wait_event = &apos;SubtransSLRU&apos;</code> alongside an old <code>xact_start</code>{' '}
                  exposes a <code>SAVEPOINT</code> storm; <code>pg_blocking_pids(pid)</code> pinpoints the single idle
                  session or long query blocking an <code>ALTER TABLE</code> lock convoy; and{' '}
                  <code>age(datfrozenxid) &gt; 1,500,000,000</code> warns of impending XID wraparound shutdown.
                </li>
                <li>
                  In MySQL InnoDB, rising <code>History list length</code> in <code>SHOW ENGINE INNODB STATUS\G</code>{' '}
                  alongside an old row in <code>information_schema.innodb_trx</code> proves an open <code>ReadView</code>{' '}
                  is stalling background Undo Purge, while <code>performance_schema.data_locks</code> reveals exact
                  Record vs. Gap (<code>LOCK_REC_NOT_GAP</code> vs. <code>LOCK_GAP</code>) conflicts.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-sota-ssi',
          title: 'Retrieval Check: Debugging Unexpected 40001 Aborts Under PostgreSQL SSI',
          subtitle: 'Predict → Observe → Explain — diagnose a real production PostgreSQL SERIALIZABLE mystery.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="You switch a PostgreSQL billing service to ISOLATION LEVEL SERIALIZABLE (SSI). In staging, two concurrent transactions update COMPLETELY UNRELATED customers (cust_id=101 and cust_id=102) whose rows happen to live on the same 8 KiB heap page. Occasionally, one transaction fails with: ERROR: could not serialize access due to read/write dependencies among transactions (SQLSTATE 40001)."
              prompt="Why did PostgreSQL abort two logically unrelated transactions, and what is the correct production fix?"
              options={[
                {
                  id: 'a',
                  label: 'PostgreSQL SSI has a B+Tree latch corruption bug; immediately revert to READ COMMITTED',
                  detail: 'Two unrelated rows should never conflict under SERIALIZABLE.',
                },
                {
                  id: 'b',
                  label: 'SSI uses conservative 2-edge detection and escalates SIREAD predicate locks to page/relation granularity — producing false-positive aborts; the app MUST retry on SQLSTATE 40001',
                  detail: 'Optionally tune max_pred_locks_per_transaction to reduce page-level promotion.',
                },
                {
                  id: 'c',
                  label: 'SIREAD locks are exclusive blocking locks that deadlocked; decrease deadlock_timeout',
                  detail: 'Both transactions waited on each other’s SIREAD locks.',
                },
                {
                  id: 'd',
                  label: 'Autovacuum froze one of the rows mid-query, triggering 32-bit XID wraparound',
                  detail: 'VACUUM FREEZE aborts active serializable transactions.',
                },
              ]}
              correctId="b"
              explanation="PostgreSQL SSI guarantees zero false negatives (never allows a non-serializable schedule) by allowing occasional false positives — caused by both its 2-edge dangerous-structure heuristic and SIREAD predicate lock escalation from tuple to 8 KiB page (or relation) granularity when memory thresholds are hit. SIREAD locks never block writers (so it is not a deadlock). Every SERIALIZABLE application MUST implement an idempotent retry loop for SQLSTATE 40001."
            />
          ),
          terms: ['SSI', 'SIREAD Lock', 'False-Positive Abort', 'SQLSTATE 40001', 'Lock Escalation'],
          notes: (
            <>
              <p>
                Walk through why unrelated customers on the same 8 KiB heap page can collide under PostgreSQL{' '}
                <code>SERIALIZABLE</code>: to keep predicate-lock memory bounded, PostgreSQL promotes tuple-level{' '}
                <code>SIREAD</code> locks to <strong>page granularity</strong> when a transaction or shared-memory table
                crosses its threshold (<code>max_pred_locks_per_transaction</code> / <code>max_pred_locks_per_page</code>).
                Once both <code>cust_id=101</code> and <code>cust_id=102</code> share that page-level <code>SIREAD</code>{' '}
                lock, SSI conservatively sees an apparent <code>rw</code>-cycle and aborts one transaction with{' '}
                <code>SQLSTATE 40001</code>.
              </p>
              <p>
                Crucially, <code>SIREAD</code> locks never block writers (ruling out Option C), and SSI trades occasional{' '}
                <strong>false positives</strong> to guarantee <strong>zero false negatives</strong>. Testing your
                application&apos;s idempotent <code>40001</code> retry middleware under synthetic fault injection before
                shipping is a Staff-level best practice.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
