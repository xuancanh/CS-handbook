import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { SchemaEvolutionIdempotencyLab } from './labs/SchemaEvolutionIdempotencyLab';

function OutboxCdcPipelineSvg() {
  return (
    <svg
      viewBox="0 0 840 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Transactional Outbox and Debezium Change Data Capture pipeline from ACID database commit through Write-Ahead Log and Kafka to an idempotent consumer"
    >
      <defs>
        <marker id="outbox-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="outbox-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Node 1: App + ACID DB */}
      <rect x="16" y="68" width="176" height="104" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="104" y="92" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        1. Single ACID Tx
      </text>
      <rect x="28" y="103" width="152" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="104" y="119" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        INSERT INTO orders
      </text>
      <rect x="28" y="133" width="152" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="104" y="149" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        INSERT outbox_events
      </text>

      {/* Node 2: WAL */}
      <rect x="238" y="68" width="152" height="104" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="314" y="94" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        2. Postgres WAL
      </text>
      <text x="314" y="114" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Logical Replication
      </text>
      <text x="314" y="132" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--teal)">
        pgoutput slot
      </text>
      <text x="314" y="154" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Zero DB polling load
      </text>

      {/* Node 3: Debezium + Kafka */}
      <rect x="436" y="68" width="170" height="104" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="521" y="94" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        3. Debezium → Kafka
      </text>
      <text x="521" y="114" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Outbox Event Router
      </text>
      <text x="521" y="132" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--purple)">
        Partition key: agg_id
      </text>
      <text x="521" y="154" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        At-least-once delivery
      </text>

      {/* Node 4: Idempotent Consumer */}
      <rect x="652" y="68" width="172" height="104" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="738" y="94" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        4. Consumer + Dedup
      </text>
      <rect x="664" y="105" width="148" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="738" y="121" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
        processed_events (PK)
      </text>
      <text x="738" y="149" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        ON CONFLICT DO NOTHING
      </text>

      {/* Connectors at y=120 */}
      <line x1="192" y1="120" x2="232" y2="120" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#outbox-arr-acc)" />
      <line x1="390" y1="120" x2="430" y2="120" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#outbox-arr-ok)" />
      <line x1="606" y1="120" x2="646" y2="120" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#outbox-arr-ok)" />

      {/* Edge-label pills routed ABOVE (y=36) and BELOW (y=184) connectors, completely clear of node boxes */}
      <rect x="148" y="34" width="134" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="215" y="48" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        fsync commit
      </text>

      <rect x="342" y="184" width="142" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="413" y="198" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        sub-10ms CDC tail
      </text>

      <rect x="556" y="34" width="144" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="628" y="48" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        event_id (UUID)
      </text>

      {/* Bottom Invariant Banner */}
      <rect x="16" y="220" width="808" height="34" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="420" y="241" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        No 2PC across DB &amp; Kafka needed: Atomic Outbox Commit + WAL CDC + Idempotent Consumer = Effectively-Once State
      </text>
    </svg>
  );
}

