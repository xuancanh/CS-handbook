import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { QueueVsLogWorkflowLab } from './labs/QueueVsLogWorkflowLab';

function ChoreographyVsOrchestrationSvg() {
  return (
    <svg
      viewBox="0 0 840 286"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Choreographed Saga decentralized event mesh versus Orchestrated Saga central state machine with explicit backward compensations"
    >
      <defs>
        <marker id="saga-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="saga-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="saga-arr-purp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Left: Choreography */}
      <rect x="14" y="10" width="388" height="266" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="208" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        A. Choreographed Saga (Event Mesh)
      </text>
      <text x="208" y="51" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        No central coordinator; each service reacts to peer events
      </text>

      <rect x="36" y="72" width="118" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="95" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Order Svc
      </text>

      <rect x="262" y="72" width="118" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="321" y="98" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Inventory Svc
      </text>

      <rect x="36" y="168" width="118" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="95" y="194" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Shipping Svc
      </text>

      <rect x="262" y="168" width="118" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="321" y="194" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Payment Svc
      </text>

      {/* Mesh Arrows */}
      <line x1="154" y1="88" x2="256" y2="88" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#saga-arr-warn)" />
      <line x1="321" y1="116" x2="321" y2="162" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#saga-arr-warn)" />
      <line x1="262" y1="190" x2="160" y2="190" stroke="var(--warn)" strokeWidth="1.7" markerEnd="url(#saga-arr-warn)" />
      <line x1="95" y1="168" x2="95" y2="122" stroke="var(--warn)" strokeWidth="1.7" strokeDasharray="4 3" markerEnd="url(#saga-arr-warn)" />

      {/* Pill clear of boxes */}
      <rect x="136" y="128" width="144" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="208" y="143" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Cyclic Dependency Risk
      </text>

      <rect x="34" y="224" width="348" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="208" y="247" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--text)">
        Fine for 2–3 steps; painful global timeouts &amp; debugging at 6+ steps
      </text>

      {/* Right: Orchestration */}
      <rect x="418" y="10" width="408" height="266" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="622" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        B. Orchestrated Saga (Central State Machine)
      </text>
      <text x="622" y="51" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        Orchestrator owns workflow state, retries, timeouts &amp; compensations
      </text>

      <rect x="526" y="68" width="192" height="48" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="622" y="89" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Saga Orchestrator
      </text>
      <text x="622" y="106" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        T₁ → T₂ → T₃ (fail) → C₂ → C₁
      </text>

      <line x1="560" y1="116" x2="494" y2="162" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#saga-arr-acc)" />
      <line x1="622" y1="116" x2="622" y2="162" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#saga-arr-acc)" />
      <line x1="684" y1="116" x2="750" y2="162" stroke="var(--purple)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#saga-arr-purp)" />

      <rect x="434" y="168" width="118" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="493" y="188" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Inventory
      </text>
      <text x="493" y="203" textAnchor="middle" fontSize="8.5" fill="var(--ok)">
        T₁ / C₁ Release
      </text>

      <rect x="563" y="168" width="118" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="622" y="188" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Payment
      </text>
      <text x="622" y="203" textAnchor="middle" fontSize="8.5" fill="var(--ok)">
        T₂ / C₂ Refund
      </text>

      <rect x="692" y="168" width="118" height="44" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="751" y="188" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Shipping
      </text>
      <text x="751" y="203" textAnchor="middle" fontSize="8.5" fill="var(--danger)">
        T₃ Fails (Pivot!)
      </text>

      <rect x="434" y="224" width="376" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="622" y="247" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--text)">
        Workers stay dumb &amp; stateless; full Saga state visible in one trace!
      </text>
    </svg>
  );
}

const TEMPORAL_WORKFLOW_CODE = `# Temporal Durable Execution in Python Software Development Kit (SDK)
from datetime import timedelta
from temporalio import workflow

@workflow.defn
class OrderSagaWorkflow:
    @workflow.run
    async def run(self, order_id: str, amount_cents: int) -> str:
        # 1. Version gate for safe rolling deploys without breaking history replay
        use_v2_fraud = workflow.patched("v2-fraud-check")

        # 2. NEVER call datetime.now() or uuid4() directly; use workflow.now() / uuid4()
        idem_key = str(workflow.uuid4())
        compensations: list[str] = []

        try:
            await workflow.execute_activity(
                "reserve_inventory", args=[order_id],
                start_to_close_timeout=timedelta(seconds=10),
            )
            compensations.append("release_inventory")

            await workflow.execute_activity(
                "charge_payment", args=[order_id, amount_cents, idem_key],
                start_to_close_timeout=timedelta(seconds=15),
            )
            compensations.append("refund_payment")

            if use_v2_fraud:
                await workflow.execute_activity("book_shipment_v2", args=[order_id],
                    start_to_close_timeout=timedelta(seconds=20))
            return "CONFIRMED"
        except Exception:
            for comp in reversed(compensations):     # Backward compensation: C2 -> C1
                await workflow.execute_activity(comp, args=[order_id],
                    start_to_close_timeout=timedelta(seconds=15))
            return "COMPENSATED"`;

