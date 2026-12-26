import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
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
                  <div className="slide-card">
                    <div className="slide-card-title">Look-Aside vs. Read/Write-Through</div>
                    <p style={{ margin: 0, fontSize: '0.85rem' }}>
                      In <strong>Look-Aside</strong>, the application orchestrates cache hits/misses directly, so a
                      Redis or Memcache outage merely falls back to the <strong>Database (DB)</strong> (if capacity
                      allows). In <strong>Read/Write-Through</strong>, the cache tier owns DB I/O—eliminating
                      duplicate miss code at the cost of synchronous cache + DB write latency.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="slide-card">
                    <div className="slide-card-title">Write-Behind Durability Hazard</div>
                    <p style={{ margin: 0, fontSize: '0.85rem' }}>
                      <strong>Write-Behind</strong> acknowledges writes in RAM immediately and batches SQL updates
                      asynchronously—boosting throughput 10× for view counters or leaderboards, but losing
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
                Caching is the highest-leverage tool for shrinking read tail latency from <code>5–20 ms</code> (disk
                or network Database query) down to <code>0.3–1 ms</code> (in-cluster Random Access Memory).
              </p>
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
                  detail: 'Reader Pod A checks cache and misses; it prepares to query the Database (DB).',
                  cost: '0.4 ms',
                },
                {
                  from: 'reader',
                  to: 'db',
                  label: 'SELECT row → returns v1 (stale)',
                  detail: 'Reader A reads v1 ("balance = $100") from DB, then pauses on a Garbage Collection (GC) or Central Processing Unit (CPU) stall.',
                  cost: '6 ms',
                },
                {
                  from: 'writer',
                  to: 'db',
                  label: 'UPDATE row SET val = v2; COMMIT',
                  detail: 'Writer Pod B commits v2 ("balance = $20") to the DB while Reader A is paused.',
                  cost: '8 ms',
                },
                {
                  from: 'writer',
                  to: 'cache',
                  label: 'DELETE user:42',
                  detail: 'Writer B invalidates the cache key so the next reader fetches fresh v2.',
                  cost: '0.4 ms',
                },
                {
                  from: 'reader',
                  to: 'cache',
                  label: 'SET user:42 = v1 (TTL 3600s)',
                  detail: 'Reader A wakes up and blindly writes old v1 into cache! All reads now see stale $100 for 1 hour.',
                  kind: 'fault',
                  cost: 'STALE 1h!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why do production teams prefer <strong>Cache Invalidation (<code>DELETE</code>)</strong> over{' '}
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
          fragments: 1,
          takeaway:
            'A Cache Stampede occurs when many concurrent readers miss an expired hot key simultaneously; without request coalescing or leases, DB Queries Per Second (QPS) spikes by 100×–10,000× and saturates Central Processing Unit (CPU) pools.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CacheStampedeLeaseSvg />
              <Fragment index={1} focusMode="highlight">
                <div className="slide-card">
                  <div className="slide-card-title">Why Stampedes Cascade Into Outages</div>
                  <p style={{ margin: 0, fontSize: '0.85rem' }}>
                    As DB CPU hits 100%, query latency stretches from <code>10 ms</code> to <code>2,000 ms</code>—which
                    causes 200× more requests to arrive <em>while</em> recompute is still in flight (Little’s Law{' '}
                    <code>L = λW</code> from Chapter 2!). Client retries then lock the system into a self-sustaining
                    overload loop.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how a 99% cache hit rate creates dangerous hidden coupling: if a service handles{' '}
                <code>50,000 RPS</code> with a 99% hit rate, the DB is sized for <code>500 QPS</code>. A single hot
                key expiry—or an empty cold cache after a deploy—instantly dumps up to <code>50,000 QPS</code> onto a
                DB provisioned for 1% of that traffic.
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
            'TTL Jitter breaks synchronized herd waves; XFetch refreshes hot keys probabilistically before expiry scaled by recompute latency Δ; Singleflight collapses identical in-flight misses per pod into 1 DB query.',
          visual: (
            <Derivation
              title="Three-Layer Stampede Defense: Jitter, XFetch (VLDB 2015) & Singleflight"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Uniform Time-To-Live (TTL) Jitter',
                  tex: String.raw`\text{TTL}_{\text{eff}} = \text{TTL}_{\text{base}} \cdot \bigl(1 + \mathcal{U}(-\alpha, +\alpha)\bigr), \quad \alpha \in [0.1, 0.2]`,
                  note: 'Prevents synchronized batch-warmed keys (e.g., 100k product pages populated at 00:00) from expiring in the exact same second.',
                },
                {
                  label: '2. XFetch Probabilistic Early Expiration (Vattani et al., 2015)',
                  tex: String.raw`t_{\text{now}} - \Delta \cdot \beta \cdot \ln(U) \;\ge\; t_{\text{expiry}}, \quad U \sim \text{Uniform}(0, 1)`,
                  note: 'Since ln(U) < 0, the gap -Δ·β·ln(U) grows larger as recompute cost Δ increases or β ≥ 1 increases. Hot keys get many rolls near expiry and refresh cleanly before t_expiry!',
                },
                {
                  label: '3. Expected Trigger Probability Near Expiry',
                  tex: String.raw`\Pr[\text{early refresh}] \;=\; \exp\!\left(-\frac{t_{\text{expiry}} - t_{\text{now}}}{\Delta \cdot \beta}\right)`,
                  note: 'Exponential ramp: near-zero wasted refreshes early in the TTL, rising smoothly to 100% as remaining TTL approaches recompute duration Δ.',
                },
                {
                  label: '4. Singleflight In-Process Coalescing',
                  tex: String.raw`\text{DB QPS}_{\text{miss}} \;\le\; N_{\text{pods}} \quad (\text{instead of } N_{\text{pods}} \times C_{\text{threads}})`,
                  note: 'Within each app pod, a concurrent map of in-flight Futures/Promises shares 1 DB query across hundreds of goroutines/coroutines waiting on the same key.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>XFetch</strong> is remarkably cheap: it needs zero distributed locks or background cron jobs.
                You simply store <code>(value, recompute_delta_ms, expiry_ts)</code> in the cache payload. Only a
                high-traffic key draws enough uniform random samples <code>U</code> close to <code>t_expiry</code> to
                trigger an early background refresh—cold keys expire naturally with zero extra work!
              </p>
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
                Notice line 23 sets the hard cache eviction TTL slightly higher (<code>jitter + 5</code>) than the
                logical XFetch <code>expiry</code> timestamp. That small buffer ensures XFetch can read the old{' '}
                <code>delta_s</code> and trigger a smooth early refresh before the cache server physically evicts the
                record.
              </p>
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
                  <div className="slide-card">
                    <div className="slide-card-title">Regional Pools (Memory Efficiency)</div>
                    <p style={{ margin: 0, fontSize: '0.84rem' }}>
                      Replicating every item in every frontend cluster wastes RAM for low-QPS / large payloads. Memcache
                      routes cold or large keys to a shared <strong>Regional Pool</strong> (higher latency cross-cluster
                      hop, 1× memory footprint) while keeping hot small keys in per-cluster pools.
                    </p>
                  </div>
                  <div className="slide-card">
                    <div className="slide-card-title">Cold Cluster Warmup</div>
                    <p style={{ margin: 0, fontSize: '0.84rem' }}>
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
                Notice the subtle extra trick in Facebook’s paper: for keys marked stale by <code>DELETE</code>,
                Memcache can optionally keep the old value briefly and hand it back alongside the lease hold-off, so
                most concurrent readers see slightly stale data in <code>0.5 ms</code> rather than waiting 10 ms—giving
                graceful degradation under high churn.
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
                Notice why leases beat naive distributed locks: if Pod A crashes mid-flight, Memcache never locks out
                readers forever—after the short ~10 ms hold-off expires, the next miss acquires a fresh lease token.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
