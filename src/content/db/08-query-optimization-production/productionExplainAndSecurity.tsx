import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';

/* =========================
   Inline SVG Diagrams (8.2)
   ========================= */

function ScanSelectionCrossoverSvg() {
  return (
    <svg
      viewBox="0 0 800 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="I/O cost crossover graph comparing Index Scan, Bitmap Heap Scan, and Sequential Scan across query selectivity from 0.01 percent to 50 percent"
    >
      {/* Frame */}
      <rect x="8" y="8" width="784" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="400" y="29" textAnchor="middle" fontSize="12" fontWeight="750" fill="var(--text)">
        Scan Selection Crossover: I/O Cost vs. Fraction of Table Returned (Unclustered Table)
      </text>

      {/* Axes */}
      <line x1="78" y1="176" x2="510" y2="176" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="78" y1="48" x2="78" y2="176" stroke="var(--text-muted)" strokeWidth="1.6" />

      {/* Y-axis label */}
      <text x="26" y="114" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--text-muted)" transform="rotate(-90 26 114)">
        Total I/O Cost
      </text>

      {/* X-axis ticks */}
      <text x="84" y="191" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)" className="mono">0.01%</text>
      <text x="160" y="191" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)" className="mono">1%</text>
      <text x="260" y="191" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)" className="mono">5%</text>
      <text x="360" y="191" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)" className="mono">15%</text>
      <text x="486" y="191" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)" className="mono">50%+</text>
      <text x="294" y="207" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--text-muted)">
        Query Selectivity (% of Table Rows Matching Predicate)
      </text>

      {/* Shaded winning zones */}
      <rect x="79" y="50" width="76" height="125" fill="var(--ok-soft)" opacity="0.45" />
      <rect x="155" y="50" width="143" height="125" fill="var(--purple-soft)" opacity="0.4" />
      <rect x="298" y="50" width="210" height="125" fill="var(--accent-soft)" opacity="0.38" />

      {/* Zone labels */}
      <text x="117" y="64" textAnchor="middle" fontSize="8.4" fontWeight="750" fill="var(--ok)">Index</text>
      <text x="226" y="64" textAnchor="middle" fontSize="8.4" fontWeight="750" fill="var(--purple)">Bitmap Heap</text>
      <text x="415" y="76" textAnchor="middle" fontSize="8.4" fontWeight="750" fill="var(--accent)">Seq Scan Wins!</text>

      {/* Curve 1: Seq Scan (flat horizontal line) */}
      <line x1="78" y1="112" x2="508" y2="112" stroke="var(--accent)" strokeWidth="2.6" />
      <text x="448" y="105" textAnchor="middle" fontSize="9.2" fontWeight="750" fill="var(--accent)">
        Seq Scan (flat!)
      </text>

      {/* Curve 2: Index Scan (steep linear random I/O) */}
      <path d="M 78 172 L 155 142 L 240 100 L 315 54" fill="none" stroke="var(--danger)" strokeWidth="2.6" />
      <text x="322" y="58" textAnchor="start" fontSize="9" fontWeight="750" fill="var(--danger)">
        Index Scan (random I/O!)
      </text>

      {/* Curve 3: Bitmap Heap Scan (passes directly through crossover (298, 112)) */}
      <path d="M 78 164 Q 180 132, 298 112 T 508 94" fill="none" stroke="var(--purple)" strokeWidth="2.4" strokeDasharray="6 3" />
      <text x="418" y="88" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        Bitmap Heap Scan
      </text>

      {/* Crossover dots */}
      <circle cx="155" cy="142" r="4.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <circle cx="298" cy="112" r="4.5" fill="var(--accent)" stroke="var(--bg-elevated)" strokeWidth="1.5" />

      {/* Right legend / mechanics panel */}
      <rect x="530" y="48" width="246" height="154" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="544" y="68" fontSize="10" fontWeight="750" fill="var(--text)">
        Why Index Scan Loses Past ~5–15%
      </text>

      <text x="544" y="88" fontSize="8.7" fill="var(--text-secondary)">
        • <tspan fontWeight="700" fill="var(--danger)">Index Scan:</tspan> Follows TID (Tuple ID)
      </text>
      <text x="552" y="101" fontSize="8.4" fill="var(--text-muted)">
        in key order → random 8 KiB seeks &amp;
      </text>
      <text x="552" y="113" fontSize="8.4" fill="var(--text-muted)">
        re-reads the SAME heap page 5–20×!
      </text>

      <text x="544" y="133" fontSize="8.7" fill="var(--text-secondary)">
        • <tspan fontWeight="700" fill="var(--purple)">Bitmap Heap:</tspan> Collects TIDs, sorts
      </text>
      <text x="552" y="146" fontSize="8.4" fill="var(--text-muted)">
        by page_id → each page read ≤ 1×!
      </text>

      <text x="544" y="166" fontSize="8.7" fill="var(--text-secondary)">
        • <tspan fontWeight="700" fill="var(--accent)">Seq Scan:</tspan> At 10% rows (80/pg),
      </text>
      <text x="552" y="179" fontSize="8.4" fill="var(--text-muted)">
        1−0.9⁸⁰ = 99.98% of pages match!
      </text>
      <text x="552" y="192" fontSize="8.4" fill="var(--ok)" fontWeight="650">
        Skip index &amp; stream contiguous I/O!
      </text>
    </svg>
  );
}

function AdaptiveQueryExecutionSvg() {
  return (
    <svg
      viewBox="0 0 800 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Adaptive Query Execution switching mid-flight from Nested Loop to Hash Join once runtime row counter exceeds threshold"
    >
      {/* Top: Static Plan */}
      <rect x="10" y="8" width="780" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="26" y="29" fontSize="10.8" fontWeight="750" fill="var(--danger)">
        Static Compile-Time Execution (Traditional DBMS)
      </text>
      <rect x="26" y="38" width="160" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="106" y="56" textAnchor="middle" fontSize="9" fill="var(--text)" className="mono">Compile: Est=100</text>
      <line x1="186" y1="52" x2="220" y2="52" stroke="var(--danger)" strokeWidth="1.8" />
      <polygon points="222,52 215,48 215,56" fill="var(--danger)" />

      <rect x="224" y="38" width="210" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="329" y="56" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)" className="mono">Locked: Index Nested Loop</text>
      <line x1="434" y1="52" x2="468" y2="52" stroke="var(--danger)" strokeWidth="1.8" />
      <polygon points="470,52 463,48 463,56" fill="var(--danger)" />

      <rect x="472" y="38" width="302" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="623" y="56" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        Runtime hits 100,000 rows → Stuck for 1,460 ms!
      </text>

      {/* Bottom: Adaptive Query Execution */}
      <rect x="10" y="88" width="780" height="110" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="26" y="109" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        Adaptive Query Execution (AQE — SQL Server Adaptive Join / Spark 3.x / Oracle 12c+)
      </text>

      {/* Step 1: Buffer / Collect */}
      <rect x="26" y="122" width="184" height="62" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="118" y="142" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--accent)">
        1. Runtime Collector
      </text>
      <text x="118" y="158" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)" className="mono">
        Buffers outer input up to
      </text>
      <text x="118" y="172" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)" className="mono">
        threshold T (e.g. 500 rows)
      </text>

      {/* Arrow to decision diamond */}
      <line x1="210" y1="153" x2="250" y2="153" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="252,153 245,149 245,157" fill="var(--accent)" />

      {/* Step 2: Decision */}
      <rect x="254" y="126" width="154" height="54" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="331" y="147" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--purple)">
        2. Mid-Flight Check
      </text>
      <text x="331" y="166" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)" className="mono">
        actual_rows &lt; T ?
      </text>

      {/* Upper Branch: YES */}
      <path d="M 408 140 L 456 126" stroke="var(--ok)" strokeWidth="1.8" />
      <polygon points="458,125 450,124 452,131" fill="var(--ok)" />
      <rect x="460" y="114" width="314" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="617" y="133" textAnchor="middle" fontSize="8.9" fontWeight="650" fill="var(--ok)" className="mono">
        YES (&lt;500): Run Index Nested Loop (14 ms!)
      </text>

      {/* Lower Branch: NO -> Switch! */}
      <path d="M 408 166 L 456 174" stroke="var(--teal)" strokeWidth="2.2" />
      <polygon points="458,174 451,170 450,177" fill="var(--teal)" />
      <rect x="460" y="156" width="314" height="32" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="617" y="176" textAnchor="middle" fontSize="9" fontWeight="750" fill="var(--teal)" className="mono">
        NO (≥500): SWITCH → Hash / Broadcast Join (48 ms!)
      </text>
    </svg>
  );
}

function PgBouncerPoolingSvg() {
  return (
    <svg
      viewBox="0 0 800 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between 5000 direct app connections exhausting PostgreSQL RAM and ProcArray snapshot locks versus PgBouncer Transaction Pooling multiplexing onto 64 backend processes"
    >
      {/* Left: Direct Connections */}
      <rect x="10" y="8" width="376" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="198" y="29" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--danger)">
        Direct App Connections (Process-Per-Conn)
      </text>

      <rect x="28" y="44" width="118" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="87" y="66" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        500 Microservices
      </text>
      <text x="87" y="84" textAnchor="middle" fontSize="8.8" fill="var(--danger)" className="mono" fontWeight="700">
        5,000 TCP conns
      </text>
      <text x="87" y="102" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        (95% idle in pool)
      </text>

      <line x1="146" y1="80" x2="196" y2="80" stroke="var(--danger)" strokeWidth="2.4" />
      <polygon points="198,80 191,76 191,84" fill="var(--danger)" />

      <rect x="200" y="44" width="168" height="72" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="284" y="63" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--danger)">
        5,000 OS Processes!
      </text>
      <text x="284" y="80" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)" className="mono">
        ~25–50 GB backend RAM
      </text>
      <text x="284" y="96" textAnchor="middle" fontSize="8.4" fill="var(--danger)" className="mono" fontWeight="700">
        ProcArray O(N) snapshots!
      </text>
      <text x="284" y="110" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Context-switch thrashing
      </text>

      <text x="198" y="142" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--danger)">
        Every MVCC snapshot scans all 5,000 ProcArray backend slots!
      </text>
      <text x="198" y="160" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Throughput collapses well before CPU reaches 100% due to
      </text>
      <text x="198" y="175" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        cache-line bouncing, spinlock contention &amp; TLB shootdowns.
      </text>

      {/* Right: PgBouncer Transaction Pooling */}
      <rect x="414" y="8" width="376" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="602" y="29" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--ok)">
        PgBouncer Transaction Pooling
      </text>

      <rect x="428" y="46" width="96" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="476" y="70" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">5,000 Clients</text>
      <text x="476" y="88" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)" className="mono">~2 KiB/sock</text>

      <line x1="524" y1="80" x2="548" y2="80" stroke="var(--accent)" strokeWidth="1.8" />
      <polygon points="550,80 543,76 543,84" fill="var(--accent)" />

      <rect x="552" y="44" width="104" height="72" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="604" y="66" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--accent)">PgBouncer</text>
      <text x="604" y="83" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)" className="mono">Event Loop</text>
      <text x="604" y="99" textAnchor="middle" fontSize="8" fill="var(--accent)" fontWeight="650">Per-Txn Mux</text>

      <line x1="656" y1="80" x2="680" y2="80" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="682,80 675,76 675,84" fill="var(--ok)" />

      <rect x="684" y="46" width="94" height="68" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="731" y="68" textAnchor="middle" fontSize="9.3" fontWeight="750" fill="var(--ok)">64 Backends</text>
      <text x="731" y="86" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)" className="mono">2–4× Cores</text>
      <text x="731" y="102" textAnchor="middle" fontSize="8" fill="var(--ok)" fontWeight="650">~500 MB RAM</text>

      <text x="602" y="142" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--ok)">
        Server backend returned to pool immediately on COMMIT / ROLLBACK!
      </text>
      <text x="602" y="160" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Caveat: Session state (SET, TEMP TABLE, advisory locks) leaks across
      </text>
      <text x="602" y="175" textAnchor="middle" fontSize="8.5" fill="var(--warn)" fontWeight="650">
        clients → ALWAYS use SET LOCAL inside explicit transactions!
      </text>
    </svg>
  );
}

