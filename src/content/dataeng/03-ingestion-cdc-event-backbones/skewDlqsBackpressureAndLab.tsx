import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { CdcOutboxBackpressureLab } from './labs/CdcOutboxBackpressureLab';

export const dataeng03Topic03SkewDlqLab: Topic = {
  id: 'skew-dlqs-backpressure-and-lab',
  number: '3.3',
  title: 'Hot-Key Skew, Dead-Letter Queues (DLQs), Backpressure & Interactive Lab',
  summary:
    'Mitigate celebrity-key partition skew via salting, build non-blocking retry + DLQ topologies without max.poll.interval.ms rebalance death spirals, size clusters, and experiment in the lab.',
  status: 'ready',
  sections: [
    {
      id: 'hot-key-skew-and-dlqs',
      number: '3.3.1',
      title: 'Hot-Key Partition Skew, Retry Death Spirals & Non-Blocking DLQs',
      depth: 'internals',
      summary:
        'Prevent one celebrity tenant from pinning a single consumer thread, break poison-pill head-of-line blocking, and fix the max.poll.interval.ms rebalance storm.',
      prerequisites: ['Section 3.2.2 (Consumer Groups & Offsets)'],
      terms: ['hot-key skew', 'key salting', 'Dead-Letter Queue', 'poison pill', 'max.poll.interval.ms', 'head-of-line blocking', 'non-blocking retry'],
      slides: [
        {
          id: 'skew-dlq-primer',
          title: 'Basics: Zipfian Skew, Poison Pills & Head-of-Line Blocking',
          subtitle: 'Why one huge customer or one malformed JSON row can stall an entire distributed Kafka consumer fleet.',
          tag: 'Basics & Vocabulary',
          takeaway: 'Skew concentrates traffic onto one partition; a poison pill blocks every valid record behind it unless diverted to a Dead-Letter Queue (DLQ).',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Skew &amp; Ordering Terms</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Zipfian Skew:</strong> Real-world power-law distribution where a tiny fraction of keys (e.g., 1% of enterprise tenants) generates 50–80% of all events.</li>
                  <li><strong>Key Salting:</strong> Appending a small bucket suffix (e.g., <code>acme#0..7</code>) to split one hot key across multiple partitions.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Poison Pills &amp; DLQ Terms</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Poison Pill:</strong> A malformed or invalid message that crashes or fails validation on every retry.</li>
                  <li><strong>Head-of-Line Blocking:</strong> Because partition offsets commit sequentially, one stuck poison pill blocks millions of valid messages behind it.</li>
                  <li><strong>Dead-Letter Queue (DLQ):</strong> A side Kafka topic storing failed records (raw bytes + stack trace) so the main partition keeps moving.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['Zipfian skew', 'key salting', 'poison pill', 'head-of-line blocking', 'Dead-Letter Queue'],
          notes: (
            <>
              <p>
                Before tuning Kafka consumer knobs, notice two everyday physics problems illustrated across the two cards:
                on the left, hash partitioning (<code>hash(key) % P</code>) guarantees ordering per key, which means a
                single giant customer under <strong>Zipfian skew</strong> pins 80% of cluster traffic onto one CPU core.
              </p>
              <p>
                On the right, because a consumer group tracks progress with a single sequential offset per partition, one
                unparseable <strong>poison pill</strong> creates <strong>head-of-line blocking</strong>—halting every
                healthy event queued behind it until you route the bad record safely to a{' '}
                <strong>Dead-Letter Queue (DLQ)</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'hot-key-skew-and-salting',
          title: 'Hot-Key Skew: When 1 Celebrity Tenant Paralyses a 64-Partition Topic',
          subtitle: 'Hash partitioning protects key ordering — which guarantees that a 50%-traffic tenant saturates 1 partition and 1 worker while 63 sit idle.',
          tag: 'Scaling Cliff',
          fragments: 1,
          takeaway: 'Salt ultra-hot keys (tenant_id#bucket) to spread load across K partitions when local per-entity order can be narrowed (e.g., to user_id or session_id).',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Why Natural Keys Break Under Zipfian Skew
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Scenario:</strong> SaaS topic partitioned by <code>tenant_id</code> across 64 partitions. Enterprise tenant <code>acme_corp</code> generates 75% of all events.</li>
                    <li><strong>Physics:</strong> <code>murmur2(&quot;acme_corp&quot;) % 64</code> deterministically routes 75% of cluster throughput to <strong>Partition 19</strong> → 1 leader broker NIC + 1 consumer pod!</li>
                    <li><strong>Symptom:</strong> P19 lag grows to 40 million events while the other 63 consumer pods sit at 2% CPU.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Three Mitigations (Pick Narrowest Necessary Key!)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>1. Narrow the partition key:</strong> Partition by <code>(tenant_id, user_id)</code> or <code>order_id</code> instead of coarse <code>tenant_id</code> whenever cross-user ordering isn’t required.</li>
                    <li><strong>2. Adaptive Key Salting:</strong> Only for hot-list tenants, append <code>#hash(event_id) % K</code> (e.g. <code>acme_corp#0..7</code>), distributing load across <code>K</code> partitions while normal tenants stay unsalted.</li>
                    <li><strong>3. Two-stage aggregation / Share Groups:</strong> In Flink/Spark, aggregate partial counts per salted key first, then strip the salt in stage 2 (Ch 5).</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['hot-key skew', 'Zipfian skew', 'key salting'],
          notes: (
            <>
              <p>
                Read the left card to see the exact arithmetic: if <code>acme_corp</code> produces 75% of all events and you
                partition by <code>tenant_id</code> across 64 partitions, <code>murmur2(&quot;acme_corp&quot;) % 64</code>{' '}
                maps every single Acme event to one partition (Partition 19). Adding more pods does nothing because 1
                partition can only be read by 1 consumer in a standard Consumer Group!
              </p>
              <p>
                Look at the three fixes on the right card and always ask first:{' '}
                <em>“At what exact entity granularity do we actually need strict ordering?”</em> Almost nobody needs all
                100,000 employees of <code>acme_corp</code> serialized into a single global FIFO pipe—keying by{' '}
                <code>(tenant_id, user_id)</code> or <code>order_id</code> preserves entity ordering while shattering
                tenant-level skew, and adaptive salting handles cases where even a single key is too hot.
              </p>
            </>
          ),
        },
        {
          id: 'rebalance-death-spiral-and-dlq',
          title: 'The Poison-Pill & max.poll.interval.ms Rebalance Death Spiral',
          subtitle: 'Why naive synchronous retries freeze your partition, trigger spurious rebalances, and replay the poison pill infinitely across every pod.',
          tag: 'Failure Trace',
          visual: (
            <StateTrace
              title="Trace: Blocking Retry Loop vs. Non-Blocking Retry Topics + DLQ"
              columns={['Consumer State', 'Blocking Retry (Anti-Pattern)', 'Non-Blocking Retry + DLQ']}
              steps={[
                {
                  label: 'T=0s: Pod W1 polls 500 records (1 bad JSON at #42)',
                  status: 'normal',
                  summary: 'W1 receives batch [0..499] from P0. Record #42 has malformed UTF-8 / violates schema.',
                  state: {
                    'Committed Offset (P0)': '10,000',
                    'Blocking Retry': 'Sleeps + retries #42 in-loop (1s, 2s, 4s, 8s...)',
                    'Non-Blocking DLQ': 'Catches exception, tags headers (stacktrace, orig_offset)',
                  },
                },
                {
                  label: 'T=310s: Exceeds max.poll.interval.ms (300s)',
                  status: 'fault',
                  summary: 'In blocking mode, W1 hasn’t called poll() in >5 min! Broker assumes W1 is dead, kicks it out, and hands P0 to W2!',
                  state: {
                    'Committed Offset (P0)': 'STUCK at 10,000 (W2 re-reads #0..#42!)',
                    'Blocking Retry': 'REBALANCE STORM: W2 hits #42 → gets kicked → W3 hits #42...',
                    'Non-Blocking DLQ': 'Produced #42 to orders.dlq; committed offset 10,500 cleanly!',
                  },
                },
                {
                  label: 'Recovery & Replay',
                  status: 'ok',
                  summary: 'If transient downstream outage (HTTP 503), route to tiered retry topics (retry-1m → retry-10m) before DLQ!',
                  state: {
                    'Main Topic Lag': 'Blocking: Millions stuck | DLQ: 0 lag',
                    'Poison Pill Visibility': 'orders.dlq stores raw bytes + error + timestamp for replay after fix',
                  },
                },
              ]}
            />
          ),
          terms: ['max.poll.interval.ms', 'rebalance death spiral', 'Dead-Letter Queue', 'non-blocking retry topic'],
          notes: (
            <>
              <p>
                Notice the classic distinction between <strong>transient errors</strong> (downstream HTTP 503, DB
                connection timeout) and <strong>permanent poison pills</strong> (corrupt payload, impossible business
                state):
              </p>
              <ul>
                <li>
                  <strong>Transient errors:</strong> Never sleep 10 minutes inside the main consumer loop! Either{' '}
                  <code>pause()</code> the partition while calling <code>poll()</code> heartbeats, or publish failed
                  events to <strong>non-blocking retry topics</strong> (<code>orders.retry-30s</code>,{' '}
                  <code>orders.retry-5m</code>) — preserving main-topic throughput when per-message ordering isn’t strict.
                </li>
                <li>
                  <strong>Permanent poison pills:</strong> Route immediately to a <strong>Dead-Letter Queue (DLQ)</strong>{' '}
                  topic (<code>orders.dlq</code>) preserving the <strong>exact raw key/value bytes</strong>, original
                  topic/partition/offset, consumer version, and exception stack trace in Kafka headers so engineers can
                  inspect and replay once fixed.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'backpressure-sizing-and-lab',
      number: '3.3.2',
      title: 'End-to-End Backpressure, Sizing Math & Interactive Lab',
      depth: 'sota',
      summary:
        'Design bounded backpressure from sink to source, size partitions and broker I/O mathematically, and experiment with CDC/Outbox and Kafka skew in the interactive lab.',
      prerequisites: ['Section 3.3.1 (Skew & DLQs)'],
      terms: ['backpressure', 'bounded queue', 'max.poll.records', 'Little’s Law', 'partition sizing'],
      slides: [
        {
          id: 'end-to-end-backpressure-flow',
          title: 'End-to-End Backpressure & Partition Sizing Math',
          subtitle: 'Unbounded memory buffers OOM-kill workers when sinks slow down; Kafka’s pull model gives you natural disk-backed backpressure.',
          tag: 'Sizing & Flow Control',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Backpressure & Partition Count Sizing Formulas"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Minimum Partition Count from Consumer Throughput',
                    tex: 'P_{\\min} = \\max\\!\\left(\\left\\lceil \\frac{\\lambda_{\\text{peak}}}{\\mu_{\\text{consumer}}} \\right\\rceil,\\; \\left\\lceil \\frac{R_{\\text{peak}}}{B_{\\text{partition}}} \\right\\rceil\\right)',
                    note: 'If peak ingress λ_peak = 50,000 msgs/s and one consumer thread sustains μ_consumer = 2,500 msgs/s (400 μs/msg), you need P ≥ 20 partitions (plus headroom for bursts & rolling upgrades, e.g. 24–32).',
                  },
                  {
                    label: '2. Bounded Consumer Poll Batch vs. max.poll.interval.ms',
                    tex: '\\text{max.poll.records} \\times t_{\\text{msg, p99}} \\;\\ll\\; \\text{max.poll.interval.ms}',
                    note: 'If each record takes 200ms at sink p99 and max.poll.records=500, one batch takes 100s — dangerously close to default 300s! Lower max.poll.records (e.g. 50) + bound internal async queues with pause()/resume().',
                  },
                  {
                    label: '3. Broker Replication & Disk Retention Sizing',
                    tex: 'S_{\\text{local}} = R_{\\text{bytes/s}} \\times T_{\\text{local\_retention}} \\times \\text{RF}',
                    note: 'At 200 MB/s ingress, 24h local NVMe retention, and RF=3: 200 MB/s × 86,400 s × 3 ≈ 51.8 TB cluster NVMe before Tiered Storage offloading!',
                  },
                ]}
              />
              <MetricChart
                title="Backpressure Propagation: Bounded Pull vs. Unbounded Async Push"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'Unbounded Internal Queue (Push)',
                    sublabel: 'Keeps calling poll() into RAM queue → OOMKill + lost offsets!',
                    value: 95,
                    displayValue: 'OOM Crash',
                    tone: 'danger',
                  },
                  {
                    label: 'Kafka consumer.pause() + Bounded Channel',
                    sublabel: 'Halts FetchRequest on slow sink while keeping heartbeats alive',
                    value: 15,
                    displayValue: 'Disk-Backed Safe',
                    tone: 'ok',
                  },
                ]}
              />
            </div>
          ),
          terms: ['backpressure', 'consumer.pause', 'max.poll.records', 'partition sizing'],
          notes: (
            <>
              <p>
                A notorious bug in async Kafka consumers (Go/Rust/Java/Python): a fast poller thread reads batches from
                Kafka and pushes them into an unbounded in-memory channel for slow worker goroutines/threads,{' '}
                <em>and commits offsets right after <code>poll()</code></em>! When the downstream warehouse slows down,
                either RAM explodes into an OOMKill (losing every uncommitted message in the in-memory channel!) or
                offsets commit prematurely.
              </p>
              <Callout kind="invariant" title="The Two Rules of Safe Kafka Backpressure">
                (1) Use a <strong>strictly bounded in-memory queue</strong> and call <code>consumer.pause(partitions)</code>{' '}
                when the queue hits high-water mark (still calling <code>poll()</code> on paused partitions so heartbeats
                succeed without triggering rebalances!), and (2) commit offset <code>N+1</code> <strong>only after</strong>{' '}
                the sink acknowledges durable persistence of record <code>N</code>.
              </Callout>
            </>
          ),
        },
        {
          id: 'cdc-outbox-backpressure-lab-slide',
          title: 'Interactive Lab: Outbox / WAL CDC & Partition Backpressure',
          subtitle: 'Trigger Dual-Write divergence, WAL slot disk bloat, celebrity-tenant skew, Eager vs. Cooperative vs. Share Group scaling, and poison-pill DLQs.',
          tag: 'Interactive Lab',
          visual: <CdcOutboxBackpressureLab />,
          terms: ['Dual-Write', 'Transactional Outbox', 'Debezium', 'Cooperative Sticky', 'Share Group', 'DLQ'],
          notes: (
            <>
              <p>
                <strong>Try these two sequences in the lab above:</strong>
              </p>
              <ol>
                <li>
                  In <strong>Dual-Write / Outbox / WAL</strong>, pick <em>Naive Dual-Write</em> and click both fault
                  buttons to observe silent lost orders and phantom orders. Switch to <em>Debezium WAL (pgoutput)</em>,
                  click <em>Pause Slot / Relay</em>, and commit orders to watch Postgres <code>WAL retained</code> climb!
                </li>
                <li>
                  In <strong>Skew, Rebalance &amp; DLQ</strong>, burst 100 events with <code>Key: tenant_id</code> and
                  scale out to 5 workers — notice P0 absorbs 80% lag AND the 5th worker sits idle! Switch to{' '}
                  <em>Share Group (Queue)</em> or <code>Key: tenant_id#salt</code> and test <em>Poison Pill on P0</em>{' '}
                  under Blocking Retry vs. DLQ Route.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-skew-dlq-backpressure',
          title: 'Retrieval Check: Diagnosing Rebalance Storms & Skewed Backpressure',
          subtitle: 'Synthesize Chapter 3 failure modes in one production incident.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 12-partition Kafka consumer group reads events keyed by org_id and writes to an external REST API. After a large customer (org_99) starts a bulk import, Partition 4 hits 2M lag while 11 partitions sit near 0 lag. Simultaneously, one malformed event from org_99 fails REST validation, and the consumer retries it with exponential backoff inside the poll loop — causing all 12 consumers to rebalance every 5 minutes without ever advancing Partition 4."
              prompt="Which combination of fixes resolves BOTH the lag bottleneck and the infinite rebalance loop?"
              options={[
                {
                  id: 'a',
                  label: 'Increase max.poll.interval.ms to 24 hours and set acks=0 on producers',
                  detail: 'Longer poll intervals allow infinite synchronous retries',
                },
                {
                  id: 'b',
                  label: 'Switch from CooperativeStickyAssignor to Eager rebalancing so Partition 4 moves faster between pods',
                  detail: 'Moving Partition 4 between pods skips the malformed event',
                },
                {
                  id: 'c',
                  label: 'Break hot-key skew by keying at finer granularity (e.g., org_id#entity_id or adaptive salting) or adopting Share Groups; and divert permanent validation failures to a Dead-Letter Queue (DLQ) instead of blocking inside the poll loop past max.poll.interval.ms',
                  detail: 'Finer/salted keys spread org_99 load across partitions; DLQ breaks head-of-line poison-pill rebalance storms',
                },
                {
                  id: 'd',
                  label: 'Commit offsets BEFORE calling the REST API and buffer failed records in an unbounded in-memory list',
                  detail: 'Pre-committing offsets stops rebalances completely',
                },
              ]}
              correctId="c"
              explanation="Keying solely by org_id routes 100% of org_99's bulk import to Partition 4 (hot-key skew), capping throughput at 1 partition/1 consumer; keying finer (or salting org_99#bucket, or using Share Groups when strict global org order isn't needed) distributes the burst across workers. Meanwhile, synchronously retrying a permanent poison pill past max.poll.interval.ms (default 5 min) causes the broker to kick the consumer and reassign Partition 4 to another pod, which hits the exact same uncommitted offset in an endless rebalance death spiral. Routing validation failures to a DLQ lets offsets advance cleanly."
            />
          ),
          terms: ['hot-key skew', 'key salting', 'Dead-Letter Queue', 'max.poll.interval.ms'],
          notes: (
            <p>
              With ingestion, CDC, and event backbones complete, Chapters 4–6 (in subsequent modules) will cover
              distributed batch engines (Spark/Trino/DuckDB), stateful streaming (Flink/RisingWave), and open lakehouses
              (Iceberg/Delta/DuckLake).
            </p>
          ),
        },
      ],
    },
  ],
};
