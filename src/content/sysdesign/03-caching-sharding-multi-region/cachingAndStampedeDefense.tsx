import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

function CachingTopologiesSvg() {
  const cards = [
    {
      title: '1. Look-Aside (Cache-Aside)',
      border: 'var(--accent)',
      bg: 'var(--accent-soft)',
      flow: 'App → Cache (miss) → DB → App writes Cache',
      pros: 'Resilient: cache crash degrades to DB',
      cons: 'Stale race on concurrent miss + write',
    },
    {
      title: '2. Read / Write-Through',
      border: 'var(--teal)',
      bg: 'var(--teal-soft)',
      flow: 'App → Cache Provider ⇄ Database (DB)',
      pros: 'Simpler app code; cache stays coherent',
      cons: 'Write latency = Cache RTT + DB commit',
    },
    {
      title: '3. Write-Behind (Write-Back)',
      border: 'var(--warn)',
      bg: 'var(--warn-soft)',
      flow: 'App → Cache (200 OK) ···async batch···► DB',
      pros: 'Coalesces hot counter writes; fast P99',
      cons: 'Crash before flush = silent data loss!',
    },
  ];

  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Look-Aside, Read/Write-Through, and Write-Behind caching topologies showing request paths, strengths, and failure hazards"
    >
      <defs>
        <marker id="ct-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {cards.map((c, idx) => {
        const x = 16 + idx * 274;
        return (
          <g key={c.title}>
            <rect x={x} y="14" width="260" height="178" rx="10" fill="var(--bg-elevated)" stroke={c.border} strokeWidth="1.8" />
            <rect x={x} y="14" width="260" height="34" rx="10" fill={c.bg} />
            <text x={x + 130} y="35" textAnchor="middle" fontSize="11.2" fontWeight="700" fill={c.border}>
              {c.title}
            </text>

            <rect x={x + 12} y="60" width="236" height="30" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x={x + 130} y="79" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {c.flow}
            </text>

            <rect x={x + 12} y="102" width="236" height="34" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
            <text x={x + 130} y="123" textAnchor="middle" fontSize="9.1" fontWeight="600" fill="var(--ok)">
              ✓ {c.pros}
            </text>

            <rect x={x + 12} y="144" width="236" height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
            <text x={x + 130} y="165" textAnchor="middle" fontSize="9.1" fontWeight="600" fill="var(--danger)">
              ! {c.cons}
            </text>
          </g>
        );
      })}

      <rect x="16" y="204" width="808" height="34" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="225" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Default: Look-Aside + Time-To-Live (TTL); reserve Write-Behind for loss-tolerant counters or Write-Ahead Log (WAL) buffers
      </text>
    </svg>
  );
}

function CacheStampedeLeaseSvg() {
  return (
    <svg
      viewBox="0 0 840 318"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of an unprotected Cache Stampede thundering herd flooding the database versus Singleflight coalescing and Memcache 64-bit leases"
    >
      <defs>
        <marker id="stampede-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="stampede-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="stampede-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left Panel: Unprotected Thundering Herd */}
      <rect x="14" y="12" width="398" height="292" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <rect x="14" y="12" width="398" height="34" rx="10" fill="var(--danger-soft)" />
      <text x="213" y="34" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        A. Unprotected Cache Stampede (Thundering Herd)
      </text>

      <rect x="28" y="64" width="126" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="91" y="88" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        10,000 RPS
      </text>
      <text x="91" y="106" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Simultaneous misses
      </text>

      <rect x="196" y="64" width="198" height="58" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="295" y="88" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Redis / Memcache
      </text>
      <text x="295" y="106" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        home_feed TTL expired!
      </text>

      <line x1="154" y1="93" x2="190" y2="93" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#stampede-arr-bad)" />

      {/* Fan-out flood to DB */}
      <rect x="92" y="192" width="242" height="56" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="213" y="216" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        PostgreSQL Primary (2k QPS max)
      </text>
      <text x="213" y="234" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        10,000 identical SELECTs → CPU 100% ✗
      </text>

      {[160, 195, 230, 265].map((xPos) => (
        <line
          key={xPos}
          x1={xPos + 35}
          y1="122"
          x2={xPos}
          y2="186"
          stroke="var(--danger)"
          strokeWidth="2"
          markerEnd="url(#stampede-arr-bad)"
        />
      ))}

      <rect x="28" y="260" width="370" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="213" y="280" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Pool exhaustion + slow old reads overwrite fresh writes!
      </text>

      {/* Right Panel: Singleflight + Lease Defense */}
      <rect x="428" y="12" width="398" height="292" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <rect x="428" y="12" width="398" height="34" rx="10" fill="var(--ok-soft)" />
      <text x="627" y="34" textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. Singleflight Coalescing + Memcache Lease
      </text>

      <rect x="442" y="64" width="142" height="64" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="513" y="86" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Singleflight Pod
      </text>
      <text x="513" y="103" textAnchor="middle" fontSize="9" fill="var(--ok)" fontWeight="600">
        1 leader / 200 reqs
      </text>
      <text x="513" y="118" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        199 await shared future
      </text>

      <rect x="624" y="64" width="186" height="64" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="717" y="86" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Memcache Lease L1
      </text>
      <text x="717" y="103" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        1 token issued / 10 ms
      </text>
      <text x="717" y="118" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Peers backoff &amp; retry
      </text>

      <line x1="584" y1="96" x2="618" y2="96" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#stampede-arr-acc)" />

      {/* Single DB query */}
      <rect x="506" y="192" width="242" height="56" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="627" y="216" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        PostgreSQL Primary (6% CPU ✓)
      </text>
      <text x="627" y="234" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        1 leader query recomputes &amp; sets (v, L1)
      </text>

      <line x1="680" y1="128" x2="646" y2="186" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#stampede-arr-ok)" />

      {/* Pill positioned safely beside connector, clear of both boxes */}
      <rect x="668" y="148" width="136" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="736" y="162" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1 DB SELECT (not 10k)
      </text>

      <rect x="442" y="260" width="370" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="627" y="280" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        DELETE(k) voids L1 → stale late SET is safely rejected!
      </text>
    </svg>
  );
}

