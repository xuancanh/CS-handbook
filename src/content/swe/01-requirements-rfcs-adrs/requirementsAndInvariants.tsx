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
                Trace the hand example carefully: a PM writes &ldquo;Support fast payment retries without
                double-charging.&rdquo; That single sentence conceals five orthogonal engineering decisions:
              </p>
              <ul>
                <li>
                  <strong>Identity scope &amp; TTL:</strong> Is an idempotency key unique globally or per{' '}
                  <code>(merchant_id, idempotency_key)</code>? How long is it retained (24 hours vs. forever)?
                </li>
                <li>
                  <strong>Conflict semantics:</strong> If a buggy client reuses an existing key with a{' '}
                  <em>different</em> amount, does the server silently replay the old charge or reject with{' '}
                  <code>422 Unprocessable Content</code>?
                </li>
                <li>
                  <strong>In-flight concurrency:</strong> If two identical requests arrive 2 ms apart while the first is
                  still talking to the card network, does the second block, return <code>409 Conflict</code>, or spawn a
                  second upstream capture?
                </li>
              </ul>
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
                A common misconception is that &ldquo;Agile&rdquo; eliminates upfront specification. Agile rejects{' '}
                <em>6-month waterfall documents that go stale</em>, not 2-page falsifiable invariants. When a defect
                lives only in prose or an RFC, fixing it takes 15 minutes of discussion. Once that flawed assumption is
                cemented into a persistent database table, a public REST/Protobuf contract, and 4 downstream consumers,
                the cost explodes by two orders of magnitude.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">FURPS+ Model (Grady / HP)</div>
                  <div className="kv-list" style={{ fontSize: '0.8rem' }}>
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
                  <div className="kv-list" style={{ fontSize: '0.78rem' }}>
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
                Notice how <strong>ISO/IEC 25010:2023</strong> modernized the 2011 standard by adding{' '}
                <strong>Safety</strong> (fail-safe bounds and hazard warnings), renaming Portability to{' '}
                <strong>Flexibility</strong> (cloud scalability and adaptability), and renaming Usability to{' '}
                <strong>Interaction Capability</strong> (including self-descriptiveness).
              </p>
              <p>
                In Staff-level design reviews, every critical NFR must name: (1) the workload envelope (RPS, payload
                size, fan-out), (2) the quantile or bound (<span className="mono">p99</span>, never just &ldquo;average&rdquo;),
                and (3) the failure boundary (e.g., single-AZ outage vs. full-region partition).
              </p>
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Deriving Component Latency & Availability Budgets Under Fan-Out k"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. End-to-End Serial Budget',
                    tex: 'L_{\\text{total}} = L_{\\text{gateway}} + L_{\\text{auth}} + L_{\\text{ledger}} + L_{\\text{network}} \\le 45\\text{ ms}',
                    note: 'Sum of sequential critical-path hops must stay under the API p99 budget.',
                  },
                  {
                    label: '2. Parallel Fan-Out Tail Amplification',
                    tex: 'P(\\text{at least 1 of } k \\text{ calls exceeds } t_{99}) = 1 - (0.99)^k',
                    note: 'With k = 10 independent RPCs, 1 - 0.99^10 = 9.56% of parent requests hit a p99 tail!',
                  },
                  {
                    label: '3. Required Per-Leaf Quantile',
                    tex: '1 - (1 - q)^k \\le 0.01 \\implies q \\le 1 - 0.99^{1/k} \\approx \\frac{0.01}{k}',
                    note: 'For k = 10 parallel leaves to achieve parent p99, each leaf must meet p99.9 (q = 0.001).',
                  },
                  {
                    label: '4. Serial Availability Upper Bound',
                    tex: 'A_{\\text{sys}} = \\prod_{i=1}^{m} A_i \\implies \\text{if } m=3 \\text{ at } 99.9\\%,\\; A_{\\text{sys}} = 0.999^3 \\approx 99.7\\%',
                    note: 'Hard dependencies multiply unavailability; degrade non-critical features via fail-open specs.',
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
                This derivation is a classic Staff-level catch during RFC reviews: a product spec asks for{' '}
                <code>p99 &le; 50ms</code> and <code>99.99%</code> uptime, while the architecture fans out to 8
                downstream microservices synchronously. Writing down the exact fan-out math forces the spec either to
                cut synchronous hops, introduce hedged requests, or declare non-critical calls as async/degradable.
              </p>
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
          id: 'swe-01-s5-hoare-state-machine',
          title: 'Hoare Triples & State-Machine Transition Contracts',
          subtitle: 'Formalizing pre/postconditions, frame conditions, and terminal invariants',
          tag: 'Internals',
          fragments: 2,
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
                      <strong>Precondition <MathFormula tex="P" />:</strong> Must hold before <MathFormula tex="C" /> runs (e.g.,{' '}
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
                Two subtle production bugs disappear immediately when you write a Hoare-style state table:
              </p>
              <ol>
                <li>
                  <strong>Frame violations:</strong> Mutating a shared account row or bumping a sequence counter before
                  validating preconditions.
                </li>
                <li>
                  <strong>Non-idempotent key reuse:</strong> Failing to store the canonical request hash alongside the
                  idempotency key lets a client retry with modified parameters and silently receive an old receipt.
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
                  prompt="A payment service stores `is_authorized: bool`, `is_captured: bool`, and `refund_id: Option<String>` on one SQL row. After a timeout bug, production has 140 rows with `is_authorized = false` and `is_captured = true`. Which structural specification change prevents this class of defect?"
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
                bridges requirements engineering and type systems. In SQL databases that lack native sum types, you
                mirror the algebraic enum with a <code>status</code> column plus <code>CHECK</code> constraints (e.g.,{' '}
                <code>CHECK (status &lt;&gt; &apos;SETTLED&apos; OR tx_id IS NOT NULL)</code>).
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
