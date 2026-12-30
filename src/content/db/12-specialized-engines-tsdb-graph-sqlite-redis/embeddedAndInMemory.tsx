import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { SpecializedEnginesLab } from './labs/SpecializedEnginesLab';

/* =========================
   Inline SVG Diagrams (12.2)
   ========================= */

function SqliteRollbackVsWalSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of SQLite legacy DELETE rollback journal locking versus WAL append-only file with shared-memory wal-index enabling concurrent readers and single writer"
    >
      {/* Left: Rollback Journal (DELETE) */}
      <rect x="8" y="8" width="394" height="190" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="205" y="27" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--danger)">
        1. Legacy Rollback Journal (DELETE Mode)
      </text>
      <text x="205" y="41" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Original pages saved to -journal; .db overwritten in place
      </text>

      <rect x="22" y="52" width="366" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="205" y="70" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
        UNLOCKED → SHARED → RESERVED → PENDING → EXCLUSIVE
      </text>
      <text x="205" y="86" textAnchor="middle" fontSize="7.6" fill="var(--danger)">
        PENDING blocks new readers; EXCLUSIVE kicks ALL readers out!
      </text>

      <rect x="22" y="106" width="174" height="42" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="109" y="123" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">
        app.db (Overwritten)
      </text>
      <text x="109" y="138" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2× fsync + unlink(journal)
      </text>

      <rect x="214" y="106" width="174" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="301" y="123" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text)">
        app.db-journal
      </text>
      <text x="301" y="138" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Pre-image backup pages
      </text>

      <text x="205" y="170" textAnchor="middle" fontSize="7.8" fill="var(--danger)" fontWeight="650">
        Readers &amp; Writers BLOCK EACH OTHER!
      </text>
      <text x="205" y="185" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        1 writer + concurrent web requests = constant SQLITE_BUSY
      </text>

      {/* Right: WAL + -shm */}
      <rect x="418" y="8" width="394" height="190" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="615" y="27" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--ok)">
        2. Write-Ahead Log (WAL + -shm Hash Index)
      </text>
      <text x="615" y="41" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        New pages appended sequentially to -wal; .db stays clean!
      </text>

      <rect x="432" y="52" width="174" height="58" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="519" y="69" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">
        app.db-wal (Append-Only)
      </text>
      <text x="519" y="84" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        [F1: p4][F2: p9][F3: p4*]
      </text>
      <text x="519" y="99" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Commit = 1 sequential append!
      </text>

      <rect x="622" y="52" width="176" height="58" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="710" y="69" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent)">
        app.db-shm (mmap Hash)
      </text>
      <text x="710" y="84" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
        page# → latest frame ≤ mx
      </text>
      <text x="710" y="99" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        Snapshot Isolation via mxFrame
      </text>

      <rect x="432" y="120" width="366" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="615" y="140" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">
        Checkpoint: copies committed frames from -wal → app.db (every ~1,000 pages)
      </text>

      <text x="615" y="170" textAnchor="middle" fontSize="7.8" fill="var(--ok)" fontWeight="650">
        Multiple Readers + 1 Writer run CONCURRENTLY!
      </text>
      <text x="615" y="185" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Requirement: all processes share host kernel page cache (never NFS!)
      </text>
    </svg>
  );
}

function RedisEpollAndCowSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Redis and Valkey single-threaded epoll event loop alongside OS fork Copy-on-Write RDB snapshot mechanics and Valkey 8.0 multi-threaded I/O offload"
    >
      {/* Left: Single-Threaded Event Loop */}
      <rect x="8" y="8" width="394" height="186" rx="9" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="205" y="27" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--accent)">
        1. Redis Event Loop vs. Valkey 8.0 I/O Threads
      </text>

      <rect x="22" y="40" width="366" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="34" y="56" fontSize="8" fontWeight="700" fill="var(--accent)">
        Classic Redis: 1 Main Thread (epoll + Parse + Execute + Write)
      </text>
      <text x="34" y="72" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        epoll_wait() → read() → RESP parse → Dict/Skiplist → write()
      </text>
      <text x="34" y="88" fontSize="7.5" fill="var(--text-secondary)">
        Zero mutexes/latches on data structures, but 1 core saturates on TLS/RESP!
      </text>

      <rect x="22" y="112" width="366" height="68" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="34" y="128" fontSize="8" fontWeight="700" fill="var(--ok)">
        Valkey 8.0 (2024): Multi-Threaded I/O Offload
      </text>
      <text x="34" y="144" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        I/O Pool: socket read + TLS + RESP parse + reply encode
      </text>
      <text x="34" y="160" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        Main Thread: executes commands sequentially (100% atomic!)
      </text>
      <text x="34" y="173" fontSize="7.3" fill="var(--text-muted)">
        Up to ~1M+ RPS on 1 node with zero cross-thread locks on keys!
      </text>

      {/* Right: fork() COW & AOF */}
      <rect x="418" y="8" width="394" height="186" rx="9" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="615" y="27" textAnchor="middle" fontSize="10.2" fontWeight="750" fill="var(--warn)">
        2. RDB fork() Copy-on-Write &amp; AOF Fsync Trade-offs
      </text>

      <rect x="432" y="40" width="174" height="72" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="519" y="57" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text)">
        Parent Process (Live)
      </text>
      <text x="519" y="73" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Page A (Clean · Shared)
      </text>
      <text x="519" y="89" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        SET mutates Page B → COW!
      </text>
      <text x="519" y="103" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">
        Allocates new 4 KiB (or 2 MiB!)
      </text>

      <rect x="622" y="40" width="176" height="72" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="710" y="57" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--warn)">
        Child Process (BGSAVE)
      </text>
      <text x="710" y="73" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Reads Page A (Shared)
      </text>
      <text x="710" y="89" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Reads Old Page B (Frozen!)
      </text>
      <text x="710" y="103" textAnchor="middle" fontSize="7.3" fill="var(--text-muted)">
        Streams point-in-time .rdb
      </text>

      <rect x="432" y="122" width="366" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="444" y="139" fontSize="7.8" fontWeight="700" fill="var(--text)">
        AOF Persistence (appendfsync):
      </text>
      <text x="444" y="155" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        always (0 loss, slow disk) · everysec (≤1s loss, default) · no (OS flush)
      </text>
      <text x="444" y="170" fontSize="7.4" fill="var(--danger)" fontWeight="650">
        Cliff: 100% write churn during BGSAVE = 2× RAM usage → OOMKilled!
      </text>
    </svg>
  );
}

