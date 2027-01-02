import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, SequenceDiagram } from '@/primitives';

function AggregateBoundarySvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="DDD tactical building blocks showing Order aggregate root guarding OrderLines, Money value object, OrderRepository, and OrderPlaced domain event"
    >
      {/* Aggregate boundary */}
      <rect x="20" y="18" width="380" height="178" rx="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" strokeDasharray="6 4" />
      <text x="210" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Aggregate Consistency Boundary (1 ACID Tx)
      </text>

      <rect x="40" y="54" width="160" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="120" y="79" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Order (Root)</text>
      <text x="120" y="97" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">Entity · id + version</text>

      <rect x="224" y="54" width="156" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="302" y="79" textAnchor="middle" fontSize="11.5" fontWeight="650" fill="var(--text)">OrderLine[]</text>
      <text x="302" y="97" textAnchor="middle" fontSize="10" fill="var(--text-muted)">private child entities</text>

      <rect x="40" y="126" width="160" height="54" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="120" y="149" textAnchor="middle" fontSize="11.5" fontWeight="650" fill="var(--accent)">Money (VO)</text>
      <text x="120" y="166" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">immutable · value eq</text>

      <rect x="224" y="126" width="156" height="54" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="302" y="149" textAnchor="middle" fontSize="11.5" fontWeight="650" fill="var(--purple)">customerId: UUID</text>
      <text x="302" y="166" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">ID ref only (not object!)</text>

      {/* Repository */}
      <rect x="444" y="24" width="150" height="72" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="519" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">OrderRepository</text>
      <text x="519" y="74" textAnchor="middle" fontSize="10" fill="var(--text-muted)">get(id) / save(order)</text>

      {/* Domain Event + Outbox */}
      <rect x="444" y="118" width="316" height="72" rx="9" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="602" y="148" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">Outbox &rarr; Domain Event: OrderPlaced</text>
      <text x="602" y="168" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Committed atomically with Order row (no dual-write!)</text>

      {/* External Aggregate */}
      <rect x="618" y="24" width="142" height="72" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="689" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Customer</text>
      <text x="689" y="74" textAnchor="middle" fontSize="10" fill="var(--text-muted)">separate aggregate</text>

      <line x1="400" y1="62" x2="444" y2="62" stroke="var(--accent)" strokeWidth="2" />
      <line x1="400" y1="152" x2="444" y2="152" stroke="var(--teal)" strokeWidth="2" strokeDasharray="5 3" />
    </svg>
  );
}

