import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function SyncVsAsyncDecouplingSvg() {
  return (
    <svg
      viewBox="0 0 840 286"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Synchronous Remote Procedure Call latency and availability coupling versus Asynchronous Queue decoupling"
    >
      <defs>
        <marker id="async-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="async-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="async-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Top Lane: Synchronous RPC Chain */}
      <rect x="14" y="10" width="812" height="122" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Synchronous Remote Procedure Call (RPC) Chain — Temporal &amp; Availability Coupling
      </text>

      <rect x="28" y="48" width="142" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="99" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Checkout API
      </text>
      <text x="99" y="87" textAnchor="middle" fontSize="9" fill="var(--danger)">
        Threads blocked!
      </text>

      <line x1="170" y1="74" x2="214" y2="74" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#async-arr-bad)" />

      <rect x="220" y="48" width="142" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="291" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Order Service
      </text>
      <text x="291" y="87" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        15 ms local work
      </text>

      <line x1="362" y1="74" x2="406" y2="74" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#async-arr-bad)" />

      <rect x="412" y="48" width="168" height="52" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="496" y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Email / PDF Provider
      </text>
      <text x="496" y="87" textAnchor="middle" fontSize="9" fill="var(--danger)">
        Degraded: 2,500 ms (P99)
      </text>

      <rect x="602" y="44" width="210" height="72" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="707" y="64" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Sum of Tails + Product Avail.
      </text>
      <text x="707" y="82" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        L = λW → 500 RPS × 2.5s = 1,250
      </text>
      <text x="707" y="99" textAnchor="middle" fontSize="9.2" fill="var(--danger)">
        Checkout worker pool exhausts → 503!
      </text>

      {/* Bottom Lane: Asynchronous Broker Decoupling */}
      <rect x="14" y="146" width="812" height="128" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="28" y="168" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Asynchronous Durable Buffer — Producer Decoupled From Downstream Speed &amp; Outages
      </text>

      <rect x="28" y="186" width="150" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="103" y="208" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Checkout API
      </text>
      <text x="103" y="225" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        Returns 202 in 12 ms ✓
      </text>

      <line x1="178" y1="213" x2="226" y2="213" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#async-arr-ok)" />

      <rect x="232" y="182" width="186" height="62" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="325" y="205" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Durable Queue / Log
      </text>
      <text x="325" y="222" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Absorbs 10× traffic spikes
      </text>
      <text x="325" y="236" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Disk-replicated shock absorber
      </text>

      <line x1="418" y1="213" x2="466" y2="213" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#async-arr-acc)" />

      <rect x="472" y="186" width="160" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="552" y="208" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Email / PDF Workers
      </text>
      <text x="552" y="225" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Pull at steady 100/s pace
      </text>

      <rect x="650" y="182" width="162" height="72" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="731" y="203" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Blast Radius Contained
      </text>
      <text x="731" y="221" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Downstream outage causes
      </text>
      <text x="731" y="237" textAnchor="middle" fontSize="9" fill="var(--ok)">
        lag (not Checkout 503s!)
      </text>
    </svg>
  );
}

function QueueVsLogTopologySvg() {
  return (
    <svg
      viewBox="0 0 840 318"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Point-to-Point Queue competing consumers deleting messages versus Partitioned Append-Only Log supporting independent consumer groups and replay"
    >
      <defs>
        <marker id="ql-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ql-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
        <marker id="ql-arr-purp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: Point-to-Point Queue */}
      <rect x="14" y="10" width="388" height="296" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="208" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Point-to-Point Queue (SQS / RabbitMQ)
      </text>
      <text x="208" y="51" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Message-level VisibilityTimeout lease; deleted upon ack
      </text>

      <rect x="34" y="70" width="160" height="148" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="114" y="90" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Shared Work Queue
      </text>
      <rect x="48" y="102" width="132" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="114" y="119" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        m1 → leased to W1
      </text>
      <rect x="48" y="134" width="132" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="114" y="151" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        m2 → leased to W2
      </text>
      <rect x="48" y="166" width="132" height="26" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="114" y="183" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        m3 → visible (ready)
      </text>

      <line x1="194" y1="115" x2="238" y2="96" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ql-arr-acc)" />
      <line x1="194" y1="147" x2="238" y2="164" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ql-arr-acc)" />

      <rect x="244" y="72" width="140" height="50" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="314" y="94" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Worker W1
      </text>
      <text x="314" y="111" textAnchor="middle" fontSize="8.8" fill="var(--ok)">
        DeleteMessage(m1)
      </text>

      <rect x="244" y="140" width="140" height="50" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="314" y="162" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Worker W2
      </text>
      <text x="314" y="179" textAnchor="middle" fontSize="8.8" fill="var(--ok)">
        DeleteMessage(m2)
      </text>

      <rect x="34" y="236" width="350" height="54" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="209" y="256" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        Destructive Read · Scale Workers Independently
      </text>
      <text x="209" y="274" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Ack erases msg; no replay unless paired with fan-out topic
      </text>

      {/* Right: Partitioned Append-Only Log */}
      <rect x="418" y="10" width="408" height="296" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.7" />
      <text x="622" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. Partitioned Append-Only Log (Kafka / Pulsar)
      </text>
      <text x="622" y="51" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Immutable offset segments; groups track independent cursors
      </text>

      {/* Partitions */}
      <rect x="430" y="70" width="194" height="66" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="527" y="90" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Partition 0 (key hash)
      </text>
      <text x="527" y="112" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        [off 0] [off 1] [off 2] [off 3]
      </text>
      <text x="527" y="128" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Retained 7 days (non-destructive)
      </text>

      <rect x="430" y="150" width="194" height="66" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="527" y="170" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Partition 1 (key hash)
      </text>
      <text x="527" y="192" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        [off 0] [off 1] [off 2] [off 3]
      </text>
      <text x="527" y="208" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Max 1 reader per group per partition
      </text>

      {/* Consumer Groups */}
      <line x1="624" y1="96" x2="652" y2="96" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#ql-arr-teal)" />
      <line x1="624" y1="180" x2="652" y2="180" stroke="var(--purple)" strokeWidth="1.8" markerEnd="url(#ql-arr-purp)" />

      <rect x="658" y="70" width="154" height="64" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="735" y="92" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Group A (Billing)
      </text>
      <text x="735" y="110" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        P0@off=3, P1@off=3
      </text>
      <text x="735" y="125" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Real-time offset cursor
      </text>

      <rect x="658" y="150" width="154" height="64" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="735" y="172" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Group B (Analytics)
      </text>
      <text x="735" y="190" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        P0@off=1, P1@off=0
      </text>
      <text x="735" y="205" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Can rewind to offset 0!
      </text>

      <rect x="430" y="236" width="382" height="54" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="621" y="256" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Multi-Subscriber Replay · Total Order Per Partition
      </text>
      <text x="621" y="274" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Zero-copy sendfile + sequential disk I/O; parallelism ≤ P
      </text>
    </svg>
  );
}

function PoisonPillDlqPipelineSvg() {
  return (
    <svg
      viewBox="0 0 840 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Poison pill isolation pipeline routing failing messages through exponential backoff retry topics to a Dead Letter Queue while healthy traffic continues"
    >
      <defs>
        <marker id="dlq-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="dlq-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="dlq-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Main Topic */}
      <rect x="18" y="34" width="186" height="92" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="111" y="58" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Primary Topic / Queue
      </text>
      <text x="111" y="79" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        [bad-msg] [ok-2] [ok-3]
      </text>
      <text x="111" y="102" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Offset advances cleanly on
      </text>
      <text x="111" y="115" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        async retry handoff
      </text>

      <line x1="204" y1="80" x2="246" y2="80" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#dlq-arr-ok)" />

      {/* Primary Consumer */}
      <rect x="252" y="34" width="184" height="92" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.7" />
      <text x="344" y="58" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Primary Worker
      </text>
      <text x="344" y="78" textAnchor="middle" fontSize="9.1" fill="var(--ok)">
        ok-2, ok-3 → Commit DB ✓
      </text>
      <text x="344" y="96" textAnchor="middle" fontSize="9.1" fill="var(--warn)">
        4xx / Schema error → Retry
      </text>
      <text x="344" y="113" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Never sleep() inside consumer!
      </text>

      <line x1="436" y1="80" x2="480" y2="80" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#dlq-arr-ok)" />

      {/* Healthy Sink */}
      <rect x="486" y="42" width="150" height="76" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="561" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        3. Healthy Sink
      </text>
      <text x="561" y="92" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero HoL Blocking!
      </text>

      {/* Retry Branch Down */}
      <line x1="344" y1="126" x2="344" y2="164" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#dlq-arr-warn)" />

      <rect x="218" y="170" width="252" height="76" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="344" y="192" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Retry Tiers (5s → 30s → 5m + Jitter)
      </text>
      <text x="344" y="211" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Separate delay topics/queues isolate slow
      </text>
      <text x="344" y="227" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        transient failures from live traffic
      </text>

      <line x1="470" y1="208" x2="532" y2="208" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#dlq-arr-bad)" />

      {/* DLQ Quarantine */}
      <rect x="538" y="160" width="284" height="88" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="680" y="184" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        4. Dead Letter Queue (DLQ)
      </text>
      <text x="680" y="203" textAnchor="middle" fontSize="9.1" fill="var(--text)">
        Triggered when attempt &gt; maxReceiveCount (e.g. 5)
      </text>
      <text x="680" y="221" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Store trace_id + exception + schema_ver
      </text>
      <text x="680" y="237" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        Rate-limited redrive AFTER parser fix
      </text>
    </svg>
  );
}

