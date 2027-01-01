import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { StorageSelectionMatrixLab } from './labs/StorageSelectionMatrixLab';

function RumTriangleSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="The Read Update Memory Conjecture triangle showing B+Tree optimizing Read overhead, LSM-Tree optimizing Update write throughput, and In-Memory Hash optimizing access at RAM cost"
    >
      {/* Left: RUM Triangle */}
      <rect x="14" y="12" width="382" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="205" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        RUM Conjecture Trade-Off Triangle
      </text>

      <polygon
        points="205,54 88,176 322,176"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="1.8"
      />

      {/* Top vertex: Read */}
      <rect x="135" y="42" width="140" height="24" rx="12" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="205" y="58" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Low Read Overhead (R)
      </text>

      {/* Bottom-left vertex: Update */}
      <rect x="26" y="166" width="154" height="24" rx="12" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="103" y="182" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        Low Update / Write Amp (U)
      </text>

      {/* Bottom-right vertex: Memory/Space */}
      <rect x="232" y="166" width="152" height="24" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="308" y="182" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        Low Memory / Space Amp (M)
      </text>

      {/* Engine positions */}
      <circle cx="205" cy="110" r="5" fill="var(--ok)" />
      <text x="205" y="100" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        B+Tree (R + M)
      </text>

      <circle cx="148" cy="144" r="5" fill="var(--purple)" />
      <text x="148" y="135" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        LSM-Tree (U + M)
      </text>

      <circle cx="264" cy="144" r="5" fill="var(--warn)" />
      <text x="264" y="135" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text)">
        Memory Hash (R + U)
      </text>

      {/* Right: PACELC & Access Pattern Filter */}
      <rect x="414" y="12" width="412" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="432" y="34" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        PACELC &amp; Access Pattern Selection Rules
      </text>

      <rect x="432" y="48" width="376" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="444" y="66" fontSize="9.6" fontWeight="700" fill="var(--text)">
        If Partition (P): Availability (A) vs. Consistency (C)
      </text>
      <text x="444" y="82" fontSize="9" fill="var(--text-muted)">
        Dynamo/Cassandra favor AP; Postgres/Spanner favor PC
      </text>

      <rect x="432" y="100" width="376" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="444" y="118" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Else Normal (E): Latency (L) vs. Consistency (C)
      </text>
      <text x="444" y="134" fontSize="8.9" fill="var(--text-muted)">
        Async reads cut Latency (L); sync quorum pays RTT for Consistency
      </text>

      <rect x="432" y="152" width="376" height="42" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="444" y="170" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Invariant: Design from Queries → Engine, NEVER Brand → Queries
      </text>
      <text x="444" y="185" fontSize="8.8" fill="var(--text-secondary)">
        1. Query shape · 2. Read/Write ratio · 3. ACID scope · 4. Tail P99 · 5. Cost
      </text>
    </svg>
  );
}

function BTreeVsLsmInternalsSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of B+Tree in-place 8 KB slotted page architecture with Write-Ahead Log versus Log-Structured Merge-tree MemTable, Commit Log, Bloom Filters, and immutable Sorted String Table levels"
    >
      <defs>
        <marker id="sysd05-eng-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sysd05-eng-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: B+Tree (PostgreSQL / InnoDB) */}
      <rect x="14" y="10" width="398" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. B+Tree Engine (PostgreSQL / InnoDB)
      </text>
      <text x="30" y="48" fontSize="9.4" fill="var(--text-muted)">
        Update-in-place fixed 8–16 KB pages + Buffer Pool + Write-Ahead Log (WAL)
      </text>

      {/* WAL + Buffer Pool */}
      <rect x="30" y="60" width="136" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="98" y="79" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        1. Append WAL
      </text>
      <text x="98" y="94" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Sequential fsync
      </text>

      <line x1="166" y1="82" x2="210" y2="82" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sysd05-eng-arr)" />

      <rect x="216" y="60" width="180" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="306" y="79" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        2. Dirty Page in RAM Pool
      </text>
      <text x="306" y="94" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Flushed later (random I/O)
      </text>

      {/* B+Tree hierarchy */}
      <rect x="148" y="120" width="130" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="213" y="138" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Root / Internal
      </text>

      <line x1="185" y1="148" x2="106" y2="168" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="213" y1="148" x2="213" y2="168" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="241" y1="148" x2="320" y2="168" stroke="var(--border-strong)" strokeWidth="1.4" />

      <rect x="34" y="170" width="112" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="90" y="190" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Leaf 8 KB [1..50]
      </text>

      <rect x="157" y="170" width="112" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="213" y="190" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Leaf 8 KB [51..99]
      </text>

      <rect x="280" y="170" width="116" height="32" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="338" y="190" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Split / Tuple
      </text>

      {/* Right: LSM-Tree (RocksDB / Cassandra) */}
      <rect x="428" y="10" width="398" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="442" y="32" fontSize="11" fontWeight="700" fill="var(--purple)">
        B. Log-Structured Merge-tree (LSM-Tree)
      </text>
      <text x="442" y="48" fontSize="8.6" fill="var(--text-muted)">
        Append-only MemTable + Commit Log → immutable Sorted String Tables (SSTables)
      </text>

      {/* Write path: Commit Log + MemTable */}
      <rect x="444" y="60" width="130" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="509" y="79" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        1. Commit Log
      </text>
      <text x="509" y="94" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Crash safety append
      </text>

      <line x1="574" y1="82" x2="606" y2="82" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#sysd05-eng-p)" />

      <rect x="612" y="60" width="202" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="713" y="79" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        2. MemTable (Memory SkipList)
      </text>
      <text x="713" y="94" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        In-memory sorted writes (0 random I/O)
      </text>

      {/* Flush arrow */}
      <line x1="717" y1="104" x2="717" y2="122" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#sysd05-eng-p)" />
      <text x="760" y="117" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--purple)">
        Flush 64 MB
      </text>

      {/* SSTable Levels */}
      <rect x="444" y="126" width="366" height="24" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="627" y="142" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        L0 SSTables (overlapping keys) + Bloom Filters
      </text>

      <rect x="444" y="156" width="366" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="627" y="172" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        L1 SSTables (10× size, disjoint key ranges)
      </text>

      <rect x="444" y="186" width="366" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="627" y="203" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        L2–Lk SSTables (Leveled Compaction merges &amp; drops tombstones)
      </text>
    </svg>
  );
}

function StorageDecisionTreeSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Storage selection decision tree routing workloads from primary access pattern and constraints to Object Store, Search Engine, Time-Series Database, Relational OLTP, Key-Value, Document, or Wide-Column"
    >
      <defs>
        <marker id="sysd05-dt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
        </marker>
      </defs>

      {/* Root */}
      <rect x="16" y="88" width="150" height="50" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="91" y="110" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Workload Access
      </text>
      <text x="91" y="126" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Start with Step 4 queries
      </text>

      {/* Branch lines */}
      <line x1="166" y1="100" x2="220" y2="38" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#sysd05-dt-arr)" />
      <line x1="166" y1="108" x2="220" y2="86" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#sysd05-dt-arr)" />
      <line x1="166" y1="118" x2="220" y2="136" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#sysd05-dt-arr)" />
      <line x1="166" y1="126" x2="220" y2="188" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#sysd05-dt-arr)" />

      {/* Row 1: Immutable Blobs */}
      <rect x="226" y="16" width="268" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="360" y="39" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text)">
        Immutable media / backups (KB–TB)?
      </text>
      <line x1="494" y1="35" x2="544" y2="35" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#sysd05-dt-arr)" />
      <rect x="550" y="16" width="274" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="687" y="39" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        Object Store (Amazon S3 / Google Cloud)
      </text>

      {/* Row 2: Text / Vector / Time-Series */}
      <rect x="226" y="66" width="268" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="360" y="89" textAnchor="middle" fontSize="9.4" fontWeight="600" fill="var(--text)">
        Full-text, facets, vector OR Time Metrics?
      </text>
      <line x1="494" y1="85" x2="544" y2="85" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#sysd05-dt-arr)" />
      <rect x="550" y="66" width="132" height="38" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="616" y="89" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        Search Engine
      </text>
      <rect x="692" y="66" width="132" height="38" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="758" y="89" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--teal)">
        Time-Series DB
      </text>

      {/* Row 3: Strict Multi-Row ACID */}
      <rect x="226" y="116" width="268" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="360" y="139" textAnchor="middle" fontSize="9.4" fontWeight="600" fill="var(--text)">
        Multi-row ACID transactions, joins, uniques?
      </text>
      <line x1="494" y1="135" x2="544" y2="135" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#sysd05-dt-arr)" />
      <rect x="550" y="116" width="274" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="687" y="139" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Relational OLTP (PostgreSQL / Spanner)
      </text>

      {/* Row 4: High-Scale Partitioned NoSQL */}
      <rect x="226" y="166" width="268" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="360" y="185" textAnchor="middle" fontSize="9.4" fontWeight="600" fill="var(--text)">
        High scale by Key / Partition / Document?
      </text>
      <text x="360" y="201" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Known access paths, massive write/read rate
      </text>
      <line x1="494" y1="188" x2="544" y2="188" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#sysd05-dt-arr)" />
      <rect x="550" y="166" width="88" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="594" y="192" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        Key-Value
      </text>
      <rect x="644" y="166" width="90" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="689" y="192" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        Wide-Col
      </text>
      <rect x="740" y="166" width="84" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="782" y="192" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        Document
      </text>
    </svg>
  );
}

