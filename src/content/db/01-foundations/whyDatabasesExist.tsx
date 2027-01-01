import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart } from '@/primitives';
import { FlatFileFailureLab } from './labs/FlatFileFailureLab';

function FlatFileSimpleSvg() {
  return (
    <svg
      viewBox="0 0 760 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="A small application reading and writing a tiny 100-row users.csv flat file directly on disk"
    >
      {/* App Box */}
      <rect x="28" y="54" width="224" height="118" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="140" y="88" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
        One Simple Program
      </text>
      <text x="140" y="110" textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">
        1. Load file into a RAM array
      </text>
      <text x="140" y="128" textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">
        2. Loop to find or edit a row
      </text>
      <text x="140" y="146" textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">
        3. Save file back to disk
      </text>

      {/* Arrows between App and Disk */}
      <line x1="252" y1="96" x2="386" y2="96" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="386,91 396,96 386,101" fill="var(--accent)" />
      <text x="322" y="86" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        write("users.csv")
      </text>

      <line x1="396" y1="132" x2="262" y2="132" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="262,127 252,132 262,137" fill="var(--ok)" />
      <text x="322" y="150" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        read("users.csv")
      </text>

      {/* Disk File Box */}
      <rect x="398" y="26" width="334" height="176" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="398" y="26" width="334" height="32" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="565" y="47" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        users.csv (100 rows · ~6 KiB on disk)
      </text>

      <text x="418" y="84" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        id,name,email,balance
      </text>
      <text x="418" y="106" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
        1,Alice,alice@acme.io,500
      </text>
      <text x="418" y="126" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
        2,Bob,bob@acme.io,300
      </text>
      <text x="418" y="146" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">
        3,Carol,carol@acme.io,940
      </text>
      <text x="418" y="166" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        … 97 more lines …
      </text>

      <rect x="418" y="176" width="294" height="18" rx="4" fill="var(--ok-soft)" />
      <text x="565" y="189" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--ok)">
        Single script · Tiny file · Fits in RAM · Works fine!
      </text>
    </svg>
  );
}

