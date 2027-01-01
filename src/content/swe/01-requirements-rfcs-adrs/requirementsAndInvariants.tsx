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

function AmbiguityExplosionSvg() {
  return (
    <svg
      viewBox="0 0 820 238"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="How one ambiguous prose sentence expands into six hidden engineering decisions across idempotency, tail latency, durability, and conflict semantics"
    >
      <defs>
        <marker id="ambArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Vague Wish */}
      <rect x="14" y="62" width="236" height="112" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="132" y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Vague Requirement (1 Sentence)
      </text>
      <text x="132" y="112" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;Support fast payment retries
      </text>
      <text x="132" y="128" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        without double-charging.&quot;
      </text>
      <text x="132" y="156" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        6 implicit decisions left to guesswork
      </text>

      {/* Connector fan-out */}
      <line x1="250" y1="88" x2="314" y2="34" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#ambArrow)" />
      <line x1="250" y1="104" x2="314" y2="74" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#ambArrow)" />
      <line x1="250" y1="118" x2="314" y2="114" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#ambArrow)" />
      <line x1="250" y1="130" x2="314" y2="154" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#ambArrow)" />
      <line x1="250" y1="146" x2="314" y2="196" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#ambArrow)" />

      {/* Right: Falsifiable Axes */}
      <rect x="320" y="14" width="486" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="334" y="35" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        <tspan fontWeight="700" fill="var(--accent)">1. Identity Scope:</tspan> Unique per (merchant_id, idempotency_key), TTL = 24h
      </text>

      <rect x="320" y="54" width="486" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="334" y="75" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        <tspan fontWeight="700" fill="var(--warn)">2. Key Reuse Conflict:</tspan> Same key + different amount -&gt; HTTP 422 ERR_MISMATCH
      </text>

      <rect x="320" y="94" width="486" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="334" y="115" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        <tspan fontWeight="700" fill="var(--ok)">3. Latency Budget:</tspan> Fast = p99 &lt;= 45ms at 2,500 RPS; 409/200 replay &lt;= 8ms
      </text>

      <rect x="320" y="134" width="486" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="334" y="155" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        <tspan fontWeight="700" fill="var(--purple)">4. Durability (RPO):</tspan> Ledger write survives single-AZ loss (RPO = 0, sync WAL)
      </text>

      <rect x="320" y="174" width="486" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.4" />
      <text x="334" y="193" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        <tspan fontWeight="700" fill="var(--teal)">5. In-Flight Concurrency:</tspan> Concurrent duplicate while Pending -&gt; 409 Retry-After
      </text>
      <text x="334" y="210" fontSize="8.8" fill="var(--text-muted)">
        Without specifying this, 2 engineers invent 2 incompatible locking models in code review
      </text>
    </svg>
  );
}

const RUST_ALGEBRAIC_SPEC_CODE = `// BAD: Boolean-bag state permits 2^3 = 8 combinations (5 illegal!)
struct BadCharge {
    is_pending: bool,
    is_settled: bool,
    is_reversed: bool,
    tx_id: Option<String>,
    reversal_reason: Option<String>,
}

// GOOD: Make Illegal States Unrepresentable (algebraic sum type)
#[derive(Clone, PartialEq, Eq)]
pub enum ChargeState {
    Pending {
        idempotency_key: IdemKey,
        payload_hash: [u8; 32],
    },
    Settled {
        tx_id: TxId,
        settled_at_ms: u64,
    },
    Reversed {
        tx_id: TxId,
        reason: ReversalReason,
    },
}

// Transition precondition enforced at type + runtime boundary
pub fn settle(
    state: ChargeState,
    tx_id: TxId,
    now_ms: u64,
) -> Result<ChargeState, TransitionErr> {
    match state {
        ChargeState::Pending { .. } => Ok(ChargeState::Settled {
            tx_id,
            settled_at_ms: now_ms,
        }),
        ChargeState::Settled { .. } => Err(TransitionErr::AlreadySettled),
        ChargeState::Reversed { .. } => Err(TransitionErr::TerminalState),
    }
}`;

