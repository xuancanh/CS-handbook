import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, StateTrace } from '@/primitives';
import { StreamingWatermarkStateLab } from './labs/StreamingWatermarkStateLab';

function StreamTableDualitySvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Stream-Table Duality: an append/changelog stream integrates into a materialized table, and table mutations emit a changelog stream of +I, -U, +U, -D events"
    >
      <defs>
        <marker id="stArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="stArrTeal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Left: Stream */}
      <rect x="14" y="20" width="244" height="186" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="136" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Changelog Stream (Time-Ordered)
      </text>
      <rect x="28" y="58" width="216" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="136" y="76" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        +I (order=1, amt=50)
      </text>
      <rect x="28" y="94" width="216" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="136" y="112" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        -U (order=1, amt=50) [Retract]
      </text>
      <rect x="28" y="130" width="216" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="136" y="148" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        +U (order=1, amt=75) [Update]
      </text>
      <rect x="28" y="166" width="216" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="136" y="184" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        -D (order=1, amt=75) [Delete]
      </text>

      {/* Center duality arrows */}
      <line x1="262" y1="78" x2="546" y2="78" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#stArr)" />
      <text x="404" y="66" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        Stream → Table (Replay / Reduce / Fold)
      </text>

      <line x1="546" y1="152" x2="262" y2="152" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#stArrTeal)" />
      <text x="404" y="140" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--teal)">
        Table → Stream (CDC / WAL / IVM Delta)
      </text>
      <text x="404" y="172" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Continuous SQL View = Incremental Maintenance of (Stream ⇄ Table)
      </text>

      {/* Right: Materialized Table */}
      <rect x="550" y="20" width="256" height="186" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="678" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        Materialized Table (Snapshot @ t)
      </text>
      <text x="678" y="60" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Point-in-time state of active keys
      </text>
      <rect x="566" y="76" width="224" height="114" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="678" y="96" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        t1: {'{order=1 → amt: 50}'}
      </text>
      <text x="678" y="116" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        t2: {'{order=1 → amt: 75}'}
      </text>
      <text x="678" y="136" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        t3: {'{} (deleted)'}
      </text>
      <text x="678" y="168" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        Retraction (-U/+U) keeps downstream
      </text>
      <text x="678" y="180" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
        SUM / AVG / MAX exact across updates!
      </text>
    </svg>
  );
}

const STREAM_SQL_CODE = `-- Streaming SQL (Flink SQL / RisingWave): Interval Join + Retraction MV
-- 1. Bounded Interval Join (Evicts state automatically outside [order_ts, +4h])
SELECT o.order_id, o.amount, p.payment_method
FROM orders AS o
JOIN payments AS p
  ON o.order_id = p.order_id
 AND p.pay_ts BETWEEN o.order_ts AND o.order_ts + INTERVAL '4' HOUR;

-- 2. Versioned Temporal Table Join (Point-in-time FX rate lookup)
SELECT o.order_id, o.amount * r.usd_rate AS usd_amount
FROM orders AS o
JOIN currency_rates FOR SYSTEM_TIME AS OF o.order_ts AS r
  ON o.currency = r.currency;

-- 3. Incremental Materialized View (RisingWave / Materialize)
CREATE MATERIALIZED VIEW live_merchant_revenue AS
SELECT merchant_id, COUNT(*) AS tx_cnt, SUM(amount) AS gmv
FROM orders
WHERE status = 'PAID'
GROUP BY merchant_id;`;