function DbmsFourPillarsSvg() {
  return (
    <svg
      viewBox="0 0 780 342"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="The four core pillars of a Database Management System (Chapters 3 through 9, plus SQL and Modeling in Chapter 2) and scale-out extensions for Distributed NewSQL (Chapter 10), Warehouses, Lakehouses, and AI Vector Indexes (Chapter 11), and Specialized Engines (Chapter 12)"
    >
      {/* Top: Applications */}
      <rect x="190" y="8" width="400" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="390" y="27" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Applications &amp; Concurrent Clients
      </text>
      <text x="390" y="43" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Ask WHAT they want: &quot;Find Maya&quot; · &quot;Transfer $200&quot;
      </text>

      {/* Arrow down */}
      <line x1="390" y1="52" x2="390" y2="70" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="385,68 390,76 395,68" fill="var(--accent)" />

      {/* Outer DBMS Shell */}
      <rect x="20" y="76" width="740" height="196" rx="12" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <text x="38" y="96" fontSize="11" fontWeight="700" letterSpacing="0.05em" fill="var(--accent)">
        DATABASE MANAGEMENT SYSTEM (SQL &amp; STORAGE CORE: CH 2–9 · SCALE-OUT &amp; SPECIALIZED: CH 10–12)
      </text>

      {/* Pillar 1: Query Processor */}
      <rect x="34" y="106" width="168" height="90" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="118" y="126" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        1. Query Processor
      </text>
      <text x="118" y="144" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Turns &quot;what you want&quot;
      </text>
      <text x="118" y="159" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        into the fastest plan
      </text>
      <text x="118" y="182" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent)">
        Chapters 2, 8–9
      </text>

      {/* Pillar 2: Transaction Manager */}
      <rect x="215" y="106" width="168" height="90" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="299" y="126" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        2. Transaction Mgr
      </text>
      <text x="299" y="144" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        ACID isolation &amp;
      </text>
      <text x="299" y="159" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        WAL crash recovery
      </text>
      <text x="299" y="182" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--purple)">
        Chapters 6–7
      </text>

      {/* Pillar 3: Index Engine */}
      <rect x="396" y="106" width="168" height="90" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="480" y="126" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        3. Index Engine
      </text>
      <text x="480" y="144" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Sorted lookup trees
      </text>
      <text x="480" y="159" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        (Root → Branch → Leaf)
      </text>
      <text x="480" y="182" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--ok)">
        Chapters 4–5
      </text>

      {/* Pillar 4: Storage & Buffer Pool */}
      <rect x="577" y="106" width="169" height="90" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="661" y="126" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        4. Storage &amp; Buffer Pool
      </text>
      <text x="661" y="144" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Fixed 8 KiB disk pages
      </text>
      <text x="661" y="159" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        &amp; hot RAM page cache
      </text>
      <text x="661" y="182" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--warn)">
        Chapter 3
      </text>

      {/* Scale-Out & Analytics Strip (Chapters 10–11) */}
      <rect x="34" y="208" width="350" height="52" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="48" y="227" fontSize="11" fontWeight="700" fill="var(--teal)">
        Ch 10: Distributed DBs &amp; NewSQL
      </text>
      <text x="48" y="244" fontSize="10" fill="var(--text-secondary)">
        Sharding, Raft/Paxos replication &amp; global txns (Spanner, CockroachDB, TiDB)
      </text>

      <rect x="396" y="208" width="350" height="52" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="410" y="227" fontSize="11" fontWeight="700" fill="var(--text)">
        Ch 11–12: Lakehouses, Vectors &amp; Specialized Engines
      </text>
      <text x="410" y="244" fontSize="9.6" fill="var(--text-secondary)">
        Cloud OLAP, Iceberg, Vector Search · Time-Series, Graph, Spatial, SQLite &amp; Redis
      </text>

      {/* Arrows down to Hardware */}
      <line x1="230" y1="272" x2="230" y2="288" stroke="var(--border-strong)" strokeWidth="2" />
      <polygon points="225,286 230,294 235,286" fill="var(--border-strong)" />
      <line x1="550" y1="272" x2="550" y2="288" stroke="var(--border-strong)" strokeWidth="2" />
      <polygon points="545,286 550,294 555,286" fill="var(--border-strong)" />

      {/* Hardware layer */}
      <rect x="60" y="294" width="310" height="40" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="215" y="312" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Main Memory (RAM)
      </text>
      <text x="215" y="327" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Fast (~100 ns) · Limited size · Wiped on power loss
      </text>

      <rect x="410" y="294" width="310" height="40" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="565" y="312" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Persistent Storage (NVMe SSD / Disk)
      </text>
      <text x="565" y="327" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Slower (~50 µs–5 ms) · Huge · Survives power loss
      </text>
    </svg>
  );
}