export const embeddedAndInMemoryTopic: Topic = {
  id: 'embedded-and-in-memory-stores',
  number: '12.2',
  title: 'Embedded ACID (SQLite), In-Memory Stores (Redis/Valkey) & Capstone',
  summary:
    'In-process zero-hop SQLite (single-file B-Tree, rollback journal vs. WAL/-shm, SQLITE_BUSY, Litestream/Turso) and sub-millisecond RAM engines (Redis/Valkey epoll loop, RDB fork() COW 2× OOM cliff, AOF, Valkey 8.0) + interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'sqlite-and-redis-mechanisms',
      number: '12.2.1',
      title: 'Zero-Hop Embedded SQLite & Single-Threaded In-Memory Loops',
      depth: 'mechanism',
      summary:
        'Contrast network-hop OLTP servers with in-process SQLite (rollback journal vs. WAL/-shm snapshots) and lock-free single-threaded Redis/Valkey event loops.',
      prerequisites: [
        'Chapter 3 (OS page cache, mmap, and 4 KiB pages)',
        'Chapter 6–7 (MVCC Snapshot Isolation, Write-Ahead Logging, and fsync durability)',
      ],
      terms: [
        'SQLite WAL',
        'wal-index (-shm)',
        'Rollback Journal',
        'Checkpoint',
        'epoll Event Loop',
        'RDB Snapshot',
        'AOF',
        'Copy-on-Write',
      ],
      slides: [
        {
          id: 'why-embedded-and-ram-stores',
          title: 'Eliminating Network Hops & Lock Contention: SQLite vs. Redis/Valkey',
          subtitle:
            'Every external database call pays serialization + kernel TCP + RTT (~200–500 µs). Embedded stores delete the network; RAM caches delete disk I/O and mutexes.',
          tag: 'First Principles',
          fragments: 2,
          takeaway:
            'SQLite runs as a C library inside your process (~1–5 µs/query with full single-file ACID); Redis/Valkey keeps all state in RAM behind a single-threaded epoll loop (~50–150 µs/op across a network) with zero data-structure locks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <MetricChart
                title="Point-Lookup Latency Budget: Function Call vs. RAM RPC vs. Disk OLTP"
                defaultScale="log"
                items={[
                  { label: 'SQLite In-Process (Warm Cache)', sublabel: 'Direct C function call inside app RAM', value: 3, displayValue: '~3 µs (0 network hops)', tone: 'ok' },
                  { label: 'Redis / Valkey (Same-AZ TCP)', sublabel: '1× loop/VPC RTT + pure RAM dict lookup', value: 120, displayValue: '~120 µs (sub-ms)', tone: 'accent' },
                  { label: 'PostgreSQL (Same-AZ TCP, Warm)', sublabel: 'TCP + parser + MVCC + buffer pool', value: 450, displayValue: '~450 µs', tone: 'purple' },
                  { label: 'PostgreSQL (Cold NVMe Read)', sublabel: 'Random 8 KiB SSD read + TCP', value: 900, displayValue: '~900 µs+', tone: 'warn' },
                ]}
              />
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.5rem 0.65rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      SQLite: Why 1,000 Queries in 1 Request Are Fast!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Remember the N+1 query disaster in client-server Postgres (500 × 0.5 ms = 250 ms)? Because SQLite
                      is compiled directly into your binary, 500 small queries take ~1.5 ms total—making single-node
                      edge apps, mobile devices, and desktop software blazingly responsive!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.5rem 0.65rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Redis / Valkey: Why Single-Threaded Beats Multi-Core Locks
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      For sub-microsecond RAM structures (hash tables, skiplists, HyperLogLogs), acquiring pthread
                      mutexes and bouncing CPU cache lines across cores costs more than executing the command! One
                      pinned event loop avoids all lock contention and makes multi-key Lua/<code>MULTI</code> ops atomic.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Embedded Database', 'In-Process SQL', 'N+1 Latency', 'Single-Threaded Event Loop'],
          notes: (
            <p>
              Think carefully about the 2×2 matrix of <strong>Process Boundary</strong> (In-Process vs. Networked) and{' '}
              <strong>Primary Medium</strong> (Disk-Backed B-Tree vs. Pure RAM). <strong>SQLite</strong> occupies
              (In-Process + Single-File Disk ACID), whereas <strong>Redis/Valkey</strong> occupies (Networked Shared
              Cache/State + Pure RAM). Neither replaces distributed NewSQL when you need multi-region active-active writes—but
              for their target quadrants, both beat general OLTP servers by an order of magnitude!
            </p>
          ),
        },
        {
          id: 'sqlite-file-format-rollback-vs-wal',
          title: 'SQLite Internals: Single-File B-Tree, Rollback Journal vs. WAL/-shm',
          subtitle:
            'Inside the 100-byte database header, 5-state file-lock transitions of the legacy rollback journal, and why WAL + mmap -shm unlocks concurrent snapshot readers.',
          tag: 'Internals · SQLite',
          fragments: 2,
          takeaway:
            'Legacy DELETE rollback journals write pre-images and require an EXCLUSIVE lock on the main .db file (blocking all readers); WAL appends new pages to -wal and maps a -shm hash index so readers and 1 writer proceed concurrently.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <SqliteRollbackVsWalSvg />
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.5rem 0.65rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Single-File B-Tree + 100-Byte Header
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', lineHeight: 1.44, background: 'var(--bg-subtle)', padding: '0.35rem 0.48rem', borderRadius: 5, marginBottom: '0.28rem' }}>
                      Page 1: [0..99 Header (&quot;SQLite format 3\0&quot;, page_size, change_ctr)] + Root B-Tree<br />
                      Table B-Tree: 64-bit rowid → payload (overflow pages if &gt; payload_max)<br />
                      Index B-Tree: keys only (no row payload!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      One portable binary file holds schemas, tables, indexes, and freelist pages—atomic across Linux,
                      macOS, Windows, iOS, and Android.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.5rem 0.65rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      How <code>-shm</code> (wal-index) Enables Snapshot Reads
                    </div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      When a reader starts, it captures the current <code>mxFrame</code> from <code>-shm</code>. To read
                      page <code>P</code>, it probes the <code>-shm</code> hash table for the highest frame{' '}
                      <code>≤ mxFrame</code> containing <code>P</code>; if found, it reads from <code>-wal</code>, else
                      from main <code>.db</code>! Every page read stays 100% isolated from concurrent appends above{' '}
                      <code>mxFrame</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['SQLite Header', 'Rollback Journal', 'SQLite WAL', '-shm wal-index', 'mxFrame', 'Checkpoint'],
          notes: (
            <>
              <p>
                Notice why SQLite&apos;s <code>-wal</code> mode forbids opening the same database across a network
                filesystem like NFS/EFS: <code>-shm</code> uses OS shared memory (<code>mmap</code>) and POSIX byte-range
                locks so co-located processes on the <em>same</em> host kernel share the hash index coherently. Across
                NFS, two hosts have separate page caches and corrupt the file!
              </p>
              <Callout kind="invariant" title="Checkpointing Modes in SQLite WAL">
                <ul>
                  <li><code>PASSIVE</code> (default auto-checkpoint at 1,000 pages): copies frames up to earliest active reader mark without waiting.</li>
                  <li><code>FULL</code> / <code>RESTART</code>: waits up to <code>busy_timeout</code> for active readers to finish, then advances past them.</li>
                  <li><code>TRUNCATE</code>: also truncates <code>-wal</code> back to 0 bytes on disk once all readers clear.</li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'redis-valkey-event-loop-rdb-aof',
          title: 'Redis & Valkey Internals: epoll Reactor, RDB fork() & AOF Fsync',
          subtitle:
            'Trace how a single-threaded C reactor processes 100k+ ops/sec without mutexes, and how OS fork() Copy-on-Write creates consistent snapshots while serving live writes.',
          tag: 'Internals · Redis/Valkey',
          fragments: 2,
          takeaway:
            'Redis/Valkey executes commands atomically on one thread via epoll/kqueue, relies on OS fork() + page-table Copy-on-Write for point-in-time RDB snapshots, and logs mutations via AOF (always/everysec/no).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <RedisEpollAndCowSvg />
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.5rem 0.65rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Internal Encodings Save 5× RAM
                    </div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Redis does not blindly allocate linked lists of 64-bit pointers: small hashes, lists, and sorted
                      sets pack contiguously into cache-friendly <code>listpack</code> byte arrays before promoting to
                      incremental-rehash <code>dict</code> or probabilistic <code>skiplist</code> structures!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.5rem 0.65rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      AOF Rewrite + Redis 7+ Multi-Part AOF
                    </div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      <code>appendfsync everysec</code> offloads <code>fsync()</code> to a background bio thread once/sec
                      (blocking the main thread only if disk stalls &gt;2s!). Since Redis 7, <code>BGREWRITEAOF</code>{' '}
                      uses Multi-Part AOF (<code>base.rdb</code> + <code>incr.aof</code>) so parent never buffers duplicate
                      deltas in RAM!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['epoll', 'RDB', 'BGSAVE', 'AOF', 'appendfsync', 'listpack', 'Multi-Part AOF'],
          notes: (
            <p>
              Why does <code>BGSAVE</code> work at all without locking keys? Because POSIX <code>fork()</code> clones
              the parent process&apos;s virtual page tables in milliseconds (marking all PTEs read-only). As the parent
              continues serving live writes, any untouched 4 KiB page stays shared in physical RAM; any mutated page
              triggers a hardware page fault where the kernel copies just that 4 KiB page for the parent while the child
              keeps reading the frozen snapshot!
            </p>
          ),
        },
        {
          id: 'check-12-2-1',
          title: 'Retrieval Check: SQLite WAL & Redis fork() Mechanics',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A service runs SQLite in WAL mode on a single host with 12 concurrent web worker threads reading and 1 background thread writing. A developer suggests mounting the SQLite directory on AWS EFS (NFS) so 4 separate EC2 instances can share the same WAL database simultaneously."
              prompt="Why will mounting SQLite WAL on EFS/NFS fail or corrupt data?"
              options={[
                {
                  id: 'a',
                  label: 'SQLite WAL forces synchronous fsync on every SELECT query, making EFS read latency exceed 60 seconds',
                  detail: 'SELECT queries in WAL mode do not call fsync()',
                },
                {
                  id: 'b',
                  label: 'SQLite WAL relies on host-local mmap shared memory (-shm wal-index) and POSIX locks that are not coherent across separate EC2 kernels over NFS, causing stale reads and file corruption',
                  detail: '-shm shared memory only works within a single OS kernel; multi-host sharing requires replication (Litestream/Turso) or a client-server DB',
                },
                {
                  id: 'c',
                  label: 'AWS EFS lacks support for files larger than 4 KiB',
                  detail: 'EFS supports multi-terabyte files',
                },
                {
                  id: 'd',
                  label: 'SQLite WAL encrypts every frame using process-local epoll file descriptors',
                  detail: 'SQLite does not use epoll descriptors or per-process frame encryption',
                },
              ]}
              correctId="b"
              explanation="In WAL mode, concurrent readers and the writer coordinate through the memory-mapped -shm file (wal-index) in the local OS kernel's page cache. Separate EC2 instances over NFS/EFS have disconnected kernel page caches and broken POSIX lock semantics, leading to split-brain B-Tree writes and silent corruption. Use a single node + Litestream/libSQL replication, or PostgreSQL for multi-writer hosts!"
            />
          ),
          notes: (
            <p>
              Even legacy <code>DELETE</code> rollback mode over NFS frequently suffers corruption because advisory
              POSIX <code>fcntl()</code> lock implementations vary wildly across network filesystems. Never place live
              SQLite databases on NFS/SMB/EFS!
            </p>
          ),
        },
      ],
    },
    {
      id: 'contention-cow-oom-and-sota',
      number: '12.2.2',
      title: 'Contention Cliffs, COW OOMs & 2024–2026 SOTA (Valkey 8.0, libSQL/Turso)',
      depth: 'internals',
      summary:
        'Diagnose SQLITE_BUSY upgrade deadlocks, long-reader -wal bloat, and Redis BGSAVE 2× RAM COW OOM cliffs—and explore Valkey 8.0 multi-threaded I/O and Litestream/libSQL edge replication.',
      terms: [
        'SQLITE_BUSY',
        'BEGIN IMMEDIATE',
        'WAL Starvation',
        'COW 2x RAM Cliff',
        'Transparent Huge Pages',
        'Valkey 8.0',
        'Litestream',
        'libSQL / Turso',
      ],
      slides: [
        {
          id: 'sqlite-busy-and-wal-bloat-traps',
          title: 'SQLite Failure Modes: SQLITE_BUSY Upgrade Deadlocks & WAL Bloat',
          subtitle:
            'Why PRAGMA busy_timeout STILL throws immediate SQLITE_BUSY on BEGIN DEFERRED—and how one leaked reader leaks gigabytes of -wal disk space.',
          tag: 'Failure Modes · SQLite',
          fragments: 2,
          takeaway:
            'Always open write transactions with BEGIN IMMEDIATE so SQLite queues cleanly via busy_timeout instead of failing immediately on a read-to-write snapshot upgrade; and keep read transactions short so checkpoints can truncate -wal.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <SequenceDiagram
                title="Why BEGIN DEFERRED Ignores busy_timeout and Throws Immediate SQLITE_BUSY"
                actors={[
                  { id: 't1', label: 'Tx-1 (DEFERRED)', sublabel: 'Web Worker A' },
                  { id: 'db', label: 'SQLite WAL Lock', sublabel: '1 Writer Slot' },
                  { id: 't2', label: 'Tx-2 (DEFERRED)', sublabel: 'Web Worker B' },
                ]}
                steps={[
                  {
                    from: 't1',
                    to: 'db',
                    label: 'BEGIN; SELECT balance ...',
                    cost: 'Snapshot mx=10',
                    detail: 'Tx-1 starts a read snapshot at mxFrame=10. No write lock held yet.',
                  },
                  {
                    from: 't2',
                    to: 'db',
                    label: 'BEGIN; SELECT balance ...',
                    cost: 'Snapshot mx=10',
                    detail: 'Tx-2 ALSO starts a read snapshot at mxFrame=10.',
                  },
                  {
                    from: 't2',
                    to: 'db',
                    label: 'UPDATE accounts ... COMMIT',
                    cost: 'mx advances → 11',
                    detail: 'Tx-2 upgrades to the write lock and commits frame 11.',
                  },
                  {
                    from: 't1',
                    to: 'db',
                    label: 'UPDATE accounts ... (Upgrade!)',
                    cost: '0 ms wait → BUSY!',
                    kind: 'fault',
                    detail:
                      'Tx-1 tries to upgrade from snapshot mx=10 to write! Waiting CANNOT fix this because snapshot mx=10 is stale behind mx=11 — SQLite immediately returns SQLITE_BUSY bypassing busy_timeout!',
                  },
                ]}
              />
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.48rem 0.65rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Fix: <code>BEGIN IMMEDIATE</code> + <code>busy_timeout</code>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      <code>BEGIN IMMEDIATE</code> acquires the write lock <em>before</em> taking a snapshot! Now a
                      second writer cleanly sleeps up to <code>PRAGMA busy_timeout = 5000</code> (5s) and retries—zero
                      instant upgrade aborts!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.48rem 0.65rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Trap 2: Long-Reader WAL Checkpoint Starvation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      If one background analytics thread keeps an uncommitted <code>SELECT</code> open for 6 hours, it
                      pins its <code>read_mark</code> in <code>-shm</code>. Checkpoints cannot wrap around or truncate{' '}
                      <code>-wal</code>, which balloons to 50+ GB until the disk fills!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['SQLITE_BUSY', 'BEGIN DEFERRED', 'BEGIN IMMEDIATE', 'busy_timeout', 'WAL Starvation'],
          notes: (
            <p>
              This <code>BEGIN DEFERRED</code> trap is the #1 bug in Rails, Django, Go, and Node.js SQLite deployments:
              ORMs default to lazy <code>BEGIN</code>, take a read inside a transaction, then attempt an{' '}
              <code>UPDATE</code>—and developers are baffled why <code>busy_timeout = 10000</code> returned{' '}
              <code>SQLITE_BUSY</code> in <strong>0.01 milliseconds</strong>! Always configure your driver/ORM to
              issue <code>BEGIN IMMEDIATE</code> for write transactions.
            </p>
          ),
        },
        {
          id: 'redis-bgsave-cow-2x-ram-and-thp',
          title: 'Redis Failure Mode: BGSAVE Copy-on-Write 2× RAM OOM Cliffs',
          subtitle:
            'Why a 16 GB Redis instance on a 24 GB VM survives quietly for months—then suddenly gets OOM-killed at 3 AM during a spike in writes + BGSAVE.',
          tag: 'Failure Modes · Redis',
          fragments: 2,
          takeaway:
            'During BGSAVE or AOF rewrite, every modified page is duplicated by kernel Copy-on-Write up to 2× RSS; Linux Transparent Huge Pages (2 MiB) turn sparse 64-byte updates into 2 MiB copies, accelerating the OOM cliff.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <StateTrace
                title="Postmortem Trace: 16 GB Redis OOMKilled on a 24 GB Host During BGSAVE"
                columns={['Memory Metric', 'Value', 'Kernel / Redis Behavior']}
                steps={[
                  {
                    label: 'T=00:00 Steady State',
                    summary: 'used_memory = 15.2 GB; RSS = 16.0 GB on 24 GB host (8 GB free!).',
                    status: 'ok',
                    state: {
                      'Parent RSS': '16.0 GB',
                      'Child COW Private Dirty': '0.0 GB',
                      'Host Total Used': '16.0 / 24.0 GB (Safe)',
                    },
                  },
                  {
                    label: 'T=03:00 BGSAVE fork() Starts',
                    summary: 'Background RDB snapshot forks child; PTEs marked read-only.',
                    status: 'normal',
                    state: {
                      'Parent RSS': '16.0 GB (shared PTEs)',
                      'Child COW Private Dirty': '0.1 GB',
                      'Host Total Used': '16.1 / 24.0 GB',
                    },
                  },
                  {
                    label: 'T=03:02 Batch Job + THP=always',
                    summary: 'Batch job updates 8% of keys; Linux THP=always copies entire 2 MiB hugepages!',
                    status: 'fault',
                    state: {
                      'Parent RSS': '16.0 GB',
                      'Child COW Private Dirty': '+9.6 GB (512× amplification!)',
                      'Host Total Used': '25.6 / 24.0 GB → OOMKilled!',
                    },
                  },
                  {
                    label: 'Fix: 50% RAM Headroom + THP never',
                    summary: 'Set maxmemory = 11 GB on 24 GB VM + disable THP + vm.overcommit_memory=1.',
                    status: 'ok',
                    state: {
                      'Parent RSS': '11.0 GB (capped)',
                      'Child COW Private Dirty': '≤ 11.0 GB worst case (4 KiB pages)',
                      'Host Total Used': '≤ 22.0 / 24.0 GB (OOM-proof!)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.48rem 0.65rem', borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Transparent Huge Pages (THP) Are Lethal
                    </div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Standard Linux pages are <strong>4 KiB</strong>. With THP enabled (<code>always</code>), pages are{' '}
                      <strong>2 MiB</strong> (512× larger!). Updating a single 64-byte key inside a 2 MiB hugepage forces
                      the kernel to copy all 2,097,152 bytes on COW fault!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.48rem 0.65rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why <code>vm.overcommit_memory = 1</code> Matters
                    </div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      With Linux default <code>overcommit_memory=0</code>, <code>fork()</code> refuses immediately if
                      free RAM &lt; Redis RSS (failing <code>BGSAVE</code> even when write rate is 0%!). Setting{' '}
                      <code>vm.overcommit_memory=1</code> allows <code>fork()</code>, while capping{' '}
                      <code>maxmemory ≤ 50%</code> of physical RAM guarantees safety.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Copy-on-Write', 'BGSAVE', 'Transparent Huge Pages', 'vm.overcommit_memory', 'rdb_last_cow_size'],
          notes: (
            <p>
              Another subtle trigger: <code>repl-diskless-sync</code> replication full-resyncs <em>also</em> call{' '}
              <code>fork()</code>! If a replica reconnects during peak traffic and requests a full sync while a local
              <code>BGSAVE</code> is queued, COW pressure spikes right when your cluster is already degraded.
            </p>
          ),
        },
        {
          id: 'sota-valkey-8-and-edge-sqlite',
          title: '2024–2026 SOTA: Valkey 8.0 Multi-Threaded I/O & Edge SQLite (Litestream / libSQL)',
          subtitle:
            'How Valkey 8.0 broke the single-core 150k RPS ceiling without locks, and how Litestream and libSQL/Turso turned local SQLite into globally replicated cloud/edge storage.',
          tag: 'SOTA · 2024–2026',
          fragments: 2,
          takeaway:
            'Valkey 8.0 offloads socket I/O, TLS, and RESP parsing to worker threads while preserving atomic single-threaded execution (~1M+ RPS); Litestream streams WAL frames to S3, while libSQL/Turso adds virtual VFS, embedded replicas, and optimistic BEGIN CONCURRENT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.58rem 0.72rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Valkey 8.0 (Linux Foundation, 2024)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <li>
                        <strong>Async Multi-Threaded I/O:</strong> Unlike Redis 6/7 basic I/O threads, Valkey 8.0 offloads
                        socket <code>read/write</code>, TLS encryption, and RESP command parsing onto dedicated I/O
                        threads asynchronously—hitting <strong>&gt;1.1M RPS</strong> on a single node (3× speedup!).
                      </li>
                      <li>
                        <strong>Per-Slot Dictionaries &amp; Dual-Channel Replication:</strong> Cuts cluster memory overhead
                        and transfers RDB + replication streams concurrently for faster failovers.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.58rem 0.72rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Edge &amp; Cloud SQLite: Litestream vs. libSQL / Turso
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <li>
                        <strong>Litestream (Ben Johnson):</strong> Sidecar holds a read lock on <code>-wal</code>,
                        tails newly committed frames, LZ4-compresses them, and ships snapshots/WAL segments continuously to
                        S3/R2 for 1-second RPO disaster recovery!
                      </li>
                      <li>
                        <strong>libSQL / Turso:</strong> Open-contribution SQLite fork adding <strong>Embedded
                        Replicas</strong> (local file synced from primary in background → 0 ms local reads!),{' '}
                        <strong>Virtual WAL / VFS</strong> over object storage, and experimental page-level optimistic{' '}
                        <code>BEGIN CONCURRENT</code>!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="Why Virtual VFS (e.g., LiteFS / libSQL / D1) Redefines Edge Architecture">
                By intercepting SQLite&apos;s VFS/WAL interface (`sqlite3_vfs` / `sqlite3_wal_methods`), modern platforms
                keep zero-network local read latency next to application compute while shipping WAL page frames over HTTP
                or object storage—combining CDN read speeds with durable relational SQL!
              </Callout>
            </div>
          ),
          terms: ['Valkey 8.0', 'Multi-Threaded I/O', 'Litestream', 'libSQL', 'Turso', 'Embedded Replica', 'sqlite3_vfs'],
          notes: (
            <p>
              Note an important architectural boundary: Litestream provides <strong>single-primary asynchronous
              disaster recovery</strong> (not multi-master active-active writes), and Turso embedded replicas route
              writes to the primary while serving local reads at microsecond latency. If you need multi-region active
              writers with strict serializability, use Chapter 10&apos;s Spanner/CockroachDB!
            </p>
          ),
        },
        {
          id: 'check-12-2-2',
          title: 'Retrieval Check: Redis COW OOM & SQLITE_BUSY Root Causes',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A production Redis 7 node holds 18 GB of keys on a 24 GB RAM EC2 instance with Linux Transparent Huge Pages (THP) left at 'always'. During a moderate 10% write workload, an automated RDB BGSAVE triggers and the Linux kernel OOM-kills Redis after 90 seconds."
              prompt="Which combination of factors directly caused the OOM kill, and what is the complete remediation?"
              options={[
                {
                  id: 'a',
                  label: 'Redis ran out of epoll file descriptors; fix by switching AOF to appendfsync always',
                  detail: 'epoll FD limits do not trigger kernel OOM kills; appendfsync always slows writes',
                },
                {
                  id: 'b',
                  label: 'SQLite -shm locked Redis memory pages; fix by enabling PRAGMA journal_mode=WAL',
                  detail: 'SQLite pragmas have nothing to do with Redis BGSAVE COW',
                },
                {
                  id: 'c',
                  label: 'Single-threaded command execution leaked Lua memory; fix by enabling Valkey 8.0 I/O threads',
                  detail: 'I/O threads improve network/TLS throughput, not fork() Copy-on-Write RAM',
                },
                {
                  id: 'd',
                  label: 'BGSAVE fork() triggered kernel Copy-on-Write duplication amplified 512× by 2 MiB Transparent Huge Pages (pushing Parent+COW past 24 GB); fix by disabling THP (never), sizing maxmemory ≤ 50% RAM (≤12 GB) or adding RAM, and setting vm.overcommit_memory=1',
                  detail: 'Sparse writes across 2 MiB hugepages copy nearly 100% of pages during fork(); 50% RAM headroom + 4 KiB pages eliminates COW OOMs',
                },
              ]}
              correctId="d"
              explanation="Even a 10% write rate across random keys touches almost every 2 MiB Transparent Huge Page within 90 seconds, forcing the kernel to duplicate nearly the entire 18 GB dataset (+18 GB COW = 36 GB > 24 GB RAM!). Disabling THP (4 KiB pages), keeping maxmemory ≤ 50% of host RAM (or scaling RAM to ≥ 38 GB), and setting vm.overcommit_memory=1 completely prevents BGSAVE OOMs."
            />
          ),
          notes: (
            <p>
              In Redis/Valkey <code>INFO persistence</code> and <code>INFO memory</code>, always alert on{' '}
              <code>rdb_last_cow_size</code> and <code>aof_last_cow_size</code>! Seeing <code>rdb_last_cow_size</code>{' '}
              approach <code>used_memory</code> is your early warning before the OOM killer strikes.
            </p>
          ),
        },
      ],
    },
    {
      id: 'prod-pragmas-lab-and-capstone',
      number: '12.2.3',
      title: 'Production Pragmas, Incident Postmortems & Interactive Engines Lab',
      depth: 'sota',
      summary:
        'Battle-tested SQLite production PRAGMA configuration, Redis/Valkey COW OOM postmortem playbook, the interactive SpecializedEnginesLab, and the Chapter 12 Capstone Check.',
      terms: ['PRAGMA journal_mode', 'synchronous=NORMAL', 'busy_timeout', 'rdb_last_cow_size', 'Multi-Model Selection'],
      slides: [
        {
          id: 'prod-sqlite-pragmas-and-redis-ops',
          title: 'Production Tuning: SQLite Pragmas & Redis/Valkey Ops Checklist',
          subtitle:
            'Exact startup pragmas every high-concurrency SQLite service needs, paired with the kernel & INFO metrics that prevent 3 AM Redis COW outages.',
          tag: 'Staff Playbook',
          fragments: 2,
          takeaway:
            'Configure SQLite per-connection with journal_mode=WAL, synchronous=NORMAL, busy_timeout=5000, cache_size=-64000, foreign_keys=ON, and BEGIN IMMEDIATE; harden Redis/Valkey with THP=never, vm.overcommit_memory=1, and maxmemory ≤ 50% RAM when RDB/AOF fork() is enabled.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.58rem' }}>
              <div className="lab-grid-2" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <Fragment index={1} focusMode="highlight">
                  <CodeWalkthrough
                    title="Production SQLite Connection Pragmas"
                    filename="sqlite_init.sql"
                    language="sql"
                    code={`PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA busy_timeout = 5000;
PRAGMA cache_size = -64000;
PRAGMA temp_store = MEMORY;
PRAGMA foreign_keys = ON;
BEGIN IMMEDIATE; -- for write txns!`}
                    steps={[
                      {
                        title: 'Enable WAL Mode',
                        lines: [1],
                        tag: 'Concurrency',
                        explanation: 'Allows concurrent readers + 1 writer; set once persistently (idempotent on reconnect).',
                      },
                      {
                        title: 'NORMAL Sync in WAL',
                        lines: [2],
                        tag: '10× Faster',
                        explanation: 'In WAL mode, NORMAL fsyncs only on checkpoint, never losing committed transactions on app crash (only power loss of uncheckpointed tail).',
                      },
                      {
                        title: 'Wait + 64 MiB Cache + FKs',
                        lines: [3, 4, 5, 6],
                        tag: 'Per-Conn',
                        explanation: 'MUST run on EVERY opened connection: 5s lock wait, 64 MiB page cache (-KB), RAM temp tables, and FK enforcement.',
                      },
                      {
                        title: 'Serialize Writes Upfront',
                        lines: [7],
                        tag: 'Deadlock-Free',
                        explanation: 'Prevents DEFERRED read-to-write upgrade aborts by acquiring the write lock before taking a snapshot.',
                      },
                    ]}
                  />
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', padding: '0.55rem 0.7rem', borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Redis / Valkey COW OOM Postmortem Checklist
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', lineHeight: 1.46, background: 'var(--bg-code)', padding: '0.4rem 0.52rem', borderRadius: 5, marginBottom: '0.35rem' }}>
                      $ cat /sys/kernel/mm/transparent_hugepage/enabled<br />
                      always madvise [never]   # MUST be [never]!<br />
                      $ sysctl vm.overcommit_memory<br />
                      vm.overcommit_memory = 1<br />
                      $ redis-cli INFO persistence | grep cow<br />
                      rdb_last_cow_size: 482344960  # watch vs free RAM!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      If running as a pure ephemeral cache (zero RDB/AOF and zero replicas), you can disable{' '}
                      <code>save &quot;&quot;</code> to push <code>maxmemory</code> up to ~80% RAM—because no{' '}
                      <code>fork()</code> will ever happen!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['PRAGMA synchronous=NORMAL', 'PRAGMA cache_size', 'PRAGMA foreign_keys', 'rdb_last_cow_size'],
          notes: (
            <p>
              Note a subtle SQLite detail: <code>PRAGMA journal_mode = WAL</code> is persisted inside the database file
              header, whereas <code>busy_timeout</code>, <code>synchronous</code>, <code>cache_size</code>, and{' '}
              <code>foreign_keys</code> are <strong>per-connection session settings</strong>! Forgetting to run them on
              every pooled connection is one of the most common SQLite production bugs.
            </p>
          ),
        },
        {
          id: 'specialized-engines-interactive-lab',
          title: 'Interactive Lab: Gorilla Bit-Packing, SQLite WAL & Redis COW',
          subtitle:
            'Experiment directly with Gorilla DoD/XOR + label cardinality bombs, SQLite BEGIN IMMEDIATE vs. WAL checkpoint starvation, and Redis BGSAVE THP Copy-on-Write cliffs.',
          tag: 'Interactive Lab',
          takeaway:
            'Observe firsthand how 1-bit DoD compression collapses under high-cardinality labels, how one pinned reader strands -wal frames, and how 2 MiB hugepages amplify Redis BGSAVE COW into an OOM kill.',
          visual: <SpecializedEnginesLab />,
          terms: ['Gorilla DoD', 'SQLite WAL Checkpoint', 'BEGIN IMMEDIATE', 'Redis COW'],
          notes: (
            <p>
              Try all three tabs inside the lab: (1) toggle <code>pod_uid</code> in TSDB to watch Head RAM explode 100×;
              (2) pin Long Reader <code>Tx-R1</code> in SQLite WAL and attempt <code>Checkpoint (TRUNCATE)</code> or{' '}
              <code>BEGIN DEFERRED</code> writes; (3) enable <code>THP = always</code> at 25% write churn in Redis to see
              2 MiB hugepage amplification breach the 24 GB RAM ceiling!
            </p>
          ),
        },
        {
          id: 'chapter-12-capstone-check',
          title: 'Chapter 12 & Course Capstone: Architecting a Multi-Engine Platform',
          tag: 'Capstone Check',
          visual: (
            <CheckQuestion
              scenario="You are the Principal Architect designing four subsystems for a global logistics platform: (1) 500k trucks/sec streaming GPS/engine telemetry with 90-day retention; (2) exact geofence alerts checking if trucks enter 10,000 irregular warehouse polygons; (3) sub-millisecond session & rate-limiter state on 24 GB VMs with RDB snapshots; and (4) an embedded offline-first SQLite database inside each truck's edge gateway running concurrent telemetry writers + local UI readers."
              prompt="Which specialized engine & configuration set satisfies ALL FOUR subsystems without hitting known production cliffs?"
              options={[
                {
                  id: 'a',
                  label: 'Use MongoDB for telemetry, a 1D B+Tree on latitude for warehouse polygons, THP=always Redis at 85% maxmemory, and SQLite DELETE mode with BEGIN DEFERRED',
                  detail: 'Triggers B+Tree thrashing, missed 2D polygons, Redis BGSAVE OOM, and SQLITE_BUSY storms',
                },
                {
                  id: 'b',
                  label: 'Use a TSDB (Prometheus/VictoriaMetrics/InfluxDB 3) with bounded labels for telemetry, PostGIS GiST R-Tree Filter-and-Refine for warehouse polygons, Valkey 8.0 / Redis (THP=never, maxmemory ≤ 50% RAM) for session/rate limits, and SQLite WAL mode (synchronous=NORMAL, busy_timeout=5000, BEGIN IMMEDIATE) + Litestream/libSQL sync on each gateway',
                  detail: 'Matches every workload to its exact storage, concurrency, and OS memory invariant',
                },
                {
                  id: 'c',
                  label: 'Mount one shared SQLite WAL file over AWS EFS across all 10,000 trucks and run SPARQL RDF queries for GPS polygons',
                  detail: 'EFS breaks -shm coherence and corrupts SQLite; RDF lacks 2D MBR pruning',
                },
                {
                  id: 'd',
                  label: 'Put truck_trip_uuid as a Prometheus metric label for telemetry and run Neo4j Index-Free Adjacency for rate-limiter counters',
                  detail: 'Unbounded trip UUID labels cause TSDB cardinality OOM; graph pointer records add needless overhead for simple KV counters',
                },
              ]}
              correctId="b"
              explanation="Every choice aligns with Chapter 12 invariants: (1) Bounded-label TSDB exploits Gorilla/Chimp/Parquet compression and O(1) time-block TTL drops; (2) PostGIS GiST R-Tree MBRs + GEOS refinement handle irregular 2D polygons accurately; (3) Valkey/Redis with THP=never and ≤50% maxmemory absorbs BGSAVE fork() Copy-on-Write safely; (4) SQLite WAL + BEGIN IMMEDIATE + busy_timeout gives zero-hop concurrent edge ACID with Litestream/libSQL durability."
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing <strong>Chapter 12</strong> and the full 12-chapter{' '}
                <strong>Databases &amp; Storage Engines</strong> track! From relational modeling &amp; SQL mastery (Ch. 2),
                8 KiB slotted pages &amp; buffer pools (Ch. 3), B+Trees &amp; LSM-Trees (Ch. 4–5), MVCC/SSI &amp; ARIES
                WAL (Ch. 6–7), vectorized joins &amp; query optimization (Ch. 8–9), distributed NewSQL (Ch. 10), cloud
                warehouses, lakehouses &amp; AI vector search (Ch. 11), to specialized TSDB, Graph, Spatial, SQLite &amp;
                Redis/Valkey engines (Ch. 12)—you now command the entire storage systems stack from CPU cache lines and
                page-table COW faults up to global cloud architectures.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