const KAFKA_CONSUMER_CODE = `# Production Kafka consumer loop: manual commit, idempotency, and DLQ routing
from confluent_kafka import Consumer, Producer, KafkaError

consumer = Consumer({
    "bootstrap.servers": "kafka-1:9092,kafka-2:9092",
    "group.id": "billing-ledger-v2",
    "enable.auto.commit": False,          # Commit ONLY after durable DB + DLQ write
    "partition.assignment.strategy": "cooperative-sticky",
    "max.poll.interval.ms": 300000,       # 5 min ceiling between poll() calls
    "max.poll.records": 50,               # Bound batch size to prevent poll timeout
})
consumer.subscribe(["orders.events"])

while running:
    batch = consumer.consume(num_messages=50, timeout=1.0)
    for msg in batch:
        if msg.error():
            continue
        try:
            event = parse_and_validate(msg.value())
            apply_idempotently_to_db(event)       # INSERT ... ON CONFLICT DO NOTHING
        except PoisonPillSchemaError as err:
            dlq_producer.produce(
                "orders.events.dlq",
                key=msg.key(),
                value=msg.value(),
                headers={"error": str(err), "src_partition": str(msg.partition())},
            )
            dlq_producer.flush()
    if batch:
        consumer.commit(asynchronous=False)       # Advance __consumer_offsets safely`;

