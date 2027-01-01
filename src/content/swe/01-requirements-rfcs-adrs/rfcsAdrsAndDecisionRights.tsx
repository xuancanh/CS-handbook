import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { RfcAdrTradeoffLab } from './labs/RfcAdrTradeoffLab';

const MADR_ADR_EXAMPLE = `# ADR-014: Use Transactional Outbox over Distributed 2PC for Ledger Events
- Status: Accepted (2025-11-12) | Decider (DACI): Staff Eng (Payments)
- Supersedes: None | Related RFC: RFC-2025-041

## Context and Problem Statement
Settlement must atomically update the PostgreSQL ledger balance AND publish
an event to Kafka for downstream invoicing and fraud scoring. RPO = 0.

## Decision Drivers
* p99 settlement write latency <= 45ms; zero lost events on pod crash
* No cross-broker XA/2PC coordinator lock blocking DB connections

## Considered Options
1. Dual-write (DB commit then Kafka produce) -> REJECTED (split-brain on crash)
2. Two-Phase Commit (XA/2PC) -> REJECTED (coordinator outage stalls DB locks)
3. PostgreSQL Transactional Outbox + CDC relay -> CHOSEN

## Consequences
* Positive: Single-DB ACID commit; at-least-once delivery guaranteed.
* Negative / Tax: Downstream consumers MUST be idempotent on event_id.`;

function DecisionTypeMatrixSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Decision governance matrix mapping Blast Radius versus Reversibility to Lightweight PR, Focused RFC, or Full RFC plus ADR and DACI"
    >
      {/* Axes */}
      <line x1="88" y1="186" x2="790" y2="186" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="88" y1="186" x2="88" y2="18" stroke="var(--border-strong)" strokeWidth="1.6" />

      <text x="439" y="208" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">
        Irreversibility (Type 2 Two-Way Door → Type 1 One-Way Door)
      </text>
      <text
        x="28"
        y="102"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fill="var(--text-muted)"
        transform="rotate(-90 28 102)"
      >
        Blast Radius
      </text>

      {/* Quadrant 1: Low Blast + Reversible */}
      <rect x="102" y="106" width="320" height="70" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="262" y="130" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Low Blast + Reversible (Type 2)
      </text>
      <text x="262" y="148" textAnchor="middle" fontSize="9.2" fill="var(--text)">
        Action: Ship directly via PR + automated CI checks
      </text>
      <text x="262" y="164" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        No RFC needed (e.g., internal helper refactor, flag-guarded UI)
      </text>

      {/* Quadrant 2: High Blast + Reversible */}
      <rect x="102" y="22" width="320" height="74" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="262" y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        High Blast + Reversible (Type 2)
      </text>
      <text x="262" y="63" textAnchor="middle" fontSize="9.2" fill="var(--text)">
        Action: 1-Page RFC + Feature Flag / Canary Rollback Plan
      </text>
      <text x="262" y="79" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Align affected teams; verify telemetry kill-switch before merge
      </text>

      {/* Quadrant 3: Low Blast + Irreversible */}
      <rect x="442" y="106" width="336" height="70" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="610" y="130" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Local Scope + Hard-to-Reverse (Type 1)
      </text>
      <text x="610" y="148" textAnchor="middle" fontSize="9.2" fill="var(--text)">
        Action: Local ADR (MADR) preserving rejected alternatives
      </text>
      <text x="610" y="164" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Captures storage/library lock-in rationale for future maintainers
      </text>

      {/* Quadrant 4: High Blast + Irreversible */}
      <rect x="442" y="22" width="336" height="74" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="610" y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        High Blast + Irreversible (Type 1 Gate)
      </text>
      <text x="610" y="63" textAnchor="middle" fontSize="9.2" fill="var(--text)">
        Action: Full RFC + Explicit Non-Goals + DACI + Signed ADR
      </text>
      <text x="610" y="79" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Public wire schemas, ledger PKs, auth protocols, data retention
      </text>
    </svg>
  );
}