export const whyDatabasesExistTopic: Topic = {
  id: 'why-databases-exist',
  number: '1.1',
  title: 'Why Databases Exist',
  summary:
    'Start from a plain CSV file on disk, watch the three concrete ways flat files collapse under scale, concurrency, and power loss, and meet the four core responsibilities of a Database Management System.',
  status: 'ready',
  sections: [
    {
      id: 'from-flat-files-to-dbms',
      number: '1.1.1',
      title: 'From Flat Files to a Database Management System',
      depth: 'concept',
      summary:
        'Why plain files work for tiny single-script datasets, why they fail at scale, the four DBMS pillars, the ACID transaction contract, and how the RAM-vs.-disk cliff shapes every storage engine.',
      prerequisites: [
        'Basic programming (structs, arrays, hash maps)',
        'Reading and writing files on disk',
      ],
      terms: [
        'Flat File',
        'DBMS',
        'Linear Scan',
        'Index',
        'Buffer Pool',
        'Page (8 KiB)',
        'Transaction',
        'ACID',
        'Write-Ahead Log (WAL)',
        'Lost Update',
        'Crash Durability',
        'Data Independence',
        'Storage Hierarchy',
        'OS Page Cache',
        'fsync()',
      ],
      slides: [
        {
          id: 'flat-file-starts-simple',
          title: 'Start Simple: A Plain CSV File Works for 100 Rows',
          subtitle: 'If your data is tiny and only one program touches it at a time, you do not need a database at all.',
          tag: 'Starting Point',
          takeaway: 'When a dataset fits easily in RAM and has one single user, a plain CSV or JSON file is simple, fast, and completely sufficient.',
          visual: <FlatFileSimpleSvg />,
          terms: ['Flat File', 'CSV', 'RAM', 'Disk'],
          notes: (
            <>
              <p>
                Suppose you are building a small script to track 100 customer records. Storing them in a plain
                text file like <code>users.csv</code> or <code>users.json</code> is hard to beat: it requires
                zero setup, any text editor can inspect it, and loading all 6 KiB into an array or hash map in
                memory takes microseconds.
              </p>
              <p>
                Databases exist because real software quickly outgrows those comfortable assumptions. The
                moment your data grows larger than RAM, serves hundreds of simultaneous requests, or holds
                financial or user records that cannot be silently corrupted on a power cut, plain file reads
                and writes stop being enough.
              </p>
            </>
          ),
        },
        {
          id: 'three-things-break',
          title: 'Scale It Up — Three Things Break Immediately',
          subtitle: 'Step through what goes wrong the moment your CSV grows to millions of rows and real users arrive.',
          tag: 'The Problem',
          fragments: 2,
          takeaway: 'Plain files break along three axes at scale: O(N) linear searches, concurrent write races (lost updates), and half-finished crash corruption.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    1. Slow Search &amp; Painful Edits
                  </div>
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Finding 1 user in a 10M-row CSV (~1.2 GiB):
                  </p>
                  <div className="mono" style={{ padding: '0.45rem', background: 'var(--bg-code)', borderRadius: 5, fontSize: '0.76rem', marginBottom: '0.5rem' }}>
                    for line in users.csv: if id == 8421093
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Every lookup scans gigabytes linearly (O(N)). Worse, changing a name from <code>Al</code> to{' '}
                    <code>Alexander</code> shifts every byte after it, forcing you to rewrite the whole file!
                  </p>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    2. Concurrent Overwrites
                  </div>
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Two web servers edit Alice’s $500 balance at once:
                  </p>
                  <div className="mono" style={{ padding: '0.45rem', background: 'var(--bg-code)', borderRadius: 5, fontSize: '0.76rem', marginBottom: '0.5rem' }}>
                    W1 writes $600 → W2 overwrites $450
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Both workers read $500 before either saves. The second write silently clobbers the first —
                    a <strong>Lost Update</strong> where $100 vanishes with zero error messages.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Crash Corruption
                  </div>
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Power fails halfway through a $200 transfer:
                  </p>
                  <div className="mono" style={{ padding: '0.45rem', background: 'var(--bg-code)', borderRadius: 5, fontSize: '0.76rem', marginBottom: '0.5rem' }}>
                    alice,$300 (saved) · bob,$300 (⚡ lost!)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Alice was debited, Bob was never credited, or a file line was cut in half mid-write. On
                    reboot, the file is permanently inconsistent.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Linear Scan', 'Lost Update', 'Crash Corruption'],
          notes: (
            <>
              <p>
                Every backend engineer eventually tries the tempting shortcut: <em>"Can’t I just put a file lock
                around <code>users.csv</code>?"</em>
              </p>
              <Callout kind="pitfall" title="Why a Single File Lock Still Fails in Production">
                A coarse lock around the entire file prevents simultaneous overwrites, but creates two fatal
                problems: (1) <strong>throughput collapses</strong> because updating Alice blocks every reader
                and writer touching Bob, Carol, or millions of other rows; and (2) <strong>locks do not
                survive power loss</strong> — if the server crashes halfway through modifying two rows or
                rewriting a file, the lock disappears on reboot while the half-finished corruption remains on
                disk.
              </Callout>
            </>
          ),
        },
        {
          id: 'four-core-pillars',
          title: 'Enter the DBMS: Four Core Pillars & the 12-Chapter Roadmap',
          subtitle: 'Instead of every app reinventing pages, indexes, locks, and crash recovery, a DBMS provides all four — then scales them across clusters, cloud warehouses, and specialized engines.',
          tag: 'Mental Model',
          takeaway: 'Every DBMS builds on four single-node pillars — Storage & Buffer Pool (Ch 3), Indexes (Ch 4–5), Transactions & WAL (Ch 6–7), Relational SQL & Query Processing (Ch 2, 8–9) — then extends into NewSQL (Ch 10), Warehouses/Lakehouses/Vector DBs (Ch 11), and Specialized Engines (Ch 12).',
          visual: <DbmsFourPillarsSvg />,
          terms: ['DBMS', 'Query Processor', 'Transaction Manager', 'Index Engine', 'Buffer Pool', 'Page (8 KiB)', 'Data Independence'],
          notes: (
            <>
              <p>
                Notice how cleanly the four core pillars map to the flat-file failures we just observed — and how
                Chapters 10–11 extend them beyond one server:
              </p>
              <ol>
                <li>
                  <strong>Relational Modeling &amp; SQL Mastery (Chapter 2):</strong> Translates ER/EER models,
                  calculi, 4NF/5NF, window functions, recursion, and bitemporal constraints into clean declarative schemas.
                </li>
                <li>
                  <strong>Storage &amp; Buffer Pool (Chapter 3):</strong> Splits tables into fixed-size{' '}
                  <strong>8 KiB disk pages (blocks)</strong> so updating one row never rewrites an entire file,
                  and keeps frequently used pages hot inside an in-RAM <strong>Buffer Pool</strong>.
                </li>
                <li>
                  <strong>Index Engine (Chapters 4–5):</strong> Maintains sorted tree lookup structures
                  (<strong>Root → Internal branches → Leaf pages</strong>) — like a textbook index — so point
                  lookups jump straight to the matching page in O(log N) instead of scanning millions of rows.
                </li>
                <li>
                  <strong>Transaction Manager &amp; WAL (Chapters 6–7):</strong> Coordinates concurrent writers
                  with fine-grained locks/versions and records every change in a durable{' '}
                  <strong>Write-Ahead Log (WAL)</strong> so crashes never leave half-finished updates behind.
                </li>
                <li>
                  <strong>Query Processor (Chapters 8–9):</strong> Accepts a declarative request (<em>what</em>{' '}
                  you want) and automatically chooses an efficient execution plan (<em>how</em> to compute it).
                </li>
                <li>
                  <strong>Scale-Out, Analytics &amp; Specialized Engines (Chapters 10–12):</strong> Replicates and
                  shards transactions across machines in <strong>Distributed DBs &amp; NewSQL (Ch 10)</strong>, separates
                  storage from compute for petabyte-scale <strong>Cloud Data Warehouses, Lakehouses &amp; AI Vector
                  Indexes (Ch 11)</strong>, and builds domain-specific <strong>TSDB, Graph, Spatial, Embedded SQLite
                  &amp; In-Memory Redis/Valkey engines (Ch 12)</strong>.
                </li>
              </ol>
              <Callout kind="invariant" title="Data Independence: Ask What, Not How">
                Edgar F. Codd’s breakthrough insight (1970) was <strong>Physical Data Independence</strong>:
                your application code asks for <em>&quot;all orders for Maya&quot;</em> without hardcoding file
                byte offsets, page layouts, or which index to traverse. You can add a new index, reorganize disk
                layout, or upgrade storage hardware without rewriting application logic.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Relational Model of Data for Large Shared Data Banks',
              authors: 'E. F. Codd',
              venue: 'Communications of the ACM, Vol. 13, No. 6',
              year: 1970,
              note: 'Introduced physical data independence and the relational model.',
            },
            {
              label: 'Architecture of a Database System',
              authors: 'Joseph M. Hellerstein, Michael Stonebraker, James Hamilton',
              venue: 'Foundations and Trends in Databases, Vol. 1, No. 2',
              year: 2007,
              note: 'Canonical architectural survey of the major subsystems inside a modern DBMS.',
            },
          ],
        },
        {
          id: 'acid-transaction-contract',
          title: 'The Transaction Contract: ACID in Plain Engineering English',
          subtitle: 'A Transaction wraps multiple steps between BEGIN and COMMIT/ROLLBACK into one indivisible promise enforced by Chapters 6–7.',
          tag: 'Core Contract',
          fragments: 3,
          takeaway: 'ACID turns fragile multi-step mutations into an all-or-nothing (Atomicity), invariant-preserving (Consistency), conflict-free (Isolation), crash-proof (Durability) unit of work.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="mono"
                style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-code)',
                  border: '1px solid var(--border-strong)',
                  fontSize: '0.78rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.4rem',
                }}
              >
                <span>
                  <strong style={{ color: 'var(--accent)' }}>BEGIN TRANSACTION</strong> → Debit Alice (-$200) → Credit Bob (+$200) →{' '}
                  <strong style={{ color: 'var(--ok)' }}>COMMIT</strong>{' '}
                  <span style={{ color: 'var(--text-muted)' }}>(or</span>{' '}
                  <strong style={{ color: 'var(--danger)' }}>ROLLBACK</strong>{' '}
                  <span style={{ color: 'var(--text-muted)' }}>on error/crash)</span>
                </span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.73rem' }}>Alice $500 + Bob $300 = $800</span>
              </div>

              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      A — Atomicity (All-or-Nothing)
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Either <strong>both</strong> Alice (-$200) and Bob (+$200) succeed, or{' '}
                      <strong>neither</strong> takes effect. If power fails mid-transfer, the DBMS automatically
                      executes a clean <strong>ROLLBACK</strong> (undoing uncommitted changes).
                    </p>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--danger)' }}>
                      Prevents half-finished transfers · Ch 7
                    </div>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      C — Consistency (Invariants Preserved)
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A transaction moves the database from one valid state to another — preserving schema rules
                      (types, unique keys, foreign keys, <code>balance &gt;= 0</code>) and total bank money ($800).
                    </p>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>
                      DB constraints + app invariants · Ch 1–2 &amp; 6
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      I — Isolation (Safe Concurrency)
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Simultaneous transactions (+$100 and -$50 on Alice) cannot see each other’s{' '}
                      <strong>uncommitted</strong> intermediate edits or clobber one another with a Lost Update.
                    </p>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--purple)' }}>
                      Fine-grained row locks &amp; Multi-Version Concurrency Control (MVCC) · Ch 6
                    </div>
                  </div>
                </Fragment>

                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      D — Durability (Survives Crashes)
                    </div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Once <code>COMMIT</code> returns OK, the DBMS has flushed the change to a sequential{' '}
                      <strong>Write-Ahead Log (WAL)</strong> on persistent storage — it will never vanish on a
                      reboot.
                    </p>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ok)' }}>
                      WAL + fsync() before COMMIT ack · Ch 7
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Transaction', 'ACID', 'Atomicity', 'Consistency', 'Isolation', 'Durability', 'Write-Ahead Log (WAL)', 'COMMIT', 'ROLLBACK'],
          notes: (
            <>
              <p>
                A <strong>Transaction</strong> is the programmer’s boundary for grouping one or more reads and
                writes into a single logical unit of work: you open it with <code>BEGIN TRANSACTION</code>,
                finish with <code>COMMIT</code> to make every change permanently visible at once, or cancel with{' '}
                <code>ROLLBACK</code> to leave zero trace.
              </p>
              <Callout kind="invariant" title="Staff-Level Nuance on the 'C' in ACID">
                As Martin Kleppmann notes in <em>DDIA</em>, Atomicity, Isolation, and Durability are strictly
                properties of the <strong>database engine</strong>, whereas <strong>Consistency</strong> is a
                shared contract: the DBMS enforces declarative constraints (unique Primary Keys, checked Foreign
                Keys, <code>CHECK (balance &gt;= 0)</code>), while your application code is responsible for
                writing a valid transaction (e.g., remembering to include both the debit and the credit).
              </Callout>
              <p>
                In <strong>Chapter 6</strong> we unpack real-world Isolation levels (Read Committed, Snapshot
                Isolation, Serializable) and why default production databases rarely run full serializability
                without explicit configuration. In <strong>Chapter 7</strong> we build the exact{' '}
                <strong>Write-Ahead Log (WAL)</strong> and ARIES recovery algorithm that implement Atomicity and
                Durability under arbitrary power failures.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Transaction Concept: Virtues and Limitations',
              authors: 'Jim Gray',
              venue: 'Proceedings of the 7th International Conference on Very Large Data Bases (VLDB)',
              year: 1981,
              note: 'Foundational paper formalizing transactions, atomicity, durability, and logging.',
            },
          ],
        },
        {
          id: 'hardware-speed-gap',
          title: 'The Physics Behind Every Database: RAM vs. Disk Speed',
          subtitle: 'Toggle between Log₁₀ and Linear scale to feel the 500×–50,000× cliff between memory and persistent storage.',
          tag: 'Systems Intuition',
          takeaway: 'RAM is ~500× faster than an NVMe SSD but volatile; every storage engine bridges this exact speed-vs.-durability chasm — and plain write() is NOT durable until fsync().',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <MetricChart
                title="Typical Data Access Latency Across the Storage Hierarchy (Nanoseconds)"
                defaultScale="log"
                items={[
                  {
                    label: 'CPU L1 Cache',
                    sublabel: 'Fastest tiny scratchpad inside a CPU core',
                    value: 1,
                    displayValue: '~1 ns',
                    tone: 'ok',
                  },
                  {
                    label: 'Main Memory (RAM / DRAM)',
                    sublabel: 'Fast, byte-addressable, but volatile (wiped on power loss)',
                    value: 100,
                    displayValue: '~100 ns',
                    tone: 'teal',
                  },
                  {
                    label: 'NVMe SSD (Random 4–8 KiB Read)',
                    sublabel: 'Persistent flash storage — ~500× slower than RAM',
                    value: 50000,
                    displayValue: '~50 µs',
                    tone: 'accent',
                  },
                  {
                    label: 'Datacenter Network Round-Trip',
                    sublabel: 'Talking to a replica or cloud object store (Ch 10–11)',
                    value: 250000,
                    displayValue: '~250 µs',
                    tone: 'purple',
                  },
                  {
                    label: 'Spinning Hard Disk (HDD Seek)',
                    sublabel: 'Moving a mechanical arm — ~50,000× slower than RAM',
                    value: 5000000,
                    displayValue: '~5 ms',
                    tone: 'danger',
                  },
                ]}
                footnote="Order-of-magnitude latencies on modern server hardware. 1 microsecond (µs) = 1,000 ns; 1 millisecond (ms) = 1,000,000 ns."
              />

              <div
                className="panel-box"
                style={{
                  borderLeft: '4px solid var(--accent)',
                  padding: '0.55rem 0.75rem',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '0.5rem',
                  fontSize: '0.77rem',
                }}
              >
                <div>
                  <strong style={{ color: 'var(--danger)' }}>Flat-File Linear Scan Math:</strong>{' '}
                  <span className="mono">1.00 GiB ÷ ~2.0 GiB/s NVMe ≈ 500 ms</span> (~2 lookups/sec max)
                </div>
                <div>
                  <strong style={{ color: 'var(--ok)' }}>4-Hop Index Lookup Math:</strong>{' '}
                  <span className="mono">4 × 8 KiB = 32 KiB · 4 × 50 µs ≈ 0.2 ms</span> cold (~50 µs warm)
                </div>
              </div>
            </div>
          ),
          terms: ['Storage Hierarchy', 'RAM', 'NVMe SSD', 'HDD', 'volatile memory', 'persistent storage', 'OS Page Cache', 'fsync()'],
          notes: (
            <>
              <p>
                Click <strong>Linear scale</strong> above: L1 cache, RAM, and even NVMe SSD reads shrink to a
                tiny sliver next to a single spinning-disk seek, and RAM vanishes completely next to an SSD!
              </p>
              <p>
                This hardware reality creates the central tension of all database engineering:
              </p>
              <ul>
                <li>
                  <strong>Fast memory (RAM) is volatile and expensive:</strong> If power drops, RAM resets to
                  zeros. Storing 50 TiB of data purely in RAM costs a small fortune.
                </li>
                <li>
                  <strong>Persistent storage (SSD/HDD) is cheap and durable, but slower and block-oriented:</strong>{' '}
                  Hardware always reads and writes fixed-size blocks (4 KiB–16 KiB). Sequential scans achieve
                  multi-GiB/s bandwidth (~2.0 GiB/s on a typical NVMe drive), so scanning 1.00 GiB linearly takes
                  <code>1.00 GiB / 2.0 GiB/s ≈ 500 ms</code>, whereas jumping directly to 4 index pages (32 KiB)
                  takes <code>4 × 50 µs = 200 µs (0.2 ms)</code> cold — or just <code>~50 µs</code> when the
                  upper 3 levels sit hot in the RAM Buffer Pool.
                </li>
              </ul>
              <Callout kind="production" title="The OS Page Cache & fsync() Durability Trap">
                Calling a plain POSIX <code>write()</code> syscall and receiving return code <code>0</code> does{' '}
                <strong>NOT</strong> mean your bytes reached the SSD! The operating system copies written bytes
                into its volatile in-RAM <strong>OS Page Cache</strong> and flushes them lazily seconds later. If
                the application crashes, the OS still flushes them — but if the machine loses power or kernel-panics,
                those "written" bytes evaporate. To guarantee true ACID Durability, databases must issue{' '}
                <code>fsync()</code> (or <code>fdatasync()</code>) to force the OS and drive controller to commit
                bytes to persistent media before acknowledging <code>COMMIT</code> (covered in depth in Ch 3 &amp;
                Ch 7).
              </Callout>
              <Callout kind="invariant" title="Why Every Future Chapter (Ch 2–11) Cares About These Numbers">
                Every mechanism across Chapters 3–11 traces straight back to this latency hierarchy: caching hot
                8 KiB pages in a Buffer Pool (Ch 3), wide shallow B+Trees needing only 3–4 reads for 100M rows
                (Ch 4), turning random writes into sequential appends via LSM-Trees &amp; WAL (Ch 5 &amp; Ch 7),
                overlapping network round-trip times (<code>~250 µs</code>) in distributed consensus/NewSQL (Ch 10), and pruning petabyte
                columnar files on cloud object storage &amp; vector indexes (Ch 11).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Designing Data-Intensive Applications (DDIA)',
              authors: 'Martin Kleppmann',
              venue: "O'Reilly Media",
              year: 2017,
              note: 'Chapter 3 explores how hardware access patterns shape storage engines.',
            },
          ],
        },
        {
          id: 'flat-file-failure-lab',
          title: 'Interactive Lab: Watch a Flat File Fail vs. a Database Engine',
          subtitle: 'Now apply the four pillars, ACID contract, and I/O math side-by-side across all three failure scenarios.',
          tag: 'Interactive Lab',
          takeaway: 'A DBMS turns 500 ms O(N) disk scans into ≤0.2 ms O(log N) lookups, isolates concurrent updates, and enforces all-or-nothing WAL crash recovery.',
          visual: <FlatFileFailureLab />,
          terms: ['Flat File', 'DBMS', 'Index', 'Buffer Pool', 'ACID', 'Write-Ahead Log (WAL)', 'Lost Update', 'Crash Durability'],
          notes: (
            <>
              <p>
                Walk through all three tabs above — every term you see now connects directly to the pillars and
                ACID contract we just defined:
              </p>
              <ul>
                <li>
                  <strong>Scenario A (10M-Row Search):</strong> Reading ~1.00 GiB sequentially (~500 ms) for one
                  user in an unsorted CSV versus traversing 4 × 8 KiB sorted index pages (32 KiB total: ~0.2 ms
                  cold, or ~50 µs warm when the top 3 index levels stay hot in the Buffer Pool).
                </li>
                <li>
                  <strong>Scenario B (Concurrent Transfers):</strong> Notice how silent the flat-file Lost Update
                  is. No exception is thrown; HTTP logs report <code>200 OK</code> for both requests while $100
                  disappears. ACID Isolation serializes conflicting writes to Alice’s row while leaving Bob and
                  Carol unblocked.
                </li>
                <li>
                  <strong>Scenario C (Power Loss):</strong> Real servers suffer kernel panics, OOM kills, and
                  power faults. Because the Write-Ahead Log (WAL) contains no <code>COMMIT</code> record, crash
                  recovery rolls back Alice’s debit cleanly, preserving the $800 bank invariant.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'why-dbms-check',
          title: 'Retrieval Check: Why "In-Memory Hash Map + Periodic File Dump" Fails',
          subtitle: 'Evaluate a tempting Staff-level architecture shortcut against ACID Durability and OS crash semantics.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineer proposes skipping a database for a payment ledger: 'Keep every account balance in a RAM hash map protected by a mutex for O(1) speed, and dump the map to balances.json every 30 seconds.'"
              prompt="What is the most critical production flaw with this design?"
              options={[
                {
                  id: 'a',
                  label: 'A sudden crash loses up to 30 seconds of already-confirmed payments — and overwriting balances.json directly risks a torn, unreadable file on power loss',
                  detail: 'Violates ACID Durability (30 s RPO) and lacks atomic crash-safe persistence',
                },
                {
                  id: 'b',
                  label: 'Writing to a temp file and calling rename() eliminates the 30-second data-loss window completely',
                  detail: 'Atomic rename prevents torn files, not the loss of unpersisted RAM state',
                },
                {
                  id: 'c',
                  label: 'Holding a global mutex around the RAM hash map makes updates durable across kernel panics',
                  detail: 'Mutexes coordinate threads in volatile RAM, not persistent media',
                },
                {
                  id: 'd',
                  label: 'Replacing JSON with binary Protocol Buffers eliminates both lost updates and mid-crash corruption',
                  detail: 'Encoding format shrinks payload size without providing transactions or WAL recovery',
                },
              ]}
              correctId="a"
              explanation="RAM gives ~100 ns speed, but vanishes on power loss. Confirming a payment to a customer before flushing a WAL record with fsync() violates ACID Durability — losing up to 30 seconds of confirmed payments on a crash (even if you use atomic temp-file + fsync + rename to avoid torn JSON files!). A global mutex only prevents in-memory thread races (and hurts concurrency), and binary serialization does not add crash recovery."
            />
          ),
          terms: ['ACID', 'Durability', 'OS Page Cache', 'fsync()', 'Write-Ahead Log (WAL)'],
          notes: (
            <p>
              Even real in-memory databases (like Redis configured with an append-only file <code>appendfsync always</code>) must
              pair RAM structures with an <code>fsync()</code>-flushed Write-Ahead Log to avoid a multi-second
              data-loss window (a nonzero <strong>Recovery Point Objective (RPO)</strong> — the maximum time window of
              committed writes a crash can lose). Atomic temp-file + <code>fsync()</code> +{' '}
              <code>rename()</code> prevents half-written torn JSON snapshots on disk, but never recovers mutations
              that happened in volatile RAM between 30-second dumps.
            </p>
          ),
        },
      ],
    },
  ],
};