export const streamingJoinsDualityAndSqlTopic: Topic = {
  id: 'streaming-joins-duality-and-sql',
  number: '5.3',
  title: 'Streaming Joins, Stream-Table Duality & 2024–2026 Streaming SQL',
  summary:
    'Bounding join state with interval and temporal joins, avoiding async lookup thundering herds, understanding changelog retraction semantics, and adopting modern incremental Streaming SQL engines (RisingWave / Materialize).',
  status: 'ready',
  sections: [
    {
      id: 'interval-temporal-lookup-joins',
      number: '5.3.1',
      title: 'Interval Joins, Temporal Joins & Async Lookup Enrichment',
      depth: 'mechanism',
      summary:
        'Why an unbounded `A JOIN B` in streaming causes OOM death, how interval/temporal joins bound state, and how to survive external lookup cache misses.',
      terms: ['interval join', 'temporal table join', 'FOR SYSTEM_TIME AS OF', 'async I/O', 'thundering herd'],
      slides: [
        {
          id: 'why-streaming-joins-oom',
          title: 'Basics: Why Unbounded Stream Joins OOM & Three Safe Alternatives',
          subtitle: 'In batch SQL, both tables end; in streaming, an unbounded JOIN keeps every row ever seen in RAM/disk forever.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Never write an unbounded stream-stream JOIN; bound state with an Interval time window, a versioned Temporal lookup, or an Async external lookup with caching.',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Why SELECT * FROM A JOIN B Breaks Streaming</div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Suppose 50,000 ad impressions/sec join against ad clicks. If an impression never gets clicked, how
                  long must the engine store that impression in RocksDB waiting for a possible click? Without a time
                  bound, <strong>forever!</strong> After 7 days, RocksDB holds 30 billion dead rows and crashes the
                  cluster.
                </p>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Three Bounded Join Patterns</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Interval Join:</strong> Match events within a bounded time delta (e.g., payment within <code>4 hours</code> of order) so watermarks evict old rows automatically.</li>
                  <li><strong>Temporal Table Join (<code>FOR SYSTEM_TIME AS OF</code>):</strong> Look up the exact dimension version (like FX rate) active at <code>o.order_ts</code>.</li>
                  <li><strong>Async Lookup + Singleflight:</strong> Query Redis/Postgres asynchronously with an LRU cache and request coalescing (singleflight) so cache misses don’t DDoS the DB.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['interval join', 'temporal table join', 'FOR SYSTEM_TIME AS OF', 'async I/O', 'thundering herd'],
          notes: (
            <>
              <p>
                Read the left card first: in batch SQL, a table is finite, so a hash join builds a table, probes it, and
                frees the memory. In streaming, neither stream ever ends—meaning any plain equality join keeps
                accumulating unmatched rows until RocksDB fills local NVMe.
              </p>
              <p>
                On the right card are the three production tools that keep join state strictly bounded: Interval Joins
                (for two event streams), Temporal Joins (for slowly changing reference tables like currency rates), and
                cached Async Lookups (for massive external databases).
              </p>
            </>
          ),
        },
        {
          id: 'streaming-join-patterns',
          title: 'Three Streaming Join Topologies & Their State Bounds',
          subtitle: 'Choosing between Interval Joins, Temporal Versioned Joins, and Async External Lookups.',
          tag: 'Join Design',
          visual: (
            <CodeWalkthrough
              title="Streaming SQL Join Patterns & Incremental Views"
              filename="streaming_joins.sql"
              language="sql"
              code={STREAM_SQL_CODE}
              steps={[
                {
                  title: 'Bounded Stream-Stream Interval Join',
                  lines: [2, 3, 4, 5, 6, 7],
                  tag: 'Bounded State',
                  explanation:
                    'Unlike a raw `orders JOIN payments` (which buffers EVERY order and payment forever in RocksDB until OOM!), the `BETWEEN o.order_ts AND o.order_ts + 4h` predicate lets the watermark evict expired state automatically.',
                },
                {
                  title: 'Temporal Table Join (Time-Travel Enrichment)',
                  lines: [9, 10, 11, 12, 13],
                  tag: 'Point-in-Time',
                  explanation:
                    'Joins each order against the exact FX rate active at `o.order_ts` using a compacted CDC changelog (`currency_rates`), ensuring deterministic replays even if rates change later.',
                },
                {
                  title: 'Incremental Materialized View (Streaming SQL)',
                  lines: [15, 16, 17, 18, 19, 20],
                  tag: '2024–2026 SOTA',
                  explanation:
                    'Engines like RisingWave and Materialize maintain `live_merchant_revenue` incrementally on every incoming delta—ready for sub-10ms PostgreSQL-wire queries without external batch ETL.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A standard SQL <code>JOIN</code> across two unbounded Kafka streams has no termination condition: Flink must retain every row from both sides in RocksDB forever in case a matching row arrives next year! Always constrain stream-stream joins with either an <strong>Interval Join</strong> window or explicit <code>StateTtlConfig</code>.
              </p>
              <Callout kind="pitfall" title="Async External Lookup Thundering Herd">
                When enriching a 200K events/sec stream against Redis or PostgreSQL via Flink <code>AsyncDataStream</code>, never issue synchronous blocking calls (which starve the TaskManager thread pool). Use async non-blocking clients with bounded <code>capacity</code>, an in-memory LRU cache, and <strong>coalescing / singleflight</strong> on cache misses so a cold restart doesn’t DDoS your upstream OLTP database!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-join-state-explosion',
          title: 'Retrieval Check: Diagnosing Streaming Join State Growth',
          subtitle: 'Spot the silent state-explosion bug before RocksDB fills local NVMe.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A Flink SQL pipeline joins `ad_impressions` (50,000 events/sec) with `ad_clicks` (1,000 events/sec) using `SELECT i.id, c.click_ts FROM impressions i LEFT JOIN clicks c ON i.id = c.impression_id` with no time bound or TTL. Most impressions never receive a click."
              prompt="What happens to this job over the course of a week in production?"
              options={[
                {
                  id: 'a',
                  label: 'Flink automatically discards unmatched impressions after 24 hours',
                  detail: 'Without explicit SQL interval bounds or State TTL, Flink keeps keys indefinitely.',
                },
                {
                  id: 'b',
                  label: 'RocksDB state grows linearly without bound (~4.3B impressions/day), causing checkpoint bloat, compaction storms, and eventual disk exhaustion',
                  detail: 'Every unmatched impression remains forever in RocksDB waiting for a potential future click.',
                },
                {
                  id: 'c',
                  label: 'Flink converts the LEFT JOIN into a Broadcast Hash Join automatically',
                  detail: 'Unbounded streams cannot be broadcast once and frozen.',
                },
                {
                  id: 'd',
                  label: 'The watermark purges unmatched impressions every 10 seconds',
                  detail: 'Watermarks only purge windowed operators or interval joins that carry time bounds.',
                },
              ]}
              correctId="b"
              explanation="An unbounded stream-stream JOIN offers no guarantee that a matching click won't arrive next month, so Flink retains every impression in RocksDB indefinitely. Adding an explicit interval predicate (`c.click_ts BETWEEN i.imp_ts AND i.imp_ts + INTERVAL '1' HOUR`) lets the watermark evict expired impressions cleanly."
            />
          ),
          notes: (
            <>
              <p>
                Watching <code>rocksdb.estimate-live-data-size</code> climb in a straight 45-degree diagonal line on Grafana is the #1 unmistakable signature of a missing interval bound or missing State TTL in streaming production.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'stream-table-duality-and-sota',
      number: '5.3.2',
      title: 'Stream-Table Duality, Changelog Retractions & Streaming SQL (RisingWave / Materialize)',
      depth: 'sota',
      summary:
        'Master changelog +I/-U/+U/-D retraction semantics, explore 2024–2026 cloud-native Streaming SQL engines (RisingWave, Materialize), debug watermarks in the interactive lab, and review Staff triage playbooks.',
      terms: ['stream-table duality', 'retraction', 'changelog', 'RisingWave', 'Materialize', 'IVM', 'Z-set'],
      slides: [
        {
          id: 'stream-table-duality-diagram',
          title: 'Stream-Table Duality & Changelog Retraction Semantics',
          subtitle: 'Why updating an aggregate requires -U (retract) + +U (upsert) messages, not just append-only inserts.',
          tag: 'Formal Duality',
          takeaway:
            'A table is the point-in-time fold of a changelog stream; a stream is the ordered sequence of mutations (+I, -U, +U, -D) emitted by a changing table.',
          visual: <StreamTableDualitySvg />,
          notes: (
            <>
              <p>
                Suppose an upstream CDC stream (Debezium, Ch 3) changes Order #1 from <code>amount = 50</code> to <code>amount = 75</code>, and downstream computes <code>SUM(amount)</code>. If the operator only emitted <code>+75</code>, downstream would add 75 on top of 50 (= 125, wrong!).
              </p>
              <p>
                Instead, Flink SQL, <strong>RisingWave</strong>, and <strong>Materialize</strong> pass typed changelog records (formally modeled as algebraic multisets / <strong>Z-sets</strong> with integer weights):
              </p>
              <ul>
                <li><strong><code>+I</code> (Insert):</strong> Weight +1 — new row added.</li>
                <li><strong><code>-U</code> (Update-Before / Retract):</strong> Weight -1 — undo the old value (<code>-50</code>) before applying the new one.</li>
                <li><strong><code>+U</code> (Update-After):</strong> Weight +1 — apply the new value (<code>+75</code>).</li>
                <li><strong><code>-D</code> (Delete):</strong> Weight -1 — permanently remove the row.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'risingwave-materialize-sota',
          title: '2024–2026 Streaming SQL: RisingWave & Materialize',
          subtitle: 'PostgreSQL-compatible incremental materialized views backed by decoupled S3 object storage.',
          tag: '2024–2026 SOTA',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                  RisingWave (Cloud-Native Hummock LSM on S3)
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Decoupled State:</strong> Instead of Flink’s per-node local RocksDB NVMe, RisingWave stores state in a shared S3-backed LSM-Tree (<strong>Hummock</strong>) with local NVMe/RAM cache.</li>
                  <li><strong>Instant Rescaling &amp; Serving:</strong> Compute nodes rescale in seconds without downloading terabytes of checkpoints, and serve PostgreSQL-wire queries directly from maintained Materialized Views.</li>
                </ul>
              </div>

              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                  Materialize (Timely &amp; Differential Dataflow)
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Strictly Serializable MV Maintenance:</strong> Built on <strong>Differential Dataflow</strong> (Z-set deltas indexed by logical timestamps), handling arbitrary multi-way joins and recursive SQL cleanly.</li>
                  <li><strong>Shared Arrangements:</strong> Multiple Materialized Views share a single indexed state arrangement in memory/S3 instead of duplicating join state per query.</li>
                </ul>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two 2024–2026 Streaming SQL architectures side by side. On the left, <strong>RisingWave</strong>{' '}
                replaces Flink’s node-local RocksDB disks with a shared S3-backed LSM-Tree (Hummock), letting stateless
                compute nodes rescale in seconds while serving SQL queries directly from incrementally updated views.
              </p>
              <p>
                On the right, <strong>Materialize</strong> (powered by Differential Dataflow and algebraic Z-sets) gives
                strictly serializable multi-way joins and lets multiple materialized views share one indexed state
                arrangement—eliminating the need to maintain a separate Flink cluster plus an external serving database.
              </p>
            </>
          ),
        },
        {
          id: 'check-changelog-retractions',
          title: 'Retrieval Check: Retraction Semantics on Group-Key Updates',
          subtitle: 'Trace how -U and +U keep grouped streaming sums exact when a CDC update changes a GROUP BY column.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A CDC stream emits an UPDATE changing customer_tier from 'GOLD' to 'PLATINUM' for a user with $500 spend. Downstream maintains a SUM(spend) GROUP BY customer_tier materialized view."
              prompt="Which changelog sequence ensures 'GOLD' decreases by $500 and 'PLATINUM' increases by $500?"
              options={[
                {
                  id: 'a',
                  label: 'Emit only +U (PLATINUM, 500) and overwrite by primary key',
                  detail: 'Primary key overwrite on tier fails because GOLD has no knowledge that the user left it.',
                },
                {
                  id: 'b',
                  label: 'Emit a batch snapshot full-recompute every 100 milliseconds',
                  detail: 'Destroys incremental O(delta) complexity.',
                },
                {
                  id: 'c',
                  label: 'Emit -U (GOLD, 500) retraction followed by +U (PLATINUM, 500)',
                  detail: 'Downstream aggregator subtracts $500 from GOLD and adds $500 to PLATINUM in O(1).',
                },
                {
                  id: 'd',
                  label: 'Drop the UPDATE event because streaming aggregations are append-only',
                  detail: 'Causes permanent drift from the source OLTP table.',
                },
              ]}
              correctId="c"
              explanation="Because customer_tier is the GROUP BY key, changing it moves the row across two different downstream groups. Emitting a -U retraction for (GOLD, 500) and +U for (PLATINUM, 500) preserves exact incremental equivalence with the source table."
            />
          ),
          notes: (
            <p>
              This retraction rule is why Debezium’s <code>before</code> row image (configured via{' '}
              <code>REPLICA IDENTITY FULL</code> when needed in PostgreSQL, Ch 3) is indispensable for stateful SQL
              aggregations: without the old value, the stream cannot emit <code>-U</code>!
            </p>
          ),
        },
        {
          id: 'streaming-watermark-lab-slide',
          title: 'Interactive Lab: Watermarks, Idle Partitions & Checkpoint Barriers',
          subtitle: 'Trigger idle-partition watermark freezes, inject late events across allowedLateness policies, and compare aligned vs. unaligned checkpoints under backpressure.',
          tag: 'Interactive Lab',
          visual: <StreamingWatermarkStateLab />,
          notes: (
            <>
              <p>
                Recommended experiments inside the lab:
              </p>
              <ol>
                <li>
                  Set Partition P1 to <strong>Idle (No Traffic)</strong> with <code>withIdleness(): OFF</code>, then click <strong>+ P0 Event</strong> repeatedly. Observe how <code>W_global</code> freezes at 4s and window <code>[0s, 10s)</code> never fires! Toggle <code>withIdleness(): ON</code> and watch the watermark leap forward immediately.
                </li>
                <li>
                  Click <strong>+ Late Event (t=6s)</strong> after <code>[0s, 10s)</code> has fired, comparing <code>allowedLateness: 0s</code> (routes to Side Output) vs. <code>10s</code> (re-fires window).
                </li>
                <li>
                  Turn <strong>Backpressure: HIGH</strong> and compare <strong>Aligned</strong> vs. <strong>Unaligned</strong> checkpoint barrier injection.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'streaming-triage-playbooks',
          title: 'Staff Streaming Triage Playbook',
          subtitle: 'Fast diagnosis for the four most common Flink & Streaming SQL production incidents.',
          tag: 'Production Ops',
          visual: (
            <StateTrace
              title="Production Streaming Incident Triage Matrix"
              columns={['Symptom / Metric', 'Root Cause & Fix', 'Verification']}
              steps={[
                {
                  label: 'Watermark Frozen at T_old',
                  status: 'fault',
                  summary:
                    'Windows accumulate state indefinitely and never emit results even though Kafka lag is 0 on 99% of partitions.',
                  state: {
                    symptom: 'currentOutputWatermark stuck while busyTimeMsPerSecond is near 0',
                    rootCause: '1 idle or dead Kafka partition holding back min(W_i)',
                    remediation: 'Enable WatermarkStrategy.withIdleness(Duration.ofMinutes(1))',
                  },
                },
                {
                  label: 'Checkpoint Timeout Under Spike',
                  status: 'fault',
                  summary:
                    'Checkpoints fail after 10 min during traffic bursts; job enters crash-replay loop.',
                  state: {
                    symptom: 'Checkpoint Alignment Duration >> Sync/Async Duration; backpressured=true',
                    rootCause: 'Aligned checkpoint barrier blocked behind full network buffers',
                    remediation: 'Set aligned-checkpoint-timeout=15s to auto-fallback to Unaligned',
                  },
                },
                {
                  label: 'RocksDB I/O Saturation',
                  status: 'ok',
                  summary:
                    'CPU idle but TaskManager spends 80% time in native RocksDB read/compaction calls.',
                  state: {
                    symptom: 'High NVMe read IOPS; low RocksDB BlockCache hit ratio (<70%)',
                    rootCause: 'BlockCache undersized or unbounded join missing Interval/TTL',
                    remediation: 'Increase managed.memory, enable Bloom filters, add Interval/TTL',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <Callout kind="invariant" title="Never Ignore Checkpoint Duration Creep">
                Healthy Flink jobs should keep checkpoint duration well under half the checkpoint interval (e.g., &lt;20s for a 60s interval). Rising alignment duration is your earliest leading indicator of downstream sink throttling or key skew—long before Kafka consumer lag alerts fire.
              </Callout>
            </>
          ),
        },
      ],
    },
  ],
};
