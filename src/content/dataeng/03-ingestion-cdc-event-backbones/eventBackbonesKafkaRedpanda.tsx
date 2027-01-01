import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  StateTrace,
} from '@/primitives';

function KafkaPartitionAndTieredSvg() {
  return (
    <svg
      viewBox="0 0 820 258"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Kafka topic partitions, KRaft metadata quorum, and Tiered / Diskless object-backed log architecture"
    >
      <defs>
        <marker id="kfkArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="kfkArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Producer + Key Hash */}
      <rect x="14" y="22" width="150" height="214" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="89" y="44" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">Producers</text>
      <rect x="26" y="58" width="126" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="89" y="76" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">murmur2(key) % N</text>
      <text x="89" y="91" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">Total order per partition</text>
      <rect x="26" y="114" width="126" height="50" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="89" y="133" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">acks=all + idemp=true</text>
      <text x="89" y="148" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">PID + seq num deduplicates</text>
      <rect x="26" y="176" width="126" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="89" y="195" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)">KRaft Quorum</text>
      <text x="89" y="209" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">@cluster_metadata log</text>

      <line x1="164" y1="88" x2="210" y2="88" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#kfkArrow)" />

      {/* Center: Segmented Log + Hot/Cold */}
      <rect x="214" y="22" width="336" height="214" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="382" y="42" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        Partition 0 Log (Hot NVMe + Cold Object Store)
      </text>

      {/* Cold S3 Segments */}
      <rect x="228" y="56" width="154" height="62" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="305" y="74" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--teal)">Cold Tier (S3 / GCS)</text>
      <text x="305" y="90" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">Offsets 0..999,999</text>
      <text x="305" y="105" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">Zero NVMe retention cost</text>

      {/* Hot NVMe Segments */}
      <rect x="394" y="56" width="142" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="465" y="74" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">Hot Tail (NVMe / Cache)</text>
      <text x="465" y="90" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">1,000,000..1,042,100</text>
      <text x="465" y="105" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">HW / LSO watermark</text>

      {/* Diskless note */}
      <rect x="228" y="132" width="308" height="90" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="382" y="150" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        2024–2026 Diskless / Object-First Kafka
      </text>
      <text x="382" y="168" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Classic: Leader replicates across 3 AZs (cross-AZ $$) → NVMe → async S3 tiering
      </text>
      <text x="382" y="185" textAnchor="middle" fontSize="8" fill="var(--purple)">
        Diskless (WarpStream/AutoMQ): Batch WAL directly to multi-AZ S3!
      </text>
      <text x="382" y="202" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Trades ~50–250ms produce latency for zero cross-AZ broker replication fees
      </text>

      <line x1="550" y1="88" x2="594" y2="88" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#kfkArrowOk)" />

      {/* Right: Consumers vs Share Groups */}
      <rect x="598" y="22" width="208" height="214" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="702" y="44" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Consumption Models
      </text>
      <rect x="612" y="58" width="180" height="72" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="702" y="76" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">Consumer Group</text>
      <text x="702" y="92" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">1 Partition → max 1 Consumer</text>
      <text x="702" y="106" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">Cooperative Sticky: zero global pause</text>
      <text x="702" y="120" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">Strict per-partition order</text>

      <rect x="612" y="142" width="180" height="78" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="702" y="160" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">Share Groups (Kafka 4.0)</text>
      <text x="702" y="176" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">Queue semantics over Kafka log!</text>
      <text x="702" y="191" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">Consumers CAN exceed # partitions</text>
      <text x="702" y="206" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">Per-record ACCEPT / RELEASE / REJECT</text>
    </svg>
  );
}