function EnvelopeEncryptionSvg() {
  return (
    <svg
      viewBox="0 0 800 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Three-layer database encryption architecture showing TLS 1.3 verify-full in transit, local AES-256-GCM DEK encrypting disk pages and WAL, and cloud KMS KEK wrapping the DEK"
    >
      {/* Layer 1: TLS in Transit */}
      <rect x="10" y="10" width="218" height="178" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="119" y="31" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--accent)">
        1. In Transit (TLS 1.3)
      </text>
      <rect x="26" y="46" width="186" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="119" y="64" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)" className="mono">
        sslmode=verify-full
      </text>
      <text x="119" y="80" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Checks Cert Authority (CA) + Host
      </text>
      <text x="119" y="114" textAnchor="middle" fontSize="8.5" fill="var(--danger)" fontWeight="650">
        Trap: sslmode=require
      </text>
      <text x="119" y="129" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        encrypts traffic but skips cert
      </text>
      <text x="119" y="143" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        checks → Man-in-the-Middle risk!
      </text>
      <text x="119" y="170" textAnchor="middle" fontSize="8" fill="var(--ok)" fontWeight="650">
        Mutual TLS (mTLS) authenticates client
      </text>

      {/* Arrow */}
      <line x1="228" y1="98" x2="254" y2="98" stroke="var(--border-strong)" strokeWidth="2" />
      <polygon points="256,98 249,94 249,102" fill="var(--border-strong)" />

      {/* Layer 2 & 3: Envelope Encryption with KMS */}
      <rect x="258" y="10" width="532" height="178" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="524" y="31" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--ok)">
        2. Envelope Encryption at Rest (Data Key DEK + Root Key KEK)
      </text>

      {/* Cloud KMS / HSM */}
      <rect x="276" y="46" width="176" height="124" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="364" y="67" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--purple)">
        Key Mgmt Service (KMS)
      </text>
      <rect x="292" y="78" width="144" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="364" y="98" textAnchor="middle" fontSize="8.8" fontWeight="750" fill="var(--purple)" className="mono">
        KEK (Key Encrypt Key)
      </text>
      <text x="364" y="128" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Never leaves HSM hardware!
      </text>
      <text x="364" y="144" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        Wraps/Unwraps 32B DEK
      </text>
      <text x="364" y="159" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
        via audited IAM access APIs
      </text>

      {/* Arrow KMS <-> DB Engine */}
      <line x1="452" y1="94" x2="498" y2="94" stroke="var(--purple)" strokeWidth="2" />
      <polygon points="500,94 493,90 493,98" fill="var(--purple)" />
      <text x="476" y="86" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--purple)" className="mono">
        Unwrap
      </text>

      {/* DB Engine RAM + Encrypted Storage */}
      <rect x="502" y="46" width="272" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="638" y="65" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--ok)">
        DB Engine RAM: Plaintext DEK (AES-256-GCM)
      </text>
      <text x="638" y="82" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Hardware AES-NI encrypts 8 KiB pages &amp; WAL at GB/s
      </text>

      {/* Down arrow to disk */}
      <line x1="638" y1="100" x2="638" y2="118" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="638,120 634,113 642,113" fill="var(--ok)" />

      {/* Disk / NVMe / Backups */}
      <rect x="502" y="120" width="272" height="50" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="638" y="139" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--text)" className="mono">
        Disk / Snapshots / Write-Ahead Log
      </text>
      <text x="638" y="156" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)" className="mono">
        [ Ciphertext Pages ] + [ KEK(DEK) Wrapped ]
      </text>
    </svg>
  );
}

function OnlineSchemaLockPoisoningSvg() {
  return (
    <svg
      viewBox="0 0 800 186"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Lock-queue poisoning where ALTER TABLE waiting behind a long SELECT blocks subsequent app queries, the lock_timeout retry sawtooth trap, and zero-downtime shadow-table or concurrent index alternatives"
    >
      <defs>
        <marker id="ddl-arr-danger" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--danger)" />
        </marker>
        <marker id="ddl-arr-ok" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top: FIFO Lock-Queue Poisoning + Retry Sawtooth */}
      <rect x="8" y="8" width="784" height="84" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="22" y="26" fontSize="10.2" fontWeight="750" fill="var(--danger)">
        FIFO Lock-Queue Poisoning &amp; The Naive lock_timeout Retry Trap
      </text>

      <rect x="20" y="35" width="170" height="46" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="105" y="53" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--warn)">1. Analytical SELECT</text>
      <text x="105" y="69" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Holds ACCESS SHARE (180s)</text>

      <line x1="218" y1="58" x2="194" y2="58" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ddl-arr-danger)" />

      <rect x="222" y="35" width="194" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="319" y="53" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--danger)">2. ALTER TABLE (Waiting)</text>
      <text x="319" y="69" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">Wants ACCESS EXCLUSIVE</text>

      <line x1="444" y1="58" x2="420" y2="58" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#ddl-arr-danger)" />

      <rect x="448" y="35" width="330" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeDasharray="4 2" strokeWidth="1.4" />
      <text x="613" y="52" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--danger)">3. All App Queries Stall Behind DDL (Schema Change)!</text>
      <text x="613" y="68" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Tight lock_timeout=2s retry loop → 2s latency sawtooth!
      </text>

      {/* Bottom: Zero-Downtime Paths */}
      <rect x="8" y="100" width="386" height="78" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="201" y="119" textAnchor="middle" fontSize="9.6" fontWeight="750" fill="var(--accent)">
        CREATE INDEX CONCURRENTLY (2-Snapshot Build)
      </text>
      <rect x="20" y="128" width="108" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="74" y="144" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">Pass 1: Snap 1</text>
      <text x="74" y="158" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">SHARE UPD EXCL</text>
      <line x1="128" y1="147" x2="144" y2="147" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ddl-arr-ok)" />
      <rect x="148" y="128" width="106" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="201" y="144" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">Wait + Pass 2</text>
      <text x="201" y="158" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">Snap 2: delta</text>
      <line x1="254" y1="147" x2="270" y2="147" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ddl-arr-ok)" />
      <rect x="274" y="128" width="108" height="38" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="328" y="144" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Wait + VALID</text>
      <text x="328" y="158" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">0 read/write blocks</text>

      <rect x="406" y="100" width="386" height="78" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="599" y="119" textAnchor="middle" fontSize="9.3" fontWeight="750" fill="var(--ok)">
        Shadow Table / Online Swap (gh-ost · pt-osc · pgroll · pg_repack)
      </text>
      <rect x="418" y="128" width="112" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="474" y="144" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">Shadow / View</text>
      <text x="474" y="158" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">Chunked copy</text>
      <line x1="530" y1="147" x2="546" y2="147" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ddl-arr-ok)" />
      <rect x="550" y="128" width="112" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="606" y="144" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">Delta Stream</text>
      <text x="606" y="158" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">Binlog / Triggers</text>
      <line x1="662" y1="147" x2="678" y2="147" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ddl-arr-ok)" />
      <rect x="682" y="128" width="98" height="38" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="731" y="144" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Atomic Swap</text>
      <text x="731" y="158" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">RENAME / swap</text>
    </svg>
  );
}

/* =========================
   EXPLAIN Walkthrough Snippet
   ========================= */

const EXPLAIN_SNIPPET = `EXPLAIN (ANALYZE, BUFFERS)
SELECT o.id, o.created_at, c.email FROM orders o JOIN customers c ON o.cust_id = c.id
WHERE o.status = 'OPEN' AND o.region = 'US' ORDER BY o.created_at DESC;

Sort  (cost=184.50..184.75 rows=100 width=52)
      (actual time=1580.12..1612.40 rows=100000 loops=1)
  Sort Key: o.created_at DESC
  Sort Method: external merge  Disk: 11360kB
  Buffers: shared hit=312400 read=48210 temp read=1420 written=1420
  -> Nested Loop  (cost=0.86..128.90 rows=100 width=52)
                (actual time=0.14..1482.31 rows=100000 loops=1)
       Buffers: shared hit=312400 read=48210
       -> Index Only Scan using idx_orders_status_cover on orders o
            (cost=0.43..42.10 rows=100 width=24)
            (actual time=0.08..214.12 rows=100000 loops=1)
            Index Cond: (status = 'OPEN')
            Filter: (region = 'US')
            Rows Removed by Filter: 18400
            Heap Fetches: 84200
            Buffers: shared hit=92100 read=14800
       -> Index Scan using customers_pkey on customers c
            (cost=0.43..0.86 rows=1 width=36)
            (actual time=0.011..0.012 rows=1 loops=100000)
            Index Cond: (id = o.cust_id)
            Buffers: shared hit=220300 read=33410
Planning Time: 0.48 ms
Execution Time: 1621.84 ms`;

/* =========================
   Topic 9.2 Definition
   ========================= */