export const idempotencyOutboxAndWebhooksTopic: Topic = {
  id: 'idempotency-outbox-webhooks',
  number: '3.2',
  title: 'Idempotency State Machines, Transactional Outbox & Webhooks',
  summary:
    'Turn unreliable at-least-once network retries into safe side effects using Stripe-style Idempotency-Key leases, eliminate dual-write split-brain with Transactional Outbox + Debezium CDC, and harden outbound webhooks with HMAC signatures and Dead Letter Queues.',
  status: 'ready',
  sections: [
    {
      id: 'at-least-once-idempotency',
      number: '3.2.1',
      title: 'Network Ambiguity & Stripe-Style Idempotency-Key State Machines',
      depth: 'concept',
      summary:
        'See why ambiguous response timeouts make retries mandatory—and dangerous without an atomic Idempotency-Key lease, parameter-hash guard, and response cache.',
      prerequisites: ['Section 3.1.3 (Zero-Downtime Database Migrations: Expand–Contract DDL)'],
      terms: ['Idempotency', 'Idempotency-Key', 'Atomic Lease', 'Recovery Point'],
      slides: [
        {
          id: 'at-least-once-idempotency-problem',
          title: 'The Ambiguous Timeout Problem: Why Retries Cause Double Charges',
          subtitle:
            'A client cannot distinguish "request lost before server" from "server committed, Hypertext Transfer Protocol (HTTP) response lost on wire"',
          tag: 'Concept · Network Ambiguity',
          takeaway:
            'In asynchronous networks, client timeouts force at-least-once retries; without server-side Idempotency-Keys, non-idempotent POST endpoints execute side effects twice.',
          visual: (
            <SequenceDiagram
              title="Success Lost on the Wire: Why POST /v1/charges Needs an Idempotency-Key"
              actors={[
                { id: 'client', label: 'Mobile / API Client', sublabel: '2000 ms timeout' },
                { id: 'api', label: 'Payments API', sublabel: 'Stateless pod' },
                { id: 'db', label: 'ACID Ledger DB', sublabel: 'PostgreSQL' },
              ]}
              steps={[
                {
                  from: 'client',
                  to: 'api',
                  label: 'POST /v1/charges ($50)',
                  detail:
                    'Client generates a Universally Unique Identifier (UUID) once before the first attempt and sends header Idempotency-Key: k-9f3a.',
                },
                {
                  from: 'api',
                  to: 'db',
                  label: 'BEGIN; INSERT charge ($50); COMMIT',
                  detail:
                    'Atomicity, Consistency, Isolation, Durability (ACID) transaction commits the $50 charge cleanly inside the database.',
                  cost: '45 ms',
                },
                {
                  from: 'api',
                  to: 'client',
                  label: '200 OK {charge_id: ch_1}',
                  detail:
                    'Network packet drops or gateway resets TCP connection at 2001 ms—client sees SocketTimeoutException, NOT 200 OK!',
                  kind: 'fault',
                  cost: 'DROPPED',
                },
                {
                  from: 'client',
                  to: 'api',
                  label: 'RETRY POST /v1/charges (same key k-9f3a)',
                  detail:
                    'Without Idempotency-Key deduplication, the server creates a second $50 charge (ch_2). With an Idempotency-Key cache, it returns the exact cached 200 OK for ch_1!',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Hypertext Transfer Protocol (HTTP) defines <code>GET</code>, <code>PUT</code>, and <code>DELETE</code>{' '}
                as idempotent in specification, whereas <code>POST</code> (create payment, submit order) is{' '}
                <strong>not</strong> naturally idempotent. Yet every resilient client library implements automatic
                retries on <code>502/503/504</code> and socket timeouts.
              </p>
              <Callout kind="pitfall" title="Never Generate the Idempotency-Key Inside the Retry Loop">
                A classic client bug is calling <code>uuid.v4()</code> <em>inside</em> the retry function rather than
                once when the user clicks "Pay"—giving each retry a fresh key and silently bypassing server
                deduplication!
              </Callout>
            </>
          ),
          terms: ['Idempotency', 'Idempotency-Key'],
        },
        {
          id: 'stripe-idempotency-state-machine',
          title: 'Inside Stripe-Style Idempotency: Atomic Leases, Hash Guards & Replay',
          subtitle:
            'Tracing the database row state machine across concurrent retries, payload tampering, crashes, and completion',
          tag: 'Concept · State Machine',
          takeaway:
            'Back Idempotency-Keys with an ACID database unique constraint—storing request_hash, status (IN_PROGRESS | COMPLETED), recovery_point, and cached response—not a volatile best-effort Redis cache.',
          visual: (
            <StateTrace
              title="PostgreSQL idempotency_keys Row Lifecycle (Key = k-9f3a, User = u_42)"
              columns={['Column / State', 'Current Value', 'Transition']}
              steps={[
                {
                  label: '1. Atomic Lease Acquire',
                  status: 'normal',
                  summary:
                    'Req 1 runs INSERT INTO idempotency_keys ... ON CONFLICT DO NOTHING and wins the unique (user_id, key) lease.',
                  state: {
                    status: 'IN_PROGRESS',
                    request_hash: 'sha256(amount=50,cur=USD)',
                    recovery_point: 'STARTED',
                    response_code: 'NULL',
                    locked_at: '2026-12-25T23:00:01Z',
                  },
                },
                {
                  label: '2. Concurrent Retry (409)',
                  status: 'fault',
                  summary:
                    'Retry 2 arrives at t+2s while Req 1 is still calling Stripe/Visa. ON CONFLICT hits status=IN_PROGRESS → return 409 Conflict + Retry-After: 2.',
                  state: {
                    status: 'IN_PROGRESS (CONCURRENT GUARD)',
                    request_hash: 'sha256(amount=50,cur=USD)',
                    recovery_point: 'CHARGE_SUBMITTED',
                    response_code: '409 Conflict (ephemeral)',
                    locked_at: '2026-12-25T23:00:01Z',
                  },
                },
                {
                  label: '3. Tampered Body (422)',
                  status: 'fault',
                  summary:
                    'If a buggy client reuses k-9f3a with amount=999, stored request_hash != incoming hash → immediately reject 422 Unprocessable Entity.',
                  state: {
                    status: 'HASH_MISMATCH_REJECT',
                    request_hash: 'expected sha256(50) != sha256(999)',
                    recovery_point: 'UNCHANGED',
                    response_code: '422 Unprocessable Entity',
                    locked_at: '2026-12-25T23:00:01Z',
                  },
                },
                {
                  label: '4. Atomic Commit & Cache',
                  status: 'ok',
                  summary:
                    'Req 1 finishes and updates the row in the same ACID transaction as the local ledger write, caching status 200 and JSON body.',
                  state: {
                    status: 'COMPLETED',
                    request_hash: 'sha256(amount=50,cur=USD)',
                    recovery_point: 'FINISHED',
                    response_code: '200 OK {id: "ch_1"}',
                    locked_at: 'NULL (released)',
                  },
                },
                {
                  label: '5. Late Retry Replay',
                  status: 'ok',
                  summary:
                    'Retry 3 arrives hours later (within 24h Time-To-Live): reads COMPLETED row and returns cached 200 OK in O(1) without touching the card processor.',
                  state: {
                    status: 'COMPLETED (REPLAYED)',
                    request_hash: 'sha256(amount=50,cur=USD)',
                    recovery_point: 'FINISHED',
                    response_code: '200 OK {id: "ch_1"}',
                    locked_at: 'NULL (TTL 24h)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why Brandur Leach’s Stripe idempotency architecture emphasizes two production subtleties:
              </p>
              <ul>
                <li>
                  <strong>Do NOT hold one long DB transaction across external HTTP calls:</strong> Holding a PostgreSQL
                  transaction open while calling Visa/PayPal ties up DB connection pools and MVCC horizons for seconds!
                  Instead, acquire the <code>idempotency_keys</code> lease in a short 2 ms transaction, run the external
                  call, and advance <code>recovery_point</code> in short discrete transactions.
                </li>
                <li>
                  <strong>Stale lock reaper (<code>locked_at</code>):</strong> If the worker pod holding{' '}
                  <code>IN_PROGRESS</code> gets OOM-killed mid-flight, <code>locked_at</code> expires after e.g. 60 s so
                  a subsequent retry can safely reclaim the lease and resume from <code>recovery_point</code>.
                </li>
              </ul>
            </>
          ),
          terms: ['Atomic Lease', 'Recovery Point'],
          references: [
            {
              label: 'Designing Robust and Predictable APIs with Idempotency',
              authors: 'Leach, B.',
              venue: 'Stripe Engineering Blog',
              year: 2017,
            },
          ],
        },
      ],
    },
    {
      id: 'dual-write-outbox-cdc',
      number: '3.2.2',
      title: 'Dual-Write Failures, Transactional Outbox & Debezium CDC',
      depth: 'mechanism',
      summary:
        'Eliminate split-brain between relational databases and message brokers using single-transaction Outbox writes, Write-Ahead Log (WAL) Change Data Capture (CDC), and consumer-side deduplication.',
      prerequisites: ['Section 3.2.1 (Idempotency-Keys)'],
      terms: [
        'Dual-Write Problem',
        'Transactional Outbox',
        'Change Data Capture (CDC)',
        'Write-Ahead Log (WAL)',
      ],
      slides: [
        {
          id: 'dual-write-race-hazard',
          title: 'The Dual-Write Trap: Why DB + Kafka Cannot Be Atomic Without an Outbox',
          subtitle:
            'Commit-then-publish loses events on crash; publish-then-commit leaks phantom events on rollback; Two-Phase Commit (2PC) kills throughput',
          tag: 'Mechanism · Split-Brain Hazard',
          takeaway:
            'Updating two independent storage systems (PostgreSQL + Kafka) sequentially always has a crash/reorder window—and cross-system Two-Phase Commit (2PC) couples availability to both coordinators.',
          visual: (
            <SequenceDiagram
              title="Two Symmetric Failure Modes of Naive Dual-Write (Orders DB + Kafka)"
              actors={[
                { id: 'app', label: 'Order Service', sublabel: 'Application pod' },
                { id: 'pg', label: 'PostgreSQL', sublabel: 'OLTP primary' },
                { id: 'kafka', label: 'Kafka Broker', sublabel: 'Event log' },
              ]}
              steps={[
                {
                  from: 'app',
                  to: 'pg',
                  label: 'Case A: COMMIT order #881',
                  detail:
                    'Order #881 is durably committed to PostgreSQL Online Transaction Processing (OLTP) storage.',
                },
                {
                  from: 'app',
                  to: 'kafka',
                  label: 'Case A: Pod OOM / Network timeout BEFORE Kafka ack',
                  detail:
                    'SILENT LOST EVENT: The order exists in Postgres, yet billing/fulfillment never learns about #881!',
                  kind: 'fault',
                },
                {
                  from: 'app',
                  to: 'kafka',
                  label: 'Case B (Reversed): Publish OrderCreated #882 first',
                  detail:
                    'An engineer reverses the order: publish to Kafka inside the DB transaction before COMMIT.',
                },
                {
                  from: 'app',
                  to: 'pg',
                  label: 'Case B: DB COMMIT fails (serialization conflict / deadlock)',
                  detail:
                    'PHANTOM EVENT: Downstream warehouse ships item #882 even though the DB rolled back the order!',
                  kind: 'fault',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why not just run XA / <strong>Two-Phase Commit (2PC)</strong> across PostgreSQL and Kafka? First, Kafka
                does not participate in XA 2PC with external relational databases; second, even where XA exists, blocking
                2PC holds database locks across network round-trips to an external broker—halving tail availability and
                stalling whenever the coordinator pauses.
              </p>
            </>
          ),
          terms: ['Dual-Write Problem'],
          references: [
            {
              label: 'Microservices Patterns (Ch. 3: Transactional Outbox)',
              authors: 'Richardson, C.',
              venue: 'Manning Publications',
              year: 2018,
            },
          ],
        },
        {
          id: 'transactional-outbox-debezium-cdc',
          title: 'Transactional Outbox + Debezium Change Data Capture (CDC): Single-WAL Atomicity',
          subtitle:
            'Turning the database’s own Write-Ahead Log (WAL) into a durable, zero-polling event stream',
          tag: 'Mechanism · Outbox + CDC',
          fragments: 2,
          takeaway:
            'Write domain rows and outbox_events in one ACID transaction, stream commits via Debezium Change Data Capture (CDC) from the Write-Ahead Log (WAL), and deduplicate at consumers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <OutboxCdcPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why WAL-Tailing CDC Beats Polling</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Polling <code>SELECT ... FOR UPDATE SKIP LOCKED</code> every 100 ms burns Primary CPU, creates
                      table bloat from frequent <code>DELETE</code>s, and adds latency. <strong>Debezium CDC</strong>{' '}
                      streams PostgreSQL’s <code>pgoutput</code> replication slot directly from sequential{' '}
                      <strong>Write-Ahead Log (WAL)</strong> bytes with sub-10 ms lag.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Consumers MUST Still Deduplicate
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If Debezium publishes event <code>e_77</code> to Kafka and crashes <em>before</em> flushing its
                      WAL Log Sequence Number (LSN) offset, it replays <code>e_77</code> upon restart. Outbox + CDC is{' '}
                      <strong>at-least-once</strong>—consumer <code>processed_events</code> closes the loop to{' '}
                      <strong>effectively-once</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a neat storage optimization for high-throughput PostgreSQL outboxes: because Debezium captures
                the <code>INSERT</code> directly from the WAL stream, the application (or a partitioned cleanup job) can
                even delete or partition-drop old <code>outbox_events</code> rows without blocking Debezium—or truncate
                daily time-range partitions cleanly without causing vacuum bloat!
              </p>
            </>
          ),
          terms: ['Transactional Outbox', 'Change Data Capture (CDC)', 'Write-Ahead Log (WAL)'],
          references: [
            {
              label: 'Designing Data-Driven Applications (Ch. 11: Stream Processing & CDC)',
              authors: 'Kleppmann, M.',
              venue: 'O’Reilly Media',
              year: 2017,
            },
            {
              label: 'Debezium Outbox Event Router Architecture',
              authors: 'Debezium / Red Hat',
              venue: 'debezium.io Documentation',
              year: 2024,
            },
          ],
        },
        {
          id: 'outbox-atomic-sql-walkthrough',
          title: 'End-to-End SQL: Atomic Outbox Producer + Idempotent Consumer',
          subtitle:
            'Combining Idempotency-Keys, domain mutation, Outbox insertion, and consumer deduplication in ACID SQL',
          tag: 'Mechanism · SQL Pattern',
          takeaway:
            'Producer atomically writes domain + outbox_events + idempotency_keys; Consumer atomically inserts processed_events(event_id) ON CONFLICT DO NOTHING before applying state changes.',
          visual: (
            <CodeWalkthrough
              title="Producer Outbox Transaction + Consumer Idempotent Deduplication"
              filename="outbox_and_consumer.sql"
              language="sql"
              code={`-- PRODUCER: Single ACID transaction (no external broker RPC inside!)
BEGIN;
  INSERT INTO orders (order_id, user_id, total_cents)
  VALUES ($1, $2, $3);

  INSERT INTO outbox_events (event_id, aggregate_id, event_type, payload)
  VALUES ($4, $1, 'OrderCreated', $5);

  UPDATE idempotency_keys
  SET status = 'COMPLETED', response_code = 201, response_body = $6
  WHERE user_id = $2 AND idem_key = $7;
COMMIT;

-- CONSUMER: At-least-once safe handler (atomic PostgreSQL inbox CTE)
BEGIN;
  WITH dedup AS (
    INSERT INTO processed_events (event_id) VALUES ($event_id)
    ON CONFLICT (event_id) DO NOTHING
    RETURNING 1
  )
  UPDATE inventory AS inv
  SET reserved = inv.reserved + $qty
  FROM dedup
  WHERE inv.sku = $sku;
COMMIT;`}
              steps={[
                {
                  title: '1. Atomic Domain + Outbox + Idempotency Commit',
                  lines: [1, 2, 3, 4, 6, 7, 9, 10, 11, 12],
                  tag: 'Producer ACID',
                  explanation:
                    'All three writes share one local PostgreSQL WAL commit: either the order, outbox event, and cached HTTP response all exist, or none do. No external Kafka I/O occurs inside this transaction.',
                },
                {
                  title: '2. Partitioning Key = aggregate_id',
                  lines: [6, 7],
                  tag: 'Ordering',
                  explanation:
                    'Debezium routes outbox_events to Kafka using aggregate_id ($1 = order_id) as the partition key, preserving per-order causal ordering (OrderCreated before OrderCancelled).',
                },
                {
                  title: '3. Atomic Consumer Deduplication CTE',
                  lines: [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
                  tag: 'Consumer Inbox',
                  explanation:
                    'Wrapping INSERT ... ON CONFLICT DO NOTHING RETURNING 1 inside a WITH dedup Common Table Expression (CTE) ensures duplicate Kafka/CDC deliveries yield 0 rows in dedup—so UPDATE inventory ... FROM dedup is a guaranteed no-op even if executed verbatim!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the <strong>Transactional Outbox</strong> (producer side) and the{' '}
                <strong>Transactional Inbox / Deduplication Table</strong> (consumer side) mirror each other: both
                piggyback on local single-database ACID guarantees so neither side ever needs distributed 2PC!
              </p>
            </>
          ),
        },
        {
          id: 'check-outbox-idempotency',
          title: 'Diagnostic Check: Idempotency Leases & Transactional Outbox CDC',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.2',
          takeaway:
            'In-flight duplicate retries must receive 409 Conflict rather than launching concurrent work, and Outbox + Debezium CDC still requires consumer-side deduplication for at-least-once restarts.',
          visual: (
            <CheckQuestion
              scenario="An order pipeline uses Postgres Idempotency-Keys + Transactional Outbox + Debezium CDC -> Kafka -> Billing Consumer. (1) A client retries POST /orders while Request 1 is still IN_PROGRESS. (2) Later, Debezium crashes after publishing OrderCreated to Kafka but before checkpointing its WAL offset."
              prompt="How must the API and Billing Consumer handle (1) the concurrent retry and (2) Debezium's restart replay?"
              options={[
                {
                  id: 'a',
                  label: 'API executes Request 2 in parallel; Billing relies on Kafka ordering to drop replays',
                  detail: 'Concurrent requests race harmlessly while partition keys delete duplicate events.',
                },
                {
                  id: 'b',
                  label: 'API caches 200 OK before COMMIT; Billing uses XA Two-Phase Commit with Kafka',
                  detail: 'Pre-caching avoids 409 errors and 2PC prevents Debezium from ever replaying WAL.',
                },
                {
                  id: 'c',
                  label: 'API returns 422 mismatch immediately; Billing polls outbox_events via SELECT',
                  detail: 'Concurrent keys trigger payload errors and consumers query producer DB directly.',
                },
                {
                  id: 'd',
                  label: 'API returns 409 Conflict while IN_PROGRESS; Billing dedupes event_id in DB',
                  detail: 'Active leases block concurrent runs and ON CONFLICT skips replayed CDC events.',
                },
              ]}
              correctId="d"
              explanation="When an Idempotency-Key row is still IN_PROGRESS, concurrent retries must be rejected with 409 Conflict (+ Retry-After) so two workers never execute the same side effect concurrently. Meanwhile, Debezium CDC provides at-least-once delivery (crashing before WAL offset checkpoint causes replay on restart), so Billing must atomically record event_id in a processed_events table (INSERT ... ON CONFLICT DO NOTHING) inside its own DB transaction."
            />
          ),
          notes: (
            <>
              <p>
                Option D enforces the two core invariants of Section 3.2: <strong>mutual exclusion on in-flight leases</strong>{' '}
                (409 Conflict) and <strong>idempotent consumers</strong> behind at-least-once Outbox + CDC streams.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'webhooks-hmac-dlq-and-lab',
      number: '3.2.3',
      title: 'Resilient Webhooks, HMAC Security, DLQs & Interactive Lab',
      depth: 'sota',
      summary:
        'Secure outbound webhooks against spoofing and replay attacks using timestamped HMAC-SHA256 signatures, isolate poison pills with exponential backoff and Dead Letter Queues (DLQs), survey 2024–2026 SOTA tooling, and validate everything in the interactive POE lab.',
      prerequisites: ['Section 3.1.3 (Expand–Contract DDL)', 'Section 3.2.2 (Outbox + CDC)'],
      terms: [
        'Hash-based Message Authentication Code (HMAC)',
        'Dead Letter Queue (DLQ)',
        'Replay Attack Window',
        'Durable Execution',
      ],
      slides: [
        {
          id: 'webhooks-hmac-replay-dlq',
          title: 'Hardening Webhooks: Timestamped HMAC-SHA256, Jitter Backoff & Dead Letter Queues (DLQs)',
          subtitle:
            'Authenticating raw payload bytes with Hash-based Message Authentication Code (HMAC) + Secure Hash Algorithm 256-bit (SHA-256), stopping replays, and isolating poison pills',
          tag: 'SOTA · Webhook Delivery',
          takeaway:
            'Sign f"{timestamp}.{raw_body}" with HMAC-SHA256, verify with constant-time compare_digest inside a bounded timestamp window, retry with exponential backoff + jitter, and quarantine poison pills to a Dead Letter Queue (DLQ).',
          visual: (
            <CodeWalkthrough
              title="Production Webhook Verifier & Replay-Protected Signature Check"
              filename="verify_webhook.py"
              language="python"
              code={`import hmac, hashlib, time

def verify_webhook(secret: bytes, header_ts: int, sig_hex: str, raw_body: bytes) -> bool:
    # 1. Reject stale/future timestamps (5-minute replay window)
    if abs(time.time() - header_ts) > 300:
        return False

    # 2. Compute HMAC-SHA256 over "{timestamp}.{exact_raw_bytes}"
    signed_payload = f"{header_ts}.".encode("utf-8") + raw_body
    expected = hmac.new(secret, signed_payload, hashlib.sha256).hexdigest()

    # 3. Normalize hex case + constant-time comparison blocks timing-oracle guessing
    return hmac.compare_digest(expected, sig_hex.lower())`}
              steps={[
                {
                  title: '1. Enforce Bounded Replay Window',
                  lines: [4, 5, 6],
                  tag: 'Anti-Replay',
                  explanation:
                    'Without signing the timestamp inside the message, an attacker who captures one valid webhook over a compromised proxy could replay the exact HTTP POST forever. Rejecting timestamps > 300 s old bounds replay exposure.',
                },
                {
                  title: '2. Sign Exact Raw Bytes (Never Re-Serialized JSON)',
                  lines: [8, 9, 10],
                  tag: 'RFC 2104 HMAC',
                  explanation:
                    'Hash-based Message Authentication Code with Secure Hash Algorithm 256-bit (HMAC-SHA256) binds timestamp and raw_body together. Re-serializing parsed JSON alters whitespace/key order and breaks signature verification!',
                },
                {
                  title: '3. Constant-Time Equality Check',
                  lines: [12, 13],
                  tag: 'Timing Safety',
                  explanation:
                    'Standard == short-circuits on the first mismatched byte, leaking signature prefixes over microsecond timing side-channels. hmac.compare_digest scans all 64 hex bytes in constant time.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                On the <strong>sender</strong> side, outbound webhook delivery faces two operational hazards:
              </p>
              <ul>
                <li>
                  <strong>Poison pills blocking healthy tenants:</strong> If Tenant A’s endpoint returns{' '}
                  <code>500</code> or hangs for 30 s, retrying it inline on shared worker queues starves Tenant B’s
                  webhooks. Route failures to an exponential backoff + full-jitter retry queue (e.g., 5s → 30s → 5m →
                  1h), enforce strict per-tenant concurrency caps + 5 s connect/read timeouts, and after N attempts move
                  the payload to a <strong>Dead Letter Queue (DLQ)</strong> with redrive/replay tooling.
                </li>
                <li>
                  <strong>Dual-secret key rotation:</strong> When rotating webhook secrets, sign with both{' '}
                  <code>v1_old</code> and <code>v1_new</code> during a 24-hour overlap window so receivers can verify
                  either signature before retiring the old key.
                </li>
              </ul>
            </>
          ),
          terms: [
            'Hash-based Message Authentication Code (HMAC)',
            'Dead Letter Queue (DLQ)',
            'Replay Attack Window',
          ],
          references: [
            {
              label: 'HMAC: Keyed-Hashing for Message Authentication',
              authors: 'Krawczyk, H., Bellare, M., & Canetti, R.',
              venue: 'IETF RFC 2104',
              year: 1997,
            },
          ],
        },
        {
          id: 'sota-contract-testing-durable-execution',
          title: 'State of the Art (2024–2026): Schema Registries, Online DDL & Durable Execution',
          subtitle:
            'How modern platforms automate contract checks, shadow-table migrations, and multi-step idempotent workflows',
          tag: 'SOTA · Modern Platform Stack',
          fragments: 3,
          takeaway:
            'Production teams replace manual review with automated Buf/Schema-Registry breaking-change gates, shadow-table online DDL (gh-ost/Vitess), and Durable Execution engines (Temporal/Restate).',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Automated Compatibility Gates</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Tools like <strong>Buf</strong> (<code>buf breaking</code>) for Protobuf/gRPC and{' '}
                    <strong>Confluent Schema Registry</strong> for Avro/Protobuf reject Continuous Integration (CI)
                    pull requests that reuse tags, drop required fields, or violate Backward/Full compatibility rules
                    before merge.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Shadow-Table Online DDL
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    At multi-terabyte scale, <strong>Vitess VReplication</strong> and <strong>gh-ost</strong> create an
                    empty shadow table with the new schema, stream binlog changes while throttling by replica lag, and
                    perform a sub-second atomic table rename cutover.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. Durable Execution Engines
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Instead of hand-coding <code>recovery_point</code> tables and cron reapers for multi-step sagas,{' '}
                    <strong>Temporal</strong> and <strong>Restate</strong> persist every activity outcome in an
                    append-only event log—giving workflows native idempotency and crash-safe deterministic replay.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how every SOTA tool here directly automates a Chapter 3 failure mode:
              </p>
              <ul>
                <li>
                  <strong>Buf / Schema Registry:</strong> Eliminates human error in Section 3.1.2 compatibility checks.
                </li>
                <li>
                  <strong>Vitess VReplication / gh-ost:</strong> Automates Section 3.1.3 Expand–Contract + throttled
                  backfill at petabyte scale.
                </li>
                <li>
                  <strong>Temporal / Restate:</strong> Turns Section 3.2.1–3.2.2 idempotency leases, timers, retries,
                  and saga recovery points into first-class runtime primitives.
                </li>
              </ul>
            </>
          ),
          terms: ['Durable Execution'],
        },
        {
          id: 'lab-schema-evolution-idempotency',
          title: 'Interactive Lab: Expand–Contract DDL & Idempotent Outbox Simulator',
          subtitle:
            'Predict → Observe → Explain across rolling schema deployments, concurrent retry races, and Debezium CDC',
          tag: 'Interactive Lab · POE',
          takeaway:
            'Validate every schema change under overlapping v1/v2 traffic and verify that Idempotency-Key leases + Transactional Outbox CDC preserve exactly-once effective state.',
          visual: <SchemaEvolutionIdempotencyLab />,
          notes: (
            <>
              <p>
                Run all four presets in <strong>Predict → Observe → Explain (POE)</strong> order:
              </p>
              <ol>
                <li>
                  <strong>Expand–Contract (Safe):</strong> Watch both <code>App v1</code> and <code>App v2</code> stay
                  green across all four phases with zero <code>ACCESS EXCLUSIVE</code> stalls.
                </li>
                <li>
                  <strong>Unsafe Single-Step DDL:</strong> Observe the unresolvable v1/v2 skew deadlock and lock pileup.
                </li>
                <li>
                  <strong>Idempotency-Key Retry Race:</strong> Step through concurrent <code>409 Conflict</code> lease
                  protection followed by post-commit cached <code>200 OK</code> replay.
                </li>
                <li>
                  <strong>Dual-Write vs. Outbox CDC:</strong> Toggle the crash simulation to contrast silent lost
                  events against WAL-backed Debezium CDC + consumer deduplication.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-webhooks-dlq-evolution',
          title: 'Diagnostic Check: Webhook Security, Poison Pills & Safe Cutover',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.3',
          takeaway:
            'Verify webhook HMAC signatures over raw timestamped bytes with constant-time compare, isolate failing tenants via per-tenant backoff + DLQs, and never contract columns until v1 drains.',
          visual: (
            <CheckQuestion
              scenario="A payments webhook receiver parses JSON into a dictionary, re-dumps it with sorted keys, and checks HMAC-SHA256 using `==` without checking the timestamp header. Meanwhile, the sender retries failing endpoints synchronously on the main dispatch queue."
              prompt="Which failure mode combination exposes this webhook pipeline to both cryptographic breaks and fleet-wide outages?"
              options={[
                {
                  id: 'a',
                  label: 'Re-serialized JSON breaks HMAC + missing timestamp enables replays + no DLQ causes head-of-line blocking',
                  detail: 'Whitespace changes alter digests, stale requests replay, and slow endpoints starve other tenants.',
                },
                {
                  id: 'b',
                  label: 'Sorted-key JSON prevents replay attacks + == check uses constant time + synchronous retries bound tail lag',
                  detail: 'Canonical JSON keeps byte layout identical and inline loops isolate broken tenant URLs.',
                },
                {
                  id: 'c',
                  label: 'HMAC requires 2PC locks + JSON parsing leaks private keys + DLQs silently drop 200 OK responses',
                  detail: 'Verification must lock the database row and dead-letter queues discard successful deliveries.',
                },
                {
                  id: 'd',
                  label: 'Protobuf tags fail JSON checks + timestamp windows reject dual keys + jitter causes split-brain writes',
                  detail: 'Wire format mismatches break REST signatures and randomized backoff duplicates outbox rows.',
                },
              ]}
              correctId="a"
              explanation="Signing and verifying must run on the exact raw HTTP body bytes prefixed with the timestamp (e.g., `t.raw_body`) using `hmac.compare_digest` inside a bounded window (e.g., 5 min)—otherwise re-dumping JSON changes bytes, `==` leaks timing information, and attackers can replay old payloads forever. On the sender side, synchronously retrying broken endpoints on shared queues blocks healthy tenants until failures are isolated with exponential backoff + jitter, concurrency caps, and Dead Letter Queues (DLQs)."
            />
          ),
          notes: (
            <>
              <p>
                With Chapter 3 complete, you now have the full toolkit for designing decoupled domain boundaries,
                zero-downtime APIs and database migrations, and crash-safe idempotent event pipelines—preparing directly
                for <strong>Chapter 4 (Caching, Sharding &amp; Multi-Region Active-Active)</strong>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