export const cachingAndStampedeDefenseTopic: Topic = {
  id: 'caching-and-stampede-defense',
  number: '4.1',
  title: 'Caching Topologies, Stampede Defense & Memcache Scaling',
  summary:
    'Choose between Look-Aside, Read/Write-Through, and Write-Behind; eliminate Cache Stampedes with Singleflight coalescing, TTL jitter, and XFetch early recomputation; and scale distributed caches using Facebook Memcache (NSDI 2013) leases, regional pools, and cold-cluster warmup.',
  status: 'ready',
  sections: [
    {
      id: 'caching-topologies-coherency',
      number: '4.1.1',
      title: 'Caching Topologies & Stale-Write Coherency',
      depth: 'concept',
      summary:
        'Understand where the cache sits relative to application pods and the database, why Look-Aside dominates read-heavy services, and how concurrent read-misses race with database writes.',
      prerequisites: ['Chapter 2 (RAM working-set sizing)', 'Chapter 3 (ACID DB transactions)'],
      terms: ['Look-Aside', 'Write-Through', 'Write-Behind', 'TTL'],
      slides: [
        {
          id: 'caching-motivating-vocab',
          title: 'Why Cache? Latency Math & Topology Vocabulary Primer',
          subtitle:
            'Serving hot reads from Random Access Memory (RAM) cuts average Round-Trip Time (RTT) 10x and slashes database disk and CPU load by 20x',
          tag: 'Foundation · Vocabulary',
          fragments: 2,
          takeaway:
            'A 95% cache hit rate lowers average read latency from 10 ms to 0.975 ms and shields the database from 95% of read queries—requiring finite Time-To-Live (TTL) bounds inside finite RAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.3rem' }}>
                  Motivating Problem: Why Hitting the Database Every Time Hits Disk &amp; CPU Walls
                </div>
                <p style={{ margin: '0 0 0.55rem', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Every uncached SQL read pays query parsing, lock/snapshot checks, B-tree traversal, and disk or page-cache
                  I/O (~<code>10 ms</code>). At <code>20,000</code> reads/sec, a single database primary saturates CPU and
                  disk Input/Output Operations Per Second (IOPS). Moving hot keys into in-cluster{' '}
                  <strong>Random Access Memory (RAM)</strong> answers simple lookups in ~<code>0.5 ms</code>.
                </p>
                <div
                  style={{
                    padding: '0.55rem 0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                    fontSize: '0.82rem',
                    color: 'var(--text)',
                  }}
                >
                  <strong>Worked Small-Number Hit-Ratio Example (95% Hit Rate):</strong>{' '}
                  <MathFormula tex={String.raw`\text{Avg Latency} = (0.95 \times 0.5\text{ ms}) + (0.05 \times 10\text{ ms}) = 0.475 + 0.500 = \mathbf{0.975\text{ ms}}`} />{' '}
                  <span style={{ color: 'var(--text-secondary)' }}>
                    (~10.3× faster than <code>10 ms</code> uncached, while DB read load drops <strong>20×</strong> from{' '}
                    <code>20,000 QPS</code> down to <code>1,000 QPS</code>!).
                  </span>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Core Caching Vocabulary (Plain English)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      <li>
                        <strong>Cache Hit / Cache Miss:</strong> A <strong>Hit</strong> finds the key in fast RAM
                        (<code>~0.5 ms</code>); a <strong>Miss</strong> finds nothing or an expired entry, forcing a slow
                        fallback read from the Database (<code>~10 ms</code>).
                      </li>
                      <li>
                        <strong>Round-Trip Time (RTT):</strong> Total network travel time for a request to reach a server
                        and return its response.
                      </li>
                      <li>
                        <strong>99th Percentile Latency (P99):</strong> The latency ceiling met by 99% of requests—capturing
                        the slowest 1% tail (cache misses and DB stalls).
                      </li>
                      <li>
                        <strong>Random Access Memory (RAM) &amp; Time-To-Live (TTL):</strong> RAM is fast but finite; every
                        cached key needs a finite expiration timer (<strong>TTL</strong>, e.g., <code>60 s</code>) plus
                        eviction so stale entries self-heal.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', minWidth: 0, borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      The Three Caching Topologies
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      <li>
                        <strong>Look-Aside (Cache-Aside):</strong> App checks the cache first; on a miss, the app reads
                        the DB and populates the cache itself.
                      </li>
                      <li>
                        <strong>Write-Through (Read/Write-Through):</strong> App talks only to the cache layer; the cache
                        synchronously reads from and commits writes to the DB inline.
                      </li>
                      <li>
                        <strong>Write-Back (Write-Behind):</strong> Cache acknowledges writes in RAM immediately (fast{' '}
                        <code>200 OK</code>) and flushes batched SQL updates to the DB asynchronously later.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before comparing cache architectures, anchor the physical numbers: reading a row from PostgreSQL or
                MySQL across the network involves TCP framing, SQL parsing, B-tree index traversal, and potential disk I/O
                (~<code>5–20 ms</code>). An in-memory store like Redis or Memcache does a hash-table pointer lookup in{' '}
                <strong>Random Access Memory (RAM)</strong> in ~<code>0.5 ms</code>.
              </p>
              <p>
                Walk through the worked <code>95%</code> hit-ratio arithmetic: if <code>95</code> out of every{' '}
                <code>100</code> reads hit the cache at <code>0.5 ms</code> and only <code>5</code> miss to the database
                at <code>10 ms</code>, expected latency is{' '}
                <code>0.95 × 0.5 + 0.05 × 10 = 0.475 + 0.500 = 0.975 ms</code>. Even more importantly, backend database
                load shrinks by <code>20×</code> (only <code>5%</code> of reads reach disk).
              </p>
              <p>
                Notice why <strong>P99 latency</strong> still matters: even at a 95% hit rate, the slowest 5% of requests
                still experience full database latency—so protecting the DB from miss storms is essential.
              </p>
            </>
          ),
          terms: ['Cache Hit', 'Cache Miss', 'Round-Trip Time (RTT)', 'P99', 'Random Access Memory (RAM)', 'Time-To-Live (TTL)'],
        },
        {
          id: 'caching-topologies-overview',
          title: 'Caching Topologies: Look-Aside, Read/Write-Through & Write-Behind',
          subtitle:
            'In-memory caches (Random Access Memory, RAM) trade strict Database (DB) coherency for lower 99th Percentile (P99) latency and Round-Trip Time (RTT)',
          tag: 'Concept · Topologies',
          fragments: 2,
          takeaway:
            'Default to Look-Aside with finite Time-To-Live (TTL) expiration for read scaling; Write-Through adds write latency, while Write-Behind risks silent data loss unless backed by a durable Write-Ahead Log (WAL).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CachingTopologiesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Look-Aside vs. Read/Write-Through
                    </div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      In <strong>Look-Aside</strong>, the application orchestrates cache hits/misses directly, so a
                      Redis or Memcache outage merely falls back to the <strong>Database (DB)</strong> (if capacity
                      allows). In <strong>Read/Write-Through</strong>, the cache tier owns DB I/O—eliminating
                      duplicate miss code at the cost of synchronous cache + DB write latency.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Write-Behind Durability Hazard
                    </div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>Write-Behind (Write-Back)</strong> acknowledges writes in RAM immediately and batches SQL
                      updates asynchronously—boosting throughput 10× for view counters or leaderboards, but losing
                      unflushed dirty keys if a cache node panics before replication.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three topology paths in the diagram from left to right:
              </p>
              <ol>
                <li>
                  <strong>1. Look-Aside (Cache-Aside):</strong> On reads, the app checks Cache first; on a miss, the app
                  queries the Database and calls <code>SET</code> into Cache. On writes, the app commits to the DB and
                  invalidates the cache key with <code>DELETE</code>. Because the app controls both hops, a cache outage
                  gracefully degrades to DB reads (as long as DB headroom or rate limits protect it), though concurrent
                  misses and writes can race.
                </li>
                <li>
                  <strong>2. Read / Write-Through:</strong> The application treats the Cache Provider as its sole storage
                  interface. On a read miss, the cache library fetches from DB and caches it before returning; on a write,
                  the cache updates RAM and synchronously commits to DB before returning OK. App logic stays simple and
                  coherent, but every write pays <code>Cache RTT + DB commit</code> latency.
                </li>
                <li>
                  <strong>3. Write-Behind (Write-Back):</strong> The app writes to Cache and immediately receives{' '}
                  <code>200 OK</code> in sub-millisecond RAM time; a background flusher coalesces repeated increments
                  (e.g., 500 likes on one post into 1 SQL <code>UPDATE</code>) and persists them asynchronously. If the
                  cache process crashes before flushing, those acknowledged updates vanish unless backed by a replicated{' '}
                  <strong>Write-Ahead Log (WAL)</strong>.
                </li>
              </ol>
              <Callout kind="production" title="Bounded Memory Requires Eviction + TTL">
                Every cache has finite RAM. Always pair a Least Recently Used (LRU) or TinyLFU eviction policy with an
                explicit <strong>Time-To-Live (TTL)</strong> so orphaned or stale entries eventually self-heal even if
                an invalidation event is dropped.
              </Callout>
            </>
          ),
          terms: ['Look-Aside', 'Read-Through', 'Write-Through', 'Write-Behind', 'Time-To-Live (TTL)'],
          references: [
            {
              label: 'Designing Data-Intensive Applications (Ch. 5 & Ch. 6)',
              authors: 'Martin Kleppmann',
              venue: "O'Reilly Media",
              year: 2017,
              note: 'Derived data, read/write amplification, and replication lag invariants.',
            },
          ],
        },
        {
          id: 'look-aside-stale-race',
          title: 'The Look-Aside Stale-Write Race: Why DELETE Beats SET',
          subtitle:
            'Interleaving a slow Database (DB) read-miss with a fast concurrent update can poison the cache until Time-To-Live (TTL) expiry',
          tag: 'Concept · Coherency Race',
          takeaway:
            'On writes, invalidate cache keys with DELETE (not SET) after committing to the DB, and pair Look-Aside with leases + finite TTLs to bound stale-set races.',
          visual: (
            <SequenceDiagram
              title="Concurrent Read-Miss vs. Write-Update Leaving Stale v1 in Cache"
              actors={[
                { id: 'reader', label: 'Reader Pod A', sublabel: 'Cache miss' },
                { id: 'writer', label: 'Writer Pod B', sublabel: 'Mutates row' },
                { id: 'cache', label: 'Redis / Memcache', sublabel: 'Shared RAM' },
                { id: 'db', label: 'PostgreSQL DB', sublabel: 'Source of truth' },
              ]}
              steps={[
                {
                  from: 'reader',
                  to: 'cache',
                  label: 'GET user:42 → MISS',
                  detail: 't = 0 ms: Reader Pod A checks cache and misses; it prepares to query the Database (DB).',
                  cost: '0.4 ms',
                },
                {
                  from: 'reader',
                  to: 'db',
                  label: 'SELECT row → returns v1 (stale)',
                  detail: 't = 0.4–6.4 ms: Reader A reads v1 ("balance = $100") from DB, then pauses on a Garbage Collection (GC) or Central Processing Unit (CPU) preemption stall.',
                  cost: '6 ms',
                },
                {
                  from: 'writer',
                  to: 'db',
                  label: 'UPDATE row SET val = v2; COMMIT',
                  detail: 't = 7 ms: Writer Pod B commits v2 ("balance = $20") to the DB while Reader A is paused.',
                  cost: '8 ms',
                },
                {
                  from: 'writer',
                  to: 'cache',
                  label: 'DELETE user:42',
                  detail: 't = 14 ms: Writer B invalidates the cache key so the next reader fetches fresh v2.',
                  cost: '0.4 ms',
                },
                {
                  from: 'reader',
                  to: 'cache',
                  label: 'SET user:42 = v1 (Time-To-Live (TTL) 3600s)',
                  detail: 't = 15 ms: Reader A wakes up and blindly writes old v1 into cache with a 1-hour Time-To-Live (TTL)! All reads now see stale $100 until TTL expires.',
                  kind: 'fault',
                  cost: 'STALE 1h!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the exact interleaved timeline (<code>t = 0 ms</code> to <code>t = 15 ms</code>):
              </p>
              <ol>
                <li>
                  <strong>t = 0 ms:</strong> Reader Pod A calls <code>GET user:42</code> and misses in Redis/Memcache.
                </li>
                <li>
                  <strong>t = 0.4–6.4 ms:</strong> Reader A queries PostgreSQL and receives <code>v1</code> (
                  <code>$100</code>), then gets stalled by a Garbage Collection (GC) pause or OS scheduling preemption
                  before it can write to cache.
                </li>
                <li>
                  <strong>t = 7 ms:</strong> Writer Pod B commits <code>v2</code> (<code>$20</code>) to PostgreSQL.
                </li>
                <li>
                  <strong>t = 14 ms:</strong> Writer Pod B calls <code>DELETE user:42</code> to purge any stale entry.
                </li>
                <li>
                  <strong>t = 15 ms (Fault):</strong> Reader A wakes up holding old <code>v1</code> and calls{' '}
                  <code>SET user:42 = v1 (TTL 3600s)</code>—poisoning the cache for a full hour!
                </li>
              </ol>
              <p>
                Why do production teams still prefer <strong>Cache Invalidation (<code>DELETE</code>)</strong> over{' '}
                <strong>Cache Update (<code>SET</code>)</strong> on writes? If two writers update the DB in order{' '}
                <code>W1 → W2</code>, their asynchronous <code>SET</code> packets can arrive at Redis out of order (
                <code>W2 → W1</code>), permanently leaving <code>W1</code> cached. Calling <code>DELETE</code> is
                idempotent and only leaves the key missing.
              </p>
              <Callout kind="invariant" title="Read-Miss vs. Write Is Rare—Unless Unprotected">
                The Reader-A stale set requires a read-miss <em>and</em> a DB write to overlap while Reader A is
                preempted before <code>SET</code>. Short TTLs bound exposure, and Memcache 64-bit leases (Section 4.1.3)
                eliminate the race completely.
              </Callout>
            </>
          ),
          terms: ['Cache Invalidation', 'Stale Set', 'Time-To-Live (TTL)'],
          references: [
            {
              label: 'Scaling Memcache at Facebook',
              authors: 'Rajesh Nishtala et al.',
              venue: 'USENIX NSDI',
              year: 2013,
              note: 'Section 3.2 analyzes the exact stale-set interleaving and introduces lease tokens.',
            },
          ],
        },
      ],
    },
    {
      id: 'cache-stampede-defense',
      number: '4.1.2',
      title: 'Cache Stampede (Thundering Herd): Singleflight, Jitter & XFetch',
      depth: 'mechanism',
      summary:
        'Prevent synchronized Time-To-Live (TTL) expiry cliffs from flooding your Database (DB) using Singleflight in-process coalescing, uniform TTL jitter, and probabilistic early recomputation (XFetch).',
      prerequisites: ['Section 4.1.1 (Look-Aside caching)'],
      terms: ['Cache Stampede', 'Singleflight', 'TTL Jitter', 'XFetch'],
      slides: [
        {
          id: 'cache-stampede-thundering-herd',
          title: 'Cache Stampede: When One Expired Key Melts the Database',
          subtitle:
            'At 10,000 Requests Per Second (RPS), a 10 ms Time-To-Live (TTL) expiry window floods Database (DB) Queries Per Second (QPS) and Central Processing Unit (CPU) pools',
          tag: 'Mechanism · Thundering Herd',
          fragments: 2,
          takeaway:
            'A Cache Stampede occurs when many concurrent readers miss an expired hot key simultaneously; without request coalescing or leases, DB Queries Per Second (QPS) spikes by 100×–10,000× and saturates Central Processing Unit (CPU) pools.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CacheStampedeLeaseSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Stampede &amp; Defense Terms (Plain English)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>RPS (Requests Per Second):</strong> Incoming client reads arriving at app pods (here{' '}
                        <code>10,000 RPS</code>).
                      </li>
                      <li>
                        <strong>QPS (Queries Per Second):</strong> SQL queries reaching PostgreSQL (safe ceiling{' '}
                        <code>2,000 QPS</code>).
                      </li>
                      <li>
                        <strong>TTL (Time-To-Live) &amp; CPU (Central Processing Unit):</strong> Simultaneous TTL expiry
                        turns RAM hits into DB misses, pinning DB CPU at <code>100%</code>.
                      </li>
                      <li>
                        <strong>Singleflight:</strong> In-process request coalescing that elects 1 leader coroutine per
                        pod so 200 concurrent misses share 1 DB query.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Stampedes Cascade (Little&rsquo;s Law)
                    </div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      By Little&rsquo;s Law (<MathFormula tex={String.raw`L = \lambda \cdot W`} /> from Chapter 2):{' '}
                      <strong>L</strong> = concurrent in-flight DB queries,{' '}
                      <strong>&lambda;</strong> (lambda) = miss arrival rate (<code>QPS</code>), and{' '}
                      <strong>W</strong> = DB query wait time (seconds).
                    </p>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      As DB CPU hits 100%, <code>W</code> stretches <code>200×</code> from <code>0.01 s</code> (10 ms)
                      to <code>2.0 s</code>—so even at <code>λ = 10,000 QPS</code>,{' '}
                      <code>L = 10,000 × 2.0 = 20,000</code> blocked queries pile up and retries lock the system in
                      collapse.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both panels of the diagram step-by-step:
              </p>
              <ol>
                <li>
                  <strong>Panel A (Unprotected Cache Stampede):</strong> <code>10,000 RPS</code> hit Redis/Memcache the
                  instant <code>home_feed</code>&rsquo;s <strong>Time-To-Live (TTL)</strong> expires. Because there is no
                  request coalescing or lease hold-off, all <code>10,000</code> misses fan out simultaneously into a
                  PostgreSQL primary provisioned for <code>2,000 QPS</code> max. DB <strong>CPU</strong> spikes to
                  100%, connection pools exhaust, and slow stale reads overwrite newer writes.
                </li>
                <li>
                  <strong>Panel B (Singleflight + Memcache Lease):</strong> Inside each app pod,{' '}
                  <strong>Singleflight</strong> collapses <code>200</code> concurrent misses into <code>1</code> leader.
                  Across pods, Memcache issues only <code>1</code> 64-bit lease token (<code>L1</code>) per{' '}
                  <code>10 ms</code> while peer pods back off and retry. PostgreSQL executes <code>1</code> SELECT at{' '}
                  <code>6%</code> CPU, and any concurrent <code>DELETE(k)</code> voids <code>L1</code> so a late stale{' '}
                  <code>SET</code> is rejected.
                </li>
              </ol>
              <p>
                Notice the hidden coupling of high cache hit rates: at <code>50,000 RPS</code> with a <code>99%</code>{' '}
                hit rate, the DB is sized for <code>500 QPS</code>—meaning an unprotected miss storm represents a{' '}
                <code>100×</code> surge!
              </p>
            </>
          ),
          terms: ['Cache Stampede', 'Thundering Herd', 'Requests Per Second (RPS)', 'Queries Per Second (QPS)'],
        },
        {
          id: 'singleflight-jitter-and-xfetch',
          title: 'Coalescing & Early Refresh: TTL Jitter, XFetch & Singleflight',
          subtitle:
            'Three complementary layers: desynchronize expiry timestamps, refresh probabilistically before expiry, and coalesce concurrent misses per process',
          tag: 'Mechanism · Mathematical Defense',
          takeaway:
            'TTL Jitter breaks synchronized herd waves; XFetch refreshes hot keys probabilistically before expiry scaled by recompute latency Δ and aggressiveness β; Singleflight collapses C_threads concurrent misses per pod into 1 DB query.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Three-Layer Stampede Defense: Jitter, XFetch (VLDB 2015) & Singleflight"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Uniform Time-To-Live (TTL) Jitter',
                    tex: String.raw`\text{TTL}_{\text{eff}} = \text{TTL}_{\text{base}} \cdot \bigl(1 + \mathcal{U}(-\alpha, +\alpha)\bigr), \quad \alpha \in [0.1, 0.2]`,
                    note: 'Randomizes each key’s TTL within ±10%–20% (α) so batch-warmed keys populated at 00:00 do not expire in the exact same second.',
                  },
                  {
                    label: '2. XFetch Probabilistic Early Expiration (Vattani et al., 2015)',
                    tex: String.raw`t_{\text{now}} - \Delta \cdot \beta \cdot \ln(U) \;\ge\; t_{\text{expiry}}, \quad U \sim \text{Uniform}(0, 1)`,
                    note: 'Δ = DB recompute time; β (β ≥ 1) = probabilistic early-recompute aggressiveness factor (higher β triggers refreshes earlier); U = random draw in (0, 1). Since ln(U) < 0, −Δ·β·ln(U) > 0 adds a random lookahead window before t_expiry.',
                  },
                  {
                    label: '3. Expected Trigger Probability Near Expiry',
                    tex: String.raw`\Pr[\text{early refresh}] \;=\; \exp\!\left(-\frac{t_{\text{expiry}} - t_{\text{now}}}{\Delta \cdot \beta}\right)`,
                    note: 'Exponential ramp: near-zero wasted refreshes early in the TTL, rising smoothly toward 100% as remaining time approaches Δ·β.',
                  },
                  {
                    label: '4. Singleflight In-Process Coalescing',
                    tex: String.raw`\text{DB QPS}_{\text{miss}} \;\le\; N_{\text{pods}} \quad (\text{instead of } N_{\text{pods}} \times C_{\text{threads}})`,
                    note: 'N_pods = number of app containers; C_threads = concurrent worker threads or coroutines per pod waiting on the same key. Each pod shares 1 leader Future instead of firing C_threads duplicate DB queries.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Inline Variable Glossary (Plain English)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong><MathFormula tex={String.raw`\Delta`} /> (delta):</strong> True DB recompute latency (e.g., <code>2 s</code>).
                    </li>
                    <li>
                      <strong><MathFormula tex={String.raw`\beta \ge 1`} /> (beta):</strong> Probabilistic early-recompute
                      aggressiveness factor (<code>1.0</code> default; larger <code>β</code> widens the refresh window).
                    </li>
                    <li>
                      <strong><MathFormula tex={String.raw`U`} />:</strong> Fresh uniform random number in <code>(0, 1)</code> rolled per cache hit.
                    </li>
                    <li>
                      <strong><MathFormula tex={String.raw`C_{\text{threads}}`} />:</strong> Concurrent threads/coroutines per pod hitting the same expired key simultaneously.
                    </li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Worked XFetch Calculation (Small Numbers)
                  </div>
                  <p style={{ margin: '0 0 0.35rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Suppose <code>TTL = 60 s</code> (<MathFormula tex={String.raw`t_{\text{expiry}} = 60\text{ s}`} />),{' '}
                    <MathFormula tex={String.raw`\Delta = 2\text{ s}`} />, <MathFormula tex={String.raw`\beta = 1`} />,
                    and a hot read at <MathFormula tex={String.raw`t_{\text{now}} = 55\text{ s}`} /> draws{' '}
                    <MathFormula tex={String.raw`U = 0.05`} />:
                  </p>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text)', background: 'var(--bg-subtle)', padding: '0.45rem 0.6rem', borderRadius: 'var(--radius-sm)' }}>
                    <MathFormula tex={String.raw`-\Delta \cdot \beta \cdot \ln(0.05) = -2 \times 1 \times (-2.9957) = \mathbf{5.99\text{ s}}`} />
                    <div style={{ marginTop: '0.25rem', fontSize: '0.78rem', color: 'var(--ok)', fontWeight: 600 }}>
                      55 s + 5.99 s = 60.99 s ≥ 60 s → Refresh triggers cleanly 5 s BEFORE expiry!
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through all four mathematical layers from top to bottom:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (TTL Jitter):</strong> Multiplying <code>TTL_base</code> by{' '}
                  <code>1 + Uniform(−α, +α)</code> spreads synchronized batch-populated expirations across a{' '}
                  <code>20%–40%</code> band so a million keys warmed at midnight never expire on the exact same tick.
                </li>
                <li>
                  <strong>Step 2 (XFetch Early Refresh):</strong> Store <code>(value, delta, expiry_ts)</code> in the
                  cache payload—zero distributed locks or background cron jobs required. Because{' '}
                  <code>ln(U) &lt; 0</code>, subtracting <code>Δ · β · ln(U)</code> adds a positive lookahead buffer. In
                  our worked example (<code>TTL = 60 s</code>, <code>Δ = 2 s</code>, <code>β = 1</code>,{' '}
                  <code>U = 0.05</code>), the lookahead is <code>−2 × 1 × ln(0.05) = 5.99 s</code>, so a request arriving
                  at <code>55 s</code> proactively refreshes the key 5 seconds early!
                </li>
                <li>
                  <strong>Step 3 (Trigger Probability):</strong> Because hot keys receive thousands of hits per second,
                  one caller rolls a small <code>U</code> right as remaining TTL approaches <code>Δ · β</code>. Cold keys
                  receive almost zero hits near expiry and expire peacefully with zero wasted recomputes.
                </li>
                <li>
                  <strong>Step 4 (Singleflight):</strong> When a cold miss or early refresh actually fires inside a pod
                  with <code>C_threads</code> concurrent requests, Singleflight merges all <code>C_threads</code>{' '}
                  callers onto one shared Future—capping miss load at <code>≤ N_pods</code>.
                </li>
              </ol>
              <Callout kind="pitfall" title="Singleflight Still Needs Bounded Wait / Cancellation">
                In Go’s <code>singleflight.Group</code> or async Python futures, if the leader request carries a short
                caller-specific context timeout and aborts, all coalesced followers fail unless the leader executes
                with a detached bounded timeout.
              </Callout>
            </>
          ),
          terms: ['TTL Jitter', 'XFetch', 'Singleflight'],
          references: [
            {
              label: 'Optimal Probabilistic Cache Stampede Prevention',
              authors: 'Andrea Vattani, Flavio Chierichetti, & Kieran Lowenstein',
              venue: 'VLDB Endowment',
              year: 2015,
              note: 'Proves XFetch achieves optimal worst-case recomputation gap using only local recompute latency Δ.',
            },
          ],
        },
        {
          id: 'xfetch-singleflight-code',
          title: 'Production Pattern: Singleflight + XFetch in Python',
          subtitle:
            'Coalesce concurrent in-process Database (DB) misses onto one Future while XFetch refreshes hot keys ahead of Time-To-Live (TTL) expiry',
          tag: 'Mechanism · Implementation',
          takeaway:
            'Store recompute duration delta alongside the cached value so hot keys trigger one probabilistic early refresh while Singleflight deduplicates concurrent threads.',
          visual: (
            <CodeWalkthrough
              title="Singleflight + XFetch Early Recompute Wrapper"
              filename="cache_guard.py"
              language="python"
              code={`import asyncio, math, random, time

in_flight: dict[str, asyncio.Future] = {}

async def get_guarded(cache, key: str, fetch_db, ttl_s: float, beta: float = 1.0):
    entry = await cache.get(key)  # (value, delta_s, expiry_ts)
    now = time.monotonic()
    if entry is not None:
        val, delta_s, expiry = entry
        if now - delta_s * beta * math.log(random.random()) < expiry:
            return val  # Fresh hit (or skipped early refresh)

    if key in in_flight:
        return await in_flight[key]  # Singleflight: share leader Future

    loop = asyncio.get_running_loop()
    fut = loop.create_future()
    in_flight[key] = fut
    try:
        t0 = time.monotonic()
        val = await fetch_db(key)
        delta_s = time.monotonic() - t0
        jitter = ttl_s * random.uniform(0.9, 1.1)
        await cache.set(key, (val, delta_s, time.monotonic() + jitter), ttl=jitter + 5)
        fut.set_result(val)
        return val
    except Exception as exc:
        fut.set_exception(exc)
        raise
    finally:
        in_flight.pop(key, None)`}
              steps={[
                {
                  title: 'Check Cache & XFetch Probabilistic Early Refresh',
                  lines: [6, 7, 8, 9, 10, 11],
                  tag: 'XFetch',
                  explanation:
                    'Read (value, delta_s, expiry). Because math.log(random.random()) is negative, the threshold pulls expiry earlier proportionally to recompute cost delta_s and aggressiveness beta.',
                },
                {
                  title: 'Singleflight In-Process Coalescing',
                  lines: [13, 14],
                  tag: 'Singleflight',
                  explanation:
                    'If another coroutine inside this process is already fetching key, await the shared asyncio.Future instead of opening a second DB query.',
                },
                {
                  title: 'Measure delta_s & Apply TTL Jitter',
                  lines: [19, 20, 21, 22, 23],
                  tag: 'Jitter',
                  explanation:
                    'Leader measures true DB latency delta_s, adds ±10% TTL jitter so sibling keys do not expire together, and stores the metadata tuple.',
                },
                {
                  title: 'Resolve Followers & Clean Up Map',
                  lines: [24, 25, 26, 27, 28, 29],
                  tag: 'Safety',
                  explanation:
                    'Broadcast result (or exception) to every awaiting follower and pop key in finally so a transient DB error never permanently wedges the cache key.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the four execution phases of <code>get_guarded</code>:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Lines 6–11 — XFetch Check):</strong> Fetch <code>(val, delta_s, expiry)</code>. Because{' '}
                  <code>math.log(random.random())</code> is negative, subtracting{' '}
                  <code>delta_s * beta * math.log(U)</code> pulls the effective check forward. If the roll stays below{' '}
                  <code>expiry</code>, return immediately from cache; otherwise fall through to refresh early.
                </li>
                <li>
                  <strong>Step 2 (Lines 13–14 — Singleflight Coalescing):</strong> If another coroutine in the same
                  process is already recomputing <code>key</code>, await its shared <code>asyncio.Future</code> instead
                  of opening a redundant DB connection.
                </li>
                <li>
                  <strong>Step 3 (Lines 19–23 — Measure &amp; Jitter):</strong> The leader queries the DB, measures true{' '}
                  <code>delta_s</code>, computes <code>±10%</code> jittered logical expiry, and writes with hard cache{' '}
                  <code>ttl = jitter + 5</code>. That 5-second grace buffer keeps the old payload readable while XFetch
                  triggers an early refresh just before logical expiry.
                </li>
                <li>
                  <strong>Step 4 (Lines 24–29 — Broadcast &amp; Cleanup):</strong> Resolve (or propagate exception to)
                  every awaiting follower and remove <code>key</code> from <code>in_flight</code> inside{' '}
                  <code>finally</code> so a transient DB failure never wedges future callers.
                </li>
              </ol>
            </>
          ),
          terms: ['Singleflight', 'XFetch', 'TTL Jitter'],
        },
      ],
    },
    {
      id: 'facebook-memcache-internals',
      number: '4.1.3',
      title: 'Facebook Memcache (NSDI 2013): Leases, Regional Pools & Cold Warmup',
      depth: 'internals',
      summary:
        'See how Meta eliminated stale sets and cross-pod thundering herds with 64-bit lease tokens, reduced RAM replication with regional pools, and avoided cold-cluster DB meltdowns.',
      prerequisites: ['Section 4.1.2 (Cache Stampede & Singleflight)'],
      terms: ['Memcache Lease', 'Regional Pool', 'Cold Cluster Warmup'],
      slides: [
        {
          id: 'memcache-motivating-vocab',
          title: 'Why Singleflight Fails Across 2,000 Pods (Memcache Vocabulary)',
          subtitle:
            'Facebook Memcache serves over 1 billion Queries Per Second (QPS) across thousands of stateless frontend pods where per-process coalescing still leaks herds and stale sets',
          tag: 'Foundation · Vocabulary',
          fragments: 2,
          takeaway:
            'Singleflight caps misses at N_pods (still 2,000+ DB queries across a large web fleet); Memcache 64-bit leases serialize cross-pod misses and block stale SETs with zero distributed locks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.3rem' }}>
                  Motivating Problem: Scaling Look-Aside Caching to 1 Billion+ QPS
                </div>
                <p style={{ margin: '0 0 0.45rem', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Suppose a viral key expires across <code>2,000</code> stateless web pods with <code>100</code>{' '}
                  concurrent threads each (<code>200,000</code> simultaneous misses). Per-pod{' '}
                  <strong>Singleflight</strong> shrinks that to <code>2,000</code> leader queries—which still overwhelms
                  MySQL! Meanwhile, a stalled pod can wake up after a writer calls <code>DELETE</code> and poison
                  Memcache with stale data.
                </p>
                <div style={{ fontSize: '0.81rem', color: 'var(--text)', background: 'var(--bg-subtle)', padding: '0.45rem 0.65rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                  <strong>With Memcache 64-Bit Leases:</strong> Instead of <code>2,000</code> pod leaders racing the DB,
                  Memcache issues <strong>1 lease token per 10 ms</strong> and throttles the other <code>1,999</code>{' '}
                  pods—cutting DB load to <strong>1 query</strong>.
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Lease &amp; Coherency Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Lease Token (64-bit):</strong> A unique 64-bit identifier granted by Memcache on a miss,
                        authorizing <em>only</em> that caller to write back via <code>SET(key, val, lease)</code>.
                      </li>
                      <li>
                        <strong>HOT_MISS:</strong> Throttled miss response returned when a lease was already issued
                        within the last <code>10 ms</code>; tells competing pods to pause ~10 ms and retry{' '}
                        <code>GET</code> instead of hitting the DB.
                      </li>
                      <li>
                        <strong>NOT_STORED:</strong> Rejection returned when a late <code>SET</code> presents a lease
                        token invalidated by an intervening <code>DELETE</code>—blocking stale overwrites.
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ height: '100%', minWidth: 0, borderTop: '3px solid var(--teal)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Cluster &amp; Fleet Scaling Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Regional Pool:</strong> A shared Memcache pool per datacenter region holding large,
                        lower-QPS keys once instead of duplicating them in every frontend cluster—trading one short
                        cross-cluster hop for massive Random Access Memory (RAM) savings.
                      </li>
                      <li>
                        <strong>Cold Cluster Warmup:</strong> Routing cache misses from a newly booted empty frontend
                        cluster to a sibling warm cluster&rsquo;s Memcache (with a 2 s hold-off on write-backs) so
                        deploys never trigger a DB miss storm.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Nishtala et al. (USENIX NSDI 2013), Meta documented how scaling Look-Aside Memcache past 1 billion QPS
                exposed failure modes that single-machine primitives cannot solve alone.
              </p>
              <p>
                Notice why a <strong>64-bit lease token</strong> is superior to a distributed lock: if the lease holder
                crashes while querying MySQL, nothing stays locked forever. Once the <code>10 ms</code> hold-off timer
                expires, the next miss automatically receives a fresh lease token. And if a writer mutates the row and
                sends <code>DELETE</code>, Memcache immediately clears the active lease so the slow reader&rsquo;s late{' '}
                <code>SET</code> receives <code>NOT_STORED</code>.
              </p>
            </>
          ),
          terms: ['Lease Token', 'HOT_MISS', 'NOT_STORED', 'Regional Pool', 'Cold Cluster Warmup'],
          references: [
            {
              label: 'Scaling Memcache at Facebook',
              authors: 'Rajesh Nishtala et al.',
              venue: 'USENIX NSDI',
              year: 2013,
              note: 'Canonical reference for 64-bit leases, HOT_MISS throttling, regional pools, and cold-cluster warmup.',
            },
          ],
        },
        {
          id: 'facebook-memcache-leases',
          title: 'Facebook Memcache (NSDI 2013): 64-Bit Leases & Hold-Off Windows',
          subtitle:
            'Singleflight only coalesces inside one pod; Memcache leases coordinate across thousands of stateless frontend pods with zero distributed locks',
          tag: 'Internals · NSDI 2013',
          fragments: 1,
          takeaway:
            'A Memcache 64-bit lease token solves BOTH thundering herds (rate-limiting lease grants to 1 per 10 ms) AND stale sets (DELETE invalidates the token so late slow reads get NOT_STORED).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Memcache Server State for Key home_feed (64-Bit Lease Protocol)"
                columns={['Memcache Register', 'Current State', 'Change']}
                steps={[
                  {
                    label: '1. Pod A Miss → Lease L1',
                    status: 'normal',
                    summary:
                      'Key is missing. Memcache generates 64-bit token L1=0x7A19, sets a 10 ms hold-off timer, and returns (MISS, lease=0x7A19) to Pod A.',
                    state: {
                      cache_value: 'EMPTY',
                      active_lease: '0x7A19 (valid)',
                      holdoff_window: '10 ms remaining',
                      set_outcome: 'Waiting for Pod A',
                    },
                  },
                  {
                    label: '2. Pod B Miss → Throttled',
                    status: 'normal',
                    summary:
                      'Pod B misses 2 ms later. Because holdoff_window is active, Memcache denies a new lease and returns HOT_MISS (retry in ~10 ms) or stale value—shielding the DB!',
                    state: {
                      cache_value: 'EMPTY (or stale)',
                      active_lease: '0x7A19 (valid)',
                      holdoff_window: '8 ms remaining',
                      set_outcome: 'Pod B backs off 10 ms',
                    },
                  },
                  {
                    label: '3. Writer W Calls DELETE',
                    status: 'fault',
                    summary:
                      'While Pod A is slow querying DB (old v1), Writer W commits v2 to DB and sends DELETE(home_feed). Memcache immediately invalidates active_lease!',
                    state: {
                      cache_value: 'EMPTY',
                      active_lease: 'INVALIDATED (0x0)',
                      holdoff_window: 'Cleared',
                      set_outcome: 'L1 marked stale',
                    },
                  },
                  {
                    label: '4. Pod A Late SET Rejected',
                    status: 'fault',
                    summary:
                      'Pod A wakes up and sends SET(home_feed, v1, lease=0x7A19). Token != active_lease -> Memcache rejects with NOT_STORED, preventing stale v1 poisoning!',
                    state: {
                      cache_value: 'EMPTY (protected)',
                      active_lease: 'INVALIDATED (0x0)',
                      holdoff_window: 'Cleared',
                      set_outcome: 'NOT_STORED (v1 blocked!)',
                    },
                  },
                  {
                    label: '5. Pod C Miss → Fresh v2',
                    status: 'ok',
                    summary:
                      'Pod C misses, receives fresh lease L2=0x8B20, reads committed v2 from DB, and sends SET(home_feed, v2, lease=0x8B20) -> Stored cleanly!',
                    state: {
                      cache_value: 'v2 (fresh)',
                      active_lease: 'CONSUMED (stored)',
                      holdoff_window: 'None',
                      set_outcome: 'STORED ✓',
                    },
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Regional Pools (Memory Efficiency)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Replicating every item in every frontend cluster wastes RAM for low-QPS / large payloads. Memcache
                      routes cold or large keys to a shared <strong>Regional Pool</strong> (higher latency cross-cluster
                      hop, 1× memory footprint) while keeping hot small keys in per-cluster pools.
                    </p>
                  </div>
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Cold Cluster Warmup
                    </div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Spinning up a new frontend cluster with an empty cache would trigger a massive DB miss storm.
                      <strong> Cold Cluster Warmup</strong> temporarily forwards cache misses from the new cluster to a
                      sibling <strong>warm cluster’s</strong> Memcache (with a 2 s hold-off on writes back) until hit
                      rates stabilize.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through all five state transitions in the <code>StateTrace</code>:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Pod A Miss → Lease L1):</strong> <code>home_feed</code> is empty, so Memcache mints
                  64-bit token <code>0x7A19</code>, arms a <code>10 ms</code> hold-off window, and returns{' '}
                  <code>(MISS, L1)</code> to Pod A.
                </li>
                <li>
                  <strong>Step 2 (Pod B Miss → Throttled):</strong> <code>2 ms</code> later Pod B misses. With{' '}
                  <code>8 ms</code> left on the hold-off timer, Memcache withholds a second lease and returns{' '}
                  <code>HOT_MISS</code> (or a recently deleted stale value), instructing Pod B to back off rather than
                  querying the DB.
                </li>
                <li>
                  <strong>Step 3 (Writer W Calls DELETE):</strong> While Pod A is stalled reading old <code>v1</code>,
                  Writer W commits <code>v2</code> and calls <code>DELETE(home_feed)</code>, immediately clearing{' '}
                  <code>active_lease</code> to <code>0x0</code>.
                </li>
                <li>
                  <strong>Step 4 (Pod A Late SET Rejected):</strong> Pod A wakes up and sends{' '}
                  <code>SET(home_feed, v1, lease=0x7A19)</code>. Because <code>0x7A19 ≠ 0x0</code>, Memcache rejects it
                  with <code>NOT_STORED</code>—preserving cache integrity.
                </li>
                <li>
                  <strong>Step 5 (Pod C Miss → Fresh v2):</strong> Pod C misses cleanly, receives new lease{' '}
                  <code>0x8B20</code>, reads committed <code>v2</code>, and stores it with <code>STORED ✓</code>.
                </li>
              </ol>
              <p>
                Notice the subtle optimization in Facebook&rsquo;s paper: for keys marked stale by <code>DELETE</code>,
                Memcache can briefly retain the old value and return it alongside <code>HOT_MISS</code>, letting most
                concurrent readers render slightly stale data in <code>0.5 ms</code> rather than blocking 10 ms.
              </p>
            </>
          ),
          terms: ['Memcache Lease', 'Regional Pool', 'Cold Cluster Warmup', 'NOT_STORED'],
          references: [
            {
              label: 'Scaling Memcache at Facebook',
              authors: 'Rajesh Nishtala et al.',
              venue: 'USENIX NSDI',
              year: 2013,
              note: 'Canonical reference for 64-bit leases, stale-set avoidance, regional pools, and cold-cluster warmup.',
            },
          ],
        },
        {
          id: 'memcache-check-question',
          title: 'Retrieval Check: Cache Stampede & Memcache Leases',
          subtitle: 'Verify how 64-bit leases defeat both stale-write interleavings and cross-pod thundering herds',
          tag: 'Check · Topic 4.1',
          takeaway:
            'Memcache invalidates an outstanding lease token whenever DELETE arrives, rejecting late stale SETs while holding off competing misses during the recompute window.',
          visual: (
            <CheckQuestion
              scenario="Key k expires at t=0. Pod A misses, gets Memcache lease L1, and queries Database (DB) for old v1. At t=5 ms Writer W commits v2 to DB and calls DELETE(k). At t=12 ms Pod A calls SET(k, v1, lease=L1)."
              prompt="What does Facebook Memcache do with Pod A's SET, and how does it prevent a concurrent thundering herd?"
              correctId="b"
              options={[
                {
                  id: 'a',
                  label: 'Memcache overwrites v2 with v1 and lets all readers hit DB',
                  detail: 'Leases only throttle writes after TTL expires, so concurrent misses query the database in parallel.',
                },
                {
                  id: 'b',
                  label: 'Memcache rejects v1 (invalidated lease) and throttles misses',
                  detail: 'DELETE(k) invalidated L1, so SET fails; other misses get a hold-off backoff instead of querying DB.',
                },
                {
                  id: 'c',
                  label: 'Memcache merges v1 and v2 into one object inside server memory',
                  detail: 'The cache server parses both JSON payloads and retains whichever object has more recent fields.',
                },
                {
                  id: 'd',
                  label: 'Memcache blocks Writer W until Pod A finishes calling SET',
                  detail: 'Acquiring a read lease places an exclusive distributed write lock on the database row until release.',
                },
              ]}
              explanation="Calling DELETE(k) immediately invalidates lease L1 inside Memcache, so Pod A's late SET returns NOT_STORED instead of poisoning the cache with stale v1. Meanwhile, the 10 ms lease hold-off denies extra leases to concurrent misses so only one pod queries the DB."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why Option B is right:</strong> <code>DELETE(k)</code> clears the active lease token inside
                Memcache, so Pod A&rsquo;s delayed <code>SET(k, v1, lease=L1)</code> fails with{' '}
                <code>NOT_STORED</code> instead of overwriting fresh <code>v2</code>. At the same time, the{' '}
                <code>10 ms</code> hold-off window returns <code>HOT_MISS</code> to competing misses so only one pod
                queries the DB.
              </p>
              <p>
                <strong>Why the distractors fail:</strong> Option A ignores lease invalidation; Option C wrongly assumes
                Memcache parses and merges application JSON payloads; and Option D confuses optimistic lease tokens with
                blocking distributed database locks—if Pod A crashed mid-flight, a lease simply expires after 10 ms
                without ever wedging writers.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