export const productionExplainAndSecurityTopic: Topic = {
  id: 'production-explain-aqe-security',
  number: '9.2',
  title: 'Production EXPLAIN, Adaptive Execution & DB Security',
  summary:
    'Mastering PostgreSQL EXPLAIN (ANALYZE, BUFFERS), scan-selection I/O crossovers, parameter sniffing plan regressions, Adaptive Query Execution (AQE), PgBouncer connection pooling at scale, and defense-in-depth database security (SQLi AST separation, Row-Level Security, and KMS envelope encryption).',
  status: 'ready',
  sections: [
    /* -------------------------
       Section 9.2.1 — Internals
       ------------------------- */
    {
      id: 'reading-explain-and-plan-regressions',
      number: '9.2.1',
      title: 'Reading EXPLAIN (ANALYZE, BUFFERS) & Plan Regressions',
      depth: 'internals',
      summary:
        'Line-by-line dissection of real PostgreSQL EXPLAIN (ANALYZE, BUFFERS) plans, the loops multiplier trap, Heap Fetches & Visibility Maps, Seq vs. Bitmap vs. Index Scan crossover math, and parameter sniffing.',
      prerequisites: [
        'Topic 9.1: Cardinality estimation, cost models, and join ordering',
        'Chapters 3–6: Buffer pool hits/misses, B+Tree leaf pointers (TIDs), MVCC snapshots, and VACUUM',
      ],
      terms: [
        'EXPLAIN (ANALYZE, BUFFERS)',
        'startup cost',
        'total cost',
        'loops multiplier',
        'shared hit / read / temp written',
        'Heap Fetches',
        'Visibility Map',
        'scan selection crossover',
        'lossy bitmap',
        'pg_stat_statements',
        'auto_explain',
        'parameter sniffing',
        'custom plan vs. generic plan',
      ],
      slides: [
        {
          id: 'reading-explain-analyze-buffers',
          title: 'Reading PostgreSQL EXPLAIN (ANALYZE, BUFFERS) Like a Principal Engineer',
          subtitle:
            'Click through every critical field of a real production plan — from cost units and row misestimates to the infamous loops multiplier trap.',
          tag: 'EXPLAIN Internals',
          takeaway:
            'Always run EXPLAIN (ANALYZE, BUFFERS): multiply inner actual time & rows by loops, check est-vs-actual row gaps first, and inspect Buffers + Heap Fetches.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-banner" style={{ padding: '0.45rem 0.78rem' }}>
                <span style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                  <strong>What <code>EXPLAIN (ANALYZE, BUFFERS)</code> Prints:</strong> Plain <code>EXPLAIN</code> only
                  predicts a plan; <code>ANALYZE</code> runs the query to measure real timings and rows, and{' '}
                  <code>BUFFERS</code> counts 8 KiB RAM hits, disk reads, and temporary disk spills.
                </span>
              </div>
              <CodeWalkthrough
                title="Annotated Production EXPLAIN (ANALYZE, BUFFERS) Walkthrough"
                filename="psql-explain-analyze.out"
                language="bash"
                code={EXPLAIN_SNIPPET}
                steps={[
                  {
                    title: 'Startup Cost vs. Total Cost',
                    tag: 'Cost Units',
                    lines: [10],
                    explanation:
                      'cost=0.86..128.90 reports arbitrary cost units (1.0 ≈ 1 sequential 8 KiB page read). Startup cost (0.86) is work before emitting row #1 (crucial for LIMIT queries!); total cost (128.90) is work to emit all estimated rows.',
                  },
                  {
                    title: 'The Cardinality Red Flag (Est vs. Actual)',
                    tag: '1,000× Error',
                    lines: [10, 11, 14, 15],
                    explanation:
                      'Compare rows=100 (optimizer estimate) against actual rows=100000! This 1,000× underestimate on orders is the exact root cause that fooled PostgreSQL into choosing a Nested Loop instead of a Hash Join.',
                  },
                  {
                    title: 'Buffers: shared hit / read & Sort Temp Spill',
                    tag: 'True I/O',
                    lines: [5, 8, 9, 12],
                    explanation:
                      'shared hit = 8 KiB pages in shared_buffers (RAM). shared read = pages fetched from OS cache or NVMe. Nested Loop itself never spills, so temp read=1420 written=1420 appears on the parent Sort node (external merge Disk: 11360kB) when 100k rows exceeded work_mem!',
                  },
                  {
                    title: 'Index-Only Scan: Visibility Map & INCLUDE Filter',
                    tag: 'Visibility Map',
                    lines: [13, 17, 18, 19],
                    explanation:
                      'The Visibility Map is a 1-bit-per-page bitmap set by VACUUM when all tuples on a page are visible to every active transaction—letting Index-Only Scans skip the heap. 84,200 Heap Fetches means autovacuum is lagging! Here idx_orders_status_cover is defined as (status) INCLUDE (region, id, cust_id, created_at): region is a non-key INCLUDE payload column, so Postgres scans all 118,400 status=OPEN entries and filters region=US via Filter:.',
                  },
                  {
                    title: 'The loops=100000 Multiplier Trap!',
                    tag: 'Classic Gotcha',
                    lines: [21, 22, 23, 25],
                    explanation:
                      'PostgreSQL reports actual time and rows on an inner node as PER-LOOP AVERAGES! actual time=0.011..0.012 looks tiny, but multiplied by loops=100000 it burned 0.012 × 100,000 ≈ 1,200 ms (74% of runtime!) and touched 253,710 cumulative pages.',
                  },
                  {
                    title: 'Planning Time vs. Execution Time',
                    tag: 'Totals',
                    lines: [26, 27],
                    explanation:
                      'Planning Time (0.48 ms) covers parsing, rewriting, and Dynamic Programming (DP) search. If Planning Time exceeds Execution Time on hot Online Transaction Processing (OLTP) queries (e.g. hundreds of table partitions), use prepared statements or partition pruning (skipping irrelevant partitions at plan/run time).',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Warning:</strong> Plain <code>EXPLAIN</code> only prints the optimizer&apos;s{' '}
                <em>predicted</em> plan without executing the query. <code>EXPLAIN (ANALYZE, BUFFERS)</code>{' '}
                <strong>actually executes the query</strong> and measures wall-clock time and buffer touches—so
                always wrap mutating statements in a rolled-back transaction:{' '}
                <code>BEGIN; EXPLAIN (ANALYZE, BUFFERS) DELETE FROM ...; ROLLBACK;</code>!
              </p>
              <p>
                Why is <code>BUFFERS</code> mandatory? Wall-clock time fluctuates wildly between a cold disk read
                (500 ms) and a warm OS page cache hit (8 ms). Buffer block touches (<code>shared hit + read</code>)
                measure the true algorithmic work of your query plan deterministically: touching 360,000 × 8 KiB =
                2.88 GB of pages for a 100k-row lookup is an unmistakable plan bug regardless of whether the cache
                happened to be hot!
              </p>
              <Callout kind="pitfall" title="EXPLAIN ANALYZE Timing Overhead">
                Measuring per-node timestamps via <code>clock_gettime()</code> across millions of tight inner loops
                adds noticeable instrumentation overhead on some VMs. Use <code>EXPLAIN (ANALYZE, BUFFERS, TIMING OFF)</code>{' '}
                when you need exact row counts and buffer counts without clock distortion.
              </Callout>
            </>
          ),
          terms: [
            'EXPLAIN (ANALYZE, BUFFERS)',
            'startup cost',
            'total cost',
            'loops multiplier',
            'shared hit / read / temp written',
            'Heap Fetches',
            'Visibility Map',
          ],
        },
        {
          id: 'scan-selection-crossover',
          title: 'Scan Selection Crossover: Seq Scan vs. Bitmap vs. Index Scan',
          subtitle:
            'Why does the optimizer deliberately "ignore your index" and pick a Sequential Scan when a query returns >5–15% of a table?',
          tag: 'I/O Physics',
          fragments: 2,
          takeaway:
            'Above ~5–15% selectivity on an unclustered heap, almost every 8 KiB page contains at least one matching row — making sequential streaming vastly faster than random index lookups.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <ScanSelectionCrossoverSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.56rem 0.72rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Index Scan (&lt;1–2%)
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Best for point lookups, small ranges, and <code>ORDER BY ... LIMIT 10</code> (low startup cost, preserves index sort order).
                    </p>
                  </div>
                  <div className="panel-box" style={{ padding: '0.56rem 0.72rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Bitmap Heap Scan (~1–15%)
                    </div>
                    <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Collects matching <strong>Tuple IDs (TIDs)</strong>, sorts by <code>page_id</code>, reads each page ≤1×. If TIDs exceed <code>work_mem</code>, it drops to a <strong>lossy bitmap</strong> (1 bit/page → must recheck all rows on those pages!).
                    </p>
                  </div>
                  <div className="panel-box" style={{ padding: '0.56rem 0.72rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Seq Scan (&gt;5–15%)
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Zero B+Tree overhead, full OS prefetch readahead, and no random seeks—faster whenever most heap pages must be visited anyway.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.81rem' }}>
                    <strong>NVMe SSD Tuning Knob:</strong> PostgreSQL defaults to <code>seq_page_cost = 1.0</code> and legacy spinning-disk <code>random_page_cost = 4.0</code>! On modern NVMe SSDs (fast random IOPS, I/O operations per second), lowering <code>random_page_cost = 1.1–1.5</code> accurately shifts the crossover point in favor of indexes.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify the occupancy probability math! Suppose a heap table stores{' '}
                <MathFormula tex="R_p = 80" /> rows per 8 KiB page, and a query matches{' '}
                <MathFormula tex="p = 10\%" /> of rows scattered uniformly across pages. The probability that a
                given heap page contains <em>zero</em> matching rows is{' '}
                <MathFormula tex="(1 - 0.10)^{80} \approx 0.000218" />—meaning{' '}
                <strong>99.98% of all disk pages in the table must be fetched anyway!</strong>
              </p>
              <p>
                An <code>Index Scan</code> would walk the B+Tree leaves <em>and</em> randomly bounce across those
                same heap pages roughly 8 times per page—burning far more I/O and buffer-pool latch overhead than a
                single linear <code>Seq Scan</code>. Two exceptions shift the crossover much higher:
              </p>
              <ul>
                <li>
                  <strong>High physical <code>correlation</code> (clustered table / InnoDB PK):</strong> If matching
                  rows sit physically adjacent on disk (e.g. append-only <code>created_at</code>), 10% of rows occupy
                  only 10% of heap pages, so Index Scan remains a win even at 25–40% selectivity!
                </li>
                <li>
                  <strong>Covering Index (Index-Only Scan):</strong> Never touches the heap pages at all (assuming
                  clean Visibility Map), scanning far narrower index entries instead.
                </li>
              </ul>
              <Callout kind="pitfall" title="Lossy Bitmap Degradation">
                If a <code>Bitmap Index Scan</code> collects more matching TIDs than fit inside{' '}
                <code>work_mem</code>, PostgreSQL switches from exact tuple offsets to a <strong>lossy page-level
                bitmap</strong> (1 bit per 8 KiB page). During the <code>Bitmap Heap Scan</code>, Postgres must then
                re-evaluate the <code>Recheck Cond</code> predicate against every tuple on those pages—visible in{' '}
                <code>EXPLAIN ANALYZE</code> as <code>Heap Blocks: exact=1200 lossy=8500</code>.
              </Callout>
            </>
          ),
          terms: ['scan selection crossover', 'lossy bitmap'],
        },
        {
          id: 'explain-diagnostic-triage',
          title: 'Principal-Engineer EXPLAIN Triage Matrix',
          subtitle:
            'Every recurring production database outage leaves a distinct fingerprint in EXPLAIN (ANALYZE, BUFFERS).',
          tag: 'Production Playbook',
          fragments: 4,
          takeaway:
            'Never guess or blindly add indexes — read the plan from the deepest mismatch upward and match the exact telemetry symptom to its root fix.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ height: '100%', borderColor: 'var(--danger-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. rows Estimate Off by ≥ 10×
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0 0 0.35rem' }}>
                    <strong>Symptom:</strong> Deepest node shows <code>rows=100</code> vs <code>actual rows=100000</code>, triggering Nested Loop above it.
                  </p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--ok)', margin: 0 }}>
                    <strong>Fix:</strong> Run <code>ANALYZE</code>; raise column <code>SET STATISTICS</code> for skewed MCVs; add <code>CREATE STATISTICS</code> for correlated columns.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ height: '100%', borderColor: 'var(--warn-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. temp read / temp written &gt; 0
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0 0 0.35rem' }}>
                    <strong>Symptom:</strong> <code>Sort Method: external merge Disk: 420MB</code> or <code>Batches: 16</code> in Hash Join (Grace Hash spill, Ch. 8).
                  </p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--ok)', margin: 0 }}>
                    <strong>Fix:</strong> Increase session-scoped <code>SET LOCAL work_mem = &apos;128MB&apos;</code>, project fewer columns (avoid <code>SELECT *</code>), or add an index matching <code>ORDER BY</code>.
                  </p>
                </div>
              </Fragment>

              <Fragment index={3} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ height: '100%', borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. High Heap Fetches on Index-Only Scan
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0 0 0.35rem' }}>
                    <strong>Symptom:</strong> Covering index exists (Ch. 4), yet <code>Heap Fetches: 84200</code> turns an Index-Only Scan into random heap I/O.
                  </p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--ok)', margin: 0 }}>
                    <strong>Fix:</strong> Pages lack the all-visible bit in the Visibility Map → lower <code>autovacuum_vacuum_scale_factor</code> (e.g., <code>0.02</code>) on hot tables.
                  </p>
                </div>
              </Fragment>

              <Fragment index={4} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ height: '100%', borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    4. High Rows Removed by Filter / Recheck
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0 0 0.35rem' }}>
                    <strong>Symptom:</strong> Index matches 500k rows only to discard 499k in <code>Filter:</code>, or Bitmap Heap reports <code>Heap Blocks: lossy=9400</code>.
                  </p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--ok)', margin: 0 }}>
                    <strong>Fix:</strong> Build composite index <code>(status, region)</code> (equality first, range last) or a <strong>partial index</strong> (indexes only rows matching <code>WHERE status = &apos;OPEN&apos;</code>); raise <code>work_mem</code> for lossy bitmaps.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read a multi-level plan tree:</strong> Read from the{' '}
                <strong>deepest, most indented leaf nodes upward</strong>. A slow root node is almost never the
                culprit by itself—its time includes all child execution time. Look for the{' '}
                <em>first (lowest) node</em> where estimated rows diverge from actual rows, or where buffer
                touches explode out of proportion to returned rows.
              </p>
              <Callout kind="production" title="Watch the Global work_mem Multiplier">
                Never crank global <code>work_mem</code> to 1 GB in <code>postgresql.conf</code>! Remember that{' '}
                <code>work_mem</code> is allocated <em>per sort/hash operator per concurrent connection</em> (and
                per parallel worker). A single complex query with 5 hash joins across 100 connections can allocate{' '}
                <code>500 × work_mem</code> and trigger the Linux <strong>Out-of-Memory (OOM) Killer</strong>! Tune
                conservatively globally (e.g. 16–64 MB) and raise per-session via <code>SET LOCAL work_mem</code>{' '}
                only for analytical jobs.
              </Callout>
            </>
          ),
          terms: ['shared hit / read / temp written', 'Heap Fetches', 'Visibility Map', 'lossy bitmap'],
        },
        {
          id: 'finding-slow-queries-pg-stat-statements',
          title: 'Production Fleet Observability: pg_stat_statements & auto_explain',
          subtitle:
            'Before running EXPLAIN (ANALYZE, BUFFERS), Staff Engineers first pinpoint which 0.1% of normalized queries burn 80% of fleet CPU and I/O.',
          tag: 'Fleet Observability',
          fragments: 2,
          takeaway:
            'Pair pg_stat_statements (aggregated query fingerprints by total_exec_time & I/O) with auto_explain (automatic slow-plan logging) to catch transient regressions at 3 AM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', padding: '0.65rem 0.85rem', borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. pg_stat_statements (Where CPU &amp; I/O Go)
                    </div>
                    <div className="mono" style={{ fontSize: '0.73rem', padding: '0.4rem 0.55rem', background: 'var(--bg-code)', borderRadius: 'var(--radius-xs)', marginBottom: '0.4rem', lineHeight: 1.45, overflowX: 'auto' }}>
                      SELECT calls, round(total_exec_time::numeric, 1) AS ms,<br />
                      &nbsp;&nbsp;shared_blks_read, stddev_exec_time, left(query, 60)<br />
                      FROM pg_stat_statements<br />
                      ORDER BY total_exec_time DESC LIMIT 10;
                    </div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Normalizes literals into <code>$1</code> fingerprints across every connection. Sort by{' '}
                      <code>total_exec_time</code> for fleet CPU hogs, <code>shared_blks_read</code> for missing
                      indexes, and high <code>stddev_exec_time</code> for skewed tenant regressions!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', height: '100%', minWidth: 0 }}>
                    <div className="panel-box" style={{ padding: '0.62rem 0.82rem', borderColor: 'var(--teal-border)', minWidth: 0 }}>
                      <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                        2. auto_explain (Capture 3 AM Bad Plans)
                      </div>
                      <div className="mono" style={{ fontSize: '0.72rem', padding: '0.35rem 0.5rem', background: 'var(--bg-code)', borderRadius: 'var(--radius-xs)', marginBottom: '0.35rem', lineHeight: 1.42, overflowX: 'auto' }}>
                        auto_explain.log_min_duration = &apos;500ms&apos;<br />
                        auto_explain.log_analyze = on  # + log_buffers = on<br />
                        auto_explain.log_nested_statements = on
                      </div>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                        Automatically logs the exact runtime plan (including bound parameters) whenever a live query exceeds the threshold—even if you cannot reproduce it later!
                      </p>
                    </div>

                    <div className="panel-box" style={{ padding: '0.58rem 0.82rem', borderColor: 'var(--purple-border)', flex: 1, minWidth: 0 }}>
                      <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                        Cross-Engine Note: MySQL 8+ EXPLAIN ANALYZE
                      </div>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                        In MySQL 8.0.18+, <code>EXPLAIN ANALYZE</code> (using <code>FORMAT=TREE</code>) executes the
                        query and reports actual row counts, per-loop timings, and iterator costs—analogous to
                        PostgreSQL <code>EXPLAIN (ANALYZE)</code> (pair with <code>Performance Schema</code> for
                        fleet digest ranking).
                      </p>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Running <code>EXPLAIN (ANALYZE, BUFFERS)</code> manually is step 2. Step 1 in production is
                observability: figuring out <em>which</em> query pattern out of 10,000{' '}
                <strong>Queries Per Second (QPS)</strong> is saturating disk bandwidth or CPU cores.
              </p>
              <p>
                In PostgreSQL, enable <code>shared_preload_libraries = &apos;pg_stat_statements, auto_explain&apos;</code>.
                Because <code>pg_stat_statements</code> tracks cumulative <code>calls × mean_exec_time</code>, it
                immediately catches &ldquo;death by a thousand cuts&rdquo;—a 4 ms query called 50,000 times/sec
                burns 200 vCPUs even though it never triggers a 500 ms slow-query log!
              </p>
              <Callout kind="pitfall" title="auto_explain Timing Overhead in Production">
                Enabling <code>auto_explain.log_analyze = on</code> instruments <em>every</em> query (not just slow
                ones) with node timers so it knows how long nodes took if the threshold trips. On latency-sensitive
                OLTP hosts, set <code>auto_explain.log_timing = off</code> or sample via{' '}
                <code>auto_explain.sample_rate = 0.05</code> (and enable <code>pg_stat_kcache</code> / cloud
                wait-event sampling like RDS Performance Insights).
              </Callout>
            </>
          ),
          terms: ['pg_stat_statements', 'auto_explain', 'EXPLAIN (ANALYZE, BUFFERS)'],
        },
        {
          id: 'live-triage-pg-stat-io-buffercache',
          title: 'Live 3 AM Triage: pg_stat_io, pg_buffercache & Lock Chains',
          subtitle:
            'When P99 spikes at 3 AM, verify buffer evictions, hot-page residency, and active lock convoys directly from PostgreSQL system views.',
          tag: '3 AM Triage Playbook',
          fragments: 3,
          takeaway:
            'Combine pg_stat_io (PG 16+ buffer reads/evictions/fsyncs), pg_buffercache (shared_buffers occupancy), and pg_blocking_pids() to isolate I/O storms vs. lock convoys in under 60 seconds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', padding: '0.58rem 0.78rem', borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. pg_stat_io (PG 16+ I/O &amp; Eviction Heatmap)
                    </div>
                    <div className="mono" style={{ fontSize: '0.71rem', padding: '0.35rem 0.5rem', background: 'var(--bg-code)', borderRadius: 'var(--radius-xs)', marginBottom: '0.32rem', lineHeight: 1.42, overflowX: 'auto' }}>
                      SELECT backend_type, object, context,<br />
                      &nbsp;&nbsp;reads, writes, evictions, fsyncs<br />
                      FROM pg_stat_io WHERE reads + writes &gt; 0<br />
                      ORDER BY reads DESC LIMIT 8;
                    </div>
                    <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Spiking <code>evictions</code> + <code>reads</code> in <code>normal</code> context proves{' '}
                      <code>shared_buffers</code> thrashing; high <code>client backend</code> <code>writes</code>{' '}
                      means backends are flushing dirty buffers synchronously instead of <code>bgwriter</code> (background writer)!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', padding: '0.58rem 0.78rem', borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. pg_buffercache (What Owns shared_buffers?)
                    </div>
                    <div className="mono" style={{ fontSize: '0.71rem', padding: '0.35rem 0.5rem', background: 'var(--bg-code)', borderRadius: 'var(--radius-xs)', marginBottom: '0.32rem', lineHeight: 1.42, overflowX: 'auto' }}>
                      SELECT c.relname, count(*)*8/1024 AS mb,<br />
                      &nbsp;&nbsp;count(*) FILTER (WHERE b.isdirty) AS dirty<br />
                      FROM pg_buffercache b JOIN pg_class c<br />
                      &nbsp;&nbsp;ON b.relfilenode = pg_relation_filenode(c.oid)<br />
                      GROUP BY 1 ORDER BY 2 DESC LIMIT 8;
                    </div>
                    <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Exposes whether a bloated table or rogue sequential scan evicted your hot B+Tree indexes—or if{' '}
                      <code>dirty</code> pages are piling up before checkpoint!
                    </p>
                  </div>
                </Fragment>
              </div>

              <Fragment index={3}>
                <div className="panel-box" style={{ padding: '0.54rem 0.78rem', borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    3. Live Wait-Event &amp; Blocker Chain (pg_stat_activity + pg_blocking_pids)
                  </div>
                  <div className="mono" style={{ fontSize: '0.71rem', padding: '0.34rem 0.5rem', background: 'var(--bg-code)', borderRadius: 'var(--radius-xs)', lineHeight: 1.42, overflowX: 'auto' }}>
                    SELECT pid, wait_event_type, wait_event, pg_blocking_pids(pid) AS blockers, now()-xact_start AS age, left(query,55) FROM pg_stat_activity WHERE state &lt;&gt; &apos;idle&apos; ORDER BY age DESC;
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['pg_stat_io', 'pg_buffercache', 'pg_blocking_pids'],
          notes: (
            <>
              <p>
                These three built-in views answer &ldquo;what is the engine waiting on <em>right now</em>?&rdquo;
                without guessing:
              </p>
              <ul>
                <li>
                  <strong><code>pg_stat_io</code> (PostgreSQL 16+):</strong> Separates{' '}
                  <code>context = &apos;bulkread&apos;</code> (ring-buffered sequential scans) from{' '}
                  <code>&apos;normal&apos;</code> (working-set pages) and <code>&apos;vacuum&apos;</code>. Call{' '}
                  <code>SELECT pg_stat_reset_shared(&apos;io&apos;);</code> after tuning to verify evictions drop.
                </li>
                <li>
                  <strong><code>pg_buffercache</code>:</strong> Requires <code>CREATE EXTENSION pg_buffercache;</code>{' '}
                  (lightweight shared-buffer header lock; avoid polling every 100 ms under extreme load). Also
                  check <code>usagecount &gt;= 3</code> to measure genuinely hot pages vs. single-touch scan pages.
                </li>
                <li>
                  <strong><code>pg_blocking_pids(pid)</code>:</strong> Instantly reveals whether a pending{' '}
                  <code>ALTER TABLE</code> (<code>AccessExclusiveLock</code>) is stuck behind a long{' '}
                  <code>idle in transaction</code> session and blocking 500 subsequent <code>SELECT</code>s!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'parameter-sniffing-plan-regressions',
          title: 'Parameter Sniffing & Cached Plan Regressions',
          subtitle:
            'Why a prepared statement can run in 0.4 ms all morning and suddenly lock up production for 15 seconds on the exact same SQL.',
          tag: 'Plan Cache Trap',
          takeaway:
            'Prepared statements trade per-query planning overhead for cached plans — which catastrophically regress when skewed tenants need different physical plans.',
          visual: (
            <SequenceDiagram
              title="Prepared Statement Plan Regression: PREPARE q(int) AS SELECT * FROM orders WHERE tenant_id = $1"
              actors={[
                { id: 'app', label: 'App Server', sublabel: 'Prepared Stmt q($1)' },
                { id: 'planner', label: 'Plan Cache', sublabel: 'Custom vs. Generic' },
                { id: 'exec', label: 'Executor', sublabel: 'orders (10M rows)' },
              ]}
              steps={[
                {
                  from: 'app',
                  to: 'planner',
                  label: 'Executions 1–5: q(tenant_id = 42)',
                  detail:
                    'PostgreSQL starts with Custom Plans, plugging in the concrete parameter value 42. MCV/histogram shows tenant 42 owns only 15 rows.',
                  cost: '0.2 ms plan',
                },
                {
                  from: 'planner',
                  to: 'exec',
                  label: 'Custom Plan → Index Scan(orders_tenant_idx)',
                  detail:
                    'Index Scan fetches 15 rows in 0.4 ms. PostgreSQL records the running average custom-plan cost across the first 5 executions.',
                  cost: '0.4 ms',
                },
                {
                  from: 'app',
                  to: 'planner',
                  label: 'Execution 6: Generic Plan Cost Check',
                  detail:
                    'On execution #6, PostgreSQL builds a parameter-independent Generic Plan (assuming average 1/NDV selectivity). Because generic cost looks cheap enough (≤ average custom cost), Postgres CACHES the Generic Plan!',
                  cost: 'Cached!',
                },
                {
                  from: 'app',
                  to: 'planner',
                  label: 'Execution 7: q(tenant_id = 1) — WHALE TENANT!',
                  detail:
                    'Whale Tenant #1 owns 4,000,000 rows (40% of the entire table!), whereas the cached Generic Plan assumed average tenant size (~500 rows) and locked in Index Scan!',
                  kind: 'fault',
                },
                {
                  from: 'planner',
                  to: 'exec',
                  label: 'Reuses Cached Index Scan for 4,000,000 Rows!',
                  detail:
                    'Catastrophic plan regression: 4 million random heap lookups thrash disk I/O for 18,000 ms (vs. 180 ms Seq Scan)! Conversely, in SQL Server, if Tenant #1 ran FIRST ("Parameter Sniffing"), the cached Seq Scan ruins every tiny tenant!',
                  cost: '18,000 ms!',
                  kind: 'fault',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Parameter Sniffing</strong> occurs whenever a database caches a single compiled physical
                plan for a parameterized query whose optimal plan changes drastically depending on the bound
                parameter value (classic in multi-tenant SaaS with Zipfian tenant sizes, or date-range queries
                spanning 1 day vs. 3 years).
              </p>
              <ul>
                <li>
                  <strong>PostgreSQL (<code>plan_cache_mode</code>):</strong> Executes 5 <em>custom plans</em>{' '}
                  (using exact parameter values against MCVs/histograms), then compares a <em>generic plan</em>{' '}
                  (using average <code>1/NDV</code> selectivity). If generic cost ≤ average custom cost (plus
                  planning cost), it permanently switches that prepared statement to the generic plan. Fix for
                  skewed multi-tenant queries: <code>SET plan_cache_mode = force_custom_plan;</code>.
                </li>
                <li>
                  <strong>Microsoft SQL Server:</strong> Compiles and caches the plan using the <em>very first</em>{' '}
                  bound parameter value (&ldquo;sniffed&rdquo; value). If a tiny tenant runs first, whale tenants
                  suffer; if a whale tenant runs first, tiny tenants suffer. Fixes: <code>OPTION (RECOMPILE)</code>{' '}
                  or SQL Server 2022&apos;s <strong>Parameter Sensitive Plan (PSP) Optimization</strong>, which
                  maintains multiple cached plans keyed by cardinality buckets!
                </li>
              </ul>
              <Callout kind="production" title="Partition Pruning Also Suffers Under Generic Plans">
                If you partition <code>events</code> by date and bind <code>WHERE ts &gt;= $1</code> in a generic
                plan, compile-time partition pruning cannot see <code>$1</code> and must include all partitions in
                the plan (relying on slower runtime execution-time pruning instead).
              </Callout>
            </>
          ),
          terms: ['parameter sniffing', 'custom plan vs. generic plan'],
        },
        {
          id: 'check-8-2-1',
          title: 'Retrieval Check: Mastering EXPLAIN (ANALYZE, BUFFERS)',
          subtitle: 'Avoid the #1 mistake engineers make when reading inner Nested Loop timings.',
          tag: 'Check 8.2.1',
          visual: (
            <CheckQuestion
              scenario="Inner node under Nested Loop:  Index Scan using users_pkey on users (cost=0.43..0.85 rows=1 width=64) (actual time=0.048..0.050 rows=1 loops=200000) | Buffers: shared hit=780000 read=20000"
              prompt="How much total wall-clock time did this single Index Scan node actually consume, and what does the Buffers line prove?"
              options={[
                {
                  id: 'a',
                  label: '~10,000 ms (0.050 ms × 200,000 loops), touching 800,000 × 8 KiB ≈ 6.4 GB of pages (4 pages per B+Tree lookup)',
                  detail: 'actual time and rows are per-loop averages; Buffers is already the cumulative sum across all loops.',
                },
                {
                  id: 'b',
                  label: '0.050 ms total — the slowness must be in a different node because 0.050 ms is sub-millisecond',
                  detail: 'Forgets to multiply per-loop actual time by loops=200000.',
                },
                {
                  id: 'c',
                  label: '~10,000 ms, and shared hit=780000 means 780,000 pages spilled to temp disk',
                  detail: 'Confuses shared hit (RAM buffer pool hits) with temp written (work_mem disk spill).',
                },
                {
                  id: 'd',
                  label: '0.050 ms × 200,000 = 10,000 ms, and Buffers must ALSO be multiplied by 200,000 loops',
                  detail: 'In PostgreSQL EXPLAIN, Buffers counts are already totals across all loops, NOT per-loop averages.',
                },
              ]}
              correctId="a"
              explanation="In PostgreSQL EXPLAIN (ANALYZE, BUFFERS), actual time and actual rows are reported as PER-LOOP AVERAGES — so true elapsed time is 0.050 ms × 200,000 = 10,000 ms (10 seconds!) and total rows returned is 1 × 200,000 = 200,000. By contrast, Buffers: counts are ALREADY cumulative totals across all 200,000 loops (800,000 / 200,000 = 4 pages per B+Tree probe: 3 index levels + 1 heap page ≈ 6.4 GB of total page touches!)."
            />
          ),
          notes: (
            <p>
              This asymmetric PostgreSQL reporting convention trips up even experienced engineers during outages.
              Seeing <code>actual time=0.048..0.050</code> on an inner <code>Index Scan</code> tempts readers to
              dismiss the node (option B) when it actually burned 10 full seconds across <code>loops=200000</code>.
              Conversely, multiplying <code>Buffers:</code> by <code>loops</code> (option D) would wildly
              overcount to 1.28 TB because PostgreSQL aggregates buffer counters across every loop iteration. Also
              keep <code>shared hit</code> (8 KiB pages found in RAM <code>shared_buffers</code>) distinct from{' '}
              <code>temp written</code> (disk spills when <code>work_mem</code> overflows, option C).
            </p>
          ),
        },
      ],
    },

    /* -------------------------
       Section 9.2.2 — SOTA
       ------------------------- */
    {
      id: 'adaptive-execution-pooling-security',
      number: '9.2.2',
      title: 'Adaptive Execution, Connection Pooling & DB Security',
      depth: 'sota',
      summary:
        'Modern fleet-scale resilience and security capstone: Adaptive Query Execution (AQE) switching plans mid-flight, PgBouncer transaction pooling & MVCC contention, SQLi AST separation, Row-Level Security (RLS) pitfalls, and KMS envelope encryption.',
      prerequisites: [
        'Section 9.2.1: EXPLAIN diagnostics, cardinality blowups, and prepared statement caches',
        'Chapters 6–8: MVCC snapshots & VACUUM, WAL durability, and physical join execution',
      ],
      terms: [
        'Adaptive Query Execution (AQE)',
        'runtime plan switching',
        'connection pooling',
        'PgBouncer',
        'transaction pooling',
        'ProcArray',
        'lock-queue poisoning',
        'lock_timeout retry trap',
        'CREATE INDEX CONCURRENTLY',
        'gh-ost / pt-osc / pgroll',
        'pg_repack',
        'SQL injection (SQLi)',
        'parameterized query',
        'Row-Level Security (RLS)',
        'LEAKPROOF function',
        'pgaudit',
        'envelope encryption',
        'DEK / KEK / KMS',
        'sslmode=verify-full',
      ],
      slides: [
        {
          id: 'adaptive-query-execution',
          title: 'Adaptive Query Execution (AQE): Fixing Bad Plans Mid-Flight',
          subtitle:
            'Since compile-time cardinality estimation will always fail on complex joins, modern engines re-optimize plans using real runtime row counts.',
          tag: 'Adaptive SOTA',
          fragments: 2,
          takeaway:
            'Adaptive Query Execution eliminates the worst cardinality-misestimate disasters by buffering up to a threshold or re-planning at shuffle boundaries to switch Nested Loop → Hash Join mid-flight.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AdaptiveQueryExecutionSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.6rem 0.75rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      SQL Server Adaptive Joins
                    </div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Inserts a single <code>Adaptive Join</code> operator that buffers outer rows into a hash table up to an inflection threshold <em>T</em>. If outer finishes &lt; <em>T</em>, switches to <strong>Nested Loop</strong>; if ≥ <em>T</em>, continues as <strong>Hash Join</strong>!
                    </p>
                  </div>
                  <div className="panel-box" style={{ padding: '0.6rem 0.75rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Apache Spark SQL 3.x AQE
                    </div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: 0 }}>
                      At every materialized shuffle stage boundary, Spark reads exact partition byte sizes to: (1) switch <strong>Sort-Merge → Broadcast Hash Join</strong>, (2) <strong>coalesce</strong> tiny shuffle partitions, and (3) <strong>split skewed partitions</strong>!
                    </p>
                  </div>
                  <div className="panel-box" style={{ padding: '0.6rem 0.75rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Oracle 12c+ Adaptive Plans
                    </div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Embeds both Nested Loop and Hash Join sub-plans behind a <code>STATISTICS COLLECTOR</code>; locks in the winning branch on first execution and records <strong>SQL Plan Directives</strong> for future compiles!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.81rem' }}>
                    <strong>Key Constraint &amp; ML/Hint SOTA:</strong> Mid-flight switching is only safe <em>before</em> streaming row #1 (buffering up to <em>T</em> or re-planning at shuffle boundaries). For static engines like PostgreSQL, <strong>Bao</strong> (Marcus et al., SIGMOD 2021) uses contextual bandits to steer per-query planner knobs, while <code>pg_hint_plan</code> serves as an emergency production escape hatch!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Leis et al. (PVLDB 2015) proved that static compile-time estimation over complex multi-way joins
                is fundamentally brittle. <strong>Adaptive Query Execution (AQE)</strong> accepts that estimates
                will sometimes be wrong by 1,000× and builds a feedback loop directly into the execution engine.
              </p>
              <p>
                Notice why <strong>Spark SQL</strong> gets AQE almost &ldquo;for free&rdquo;: distributed
                shuffle exchanges already materialize intermediate partitions to disk/network between stages, so
                re-invoking the logical/physical optimizer with <em>exact</em> post-filter byte sizes costs
                milliseconds while preventing hours-long straggler tasks caused by join skew!
              </p>
              <Callout kind="research" title="ML-Steered Optimization (Bao) & pg_hint_plan in PostgreSQL">
                Core PostgreSQL still uses static compile-time plans (making <code>EXPLAIN (ANALYZE, BUFFERS)</code>{' '}
                and <code>CREATE STATISTICS</code> essential). When an emergency Sev-1 regression hits before stats
                can be fixed, <code>pg_hint_plan</code> lets Staff Engineers pin join order or scan methods via SQL
                comments (<code>/*+ HashJoin(o c) */</code>). At the research frontier, <strong>Bao</strong> (Marcus
                et al., SIGMOD 2021) applies Thompson-sampling contextual bandits on top of PostgreSQL&apos;s native
                planner to select per-query hint sets, avoiding catastrophic tails without replacing the optimizer.
              </Callout>
            </>
          ),
          terms: ['Adaptive Query Execution (AQE)', 'runtime plan switching'],
          references: [
            {
              label: 'Bao: Making Learned Query Optimization Practical',
              authors: 'Ryan Marcus, Parimarjan Negi, Hongzi Mao, Nesime Tatbul, Mohammad Alizadeh, Tim Kraska',
              venue: 'ACM SIGMOD',
              year: 2021,
              note: 'Demonstrated per-query bandit-steered planner hint selection over PostgreSQL without losing tail-latency safety.',
            },
          ],
        },
        {
          id: 'connection-pooling-pgbouncer',
          title: 'Connection Pooling at Scale: Surviving 5,000 App Connections',
          subtitle:
            'Why opening 5,000 direct backends destroys PostgreSQL performance — and how PgBouncer Transaction Pooling fixes it.',
          tag: 'Fleet Scale',
          fragments: 2,
          takeaway:
            'Keep active PostgreSQL backend processes near 2–4× CPU cores via PgBouncer Transaction Pooling — and never leak session-scoped state across pooled transactions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PgBouncerPoolingSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--text-muted)' }}>
                      Session Pooling
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Assigns 1 server backend for the entire client connection lifetime. Supports all Postgres features, but gives <strong>zero</strong> multiplexing for long-lived microservice pools!
                    </p>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem', borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Transaction Pooling ★ (Default Prod)
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Assigns a backend only between <code>BEGIN</code> and <code>COMMIT</code>. Multiplexes 5,000 idle app sockets onto ~64 backends cleanly!
                    </p>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Statement Pooling
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Returns backend after every single SQL statement. Disallows multi-statement transactions—rarely usable outside read-only autocommit workloads.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--warn">
                  <span style={{ fontSize: '0.8rem', lineHeight: 1.45 }}>
                    <strong>Why 5k Backends Hurt &amp; Pooling Caveats:</strong> Each backend occupies a slot in{' '}
                    <code>ProcArray</code> (PostgreSQL&apos;s shared-memory array scanned by{' '}
                    <strong>Multi-Version Concurrency Control (MVCC)</strong> snapshots to inspect active transaction
                    IDs). Under Transaction Pooling, session <code>SET</code> variables, <code>TEMP TABLE</code>,{' '}
                    <code>LISTEN/NOTIFY</code> (session pub/sub channels), and session advisory locks (
                    <code>pg_advisory_lock()</code> manual mutexes) leak across tenants or break—use{' '}
                    <code>SET LOCAL</code> inside transactions and PgBouncer 1.21+ (<code>max_prepared_statements &gt; 0</code>).
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Unlike thread-per-connection servers (MySQL), PostgreSQL uses a{' '}
                <strong>process-per-connection</strong> model. Each idle backend still consumes ~5–10 MiB of
                private memory (catalog caches, prepared statement caches, local sort buffers) AND holds a slot in
                shared memory&apos;s <code>ProcArray</code>.
              </p>
              <p>
                Every MVCC transaction snapshot (Chapter 6) must inspect active transaction IDs (XIDs) via{' '}
                <code>ProcArray</code>. Even after PostgreSQL 14&apos;s snapshot scalability improvements, running
                thousands of active/idle backends causes severe OS scheduler contention, L1/L2 cache thrashing, and
                LWLock stalls. Placing <strong>PgBouncer</strong> (or AWS RDS Proxy / Odyssey / Supavisor) in front
                of PostgreSQL caps server connections to ~2–4× physical vCPUs while absorbing tens of thousands of
                microservice sockets at ~2 KiB per socket!
              </p>
              <Callout kind="pitfall" title="The Prepared Statement Error Under Older Transaction Poolers">
                Historically, if Client A ran <code>PREPARE s1</code> on Backend #7, committed, and then ran{' '}
                <code>EXECUTE s1</code> on Backend #12, PostgreSQL threw{' '}
                <code>ERROR: prepared statement &quot;s1&quot; does not exist</code>! PgBouncer 1.21+ solved this by
                rewriting and caching protocol-level named prepared statements transparently per backend when{' '}
                <code>max_prepared_statements</code> is enabled.
              </Callout>
            </>
          ),
          terms: ['connection pooling', 'PgBouncer', 'transaction pooling', 'ProcArray'],
        },
        {
          id: 'ram-connection-sizing-budget',
          title: 'Apply Tomorrow: PostgreSQL & InnoDB Host RAM Budget',
          subtitle:
            'How to size shared_buffers, OS page cache, work_mem, autovacuum, and HugePages so concurrency spikes never trigger the Linux OOM Killer.',
          tag: 'RAM Sizing Math',
          fragments: 2,
          takeaway:
            'Total DB RAM must bound (shared_buffers + OS cache + max_connections × ops × work_mem + autovacuum_workers × maintenance_work_mem) inside physical RAM—backed by HugePages.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Production Host / Container Memory Budget Equations"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'PostgreSQL Total RAM Budget (Capped Inside Host / cgroup memory.max)',
                    tex: '\\text{RAM}_{\\text{PG}} = \\text{SB} + \\text{OS}_{\\text{cache}} + N_{\\text{conn}}\\bigl(10\\text{ MiB} + k_{\\text{ops}}\\,\\text{work\\_mem}\\bigr) + N_{\\text{av}}\\,\\text{maint\\_work\\_mem}',
                    note: 'SB = shared_buffers (~25% RAM); OS_cache (~45–50% RAM for double-buffered reads/writes); N_conn = backend limit AFTER PgBouncer (e.g., 64–120, NOT 5,000!); k_ops ≈ 2–4 concurrent sort/hash nodes per query.',
                  },
                  {
                    label: 'MySQL InnoDB Total RAM Budget (Direct Buffer Pool Dominant)',
                    tex: '\\text{RAM}_{\\text{InnoDB}} = \\text{BP}_{\\text{70–75\\%}} + \\text{log\\_buf} + N_{\\text{conn}}\\bigl(\\text{thread\\_stack} + \\text{sort/join\\_buf}\\bigr) + \\text{OS}_{\\text{reserve}}',
                    note: 'InnoDB uses O_DIRECT (no double OS page cache), so innodb_buffer_pool_size takes 70–75% RAM, leaving 25–30% for per-thread sort/join buffers, redo log, and kernel.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem', borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Worked 64 GiB / 16-vCPU Postgres Sizing
                    </div>
                    <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.48, overflowX: 'auto' }}>
                      shared_buffers = 16 GiB (25%, HugePages ON)<br />
                      max_connections = 100 (via PgBouncer!)<br />
                      work_mem = 32 MiB ⇒ worst-case ~6.4 GiB (2 ops)<br />
                      autovacuum = 4 × 1 GiB maint_work_mem = 4 GiB<br />
                      Remaining ~36 GiB ⇒ OS Page Cache + headroom!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.58rem 0.78rem', borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Linux HugePages &amp; vm.overcommit
                    </div>
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      For <code>shared_buffers &ge; 8 GiB</code>, pre-allocate 2 MiB <code>HugePages</code> (set{' '}
                      <code>huge_pages = try</code>; disable <strong>Transparent HugePages (THP)</strong>): prevents
                      multi-GB <code>/proc/meminfo PageTables</code> bloat across 100+ forked backends and pins{' '}
                      <code>shared_buffers</code> out of swap!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--warn">
                  <span style={{ fontSize: '0.8rem' }}>
                    <strong>OOM Cliff Reminder:</strong> Without PgBouncer, 1,000 active connections running 2 hash joins at{' '}
                    <code>work_mem = 64 MiB</code> demand <code>128 GiB</code> of private RAM on top of{' '}
                    <code>shared_buffers</code> — triggering instant Linux OOMKill (SIGKILL → crash recovery)!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['shared_buffers', 'work_mem', 'HugePages', 'innodb_buffer_pool_size'],
          notes: (
            <>
              <p>
                <strong>How to calculate exact HugePages on Linux:</strong> Start PostgreSQL briefly, read{' '}
                <code>VmPeak</code> of the postmaster process (in KiB) from <code>/proc/$PID/status</code>, divide by
                2048 KiB (2 MiB hugepage size), add ~5% margin, and configure{' '}
                <code>vm.nr_hugepages</code> in <code>/etc/sysctl.conf</code>.
              </p>
              <Callout kind="production" title="Containers / Kubernetes cgroup v2 Trap">
                In Kubernetes pods, Linux OOMKill fires at <code>memory.max</code> using{' '}
                <code>anon + file (page cache)</code> <strong>Resident Set Size (RSS)</strong>. Keep{' '}
                <code>shared_buffers</code> at 25–40% of pod limit (or disable THP and set{' '}
                <code>vm.swappiness = 1</code>) and monitor <code>/sys/fs/cgroup/memory.stat</code>{' '}
                so OS page cache pressure doesn&apos;t starve backend private <code>work_mem</code>!
              </Callout>
            </>
          ),
        },
        {
          id: 'zero-downtime-online-schema-and-lock-poisoning',
          title: 'Zero-Downtime Online Schema Changes & Lock-Queue Poisoning',
          subtitle:
            'Why a waiting ALTER TABLE blocks the entire fleet, how naive lock_timeout retries cause latency sawtooths, and when to reach for CREATE INDEX CONCURRENTLY (CIC), gh-ost, pt-osc, pgroll, or pg_repack.',
          tag: 'Online DDL & SRE',
          fragments: 3,
          takeaway:
            'Pair short lock_timeout (50–200ms) + jittered backoff + statement_timeout to avoid lock-queue poisoning, and choose between CREATE INDEX CONCURRENTLY (2-snapshot non-blocking index build), shadow migrations (gh-ost / pt-osc / pgroll), and pg_repack (online bloat swap).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <OnlineSchemaLockPoisoningSvg />
              <div className="lab-grid-3" style={{ gap: '0.52rem' }}>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', padding: '0.52rem 0.68rem', borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.24rem' }}>
                      1. Lock-Queue Poisoning &amp; Retry Trap
                    </div>
                    <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.45 }}>
                      <code>ALTER TABLE</code> (<strong>DDL, Data Definition Language</strong>) requests{' '}
                      <code>ACCESS EXCLUSIVE</code>; waiting behind one 3-min <strong>Business Intelligence (BI)</strong>{' '}
                      <code>SELECT</code> (<code>ACCESS SHARE</code>) stalls every subsequent app query in FIFO order.{' '}
                      <strong>Retry Trap:</strong> a tight <code>lock_timeout = &apos;2s&apos;</code> loop re-poisons the
                      queue for 2s on every retry! Use <code>100–250ms</code> + jittered backoff +{' '}
                      <code>statement_timeout</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', padding: '0.52rem 0.68rem', borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.24rem' }}>
                      2. Shadow Tables: gh-ost, pt-osc &amp; pgroll
                    </div>
                    <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.45 }}>
                      <strong><code>pt-online-schema-change</code></strong> uses synchronous triggers (write
                      amplification); <strong><code>gh-ost</code></strong> tails the MySQL binlog asynchronously with
                      dynamic replica-lag throttling + atomic <code>RENAME TABLE</code>. On Postgres,{' '}
                      <strong><code>pgroll</code></strong> creates dual-versioned schemas/views + backfill triggers so old
                      and new app pods run concurrently!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', padding: '0.52rem 0.68rem', borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.24rem' }}>
                      3. CREATE INDEX CONCURRENTLY (CIC) vs. pg_repack
                    </div>
                    <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.45 }}>
                      <strong><code>CREATE INDEX CONCURRENTLY</code></strong> takes <code>SHARE UPDATE EXCLUSIVE</code>{' '}
                      across <strong>two snapshots</strong> + two wait barriers so reads/writes never block (beware
                      aborted <code>INVALID</code> indexes!). For heap bloat, <strong><code>pg_repack</code></strong>{' '}
                      replaces blocking <code>VACUUM FULL</code> with trigger-logged copy + brief{' '}
                      <code>relfilenode</code> swap.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: [
            'lock-queue poisoning',
            'lock_timeout retry trap',
            'CREATE INDEX CONCURRENTLY',
            'gh-ost / pt-osc / pgroll',
            'pg_repack',
          ],
          notes: (
            <>
              <p>
                Even metadata-only PostgreSQL migrations (<code>ADD COLUMN ... DEFAULT</code>,{' '}
                <code>ADD CONSTRAINT ... NOT VALID</code>) acquire a brief <code>ACCESS EXCLUSIVE</code> lock. Because
                the PostgreSQL lock manager enqueues conflicting requests in strict <strong>FIFO order</strong> to
                prevent DDL starvation, an <code>ALTER TABLE</code> stuck behind a single long-running analytical query
                immediately poisons the queue for every incoming OLTP <code>SELECT</code>, <code>INSERT</code>, and{' '}
                <code>UPDATE</code>.
              </p>
              <Callout kind="pitfall" title="The lock_timeout Retry Trap &amp; Long-Txn Barriers">
                Setting <code>SET lock_timeout = &apos;2s&apos;;</code> and immediately retrying in a tight{' '}
                <code>while</code> loop does <em>not</em> eliminate outages — each retry sits in the FIFO queue for up
                to 2 full seconds, freezing application traffic in a recurring 2-second sawtooth! Always pair a short{' '}
                <code>SET LOCAL lock_timeout = &apos;150ms&apos;;</code> with randomized exponential backoff, set{' '}
                <code>statement_timeout</code> so post-lock operations cannot run away, and check{' '}
                <code>pg_stat_activity</code> / <code>pg_blocking_pids()</code> before retrying.
              </Callout>
              <p>
                <strong>How <code>CREATE INDEX CONCURRENTLY</code> (CIC) Works Without Blocking:</strong> CIC holds only{' '}
                <code>SHARE UPDATE EXCLUSIVE</code> (allows concurrent reads and{' '}
                <strong>DML, Data Manipulation Language</strong>: <code>INSERT/UPDATE/DELETE</code>) and runs in two
                snapshot phases:
                (1) Phase 1 takes Snapshot 1, scans the heap, and builds the initial B+Tree, then waits for all
                transactions with XIDs older than Snapshot 1 to finish; (2) Phase 2 takes Snapshot 2, re-scans the heap
                to insert tuples missed during Phase 1, and waits for transactions holding snapshots older than Phase 2
                before flipping <code>pg_index.indisvalid = true</code>. Note two production traps: any long-running
                transaction (even on an unrelated table!) stalls CIC&apos;s wait barriers indefinitely, and if Phase 2
                hits a duplicate key on a <code>UNIQUE</code> index, Postgres leaves behind an{' '}
                <code>INVALID</code> index that still slows writes until you run <code>DROP INDEX CONCURRENTLY</code>.
              </p>
              <Callout kind="production" title="Choosing Between gh-ost, pt-osc, pgroll &amp; pg_repack">
                <ul>
                  <li>
                    <strong>MySQL (<code>gh-ost</code> vs. <code>pt-online-schema-change</code>):</strong> Both copy rows
                    into a shadow table and cut over via atomic <code>RENAME TABLE</code>. <code>pt-osc</code> uses
                    synchronous SQL triggers (doubling primary write-path latency), whereas <code>gh-ost</code> streams
                    the row-based binlog asynchronously, enabling zero-trigger throttling and live cutover pauses.
                  </li>
                  <li>
                    <strong>PostgreSQL Expand-and-Contract (<code>pgroll</code>):</strong> Orchestrates multi-step
                    breaking changes using dual-write backfill triggers, <code>NOT VALID</code> →{' '}
                    <code>VALIDATE CONSTRAINT</code>, and versioned PostgreSQL schemas/views so old and new application
                    deployments read/write their exact contract simultaneously.
                  </li>
                  <li>
                    <strong>Online Bloat Reclamation (<code>pg_repack</code> vs. <code>REINDEX CONCURRENTLY</code>):</strong>{' '}
                    Never run <code>VACUUM FULL</code> in production (holds <code>ACCESS EXCLUSIVE</code> for the full
                    table rewrite). Use built-in <code>REINDEX INDEX CONCURRENTLY</code> (PG 12+) for index-only bloat,
                    and <code>pg_repack</code> for heap + index bloat: it attaches a delta trigger log, copies live
                    tuples into a clean shadow table online, replays deltas, and holds <code>ACCESS EXCLUSIVE</code>{' '}
                    only for the final sub-second <code>pg_class.relfilenode</code> swap (requires ~2× free disk space).
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'db-security-sqli-and-rls',
          title: 'Database Security: AST Parameterization & Row-Level Security',
          subtitle:
            'Security is enforced at the parser and query-planner boundary — not by string escaping or app-layer if-statements.',
          tag: 'Security Layer 1',
          fragments: 3,
          takeaway:
            'Parameterized queries separate SQL syntax (Abstract Syntax Tree, AST) from data to kill SQL Injection (SQLi); Row-Level Security enforces tenant isolation inside the planner behind LEAKPROOF barriers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', padding: '0.55rem 0.72rem', borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Parameterized Queries (AST Separation)
                    </div>
                    <div className="mono" style={{ fontSize: '0.72rem', padding: '0.32rem 0.48rem', background: 'var(--danger-soft)', borderRadius: 'var(--radius-xs)', color: 'var(--danger)', marginBottom: '0.28rem', overflowX: 'auto' }}>
                      ✗ &quot;... WHERE email = &apos;&quot; + input + &quot;&apos;&quot;  ⇒  mutates AST!
                    </div>
                    <div className="mono" style={{ fontSize: '0.72rem', padding: '0.32rem 0.48rem', background: 'var(--ok-soft)', borderRadius: 'var(--radius-xs)', color: 'var(--ok)', marginBottom: '0.28rem', overflowX: 'auto' }}>
                      ✓ Parse: ... WHERE email = $1  ·  Bind: $1 = input (data leaf)
                    </div>
                    <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.42 }}>
                      The parser builds the <strong>Abstract Syntax Tree (AST)</strong> before user bytes arrive, so bound values never re-enter
                      SQL grammar — stopping <strong>SQL Injection (SQLi)</strong> even when client escaping fails on invalid encodings.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', padding: '0.55rem 0.72rem', borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Row-Level Security (RLS) &amp; Least Privilege
                    </div>
                    <div className="mono" style={{ fontSize: '0.72rem', padding: '0.32rem 0.48rem', background: 'var(--bg-code)', borderRadius: 'var(--radius-xs)', marginBottom: '0.28rem', overflowX: 'auto' }}>
                      ALTER TABLE orders ENABLE ROW LEVEL SECURITY;<br />
                      CREATE POLICY p ON orders USING (tid = current_setting(&apos;app.tid&apos;)::int);
                    </div>
                    <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.42 }}>
                      The planner injects tenant predicates into every query for non-privileged roles. Never grant app
                      roles superuser or <code>pg_execute_server_program</code>, and index <code>tid</code>.
                    </p>
                  </div>
                </Fragment>
              </div>

              <Fragment index={3}>
                <div className="lab-banner lab-banner--danger" style={{ padding: '0.45rem 0.72rem', fontSize: '0.77rem', lineHeight: 1.44 }}>
                  <strong>RLS Security Barrier:</strong> Only <code>LEAKPROOF</code> predicates push ahead of RLS filters
                  (blocking divide-by-zero side-channel oracles like <code>1/(salary-50k)=1</code>); add{' '}
                  <code>FORCE ROW LEVEL SECURITY</code> so table owners cannot bypass policies.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Real-world SQLi &amp; Escaping Failures:</strong> Ad-hoc escaping and ORM raw-string
                interpolation (e.g., <code>.raw(f&quot;...{'{user_id}'}&quot;)</code>) break repeatedly:
              </p>
              <ul>
                <li>
                  <strong>MOVEit Transfer (<code>CVE-2023-34362</code>, 2023):</strong> Unauthenticated SQL injection
                  in HTTP header/session handling led to mass ransomware extortion across 2,700+ organizations—demonstrating
                  that a single unparameterized code path compromises the entire database.
                </li>
                <li>
                  <strong>PostgreSQL <code>libpq</code> (<code>CVE-2025-1094</code>, 2025):</strong> Improper
                  neutralization of quoting syntax in <code>PQescapeLiteral()</code> / <code>PQescapeString()</code>{' '}
                  when encountering invalid multi-byte UTF-8 sequences allowed injected bytes to escape quotes when
                  piped into <code>psql</code>—proving why wire-level <code>Parse</code>/<code>Bind</code>{' '}
                  parameterized queries are structurally superior to client-side string escaping.
                </li>
                <li>
                  <strong>PostgreSQL <code>COPY FROM PROGRAM</code> (<code>CVE-2019-9193</code>):</strong> Allows
                  superusers or members of <code>pg_execute_server_program</code> to execute arbitrary OS shell
                  commands directly from SQL—a classic post-exploitation escalation path whenever applications connect
                  as a superuser or table owner!
                </li>
              </ul>
              <p>
                <strong>RLS + PgBouncer Transaction Pooling:</strong> Always set tenant context with{' '}
                <code>SET LOCAL app.tid = &apos;42&apos;;</code> inside an explicit <code>BEGIN ... COMMIT</code>{' '}
                block, and use fail-closed <code>current_setting(&apos;app.tid&apos;, false)</code> so missing context
                throws an error rather than returning cross-tenant rows.
              </p>
              <Callout kind="invariant" title="Principle of Least Privilege & LEAKPROOF Internals">
                Application services must NEVER connect as a database superuser or table owner (both bypass RLS unless{' '}
                <code>FORCE ROW LEVEL SECURITY</code> is set). Because RLS acts as a <code>security_barrier</code>,
                custom <strong>User-Defined Functions (UDFs)</strong> or error-throwing operators are evaluated <em>after</em>{' '}
                the RLS predicate unless marked <code>LEAKPROOF</code> by a superuser.
              </Callout>
            </>
          ),
          terms: ['SQL injection (SQLi)', 'parameterized query', 'Row-Level Security (RLS)', 'LEAKPROOF function'],
        },
        {
          id: 'envelope-encryption-kms-tls',
          title: 'Encryption in Transit, Envelope Encryption (KMS) & Auditing',
          subtitle:
            'Protecting data across the wire, NVMe drives, WAL archives, and snapshots — plus pgaudit compliance logging and dynamic masking.',
          tag: 'Security Layer 2',
          fragments: 2,
          takeaway:
            'Envelope Encryption pairs CPU-accelerated AES-256-GCM Data Encryption Keys (DEKs) with an HSM-bound KMS Key Encryption Key (KEK), backed by mTLS, pgaudit, and PII masking.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <EnvelopeEncryptionSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.54rem 0.72rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Two Keys (DEK + KEK)?
                    </div>
                    <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Calling a Cloud <strong>Key Management Service (KMS)</strong> per 8 KiB read would kill latency! Instead, KMS unwraps the 32B <strong>Data Encryption Key (DEK)</strong> once at boot; CPU AES-NI encrypts pages locally.
                    </p>
                  </div>
                  <div className="panel-box" style={{ padding: '0.54rem 0.72rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Hardware HSM &amp; Key Rotation
                    </div>
                    <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', margin: 0 }}>
                      The root <strong>Key Encryption Key (KEK)</strong> stays inside a <strong>Hardware Security Module (HSM)</strong>. Rotating the KEK re-wraps only the 32B DEK header—no 10 TB page rewrite!
                    </p>
                  </div>
                  <div className="panel-box" style={{ padding: '0.54rem 0.72rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Threat Boundary &amp; Masking
                    </div>
                    <p style={{ fontSize: '0.77rem', color: 'var(--text-secondary)', margin: 0 }}>
                      <strong>Transparent Data Encryption (TDE)</strong> stops stolen drives, NOT stolen DB credentials! Layer RLS, <strong>dynamic data masking</strong> for <strong>PII</strong> (Personally Identifiable Info), and <code>pgaudit</code>.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner" style={{ padding: '0.48rem 0.78rem' }}>
                  <span style={{ fontSize: '0.8rem' }}>
                    <strong>Defense-in-Depth Checklist:</strong> (1) <strong>Transport Layer Security (TLS)</strong> <code>sslmode=verify-full</code> + Mutual TLS (mTLS) / Identity &amp; Access Management (IAM) tokens; (2) Parameterized queries; (3) Non-owner role + RLS; (4) KMS Envelope Encryption (data, Write-Ahead Log (WAL), temp spills); (5) <code>pgaudit</code> + dynamic PII masking!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Don&apos;t forget WAL and temporary spill files!</strong> A common compliance failure is
                encrypting primary heap tables while leaving WAL archives (Chapter 7) or <code>pgsql_tmp</code>{' '}
                external-sort spill files (Chapter 8) unencrypted on ephemeral NVMe scratch disks. Full
                storage-layer envelope encryption (such as AWS RDS/Aurora KMS encryption, dm-crypt/LUKS with KMS,
                or Transparent Data Encryption) encrypts heap pages, indexes, WAL segments, temp files, and
                off-host backups under the DEK/KEK hierarchy.
              </p>
              <p>
                <strong>Auditing (<code>pgaudit</code>) &amp; Dynamic Data Masking:</strong> Standard{' '}
                <code>log_statement = &apos;all&apos;</code> floods logs without object-level granularity.{' '}
                <strong><code>pgaudit</code></strong> emits structured session and object audit trails (recording exact
                tables touched inside views/CTEs, DDL changes, and role escalations for SOC2/HIPAA/PCI compliance).
                Pair auditing with <strong>dynamic data masking</strong> (e.g., <code>anon</code> /{' '}
                <code>pg_anonymize</code> or security-barrier views) so analytics/support roles see masked PII
                (<code>***-**-1234</code>) at query time without duplicating tables—and for ultra-sensitive secrets,
                add application-level per-tenant AES-GCM encryption so even a DBA running <code>SELECT *</code> sees
                only ciphertext.
              </p>
            </>
          ),
          terms: ['envelope encryption', 'DEK / KEK / KMS', 'sslmode=verify-full', 'pgaudit'],
        },
        {
          id: 'check-8-2-2-capstone',
          title: 'Chapter 9 Capstone Check: Multi-Layer Production Incident',
          subtitle:
            'Synthesize PgBouncer pooling, Row-Level Security, and prepared-statement plan regressions to solve a Sev-1 SaaS outage.',
          tag: 'Capstone Check',
          visual: (
            <CheckQuestion
              scenario="Multi-tenant SaaS on PostgreSQL + PgBouncer (Transaction Pooling) enables RLS: USING (tenant_id = current_setting('app.tid')::int). App runs: SET app.tid = '42'; SELECT * FROM orders WHERE status = $1;. Incident: (1) Tenant 99 sporadically sees Tenant 42's orders! (2) After 5 small tenants, Whale Tenant 1 times out at 30s on the prepared query."
              prompt="Identify the EXACT pair of root causes and production fixes for both Sev-1 failures."
              options={[
                {
                  id: 'a',
                  label: '(1) Session-scoped SET leaks app.tid across pooled PgBouncer backends → use SET LOCAL inside a transaction; (2) Prepared stmt cached a Generic Plan using Index Scan for Whale Tenant → set plan_cache_mode = force_custom_plan (or index/stats)',
                  detail: 'Fixes both cross-tenant session bleed and skewed generic-plan regression.',
                },
                {
                  id: 'b',
                  label: '(1) TLS sslmode=require leaked Tenant 42 packets into Tenant 99; (2) GEQO triggered on a 1-table query',
                  detail: 'Misattributes pooling state leakage to TLS and GEQO (which only triggers at ≥12 tables).',
                },
                {
                  id: 'c',
                  label: '(1) RLS bypassed because app.tid is an integer; (2) Enable Envelope Encryption with KMS to speed up Whale Tenant queries',
                  detail: 'Encryption does not fix generic-plan regressions, and integer settings do not bypass RLS.',
                },
                {
                  id: 'd',
                  label: '(1) Switch PgBouncer to Statement Pooling; (2) Turn off ANALYZE so statistics stop changing plans',
                  detail: 'Statement pooling breaks multi-statement transactions and disabling ANALYZE worsens plan quality.',
                },
              ]}
              correctId="a"
              explanation="Failure #1 (Data Breach): Plain SET app.tid = '42' mutates SESSION state on whichever Postgres backend PgBouncer checked out; when that backend returns to the pool and serves Tenant 99 (before Tenant 99 sets its own ID, or if a code path omits it), Tenant 99 reads Tenant 42's rows! Always wrap tenant queries in BEGIN; SET LOCAL app.tid = ...; ...; COMMIT; (and fail closed if unset). Failure #2 (Timeout): After 5 cheap custom plans for small tenants, PostgreSQL switched the prepared statement to a Generic Plan assuming average tenant size, forcing an Index Scan over millions of Whale Tenant rows. Setting plan_cache_mode = force_custom_plan (plus accurate MCV stats on tenant_id) restores fast Seq/Hash plans for whales while keeping Index Scans for small tenants!"
            />
          ),
          notes: (
            <p>
              Notice how this single Sev-1 incident ties together the entire single-node database stack: physical
              pages &amp; random vs. sequential I/O (Chapters 3–4), MVCC snapshots &amp; VACUUM (Chapter 6), join
              &amp; scan execution (Chapter 8), and statistics, generic plans, <code>ProcArray</code> / PgBouncer
              pooling, and RLS security (Chapter 9). With single-node storage, transactions, and query optimization
              mastered, you are ready for <strong>Chapter 10 (Distributed Databases &amp; NewSQL)</strong> and{' '}
              <strong>Chapter 11 (Data Warehouses, Lakehouses &amp; Vector Databases)</strong>!
            </p>
          ),
        },
      ],
    },
  ],
};