export const tacticalDddAggregatesTopic: Topic = {
  id: 'tactical-ddd-aggregates',
  number: '6.1',
  title: 'Tactical DDD: Aggregates, Repositories & Domain Events',
  summary:
    'Protecting business invariants inside small transactional consistency boundaries, avoiding leaky DAOs, and guaranteeing atomic event publishing via the Transactional Outbox.',
  status: 'ready',
  sections: [
    {
      id: 'entities-vo-aggregates',
      number: '6.1.1',
      title: 'Entities, Value Objects & Aggregates as Consistency Boundaries',
      depth: 'concept',
      summary:
        'Why Vaughn Vernon’s four aggregate rules prevent contention meltdowns and lost invariants.',
      terms: ['Entity', 'Value Object', 'Aggregate Root', 'Consistency Boundary', 'Optimistic Concurrency'],
      slides: [
        {
          id: 'ddd-tactical-primer',
          title: 'Why Databases Alone Cannot Protect Business Rules (Primer)',
          subtitle: 'The four tactical building blocks in plain English',
          tag: 'Vocabulary',
          fragments: 2,
          takeaway: 'An Aggregate is NOT a giant object graph — it is the smallest cluster of objects that must change together atomically.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Callout kind="pitfall" title="The Naive Graph Trap">
                New teams load <code>Customer &rarr; Orders[] &rarr; Items[] &rarr; Product &rarr; Warehouse</code> as
                one giant ORM object graph. One user adding a promo code locks the entire customer history and hits
                optimistic-lock conflicts against concurrent checkouts.
              </Callout>
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.65rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Entity</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Defined by a persistent <strong>identity</strong> (ID), even when its fields change over time (e.g., an <code>Order</code>).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Value Object (VO)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Immutable and defined purely by its <strong>attributes</strong> (e.g., <code>Money(10, USD)</code> equals any other <code>Money(10, USD)</code>).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Aggregate Root</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      The single gatekeeper entity inside an aggregate. External code may only call methods on the root so invariants cannot be bypassed.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Domain Event</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      An immutable past-tense fact that already happened (<code>OrderPlaced</code>, <code>PaymentCaptured</code>).
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Vernon&rsquo;s 4 Rules:</strong> (1) Model <em>true invariants</em> inside one boundary.
                  (2) Design <strong>small</strong> aggregates. (3) Reference other aggregates by <strong>ID only</strong>.
                  (4) Use <strong>eventual consistency</strong> (events) across aggregate boundaries.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Domain-Driven Design (DDD) splits cleanly into two halves: <strong>Tactical DDD</strong> (how you code
                one service&rsquo;s core model) and <strong>Strategic DDD</strong> (how multiple teams divide a big
                business into bounded contexts).
              </p>
              <p>
                The single most misunderstood idea in Tactical DDD is the <strong>Aggregate</strong>. Think of it as a{' '}
                <em>transactional consistency bubble</em>: if your business rule says &ldquo;<code>order.total</code>{' '}
                must ALWAYS equal the sum of its line items, and an order cannot exceed $10,000 without approval,&rdquo;
                then <code>Order</code> and <code>OrderLine</code> belong in the same bubble so one database transaction
                enforces that rule atomically. By contrast, a customer&rsquo;s shipping address or global warehouse
                stock can live in separate bubbles linked by ID.
              </p>
            </div>
          ),
        },
        {
          id: 'aggregate-boundary-diagram',
          title: 'Visualizing an Order Aggregate, Repository & Outbox',
          subtitle: 'One gatekeeper, one transaction, ID-only links outward',
          tag: 'Diagram',
          visual: <AggregateBoundarySvg />,
          notes: (
            <div>
              <p>
                Follow the arrows from left to right:
              </p>
              <ul>
                <li>
                  <strong>Green dashed box (Aggregate):</strong> Only <code>Order</code> exposes public mutators like{' '}
                  <code>addLine(sku, price, qty)</code>. Outside callers cannot grab a mutable <code>OrderLine</code>{' '}
                  list and silently corrupt <code>order.total</code>.
                </li>
                <li>
                  <strong>Purple box (<code>customerId</code>):</strong> Instead of embedding a full{' '}
                  <code>Customer</code> object (which tempts transactions to lock two aggregates), store only its ID.
                </li>
                <li>
                  <strong>Blue box (<code>OrderRepository</code>):</strong> Looks like an in-memory collection of{' '}
                  <em>aggregate roots only</em> — never create an <code>OrderLineRepository</code>!
                </li>
                <li>
                  <strong>Teal box (Outbox):</strong> <code>OrderPlaced</code> is written into an{' '}
                  <code>outbox</code> table in the <em>exact same SQL commit</em> as the <code>orders</code> row,
                  eliminating lost-event crashes.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'aggregate-worked-code',
          title: 'Worked Example: Invariant-Guarding Order Aggregate & Optimistic Locking',
          subtitle: 'How one method prevents both negative quantities and silent total drift',
          tag: 'Worked Example',
          visual: (
            <CodeWalkthrough
              title="Order Aggregate Root with Versioned Save"
              filename="order_aggregate.py"
              language="python"
              code={`@dataclass(frozen=True)
class Money:
    cents: int
    currency: str = "USD"
    def __add__(self, other: "Money") -> "Money":
        if self.currency != other.currency:
            raise ValueError("currency mismatch")
        return Money(self.cents + other.cents, self.currency)

class Order:
    def __init__(self, order_id: str, customer_id: str, version: int = 0):
        self.id, self.customer_id, self.version = order_id, customer_id, version
        self._lines: list[tuple[str, int, Money]] = []
        self._events: list[dict] = []

    def add_line(self, sku: str, qty: int, unit_price: Money) -> None:
        if qty <= 0:
            raise ValueError("quantity must be positive")
        self._lines.append((sku, qty, unit_price))

    def place(self) -> None:
        if not self._lines:
            raise ValueError("cannot place an empty order")
        total = sum((Money(p.cents * q, p.currency) for _, q, p in self._lines), Money(0))
        self._events.append({"type": "OrderPlaced", "order_id": self.id, "total_cents": total.cents})`}
              steps={[
                {
                  title: '1. Immutable Value Object protects currency invariant',
                  lines: [1, 2, 3, 4, 5, 6, 7, 8],
                  explanation:
                    'frozen=True ensures two Money instances compare by value and cannot be silently mutated; adding USD + EUR throws immediately.',
                },
                {
                  title: '2. Private collections force every mutation through the root',
                  lines: [10, 11, 12, 13, 14, 16, 17, 18, 19],
                  explanation:
                    'Callers cannot bypass qty <= 0 because _lines is encapsulated inside Order.',
                },
                {
                  title: '3. Domain event recorded without performing network I/O',
                  lines: [21, 22, 23, 24, 25],
                  explanation:
                    'Order.place() keeps the core pure: it checks non-empty lines, computes total, and appends OrderPlaced to _events for the repository to persist atomically.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice how <code>Order.place()</code> does <strong>zero network calls</strong> to Kafka or RabbitMQ. Why?
                If you publish to Kafka inside <code>place()</code> and the SQL commit rolls back 2 ms later, downstream
                billing receives a ghost <code>OrderPlaced</code> event for an order that never existed!
              </p>
              <p>
                Let&rsquo;s trace the exact <strong>Transactional Outbox</strong> sequence on the next slide.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'repositories-and-outbox',
      number: '6.1.2',
      title: 'Repositories vs DAOs & the Transactional Outbox Pattern',
      depth: 'internals',
      summary:
        'Eliminating dual-write bugs between SQL databases and message brokers with atomic outbox commits and idempotent consumers.',
      terms: ['Repository', 'Dual-Write Bug', 'Transactional Outbox', 'Change Data Capture', 'At-Least-Once Delivery'],
      slides: [
        {
          id: 'outbox-sequence-diagram',
          title: 'Eliminating the Dual-Write Bug with Transactional Outbox',
          subtitle: 'Why SQL commit + Kafka publish cannot be atomic without an outbox table',
          tag: 'Internals',
          visual: (
            <SequenceDiagram
              title="Transactional Outbox Commit & Relay"
              actors={[
                { id: 'app', label: 'OrderService', sublabel: 'Application layer' },
                { id: 'db', label: 'Postgres', sublabel: 'orders + outbox tables' },
                { id: 'relay', label: 'Outbox Relay', sublabel: 'Poller / Debezium CDC' },
                { id: 'broker', label: 'Kafka / SQS', sublabel: 'At-least-once' },
              ]}
              steps={[
                {
                  from: 'app',
                  to: 'db',
                  label: 'BEGIN; UPDATE orders ... WHERE version=v; INSERT INTO outbox ...; COMMIT;',
                  detail: 'Both the aggregate state and the OrderPlaced event commit atomically in ONE local ACID transaction.',
                },
                {
                  from: 'db',
                  to: 'app',
                  label: 'OK (version=v+1)',
                  detail: 'If optimistic version check fails (0 rows updated), BOTH state and outbox event roll back together.',
                  kind: 'return',
                },
                {
                  from: 'relay',
                  to: 'db',
                  label: 'Read unpublished outbox rows (or WAL)',
                  detail: 'Debezium CDC tails Postgres logical replication (WAL) for low latency without hammering the table.',
                },
                {
                  from: 'relay',
                  to: 'broker',
                  label: 'Publish OrderPlaced(event_id)',
                  detail: 'Retries on failure until broker ACKs — guarantees at-least-once delivery. Consumers deduplicate by event_id!',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                <strong>The Dual-Write Trap:</strong> Writing to Postgres and then calling <code>kafka.send()</code>{' '}
                looks simple until a pod restarts or a timeout fires between the two calls. Either the DB commits and
                the event vanishes, or the event publishes and the DB rolls back.
              </p>
              <p>
                <strong>The Outbox Fix:</strong> Store the event as a row in the <em>same database</em> inside the{' '}
                <em>same transaction</em>. A separate relay (either a polling worker using{' '}
                <code>SELECT ... FOR UPDATE SKIP LOCKED</code> or Debezium CDC reading the Postgres WAL) pushes events
                to the broker. Because relays can retry after a crash, delivery is <strong>at-least-once</strong> — so
                every downstream consumer keeps a <code>processed_events(event_id)</code> table to be idempotent.
              </p>
            </div>
          ),
        },
        {
          id: 'repo-vs-dao-check',
          title: 'Checkpoint: Repository & Aggregate Rules',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which design violates Tactical DDD aggregate consistency boundaries and guarantees subtle concurrency or invariant bugs?"
              options={[
                { id: 'a', label: 'Exposing an OrderLineRepository that updates order_lines rows without loading Order.' },
                { id: 'b', label: 'Referencing a Customer aggregate from Order using only customerId: UUID.' },
                { id: 'c', label: 'Persisting OrderPlaced into an outbox table in the same SQL transaction as Order.' },
                { id: 'd', label: 'Making Money an immutable Value Object checked by value equality.' },
              ]}
              correctId="a"
              explanation="An OrderLineRepository lets callers bypass the Order aggregate root, breaking invariants like 'order total equals sum of lines' and skipping the root's optimistic-concurrency version check."
            />
          ),
          notes: (
            <div>
              <p>
                A quick smell test in code review: you should have roughly <strong>one Repository per Aggregate Root</strong>.
                If every SQL table gets its own public Repository/DAO with arbitrary setters, you have lost your
                consistency boundary.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