export const queuesLogsAndBackpressureTopic: Topic = {
  id: 'queues-logs-and-backpressure',
  number: '5.1',
  title: 'Point-to-Point Queues, Partitioned Event Logs & Backpressure',
  summary:
    'Break synchronous latency and availability chains with durable buffers; master SQS/RabbitMQ visibility leases vs. Kafka/Pulsar partitioned logs, consumer group rebalances, log compaction, poison-pill Dead Letter Queues (DLQs), and consumer lag Service Level Agreements (SLAs).',
  status: 'ready',
  sections: [
    {
      id: 'sync-vs-async-decoupling',
      number: '5.1.1',
      title: 'Synchronous RPC Coupling vs. Asynchronous Decoupling',
      depth: 'concept',
      summary:
        'Derive why synchronous Remote Procedure Call (RPC) chains amplify tail latency and crush composite availability, and when a durable asynchronous queue or log decouples failure domains.',
      prerequisites: ['sysd-01-capacity (Little’s Law & Tail-Latency Math)'],
      terms: [
        'Remote Procedure Call (RPC)',
        'Temporal Coupling',
        'At-Least-Once Delivery',
        'Effectively-Once Processing',
      ],
      slides: [
        {
          id: 'sync-rpc-amplification',
          title: 'Why Synchronous RPC Chains Amplify Latency, Outages & Pool Exhaustion',
          subtitle:
            'Every synchronous Hypertext Transfer Protocol (HTTP) or Remote Procedure Call (RPC) hop couples caller threads, 99th-percentile (P99) tail latency, and availability',
          tag: 'Concept · First Principles',
          takeaway:
            'Synchronous RPC multiplies availability failures across hops and traps caller worker threads behind the slowest downstream dependency; asynchronous queues isolate failure domains.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.9rem', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Plain-English Vocabulary &amp; Notation Primer
                </div>
                <div className="lab-grid-2" style={{ gap: '0.6rem' }}>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5, minWidth: 0 }}>
                    <li>
                      <strong>Temporal &amp; Availability Coupling:</strong> Calling a downstream service synchronously forces the caller to wait for its latency (temporal) and fail whenever it goes down (availability).
                    </li>
                    <li>
                      <strong>P99 (99th-Percentile Latency):</strong> The slowest 1% latency threshold—99% of requests finish faster, while 1 in 100 hits or exceeds this bound.
                    </li>
                    <li>
                      <strong>RPS:</strong> Requests Per Second arriving at the API.
                    </li>
                  </ul>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5, minWidth: 0 }}>
                    <li>
                      <strong>Little’s Law (<MathFormula tex="L = \lambda \cdot W" />):</strong> Average concurrent busy threads (<MathFormula tex="L" />) equals arrival rate (<MathFormula tex="\lambda" />) times average response duration (<MathFormula tex="W" />).
                    </li>
                    <li>
                      <strong>HTTP 503 Service Unavailable:</strong> Server error returned when worker threads or upstream dependencies saturate.
                    </li>
                    <li>
                      <strong>HTTP 202 Accepted &amp; Queue Lag:</strong> Caller receives an immediate acknowledgment that work is durably queued; downstream slowdowns only grow backlog (<strong>Queue Lag</strong>), not Checkout errors.
                    </li>
                  </ul>
                </div>
              </div>
              <SyncVsAsyncDecouplingSvg />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk the two lanes in the diagram from left to right to see how a durable queue breaks synchronous failure propagation:
              </p>
              <ul>
                <li>
                  <strong>Lane A (Synchronous RPC Chain):</strong> <code>Checkout API</code> calls <code>Order Service</code> (<code>15 ms</code>), which blocks synchronously on an external <code>Email / PDF Provider</code> degraded to <code>2,500 ms (P99)</code>. Two failures strike simultaneously:
                  <ul>
                    <li>
                      <em>Availability multiplication:</em> If 4 sequential services each hit <code>99.9%</code> availability, composite availability drops to <code>0.999^4 = 99.6%</code>—four times the downtime budget!
                    </li>
                    <li>
                      <em>Little’s Law thread exhaustion:</em> At <code>λ = 500 RPS</code>, increasing wait time <code>W</code> from <code>0.02 s</code> to <code>2.5 s</code> spikes in-flight Checkout threads from <code>10</code> to <code>L = 500 × 2.5 = 1,250</code> blocked threads, exhausting the worker pool and returning <code>HTTP 503 Service Unavailable</code> on core purchases.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Lane B (Asynchronous Durable Buffer):</strong> <code>Checkout API</code> writes the order event to a disk-replicated <code>Durable Queue / Log</code> and returns <code>HTTP 202 Accepted</code> in <code>12 ms</code>. Even during a <code>10×</code> flash-sale spike or a downstream Email/PDF outage, workers pull at a steady <code>100/s</code> pace—turning a site-wide <code>503</code> outage into harmless, temporary <strong>Queue Lag</strong>.
                </li>
              </ul>
            </>
          ),
          terms: ['Remote Procedure Call (RPC)', 'Temporal Coupling'],
          references: [
            {
              label: 'The Tail at Scale',
              authors: 'Dean, J., & Barroso, L. A.',
              venue: 'Communications of the ACM, 56(2)',
              year: 2013,
            },
            {
              label: 'Designing Data-Intensive Applications (Ch. 11: Stream Processing)',
              authors: 'Kleppmann, M.',
              venue: "O'Reilly Media",
              year: 2017,
            },
          ],
        },
        {
          id: 'async-bounds-and-delivery-guarantees',
          title: 'Quantitative Bounds & Delivery Semantics (At-Most, At-Least, Effectively-Once)',
          subtitle:
            'Prove the Service Level Agreement (SLA) benefit of async buffering and why distributed brokers never give magic "Exactly-Once" without idempotency',
          tag: 'Theory · Bounds & Guarantees',
          fragments: 3,
          takeaway:
            'Async queues remove non-critical hops from the critical-path availability product; in asynchronous networks, "Effectively-Once" equals At-Least-Once delivery plus idempotent consumers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--border-strong)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>Variable &amp; Term Legend:</strong>{' '}
                  <MathFormula tex="A_{\text{sync}}" /> = composite availability of a synchronous chain (product of each hop <MathFormula tex="A_i" />);{' '}
                  <MathFormula tex="\lambda" /> = arrival rate (RPS); <MathFormula tex="W" /> = average wait/processing duration;{' '}
                  <MathFormula tex="L_{\text{before}}, L_{\text{degraded}}" /> = concurrent busy threads before vs. during slowdown;{' '}
                  <MathFormula tex="A_{\text{async}}, A_{\text{API}}, A_{\text{broker}}" /> = critical-path async availability (API tier × durable broker);{' '}
                  <MathFormula tex="W_{\text{API}}, L_{\text{API}}" /> = decoupled Checkout API wait time and thread count;{' '}
                  <strong>Ack (Acknowledgment)</strong> = consumer signal telling the broker a message was durably processed and can be deleted or its offset committed.
                </div>
              </div>

              <Derivation
                title="Worked Example: Availability & Little's Law Coupling Removal"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Synchronous Chain Availability (k = 4 sequential hops at 99.9% each)',
                    tex: 'A_{\\text{sync}} = \\prod_{i=1}^{4} A_i = 0.999^4 \\approx 0.996006 \\;\\; (\\text{43.8 min downtime / week})',
                    note: 'Even one degraded non-critical side effect (PDF/Email at 99.0%) drags the entire Checkout Service Level Objective (SLO) down to 98.7%.',
                  },
                  {
                    label: 'Thread Saturation Under Downstream Slowdown (Little’s Law: L = λ · W)',
                    tex: 'L_{\\text{before}} = 500 \\text{ req/s} \\times 0.02\\text{ s} = 10 \\text{ threads} \\;\\longrightarrow\\; L_{\\text{degraded}} = 500 \\times 2.5\\text{ s} = 1,250 \\text{ threads}',
                    note: 'If the API tier caps concurrency at 400 worker threads, the 125× jump in W overflows the pool and crashes synchronous callers.',
                  },
                  {
                    label: 'Asynchronous Queue Decoupling (Critical Path = API + Durable Broker)',
                    tex: 'A_{\\text{async}} = A_{\\text{API}} \\cdot A_{\\text{broker}} \\ge 0.9999, \\quad W_{\\text{API}} \\approx 12\\text{ ms}, \\quad L_{\\text{API}} = 6 \\text{ threads}',
                    note: 'Email/PDF latency only adds queue depth (backlog), leaving Checkout Request-Per-Second (RPS) latency and error budget untouched.',
                  },
                ]}
              />

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. At-Most-Once</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Fire-and-forget (Acknowledgment / Ack sent before processing, or no retry). Zero duplicates, but any worker crash
                      silently loses the event. Valid only for non-critical metrics/telemetry.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. At-Least-Once (Standard)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Broker persists message to disk and retries until consumer commits its Ack or offset. Zero data loss,
                      but crashes or timeouts cause duplicate deliveries.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Effectively-Once State
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Since network packets can always drop after an Ack, end-to-end "Exactly-Once" means{' '}
                      <strong>At-Least-Once delivery + Idempotent Consumer</strong> (unique key / conditional update).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Step-by-step walkthrough of the quantitative derivation:</strong>
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Synchronous Chain Availability):</strong> Multiplying four sequential hops at{' '}
                  <code>99.9%</code> (<MathFormula tex="A_{\text{sync}} = 0.999^4" />) cuts uptime to <code>99.6%</code>{' '}
                  (<code>43.8 min/week</code> downtime). One flaky PDF provider at <code>99.0%</code> sinks the entire checkout SLA.
                </li>
                <li>
                  <strong>Step 2 (Thread Saturation via Little’s Law):</strong> At <MathFormula tex="\lambda = 500\text{ req/s}" />, normal{' '}
                  <code>20 ms</code> responses occupy only <MathFormula tex="L_{\text{before}} = 10" /> threads; a downstream stall to{' '}
                  <code>2.5 s</code> balloons concurrency to <MathFormula tex="L_{\text{degraded}} = 1,250" /> threads, overflowing a 400-thread pool.
                </li>
                <li>
                  <strong>Step 3 (Async Queue Decoupling):</strong> Putting a durable broker between Checkout and slow side effects drops critical-path latency to{' '}
                  <MathFormula tex="W_{\text{API}} \approx 12\text{ ms}" /> (<MathFormula tex="L_{\text{API}} = 6" /> threads) and keeps{' '}
                  <MathFormula tex="A_{\text{async}} = A_{\text{API}} \cdot A_{\text{broker}} \ge 0.9999" />.
                </li>
              </ol>
              <p>
                <strong>Comparing the three delivery semantics (Fragments 1–3):</strong>{' '}
                <strong>At-Most-Once</strong> (Fragment 1) drops data on crash; <strong>At-Least-Once</strong> (Fragment 2) is the production default that guarantees zero data loss via disk persistence + Ack retries; and{' '}
                <strong>Effectively-Once State</strong> (Fragment 3) pairs At-Least-Once delivery with idempotent consumers so redeliveries never corrupt state.
              </p>
              <p>
                <strong>When NOT to go asynchronous:</strong> Keep an operation synchronous when the caller <strong>needs the result immediately</strong> to render the next UI frame (search, auth, inventory lock before "Order Confirmed") or when it is an ultra-fast in-VPC lookup (<code>&lt; 2 ms</code> Redis/DB read).
              </p>
              <Callout kind="invariant" title="There Is No Free Exactly-Once Delivery Over an Asynchronous Network">
                If a worker finishes writing to PostgreSQL and crashes 1 millisecond before sending its offset commit or{' '}
                <code>DeleteMessage</code> Ack to the broker, the broker <em>must</em> redeliver the message. Only an
                idempotent consumer (or atomic offset+state commit in the same database) makes duplicate delivery
                harmless.
              </Callout>
            </>
          ),
          terms: ['At-Least-Once Delivery', 'Effectively-Once Processing'],
        },
        {
          id: 'check-sync-vs-async',
          title: 'Diagnostic Check: Sync Coupling vs. Async Trade-offs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          takeaway:
            'Moving slow, non-blocking side effects behind a durable queue protects critical-path availability, while idempotent consumers handle inevitable redeliveries.',
          visual: (
            <CheckQuestion
              scenario="A travel checkout service synchronously calls FraudCheck (99.99%, 15 ms), CardCharge (99.95%, 80 ms), LoyaltyPoints (99.5%, 40 ms), and ReceiptEmailer (99.0%, 900 ms P99) on every POST /checkout request."
              prompt="Which architectural change yields the largest improvement in Checkout availability and P99 latency without sacrificing payment correctness?"
              options={[
                {
                  id: 'a',
                  label: 'Move CardCharge to an async queue while keeping ReceiptEmailer synchronous on the HTTP thread',
                  detail: 'Users still wait 900 ms for email and never know if their card succeeded during checkout.',
                },
                {
                  id: 'b',
                  label: 'Keep FraudCheck + CardCharge synchronous; emit an OrderPaid event (via Transactional Outbox — atomic DB + outbox table commit) to decouple LoyaltyPoints & ReceiptEmailer',
                  detail: 'Critical-path correctness stays synchronous while slow, retryable side effects drain asynchronously.',
                },
                {
                  id: 'c',
                  label: 'Configure At-Most-Once delivery for LoyaltyPoints and ReceiptEmailer so duplicate retries never occur',
                  detail: 'Eliminates duplicates by silently dropping points and receipts whenever a worker restarts.',
                },
                {
                  id: 'd',
                  label: 'Increase Checkout worker thread pool from 200 to 5,000 threads so ReceiptEmailer stalls never block',
                  detail: 'Masks tail latency momentarily before exhausting file descriptors and downstream database connections.',
                },
              ]}
              correctId="b"
              explanation="FraudCheck and CardCharge are synchronous gates required before telling the user their order succeeded. LoyaltyPoints and ReceiptEmailer are slow, non-blocking side effects whose 99.5% and 99.0% availability were dragging Checkout's composite SLA down and inflating P99 latency by 900 ms. Decoupling them behind a durable queue/log (with idempotent workers) cuts P99 latency and isolates Checkout from email outages."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Option-by-option breakdown:</strong>
              </p>
              <ul>
                <li>
                  <strong>Option B (Correct):</strong> Pairs <strong>synchronous user-facing correctness</strong> (<code>FraudCheck</code> + <code>CardCharge</code> must complete before confirming the order) with <strong>asynchronous side-effect isolation</strong> (<code>LoyaltyPoints</code> + <code>ReceiptEmailer</code>). Using the <strong>Transactional Outbox</strong> (writing the order and outbox event in the same local database transaction) guarantees <code>OrderPaid</code> is never lost after <code>CardCharge</code> commits.
                </li>
                <li>
                  <strong>Option A (Incorrect):</strong> Defers the payment verdict users actually need while keeping the slowest <code>900 ms</code> <code>99.0%</code>-available email call blocking the HTTP thread.
                </li>
                <li>
                  <strong>Option C (Incorrect):</strong> <code>At-Most-Once</code> avoids duplicates only by silently dropping loyalty points and receipts on any worker crash or network timeout.
                </li>
                <li>
                  <strong>Option D (Incorrect):</strong> Expanding the pool to <code>5,000</code> threads masks queue buildup briefly, then exhausts memory, file descriptors, and database connections under Little’s Law (<MathFormula tex="L = \lambda \cdot W" />).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'queues-vs-partitioned-logs',
      number: '5.1.2',
      title: 'Point-to-Point Queues (SQS/RabbitMQ) vs. Partitioned Append-Only Logs (Kafka/Pulsar)',
      depth: 'mechanism',
      summary:
        'Contrast message-lease queues (competing consumers, visibility timeouts, FIFO MessageGroupId) against partitioned append-only logs (offsets, P-bounded parallelism, cooperative rebalances, log compaction, and replayability).',
      prerequisites: ['Section 5.1.1 (Synchronous RPC Coupling vs. Asynchronous Decoupling)'],
      terms: [
        'Visibility Timeout',
        'Competing Consumers',
        'Consumer Group',
        'Log Compaction',
        'Cooperative Sticky Rebalance',
      ],
      slides: [
        {
          id: 'queues-vs-logs-motivating-primer',
          title: 'Why Task Queues Delete Jobs While Event Logs Keep History: Primer & Vocabulary',
          subtitle:
            'Motivating problem, 3-message offset trace, and plain-English vocabulary contrasting work queues with partitioned logs',
          tag: 'Primer · Motivating Problem & Vocabulary',
          fragments: 0,
          takeaway:
            'Point-to-point queues hand each message to one competing worker and delete it on acknowledgment; partitioned logs retain an immutable offset-indexed history so multiple consumer groups can read and rewind independently.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.7rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Motivating Question: Delete on Completion vs. Replayable History
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                  Suppose your backend generates <code>OrderPlaced</code> events. For <strong>sending a confirmation email</strong>, you want <em>exactly one</em> worker to pop the task and erase it once done—there is no reason to keep old email jobs forever. For <strong>Billing, Fraud Analytics, and Search Indexing</strong>, three separate teams all need the <em>same</em> stream—and if Analytics deploys a bug on Tuesday, they must rewind to Monday’s position and replay the events!
                </p>
              </div>

              <div className="panel-box" style={{ borderColor: 'var(--teal-border)', padding: '0.65rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                  Tiny 3-Message Trace (m0, m1, m2): Queue Erasure vs. Log Offset Cursors
                </div>
                <div className="lab-grid-2" style={{ gap: '0.65rem' }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5, minWidth: 0 }}>
                    <strong>Point-to-Point Queue:</strong>{' '}
                    <code>[m0: deleted ✓]</code> <code>[m1: leased to W1]</code> <code>[m2: waiting]</code>. Once Worker 1 finishes and deletes <code>m1</code>, no other service can read <code>m0</code> or <code>m1</code> again.
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5, minWidth: 0 }}>
                    <strong>Partitioned Log:</strong>{' '}
                    <code>[0: m0] [1: m1] [2: m2]</code> stays stored on disk. <strong>Billing Group</strong> sits at <code>offset = 2</code> (caught up), while <strong>Analytics Group</strong> sits independently at <code>offset = 0</code> (or rewinds back to <code>0</code>!).
                  </div>
                </div>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Work Queue Vocabulary (Plain English)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Point-to-Point Queue:</strong> A shared buffer where each message is delivered to and completed by a single worker, then removed.
                    </li>
                    <li>
                      <strong>Competing Consumers:</strong> Multiple identical worker processes pulling from the same queue in parallel to share load.
                    </li>
                    <li>
                      <strong>SQS (Simple Queue Service):</strong> AWS’s managed distributed message queue for decoupled background jobs.
                    </li>
                    <li>
                      <strong>VisibilityTimeout Lease:</strong> A temporary lock window hiding an in-flight message from other workers until deleted or expired.
                    </li>
                  </ul>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Event Log Vocabulary (Plain English)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Partitioned Log:</strong> An append-only sequence of records split into ordered shards (partitions) and retained for days or indefinitely.
                    </li>
                    <li>
                      <strong>Offset:</strong> The monotonically increasing integer position (<code>0, 1, 2, ...</code>) of a message inside one partition.
                    </li>
                    <li>
                      <strong>Consumer Group:</strong> A named team of consumers sharing a topic; each group tracks its own committed offset cursor independently of other groups.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Keep this structural contrast in mind throughout Section 5.1.2:
              </p>
              <ul>
                <li>
                  <strong>Work Queue (SQS / RabbitMQ):</strong> Tracks state <em>per message</em> (via a <code>VisibilityTimeout Lease</code>). In our 3-message trace, once <code>m0</code> is acknowledged, the broker deletes it—so scaling <strong>Competing Consumers</strong> is effortless, but historical replay is impossible.
                </li>
                <li>
                  <strong>Partitioned Log (Kafka / Pulsar):</strong> Tracks only an integer <strong>Offset</strong> per <strong>Consumer Group</strong>. Because <code>[0: m0] [1: m1] [2: m2]</code> remains immutable on disk, Billing (<code>offset = 2</code>) and Analytics (<code>offset = 0</code>) never interfere with one another.
                </li>
              </ul>
              <p>
                Next, we trace how SQS visibility leases fail during a worker pause, and then examine how Kafka partitions scale and rebalance.
              </p>
            </>
          ),
          terms: ['Competing Consumers', 'Consumer Group'],
        },
        {
          id: 'point-to-point-queues-sqs-rabbitmq',
          title: 'Point-to-Point Queues: Competing Consumers, Visibility Leases & FIFO Groups',
          subtitle:
            'How Amazon Simple Queue Service (SQS) and RabbitMQ distribute independent jobs—and why lease timeouts create duplicate-execution races',
          tag: 'Mechanism · Work Queues',
          takeaway:
            'Point-to-point queues track state per message via visibility leases and delete on ack—giving unlimited worker scaling for unordered jobs, or MessageGroupId ordering in FIFO mode.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.85rem', borderColor: 'var(--border-strong)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>On-Canvas Vocabulary:</strong>{' '}
                  <strong>GC (Garbage Collection)</strong> = runtime memory cleanup that can freeze all worker threads for seconds (“stop-the-world pause”);{' '}
                  <strong>Checkpointing</strong> = saving intermediate job progress (e.g., frames 1–400 already uploaded) to durable storage so any retry resumes from the checkpoint instead of restarting from zero.
                </div>
              </div>
              <StateTrace
                title="Step-by-Step Trace: SQS VisibilityTimeout (30 s) Under Worker Garbage Collection (GC) Pause"
                columns={['Queue / Worker Field', 'State', 'Transition']}
                steps={[
                  {
                    label: '1. ReceiveMessage',
                    summary:
                      'Worker W1 pulls msg-42 (job: resize 4K video). Broker flips msg-42 state from VISIBLE to IN-FLIGHT with lease_expires = t=30s.',
                    state: {
                      'msg-42 visibility': 'IN-FLIGHT (expires t=30s)',
                      'ReceiveCount': '1',
                      'Worker W1': 'Processing frame 1..400',
                      'Worker W2': 'Polls queue → empty (msg-42 hidden)',
                    },
                  },
                  {
                    label: '2. Garbage Collection (GC) Pause (t=15..47s)',
                    summary:
                      'W1 hits a 32-second Garbage Collection (GC) pause. Without a background heartbeat calling ChangeMessageVisibility(+30s), the lease timer ticks to zero.',
                    status: 'fault',
                    state: {
                      'msg-42 visibility': 'EXPIRED at t=30s → VISIBLE!',
                      'ReceiveCount': '1 → 2 (redelivered)',
                      'Worker W1': 'FROZEN in GC pause (t=31s)',
                      'Worker W2': 'Receives msg-42 at t=31s!',
                    },
                  },
                  {
                    label: '3. Lease Heartbeat + Checkpointing Fix',
                    summary:
                      'With a lease-renewal thread calling ChangeMessageVisibility every 10s (plus checkpointing completed frames), W2 never sees msg-42 while W1 is alive; W1 calls DeleteMessage on completion.',
                    status: 'ok',
                    state: {
                      'msg-42 visibility': 'EXTENDED (t=60s) → DELETED on ack',
                      'ReceiveCount': '1 (no spurious retry)',
                      'Worker W1': 'Completes & calls DeleteMessage ✓',
                      'Worker W2': 'Pulls msg-43 cleanly',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking the 3-step VisibilityTimeout trace:</strong>
              </p>
              <ol>
                <li>
                  <strong>Step 1 (ReceiveMessage):</strong> Worker <code>W1</code> pulls <code>msg-42</code>. SQS marks it <code>IN-FLIGHT</code> for <code>30 s</code> so Worker <code>W2</code> sees an empty poll and does not grab the same job.
                </li>
                <li>
                  <strong>Step 2 (Garbage Collection Pause, t=15..47s):</strong> When <code>W1</code> freezes for <code>32 s</code> in a stop-the-world GC pause, the <code>30 s</code> lease expires at <code>t=31 s</code>. SQS flips <code>msg-42</code> back to <code>VISIBLE</code> and delivers it to <code>W2</code>—causing both workers to process <code>msg-42</code> once <code>W1</code> wakes up!
                </li>
                <li>
                  <strong>Step 3 (Lease Heartbeat + Checkpointing Fix):</strong> A background heartbeat calling <code>ChangeMessageVisibility(+30s)</code> every <code>10 s</code> keeps the lease alive while <code>W1</code> is healthy (or if <code>W1</code> actually crashes, durable <strong>checkpointing</strong> lets <code>W2</code> resume from frame 400).
                </li>
              </ol>
              <p>
                <strong>Point-to-point queue mechanics (SQS &amp; RabbitMQ):</strong>
              </p>
              <ul>
                <li>
                  <strong>Competing consumers (Standard SQS / RabbitMQ):</strong> Workers pull (SQS) or receive pushed
                  messages up to <code>prefetch_count</code> (Advanced Message Queuing Protocol, AMQP / RabbitMQ). You
                  can scale workers from <code>5</code> to <code>500</code> instantaneously because ordering is{' '}
                  <em>best-effort</em> across messages.
                </li>
                <li>
                  <strong>First-In, First-Out (FIFO) Queues (<code>SQS FIFO</code>):</strong> Preserves strict per-key ordering via{' '}
                  <code>MessageGroupId</code> (e.g., <code>account_id</code>) and deduplicates identical retries within
                  a 5-minute window via <code>MessageDeduplicationId</code>. Only <em>one</em> consumer can process a
                  given <code>MessageGroupId</code> at a time—preventing concurrent out-of-order updates for the same
                  entity while different groups run in parallel.
                </li>
                <li>
                  <strong>Destructive consumption:</strong> Once <code>DeleteMessage</code> (SQS) or{' '}
                  <code>basic.ack</code> (RabbitMQ) succeeds, the message is gone forever. If a second team (e.g., Fraud
                  Analytics) later wants the same event stream, you must wire a fan-out topic (Amazon SNS → multiple SQS
                  queues) or switch to a partitioned log.
                </li>
              </ul>
            </>
          ),
          terms: ['Visibility Timeout', 'Competing Consumers'],
          references: [
            {
              label: 'Amazon SQS Developer Guide: Visibility Timeout & FIFO Queues',
              authors: 'Amazon Web Services (AWS)',
              venue: 'AWS Documentation',
              year: 2025,
            },
          ],
        },
        {
          id: 'partitioned-logs-kafka-pulsar',
          title: 'Partitioned Append-Only Logs (Kafka / Pulsar): Offsets, Zero-Copy & Parallelism Bounds',
          subtitle:
            'Why an immutable segmented log beats a mutable B-tree queue at high throughput—and how partition count P caps consumer parallelism',
          tag: 'Mechanism · Event Streaming',
          takeaway:
            'Partitioned logs store immutable sequential segments with per-group integer offsets, unlocking multi-team replay and OS page-cache zero-copy throughput capped at P active consumers per group.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--teal-border)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>On-Canvas Vocabulary &amp; Symbols:</strong>{' '}
                  <strong>Ack (Acknowledgment)</strong> = consumer confirmation deleting a queue job (or committing a log offset);{' '}
                  <strong>Partition</strong> = one ordered, append-only shard of a topic;{' '}
                  <strong>Offset</strong> = sequential record index (<code>0, 1, 2, ...</code>) inside a partition;{' '}
                  <strong>I/O (Input/Output)</strong> = reading/writing disk or network bytes;{' '}
                  <strong>Zero-Copy <code>sendfile</code></strong> = Linux kernel syscall streaming bytes directly from page cache to the network socket without copying into user-space memory;{' '}
                  <MathFormula tex="P" /> = total partition count;{' '}
                  <strong><code>mod</code> (modulo)</strong> = integer remainder operator (e.g., <code>hash(key) mod P</code> picks partition <code>0 .. P-1</code>).
                </div>
              </div>
              <QueueVsLogTopologySvg />
              <Derivation
                title="Worked Sizing: Partition Count P & Retention Disk Math"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Max Parallelism Invariant (Per Consumer Group)',
                    tex: 'N_{\\text{active consumers in group}} \\le P \\;\\;\\; (\\text{if } N > P, \\; N - P \\text{ consumers sit idle})',
                    note: 'In Kafka, every partition is exclusively assigned to exactly 1 consumer instance within a given Consumer Group to preserve per-partition ordering.',
                  },
                  {
                    label: 'Throughput-Driven Partition Sizing Example (Target: 20,000 events/s, each consumer handles 2,500/s)',
                    tex: 'P_{\\min} = \\left\\lceil \\frac{\\text{Target Peak Throughput}}{\\text{Single-Consumer Rate}} \\right\\rceil = \\left\\lceil \\frac{20,000}{2,500} \\right\\rceil = 8 \\text{ partitions (provision } P = 16 \\text{ or } 32 \\text{ for growth)}',
                    note: 'Over-partition slightly up front (e.g., 2×–4× headroom) because increasing P later changes hash(key) mod P routing and breaks per-key ordering across old vs. new partitions.',
                  },
                  {
                    label: '7-Day Retention Disk Footprint (Avg event = 1 KB, Replication Factor RF = 3)',
                    tex: '\\text{Disk} = 20,000\\text{ /s} \\times 1\\text{ KB} \\times 86,400\\text{ s/day} \\times 7\\text{ days} \\times 3 \\approx 36.3\\text{ TB raw}',
                    note: 'Sequential Input/Output (I/O) plus Operating System (OS) page-cache zero-copy sendfile() serves consumers from Random-Access Memory (RAM) without Java heap GC pressure.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking the two topology panels and 3 sizing derivation steps:</strong>
              </p>
              <ul>
                <li>
                  <strong>Panel A (Point-to-Point Queue):</strong> Workers <code>W1</code> and <code>W2</code> hold individual <code>VisibilityTimeout</code> leases on <code>m1</code> and <code>m2</code> while <code>m3</code> waits. Calling <code>DeleteMessage</code> erases the record—great for elastic job scaling, zero replay.
                </li>
                <li>
                  <strong>Panel B (Partitioned Append-Only Log):</strong> Records stay immutable for 7 days across <code>Partition 0</code> and <code>Partition 1</code>. <code>Group A (Billing)</code> tracks real-time cursors (<code>P0@off=3, P1@off=3</code>), while <code>Group B (Analytics)</code> reads independently at <code>P0@off=1, P1@off=0</code> and can rewind to offset <code>0</code> anytime.
                </li>
                <li>
                  <strong>Derivation Steps 1–3:</strong> Step 1 proves why active consumers per group never exceed <MathFormula tex="P" />; Step 2 sizes <MathFormula tex="P_{\min} = \lceil 20{,}000 / 2{,}500 \rceil = 8" /> (provision <code>16–32</code> up front so <code>hash(key) mod P</code> stays stable); Step 3 computes 7-day replicated storage (<MathFormula tex="\approx 36.3\text{ TB}" /> raw with <code>RF = 3</code>).
                </li>
              </ul>
              <p>
                <strong>How Kafka achieves millions of messages/sec on commodity disks:</strong>
              </p>
              <ul>
                <li>
                  <strong>Sequential disk I/O + OS page cache:</strong> Appending to immutable <code>.log</code> segment
                  files is purely sequential (hundreds of MB/s even on spinning disks, GB/s on NVMe Solid-State Drives,
                  SSDs). Hot consumers read directly from the Linux kernel page cache via the{' '}
                  <code>sendfile(2)</code> syscall—bypassing user-space buffer copies entirely.
                </li>
                <li>
                  <strong>Key-hash partitioning:</strong> Producers send <code>key = user_id</code>; Kafka routes to{' '}
                  <code>murmur2(key) mod P</code>. All events for the same <code>user_id</code> land in the same
                  partition in strict arrival order. <em>Hot-partition caveat:</em> if one celebrity tenant generates 40%
                  of traffic, one partition saturates even if 31 others are idle (mitigate with salted keys{' '}
                  <code>user_id#0..k</code> when strict global ordering isn’t required).
                </li>
                <li>
                  <strong>Apache Pulsar contrast:</strong> Traditional Kafka couples storage and compute on each broker,
                  making partition movement expensive. Pulsar decouples stateless serving brokers from an Apache
                  BookKeeper distributed log layer, allowing instant partition ownership handoff without copying
                  terabytes of segments.
                </li>
              </ul>
            </>
          ),
          terms: ['Consumer Group'],
          references: [
            {
              label: 'Kafka: A Distributed Messaging System for Log Processing',
              authors: 'Kreps, J., Narkhede, N., & Rao, J.',
              venue: 'NetDB Workshop',
              year: 2011,
            },
            {
              label: 'Apache Pulsar Architecture: Serving & BookKeeper Storage Separation',
              authors: 'Apache Software Foundation',
              venue: 'Apache Pulsar Documentation',
              year: 2025,
            },
          ],
        },
        {
          id: 'rebalance-compaction-replay',
          title: 'Consumer Group Rebalances, Log Compaction & Time-Travel Replay',
          subtitle:
            'Eliminate stop-the-world rebalance pauses with Cooperative Sticky / Kafka Improvement Proposal (KIP-848), retain latest key state via compaction, and commit offsets safely',
          tag: 'Internals · Log Mechanics',
          fragments: 3,
          takeaway:
            'Cooperative Sticky / KIP-848 eliminates fleet-wide rebalance freezes, log compaction turns Kafka into a durable changelog keyed by entity, and replayable offsets let new services backfill from t=0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.85rem', borderColor: 'var(--border-strong)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>On-Canvas Vocabulary:</strong>{' '}
                  <strong>KIP (Kafka Improvement Proposal)</strong> = Apache Kafka’s formal design-specification process (e.g., <strong>KIP-848</strong>);{' '}
                  <strong><code>__consumer_offsets</code></strong> = Kafka’s internal compacted topic storing each consumer group’s last committed partition offset;{' '}
                  <strong>DLQ (Dead Letter Queue)</strong> = a quarantine topic/queue where unprocessable poison-pill messages are routed so healthy traffic keeps flowing.
                </div>
              </div>

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Consumer Group Rebalance</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Eager:</strong> Revokes ALL partitions across every worker during rolling deploys (global
                      stop-the-world). <strong>Cooperative Sticky / KIP-848 (Kafka Improvement Proposal 848):</strong> Only revokes partitions that
                      actually move, keeping unaffected partitions streaming uninterrupted.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Log Compaction &amp; Tombstones
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      With <code>cleanup.policy=compact</code>, a background cleaner retains at least the{' '}
                      <strong>latest value per key</strong> (e.g., <code>[k1:v1, k2:v1, k1:v2] → [k2:v1, k1:v2]</code>).
                      Publishing <code>value=null</code> writes a <strong>tombstone</strong> to delete keys after{' '}
                      <code>delete.retention.ms</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Time-Travel Replayability
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because consumers only move an integer cursor inside <code>__consumer_offsets</code>, you can fix
                      a billing bug and run <code>offsetsForTimes(yesterday)</code> to replay 24 hours of events
                      through a new or repaired consumer group.
                    </p>
                  </div>
                </Fragment>
              </div>

              <CodeWalkthrough
                title="Safe Manual-Commit Consumer With Cooperative Sticky & Dead Letter Queue (DLQ)"
                filename="kafka_worker.py"
                language="python"
                code={KAFKA_CONSUMER_CODE}
                steps={[
                  {
                    title: 'Disable auto-commit',
                    lines: [6, 7],
                    tag: 'Safety',
                    explanation:
                      'enable.auto.commit=True commits offsets every 5s in the background—even if your worker crashed mid-batch! Disabling it ensures offsets advance only after durable DB + Dead Letter Queue (DLQ) writes.',
                  },
                  {
                    title: 'Cooperative Sticky + Poll Bounds',
                    lines: [8, 9, 10],
                    tag: 'Rebalance',
                    explanation:
                      'cooperative-sticky prevents stop-the-world pauses; capping max.poll.records=50 ensures a batch finishes well inside max.poll.interval.ms (300s) so the broker never kicks the worker out.',
                  },
                  {
                    title: 'Idempotent Apply + Poison Pill Isolation',
                    lines: [18, 19, 20, 21, 22, 23, 24, 25, 26, 27],
                    tag: 'Correctness',
                    explanation:
                      'Database writes use idempotency keys (e.g., INSERT ... ON CONFLICT DO NOTHING); permanent schema/deserialization errors route to a Dead Letter Queue (DLQ) instead of halting the partition.',
                  },
                  {
                    title: 'Synchronous Offset Commit',
                    lines: [28, 29],
                    tag: 'Checkpoint',
                    explanation:
                      'Only after the batch and any DLQ messages are flushed does the worker commit the new offset to __consumer_offsets.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking the 3 Fragment cards and 4 CodeWalkthrough steps:</strong>
              </p>
              <ul>
                <li>
                  <strong>Fragment 1 (Consumer Group Rebalance):</strong> Eager rebalancing stops all partitions globally on every deploy; Cooperative Sticky and <strong>KIP-848</strong> migrate only the reassigned partitions so unaffected streams keep flowing.
                </li>
                <li>
                  <strong>Fragment 2 (Log Compaction &amp; Tombstones):</strong> Compaction keeps the latest value per key (using <code>value=null</code> tombstones for deletions), turning Kafka into a durable changelog. Note the caveat: compaction runs asynchronously on closed segments only, and compacted topics require non-null keys.
                </li>
                <li>
                  <strong>Fragment 3 (Time-Travel Replayability):</strong> Seeking offsets inside <code>__consumer_offsets</code> via <code>offsetsForTimes()</code> lets teams backfill or reprocess bugs from yesterday.
                </li>
                <li>
                  <strong>CodeWalkthrough Steps 1–4:</strong> Step 1 disables <code>enable.auto.commit</code> (preventing premature commits before DB writes); Step 2 pairs <code>cooperative-sticky</code> with <code>max.poll.records=50</code> inside <code>max.poll.interval.ms</code>; Step 3 applies events idempotently (<code>ON CONFLICT DO NOTHING</code>) and flushes bad schemas to the <code>orders.events.dlq</code> Dead Letter Queue; Step 4 synchronously commits <code>__consumer_offsets</code> only after all writes succeed.
                </li>
              </ul>
              <Callout kind="production" title="Static Membership (group.instance.id) for Stateful Consumers">
                During rolling Kubernetes restarts, setting a deterministic <code>group.instance.id</code> plus a
                tuned <code>session.timeout.ms</code> (e.g., 45 s) tells Kafka to hold the consumer’s partition
                assignment across quick pod restarts without triggering <em>any</em> rebalance at all!
              </Callout>
            </>
          ),
          terms: ['Log Compaction', 'Cooperative Sticky Rebalance'],
          references: [
            {
              label: 'KIP-848: The Next Generation of the Consumer Rebalance Protocol',
              authors: 'Apache Kafka Community',
              venue: 'Apache Kafka Improvement Proposals',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-queues-vs-logs',
          title: 'Diagnostic Check: Choosing Between Queues and Partitioned Logs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          takeaway:
            'Partitioned logs cap single-group parallelism at P and retain history for multi-team replay; point-to-point queues scale unordered workers dynamically and isolate per-group ordering via MessageGroupId.',
          visual: (
            <CheckQuestion
              scenario="An engineering org runs an order-events Kafka topic with 6 partitions. Team A deploys 12 consumers in group-billing to handle 30-second third-party PDF generation jobs, and Team B wants to add a brand-new fraud-analytics service that reads the last 48 hours of order events."
              prompt="What happens to Team A's 12 consumers today, and why does Kafka still fit Team B's requirement better than a standard SQS queue?"
              options={[
                {
                  id: 'a',
                  label: 'All 12 consumers share the 6 partitions via round-robin leases, and SQS deletes messages only after 14 days',
                  detail: 'Kafka behaves identically to a competing-consumer queue and SQS retains acknowledged messages for replay.',
                },
                {
                  id: 'b',
                  label: 'Kafka auto-splits the 6 partitions into 12 partitions on connect, and SQS supports offset rewinding',
                  detail: 'Brokers dynamically double partition counts whenever extra consumers join a group.',
                },
                {
                  id: 'c',
                  label: 'Consumers 7–12 read duplicate messages from Partition 0, and SQS cannot support multiple queues',
                  detail: 'Extra consumers duplicate work on the first partition to keep CPU utilization even.',
                },
                {
                  id: 'd',
                  label: '6 consumers in group-billing sit completely idle (max parallelism = P = 6), while Kafka retains events for Team B to replay from 48h ago',
                  detail: 'SQS deletes messages upon ack (blocking ad-hoc backfill), whereas Kafka serves independent consumer groups and time-travel offsets.',
                },
              ]}
              correctId="d"
              explanation="In Kafka's classic Consumer Group protocol, at most one consumer per group can own each partition—so 6 of Team A's 12 consumers sit idle unless P is increased (or KIP-932 Share Groups / an SQS work queue is used for slow 30s jobs). Meanwhile, Kafka's non-destructive append-only retention lets Team B spin up a new consumer group and seek to 48 hours ago, whereas SQS deletes messages once Team A acknowledges them."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Option-by-option breakdown:</strong>
              </p>
              <ul>
                <li>
                  <strong>Option D (Correct):</strong> Classic Kafka Consumer Groups enforce at most one consumer per partition per group, so <code>12 - 6 = 6</code> consumers in <code>group-billing</code> sit idle; meanwhile, Kafka’s non-destructive retention lets Team B create a new group and rewind to 48 hours ago.
                </li>
                <li>
                  <strong>Option A (Incorrect):</strong> Kafka does not round-robin individual messages across multiple consumers in a single group inside one partition (unless using KIP-932 Share Groups), and SQS deletes messages immediately upon <code>DeleteMessage</code>.
                </li>
                <li>
                  <strong>Option B (Incorrect):</strong> Kafka never auto-splits partitions when consumers join (doing so would break key-hash ordering), and SQS has no offset rewind.
                </li>
                <li>
                  <strong>Option C (Incorrect):</strong> Extra consumers sit idle rather than duplicating Partition 0, and SQS supports multiple queues via SNS fan-out—though not retroactive replay for a brand-new team.
                </li>
              </ul>
              <p>
                This exact tension—needing <strong>Kafka’s multi-group replay</strong> for events AND{' '}
                <strong>SQS-style per-message worker scaling</strong> for slow 30-second jobs—is why teams often consume
                from Kafka into an internal SQS work queue (or adopt Kafka KIP-932 Share Groups, covered in Section 5.2.2).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'poison-pills-dlq-backpressure',
      number: '5.1.3',
      title: 'Poison Pills, Dead Letter Queues (DLQs) & Backpressure Lag SLAs',
      depth: 'internals',
      summary:
        'Prevent Head-of-Line (HoL) blocking with bounded retries and Dead Letter Queues (DLQs), compute Log End Offset (LEO) lag and drain time SLAs, and diagnose Kafka poll-thread rebalance spirals.',
      prerequisites: ['Section 5.1.2 (Point-to-Point Queues vs. Partitioned Append-Only Logs)'],
      terms: [
        'Poison Pill',
        'Dead Letter Queue (DLQ)',
        'Head-of-Line (HoL) Blocking',
        'Consumer Lag',
        'Backpressure',
      ],
      slides: [
        {
          id: 'poison-pills-and-dlq-hygiene',
          title: 'Poison Pills, Head-of-Line (HoL) Blocking & Dead Letter Queue (DLQ) Hygiene',
          subtitle:
            'Why one malformed JavaScript Object Notation (JSON) message can freeze an entire partition—and how tiered retries + DLQs quarantine failures safely',
          tag: 'Internals · Failure Isolation',
          takeaway:
            'Never retry poison pills synchronously in-line; route transient errors to exponential-backoff retry queues and quarantine persistent failures to a DLQ after maxReceiveCount.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.9rem', borderColor: 'var(--warn-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                  Plain-English Vocabulary &amp; Small-Number Retry/Redrive Trace
                </div>
                <div className="lab-grid-2" style={{ gap: '0.6rem' }}>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.5, minWidth: 0 }}>
                    <li>
                      <strong>Poison Pill:</strong> A malformed or unprocessable message that deterministically crashes or fails every delivery attempt.
                    </li>
                    <li>
                      <strong>HoL (Head-of-Line Blocking):</strong> One stuck message at the front of an ordered queue/partition freezing every healthy message behind it.
                    </li>
                    <li>
                      <strong>DLQ (Dead Letter Queue):</strong> Isolated quarantine queue/topic holding failed messages after retries exhaust.
                    </li>
                    <li>
                      <strong>4xx:</strong> HTTP/client validation or schema errors (e.g., invalid JSON) that will never succeed on retry.
                    </li>
                  </ul>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.5, minWidth: 0 }}>
                    <li>
                      <strong>Jitter:</strong> Random timing spread added to retry backoff (e.g., <code>5s ± 2s</code>) so thousands of failed jobs do not wake up in one thundering herd.
                    </li>
                    <li>
                      <strong><code>maxReceiveCount</code>:</strong> Maximum delivery attempts (e.g., <code>3</code> or <code>5</code>) before the broker moves a message to the DLQ.
                    </li>
                    <li>
                      <strong>Redrive &amp; Tiny Trace:</strong> Replaying DLQ items after deploying a bug fix. Trace (<code>maxReceiveCount = 2</code>): <code>bad-msg</code> fails attempt <code>1</code> → retry <code>5s</code> → fails attempt <code>2</code> → quarantined to DLQ while <code>ok-2, ok-3</code> finish in <code>10 ms</code>; later redriven at <code>50 msg/s</code> after parser v2 ships.
                    </li>
                  </ul>
                </div>
              </div>
              <PoisonPillDlqPipelineSvg />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking the 4 stages of the Poison-Pill Isolation Pipeline:</strong>
              </p>
              <ol>
                <li>
                  <strong>Stage 1 (Primary Topic / Queue):</strong> Holds <code>[bad-msg] [ok-2] [ok-3]</code>. Because the worker hands failures off asynchronously instead of blocking, the primary offset advances cleanly.
                </li>
                <li>
                  <strong>Stage 2 (Primary Worker):</strong> Commits <code>ok-2</code> and <code>ok-3</code> to the DB immediately. When a <code>4xx</code>/schema error hits, it never calls <code>sleep()</code> inside the consumer loop—which would freeze the partition (HoL blocking) and risk poll timeouts.
                </li>
                <li>
                  <strong>Stage 3 (Healthy Sink) vs. Retry Tiers:</strong> Healthy traffic flows to Stage 3 with zero HoL blocking, while transient <code>5xx</code>/timeout errors route to separate delayed retry tiers (<code>5s → 30s → 5m + Jitter</code>).
                </li>
                <li>
                  <strong>Stage 4 (Dead Letter Queue Quarantine):</strong> Once <code>attempt &gt; maxReceiveCount</code> (e.g., <code>5</code>), the message moves to the DLQ alongside <code>trace_id</code>, exception details, and <code>schema_ver</code> for operator inspection and rate-limited redrive.
                </li>
              </ol>
              <Callout kind="pitfall" title="Redrive Storms: Never Dump 100,000 DLQ Messages Back at Peak Traffic">
                When operators fix a bug and blindly redrive a 100,000-message DLQ back into the primary topic at full
                speed, the sudden burst starves live traffic and triggers cascading timeouts. Always{' '}
                <strong>rate-limit redrives</strong> (e.g., 50 msg/s during off-peak), preserve{' '}
                <code>Idempotency-Key</code>s, and verify consumer lag headroom first.
              </Callout>
            </>
          ),
          terms: ['Poison Pill', 'Dead Letter Queue (DLQ)', 'Head-of-Line (HoL) Blocking'],
        },
        {
          id: 'backpressure-consumer-lag-slas',
          title: 'Backpressure, Consumer Lag Service Level Agreements (SLAs) & The max.poll.interval.ms Rebalance Spiral',
          subtitle:
            'Quantify Log End Offset (LEO) lag and drain time, contrast push vs. pull backpressure, and spot the #1 Kafka production outage pattern',
          tag: 'Internals · Sizing & Diagnostics',
          takeaway:
            'Alert on time-to-drain lag SLAs rather than raw message counts, and keep batch processing time strictly below max.poll.interval.ms to avoid rebalance death spirals.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--border-strong)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>On-Canvas Variable &amp; Control Legend:</strong>{' '}
                  <strong>Backpressure</strong> = mechanism where slow consumers signal or pace upstream senders so memory queues do not overflow;{' '}
                  <MathFormula tex="L_p(t)" /> = unread message backlog on partition <MathFormula tex="p" /> at time <MathFormula tex="t" />;{' '}
                  <MathFormula tex="L_0" /> = initial backlog size at start of recovery;{' '}
                  <MathFormula tex="\mu_{\text{drain}}" /> = total consumer processing rate (msg/s);{' '}
                  <MathFormula tex="\lambda_{\text{in}}" /> = producer arrival rate (msg/s);{' '}
                  <strong><code>acks=all</code></strong> = producer waits until all in-sync replicas write the batch;{' '}
                  <strong><code>linger.ms=5</code></strong> = producer waits up to 5 ms to coalesce records into a larger batch;{' '}
                  <strong>Long-Poll</strong> = SQS <code>ReceiveMessage</code> waiting up to 20 s for messages to arrive before returning empty.
                </div>
              </div>

              <Derivation
                title="Consumer Lag L(t) & Time-to-Drain SLA Derivation"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Consumer Lag Definition (Per Partition)',
                    tex: 'L_p(t) = \\text{LEO}_p(t) - \\text{CommittedOffset}_p(t), \\qquad L_{\\text{group}}(t) = \\sum_{p=0}^{P-1} L_p(t)',
                    note: 'LEO (Log End Offset) is the newest appended offset on the broker; CommittedOffset is the last durable checkpoint written by the consumer group.',
                  },
                  {
                    label: 'Drain Time Under Recovery (Drain Rate μ_drain > Arrival Rate λ_in)',
                    tex: '\\Delta t_{\\text{drain}} = \\frac{L_0}{\\mu_{\\text{drain}} - \\lambda_{\\text{in}}}',
                    note: 'Example: L₀ = 1,200,000 backlog messages, λ_in = 2,000 msg/s, scaled workers process μ_drain = 3,000 msg/s → Δt_drain = 1,200 s = 20 minutes to catch up.',
                  },
                  {
                    label: 'Why Lag Alerts Beat Central Processing Unit (CPU) Alerts (Time-Lag vs. Count-Lag)',
                    tex: '\\text{Estimated Lag Age} \\approx \\frac{L(t)}{\\lambda_{\\text{in}}} \\;\\; (\\text{seconds behind real time})',
                    note: 'A lag of 50,000 messages means 0.5 s delay at 100k msg/s, but an 8-hour Service Level Agreement (SLA) breach at 2 msg/s. Alert on lag age (seconds) + monotonically growing offset delta!',
                  },
                ]}
              />

              <MetricChart
                title="Queue vs. Partitioned Log Operational Profile (Typical Production Order-of-Magnitude)"
                defaultScale="log"
                items={[
                  {
                    label: 'Kafka Single-Cluster Throughput',
                    sublabel: 'Sequential segments + sendfile zero-copy',
                    value: 1000000,
                    displayValue: '1M+ msg/s',
                    tone: 'teal',
                  },
                  {
                    label: 'SQS Standard Throughput',
                    sublabel: 'Distributed shard pool (unlimited scale-out)',
                    value: 100000,
                    displayValue: '100k+ msg/s',
                    tone: 'accent',
                  },
                  {
                    label: 'SQS FIFO Throughput (Batching)',
                    sublabel: 'Ordered per MessageGroupId (high-throughput mode)',
                    value: 30000,
                    displayValue: '3,000–30k msg/s',
                    tone: 'purple',
                  },
                  {
                    label: 'Kafka End-to-End P99 Latency',
                    sublabel: 'acks=all + batching linger.ms=5',
                    value: 15,
                    displayValue: '5–25 ms',
                    tone: 'ok',
                  },
                  {
                    label: 'SQS Long-Poll P99 Latency',
                    sublabel: 'Distributed HTTP lease coordination',
                    value: 60,
                    displayValue: '20–80 ms',
                    tone: 'warn',
                  },
                ]}
                footnote="Illustrative production envelope: Kafka dominates sustained high-throughput streaming & replay; SQS shines for elastic job queues with zero cluster ops."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking the lag derivation &amp; throughput/latency controls:</strong>
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Lag Definition):</strong> Partition lag <MathFormula tex="L_p(t)" /> is the gap between broker <code>LEO</code> and the group’s <code>CommittedOffset</code>; total group lag sums across all <MathFormula tex="P" /> partitions.
                </li>
                <li>
                  <strong>Step 2 (Drain Time):</strong> Catch-up time equals backlog divided by <em>net</em> drain excess (<MathFormula tex="\mu_{\text{drain}} - \lambda_{\text{in}}" />)—so if <MathFormula tex="L_0 = 1.2\text{M}" />, <MathFormula tex="\lambda_{\text{in}} = 2{,}000\text{ /s}" />, and <MathFormula tex="\mu_{\text{drain}} = 3{,}000\text{ /s}" />, recovery still takes 20 minutes!
                </li>
                <li>
                  <strong>Step 3 (Time-Lag Alerts) &amp; MetricChart:</strong> Raw message counts mislead across low- vs. high-volume topics; alert on estimated lag age (<MathFormula tex="L(t)/\lambda_{\text{in}}" />). In the chart, Kafka trades explicit partition management (<code>acks=all + linger.ms=5</code>) for <code>1M+ msg/s</code> throughput and <code>5–25 ms</code> P99 latency, while SQS Long-Poll trades slightly higher <code>20–80 ms</code> coordination latency for zero cluster ops.
                </li>
              </ol>
              <p>
                <strong>Push vs. Pull Backpressure:</strong>
              </p>
              <ul>
                <li>
                  <strong>Pull-based (Kafka / SQS):</strong> Naturally backpressured! Consumers only call{' '}
                  <code>poll()</code> or <code>ReceiveMessage</code> when they have free threads/memory. If downstream
                  DB slows down, messages sit safely in the broker log instead of OOM-crashing workers.
                </li>
                <li>
                  <strong>Push-based (RabbitMQ / Reactive Streams):</strong> Brokers push messages continuously unless
                  bounded by a credit window—always set <code>basic.qos(prefetch_count=N)</code> (AMQP) or Reactive
                  Streams <code>request(n)</code> demand signaling so one fast broker never floods a slow worker’s heap.
                </li>
              </ul>
              <Callout kind="pitfall" title="The Kafka max.poll.interval.ms Rebalance Death Spiral">
                Kafka separates its <strong>background heartbeat thread</strong> (<code>session.timeout.ms</code>, e.g.,
                45 s) from the <strong>application poll loop</strong> (<code>max.poll.interval.ms</code>, default 5
                min). If a single batch of 500 records takes 6 minutes to process (e.g., downstream DB slows down), the
                heartbeat thread keeps pinging, <em>yet the coordinator kicks the worker out at 5:01</em>, triggers a
                rebalance, hands the exact same uncommitted batch to the next worker, which ALSO times out at 5:01—creating
                an infinite zero-progress rebalance storm! <strong>Fix:</strong> Lower <code>max.poll.records</code>{' '}
                (e.g., 50), raise <code>max.poll.interval.ms</code>, or offload slow work to bounded async worker pools /
                pause-resume partitions.
              </Callout>
            </>
          ),
          terms: ['Consumer Lag', 'Backpressure'],
          references: [
            {
              label: 'Designing Data-Intensive Applications (Ch. 11: Backpressure & Consumer Lag)',
              authors: 'Kleppmann, M.',
              venue: "O'Reilly Media",
              year: 2017,
            },
          ],
        },
        {
          id: 'check-dlq-and-rebalance-spiral',
          title: 'Diagnostic Check: Diagnosing Lag Spikes & Rebalance Death Spirals',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.3',
          takeaway:
            'Bound max.poll.records below max.poll.interval.ms, quarantine poison pills cleanly, and size drain capacity strictly above peak arrival rate.',
          visual: (
            <CheckQuestion
              scenario="A Kafka consumer group processes batches of 500 messages (max.poll.records = 500) with max.poll.interval.ms = 300,000 ms (5 min). A downstream payment API degrades from 100 ms to 800 ms per message, so a 500-message batch now takes 400 seconds. Consumer lag climbs vertically with zero committed offsets."
              prompt="What is happening inside the consumer group, and which fix restores forward progress immediately?"
              options={[
                {
                  id: 'a',
                  label: '400s batch time breaches max.poll.interval.ms (300s), triggering an infinite rebalance-and-reprocess loop; drop max.poll.records to 50 (40s/batch)',
                  detail: 'Smaller batches commit inside the 300s ceiling so workers stay in the group and advance offsets.',
                },
                {
                  id: 'b',
                  label: 'The background heartbeat thread stops sending pings during HTTP I/O; increase log compaction frequency to shrink segments',
                  detail: 'Compaction deletes older keys so poll() returns fewer messages per fetch.',
                },
                {
                  id: 'c',
                  label: 'Log End Offset (LEO) wraps around to zero when lag exceeds 300s; switch from Cooperative Sticky to Eager rebalance',
                  detail: 'Eager rebalance resets __consumer_offsets and clears stuck batches automatically.',
                },
                {
                  id: 'd',
                  label: 'Enable enable.auto.commit=True so offsets commit every 5s even before the 400s batch completes',
                  detail: 'Auto-committing uncommitted work prevents rebalance storms at zero durability cost.',
                },
              ]}
              correctId="a"
              explanation="Because 500 × 0.8s = 400s exceeds max.poll.interval.ms (300s), the broker evicts each worker before it ever calls poll() again or commits offsets—handing the exact same 500 messages to the surviving worker, which also times out at 300s! Reducing max.poll.records (e.g., to 50 → 40s/batch) keeps poll() cadence inside the ceiling while remaining durable (never use auto-commit for critical writes, as it commits unprocessed records on crash)."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Option-by-option breakdown:</strong>
              </p>
              <ul>
                <li>
                  <strong>Option A (Correct):</strong> <code>500 × 0.8s = 400s &gt; 300s</code> (<code>max.poll.interval.ms</code>). The background heartbeat keeps running, yet the coordinator evicts each worker at 300s before any offsets commit—causing an infinite zero-progress rebalance storm. Dropping <code>max.poll.records</code> to <code>50</code> shrinks batch duration to <code>40s</code>, keeping <code>poll()</code> safely inside the 300s ceiling.
                </li>
                <li>
                  <strong>Option B (Incorrect):</strong> The background heartbeat thread runs independently of HTTP I/O, and log compaction only deduplicates closed segments by key—it does not fix slow batch processing.
                </li>
                <li>
                  <strong>Option C (Incorrect):</strong> <code>LEO</code> never wraps to zero on lag, and Eager rebalancing worsens pauses without fixing the 400s batch duration.
                </li>
                <li>
                  <strong>Option D (Incorrect):</strong> Enabling <code>enable.auto.commit=True</code> silently commits unprocessed offsets after 5 seconds, causing permanent data loss if the worker crashes mid-batch.
                </li>
              </ul>
              <p>
                With queues, partitioned logs, DLQs, and backpressure SLAs solid, Topic 5.2 moves up one level of
                abstraction: orchestrating <strong>multi-service business workflows</strong> across crashes and partial
                failures using Sagas and Durable Execution.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