export const requirementsAndInvariantsTopic: Topic = {
  id: 'swe-01-requirements-invariants',
  number: '1.1',
  title: 'Requirements Engineering, Quality Budgets & Invariant Specs',
  summary:
    'Why ambiguous prose creates 10x–100x rework, how FURPS+ and ISO/IEC 25010:2023 turn vague wishes into falsifiable latency/durability/evolvability contracts, and how Hoare pre/postconditions and algebraic state types make illegal states unrepresentable.',
  status: 'ready',
  sections: [
    {
      id: 'swe-01-ambiguity-rework',
      number: '1.1.1',
      title: 'Ambiguity as Unbounded State Space & Pre-Code Cost Leverage',
      depth: 'concept',
      summary:
        'Ambiguity does not disappear when coding starts—it silently forks into incompatible assumptions inside code, tests, and schemas, multiplying fix cost by 10x–100x.',
      terms: ['Ambiguity Elimination', 'Cost-of-Change Curve', 'Falsifiable Requirement'],
      slides: [
        {
          id: 'swe-01-s0-what-are-requirements',
          title: 'What Are Software Requirements, Invariants & State Machines?',
          subtitle: 'A plain-English foundation before writing a single line of architecture or code',
          tag: 'Foundations',
          fragments: 2,
          takeaway:
            'Good requirements pin down what a system does, how fast and durable it must be, what rules must never break, and which exact states are legal.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">1. What Requirements Accomplish</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    A <strong>software requirement</strong> is a concrete, testable agreement between product, engineering,
                    and operations about what the system must do and under what limits. Its job is to ensure two
                    engineers reading the same specification build compatible software without guessing.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2. Functional vs. Non-Functional (FURPS+ / ISO 25010)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <strong>Functional behavior</strong> specifies <em>what</em> the system does (e.g., &ldquo;charge a
                    card and record a receipt&rdquo;). <strong>Non-functional quality constraints</strong>—organized by
                    checklists like <strong>FURPS+</strong> and <strong>ISO 25010</strong>—specify <em>how well</em> it
                    must perform: speed, uptime, data durability, security, and maintainability.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">3. What Is an Invariant?</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      An <strong>invariant</strong> is a rule that <em>must always stay true</em> before and after every
                      operation—even during crashes, retries, or concurrent traffic. Example: in a ledger,{' '}
                      <span className="mono">sum(debits) == sum(credits)</span> and a cancelled payment can never settle.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">4. What Is an Algebraic State Machine?</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Instead of storing messy loose flags (<span className="mono">is_paid</span>,{' '}
                      <span className="mono">is_refunded</span>), an <strong>algebraic state machine</strong> enumerates
                      the <em>exact legal states</em> (e.g., <span className="mono">Pending | Settled | Reversed</span>)
                      and exact allowed transitions so invalid combinations cannot even be constructed.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="From Wishes to Engineering Contracts">
                  Every technique in this chapter connects these four ideas: turn vague prose into testable quality
                  targets, unbreakable invariants, and finite state machines before anyone starts writing application code.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                If you are studying software engineering on your own, think of requirements as the blueprint that stops
                different parts of a house from colliding. Without measurements, one builder assumes doors are 30 inches
                wide and another builds 36-inch frames.
              </p>
              <ul>
                <li>
                  <strong>Functional Behavior</strong> answers &ldquo;Which features exist?&rdquo; (login, pay, refund).
                  Most beginners focus 100% here.
                </li>
                <li>
                  <strong>Non-Functional Quality Constraints</strong> answer &ldquo;Under what physical limits must
                  those features survive?&rdquo; Standard industry checklists like <strong>FURPS+</strong> (Functionality,
                  Usability, Reliability, Performance, Supportability + Constraints) and <strong>ISO 25010</strong> make
                  sure you do not forget speed, crash recovery, or security until launch week.
                </li>
                <li>
                  <strong>Invariants</strong> are the safety rails that never bend. Even if a server restarts halfway
                  through a request, money cannot appear or vanish.
                </li>
                <li>
                  <strong>Algebraic State Machines</strong> turn those safety rails into data types: by listing the exact
                  states and transitions up front, entire categories of &ldquo;how did this row end up both pending and
                  refunded?&rdquo; bugs vanish.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'swe-01-s0b-ops-vocab-primer',
          title: 'Operational Vocabulary Primer for Real-World Requirements',
          subtitle: 'Six everyday backend terms decoded in plain English before we dissect an example',
          tag: 'Vocabulary',
          fragments: 1,
          takeaway:
            'You cannot write testable backend requirements without naming idempotency keys, tail latency (p99), data-loss bounds (RPO), Availability Zones (AZ), Write-Ahead Logs (WAL), and HTTP 422/409.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.65rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">1. Idempotency Key</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    A unique client-generated ID (such as a UUID) sent with a request. If a flaky network forces the client
                    to retry, the server recognizes the same key and returns the original outcome instead of charging
                    twice.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2. p99 Tail Latency</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    The <strong>99th-percentile</strong> response time: 99 out of 100 requests finish at or faster than
                    this limit, while only the slowest 1% exceed it. Averages hide slow outliers; <span className="mono">p99</span>{' '}
                    exposes them.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">3. RPO (Recovery Point Objective)</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    The maximum age of recent data a system is allowed to lose during a hardware crash.{' '}
                    <span className="mono">RPO = 0</span> means zero committed writes may ever be lost when a machine dies.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">4. AZ (Availability Zone)</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    An isolated physical data center inside a cloud region with independent power, cooling, and network
                    links. Surviving single-AZ loss means an entire building can go offline without losing committed data.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">5. WAL (Write-Ahead Log)</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    An append-only disk log where a database records every change <em>before</em> modifying main tables or
                    replying &ldquo;success&rdquo;. On crash recovery, replaying the WAL restores committed state.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">6. HTTP 422 vs. HTTP 409</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <span className="mono">422 Unprocessable Content</span>: valid syntax, but invalid semantics (e.g.,
                    reusing an idempotency key with a different dollar amount). <span className="mono">409 Conflict</span>:
                    clashes with current resource state (e.g., identical request already in-flight).
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="production" title="Why Every Term Above Appears in Specs">
                  On the next slide, one 7-word product request (&ldquo;fast payment retries without
                  double-charging&rdquo;) expands into explicit engineering choices across all six of these mechanisms.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Keep these six definitions handy as you move to Slide 3—every single one resolves a classic real-world
                failure mode:
              </p>
              <ul>
                <li>
                  <strong>Idempotency keys</strong> solve the &ldquo;timeout ambiguity&rdquo; problem: when a mobile app
                  loses Wi-Fi after clicking Pay, it does not know whether the server succeeded or never received the
                  packet, so it must safely retry with the same key.
                </li>
                <li>
                  <strong>p99 tail latency</strong> matters because if 99% of requests take 20ms and 1% take 4 seconds,
                  average latency looks fine (~60ms), yet 1 in 100 checkout users—or 10% of pages making 10 calls—suffers
                  a multi-second stall.
                </li>
                <li>
                  <strong>RPO = 0 across single-AZ loss</strong> forces synchronous replication of the{' '}
                  <strong>WAL</strong> to a second Availability Zone before acknowledging a payment; asynchronous
                  replication might lose the last few seconds of payments if one building loses power.
                </li>
                <li>
                  <strong>422 vs. 409</strong> tells the client what to do next: <code>422</code> means &ldquo;stop,
                  your client has a bug reusing an old key on a new payload,&rdquo; while <code>409</code> with a{' '}
                  <code>Retry-After</code> header means &ldquo;wait briefly and retry the same request.&rdquo;
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'swe-01-s1-ambiguity-example',
          title: 'Worked Example: Deconstructing One Ambiguous Requirement',
          subtitle: 'Every unspecified edge case in prose becomes a branch, lock, or outage in production',
          tag: 'First Principles',
          fragments: 2,
          takeaway:
            'A requirement is only complete when two independent engineers reading it derive identical state transitions, failure codes, and resource bounds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AmbiguityExplosionSvg />
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Ambiguity Survives Until Production</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Engineers naturally resolve underspecified prose optimistically: assuming single-writer
                      execution, zero clock skew, and well-behaved clients. Those hidden assumptions diverge across
                      backend, mobile, and data-pipeline teams.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">The Falsifiability Litmus Test</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      If you cannot write an automated assertion or load-test gate that passes or fails a
                      requirement deterministically (e.g., <span className="mono">p99 &le; 45ms</span> at{' '}
                      <span className="mono">2,500 RPS</span>), it is an aspiration, not a specification.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Ambiguity Conservation Law">
                  Ambiguity omitted from the specification is never eliminated—it is deferred to implementation, where
                  each developer resolves it locally and inconsistently.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk left-to-right across the diagram above. On the left sits a single, realistic product wish:{' '}
                <em>&ldquo;Support fast payment retries without double-charging.&rdquo;</em> Follow each of the 5 arrows
                to see what must be pinned down on the right before coding:
              </p>
              <ol>
                <li>
                  <strong>Arrow 1 &rarr; Identity Scope:</strong> What makes two requests &ldquo;the same&rdquo;? We
                  bind uniqueness to the composite pair <code>(merchant_id, idempotency_key)</code>—so Merchant A and
                  Merchant B cannot collide—and set a <code>24h</code> time-to-live (TTL) so storage stays bounded.
                </li>
                <li>
                  <strong>Arrow 2 &rarr; Key Reuse Conflict:</strong> What if a buggy client sends the same key for $50
                  and then $99? Instead of silently returning the $50 receipt, the spec mandates{' '}
                  <code>HTTP 422 ERR_MISMATCH</code>.
                </li>
                <li>
                  <strong>Arrow 3 &rarr; Latency Budget:</strong> &ldquo;Fast&rdquo; is unmeasurable. We turn it into{' '}
                  <code>p99 &le; 45ms</code> at <code>2,500 RPS</code> (Requests Per Second) for fresh charges, and{' '}
                  <code>&le; 8ms</code> for cached <code>409/200</code> replays.
                </li>
                <li>
                  <strong>Arrow 4 &rarr; Durability (RPO):</strong> &ldquo;Without double-charging&rdquo; fails if a
                  crash erases the idempotency record right after charging the card. Setting <code>RPO = 0</code> across
                  a single-AZ failure forces synchronous WAL replication before responding.
                </li>
                <li>
                  <strong>Arrow 5 &rarr; In-Flight Concurrency:</strong> If two identical retries arrive 2 ms apart
                  while the first is still pending with the bank, the second must immediately receive{' '}
                  <code>409 Retry-After</code> rather than launching a parallel charge or hanging open.
                </li>
              </ol>
              <p>
                Notice the <strong>Falsifiability Litmus Test</strong>: every single one of those 5 boxes can be turned
                directly into an automated integration test or load-test assertion.
              </p>
            </div>
          ),
          references: [
            {
              label: 'Software Engineering Economics (Defect Cost Escalation)',
              authors: 'Barry W. Boehm',
              year: 1981,
              note: 'Prentice Hall — foundational empirical analysis of defect-repair cost growth from requirements through operations.',
            },
          ],
        },
        {
          id: 'swe-01-s2-rework-economics',
          title: 'The 10x–100x Rework Economics Curve',
          subtitle: 'Empirical cost of fixing a flawed assumption across SDLC phases',
          tag: 'Economics',
          fragments: 1,
          takeaway:
            'Pre-code alignment spends hours to prevent multi-team schema rewrites, backfills, and customer remediation after launch.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Relative Cost to Fix a Requirements / Design Defect (Log Scale)"
                defaultScale="log"
                items={[
                  {
                    label: 'Requirements & RFC Review',
                    sublabel: 'Edit 1 paragraph + state diagram before coding',
                    value: 1,
                    displayValue: '1x (hours)',
                    tone: 'ok',
                  },
                  {
                    label: 'Architecture & Schema Design',
                    sublabel: 'Revise interface contracts & migrations pre-impl',
                    value: 4,
                    displayValue: '3x–5x',
                    tone: 'accent',
                  },
                  {
                    label: 'Implementation & Unit Test',
                    sublabel: 'Rewrite service logic, mocks, and PR tests',
                    value: 12,
                    displayValue: '10x–15x',
                    tone: 'warn',
                  },
                  {
                    label: 'Integration & Staging QA',
                    sublabel: 'Cross-team contract rework + environment resets',
                    value: 30,
                    displayValue: '25x–40x',
                    tone: 'warn',
                  },
                  {
                    label: 'Production Post-Launch',
                    sublabel: 'Outage triage + live Expand–Contract backfill + dual-version SDK support',
                    value: 100,
                    displayValue: '80x–100x+',
                    tone: 'danger',
                  },
                ]}
                footnote="Based on Boehm (1981), NIST / McConnell empirical ranges: exact multiplier scales with blast radius (number of persistent schemas & external callers)."
              />
              <Fragment index={1}>
                <Callout kind="production" title="Why Production Fixes Explode to 100x">
                  In modern distributed systems, a post-launch requirements fix rarely means editing one function. It
                  requires zero-downtime database backfills, backward-compatible wire migrations for old mobile clients,
                  customer ledger reconciliation, and coordinating 3–6 sibling teams.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice the chart uses a <strong>logarithmic scale</strong>: each step up the Software Development
                Lifecycle (SDLC) multiplies the labor required to fix the exact same misunderstanding.
              </p>
              <ul>
                <li>
                  <strong>At Requirements / RFC Review (1x):</strong> Changing idempotency scope or adding a{' '}
                  <code>payload_hash</code> check takes 15 minutes of editing one paragraph before code exists.
                </li>
                <li>
                  <strong>At Implementation / Integration (10x–40x):</strong> Engineers have already written handlers,
                  unit mocks, database migrations, and staging fixtures—now everything must be rewritten and re-tested.
                </li>
                <li>
                  <strong>In Production Post-Launch (80x–100x+):</strong> Live user data is already stored under the
                  flawed schema. Fixing it safely requires an <strong>Expand–Contract backfill</strong> (adding new
                  columns, dual-writing new traffic, migrating millions of historical rows without locking tables, then
                  retiring old columns) plus <strong>dual-version SDK support</strong> because old mobile apps already on
                  customers&apos; phones cannot be updated instantaneously. Add customer refunds and 3–6 coordinating
                  teams, and a 2-hour spec gap becomes a 3-week multi-team project.
                </li>
              </ul>
              <p>
                <em>Agile clarification:</em> Agile rejects bloated 6-month waterfall binders that sit unread—not
                1-to-2-page falsifiable invariants written right before a sprint.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'swe-01-furps-iso-nfr',
      number: '1.1.2',
      title: 'Functional vs. Non-Functional Requirements (FURPS+ & ISO/IEC 25010:2023)',
      depth: 'mechanism',
      summary:
        'Separating behavioral features from quantitative quality attributes—latency percentiles, durability RPO/RTO, evolvability, and safety—and budgeting them end-to-end.',
      terms: ['FURPS+', 'ISO/IEC 25010:2023', 'Non-Functional Requirement', 'SLI Budget'],
      slides: [
        {
          id: 'swe-01-s3-furps-iso',
          title: 'FURPS+ & ISO/IEC 25010:2023 Quality Attribute Taxonomy',
          subtitle: 'Functional requirements tell you what the system does; NFRs dictate its architecture',
          tag: 'Taxonomy',
          fragments: 2,
          takeaway:
            'Architecture is driven primarily by Non-Functional Requirements (latency, durability, evolvability, safety), not by CRUD feature lists.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">FURPS+ Model (Grady / HP)</div>
                  <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>F — Functionality</span>
                      <span>Domain features, authZ, auditability</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--teal)' }}>U — Usability</span>
                      <span>API ergonomics, error clarity, latency feel</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>R — Reliability</span>
                      <span>Availability SLO, RPO/RTO durability, fault isolation</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>P — Performance</span>
                      <span>p50/p99/p99.9 latency, throughput, memory ceiling</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>S — Supportability</span>
                      <span>Evolvability, observability, zero-downtime deploy</span>
                    </div>
                    <div className="kv-row">
                      <span className="mono" style={{ fontWeight: 700 }}>+ Constraints</span>
                      <span>Design, implementation, interface &amp; compliance</span>
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">ISO/IEC 25010:2023 (9 Quality Characteristics)</div>
                  <div className="kv-list" style={{ fontSize: '0.77rem' }}>
                    <div className="kv-row">
                      <span style={{ fontWeight: 650 }}>1. Functional Suitability</span>
                      <span className="mono">Completeness, correctness</span>
                    </div>
                    <div className="kv-row">
                      <span style={{ fontWeight: 650 }}>2. Performance Efficiency</span>
                      <span className="mono">Time, resources, capacity</span>
                    </div>
                    <div className="kv-row">
                      <span style={{ fontWeight: 650 }}>3. Compatibility</span>
                      <span className="mono">Coexistence, interoperability</span>
                    </div>
                    <div className="kv-row">
                      <span style={{ fontWeight: 650 }}>4. Interaction Capability</span>
                      <span className="mono">Self-descriptiveness, inclusivity</span>
                    </div>
                    <div className="kv-row">
                      <span style={{ fontWeight: 650 }}>5. Reliability</span>
                      <span className="mono">Availability, fault tolerance</span>
                    </div>
                    <div className="kv-row">
                      <span style={{ fontWeight: 650 }}>6. IT Security</span>
                      <span className="mono">Confidentiality, integrity, resistance</span>
                    </div>
                    <div className="kv-row">
                      <span style={{ fontWeight: 650 }}>7. Maintainability</span>
                      <span className="mono">Modularity, modifiability, testability</span>
                    </div>
                    <div className="kv-row">
                      <span style={{ fontWeight: 650 }}>8. Flexibility</span>
                      <span className="mono">Adaptability, scalability</span>
                    </div>
                    <div className="kv-row">
                      <span style={{ fontWeight: 650, color: 'var(--danger)' }}>9. Safety (New 2023)</span>
                      <span className="mono">Fail-safe, hazard bounds</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Core NFR Metrics Decoded On-Canvas</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: '0.6rem',
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.45,
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong className="mono" style={{ color: 'var(--accent)' }}>SLI (Service Level Indicator):</strong>{' '}
                    The exact measured metric (e.g., % of requests under 45ms or % returning 2xx) tracked to check an SLO
                    target.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>RPS (Requests Per Second):</strong>{' '}
                    The sustained arrival rate of traffic the service must handle while still meeting its latency bound.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong className="mono" style={{ color: 'var(--warn)' }}>RTO (Recovery Time Objective):</strong>{' '}
                    The maximum downtime allowed to restore healthy traffic after an outage (e.g., failover within 30s).
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Translating Vague Adjectives into Falsifiable NFR Contracts</div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                      gap: '0.6rem',
                      fontSize: '0.78rem',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, color: 'var(--danger)' }}>Vague Wish</div>
                      <div className="mono">&quot;Durable storage&quot;</div>
                      <div style={{ fontWeight: 700, color: 'var(--ok)', marginTop: '0.25rem' }}>Falsifiable Spec</div>
                      <div className="mono">RPO = 0 across 1 AZ loss; RTO &le; 30s</div>
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, color: 'var(--danger)' }}>Vague Wish</div>
                      <div className="mono">&quot;Low-latency API&quot;</div>
                      <div style={{ fontWeight: 700, color: 'var(--ok)', marginTop: '0.25rem' }}>Falsifiable Spec</div>
                      <div className="mono">p99 &le; 45ms at 2.5k RPS; 200B payload</div>
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, color: 'var(--danger)' }}>Vague Wish</div>
                      <div className="mono">&quot;Easy to evolve&quot;</div>
                      <div style={{ fontWeight: 700, color: 'var(--ok)', marginTop: '0.25rem' }}>Falsifiable Spec</div>
                      <div className="mono">Zero-downtime schema migration; 2-quarter SDK window</div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Why NFRs Cannot Be Bolted On Later">
                  You can add a new functional endpoint in an afternoon, but changing RPO from 5 minutes to 0, or cutting
                  p99 from 300ms to 20ms, forces fundamental shifts in replication topology, caching, and consistency
                  models.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Frameworks like <strong>FURPS+</strong> and <strong>ISO/IEC 25010:2023</strong> act as systematic
                checklists so an architecture team never overlooks a critical constraint before coding. Notice how the
                2023 update to ISO 25010 added <strong>Safety</strong> (fail-safe limits and hazard bounds), renamed
                Portability to <strong>Flexibility</strong> (cloud scalability and adaptability), and renamed Usability
                to <strong>Interaction Capability</strong>.
              </p>
              <p>
                To turn any quality category into an engineering contract, pair three elements:
              </p>
              <ol>
                <li>
                  <strong>Workload envelope:</strong> Name the traffic volume and payload size (e.g.,{' '}
                  <code>2,500 RPS</code>, 200-byte JSON body).
                </li>
                <li>
                  <strong>Quantile or bound (SLI):</strong> Measure percentiles like <code>p50</code> (median),{' '}
                  <code>p99</code>, or <code>p99.9</code>—never a vague &ldquo;average.&rdquo;
                </li>
                <li>
                  <strong>Failure boundary:</strong> State exact <code>RPO</code> (data loss tolerance) and{' '}
                  <code>RTO</code> (recovery speed) under a concrete failure like single-AZ loss.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'swe-01-s3b-worked-nfr-numbers',
          title: 'Worked Example: Plugging Small Numbers into NFR Budgets',
          subtitle: 'Verify latency and availability arithmetic by hand before reading the general formulas',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'Serial hops add latencies and multiply failure risk; parallel fan-out amplifies the chance that at least one call hits its slow tail.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Case A: k = 3 Serial Hops (Latencies Add)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    One request waits sequentially for 3 hops plus network wire time:
                  </p>
                  <div
                    className="mono"
                    style={{
                      marginTop: '0.5rem',
                      padding: '0.5rem',
                      borderRadius: 6,
                      background: 'var(--bg-elevated)',
                      fontSize: '0.78rem',
                      lineHeight: 1.55,
                    }}
                  >
                    Gateway (8ms) + Auth (12ms) + Ledger (20ms) + Net (3ms)
                    <br />= <strong>43 ms</strong> (fits inside a 45ms budget)
                  </div>
                  <p style={{ margin: '0.45rem 0 0', fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                    Every serial hop steals directly from the end-to-end budget.
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Case B: k = 4 Parallel Calls (Tail Amplifies)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    A parent endpoint fires <strong>4 independent calls in parallel</strong> and waits for all 4. Each
                    call meets <span className="mono">p99 &le; 40ms</span> (99% fast, 1% slow):
                  </p>
                  <div
                    className="mono"
                    style={{
                      marginTop: '0.5rem',
                      padding: '0.5rem',
                      borderRadius: 6,
                      background: 'var(--bg-elevated)',
                      fontSize: '0.78rem',
                      lineHeight: 1.55,
                    }}
                  >
                    P(all 4 fast) = 0.99 &times; 0.99 &times; 0.99 &times; 0.99 = 0.99^4 = 0.9606
                    <br />
                    P(&ge;1 slow) = 1 &minus; 0.99^4 = <strong>3.94%</strong> (~4x worse!)
                  </div>
                  <p style={{ margin: '0.45rem 0 0', fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                    Even though every child hits p99, the parent drops to ~p96!
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Case C: 2 Serial Hard Dependencies at 99.9% Availability</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Suppose Checkout (<span className="mono">99.9%</span> uptime) synchronously requires Auth (
                    <span className="mono">99.9%</span> uptime) on every request, and they fail independently. Both must
                    be healthy at the exact same moment:
                  </p>
                  <div
                    className="mono"
                    style={{
                      marginTop: '0.45rem',
                      padding: '0.5rem',
                      borderRadius: 6,
                      background: 'var(--bg-elevated)',
                      fontSize: '0.79rem',
                    }}
                  >
                    A_sys = 0.999 &times; 0.999 = 0.998001 &approx; <strong>99.8%</strong> (monthly downtime doubles
                    from ~43 min to ~86 min)
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Verify on Paper Before Writing the General Formula">
                  Counting serial hops (<span className="mono">m</span>) and parallel fan-out (<span className="mono">k</span>)
                  with concrete numbers prevents promising impossible parent SLAs like{' '}
                  <span className="mono">p99 &le; 45ms</span> over 4 slow dependencies.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Before reading the generalized algebra on the next slide, check these three small calculations by hand:
              </p>
              <ul>
                <li>
                  <strong>Case A (Serial Latency Addition):</strong> When Service A calls B and then C one after another,
                  each request pays every hop&apos;s latency in sequence. With <code>k = 3</code> service hops (8ms + 12ms
                  + 20ms) plus 3ms network overhead, 43ms leaves only 2ms of safety margin below a 45ms ceiling.
                </li>
                <li>
                  <strong>Case B (Parallel Fan-Out Tail Amplification):</strong> Why does running 4 calls in parallel hurt
                  tail latency? Because the parent cannot respond until the <em>slowest</em> of the 4 finishes. If each
                  call has a 99% chance (<code>0.99</code>) of finishing on time, the chance that all 4 independently
                  finish on time is <code>0.99^4 = 0.960596</code>. Subtracting from 1 gives{' '}
                  <code>1 - 0.960596 = 0.039404</code>, or <strong>3.94%</strong> of parent requests hitting a tail
                  stall—nearly 4 times worse than 1%!
                </li>
                <li>
                  <strong>Case C (Serial Availability Multiplication):</strong> If two independent <code>99.9%</code>{' '}
                  services are both mandatory on the critical path, the combined uptime is{' '}
                  <code>0.999 &times; 0.999 = 0.998001 &approx; 99.8%</code>. Every hard dependency you add erodes your
                  uptime budget.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'swe-01-s4-budget-derivation',
          title: 'Quantitative NFR Budgeting: Tail Latency & Availability Bounds',
          subtitle: 'Composing component budgets when a request fans out across k downstream calls',
          tag: 'Quantitative Spec',
          fragments: 1,
          takeaway:
            'Independent p99 requirements do not compose linearly: fan-out across k parallel calls amplifies tail hit probability by 1 - (1 - p)^k.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Variable Definitions (Read Alongside Each Step)</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.45rem 0.9rem',
                    fontSize: '0.78rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>L_total, L_hop:</span>{' '}
                    End-to-end latency budget and individual sequential hop latencies (in ms).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>k, t_99:</span>{' '}
                    Number of parallel fan-out RPC calls (<span className="mono">k</span>) and single-call p99 cutoff (
                    <span className="mono">t_99</span>).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>q:</span>{' '}
                    Maximum allowed per-leaf tail probability so the combined parent still meets p99 (0.01).
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>m, A_i, A_sys:</span>{' '}
                    Number of serial hard dependencies (<span className="mono">m</span>), each uptime (
                    <span className="mono">A_i</span>), and combined uptime (<span className="mono">A_sys</span>).
                  </div>
                </div>
              </div>

              <Derivation
                title="Deriving Component Latency & Availability Budgets Under Fan-Out k"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. End-to-End Serial Budget',
                    tex: 'L_{\\text{total}} = L_{\\text{gateway}} + L_{\\text{auth}} + L_{\\text{ledger}} + L_{\\text{network}} \\le 45\\text{ ms}',
                    note: 'L_total is total request time; sequential critical-path hops (L_gateway, L_auth, L_ledger, L_network) sum directly under the 45 ms budget.',
                  },
                  {
                    label: '2. Parallel Fan-Out Tail Amplification',
                    tex: 'P(\\text{at least 1 of } k \\text{ calls exceeds } t_{99}) = 1 - (0.99)^k',
                    note: 'For k parallel calls each fast 99% of the time (under t_99), k = 10 gives 1 - 0.99^10 = 9.56% of parent requests hitting a slow tail!',
                  },
                  {
                    label: '3. Required Per-Leaf Quantile',
                    tex: '1 - (1 - q)^k \\le 0.01 \\implies q \\le 1 - 0.99^{1/k} \\approx \\frac{0.01}{k}',
                    note: 'Solving for per-leaf failure rate q: for k = 10 parallel leaves to achieve parent p99 (0.01), each leaf must hit q <= 0.001 (p99.9).',
                  },
                  {
                    label: '4. Serial Availability Upper Bound',
                    tex: 'A_{\\text{sys}} = \\prod_{i=1}^{m} A_i \\implies \\text{if } m=3 \\text{ at } 99.9\\%,\\; A_{\\text{sys}} = 0.999^3 \\approx 99.7\\%',
                    note: 'Over m serial hard dependencies with uptimes A_i, system uptime A_sys multiplies; degrade non-critical features via fail-open rules.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Tail & Dependency Budgeting Rule">
                  Never promise a parent <span className="mono">99.99%</span> availability or{' '}
                  <span className="mono">p99 &le; 45ms</span> if your specification includes synchronous hard
                  dependencies with weaker guarantees or unhedged fan-out.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                This derivation is a classic catch during senior architecture reviews: a spec promises{' '}
                <code>p99 &le; 50ms</code> and <code>99.99%</code> uptime, while the design makes 8–10 synchronous
                downstream calls. Step 3 shows the mathematical price: to keep the parent at <code>p99</code> (1% slow)
                across <code>k = 10</code> parallel leaves, every leaf needs roughly <code>q &le; 0.01 / 10 = 0.001</code>{' '}
                (<code>p99.9</code>—ten times stricter!).
              </p>
              <p>
                When the math reveals an impossible budget, specs have three practical levers:
              </p>
              <ul>
                <li>
                  <strong>Cut synchronous hops:</strong> Batch data or move non-urgent work (like analytics or emails)
                  off the critical path into background queues.
                </li>
                <li>
                  <strong>Use hedged requests:</strong> If a read call has not replied after its <code>p95</code>{' '}
                  latency, fire a duplicate read to a replica and accept whichever answers first.
                </li>
                <li>
                  <strong>Declare fail-open boundaries:</strong> Explicitly mark non-critical calls (such as promo
                  banners or fraud hints) as <em>fail-open</em>—if they time out after 10ms, return a safe default so{' '}
                  <code>m</code> only counts truly mandatory dependencies.
                </li>
              </ul>
            </div>
          ),
        },
      ],
    },
    {
      id: 'swe-01-state-invariant-specs',
      number: '1.1.3',
      title: 'State & Invariant Specifications: Making Illegal States Unrepresentable',
      depth: 'internals',
      summary:
        'Using Hoare triples {P} C {Q}, explicit frame conditions, state-machine transition matrices, and algebraic sum types to eliminate invalid runtime combinations at compile time.',
      terms: ['Hoare Triple', 'Precondition', 'Postcondition', 'Frame Condition', 'Algebraic Data Type'],
      slides: [
        {
          id: 'swe-01-s5a-transition-matrix',
          title: 'Total State-Transition Matrices & Contract Conditions',
          subtitle: 'Filling every (State, Event) cell before writing code or formal Hoare notation',
          tag: 'State Matrix',
          fragments: 2,
          takeaway:
            'A specification is total only when every combination of current state and incoming event maps to an explicit next state or deterministic error code.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Three Parts of Every Operation Contract</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Precondition:</strong> What must hold <em>before</em> running (e.g.,{' '}
                      <span className="mono">state == Pending</span> and <span className="mono">amount &gt; 0</span>).
                    </li>
                    <li>
                      <strong>Postcondition:</strong> What is guaranteed <em>after</em> running (e.g.,{' '}
                      <span className="mono">state == Settled</span> and debits equal credits).
                    </li>
                    <li>
                      <strong>Frame Condition:</strong> What must remain <em>untouched</em> (e.g., other merchants&apos;
                      balances and closed ledger epochs do not change).
                    </li>
                  </ul>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Total vs. Partial Transition Functions</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    A <strong>partial</strong> spec only defines the happy path (e.g., <span className="mono">Pending + Settle</span>)
                    and leaves unexpected inputs blank—forcing engineers to guess. A <strong>total</strong> spec fills{' '}
                    <em>every</em> cell in the <span className="mono">(State, Event)</span> grid with either a next
                    state or an exact error code.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ overflowX: 'auto' }}>
                  <div className="panel-box-title">3&times;3 Total Transition Matrix: PaymentCharge</div>
                  <table
                    style={{
                      width: '100%',
                      borderCollapse: 'collapse',
                      fontSize: '0.76rem',
                      textAlign: 'left',
                    }}
                  >
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-strong)' }}>
                        <th style={{ padding: '0.42rem 0.5rem' }}>Current State \ Event</th>
                        <th style={{ padding: '0.42rem 0.5rem' }}>Create(K, payload)</th>
                        <th style={{ padding: '0.42rem 0.5rem' }}>Settle(tx_id)</th>
                        <th style={{ padding: '0.42rem 0.5rem' }}>Reverse(reason)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td className="mono" style={{ padding: '0.42rem 0.5rem', fontWeight: 700, color: 'var(--accent)' }}>
                          Pending(K, hash)
                        </td>
                        <td style={{ padding: '0.42rem 0.5rem' }}>
                          Same hash &rarr; <span className="mono">409 Retry-After</span>
                          <br />
                          Diff hash &rarr; <span className="mono">422 Mismatch</span>
                        </td>
                        <td style={{ padding: '0.42rem 0.5rem', background: 'var(--ok-soft)' }}>
                          <strong>&rarr; Settled(tx_id)</strong>
                          <br />
                          <span className="mono">200 OK</span>
                        </td>
                        <td style={{ padding: '0.42rem 0.5rem', background: 'var(--warn-soft)' }}>
                          <strong>&rarr; Reversed(reason)</strong>
                          <br />
                          <span className="mono">200 Voided</span>
                        </td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td className="mono" style={{ padding: '0.42rem 0.5rem', fontWeight: 700, color: 'var(--ok)' }}>
                          Settled(tx_id)
                        </td>
                        <td style={{ padding: '0.42rem 0.5rem' }}>
                          Same hash &rarr; <span className="mono">200 Replay</span>
                          <br />
                          Diff hash &rarr; <span className="mono">422 Mismatch</span>
                        </td>
                        <td style={{ padding: '0.42rem 0.5rem' }}>
                          Same tx &rarr; <span className="mono">200 Replay</span>
                          <br />
                          Diff tx &rarr; <span className="mono">409 Conflict</span>
                        </td>
                        <td style={{ padding: '0.42rem 0.5rem', background: 'var(--warn-soft)' }}>
                          <strong>&rarr; Reversed(tx_id, reason)</strong>
                          <br />
                          <span className="mono">200 Refunded</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ padding: '0.42rem 0.5rem', fontWeight: 700, color: 'var(--danger)' }}>
                          Reversed(reason)
                        </td>
                        <td style={{ padding: '0.42rem 0.5rem' }}>
                          Same hash &rarr; <span className="mono">200 Replay</span>
                          <br />
                          Diff hash &rarr; <span className="mono">422 Mismatch</span>
                        </td>
                        <td style={{ padding: '0.42rem 0.5rem', background: 'var(--danger-soft)' }}>
                          <strong>Blocked (No-op)</strong>
                          <br />
                          <span className="mono">409 TerminalState</span>
                        </td>
                        <td style={{ padding: '0.42rem 0.5rem' }}>
                          Same reason &rarr; <span className="mono">200 Replay</span>
                          <br />
                          Diff reason &rarr; <span className="mono">409 Conflict</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Blank Cells Are Bug Factories">
                  Whenever a spec leaves a <span className="mono">(State, Event)</span> cell blank, one developer will
                  throw an unhandled 500 crash while another silently overwrites a settled or reversed payment.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Before writing mathematical notation on the next slide, build the <strong>3&times;3 matrix</strong> by
                hand. With 3 legal states (<code>Pending</code>, <code>Settled</code>, <code>Reversed</code>) and 3
                possible API events (<code>Create</code>, <code>Settle</code>, <code>Reverse</code>), there are exactly
                9 combinations.
              </p>
              <ul>
                <li>
                  <strong>Happy paths</strong> appear in only 3 cells (<code>Pending &rarr; Settled</code>,{' '}
                  <code>Pending &rarr; Reversed</code>, and <code>Settled &rarr; Reversed</code>).
                </li>
                <li>
                  <strong>The other 6 cells are where production bugs hide:</strong> What if a retry calls{' '}
                  <code>Settle</code> on an already <code>Settled</code> charge? If the <code>tx_id</code> matches, we
                  return an idempotent <code>200 Replay</code>; if a different transaction tries to settle it, we reject
                  with <code>409 Conflict</code>. What if someone calls <code>Settle</code> after <code>Reversed</code>?
                  We enforce a strict terminal-state invariant and return <code>409 TerminalState</code> without mutating
                  any balance (preserving the <strong>Frame Condition</strong>).
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'swe-01-s5-hoare-state-machine',
          title: 'Hoare Triples & State-Machine Transition Contracts',
          subtitle: 'Formalizing pre/postconditions, frame conditions, and terminal invariants',
          tag: 'Internals',
          fragments: 1,
          takeaway:
            'Every mutating API needs a precondition P, postcondition Q, frame condition (what stays untouched), and an explicit rejection path for invalid transitions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Hoare Triple Contract</div>
                  <MathFormula display tex={'\\{P\\}\\; C \\;\\{Q\\} \\quad \\text{with Frame } \\mathcal{F}'} />
                  <ul style={{ margin: '0.4rem 0 0', paddingLeft: '1.1rem', fontSize: '0.8rem', lineHeight: 1.5 }}>
                    <li>
                      <strong>Precondition <MathFormula tex="P" />:</strong> Must hold before command <MathFormula tex="C" /> runs (e.g.,{' '}
                      <span className="mono">amount &gt; 0 &and; state = Pending</span>).
                    </li>
                    <li>
                      <strong>Postcondition <MathFormula tex="Q" />:</strong> Guaranteed on return (e.g.,{' '}
                      <span className="mono">sum(debits) = sum(credits)</span>).
                    </li>
                    <li>
                      <strong>Frame <MathFormula tex="\\mathcal{F}" />:</strong> Unrelated merchant balances and closed
                      ledger epochs MUST NOT mutate.
                    </li>
                  </ul>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Idempotent Charge State Trace</div>
                  <StateTrace
                    title="PaymentCharge State Machine"
                    columns={['Field / Invariant', 'Value', 'Transition']}
                    steps={[
                      {
                        label: '1. Init (Create K1, $50)',
                        summary: 'New idempotency key K1 creates Pending charge; payload SHA-256 recorded.',
                        status: 'normal',
                        state: {
                          State: 'Pending(K1)',
                          PayloadHash: 'sha256(USD,5000)',
                          TxId: 'None',
                          LedgerSum: '0 (uncommitted)',
                        },
                      },
                      {
                        label: '2. Retry (K1, $50)',
                        summary: 'Precondition holds: K1 matches & hash matches -> return 409 In-Flight.',
                        status: 'ok',
                        state: {
                          State: 'Pending(K1)',
                          PayloadHash: 'sha256(USD,5000)',
                          TxId: 'None',
                          LedgerSum: '0 (no double write)',
                        },
                      },
                      {
                        label: '3. Key Reuse Attack (K1, $99)',
                        summary: 'Precondition violated: hash mismatch! Reject 422 without mutating charge.',
                        status: 'fault',
                        state: {
                          State: 'Pending(K1)',
                          PayloadHash: 'MISMATCH (!= $99)',
                          TxId: 'None',
                          LedgerSum: '0 (frame preserved)',
                        },
                      },
                      {
                        label: '4. Settle(tx_882)',
                        summary: 'Postcondition: State -> Settled; double-entry balanced.',
                        status: 'ok',
                        state: {
                          State: 'Settled(tx_882)',
                          PayloadHash: 'sha256(USD,5000)',
                          TxId: 'tx_882',
                          LedgerSum: '+5000 / -5000 (0)',
                        },
                      },
                    ]}
                  />
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="invariant" title="Total vs. Partial Transition Functions">
                  Never leave a cell blank in a state-transition table. For every <span className="mono">(State, Event)</span>{' '}
                  pair, specify either the next state or the exact deterministic error code (e.g.,{' '}
                  <span className="mono">Settled + Settle -&gt; IdempotentReplay(200)</span> vs.{' '}
                  <span className="mono">Reversed + Settle -&gt; TerminalState(409)</span>).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                A <strong>Hoare triple</strong> <code>&#123;P&#125; C &#123;Q&#125;</code> is compact shorthand for the
                matrix contract you just built: if precondition <code>P</code> is true before command <code>C</code>{' '}
                executes, then postcondition <code>Q</code> is guaranteed when <code>C</code> finishes, while everything
                listed in Frame <code>F</code> remains untouched.
              </p>
              <p>
                Step through all four beats of the interactive <strong>PaymentCharge State Machine</strong> trace on the
                right:
              </p>
              <ol>
                <li>
                  <strong>Init:</strong> Key <code>K1</code> arrives with $50. The server stores a SHA-256 fingerprint
                  of the payload alongside <code>Pending(K1)</code>; nothing is posted to the ledger yet.
                </li>
                <li>
                  <strong>Retry:</strong> The client retries <code>K1</code> with $50. Both key and hash match, so the
                  system returns <code>409 In-Flight</code> without creating a second charge.
                </li>
                <li>
                  <strong>Key Reuse Attack / Bug:</strong> A client sends <code>K1</code> with $99. Precondition{' '}
                  <code>hash == stored_hash</code> fails! The handler immediately returns <code>422</code> while keeping
                  the existing charge and ledger untouched (frame preserved).
                </li>
                <li>
                  <strong>Settle:</strong> Only after <code>tx_882</code> confirms does state move to{' '}
                  <code>Settled</code>, posting balanced debit/credit entries (<code>+5000 / -5000 = 0</code>).
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'swe-01-s6-illegal-states-code',
          title: 'Making Illegal States Unrepresentable in Types & Schemas',
          subtitle: 'Collapsing 2^n boolean flags into exact algebraic variants',
          tag: 'Type-Level Spec',
          fragments: 1,
          takeaway:
            'Representing state with independent booleans creates exponential illegal combinations; algebraic sum types make invalid states unconstructable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Boolean-Bag Anti-Pattern vs. Algebraic State Specification"
                filename="charge_state.rs"
                language="rust"
                code={RUST_ALGEBRAIC_SPEC_CODE}
                steps={[
                  {
                    title: 'Boolean-Bag Combinatorial Explosion',
                    lines: [1, 2, 3, 4, 5, 6, 7, 8],
                    tag: 'Anti-Pattern',
                    explanation:
                      'Three booleans + two Option fields create 2^3 * 2 * 2 = 32 combinations, of which only 3 are domain-valid (e.g., is_settled=true && tx_id=None is possible!).',
                  },
                  {
                    title: 'Exact Algebraic Sum Type',
                    lines: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
                    tag: 'Invariant',
                    explanation:
                      'Each variant carries ONLY the fields valid in that state: Settled guarantees tx_id exists; Pending cannot hold a tx_id.',
                  },
                  {
                    title: 'Exhaustive Transition Enforcement',
                    lines: [26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39],
                    tag: 'Pre/Postcondition',
                    explanation:
                      'Pattern matching forces explicit handling of Settled and Reversed preconditions at compile time—no silent state overwrite is possible.',
                  },
                ]}
              />
              <Fragment index={1}>
                <CheckQuestion
                  prompt="A payment service stores is_authorized (bool), is_captured (bool), and refund_id (Option<String>) on one SQL row. After a timeout bug, production has 140 rows with is_authorized = false and is_captured = true. Which structural specification change prevents this class of defect?"
                  scenario="Post-incident architecture review on a core ledger service."
                  options={[
                    { id: 'a', label: 'Add a nightly cron job that deletes rows where is_captured && !is_authorized.' },
                    {
                      id: 'b',
                      label:
                        'Replace the boolean flags with a single algebraic state enum (Authorized | Captured(tx) | Refunded(tx, refund_id)) plus a SQL CHECK/trigger enforcing variant invariants.',
                    },
                    { id: 'c', label: 'Increase unit test line coverage from 80% to 95% on the capture handler.' },
                    { id: 'd', label: 'Move the boolean flags into a Redis cache with a 1-hour TTL.' },
                  ]}
                  correctId="b"
                  explanation="Nightly cleanup only hides symptoms after data corruption occurs, and unit tests only cover scenarios authors think to test. Replacing orthogonal booleans with a discriminated sum type (and matching DB CHECK constraints) makes the illegal combination unrepresentable."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Coined in the OCaml/Rust community by Yaron Minsky, &ldquo;make illegal states unrepresentable&rdquo;
                bridges requirements engineering and type systems. Walk through the three steps of the Rust example:
              </p>
              <ol>
                <li>
                  <strong>Lines 1–8 (Boolean-Bag Anti-Pattern):</strong> Three booleans plus two nullable fields create{' '}
                  <code>2&sup3; &times; 2 &times; 2 = 32</code> possible combinations—for instance,{' '}
                  <code>is_settled = true</code> with <code>tx_id = None</code>, or both <code>is_pending</code> and{' '}
                  <code>is_reversed</code> true simultaneously.
                </li>
                <li>
                  <strong>Lines 10–24 (Algebraic Sum Type):</strong> A Rust <code>enum</code> (also called a tagged union
                  or discriminated union in TypeScript/SQL modeling) guarantees that <code>Settled</code> always carries
                  a <code>tx_id</code>, while <code>Pending</code> cannot hold a <code>tx_id</code> at all.
                </li>
                <li>
                  <strong>Lines 26–39 (Exhaustive Transition Enforcement):</strong> The compiler forces{' '}
                  <code>settle()</code> to handle all three variants explicitly—so adding a new state later triggers
                  compile errors anywhere a transition was forgotten.
                </li>
              </ol>
              <p>
                In SQL databases that lack native sum types, enforce the exact same invariant with a single{' '}
                <code>status</code> enum column plus a <code>CHECK</code> constraint—for example:{' '}
                <code>CHECK (status &lt;&gt; &apos;SETTLED&apos; OR tx_id IS NOT NULL)</code>. That is why Option B in
                the retrieval check is the only structural cure.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