export const storageEngineSelectionMatrixTopic: Topic = {
  id: 'storage-engine-selection-matrix',
  number: '1.2',
  title: 'Storage Engine Internals & The Storage Selection Matrix',
  summary:
    'Derive storage selection from first principles using the Read-Update-Memory (RUM) Conjecture, B+Tree vs. Log-Structured Merge-tree (LSM-tree) internals, Write/Read/Space Amplification, the 7-Family Storage Engine Selection Matrix, 2024–2026 SOTA disaggregated engines, and the interactive StorageSelectionMatrixLab.',
  status: 'ready',
  sections: [
    {
      id: 'access-patterns-rum-conjecture',
      number: '1.2.1',
      title: 'Access Patterns, Consistency Models & The RUM Conjecture',
      depth: 'concept',
      prerequisites: ['1.1.1'],
      summary:
        'Ground storage decisions in query access patterns, Atomicity/Consistency/Isolation/Durability (ACID) vs. PACELC trade-offs, and the formal Read, Update, Memory (RUM) Conjecture.',
      terms: [
        'Read, Update, Memory (RUM) Conjecture',
        'Write Amplification Factor (WAF)',
        'Read Amplification Factor (RAF)',
        'Space Amplification Factor (SAF)',
        'Atomicity, Consistency, Isolation, Durability (ACID)',
        'PACELC Theorem',
      ],
      slides: [
        {
          id: 'why-storage-choice-dictates-tradeoffs',
          title: 'Why Storage Choice Dictates Latency & Consistency: A Vocabulary Primer',
          subtitle:
            'Understanding why updating a 100-byte row in place vs. appending to a log vs. keeping it in RAM forces physical trade-offs',
          tag: 'Concept · Storage First Principles',
          fragments: 3,
          takeaway:
            'How a database lays out bytes on SSD or RAM dictates whether reads are fast, writes absorb bursts, or stale reads happen during replication.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ padding: '0.7rem 0.9rem', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Concrete Motivating Puzzle: Saving 100 Bytes in Three Physical Ways
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Suppose your app updates a <strong>100-byte</strong> record <strong>50,000 times/sec</strong>. If you
                  edit a sorted 8,192-byte disk page in place (<strong>B+Tree</strong>), every 100-byte change rewrites
                  8,192 bytes (82× disk traffic!), keeping reads fast (<code>1–3 ms</code>) while saturating SSD
                  writes. If you append sequentially to memory and flush sorted files (<strong>LSM-tree</strong>), writes
                  fly, but reads may check multiple files. If you store everything in <strong>RAM</strong> (Redis), both
                  take microseconds—at ~100× the $/GB cost!
                </p>
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Disk Layout &amp; Durability Terms</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      A <strong>Write-Ahead Log (WAL)</strong> records every mutation sequentially before modifying data
                      pages so crashes never lose commits. A <strong>B+Tree</strong> keeps sorted 8 KB pages for fast
                      lookups; an <strong>LSM-tree</strong> (Log-Structured Merge-tree) buffers writes in RAM and flushes
                      immutable sorted files called <strong>SSTables</strong> (Sorted String Tables).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Amplification Ratios (WAF/RAF/SAF)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>WAF</strong> (Write Amplification Factor) = disk bytes written ÷ logical app bytes.{' '}
                      <strong>RAF</strong> (Read Amplification) = bytes/files checked per lookup. <strong>SAF</strong>{' '}
                      (Space Amplification) = disk footprint ÷ live data size.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. ACID &amp; PACELC Guarantees
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>ACID</strong> means <em>Atomicity</em> (all-or-nothing), <em>Consistency</em> (rules
                      hold), <em>Isolation</em> (concurrent txns don’t corrupt each other), <em>Durability</em>{' '}
                      (survives crash). <strong>PACELC</strong> states: on network <strong>P</strong>artition trade{' '}
                      <strong>A</strong>vailability vs. <strong>C</strong>onsistency; <strong>E</strong>lse in normal
                      runs trade <strong>L</strong>atency vs. <strong>C</strong>onsistency.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why start here before picking a database?</strong> Many engineers memorize brand names
                (“PostgreSQL for users, Cassandra for logs, Redis for cache”) without understanding <em>why</em> those
                engines behave differently under load. Every database difference boils down to two physical choices: how
                it lays out bytes on disk/RAM (B+Tree vs. LSM-tree vs. RAM hash), and whether it waits for replicas
                before saying “OK” (Latency vs. Consistency).
              </p>
              <p>
                Walk through the 100-byte puzzle at the top first: notice that rewriting an 8,192-byte page for a
                100-byte change creates <strong>82× Write Amplification</strong>, whereas keeping data only in RAM
                eliminates disk seeks at steep dollar cost. The three vocabulary cards introduce the exact terms—WAL,
                B+Tree, LSM-tree/SSTable, WAF/RAF/SAF, ACID, and PACELC—that the RUM Triangle on the next slide maps
                visually.
              </p>
            </>
          ),
        },
        {
          id: 'access-patterns-rum-overview',
          title: 'Access Patterns & The Read, Update, Memory (RUM) Conjecture',
          subtitle:
            'Why no single storage engine minimizes Read, Write/Update, and Memory Overhead simultaneously—grounded in Atomicity, Consistency, Isolation, Durability (ACID) and PACELC',
          tag: 'Concept · Storage First Principles',
          fragments: 3,
          takeaway:
            'Every database family sits at a deliberate vertex of the RUM Conjecture and PACELC theorem; pick your engine to match your Step 4 access pattern.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <RumTriangleSvg />

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. B+Tree (Read + Space Optimized)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Maintains a sorted tree of 8 KB pages with single-record lookup in <code>3–4</code> hops. Pays
                      high <strong>Update/Write Amplification</strong> because updating 100 bytes dirties and rewrites
                      an entire 8 KB page.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. LSM-Tree (Update + Space Optimized)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Log-Structured Merge-trees (<strong>LSM-trees</strong>) absorb writes sequentially in RAM and
                      append immutable files. Pays higher <strong>Read Overhead</strong> (checking multiple SSTable
                      levels) and background compaction CPU/I/O.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">3. Hash / RAM (Read + Update)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In-memory hash tables (<code>Redis</code>) deliver <code>O(1)</code> reads and updates in
                      microseconds, paying steep <strong>Memory/Dollar Overhead</strong> (~$5–$15/GB-month vs. $0.023
                      for Object Storage).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Guided walkthrough of the diagram above:</strong> Start with the triangle on the left. Its three
                corners represent the three costs you want to shrink: <strong>Low Read Overhead (R)</strong> at the top,{' '}
                <strong>Low Update / Write Amplification (U)</strong> at bottom-left, and{' '}
                <strong>Low Memory / Space Amplification (M)</strong> at bottom-right. Notice where each engine dot
                sits: <em>B+Tree</em> sits between R and M (great reads and compact space, pays update cost);{' '}
                <em>LSM-Tree</em> sits between U and M (fast sequential writes and compact space, pays multi-file read
                cost); <em>Memory Hash</em> sits between R and U (microsecond reads and writes, pays high RAM cost).
              </p>
              <p>
                Now read the right panel top-to-bottom: <strong>PACELC</strong> extends CAP beyond network splits (
                <code>If Partition: A vs. C</code>) to everyday healthy traffic (<code>Else Normal: L vs. C</code>)—so
                even with zero failures, synchronous replication adds round-trip latency while async reads risk
                staleness.
              </p>
              <p>
                Athanassoulis et al. (EDBT 2016) formalized the <strong>RUM Conjecture</strong>: designing an access
                method lets you optimize at most <strong>two of the three</strong> overheads at the expense of the third.
              </p>
              <Callout kind="invariant" title="PACELC Completes CAP">
                While CAP only talks about network partitions (<code>P</code>), Daniel Abadi’s{' '}
                <strong>PACELC</strong> theorem reminds us that even during normal, partition-free operation (
                <code>E</code>), a distributed database still trades off <strong>Latency (L)</strong> vs.{' '}
                <strong>Consistency (C)</strong>—explaining why synchronous quorum writes pay cross-zone/cross-region
                RTT while async replicas return faster at the risk of stale reads.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Designing Access Methods: The RUM Conjecture',
              authors: 'Athanassoulis, M., Kester, M. S., Maas, L. M., Stoica, R., Idreos, S., Ailamaki, A. & Callaghan, M.',
              venue: 'EDBT (International Conference on Extending Database Technology)',
              year: 2016,
            },
            {
              label: 'Consistency Tradeoffs in Modern Distributed Database System Design (PACELC)',
              authors: 'Abadi, D. J.',
              venue: 'IEEE Computer, 45(2), pp. 37–42',
              year: 2012,
            },
          ],
        },
        {
          id: 'amplification-factors-derivation',
          title: 'Quantifying Write, Read & Space Amplification Factors',
          subtitle:
            'Deriving exact I/O multipliers for Write Amplification Factor (WAF), Read Amplification Factor (RAF), and Space Amplification Factor (SAF)',
          tag: 'Theory · I/O Cost Model',
          fragments: 0,
          takeaway:
            'Writing a 100-byte row triggers ~80× page-level WAF on a B+Tree vs. ~30–40× leveled compaction WAF on an LSM-tree—but LSM writes happen as high-bandwidth sequential appends.',
          visual: (
            <Derivation
              title="B+Tree vs. Leveled LSM-Tree Amplification Math"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define the Three Amplification Factors',
                  tex: '\\text{WAF} = \\frac{\\text{Bytes Written to Flash}}{\\text{Logical App Bytes}}, \\quad \\text{RAF} = \\frac{\\text{Bytes Read}}{\\text{Row Size}}, \\quad \\text{SAF} = \\frac{\\text{Disk Footprint}}{\\text{Live Data}}',
                  note: 'High WAF burns Solid-State Drive (SSD) program/erase endurance and steals write bandwidth; high RAF hurts point-read P99 latency; high SAF increases $/GB cost.',
                },
                {
                  label: 'B+Tree Random Update WAF (8 KB Page, 100 B Row)',
                  tex: '\\text{WAF}_{\\text{B+Tree}} \\approx \\frac{8192\\text{ B page} + 8192\\text{ B FPI WAL}}{100\\text{ B}} \\approx 82\\times \\text{–} 164\\times',
                  note: 'Updating 100 bytes dirties an 8 KB PostgreSQL page (plus a Full-Page Image in WAL after checkpoint to prevent torn pages), issued as random 4–8 KB IOPS.',
                },
                {
                  label: 'Leveled LSM-Tree Compaction WAF (Fanout T = 10, L = 4 Levels)',
                  tex: '\\text{WAF}_{\\text{Leveled-LSM}} \\approx T \\cdot (L - 1) \\approx 10 \\times 3 = 30\\times \\text{ (sequential I/O)}',
                  note: 'Each level L_i is T=10× larger than L_{i-1}. Merging L_{i-1} into L_i rewrites ~T bytes per 1 byte incoming, but entirely via large sequential SSD writes.',
                },
                {
                  label: 'LSM Point-Read RAF with Bloom Filters (p = 1% FP Rate)',
                  tex: '\\text{RAF}_{\\text{LSM}} \\approx 1 + p \\cdot L \\approx 1 + 0.01 \\times 4 = 1.04\\text{ SSTables}',
                  note: 'Without Bloom filters, a read might probe every SSTable level; a 10-bit/key Bloom filter eliminates ~99% of unnecessary disk reads for missing keys.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why <strong>sequential vs. random I/O</strong> matters as much as raw WAF: even if Leveled LSM has
                a WAF of 30×, those writes happen in large 64 MB sequential streams aligned with SSD erase blocks,
                delivering much higher sustained write throughput and lower SSD garbage-collection wear than 8 KB random
                B+Tree page flushes.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Log-Structured Merge-Tree (LSM-Tree)',
              authors: "O'Neil, P., Cheng, E., Gawlick, D. & O'Neil, E.",
              venue: 'Acta Informatica, 33(4), pp. 351–385',
              year: 1996,
            },
          ],
        },
      ],
    },
    {
      id: 'btree-vs-lsm-internals',
      number: '1.2.2',
      title: 'B+Tree vs. LSM-Tree Internals & Access-Pattern Schemas',
      depth: 'internals',
      prerequisites: ['1.2.1'],
      summary:
        'Look inside PostgreSQL 8 KB slotted pages, Write-Ahead Logs (WAL), and Multi-Version Concurrency Control (MVCC) versus LSM-tree MemTables, Bloom Filters, Sorted String Tables (SSTables), and tombstones.',
      terms: [
        'B+Tree',
        'Multi-Version Concurrency Control (MVCC)',
        'Log-Structured Merge-tree (LSM-tree)',
        'Sorted String Table (SSTable)',
        'Bloom Filter',
        'Tombstone',
      ],
      slides: [
        {
          id: 'btree-vs-lsm-architecture',
          title: 'Inside the Storage Engine: B+Tree Pages vs. LSM-Tree SSTables',
          subtitle:
            'How PostgreSQL/InnoDB mutates 8 KB pages in place versus how RocksDB/Cassandra buffers writes into immutable sorted files',
          tag: 'Internals · Disk & RAM Layout',
          fragments: 2,
          takeaway:
            'B+Trees optimize predictable point and range reads via shallow 3–4 level trees; LSM-trees absorb bursty writes via RAM MemTables and background compaction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BTreeVsLsmInternalsSvg />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">B+Tree MVCC &amp; Vacuum Reality</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      PostgreSQL never overwrites a row in place during an <code>UPDATE</code>; Multi-Version
                      Concurrency Control (<strong>MVCC</strong>) writes a new tuple version and leaves the old tuple for
                      in-flight readers until <code>AUTOVACUUM</code> reclaims it. Heavy update workloads on unindexed or
                      hot rows cause table bloat if Vacuum falls behind.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">LSM Tombstones &amp; Range-Scan Traps</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Deleting a key in an LSM-tree appends a <strong>Tombstone</strong> marker rather than erasing old
                      SSTables. Scanning a queue-like table with 100,000 deleted rows forces range queries to skip
                      100,000 tombstones before returning live data—causing sudden P99 spikes!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Guided walkthrough of Panels A &amp; B above:</strong> Look at <strong>Panel A (B+Tree)</strong>{' '}
                first: every write first appends sequentially to the <strong>WAL</strong> for crash safety, then modifies
                the target 8 KB leaf page inside the RAM Buffer Pool; later, dirty pages flush back to disk via random
                I/O, and inserting too many keys into <code>[51..99]</code> forces a page split. Now trace{' '}
                <strong>Panel B (LSM-Tree)</strong>: writes append to a <strong>Commit Log</strong> and insert into an
                in-memory sorted <strong>MemTable</strong> (zero random disk I/O!). When the MemTable reaches 64 MB, it
                flushes sequentially to immutable <strong>L0 SSTables</strong> paired with RAM <strong>Bloom Filters</strong>,
                which background compaction periodically merges down into disjoint <strong>L1–Lk</strong> levels.
              </p>
              <p>
                <strong>Rule of thumb on engine mechanics:</strong> Never use an LSM-tree Wide-Column store (Cassandra)
                as a FIFO job queue with heavy <code>INSERT</code> + <code>DELETE</code> churn! Every delete leaves
                tombstones that stall subsequent partition scans until compaction purges them (after{' '}
                <code>gc_grace_seconds</code>).
              </p>
            </>
          ),
        },
        {
          id: 'schema-comparison-sql-vs-cql',
          title: 'Worked Schema Comparison: Relational OLTP vs. Wide-Column Partitioning',
          subtitle:
            'Structured Query Language (SQL) normalized tables with B+Tree indexes vs. Cassandra Query Language (CQL) query-first LSM keys',
          tag: 'Internals · Physical Data Modeling',
          fragments: 0,
          takeaway:
            'Relational SQL models entities and joins once; Wide-Column CQL denormalizes tables directly around (partition_key, clustering_key) disk sort order.',
          visual: (
            <CodeWalkthrough
              title="SQL Relational OLTP vs. CQL Wide-Column Access-Pattern Modeling"
              filename="ledger_vs_events.sql"
              language="sql"
              code={`-- 1. RELATIONAL OLTP (PostgreSQL B+Tree + ACID)
CREATE TABLE accounts (
  account_id UUID PRIMARY KEY,
  balance_cents BIGINT NOT NULL CHECK (balance_cents >= 0)
);
BEGIN TRANSACTION ISOLATION LEVEL SERIALIZABLE;
  UPDATE accounts SET balance_cents = balance_cents - 5000 WHERE account_id = $1;
  UPDATE accounts SET balance_cents = balance_cents + 5000 WHERE account_id = $2;
COMMIT;

-- 2. WIDE-COLUMN LSM (Cassandra CQL Query-First Table)
CREATE TABLE device_events_by_month (
  tenant_id UUID,
  bucket_month TEXT,
  created_at TIMESTAMP,
  event_id TIMEUUID,
  payload TEXT,
  PRIMARY KEY ((tenant_id, bucket_month), created_at, event_id)
) WITH CLUSTERING ORDER BY (created_at DESC);`}
              steps={[
                {
                  title: 'Strict ACID Invariant on B+Tree Ledger',
                  lines: [2, 3, 4, 5],
                  tag: 'PostgreSQL DDL',
                  explanation:
                    'CHECK constraints and primary B+Tree index enforce balance >= 0 at the storage layer regardless of which application service writes.',
                },
                {
                  title: 'Multi-Row Atomic Debit + Credit',
                  lines: [6, 7, 8, 9],
                  tag: 'ACID Transaction',
                  explanation:
                    'WAL + MVCC guarantees both UPDATEs commit or abort together—preventing phantom money creation or partial debits.',
                },
                {
                  title: 'Compound Partition Key Prevents Unbounded Rows',
                  lines: [12, 13, 14, 15, 18],
                  tag: 'CQL Partition Key',
                  explanation:
                    '((tenant_id, bucket_month)) hashes to one Cassandra replica set and prevents a single busy tenant from growing an unbounded 100 GB partition.',
                },
                {
                  title: 'Clustering Key Sorts SSTables on Disk',
                  lines: [15, 18, 19],
                  tag: 'LSM Physical Sort',
                  explanation:
                    'created_at DESC lays rows sequentially inside SSTables—making "latest 50 events for tenant" a single sequential slice read with zero joins.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Compare the philosophy: in PostgreSQL, you normalize data around entities (<code>accounts</code>,{' '}
                <code>transfers</code>) and add secondary B+Tree indexes if a new query appears later. In Cassandra, you{' '}
                <strong>model one table per query</strong>, embedding time buckets (<code>bucket_month</code>) in the
                partition key so partitions stay bounded (&lt; 100 MB).
              </p>
            </>
          ),
        },
        {
          id: 'waf-raf-saf-comparison',
          title: 'Comparing Write, Read & Space Amplification Across Engines',
          subtitle:
            'Understanding why Size-Tiered LSM excels at pure write ingest while Leveled LSM balances read latency and disk footprint',
          tag: 'Internals · Amplification Profiles',
          fragments: 2,
          takeaway:
            'Size-Tiered compaction minimizes WAF (~10×) at the cost of 2× temporary disk space (SAF); Leveled compaction caps SAF (~1.1×) and RAF at the cost of ~30× WAF.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Typical Write Amplification Factor (WAF) on Small Random Key Updates"
                defaultScale="linear"
                items={[
                  {
                    label: 'Append-Only Object / WAL',
                    sublabel: 'Zero in-place updates (Amazon S3 / Kafka log)',
                    value: 1.4,
                    displayValue: '~1.0–1.4×',
                    tone: 'ok',
                  },
                  {
                    label: 'Size-Tiered LSM-Tree Compaction',
                    sublabel: 'Write-heavy Cassandra ingest',
                    value: 10,
                    displayValue: '~8–12× (seq)',
                    tone: 'teal',
                  },
                  {
                    label: 'Leveled LSM-Tree Compaction',
                    sublabel: 'RocksDB / balanced Read/Write SSTables',
                    value: 30,
                    displayValue: '~25–40× (seq)',
                    tone: 'purple',
                  },
                  {
                    label: 'B+Tree (8 KB Slotted Page + WAL)',
                    sublabel: 'PostgreSQL random 100 B updates (Write-Ahead Log)',
                    value: 82,
                    displayValue: '~50–120× (rand)',
                    tone: 'warn',
                  },
                ]}
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Size-Tiered vs. Leveled Space Amp (SAF)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Size-Tiered compaction waits until 4 similarly sized SSTables accumulate before merging them into
                      one giant file—requiring <strong>50% free disk headroom</strong> (SAF ≈ 2.0×) during major
                      compactions. Leveled compaction keeps L_max at ~90% of data, capping SAF near <code>1.11×</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Bloom Filters &amp; Block Cache Sizing</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      On an LSM-tree, size RAM to hold <strong>all Bloom filters + SSTable index blocks</strong> (typically
                      ~1.5–2% of raw dataset size). If Bloom filters evict from RAM, every negative lookup triggers disk
                      reads across every SSTable level!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Production sizing insight:</strong> Many teams provision Cassandra/RocksDB disks to 85% full and
                then experience catastrophic outage during Size-Tiered major compaction when disk hits 100%. Always cap
                Size-Tiered LSM disk utilization at <strong>≤ 50%</strong> (or use Leveled compaction with ≤ 75% disk
                ceiling).
              </p>
            </>
          ),
          references: [
            {
              label: 'RocksDB Architecture & Compaction Tuning Guide',
              authors: 'Meta Open Source / RocksDB Team',
              venue: 'RocksDB Documentation',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-btree-vs-lsm',
          title: 'Diagnostic Check: B+Tree vs. LSM-Tree Internals',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.2',
          fragments: 0,
          takeaway:
            'B+Trees rewrite full 8 KB pages with random I/O on small mutations, while LSM-trees turn writes into sequential appends—at the cost of compaction I/O and tombstone scan penalties.',
          visual: (
            <CheckQuestion
              scenario="A high-throughput telemetry service ingests 250,000 random 128-byte sensor updates/sec across a 10 TB working set larger than RAM, and occasionally queries by exact key (many keys do not exist yet). A teammate initially deploys an unpartitioned B+Tree engine and observes severe SSD IOPS saturation."
              prompt="Why does switching to a Leveled LSM-tree with Bloom Filters alleviate the write bottleneck—and what new overhead must you manage?"
              options={[
                {
                  id: 'a',
                  label: 'LSM buffers writes in a RAM MemTable and flushes sequential SSTables (eliminating random 8 KB page I/O); you must budget CPU/IO for background compaction and monitor tombstones',
                  detail: 'Bloom filters reject nonexistent keys in RAM without disk seeks, while compaction keeps SSTable levels bounded.',
                },
                {
                  id: 'b',
                  label: 'LSM updates 128-byte rows in place on disk without a Commit Log, eliminating all Write Amplification (WAF = 1×)',
                  detail: 'In-place byte mutations avoid SSTable merges and require zero compaction bandwidth.',
                },
                {
                  id: 'c',
                  label: 'LSM stores every row inside an Inverted Index so missing keys return instantly with zero memory overhead',
                  detail: 'Inverted Indexes eliminate Bloom filters and replace MemTables.',
                },
                {
                  id: 'd',
                  label: 'LSM disables MVCC and deletes rows immediately in O(1) disk seeks without leaving tombstones',
                  detail: 'Immediate disk deletion prevents scan latency spikes under delete-heavy workloads.',
                },
              ]}
              correctId="a"
              explanation="On a 10 TB dataset larger than RAM, updating random 128-byte keys in a B+Tree forces random 8 KB page reads and dirty-page flushes (high random IOPS + ~80× WAF). An LSM-tree absorbs writes in a Commit Log + in-memory MemTable and flushes sorted SSTables sequentially; Bloom filters handle nonexistent-key lookups in RAM. In exchange, you must budget disk bandwidth/CPU for leveled compaction (~30× sequential WAF) and avoid delete-heavy queue patterns that accumulate tombstones."
            />
          ),
          notes: (
            <>
              <p>
                Notice how Option B describes neither B+Tree nor LSM-tree—a Commit Log (or WAL) is always mandatory for
                crash durability, and Leveled LSM still pays ~25–40× sequential compaction WAF.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'seven-family-selection-matrix',
      number: '1.2.3',
      title: 'The 7-Family Storage Engine Selection Matrix',
      depth: 'mechanism',
      prerequisites: ['1.2.1', '1.2.2'],
      summary:
        'Compare all seven production storage families—Relational OLTP, Key-Value, Wide-Column, Document, Search, Time-Series, and Object/Blob—by access pattern, consistency, amplification, and anti-patterns.',
      terms: [
        'Relational Online Transaction Processing (OLTP)',
        'Key-Value (KV) Store',
        'Wide-Column Store',
        'Document Store',
        'Inverted Index',
        'Best Matching 25 (BM25)',
        'Hierarchical Navigable Small World (HNSW)',
        'Time-Series Database (TSDB)',
        'Erasure Coding (EC)',
      ],
      slides: [
        {
          id: 'storage-families-1-4',
          title: 'Storage Families 1–4: Relational OLTP, Key-Value, Wide-Column & Document',
          subtitle:
            'Core operational databases for transactions, sub-millisecond lookups, massive partitioned ingest, and nested aggregates',
          tag: 'Mechanism · Operational Stores',
          fragments: 4,
          takeaway:
            'Pick Relational OLTP for invariants/joins, KV for O(1) primary-key speed, Wide-Column for partitioned write scale, and Document when whole nested JSON trees mutate together.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    1. Relational OLTP (PostgreSQL / MySQL)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                    <div><strong>Engine:</strong> B+Tree + Heap + MVCC + WAL</div>
                    <div><strong>Sweet Spot:</strong> Joins, foreign keys, unique constraints, double-entry ledgers, multi-row ACID txns</div>
                    <div><strong>Scale Limit:</strong> ~10–50 TB or ~20K–50K write IOPS on 1 primary before sharding / NewSQL (CockroachDB, Spanner)</div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    2. Key-Value (KV) Store (DynamoDB / Redis)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                    <div><strong>Engine:</strong> Consistent-hash partitioned B-Tree/LSM (DynamoDB) or RAM Hash Table (Redis)</div>
                    <div><strong>Sweet Spot:</strong> Exact <code>Get/Put(key)</code> (&lt;1 ms Redis, single-digit ms DynamoDB), sessions, carts, feature flags</div>
                    <div><strong>Limit:</strong> No ad-hoc multi-attribute joins; Redis bounded by RAM cost; DynamoDB 400 KB item cap</div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    3. Wide-Column (Cassandra / ScyllaDB / Bigtable)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                    <div><strong>Engine:</strong> Masterless ring (or tablets) + LSM-tree MemTable/SSTables</div>
                    <div><strong>Sweet Spot:</strong> Massive write ingest, time-ordered partition slices <code>(pk, ck)</code>, tunable quorum (<code>R + W &gt; N</code>)</div>
                    <div><strong>Limit:</strong> Poor ad-hoc filtering; avoid secondary indexes across high-cardinality columns &amp; delete queues</div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={4} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">
                    4. Document Store (MongoDB / Couchbase)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                    <div><strong>Engine:</strong> Binary JSON (BSON) documents on WiredTiger B-Tree + secondary indexes</div>
                    <div><strong>Sweet Spot:</strong> Polymorphic catalogs, CMS, user profiles read/written as one self-contained aggregate</div>
                    <div><strong>Limit:</strong> 16 MB doc cap; normalized many-to-many joins and deep cross-shard txns degrade quickly</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>PostgreSQL JSONB vs. MongoDB:</strong> Modern PostgreSQL with <code>JSONB</code> + GIN indexes
                handles polymorphic attributes smoothly inside a transactional relational database—meaning you rarely need
                to introduce MongoDB solely for "flexible fields" unless you specifically want MongoDB’s native
                auto-sharded replica-set topology for document aggregates.
              </p>
            </>
          ),
          references: [
            {
              label: 'Dynamo: Amazon’s Highly Available Key-value Store',
              authors: 'DeCandia, G. et al.',
              venue: 'ACM SOSP',
              year: 2007,
            },
            {
              label: 'Cassandra: A Decentralized Structured Storage System',
              authors: 'Lakshman, A. & Malik, P.',
              venue: 'ACM SIGOPS Operating Systems Review, 44(2)',
              year: 2010,
            },
          ],
        },
        {
          id: 'storage-families-5-7',
          title: 'Storage Families 5–7: Search, Time-Series (TSDB) & Object Storage (S3)',
          subtitle:
            'Specialized engines using Inverted Indexes + Hierarchical Navigable Small World (HNSW) vectors, Gorilla XOR time chunks, and Reed–Solomon Erasure Coding (EC)',
          tag: 'Mechanism · Specialized Engines',
          fragments: 3,
          takeaway:
            'Search engines serve fuzzy/vector discovery via CDC (never as source of truth), TSDBs compress metrics 10× with O(1) chunk drops, and Object stores deliver 11 nines at ~$0.023/GB-mo.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    5. Search (Elasticsearch / OpenSearch)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                    <div><strong>Internals:</strong> Inverted Index (<code>term → postings</code>), Best Matching 25 (<strong>BM25</strong>), DocValues facets, <strong>HNSW</strong> vector Approximate Nearest Neighbor (<strong>ANN</strong>)</div>
                    <div><strong>Consistency:</strong> Near-Real-Time (NRT, ~1 s segment refresh); eventual only</div>
                    <div><strong>Rule:</strong> Sync from OLTP via Change Data Capture (CDC); never treat Search as System of Record!</div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    6. Time-Series Database (TSDB)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                    <div><strong>Examples:</strong> TimescaleDB, InfluxDB, Prometheus</div>
                    <div><strong>Internals:</strong> Time-chunk partitioning + Delta-of-Delta timestamps + <strong>Gorilla XOR</strong> float compression (~1.37 B/point)</div>
                    <div><strong>Rule:</strong> Retention uses <code>DROP CHUNK</code> in O(1) instead of expensive row <code>DELETE</code>s</div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    7. Object / Blob (Amazon S3 / GCS)
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                    <div><strong>Internals:</strong> Immutable Binary Large Objects (<strong>Blobs</strong>) + Reed–Solomon Erasure Coding (<strong>EC</strong>, e.g. 10+4 = <code>1.4×</code> vs <code>3×</code>)</div>
                    <div><strong>Stats:</strong> <code>99.999999999%</code> (11 nines) durability, ~$0.023/GB-mo, 40–150 ms Time-To-First-Byte (TTFB)</div>
                    <div><strong>Rule:</strong> Store media, logs, and Parquet lakes here; put metadata + Access Control Lists (ACLs) in Relational OLTP</div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why Erasure Coding replaces 3× replication for large blobs:</strong> Replicating 50 PB of video 3×
                requires 150 PB of raw disk (200% overhead). Splitting each stripe into <MathFormula tex="k = 10" /> data
                shards + <MathFormula tex="m = 4" /> parity shards via Reed–Solomon Erasure Coding tolerates up to 4
                simultaneous drive/rack failures while storing only <MathFormula tex="14/10 = 1.4\times" /> raw bytes (70
                PB instead of 150 PB)!
              </p>
            </>
          ),
          references: [
            {
              label: 'Gorilla: A Fast, Scalable, In-Memory Time Series Database',
              authors: 'Pelkonen, T. et al.',
              venue: 'VLDB Endowment, 8(12)',
              year: 2015,
            },
            {
              label: 'Efficient and Reliable Low-Latency Vector Search Using HNSW',
              authors: 'Malkov, Y. A. & Yashunin, D. A.',
              venue: 'IEEE TPAMI, 42(4)',
              year: 2020,
            },
            {
              label: 'Windows Azure Storage: A Highly Available Cloud Storage Service with Strong Consistency',
              authors: 'Calder, B. et al.',
              venue: 'ACM SOSP',
              year: 2011,
            },
          ],
        },
        {
          id: 'polyglot-decision-tree-antipatterns',
          title: 'Storage Decision Flowchart & Top Production Anti-Patterns',
          subtitle:
            'Choosing minimal polyglot combinations without introducing dual-write split-brain bugs',
          tag: 'Mechanism · Decision Matrix',
          fragments: 0,
          takeaway:
            'Default to PostgreSQL + Redis + Object Store (S3) until scale/access patterns strictly prove a need for Wide-Column, Search, or TSDB—and sync secondary stores via CDC, never dual writes.',
          visual: <StorageDecisionTreeSvg />,
          notes: (
            <>
              <p>
                <strong>Guided walkthrough of the Decision Tree above:</strong> Start at the left root box (<em>Workload
                Access</em> from Step 4 queries) and follow the four branches top-to-bottom: (1) immutable large blobs →{' '}
                <strong>Object Store (S3/GCS)</strong>; (2) typo-tolerant text, vector embeddings, or timestamped metrics
                → <strong>Search Engine</strong> or <strong>Time-Series DB</strong>; (3) multi-row ACID transactions,
                joins, and unique checks → <strong>Relational OLTP</strong>; (4) massive partitioned key/slice/document
                scale with fixed access patterns → <strong>Key-Value</strong>, <strong>Wide-Column</strong>, or{' '}
                <strong>Document</strong> store.
              </p>
              <Callout kind="pitfall" title="4 Classic Storage Anti-Patterns">
                <ul>
                  <li>
                    <strong>PostgreSQL as a Fuzzy Search Engine:</strong> <code>WHERE title ILIKE &apos;%shoes%&apos;</code>{' '}
                    cannot use a B+Tree prefix index and triggers full sequential table scans under load.
                  </li>
                  <li>
                    <strong>Elasticsearch as Primary System of Record:</strong> Split-brain or unrefreshed Lucene
                    segments drop writes; always treat PostgreSQL/DynamoDB as ground truth and project to Search via
                    Transactional Outbox + Debezium CDC.
                  </li>
                  <li>
                    <strong>Blobs in Relational Columns:</strong> Putting 5 MB images into <code>BYTEA</code> bloats
                    WAL, backups, and buffer cache; store the S3 URI in PostgreSQL instead.
                  </li>
                  <li>
                    <strong>App-Level Dual Writes:</strong> Writing to DB then calling <code>es.index()</code> in app
                    code leaks stale data on partial crashes—always derive secondary indexes from the primary commit log.
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'sota-storage-and-lab',
      number: '1.2.4',
      title: '2024–2026 SOTA Storage, Workload Simulator & Synthesis',
      depth: 'sota',
      prerequisites: ['1.2.2', '1.2.3'],
      summary:
        'Explore 2024–2026 disaggregated WAL/page stores, S3 Conditional Writes & Iceberg lakes, Zoned Namespaces (ZNS) SSDs, test workloads in the Step-0 POE StorageSelectionMatrixLab, and validate mastery.',
      terms: [
        'Disaggregated Storage',
        'Amazon S3 Conditional Writes',
        'Zoned Namespaces (ZNS) SSD',
        'Hybrid Transactional/Analytical Processing (HTAP)',
      ],
      slides: [
        {
          id: 'sota-storage-2024-2026',
          title: '2024–2026 SOTA: Disaggregated WALs, Object-First Lakes & ZNS SSDs',
          subtitle:
            'How modern cloud architectures blur old boundaries across Write-Ahead Logs (WALs), Object Stores, and Zoned Namespaces (ZNS) Solid-State Drives (SSDs)',
          tag: 'State of the Art · Modern Storage Frontiers',
          fragments: 3,
          takeaway:
            'Modern systems disaggregate stateless compute from distributed WAL page stores (Neon/Aurora), run lock-free coordination on S3 Conditional Writes, and cut LSM WAF via ZNS SSDs.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Disaggregated WAL &amp; Branching</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>AWS Aurora</strong> and serverless <strong>Neon</strong> decouple PostgreSQL compute from a
                    multi-AZ Write-Ahead Log (WAL) + Page Server tier, enabling instant Read Replicas, scale-to-zero,
                    and copy-on-write database branching in seconds.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">2. S3 Conditional Writes &amp; Iceberg</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Amazon S3 Conditional Writes</strong> (<code>If-None-Match: *</code> / <code>If-Match</code>,
                    2024) let distributed systems perform Compare-And-Swap (CAS) directly on S3 without DynamoDB lock
                    tables—powering zero-coordinator <strong>Apache Iceberg</strong> lakes and <strong>S3 Express</strong>{' '}
                    single-digit-ms object tiers.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Hybrid Vector &amp; ZNS SSDs
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>pgvector</strong> (HNSW) + BM25 brings Hybrid Transactional/Analytical Processing (
                    <strong>HTAP</strong>) &amp; Retrieval-Augmented Generation (RAG) under 50M vectors into Postgres, while{' '}
                    <strong>Zoned Namespaces (ZNS)</strong> Solid-State Drives (SSDs) align LSM SSTables directly to
                    append-only flash zones—cutting device-level WAF near <code>1.0×</code>.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>What changed in 2024–2026:</strong> Previously, building an ACID table format (Delta Lake /
                Apache Iceberg) on Object Storage required an external lock service (DynamoDB or ZooKeeper) because S3
                lacked atomic conditional PUTs. With native <code>If-Match</code> (ETag) and <code>If-None-Match</code>{' '}
                support on S3 and GCS, object storage itself now serves as a linearizable metadata commit anchor!
              </p>
            </>
          ),
          references: [
            {
              label: 'Amazon Aurora: Design Considerations for High Throughput Cloud-Native Relational Databases',
              authors: 'Verbitski, A. et al.',
              venue: 'ACM SIGMOD',
              year: 2017,
            },
            {
              label: 'Amazon S3 Conditional Requests & S3 Express One Zone Architecture',
              authors: 'AWS Storage Engineering',
              venue: 'AWS Documentation & Launch Notes',
              year: 2024,
            },
          ],
        },
        {
          id: 'storage-selection-matrix-lab-slide',
          title: 'Interactive Lab: Storage Engine Selection Matrix & Workload Simulator',
          subtitle:
            'Predict at Step 0 (POE), inspect access constraints & amplification trade-offs, and evaluate all 7 storage families',
          tag: 'Interactive Lab · POE Simulator',
          fragments: 0,
          takeaway:
            'Match query shape, ACID scope, write rate, and storage scale systematically across all 7 engine families to prevent ledger double-spends, SSD stalls, and 10× cost blowups.',
          visual: <StorageSelectionMatrixLab />,
          notes: (
            <>
              <p>
                Work through all four production scenarios starting at <strong>Step 0 (Predict)</strong> before stepping
                to the scorecard:
              </p>
              <ol>
                <li>
                  <strong>Double-Entry Payments Ledger:</strong> Why multi-row atomic ACID constraints mandate
                  Relational OLTP (PostgreSQL) and make eventual-consistency Wide-Column/Search dangerous.
                </li>
                <li>
                  <strong>Connected Fleet IoT Telemetry:</strong> Why 500K/sec time-ordered appends favor TSDB Gorilla
                  XOR compression + O(1) <code>DROP CHUNK</code> over B+Tree row <code>DELETE</code>s.
                </li>
                <li>
                  <strong>E-Commerce Catalog Search:</strong> Why fuzzy text, BM25 ranking, multi-facet counts, and
                  HNSW vectors demand an Inverted Index fed via CDC.
                </li>
                <li>
                  <strong>50 PB Media Blobs:</strong> Why 11-nines Reed–Solomon Erasure Coding (~1.4× overhead at
                  $0.023/GB-mo) dominates 3× SSD replication.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-storage-selection-matrix',
          title: 'Diagnostic Check: End-to-End Storage Engine Selection',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.4',
          fragments: 0,
          takeaway:
            'Real production architectures combine specialized storage cleanly: OLTP for transactional state, Object Storage + CDN for large blobs, and CDC-synced Search for discovery.',
          visual: (
            <CheckQuestion
              scenario="You are designing a B2B video-collaboration platform with three distinct data requirements: (1) Billing subscriptions and seat licenses requiring strict multi-row ACID invariants (1K RPS); (2) 20 PB of 4K MP4 video recordings (200 MB–4 GB each, immutable once uploaded); and (3) Sub-50 ms typo-tolerant full-text search across meeting transcripts with date/speaker facets."
              prompt="Which polyglot storage pairing matches each workload to its optimal engine without anti-patterns?"
              options={[
                {
                  id: 'a',
                  label: 'MongoDB for billing, PostgreSQL BYTEA for 20 PB videos, and Cassandra for transcript search',
                  detail: 'Storing MP4s in BYTEA gives ACID transactions on video chunks; Cassandra handles fuzzy text.',
                },
                {
                  id: 'b',
                  label: 'Elasticsearch as the single source of truth for billing, video metadata, and transcript search',
                  detail: 'One unified inverted index eliminates Change Data Capture pipelines.',
                },
                {
                  id: 'c',
                  label: 'DynamoDB for 20 PB video chunks (400 KB items), Redis for billing history, and PostgreSQL LIKE for search',
                  detail: 'DynamoDB auto-shards 4 GB videos into 400 KB items and Redis provides multi-row SQL.',
                },
                {
                  id: 'd',
                  label: 'PostgreSQL for ACID billing & metadata URIs, Amazon S3 + CDN for 20 PB videos, and Elasticsearch fed via CDC for transcript search',
                  detail: 'Matches B+Tree/MVCC to ACID billing, Erasure-Coded Object Storage to immutable 20 PB blobs, and Inverted Index + BM25 to faceted search.',
                },
              ]}
              correctId="d"
              explanation="PostgreSQL provides strict ACID transactions and relational constraints for billing and stores only lightweight video metadata/S3 URIs. Amazon S3 stores the 20 PB of immutable MP4s durably (11 nines via ~1.4× Erasure Coding at ~$0.023/GB-mo) behind a CDN. Elasticsearch/OpenSearch handles sub-50 ms fuzzy full-text and faceted transcript search via an Inverted Index + DocValues synced asynchronously from PostgreSQL via Change Data Capture (CDC)—avoiding dual-write drift, BYTEA bloat, and DynamoDB's 400 KB item limit."
            />
          ),
          notes: (
            <>
              <p>
                This synthesis completes Chapter 1: you now have both the <strong>7-Step Staff Design Loop</strong> and
                the quantitative <strong>Building-Block &amp; Storage Selection Matrix</strong> needed to tackle Capacity
                Math (Ch 2), APIs &amp; Idempotency (Ch 3), Caching &amp; Multi-Region (Ch 4), and Case Studies
                (Ch 7–8).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