export const dataeng03Topic02Backbones: Topic = {
  id: 'event-backbones-kafka-redpanda',
  number: '3.2',
  title: 'Event Backbones: Kafka, Redpanda, KRaft, Tiered/Diskless Storage & Share Groups',
  summary:
    'Dissect append-only partitioned log mechanics, KRaft metadata quorums, Cooperative Sticky vs. Share Group rebalancing, and Tiered vs. Diskless object-backed Kafka economics.',
  status: 'ready',
  sections: [
    {
      id: 'partitioned-logs-kraft-durability',
      number: '3.2.1',
      title: 'Partitioned Logs, Durability Watermarks (ISR/LSO) & KRaft Metadata Quorum',
      depth: 'internals',
      summary:
        'Understand how partitioned logs guarantee per-key ordering, what High Watermark and Last Stable Offset protect, and why KRaft replaced ZooKeeper.',
      prerequisites: ['Section 3.1.2 (CDC Event Streaming)'],
      terms: ['partition', 'murmur2', 'ISR', 'High Watermark', 'LSO', 'KRaft', 'Redpanda', 'idempotent producer'],
      slides: [
        {
          id: 'kafka-log-abstraction-primer',
          title: 'Basics: The Append-Only Partitioned Log & Durability Watermarks',
          subtitle: 'Understand topics, partitions, integer offsets, ISR replication, and KRaft consensus before reading the cluster diagram.',
          tag: 'Basics & Vocabulary',
          takeaway: 'A Kafka topic is split into append-only ordered partitions; replicas stay durable via In-Sync Replicas (ISR) and a Raft metadata log (KRaft).',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Tiny Partition Example &amp; Core Terms</div>
                <div className="mono" style={{ fontSize: '0.75rem', background: 'var(--bg-subtle)', padding: '0.5rem', borderRadius: 5, color: 'var(--text)' }}>
                  Partition 0: [0: ord1] [1: ord2] [2: ord3] [3: uncommitted] →<br />
                  HW = 2 (safe to read) · LSO = 2 (safe for transactional readers)
                </div>
                <ul style={{ margin: '0.45rem 0 0', paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <li><strong>Partition &amp; Offset:</strong> An immutable, numbered sequence of messages on disk; new writes always append at the right end.</li>
                  <li><strong>Replication Factor (RF=3):</strong> Each partition has 1 leader + 2 followers across machines/zones so losing a node never loses data.</li>
                  <li><strong>ISR (In-Sync Replicas):</strong> The subset of replicas currently caught up with the leader.</li>
                </ul>
              </div>
              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Watermarks &amp; KRaft Consensus</div>
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <li><strong>High Watermark (HW):</strong> Highest offset safely written to all ISR replicas—consumers can never read uncommitted offsets past HW.</li>
                  <li><strong>Last Stable Offset (LSO):</strong> For transactional producers, stops readers before any open/uncommitted transaction so aborted writes stay invisible.</li>
                  <li><strong>KRaft (Kafka Raft):</strong> Built-in Raft consensus protocol (a majority quorum, e.g. 2 of 3 controllers, agrees on every cluster state change) replacing legacy ZooKeeper.</li>
                </ul>
              </div>
            </div>
          ),
          terms: ['partition', 'offset', 'ISR', 'High Watermark', 'LSO', 'KRaft'],
          notes: (
            <>
              <p>
                Look at the one-line partition strip at the top left: unlike a traditional queue that deletes messages as
                soon as a worker pops them, an event backbone like <strong>Kafka</strong> or <strong>Redpanda</strong>{' '}
                stores messages in an <strong>append-only log</strong> numbered <code>0, 1, 2, 3...</code>. Multiple
                independent consumer groups (analytics, billing, search) can read the same log at different offsets
                without interfering with each other.
              </p>
              <p>
                On the right panel, lock in two safety boundaries: the <strong>High Watermark (HW)</strong> guarantees a
                consumer never reads a message before followers replicate it, while <strong>KRaft</strong> uses majority
                Raft consensus across controller nodes so the cluster elects a new partition leader in milliseconds if a
                broker crashes.
              </p>
            </>
          ),
        },
        {
          id: 'kafka-redpanda-log-architecture',
          title: 'Kafka & Redpanda Log Internals + KRaft Control Plane',
          subtitle: 'Every partition is an immutable, offset-indexed commit log backed by OS page cache or thread-per-core DMA.',
          tag: 'Backbone Internals',
          takeaway: 'Kafka partitions guarantee total order ONLY within a single partition; KRaft eliminates ZooKeeper metadata bottlenecks via an event-sourced Raft log.',
          visual: <KafkaPartitionAndTieredSvg />,
          terms: ['partition', 'KRaft', 'Tiered Storage', 'Diskless Kafka', 'Share Groups'],
          notes: (
            <>
              <p>
                Whether you run Apache <strong>Kafka</strong> (JVM + OS page-cache zero-copy <code>sendfile()</code>) or{' '}
                <strong>Redpanda</strong> (C++ Seastar thread-per-core, Raft-per-partition, bypassing JVM GC pauses and
                OS page cache), the logical abstraction is an <strong>append-only partitioned log</strong>:
              </p>
              <ul>
                <li>
                  <strong>Ordering &amp; Key Hashing:</strong> Producers hash keys (Kafka default <code>murmur2(key) % P</code>)
                  to pick a partition. Two events with the same <code>order_id</code> land in the same partition and are
                  read in strict offset order; events across different partitions have <em>no global order</em>!
                </li>
                <li>
                  <strong>Durability &amp; Read Visibility:</strong> With <code>acks=all</code> and{' '}
                  <code>min.insync.replicas=2</code> (on RF=3), a write succeeds only after the leader and at least one
                  in-sync follower persist it, advancing the <strong>High Watermark (HW)</strong>. Transactional
                  producers additionally bracket batches with commit/abort markers so <code>read_committed</code>{' '}
                  consumers stop at the <strong>Last Stable Offset (LSO)</strong> and never read aborted writes. (In
                  distributed consensus, requiring a strict majority quorum—such as 2 of 3 replicas—ensures two leaders
                  can never both commit conflicting writes during a network split.)
                </li>
                <li>
                  <strong>KRaft Metadata Quorum (Kafka 3.3+ / 4.0):</strong> Historically, Apache Kafka stored cluster
                  metadata in ZooKeeper, capping partition counts and causing multi-minute controller failovers as
                  ZooKeeper watched thousands of znodes. <strong>KRaft</strong> replaces ZooKeeper with an internal
                  event-sourced Raft log (<code>__cluster_metadata</code>) replicated across dedicated controller nodes —
                  enabling sub-second controller failover and millions of partitions per cluster. (Redpanda embedded
                  Raft directly from day one.)
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'tiered-vs-diskless-storage',
          title: 'Tiered Storage vs. 2024–2026 Diskless Object-First Event Backbones',
          subtitle: 'Cloud cross-AZ network replication often costs 3–5× more than the brokers themselves — driving S3-native streaming.',
          tag: '2024–2026 SOTA',
          fragments: 1,
          takeaway: 'Tiered Storage offloads closed segments to S3 for cheap retention; Diskless engines write WAL batches directly to S3 to eliminate cross-AZ replication.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Kafka Tiered Storage (RemoteLogManager)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>How it works:</strong> Active log tail remains on local NVMe with 3-way broker replication for ~5–15ms p99 produce latency.</li>
                    <li><strong>Async offload:</strong> Once a log segment rolls (closed), brokers upload it to S3/GCS and expire local disk copies while serving cold backfills transparently via range reads.</li>
                    <li><strong>Win:</strong> Retain 90 days–7 years in Kafka without sizing giant NVMe broker fleets or rebalancing terabytes when replacing a dead node!</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Diskless / Object-First Kafka (WarpStream, AutoMQ, Kora/Freight)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>The hidden cloud tax:</strong> Classic Kafka with RF=3 across 3 Availability Zones pays cross-AZ egress twice (producer→leader + leader→2 followers = ~$0.02–$0.04/GB).</li>
                    <li><strong>Object-first architecture:</strong> Stateless agents batch incoming records for 50–250ms, flush directly to multi-AZ object storage (S3 / S3 Express), and commit offset metadata in a fast coordinator.</li>
                    <li><strong>Trade-off:</strong> Slashes cloud streaming bills by 50–80% and scales brokers statelessly in seconds, at the cost of higher produce p99 latency (~100–300ms vs ~5ms).</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Tiered Storage', 'Diskless Kafka', 'cross-AZ replication', 'RemoteLogManager'],
          notes: (
            <>
              <p>
                Compare the two cards side by side to understand why cloud data teams increasingly replace local broker
                disks with object storage. On the left, <strong>Tiered Storage</strong> keeps the hot active tail on
                broker NVMe for fast ~5–15 ms writes, then ships closed segments asynchronously to S3/GCS so holding 1
                year of replay history no longer requires giant NVMe fleets.
              </p>
              <p>
                On the right, <strong>Diskless / Object-First</strong> engines (WarpStream, AutoMQ) attack an even bigger
                cloud bill: cross-Availability-Zone broker replication fees! By batching incoming records for ~100 ms and
                writing straight to multi-AZ object storage, they cut cloud streaming bills by 50–80% while trading away
                single-digit-millisecond produce latency.
              </p>
              <Callout kind="production" title="Choosing Between Classic NVMe, Tiered, and Diskless">
                Keep low-latency broker NVMe + <strong>Tiered Storage</strong> for sub-20ms financial/fraud pipelines where
                tail produce latency is critical. Choose <strong>Diskless / Object-First</strong> (e.g., WarpStream,
                AutoMQ) for high-volume telemetry, CDC ingestion, and log pipelines (100 MB/s–10 GB/s) where 150ms latency
                is invisible and eliminating cross-AZ replication saves tens of thousands of dollars per month.
              </Callout>
            </>
          ),
        },
      ],
    },
    {
      id: 'rebalancing-and-share-groups',
      number: '3.2.2',
      title: 'Consumer Rebalancing (Eager vs. Cooperative Sticky) & Kafka Share Groups',
      depth: 'mechanism',
      summary:
        'Eliminate stop-the-world consumer group pauses with Cooperative Sticky Rebalancing, and break the consumers <= partitions ceiling with Kafka Share Groups.',
      prerequisites: ['Section 3.2.1 (Partitions & Offsets)'],
      terms: ['Eager Rebalance', 'CooperativeStickyAssignor', 'Stop-the-World', 'Share Groups', 'Queues for Kafka', 'static membership'],
      slides: [
        {
          id: 'eager-vs-cooperative-rebalance',
          title: 'Consumer Rebalancing: Stop-the-World Eager vs. Cooperative Sticky',
          subtitle: 'Adding one pod to a 50-pod consumer group used to freeze ALL 50 pods simultaneously.',
          tag: 'Protocol Trace',
          visual: (
            <StateTrace
              title="Trace: Scaling Consumer Group from 2 → 3 Workers Across 4 Partitions (P0..P3)"
              columns={['Rebalance Phase', 'Partition Ownership & Processing State', 'Transition']}
              steps={[
                {
                  label: 'Initial Steady State (W1, W2)',
                  status: 'normal',
                  summary: 'W1 owns [P0, P1]; W2 owns [P2, P3]. All 4 partitions actively streaming.',
                  state: {
                    'W1 Ownership': 'P0, P1 (active)',
                    'W2 Ownership': 'P2, P3 (active)',
                    'W3 Ownership': 'Not joined yet',
                    'Paused Partitions': '0 / 4',
                  },
                },
                {
                  label: 'Eager Protocol (W3 joins → REVOKE ALL)',
                  status: 'fault',
                  summary: 'Classic Range/RoundRobin assignor forces W1 and W2 to revoke ALL 4 partitions globally before anyone can resume!',
                  state: {
                    'W1 Ownership': 'NONE (revoked!)',
                    'W2 Ownership': 'NONE (revoked!)',
                    'W3 Ownership': 'Waiting on SyncGroup',
                    'Paused Partitions': '4 / 4 (FULL CLUSTER STOP-THE-WORLD!)',
                  },
                },
                {
                  label: 'Cooperative Sticky Protocol (W3 joins)',
                  status: 'ok',
                  summary: 'Round 1: W1 keeps P0, W2 keeps P2 & P3 — ONLY P1 is revoked! Round 2: P1 moves to W3 while P0/P2/P3 never paused!',
                  state: {
                    'W1 Ownership': 'P0 (kept uninterrupted)',
                    'W2 Ownership': 'P2, P3 (kept uninterrupted)',
                    'W3 Ownership': 'P1 (migrated cleanly)',
                    'Paused Partitions': '1 / 4 briefly (75% zero-downtime!)',
                  },
                },
              ]}
            />
          ),
          terms: ['Eager Rebalance', 'CooperativeStickyAssignor', 'static membership'],
          notes: (
            <>
              <p>
                Step through the three rows of the trace above comparing classic <strong>Eager</strong> rebalancing with{' '}
                <strong>Cooperative Sticky</strong> rebalancing when Worker <code>W3</code> joins a 4-partition topic.
                In Row 2 (Eager), both <code>W1</code> and <code>W2</code> must drop <em>all four</em> partitions at
                once, halting the entire cluster until every worker finishes rejoining.
              </p>
              <p>
                In Row 3 (Cooperative Sticky), <code>W1</code> keeps <code>P0</code> and <code>W2</code> keeps{' '}
                <code>P2</code> and <code>P3</code> uninterrupted—only <code>P1</code> is handed off to <code>W3</code>!
                Always configure <code>partition.assignment.strategy=CooperativeStickyAssignor</code> paired with{' '}
                <code>group.instance.id</code> (<strong>Static Group Membership</strong>) so rolling pod restarts within{' '}
                <code>session.timeout.ms</code> don’t even trigger partition migrations at all.
              </p>
            </>
          ),
        },
        {
          id: 'share-groups-queues-for-kafka',
          title: 'Kafka Share Groups (Kafka 4.0): Breaking the Partition Parallelism Ceiling',
          subtitle: 'When slow downstream APIs or LLM calls need 50 consumers on a 4-partition topic without repartitioning.',
          tag: '2024–2026 SOTA',
          fragments: 1,
          takeaway: 'Share Groups add traditional work-queue delivery (per-record acquisition + ACCEPT/RELEASE/REJECT) onto Kafka partitions, scaling consumers beyond partition count.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Classic Consumer Group Limit
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Hard invariant:</strong> One partition maps to at most ONE consumer instance inside a group.</li>
                    <li><strong>Pain point:</strong> If a topic has 6 partitions and each event calls an external LLM or payment webhook taking 800 ms, launching 30 workers leaves <strong>24 workers 100% idle</strong>!</li>
                    <li><strong>Old workaround:</strong> Over-partition topics to 200 partitions upfront (hurting broker metadata/memory) or maintain a separate RabbitMQ/SQS cluster.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Share Groups (Queues for Kafka)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Shared partition reading:</strong> Multiple consumers inside a Share Group cooperatively pull records from the <em>same</em> partition via a broker-managed Share-Partition State (SPSO / acquisition lock).</li>
                    <li><strong>Per-record outcomes:</strong> Each worker explicitly returns <code>ACCEPT</code> (done), <code>RELEASE</code> (retry via another worker), or <code>REJECT</code> (route/archive unprocessable record).</li>
                    <li><strong>Trade-off:</strong> Sacrifices strict partition-level ordering in exchange for elastic worker concurrency (&gt; partition count) and zero single-poison-pill head-of-line blocking!</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Share Groups', 'Queues for Kafka', 'ACCEPT', 'RELEASE', 'REJECT', 'partition ceiling'],
          notes: (
            <p>
              Introduced in Apache Kafka 4.0 (Early Access / Preview evolution of KIP-932), <strong>Share Groups</strong>{' '}
              let teams standardize on one durable log backbone for both ordered streaming (classic Consumer Groups) and
              unordered high-concurrency task queues (Share Groups).
            </p>
          ),
        },
        {
          id: 'check-kafka-backbones',
          title: 'Retrieval Check: Rebalancing, Diskless Trade-Offs & Share Groups',
          subtitle: 'Select the right Kafka architecture for a high-latency AI enrichment worker pool.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An AI document-enrichment pipeline consumes from an 8-partition Kafka topic. Each message triggers a 1.5-second external vision-model API call, so engineers scale the consumer Kubernetes Deployment from 8 pods to 32 pods. Yet throughput stays flat at ~5.3 msgs/sec and 24 pods sit idle. Additionally, rolling deploys cause 10-second processing pauses."
              prompt="Which diagnosis and architectural fix resolves BOTH the scaling ceiling and the deploy pauses?"
              options={[
                {
                  id: 'a',
                  label: 'Enable KRaft mode on the consumers so all 32 pods share one partition offset synchronously',
                  detail: 'KRaft controls consumer pod parallelism',
                },
                {
                  id: 'b',
                  label: 'Switch from CooperativeStickyAssignor to Eager rebalancing so partitions migrate faster to the 24 idle pods',
                  detail: 'Eager rebalancing breaks the 1-partition-per-consumer limit',
                },
                {
                  id: 'c',
                  label: 'Enable Tiered Storage on S3 so all 32 pods read directly from S3 without Kafka brokers',
                  detail: 'Tiered Storage eliminates consumer group rules',
                },
                {
                  id: 'd',
                  label: 'Classic Consumer Groups cap active consumers at the 8-partition count (leaving 24 pods idle). Use a Kafka Share Group (if strict per-key order isn’t required) or increase partitions + decouple async I/O, and use CooperativeStickyAssignor + static membership (group.instance.id) to prevent stop-the-world deploy pauses',
                  detail: 'Share Groups allow >P concurrent workers with per-record acks; CooperativeSticky + static membership eliminates full-group freezes',
                },
              ]}
              correctId="d"
              explanation="In a classic Kafka Consumer Group, each partition is exclusively owned by at most one consumer — scaling to 32 pods on an 8-partition topic leaves 24 pods idle. Either adopt Kafka Share Groups (which allow multiple workers to acquire individual records from the same partition concurrently when strict ordering isn't required), or increase topic partition count / use async non-blocking worker pools. For rolling deploys, CooperativeStickyAssignor plus static group membership (group.instance.id) eliminates stop-the-world Eager pauses."
            />
          ),
          terms: ['Share Groups', 'CooperativeStickyAssignor', 'static membership', 'partition ceiling'],
          notes: (
            <p>
              Topic 3.3 concludes Chapter 3 with the three nastiest runtime pathologies on event backbones:{' '}
              <strong>hot-key skew, Dead-Letter Queues (DLQs), and end-to-end backpressure</strong>, plus the interactive
              CDC &amp; Backpressure lab.
            </p>
          ),
        },
      ],
    },
  ],
};