export const rfcsAdrsAndDecisionRightsTopic: Topic = {
  id: 'swe-01-rfcs-adrs-decisions',
  number: '1.2',
  title: 'Lightweight RFCs, Architecture Decision Records (ADRs) & Decision Rights',
  summary:
    'Structuring high-leverage RFCs with explicit non-goals and blast-radius analysis, recording irreversible rationale in ADRs, resolving committee gridlock via DACI/RAPID, and governing 2024–2026 spec-driven AI-assisted engineering.',
  status: 'ready',
  sections: [
    {
      id: 'swe-01-rfcs-design-docs',
      number: '1.2.1',
      title: 'Lightweight RFCs: Non-Goals, Rejected Alternatives & Blast-Radius Analysis',
      depth: 'mechanism',
      summary:
        'Using Type 1 vs. Type 2 decision triage to apply lightweight RFCs where blast radius and irreversibility justify alignment, while keeping two-way doors fast.',
      terms: ['RFC', 'Design Doc', 'Non-Goals', 'Blast Radius', 'Type 1 / Type 2 Decision'],
      slides: [
        {
          id: 'swe-01-s1a-rfc-problem-vocab',
          title: 'Why Design Docs Exist: RFCs, Door Types & Blast Radius',
          subtitle: 'Core governance vocabulary before choosing how much process a change deserves',
          tag: 'Foundations',
          fragments: 1,
          takeaway:
            'Not every change needs a formal document; design review weight should match how hard a choice is to undo and how many teams it affects.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why Do Design Docs Exist?</div>
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Writing syntax is rarely the hard part of team software engineering—aligning multiple engineers on
                  shared data schemas, failure modes, and boundaries <em>before</em> code hardens is. A short design doc
                  surfaces disagreements in 30 minutes of reading rather than after 3 weeks of conflicting pull requests.
                </p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.7rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">RFC (Request for Comments)</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    A concise pre-code proposal (usually 1–4 pages) shared with peers to debate trade-offs and uncover
                    blind spots <strong>before</strong> committing to schemas or public APIs.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Type 1 vs. Type 2 Decisions</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>Type 1 (One-Way Door):</strong> Costly or near-impossible to reverse once shipped (public
                    APIs, ledger primary keys, auth tokens). <strong>Type 2 (Two-Way Door):</strong> Easy to revert or
                    swap later behind a flag or internal interface.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Blast Radius</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    How far the impact spreads if a change goes wrong—measured by persistent tables mutated, downstream
                    services/SDKs calling the contract, and live traffic exposed on rollout.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Explicit Non-Goals</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    An &ldquo;Out of Scope&rdquo; list inside an RFC naming attractive adjacent features you deliberately
                    refuse to build now, shielding the delivery timeline from scope creep.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="invariant" title="Process Follows Risk, Never Ritual">
                  Forcing a heavy RFC for a Type 2 internal refactor teaches engineers to resent reviews; skipping an RFC
                  for a Type 1 schema change causes 100x post-launch rework.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Beginners often think design docs exist either as bureaucratic red tape or as a rigid waterfall step. In
                healthy engineering teams, an <strong>RFC</strong> is simply the cheapest possible sandbox for testing an
                idea against your teammates&apos; experience before you pour concrete.
              </p>
              <ul>
                <li>
                  <strong>Type 1 vs. Type 2 (One-Way vs. Two-Way Doors):</strong> Swapping a local sorting helper or UI
                  button color is a Type 2 two-way door—if it breaks, revert the PR in 2 minutes. Choosing a payment
                  ledger&apos;s primary key or shipping a public webhook signature format to 5,000 external merchants is a
                  Type 1 one-way door—once shipped, reversing it takes months of dual-version support.
                </li>
                <li>
                  <strong>Blast Radius:</strong> Even a reversible change needs coordination if it touches 6 sibling teams
                  or 100% of checkout traffic simultaneously.
                </li>
                <li>
                  <strong>Non-Goals:</strong> Without an explicit Non-Goals section, reviewers naturally ask &ldquo;Can
                  this also support multi-currency?&rdquo;—and a crisp 2-week fix balloons into a stalled 4-month
                  rewrite.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'swe-01-s1-rfc-triage',
          title: 'Type 1 vs. Type 2 Triage & Blast-Radius Calibration',
          subtitle: 'Process weight must scale with irreversibility and cross-team blast radius—never apply blanket bureaucracy',
          tag: 'Decision Triage',
          fragments: 2,
          takeaway:
            'Reserve full RFCs and ADRs for Type 1 (hard-to-reverse) or high-blast-radius changes; let Type 2 local changes ship in code.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DecisionTypeMatrixSvg />
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Anatomy of a High-Signal 2–4 Page RFC</div>
                    <ol style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                      <li><strong>Context &amp; Quantitative NFRs:</strong> Workload, p99, RPO/RTO, cost ceiling.</li>
                      <li><strong>Goals &amp; Explicit Non-Goals:</strong> Scope fence preventing mid-build creep.</li>
                      <li><strong>Proposed Design + State Invariants:</strong> Data model, API, failure states.</li>
                      <li><strong>Rejected Alternatives (Crucial):</strong> Why simpler/other options lost.</li>
                      <li><strong>Blast-Radius &amp; Rollback Plan:</strong> Tenants, schemas, dark-launch flags.</li>
                    </ol>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Explicit Non-Goals &amp; Rejected Options Matter</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      An RFC without <strong>Non-Goals</strong> invites every reviewer to bolt on pet requirements
                      (&ldquo;can it also support multi-region active-active?&rdquo;). An RFC without{' '}
                      <strong>Rejected Alternatives</strong> forces reviewers to waste 3 comment threads proposing the
                      exact naive designs you already ruled out.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Blast-Radius Pre-Flight Checklist">
                  Before requesting sign-off, quantify: (1) Persistent schemas mutated, (2) Downstream teams calling this
                  contract, (3) Maximum customer traffic exposed on rollout day 1, and (4) Whether rolling back the binary
                  also cleanly rolls back data written under the new format.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk through the <strong>4 quadrants</strong> of the decision matrix from bottom-left to top-right:
              </p>
              <ol>
                <li>
                  <strong>Bottom-Left (Low Blast + Reversible / Type 2):</strong> Refactoring an internal module or
                  shipping a flag-guarded UI tweak. <em>Action:</em> Ship directly via PR and automated CI tests—writing
                  an RFC here is pure waste.
                </li>
                <li>
                  <strong>Top-Left (High Blast + Reversible / Type 2):</strong> Swapping a widely used cache tier behind
                  a feature flag. <em>Action:</em> Write a crisp <strong>1-page RFC</strong> aligning affected teams and
                  proving you have a telemetry kill-switch to flip back instantly.
                </li>
                <li>
                  <strong>Bottom-Right (Local Scope + Hard-to-Reverse / Type 1):</strong> Choosing an embedded storage
                  format or serialization library inside one service. <em>Action:</em> Write a short local{' '}
                  <strong>ADR</strong> so future engineers understand why alternatives were rejected.
                </li>
                <li>
                  <strong>Top-Right (High Blast + Irreversible / Type 1 Gate):</strong> Public wire schemas, ledger
                  primary keys, auth protocols, or retention rules. <em>Action:</em> Require a{' '}
                  <strong>Full RFC + Explicit Non-Goals + DACI sign-off + Signed ADR</strong>.
                </li>
              </ol>
              <p>
                Notice item 4 in the Blast-Radius Checklist: rolling back a binary deployment is useless if the new
                version wrote incompatible rows into the database that the old binary crashes on!
              </p>
            </div>
          ),
        },
        {
          id: 'swe-01-s1b-worked-rfc-example',
          title: 'Worked Example: A 1-Page Mini-RFC & Pre-Flight Audit',
          subtitle: 'Seeing Context, Non-Goals, Rejected Options, and Rollback Safety applied to payment retries',
          tag: 'Worked Example',
          fragments: 1,
          takeaway:
            'A high-signal 1-page RFC fits on one screen, fences out scope creep with Non-Goals, and proves data-safe rollback before coding begins.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">RFC-2025-041: Idempotent Settlement Retries</div>
                  <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                    <div className="kv-row">
                      <span style={{ fontWeight: 700, color: 'var(--accent)' }}>1. Context &amp; NFRs</span>
                      <span>2,500 RPS; p99 &le; 45ms; RPO = 0 across 1-AZ loss</span>
                    </div>
                    <div className="kv-row">
                      <span style={{ fontWeight: 700, color: 'var(--ok)' }}>2. Goal</span>
                      <span>At-most-once settlement per (merchant_id, idempotency_key), 24h TTL</span>
                    </div>
                    <div className="kv-row">
                      <span style={{ fontWeight: 700, color: 'var(--danger)' }}>3. Non-Goals</span>
                      <span>No active-active multi-region; no batch settlements; no currency FX</span>
                    </div>
                    <div className="kv-row">
                      <span style={{ fontWeight: 700, color: 'var(--teal)' }}>4. Invariants</span>
                      <span>Pending | Settled | Reversed; 422 on hash mismatch; 409 in-flight</span>
                    </div>
                    <div className="kv-row">
                      <span style={{ fontWeight: 700, color: 'var(--warn)' }}>5. Rejected Option</span>
                      <span>Redis-only key store (volatile on eviction/failover violates RPO = 0)</span>
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">4-Point Blast-Radius Pre-Flight Audit</div>
                  <ol style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Schemas Mutated:</strong> Additive columns (<span className="mono">idempotency_key</span>,{' '}
                      <span className="mono">payload_hash</span>) + <span className="mono">UNIQUE</span> index on{' '}
                      <span className="mono">charges</span>.
                    </li>
                    <li>
                      <strong>Downstream Callers:</strong> Checkout API, Mobile SDK v4+, Invoicing Worker (3 teams).
                    </li>
                    <li>
                      <strong>Day-1 Traffic Exposure:</strong> Canary behind <span className="mono">idem_v2_pct</span>{' '}
                      flag: 1% &rarr; 10% &rarr; 100%.
                    </li>
                    <li>
                      <strong>Data-Safe Rollback:</strong> Old binary ignores new nullable columns; disabling flag
                      reverts traffic safely without corrupting settled rows.
                    </li>
                  </ol>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="production" title="Why Rejected Alternatives Save Review Cycles">
                  Listing &ldquo;Redis-only store (rejected: violates RPO = 0)&rdquo; stops five reviewers from asking
                  &ldquo;Why not just put the key in Redis?&rdquo;—turning a multi-day comment debate into a 5-minute read.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Examine how tightly <strong>RFC-2025-041</strong> connects back to Section 1.1:
              </p>
              <ul>
                <li>
                  <strong>Item 1 &amp; 4</strong> import the exact <code>p99 &le; 45ms</code>, <code>RPO = 0</code>, and{' '}
                  <code>Pending | Settled | Reversed</code> invariants we derived earlier.
                </li>
                <li>
                  <strong>Item 3 (Non-Goals)</strong> explicitly rules out multi-region active-active and FX conversion so
                  the project stays deliverable in one quarter.
                </li>
                <li>
                  <strong>Item 5 (Rejected Option)</strong> pre-answers the most obvious reviewer suggestion (Redis) by
                  citing the <code>RPO = 0</code> requirement—showing why an in-memory cache that can evict or lose
                  unreplicated keys during failover cannot be the sole source of truth for money.
                </li>
                <li>
                  <strong>Pre-Flight Audit #4</strong> proves forward-and-backward compatibility: because the new DB
                  columns are additive and ignored by the previous binary, flipping the feature flag off rolls back
                  behavior cleanly even after new rows have been written.
                </li>
              </ul>
            </div>
          ),
        },
      ],
    },
    {
      id: 'swe-01-adrs-and-daci',
      number: '1.2.2',
      title: 'Architecture Decision Records (ADRs) & Decision-Right Frameworks (DACI / RAPID)',
      depth: 'internals',
      summary:
        'Preserving irreversible rationale in immutable append-only ADRs and breaking consensus gridlock by separating Advisory Contributors from a single accountable Decider.',
      terms: ['ADR', 'MADR', 'DACI', 'RAPID', 'Consensus Trap'],
      slides: [
        {
          id: 'swe-01-s2-adr-lifecycle',
          title: 'Architecture Decision Records: Preserving Why Over What',
          subtitle: 'Git history records what changed; ADRs record the constraints and trade-offs that justified it',
          tag: 'ADRs',
          fragments: 1,
          takeaway:
            'ADRs are immutable, numbered records stored in-repo; when context shifts, you never edit history—you write a new ADR that supersedes the old one.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Terms Used in This ADR (Defined On-Canvas)</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.4rem 0.9rem',
                    fontSize: '0.76rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.45,
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <strong>ADR &amp; MADR:</strong> An <em>ADR</em> (Architecture Decision Record) is a short markdown
                    file stored in-repo capturing one major architectural choice. <em>MADR</em> is a popular template
                    adding explicit Decision Drivers &amp; Considered Options.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>Transactional Outbox:</strong> Writing a business row and an outgoing event row inside the{' '}
                    <em>same local DB transaction</em> so both commit or both roll back atomically.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>XA / 2PC (Two-Phase Commit):</strong> A distributed locking protocol across DB + broker; if
                    the coordinator stalls, DB locks freeze.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>CDC (Change Data Capture):</strong> A background relay tailing the database WAL to stream
                    committed outbox rows to Kafka asynchronously.
                  </div>
                </div>
              </div>

              <CodeWalkthrough
                title="MADR-Style Architecture Decision Record (Stored in docs/adr/)"
                filename="docs/adr/0014-transactional-outbox.md"
                language="bash"
                code={MADR_ADR_EXAMPLE}
                steps={[
                  {
                    title: 'Immutable Metadata & Ownership',
                    lines: [1, 2, 3],
                    tag: 'Lifecycle',
                    explanation:
                      'Tracks Status (Proposed -> Accepted -> Deprecated/Superseded), date, and the single DACI Approver/Decider.',
                  },
                  {
                    title: 'Quantified Context & Drivers',
                    lines: [5, 6, 7, 8, 9, 10, 11],
                    tag: 'Constraints',
                    explanation:
                      'Anchors the decision to measurable drivers (p99 <= 45ms, RPO = 0). If drivers change in 2027, engineers know when to revisit.',
                  },
                  {
                    title: 'Considered Options & Rejected Rationale',
                    lines: [13, 14, 15, 16],
                    tag: 'Rationale',
                    explanation:
                      'Prevents future hires from "simplifying" the outbox back into a dual-write bug because they see why dual-write and XA/2PC were rejected.',
                  },
                  {
                    title: 'Accepted Tax & Consequences',
                    lines: [18, 19, 20],
                    tag: 'Trade-off',
                    explanation:
                      'Every architectural choice imposes an operational tax (here: idempotent consumers). Naming it prevents surprises.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="RFCs vs. ADRs — Distinct Lifecycles">
                  An <strong>RFC</strong> is a temporary, deliberative proposal for a project (often 3–10 pages, full of
                  rollout steps and open questions). Once settled, extract the 1-page durable architectural choices into
                  versioned <strong>ADRs</strong> right beside the source code so future engineers find them via{' '}
                  <span className="mono">git log</span>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Michael Nygard popularized lightweight ADRs in 2011 (Context, Decision, Status, Consequences), and the
                open-source <strong>MADR</strong> (Markdown Any Decision Records) template added{' '}
                <em>Decision Drivers</em> and <em>Considered Options</em>. Walk through the example ADR:
              </p>
              <ol>
                <li>
                  <strong>Lines 1–3 (Metadata):</strong> Names the Status, date, single Decider, and parent RFC.
                </li>
                <li>
                  <strong>Lines 5–11 (Context &amp; Drivers):</strong> We must update PostgreSQL and publish to Kafka
                  with <code>RPO = 0</code> and <code>p99 &le; 45ms</code>.
                </li>
                <li>
                  <strong>Lines 13–16 (Considered Options):</strong> Naive dual-write (commit DB, then call Kafka) loses
                  events if the pod crashes between those two steps. Distributed <code>XA/2PC</code> solves atomicity
                  but holds locks across a network coordinator. <strong>Transactional Outbox + CDC</strong> keeps the
                  write inside one fast ACID database transaction while a background CDC relay streams events safely.
                </li>
                <li>
                  <strong>Lines 18–20 (Consequences):</strong> Nothing is free—CDC guarantees <em>at-least-once</em>{' '}
                  delivery, so downstream fraud/invoicing consumers must deduplicate on <code>event_id</code>.
                </li>
              </ol>
            </div>
          ),
          references: [
            {
              label: 'Documenting Architecture Decisions (ADR)',
              authors: 'Michael Nygard',
              year: 2011,
              note: 'Cognitect Blog — canonical lightweight ADR structure.',
            },
          ],
        },
        {
          id: 'swe-01-s2b-adr-immutability',
          title: 'Why ADRs Are Append-Only: Proposed to Accepted to Superseded',
          subtitle: 'Never rewrite old decisions in place—append a superseding record when constraints change',
          tag: 'Immutability',
          fragments: 1,
          takeaway:
            'ADRs work like an append-only ledger: editing past decisions erases historical context, while superseding creates an unbroken audit trail.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="ADR Append-Only Lifecycle (docs/adr/)"
                columns={['ADR Record Field', 'Current Value', 'Transition']}
                steps={[
                  {
                    label: '1. Proposed (2025-11-05)',
                    summary: 'ADR-014 opened as a PR; drivers and rejected options are under DACI review.',
                    status: 'normal',
                    state: {
                      File: 'docs/adr/0014-outbox.md',
                      Status: 'Proposed',
                      Supersedes: 'None',
                      SupersededBy: 'None',
                    },
                  },
                  {
                    label: '2. Accepted (2025-11-12)',
                    summary: 'DACI Approver signs off; ADR-014 merges as Accepted and its rationale is now frozen.',
                    status: 'ok',
                    state: {
                      File: 'docs/adr/0014-outbox.md',
                      Status: 'Accepted (Frozen)',
                      Supersedes: 'None',
                      SupersededBy: 'None',
                    },
                  },
                  {
                    label: '3. Context Shifts (2027-02-01)',
                    summary: 'Traffic hits 25k RPS; team proposes ADR-029 to adopt native streaming instead of editing ADR-014.',
                    status: 'normal',
                    state: {
                      File: 'docs/adr/0029-native-stream.md',
                      Status: 'Proposed',
                      Supersedes: 'ADR-014',
                      SupersededBy: 'None',
                    },
                  },
                  {
                    label: '4. Superseded (2027-02-10)',
                    summary: 'ADR-029 is Accepted; ADR-014 updates only its status header to Superseded by ADR-029.',
                    status: 'ok',
                    state: {
                      File: '0014 & 0029 (linked)',
                      Status: '0014: Superseded | 0029: Accepted',
                      Supersedes: '0029 -> ADR-014',
                      SupersededBy: '0014 -> ADR-029',
                    },
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="invariant" title="History Is Context, Not Clutter">
                  Two years later, when a new engineer asks &ldquo;Why did we ever build an outbox table?&rdquo;,
                  reading frozen <span className="mono">ADR-014</span> beside <span className="mono">ADR-029</span>{' '}
                  explains both why it was right at 2,500 RPS and what constraint changed at 25,000 RPS.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                A common mistake when teams adopt ADRs is treating them like a wiki page and overwriting{' '}
                <code>ADR-014</code> whenever architecture evolves. Overwriting destroys the very reason ADRs exist:
                knowing <em>what constraints held at the time</em> and <em>what changed</em>.
              </p>
              <ul>
                <li>
                  <strong>Proposed:</strong> Draft under active PR/RFC discussion; may still be revised or rejected.
                </li>
                <li>
                  <strong>Accepted:</strong> Locked and immutable. The Context, Options, and Consequences body is frozen.
                </li>
                <li>
                  <strong>Deprecated / Superseded:</strong> If the decision is retired without replacement, mark it{' '}
                  <code>Deprecated</code>. If replaced by a newer design (like <code>ADR-029</code>), create the new
                  file with <code>Supersedes: ADR-014</code> and update only the status line on <code>ADR-014</code> to{' '}
                  <code>Superseded by ADR-029</code>.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'swe-01-s3-daci-rapid',
          title: 'Stakeholder Decision Rights: DACI & RAPID vs. Consensus Gridlock',
          subtitle: 'Advice is plural; accountability for a Type 1 decision must be singular',
          tag: 'Governance',
          fragments: 2,
          takeaway:
            'Design reviews stall when every commenter assumes veto power; DACI/RAPID explicitly assigns one Decider and time-boxes advisory input.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Consensus Stalemate vs. Time-Boxed DACI Decision Flow"
                actors={[
                  { id: 'driver', label: 'Driver (Author)', sublabel: 'Tech Lead' },
                  { id: 'contrib', label: 'Contributors', sublabel: 'Sec / SRE / Sibling' },
                  { id: 'approver', label: 'Approver (D)', sublabel: 'Single Decider' },
                ]}
                steps={[
                  {
                    from: 'driver',
                    to: 'contrib',
                    label: '1. Publish RFC + Open Questions (72h window)',
                    detail: 'Driver frames 2–3 concrete options with trade-offs and recommends Option B.',
                    cost: 'Day 1',
                  },
                  {
                    from: 'contrib',
                    to: 'driver',
                    label: '2. Contributors submit risk & constraint feedback',
                    detail: 'Contributors give input (never silent pocket-vetoes); Driver logs unresolved disagreements.',
                    cost: 'Day 2–3',
                  },
                  {
                    from: 'driver',
                    to: 'approver',
                    label: '3. Escalate binary trade-off to Single Approver',
                    detail: 'When Sec prefers Option A and Product prefers Option B, Driver brings both positions to Approver.',
                    kind: 'fault',
                    cost: '30m sync',
                  },
                  {
                    from: 'approver',
                    to: 'driver',
                    label: '4. Approver commits & signs ADR; Informed notified',
                    detail: 'Disagree-and-commit: decision is locked, ADR status -> Accepted, implementation begins.',
                    kind: 'return',
                    cost: 'Day 4',
                  },
                ]}
              />

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">DACI (Atlassian / Tech Orgs)</div>
                    <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                      <div className="kv-row">
                        <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>D — Driver</span>
                        <span>Drives RFC, synthesizes input, owns timeline</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>A — Approver</span>
                        <span>Single person with final tie-break authority</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>C — Contributors</span>
                        <span>Domain experts consulted (voice, not veto)</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono" style={{ fontWeight: 700, color: 'var(--text-muted)' }}>I — Informed</span>
                        <span>Notified of final ADR outcome</span>
                      </div>
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">RAPID (Bain — Cross-Org / Executive)</div>
                    <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                      <div className="kv-row">
                        <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>R — Recommend</span>
                        <span>Proposes option &amp; evidence (= DACI Driver)</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>A — Agree</span>
                        <span>Formal compliance/security veto-or-escalate gate</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>P — Perform</span>
                        <span>Teams executing once decided</span>
                      </div>
                      <div className="kv-row">
                        <span className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>I — Input / D — Decide</span>
                        <span>Consulted experts / Single final decider</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Shadow Vetoes & The RACI Anti-Pattern">
                  Traditional RACI often collapses into multiple &ldquo;Accountable&rdquo; reviewers who stall RFCs by
                  withholding LGTM indefinitely. Both DACI and RAPID enforce a strict invariant: <strong>silence after
                  the review deadline counts as consent to proceed</strong>, and only one named individual holds the{' '}
                  <strong>A/D</strong> tie-break seat.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk step-by-step through the <strong>SequenceDiagram</strong> to see how DACI breaks a stalemate in 4
                days instead of 4 weeks:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Day 1):</strong> The <strong>Driver</strong> publishes the RFC with 2–3 concrete
                  options, recommends Option B, and sets a strict <strong>72-hour review clock</strong>.
                </li>
                <li>
                  <strong>Step 2 (Days 2–3):</strong> <strong>Contributors</strong> (Security, SRE, sibling teams)
                  contribute risks and constraints. Notice they have <em>voice, not veto</em>: if someone ignores the
                  thread past 72 hours, silence counts as consent rather than a silent blocker.
                </li>
                <li>
                  <strong>Step 3 (30-min sync):</strong> When Security prefers Option A and Product prefers Option B, the
                  Driver does <em>not</em> let the comment thread drag on indefinitely—they escalate the binary
                  trade-off directly to the single named <strong>Approver</strong>.
                </li>
                <li>
                  <strong>Step 4 (Day 4):</strong> The Approver makes the call, locks the ADR as <code>Accepted</code>,
                  and notifies <strong>Informed</strong> teams so everyone moves forward under &ldquo;disagree and
                  commit.&rdquo;
                </li>
              </ol>
              <p>
                <strong>RACI vs. DACI vs. RAPID:</strong> Older <em>RACI</em> charts (Responsible, Accountable,
                Consulted, Informed) often fail in RFC reviews because teams assign 5 reviewers as &ldquo;A&rdquo;,
                creating 5 shadow vetoes. <strong>DACI</strong> forces a single Approver (A), while{' '}
                <strong>RAPID</strong> adds a narrow <strong>Agree (A)</strong> role for regulated gates (such as
                Legal/PCI) who—if they object—must co-escalate with the Recommender to the single <strong>Decider (D)</strong>{' '}
                rather than blocking passively.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'swe-01-sota-and-lab',
      number: '1.2.3',
      title: '2024–2026 SOTA: Spec-Driven AI Coding, Docs-as-Code & Alignment Lab',
      depth: 'sota',
      summary:
        'Why AI coding agents amplify ambiguity defects unless anchored by invariant specs and ADRs, automated ADR/RFC CI linting, and an interactive pre-code alignment simulator.',
      terms: ['Spec-Driven Development', 'Docs-as-Code', 'Lightweight Formal Specs'],
      slides: [
        {
          id: 'swe-01-s4-sota-ai-specs',
          title: '2024–2026 SOTA: Spec-Driven AI Coding & Executable Invariants',
          subtitle: 'Coding agents compress typing time to near zero—making specification ambiguity the #1 bottleneck',
          tag: '2024–2026 SOTA',
          fragments: 1,
          takeaway:
            'When LLM agents generate 10x more code per hour, vague prompts generate 10x more subtle edge-case bugs; algebraic invariants and explicit non-goals become the primary control plane.',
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
                  <div className="panel-box-title">Spec-Driven Agentic Engineering</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Modern engineering teams feed machine-readable specs—<strong>OpenAPI/Protobuf contracts, algebraic
                    state enums, FURPS budgets, and in-repo ADRs</strong>—directly into AI coding agents as context
                    constraints. Instead of guessing retry semantics or inventing new error strings, agents synthesize
                    code against falsifiable property checks.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Docs-as-Code &amp; Lightweight Formal Tools</div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Docs-as-Code:</strong> Keeping RFCs/ADRs as Markdown in Git, reviewed in PRs, and checked
                      by CI tools (<span className="mono">adr-tools</span>, <span className="mono">log4brains</span>) for
                      required <span className="mono">Status</span>, <span className="mono">Decider</span>, and{' '}
                      <span className="mono">Supersedes</span> metadata.
                    </li>
                    <li>
                      <strong>TLA+:</strong> A formal spec language (by Leslie Lamport) that exhaustively checks
                      concurrent interleavings for race conditions or deadlocks before implementation.
                    </li>
                    <li>
                      <strong>Alloy:</strong> A lightweight relational modeling tool that finds small counterexamples to
                      state and schema invariants in seconds.
                    </li>
                  </ul>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="research" title="Staff Triage Heuristic for Pre-Code Review">
                  Ask three questions on every RFC: (1) <em>What state transitions are illegal and how are they blocked?</em>{' '}
                  (2) <em>What happens when a dependency slows down 10x or returns stale state?</em> (3){' '}
                  <em>If this ships and fails on day 1, can we roll back without losing or corrupting data?</em>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                In the AI-assisted SDLC era (2024–2026), typing code is almost free; reviewing, reconciling, and
                maintaining incoherent code is the real bottleneck. When an AI coding agent generates 10x more lines per
                hour from a vague prompt, it generates 10x more conflicting edge-case assumptions across PRs.
              </p>
              <ul>
                <li>
                  <strong>Machine-readable specs as guardrails:</strong> Supplying an OpenAPI/Protobuf schema, an
                  algebraic state enum, explicit Non-Goals, and an in-repo ADR gives the agent (and human reviewers)
                  exact invariants to satisfy instead of guessing <code>409</code> vs. <code>422</code>.
                </li>
                <li>
                  <strong>Docs-as-Code CI hygiene:</strong> Storing ADRs inside <code>docs/adr/</code> and linting
                  them in CI prevents architectural decisions from rotting in disconnected wikis.
                </li>
                <li>
                  <strong>TLA+ and Alloy for Type 1 protocols:</strong> For high-stakes distributed state machines
                  (like payment consensus or lease locks), writing a 50-line TLA+ or Alloy model during RFC week finds
                  race conditions in hours rather than after a production outage.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'swe-01-s4b-rfc-triage-check',
          title: 'Retrieval Check: Unblocking a Stalled Cross-Team RFC',
          subtitle: 'Apply Type 1 blast-radius triage, DACI decision rights, and immutable ADRs together',
          tag: 'Retrieval Check',
          takeaway:
            'Assign one DACI Approver, enforce a short escalation window for advisory risks, and lock the final Type 1 contract in an append-only ADR.',
          visual: (
            <CheckQuestion
              prompt="Three teams must agree on a breaking billing event schema before Q3. An RFC has 28 comments debating whether to use Kafka headers or payload metadata; Security has not replied in 5 days, and coding has not started. Which intervention unblocks alignment with the lowest long-term rework risk?"
              scenario="Staff engineer triaging a stalled cross-team RFC."
              options={[
                { id: 'a', label: 'Wait until all 28 commenters click Approve on the doc to preserve harmony.' },
                { id: 'b', label: 'Skip the RFC and let each team implement their preferred format behind an adapter.' },
                {
                  id: 'c',
                  label:
                    'Assign a single DACI Approver, enforce a 48h escalation deadline for Security input, lock the wire contract in a signed ADR, and record rejected options.',
                },
                { id: 'd', label: 'Convert the RFC into a 40-page waterfall specification covering every UI screen.' },
              ]}
              correctId="c"
              explanation="Waiting for unanimous LGTM creates consensus gridlock, while skipping alignment on a shared public schema guarantees 10x–100x rework later. Assigning one DACI Approver with time-boxed input and recording the final Type 1 decision in an ADR resolves deadlock cleanly."
            />
          ),
          notes: (
            <div>
              <p>
                Walk through why Option C synthesizes all of Chapter 1:
              </p>
              <ul>
                <li>
                  <strong>Option A (Unanimous LGTM):</strong> Creates classic consensus paralysis—28 commenters each act
                  as passive veto holders while weeks slip away.
                </li>
                <li>
                  <strong>Option B (Skip Alignment):</strong> A breaking cross-team event schema is a{' '}
                  <strong>Type 1 decision</strong>; skipping alignment pushes ambiguity into production, causing 10x–100x
                  backfill and adapter rework later.
                </li>
                <li>
                  <strong>Option C (DACI + Signed ADR):</strong> Separates advisory voice from a single tie-break
                  Approver, gives Security a crisp 48-hour escalation deadline so silence cannot stall forever, and locks
                  the winning schema plus rejected alternatives inside an immutable ADR.
                </li>
                <li>
                  <strong>Option D (40-Page Waterfall):</strong> Triggers RFC fatigue and freezes irrelevant UI details
                  instead of isolating the critical wire contract.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'swe-01-s5-interactive-lab',
          title: 'Interactive Lab: Pre-Code Alignment & Rework Cost Simulator',
          subtitle: 'Experiment with specification rigor and governance models to observe rework amplification',
          tag: 'Interactive Lab',
          takeaway:
            'Combining invariant-level specs with single-decider RFC/ADR governance minimizes total delivery days by eliminating 10x–100x post-launch rework.',
          visual: <RfcAdrTradeoffLab />,
          notes: (
            <div>
              <p>
                Use this simulator to test all 9 combinations of <strong>Specification Rigor</strong> (Vague Prose,
                FURPS+ Budgets, Algebraic Invariants) and <strong>Governance Mode</strong> (Ad-Hoc Coding, Committee
                Consensus, RFC + DACI + ADR) across three realistic production systems: <em>Idempotent Payment
                Ledger</em>, <em>Multi-Tenant Webhook Dispatcher</em>, and <em>Distributed Edge Rate Limiter</em>.
              </p>
              <p>
                Try running these three solo experiments:
              </p>
              <ol>
                <li>
                  <strong>Vague Prose + Ad-Hoc Coding:</strong> Pre-code time looks blazing fast (<code>0.5 days</code>),
                  but ambiguity + lack of alignment trigger a massive rework multiplier and poor rollback safety—pushing
                  total delivery time through the roof.
                </li>
                <li>
                  <strong>Committee Consensus (without Invariants):</strong> Pre-code review bloats to <code>9+</code>{' '}
                  days of calendar gridlock while still failing to pin down exact state invariants.
                </li>
                <li>
                  <strong>Algebraic Invariants + RFC + DACI + ADR:</strong> A modest pre-code investment (~5 days) slashes
                  expected rework to near zero and maximizes both Decision Clarity and Rollback Safety.
                </li>
              </ol>
            </div>
          ),
        },
      ],
    },
  ],
};