export const sagasAndDurableExecutionTopic: Topic = {
  id: 'sagas-and-durable-execution',
  number: '5.2',
  title: 'Long-Lived Sagas, Compensating Actions & Durable Execution',
  summary:
    'Replace blocking Two-Phase Commit (2PC) locks with Choreographed and Orchestrated Sagas, resolve the missing Isolation (ACD) anomalies with semantic locks, and master Temporal Durable Execution with deterministic event-history replay and 2024–2026 streaming SOTA.',
  status: 'ready',
  sections: [
    {
      id: '2pc-limits-and-sagas',
      number: '5.2.1',
      title: 'Two-Phase Commit (2PC) Limits & Choreographed vs. Orchestrated Sagas',
      depth: 'mechanism',
      summary:
        'See why blocking Two-Phase Commit (2PC) fails across microservices and third-party APIs, design backward-compensating Orchestrated Sagas, and prevent ACD-without-Isolation dirty reads.',
      prerequisites: ['Section 5.1.3 (Poison Pills, Dead Letter Queues & Backpressure Lag SLAs)'],
      terms: [
        'Two-Phase Commit (2PC)',
        'Saga Pattern',
        'Compensating Transaction',
        'Pivot Transaction',
        'Semantic Lock',
      ],
      slides: [
        {
          id: 'sagas-vs-2pc-motivating-primer',
          title: 'Why Cross-Service Locking Fails: Two-Phase Commit vs. Sagas Primer',
          subtitle:
            'Motivating 3-service Order Checkout example and plain-English vocabulary before 2PC locking hazards and Saga compensation',
          tag: 'Primer · Motivating Problem & Vocabulary',
          fragments: 0,
          takeaway:
            'Two-Phase Commit freezes database rows across slow network hops and breaks on external APIs; Sagas commit each local step immediately and undo failures with backward compensating transactions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.7rem 0.9rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Motivating Example: 3-Step Order Checkout Across Separate Databases
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                  A single Order Checkout spans three independent systems: <strong>1) Orders DB</strong> (create order),{' '}
                  <strong>2) Inventory DB</strong> (reserve SKU-99), and <strong>3) Payments API</strong> (charge $120 via Stripe). Inside a single PostgreSQL database, <code>BEGIN ... COMMIT</code> locks rows cleanly for ~2 ms. Across three services and an external HTTP API, holding a global lock freezes hot inventory rows across slow network hops—and Stripe has no “pause and wait for my commit” protocol at all!
                </p>
              </div>

              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2PC &amp; Locking Vocabulary (Plain English)</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>ACID:</strong> <em>Atomicity, Consistency, Isolation, Durability</em>—standard single-database transaction guarantees.
                    </li>
                    <li>
                      <strong>2PC (Two-Phase Commit):</strong> A coordinator asks all databases to lock &amp; vote <code>PREPARE</code> (Phase 1), then sends <code>COMMIT</code> or <code>ABORT</code> (Phase 2).
                    </li>
                    <li>
                      <strong>XA (eXtended Architecture):</strong> The standard database protocol for 2PC across heterogeneous databases (unsupported by external HTTP APIs).
                    </li>
                    <li>
                      <strong><code>fsync</code>:</strong> Flushing write-ahead log buffers to durable disk so a prepared vote survives power loss.
                    </li>
                    <li>
                      <strong>IN-DOUBT:</strong> State of a participant that voted <code>YES</code> and remains stuck holding row locks if the coordinator crashes before Phase 2.
                    </li>
                  </ul>
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Saga Vocabulary (Plain English)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Saga:</strong> A long-lived business workflow split into a sequence of short, independent local ACID transactions—releasing locks in ~5 ms per step.
                    </li>
                    <li>
                      <strong><MathFormula tex="T_i" /> (Forward Local Transaction):</strong> Step <MathFormula tex="i" /> of the workflow (e.g., <MathFormula tex="T_1" /> reserve inventory, <MathFormula tex="T_2" /> charge payment).
                    </li>
                    <li>
                      <strong><MathFormula tex="C_i" /> (Compensating Undo Transaction):</strong> A semantic undo action that reverses <MathFormula tex="T_i" /> if a later step fails (e.g., <MathFormula tex="C_2" /> refund, <MathFormula tex="C_1" /> release stock).
                    </li>
                    <li>
                      <strong>Pivot Transaction:</strong> The point-of-no-return step (e.g., shipping dispatch); once it commits, the Saga cannot roll back and must retry forward to completion.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Keep the core trade-off clear before diving into the sequence diagram:
              </p>
              <ul>
                <li>
                  <strong>Why global locking (2PC / XA) breaks at service boundaries:</strong> Holding exclusive row locks across multiple services and external HTTP APIs multiplies latency, introduces an <code>IN-DOUBT</code> single point of stall when the coordinator crashes after <code>fsync</code>, and fails outright whenever a third-party gateway lacks XA support.
                </li>
                <li>
                  <strong>How Sagas solve it:</strong> Each step <MathFormula tex="T_i" /> commits locally and releases its database locks right away; if a pre-pivot step fails, the workflow runs idempotent compensating actions <MathFormula tex="C_i" /> in reverse order.
                </li>
              </ul>
            </>
          ),
          terms: ['Two-Phase Commit (2PC)', 'Saga Pattern'],
        },
        {
          id: 'why-2pc-breaks-across-services',
          title: 'Why Two-Phase Commit (2PC) Breaks Across Microservices & External APIs',
          subtitle:
            'Holding Atomicity, Consistency, Isolation, Durability (ACID) row locks across multiple network Round-Trip Times (RTTs) destroys throughput and stalls on coordinator crashes',
          tag: 'Mechanism · Distributed Transactions',
          takeaway:
            '2PC blocks participant locks across WAN/service RTTs and fails completely when calling external APIs like Stripe or airlines that offer no prepare/commit XA protocol.',
          visual: (
            <SequenceDiagram
              title="Two-Phase Commit (2PC) Blocking Hazard vs. Saga Local Commits"
              actors={[
                { id: 'coord', label: '2PC Coordinator', sublabel: 'Single point of stall' },
                { id: 'inv', label: 'Inventory DB', sublabel: 'PostgreSQL eXtended Architecture (XA)' },
                { id: 'pay', label: 'Payment Gateway', sublabel: 'External HTTP/JSON API' },
              ]}
              steps={[
                {
                  from: 'coord',
                  to: 'inv',
                  label: 'Phase 1: PREPARE (Lock SKU-99 row)',
                  detail:
                    'Inventory DB acquires an exclusive lock on SKU-99, fsyncs prepare record, and refuses all other checkout writes until Phase 2.',
                  cost: '15 ms',
                },
                {
                  from: 'coord',
                  to: 'pay',
                  label: 'Phase 1: PREPARE?',
                  detail:
                    'External Application Programming Interfaces (APIs) like Stripe, FedEx, or airline booking systems do NOT implement eXtended Architecture (XA) 2PC—there is no rollback after an HTTP charge!',
                  kind: 'fault',
                  cost: 'UNSUPPORTED',
                },
                {
                  from: 'coord',
                  to: 'coord',
                  label: 'Coordinator Crashes Before Phase 2!',
                  detail:
                    'Even if all participants spoke XA, if the Coordinator dies after Phase 1 YES votes, Inventory DB stays locked IN-DOUBT for minutes/hours until operator recovery!',
                  kind: 'fault',
                  cost: 'LOCKS HELD',
                },
                {
                  from: 'inv',
                  to: 'pay',
                  label: 'Saga Alternative: Local ACID Commit T₁ → T₂',
                  detail:
                    'Each service commits a short local ACID transaction immediately (releasing DB locks in ~5 ms) and relies on asynchronous Compensating Actions if a later step fails.',
                  kind: 'return',
                  cost: 'NO GLOBAL LOCK',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Walking all 4 steps of the SequenceDiagram:</strong>
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Phase 1 PREPARE):</strong> Coordinator sends <code>PREPARE</code> to <code>Inventory DB</code> (using PostgreSQL eXtended Architecture, XA). Inventory locks <code>SKU-99</code>, calls <code>fsync</code>, and blocks all other checkouts until Phase 2.
                </li>
                <li>
                  <strong>Step 2 (External API Unsupported):</strong> Coordinator tries to <code>PREPARE</code> the external <code>Payment Gateway</code> (Stripe/airline/carrier), which does not speak XA—so 2PC fails immediately.
                </li>
                <li>
                  <strong>Step 3 (Coordinator Crash → IN-DOUBT):</strong> Even in an all-XA cluster, if the Coordinator crashes after collecting Phase 1 <code>YES</code> votes, participants cannot unilaterally commit or abort and hold locks <code>IN-DOUBT</code> until manual recovery.
                </li>
                <li>
                  <strong>Step 4 (Saga Local Commits):</strong> Instead of a global lock, each service commits a short local ACID transaction (<MathFormula tex="T_1 \rightarrow T_2" />) in ~<code>5 ms</code>, releasing locks immediately and handling failures via asynchronous compensating actions.
                </li>
              </ol>
              <p>
                <strong>Summary:</strong> Two-Phase Commit (2PC) fits homogeneous databases on a fast Local Area Network, not independently deployed microservices or third-party SaaS endpoints where holding hot-row locks across <code>2+</code> RTTs caps throughput.
              </p>
            </>
          ),
          terms: ['Two-Phase Commit (2PC)'],
          references: [
            {
              label: 'Sagas',
              authors: 'Garcia-Molina, H., & Salem, K.',
              venue: 'ACM SIGMOD Record, 16(3), 249–259',
              year: 1987,
            },
            {
              label: 'Designing Data-Intensive Applications (Ch. 7 & 9: 2PC & Distributed Transactions)',
              authors: 'Kleppmann, M.',
              venue: "O'Reilly Media",
              year: 2017,
            },
          ],
        },
        {
          id: 'choreography-vs-orchestration-and-compensations',
          title: 'Choreographed vs. Orchestrated Sagas & Backward Compensating Actions',
          subtitle:
            'Model a multi-step business workflow as local forward transactions T₁..Tₙ paired with idempotent backward compensations Cₙ₋₁..C₁',
          tag: 'Mechanism · Saga Topology',
          takeaway:
            'Use Choreography for simple 2–3 step event broadcasts and Orchestration for complex workflows with branching, global timeouts, and ordered backward compensations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.85rem', borderColor: 'var(--accent-border)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>Symbol Key:</strong>{' '}
                  <strong>T₁</strong> = forward Inventory reservation;{' '}
                  <strong>T₂</strong> = forward Payment charge;{' '}
                  <strong>T₃ (Pivot!)</strong> = Shipping booking (point-of-no-return / failure gate);{' '}
                  <strong>C₂</strong> = compensating RefundPayment;{' '}
                  <strong>C₁</strong> = compensating ReleaseInventory.
                </div>
              </div>
              <ChoreographyVsOrchestrationSvg />
              <StateTrace
                title="Worked Example: Orchestrated Order Saga (T₁ → T₂ → T₃ Fails → C₂ → C₁)"
                columns={['Saga Component', 'Committed State', 'Transition']}
                steps={[
                  {
                    label: 'T₁: ReserveInventory',
                    summary:
                      'Orchestrator runs compensable transaction T₁: sets order status = PENDING and decrements SKU-99 stock (10 → 9) inside Inventory DB.',
                    state: {
                      'Orchestrator': 'STEP_1_DONE (Stack: [C₁])',
                      'Inventory DB': 'SKU-99 = 9 (Reserved)',
                      'Payment Ledger': 'Uncharged ($0)',
                      'Shipping API': 'Not booked',
                    },
                  },
                  {
                    label: 'T₂: ChargePayment',
                    summary:
                      'Orchestrator runs T₂ with Idempotency-Key: charges customer $120 and pushes C₂ (RefundPayment) onto the compensation stack.',
                    state: {
                      'Orchestrator': 'STEP_2_DONE (Stack: [C₂, C₁])',
                      'Inventory DB': 'SKU-99 = 9 (Reserved)',
                      'Payment Ledger': 'Charged $120 (ch_88)',
                      'Shipping API': 'Not booked',
                    },
                  },
                  {
                    label: 'T₃: BookShipment Fails',
                    summary:
                      'T₃ fails permanently (address undeliverable). Orchestrator transitions into COMPENSATING mode and pops the stack in reverse order: C₂ then C₁.',
                    status: 'fault',
                    state: {
                      'Orchestrator': 'COMPENSATING (T₃ failed)',
                      'Inventory DB': 'SKU-99 = 9 (Still locked)',
                      'Payment Ledger': 'Charged $120 (Must refund)',
                      'Shipping API': '422 Undeliverable',
                    },
                  },
                  {
                    label: 'C₂ → C₁ Complete',
                    summary:
                      'Orchestrator executes C₂ (Refund ch_88, idempotent) then C₁ (Release SKU-99: 9 → 10), retrying each until acknowledged. Saga ends in ABORTED cleanly.',
                    status: 'ok',
                    state: {
                      'Orchestrator': 'ABORTED (Compensated ✓)',
                      'Inventory DB': 'SKU-99 = 10 (Released)',
                      'Payment Ledger': 'Net $0 ($120 refunded)',
                      'Shipping API': 'No label created',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Comparing the two SVG topologies and walking all 4 StateTrace steps:</strong>
              </p>
              <ul>
                <li>
                  <strong>SVG Panel A (Choreographed Saga):</strong> Peer services (<code>Order</code> → <code>Inventory</code> → <code>Payment</code> → <code>Shipping</code>) emit and subscribe to events with no central coordinator. Fine for <code>2–3</code> simple steps, but creates cyclic dependency risk, scattered timeout logic, and hard-to-trace rollbacks at <code>6+</code> steps.
                </li>
                <li>
                  <strong>SVG Panel B (Orchestrated Saga):</strong> A single <code>Saga Orchestrator</code> owns the state machine, retries, and backward compensation stack while Inventory, Payment, and Shipping stay stateless workers.
                </li>
                <li>
                  <strong>StateTrace Steps 1–4:</strong> Step 1 runs <code>T₁</code> (<code>SKU-99: 10 → 9</code>) and pushes <code>C₁</code>; Step 2 runs <code>T₂</code> (charges <code>$120</code>) and pushes <code>C₂</code>; Step 3 hits permanent <code>422 Undeliverable</code> at <code>T₃</code> and flips into <code>COMPENSATING</code> mode; Step 4 pops the stack in reverse order—<code>C₂</code> refunds <code>$120</code> idempotently, then <code>C₁</code> restores stock to <code>10</code>.
                </li>
              </ul>
              <p>
                <strong>Three transaction classes in every Saga (Garcia-Molina &amp; Salem 1987):</strong>
              </p>
              <ul>
                <li>
                  <strong>Compensable transactions (T₁, T₂):</strong> Can be semantically undone by a compensating action
                  (<code>RefundPayment</code>, <code>ReleaseInventory</code>). Note: <em>not a bitwise DB rollback</em>—the
                  original charge and refund both remain in the append-only audit ledger!
                </li>
                <li>
                  <strong>Pivot transaction (T₃):</strong> The point of no return (e.g., irreversible physical dispatch
                  or wire transfer). Once the pivot commits, the Saga <em>cannot</em> abort—subsequent steps are{' '}
                  <strong>retriable transactions</strong> that must retry until they succeed.
                </li>
                <li>
                  <strong>Invariant for Compensations:</strong> Every compensation <code>C_i</code> MUST be{' '}
                  <strong>idempotent and retriable</strong> (using a deterministic key like <code>refund:order_42</code>
                  ), because a crash during rollback will re-invoke <code>C_i</code>!
                </li>
              </ul>
            </>
          ),
          terms: ['Saga Pattern', 'Compensating Transaction', 'Pivot Transaction'],
        },
        {
          id: 'saga-isolation-anomalies-acd',
          title: 'The Missing "I" in Sagas: ACD Without Isolation & Semantic Countermeasures',
          subtitle:
            'Because each step commits locally before the Saga finishes, concurrent Sagas see Atomicity, Consistency, Durability (ACD)—creating Dirty Reads and Lost Updates',
          tag: 'Adv · Isolation Anomalies',
          fragments: 3,
          takeaway:
            'Sagas give ACD without Isolation (I); prevent dirty reads and double-spends using Semantic Locks (PENDING flags), Commutative Updates, and Version Re-reads.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--danger-border)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>Vocabulary &amp; Interleaved Dirty-Read Trace:</strong>{' '}
                  <strong>ACD</strong> = <em>Atomicity, Consistency, Durability</em> (explicitly missing <strong>Isolation, I</strong>);{' '}
                  <strong>OCC (Optimistic Concurrency Control)</strong> = verifying an entity’s <code>version</code> row token on write (<code>WHERE version = v</code>) so stale concurrent reads abort safely.{' '}
                  <strong>Tiny Trace (Wallet starts at $0):</strong>{' '}
                  (1) Saga A runs <code>T₁</code> (+$100 deposit → wallet <code>$100</code>);{' '}
                  (2) Saga B reads <code>$100</code> mid-flight and lets the user withdraw <code>-$100</code> (wallet <code>$0</code>);{' '}
                  (3) Saga A fails fraud check <code>T₃</code> and runs compensation <code>C₁</code> (<code>-$100</code>) → wallet drops to <strong>-$100 overdraft!</strong>
                </div>
              </div>

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Dirty Read &amp; Lost Update Anomaly
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Saga A reserves the last seat (or credits a wallet <code>+$100</code>) in T₁. Before Saga A fails T₃
                      and compensates, Saga B reads that uncommitted-to-the-world state and lets the user spend the{' '}
                      <code>$100</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Semantic Lock (PENDING Status)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Instead of deleting or immediately finalizing rows, T₁ writes <code>status = APPROVAL_PENDING</code>{' '}
                      (application-level lock). Concurrent readers see the pending flag and block or hide the balance until
                      the Pivot commits.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Commutative Ops &amp; Re-Read
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Design ledger increments (<code>balance = balance + Δ</code>) to commute across orderings, and
                      re-verify entity <code>version</code> before critical updates (<strong>Optimistic Concurrency Control, OCC</strong>) so
                      stale reads abort safely.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In interviews, candidates often claim "Sagas give eventual ACID." That is imprecise: Sagas guarantee{' '}
                <strong>Atomicity</strong> (all-forward or backward-compensated), <strong>Consistency</strong> (each
                service preserves its local invariants), and <strong>Durability</strong> (local commits survive crashes),
                but they explicitly sacrifice <strong>Isolation (I)</strong>!
              </p>
              <p>
                <strong>Walking the 3 Fragment cards:</strong>
              </p>
              <ol>
                <li>
                  <strong>Fragment 1 (Dirty Read &amp; Lost Update Anomaly):</strong> Because <code>T₁</code> commits locally before the workflow finishes, Saga B can observe the intermediate <code>+$100</code> balance and spend it before Saga A compensates—leaving a negative <code>-$100</code> overdraft.
                </li>
                <li>
                  <strong>Fragment 2 (Semantic Lock):</strong> Application-level <code>APPROVAL_PENDING</code> flags or <code>HOLD</code> records prevent concurrent Sagas from acting on unsettled funds or inventory until the Pivot step commits.
                </li>
                <li>
                  <strong>Fragment 3 (Commutative Ops &amp; Re-Read / OCC):</strong> Writing relative deltas (<code>balance + Δ</code>) avoids blind overwrites, and Optimistic Concurrency Control (<code>UPDATE ... WHERE version = expected</code>) catches stale reads at commit time.
                </li>
              </ol>
              <Callout kind="invariant" title="Semantic Locks + Ledger Append-Only Holds">
                Notice how Stripe/Uber payments avoid dirty-read spend races: T₁ places a <code>HOLD</code> ledger entry
                (reducing <em>available</em> balance without granting withdrawable funds), and only post-pivot settlement
                converts the hold into a settled credit.
              </Callout>
            </>
          ),
          terms: ['Semantic Lock'],
        },
      ],
    },
    {
      id: 'durable-execution-sota-synthesis',
      number: '5.2.2',
      title: 'Durable Execution (Temporal), Deterministic Replay & SOTA Synthesis',
      depth: 'sota',
      summary:
        'Replace hand-rolled Saga state tables and cron reapers with Temporal Durable Execution event-history replay, survey 2024–2026 streaming SOTA, and test all chapter invariants in the interactive POE simulator.',
      prerequisites: ['Section 5.2.1 (Two-Phase Commit Limits & Choreographed vs. Orchestrated Sagas)'],
      terms: [
        'Durable Execution',
        'Deterministic Replay',
        'Event History',
        'Continue-As-New',
        'Share Groups (KIP-932)',
      ],
      slides: [
        {
          id: 'temporal-durable-execution-internals',
          title: 'Durable Execution Internals: Deterministic Event-History Replay (Temporal)',
          subtitle:
            'How Temporal Software Development Kit (SDK) workers survive Out-of-Memory (OOM) / Signal Kill (SIGKILL) crashes mid-function without repeating completed API calls',
          tag: 'Internals · Durable Execution',
          takeaway:
            'Temporal turns normal async code into crash-proof state machines by persisting every Activity result to an append-only Event History and deterministically replaying completed steps on recovery.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--purple-border)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                  <strong>Mental Model &amp; Vocabulary:</strong>{' '}
                  <strong>Durable Execution</strong> = running normal async code that survives process crashes by persisting every external side effect;{' '}
                  <strong>Event History</strong> = append-only log stored by the Temporal Server recording every completed step and timer;{' '}
                  <strong>Activity</strong> = a single side-effecting RPC/DB task (like charging a card) retried automatically;{' '}
                  <strong><code>ActivityTaskCompleted</code></strong> = history record holding an Activity’s saved return value so recovery skips re-running it;{' '}
                  <strong>SIGKILL (Signal Kill)</strong> = immediate OS process termination (e.g., Out-of-Memory kill) that wipes worker RAM without running cleanup handlers.
                </div>
              </div>

              <CodeWalkthrough
                title="Temporal Durable Saga Workflow With Deterministic Replay & Version Patching"
                filename="order_saga_workflow.py"
                language="python"
                code={TEMPORAL_WORKFLOW_CODE}
                steps={[
                  {
                    title: 'Safe Evolution via workflow.patched',
                    lines: [9, 10],
                    tag: 'Deploy Safety',
                    explanation:
                      'If thousands of workflows are sleeping mid-flight when you deploy new branching logic, changing the Activity sequence breaks deterministic replay! workflow.patched("v2-fraud-check") records a marker in Event History so old runs keep taking the v1 path while new runs take v2.',
                  },
                  {
                    title: 'Determinism Rule (Clock & Universally Unique Identifier, UUID)',
                    lines: [12, 13],
                    tag: 'Invariant',
                    explanation:
                      'Workflow code MUST be a pure deterministic function of its Event History: calling raw datetime.now(), random(), or uuid4() returns a different value during replay after a crash, causing NonDeterminismError! Always use workflow.now() and workflow.uuid4().',
                  },
                  {
                    title: 'Activities + Compensation Stack',
                    lines: [16, 17, 18, 19, 20, 22, 23, 24, 25, 26],
                    tag: 'Replay Skip',
                    explanation:
                      'All network/DB side effects live inside Activities. When Worker A crashes after charge_payment, Worker B loads Event History, sees ActivityTaskCompleted for reserve_inventory and charge_payment, injects their saved results immediately without calling them again, and resumes at step 3.',
                  },
                  {
                    title: 'Automatic Backward Compensation',
                    lines: [32, 33, 34, 35, 36, 37],
                    tag: 'Saga Rollback',
                    explanation:
                      'On failure, the workflow pops compensations in reverse order (refund_payment → release_inventory) as durable Activities—retried automatically by Temporal with exponential backoff even across days of outage.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking all 4 steps of the Temporal CodeWalkthrough:</strong>
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Safe Evolution via <code>workflow.patched</code>, lines 9–10):</strong> Prevents rolling deploys from breaking in-flight workflows by recording a version marker in Event History so old runs take v1 and new runs take v2.
                </li>
                <li>
                  <strong>Step 2 (Determinism Rule, lines 12–13):</strong> Workflow logic must replay identically on any recovery worker—using <code>workflow.uuid4()</code> and <code>workflow.now()</code> instead of non-deterministic stdlib calls avoids <code>NonDeterminismError</code>.
                </li>
                <li>
                  <strong>Step 3 (Activities + Compensation Stack, lines 16–26):</strong> Side effects run inside Activities (<code>reserve_inventory</code>, <code>charge_payment</code>). If Worker A dies via <code>SIGKILL</code> after <code>charge_payment</code>, Worker B replays Event History, sees <code>ActivityTaskCompleted</code>, skips re-charging, and resumes at step 3.
                </li>
                <li>
                  <strong>Step 4 (Automatic Backward Compensation, lines 32–37):</strong> Any exception triggers <code>reversed(compensations)</code> (<code>refund_payment</code> → <code>release_inventory</code>) as durable retried Activities.
                </li>
              </ol>
              <p>
                <strong>Two critical production limits in Temporal / Restate Durable Execution:</strong>
              </p>
              <ul>
                <li>
                  <strong>Sticky Worker Cache vs. Cold Replay:</strong> Normally, Temporal routes subsequent workflow
                  turns to the same worker holding the coroutine in RAM (<code>~1 ms</code> resume). If that worker
                  dies (<code>SIGKILL</code>/<code>OOM</code>), any replacement worker pulls the Event History from the
                  Temporal Server and replays from line 1 in microseconds—skipping all recorded{' '}
                  <code>ActivityTaskCompleted</code> and <code>TimerFired</code> events.
                </li>
                <li>
                  <strong>Bounding History Size (<code>Continue-As-New</code>):</strong> Temporal enforces a hard ceiling around{' '}
                  <code>50,000</code> history events (or ~50 MB) per workflow execution so replay stays fast. Infinite
                  cron/subscription loops must call <code>workflow.continue_as_new(state)</code> periodically to start a
                  fresh Event History carrying only the compacted current state.
                </li>
              </ul>
            </>
          ),
          terms: ['Durable Execution', 'Deterministic Replay', 'Event History', 'Continue-As-New'],
          references: [
            {
              label: 'Temporal Architecture: Deterministic Workflow Execution & Event History',
              authors: 'Temporal Technologies',
              venue: 'Temporal Documentation',
              year: 2025,
            },
          ],
        },
        {
          id: 'sota-2024-2026-messaging-workflows',
          title: 'State of the Art (SOTA, 2024–2026): KIP-848, Share Groups, Tiered Storage & Temporal Nexus',
          subtitle:
            'How modern distributed systems dissolve the classic trade-offs between point-to-point queues, partitioned logs, and multi-team workflows',
          tag: 'SOTA · 2024–2026 Platforms',
          fragments: 3,
          takeaway:
            'Modern platforms converge Queue + Log + Workflow primitives: Kafka KIP-932 Share Groups add competing consumers to logs, KIP-405 Tiered Storage decouples log retention from broker SSDs, and Temporal Nexus standardizes cross-team durable RPC.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.6rem 0.85rem', borderColor: 'var(--border-strong)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>2024–2026 SOTA Vocabulary:</strong>{' '}
                  <MathFormula tex="N \le P" /> = classic Kafka cap where <MathFormula tex="N" /> active consumers in one group cannot exceed <MathFormula tex="P" /> partitions;{' '}
                  <strong>BookKeeper (Apache BookKeeper)</strong> = distributed write-ahead log storage layer decoupling Pulsar storage from serving brokers;{' '}
                  <strong>WarpStream</strong> = stateless Kafka-compatible streaming engine writing directly to S3 object storage;{' '}
                  <strong>NVMe (Non-Volatile Memory Express)</strong> = high-speed local solid-state storage;{' '}
                  <strong>Restate</strong> = lightweight durable execution engine backed by a distributed log journal;{' '}
                  <strong>Durable RPC</strong> = crash-safe cross-service workflow call persisted in history with automatic retries and cancellation.
                </div>
              </div>

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Kafka KIP-848 &amp; KIP-932 Share Groups</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Kafka Improvement Proposal (KIP) <strong>KIP-848</strong> moves rebalance coordination server-side
                      with incremental assignments (ending stop-the-world stalls). <strong>KIP-932 Share Groups</strong>{' '}
                      (Queues for Kafka) let multiple consumers process messages from the <em>same</em> partition with
                      per-record ack/acquire leases—breaking the <MathFormula tex="N \le P" /> (<MathFormula tex="N" /> consumers <MathFormula tex="\le P" /> partitions) ceiling!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. KIP-405 Tiered Storage &amp; Pulsar
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>KIP-405 Tiered Storage</strong> (and Apache Pulsar + Apache BookKeeper / WarpStream) offloads older
                      immutable log segments directly to Object Storage (Amazon S3 / Google Cloud Storage, GCS), giving{' '}
                      <strong>infinite cheap replay</strong> and fast broker replacement without copying terabytes of
                      local Non-Volatile Memory Express (NVMe) disks.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Temporal Nexus &amp; Durable RPC
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Temporal Nexus</strong> (and lightweight Restate engines) enables <strong>durable RPC</strong>—crash-safe,
                      cross-namespace/cross-team workflow calls with built-in cancellation propagation, backpressure,
                      and zero shared-database coupling—turning long-lived Sagas into typed service contracts.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Walking the 3 SOTA platform cards:</strong>
              </p>
              <ol>
                <li>
                  <strong>Card 1 (Kafka KIP-848 &amp; KIP-932 Share Groups):</strong> KIP-848 eliminates global stop-the-world rebalances via server-side incremental assignments, while KIP-932 Share Groups bring SQS-style per-record acquisition leases onto Kafka partitions—removing the classic <MathFormula tex="N \le P" /> parallelism ceiling.
                </li>
                <li>
                  <strong>Card 2 (KIP-405 Tiered Storage, BookKeeper &amp; WarpStream):</strong> Moving closed log segments from expensive local NVMe drives to Object Storage (S3/GCS) enables cheap long-term replay and zero-copy broker recovery without replicating terabytes across Availability Zones.
                </li>
                <li>
                  <strong>Card 3 (Temporal Nexus, Restate &amp; Durable RPC):</strong> Standardizes cross-team Sagas behind typed durable RPC boundaries—preserving backpressure, cancellation, and crash recovery without sharing a database.
                </li>
              </ol>
              <p>
                <strong>Staff/Principal Architecture Selection Rule (2024–2026):</strong>
              </p>
              <ul>
                <li>
                  <strong>Use SQS / Managed Queues</strong> for decoupled background job workers (thumbnails, emails)
                  where you want elastic scaling without cluster ops.
                </li>
                <li>
                  <strong>Use Kafka / Pulsar</strong> for high-throughput event streaming, multi-consumer fan-out, log
                  compaction changelogs, and time-travel replay.
                </li>
                <li>
                  <strong>Use Temporal</strong> for multi-step business Sagas, long sleep timers (days/months), human
                  approvals, and crash-safe orchestration across external APIs.
                </li>
              </ul>
              <Callout kind="research" title="Diskless Kafka & Object-Store-First Logs (2024–2026)">
                Systems like <strong>WarpStream</strong> and <strong>AutoMQ</strong> eliminate inter-Availability-Zone
                broker replication fees entirely by writing batches straight to S3/Express Object Storage with metadata
                coordination—cutting cloud cross-AZ data transfer costs by 5×–10× at slightly higher (~200–400 ms)
                produce latency.
              </Callout>
            </>
          ),
          terms: ['Share Groups (KIP-932)'],
          references: [
            {
              label: 'KIP-405: Kafka Tiered Storage & KIP-932: Queues for Kafka (Share Groups)',
              authors: 'Apache Kafka Community',
              venue: 'Apache Kafka Improvement Proposals',
              year: 2024,
            },
          ],
        },
        {
          id: 'lab-queue-log-workflow-poe',
          title: 'Interactive Lab: Queue Leases, Kafka Rebalances, Dead Letter Queues (DLQs) & Temporal Replay',
          subtitle:
            'Predict → Observe → Explain (POE) simulator across Point-to-Point Amazon Simple Queue Service (SQS) leases, Partitioned Logs, Poison Pills, and Durable Saga Execution',
          tag: 'Interactive Lab · POE',
          takeaway:
            'Compare lease-based redelivery, partition-bounded parallelism, Dead Letter Queue quarantine, and deterministic Event History replay interactively.',
          visual: <QueueVsLogWorkflowLab />,
          notes: (
            <>
              <p>
                Work through all four scenarios in <strong>Predict → Observe → Explain (POE)</strong> order:
              </p>
              <ol>
                <li>
                  <strong>SQS Lease Expiry:</strong> Observe duplicate execution during a 32s GC pause, then toggle{' '}
                  <code>ChangeMessageVisibility</code> heartbeats to prevent spurious redelivery.
                </li>
                <li>
                  <strong>Kafka Partitions &amp; Rebalance:</strong> See why Consumer 5 sits idle with 4 partitions and
                  contrast Eager stop-the-world stalls against Cooperative Sticky / KIP-848.
                </li>
                <li>
                  <strong>Poison Pill &amp; DLQ:</strong> Contrast infinite FIFO head-of-line blocking against{' '}
                  <code>maxReceiveCount = 3</code> quarantine.
                </li>
                <li>
                  <strong>Saga &amp; Temporal Replay:</strong> Watch Worker B replay Event History #1–#3 without
                  double-charging, then toggle <code>BookFlight</code> failure to observe backward compensation.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-sagas-and-durable-execution',
          title: 'Diagnostic Check: Sagas, Isolation & Durable Replay Safety',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.2',
          takeaway:
            'Workflow replay requires strict determinism and explicit version patching; long-lived Sagas rely on idempotent compensations and semantic locks rather than 2PC.',
          visual: (
            <CheckQuestion
              scenario="An engineer writes a Temporal Workflow that generates idem_key = str(uuid.uuid4()) using Python's standard uuid module, executes ChargePayment(idem_key), sleeps for 24 hours, and calls BookFlight(). Six months later, another engineer deploys a code update removing an intermediate Activity without using workflow.patched() while 4,000 workflows are mid-sleep."
              prompt="Which pair of production failures will occur when Temporal workers wake up and replay those in-flight workflows?"
              options={[
                {
                  id: 'a',
                  label: 'Temporal switches automatically to 2PC XA locks and blocks the PostgreSQL payment table for 24 hours',
                  detail: 'Sleeping workflows upgrade to two-phase commit locks to preserve isolation during deploys.',
                },
                {
                  id: 'b',
                  label: 'BookFlight executes twice cleanly because Event History ignores Activity results older than 60 seconds',
                  detail: 'Temporal purges Event History every minute, turning workflows into At-Most-Once triggers.',
                },
                {
                  id: 'c',
                  label: 'Standard uuid.uuid4() + unpatched Activity removal cause NonDeterminismError on replay, stalling all 4,000 in-flight workflows',
                  detail: 'Replay generates a new UUID and mismatched command sequence against persisted Event History, failing determinism checks.',
                },
                {
                  id: 'd',
                  label: 'Cooperative Sticky rebalancing moves the workflows to a Dead Letter Queue automatically at zero cost',
                  detail: 'Kafka consumer group rebalances quarantine non-deterministic Temporal workflows.',
                },
              ]}
              correctId="c"
              explanation="Temporal recovers and wakes sleeping workflows by re-executing the workflow function from the start and matching each generated command against the persisted Event History. Standard uuid.uuid4() produces a different UUID on replay, and removing/reordering an Activity without workflow.patched() makes the code's command sequence diverge from the recorded history—throwing NonDeterminismError and stalling all 4,000 in-flight workflows until fixed."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Option-by-option breakdown:</strong>
              </p>
              <ul>
                <li>
                  <strong>Option C (Correct):</strong> Temporal wakes sleeping workflows by replaying from line 1 against recorded Event History. Both non-deterministic <code>uuid.uuid4()</code> calls and unpatched Activity removals cause command mismatches, raising <code>NonDeterminismError</code> and stalling all 4,000 sleeping executions until patched.
                </li>
                <li>
                  <strong>Option A (Incorrect):</strong> Temporal never uses 2PC XA database locks; workflows persist state as append-only Event History records rather than holding open database row locks during 24-hour sleeps.
                </li>
                <li>
                  <strong>Option B (Incorrect):</strong> Event History retains completed Activity results for the lifetime of the workflow (bounded by <code>Continue-As-New</code>), never purging after 60 seconds.
                </li>
                <li>
                  <strong>Option D (Incorrect):</strong> Cooperative Sticky rebalancing belongs to Kafka consumer groups, not Temporal workflow replay error handling.
                </li>
              </ul>
              <p>
                With asynchronous messaging, event logs, Sagas, and Durable Execution complete, you can design crash-safe distributed workflows end-to-end—preparing directly for{' '}
                <strong>Rate Limiting, Overload Protection &amp; Cell-Based Shuffle Sharding</strong>.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
