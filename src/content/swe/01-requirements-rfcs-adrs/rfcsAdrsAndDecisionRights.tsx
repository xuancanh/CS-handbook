import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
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
                A frequent failure mode in engineering orgs is &ldquo;RFC fatigue&rdquo;: forcing a 6-page document for
                a reversible internal refactor (a Type 2 decision), which teaches engineers to bypass design review
                altogether. Calibrating rigor strictly to <strong>Irreversibility &times; Blast Radius</strong> keeps
                shipping velocity high while catching schema and protocol mistakes before a single line of code is merged.
              </p>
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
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
                open-source MADR template extended it with Decision Drivers and Considered Options. Crucially, an ADR
                never gets silently rewritten when architecture evolves: you append <code>ADR-0029</code> with{' '}
                <code>Supersedes: ADR-0014</code>, preserving an unbroken audit trail of system evolution.
              </p>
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
                Notice the subtle difference between DACI and RAPID: RAPID explicitly models an <strong>Agree (A)</strong>{' '}
                role (e.g., Legal/InfoSec/PCI compliance) that has narrow regulatory veto power—if an Agree holder objects,
                they cannot just block passively; they must co-escalate with the Recommender to the Decider (D).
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
          fragments: 2,
          takeaway:
            'When LLM agents generate 10x more code per hour, vague prompts generate 10x more subtle edge-case bugs; algebraic invariants and explicit non-goals become the primary control plane.',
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
                  <div className="panel-box-title">Spec-Driven Agentic Engineering</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Modern engineering teams feed machine-readable specs—<strong>OpenAPI/Protobuf contracts, algebraic
                    state enums, FURPS budgets, and in-repo ADRs</strong>—directly into AI coding agents as context
                    constraints. Instead of guessing retry semantics or inventing new error strings, agents synthesize
                    code against falsifiable property checks.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Docs-as-Code &amp; Lightweight Formal Pre-Checks</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    CI pipelines enforce ADR hygiene (required <span className="mono">Status</span>,{' '}
                    <span className="mono">Decider</span>, <span className="mono">Supersedes</span> links via{' '}
                    <span className="mono">adr-tools</span> / <span className="mono">log4brains</span>). For Type 1
                    distributed protocols, teams model state invariants in <strong>TLA+</strong> or{' '}
                    <strong>Alloy</strong> during RFC review to catch race conditions in hours before coding.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <CheckQuestion
                  prompt="Three teams must agree on a breaking billing event schema before Q3. An RFC has 28 comments debating whether to use Kafka headers or payload metadata; Security hasn't replied in 5 days, and coding hasn't started. Which intervention unblocks alignment with the lowest long-term rework risk?"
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
              </Fragment>

              <Fragment index={2}>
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
                In the AI-assisted SDLC era (2024–2026), typing code is cheap; reviewing and maintaining incoherent
                code is expensive. Teams that anchor agent prompts to explicit ADRs, non-goals, and pre/postconditions
                avoid the &ldquo;plausible-looking slop&rdquo; failure mode where 5 different PRs invent 5 conflicting
                state machines.
              </p>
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
                Use the lab to test all 9 combinations of Specification Rigor and Governance Mode across three real
                production systems (Idempotent Payment Ledger, Multi-Tenant Webhook Dispatcher, Distributed Edge Rate
                Limiter). Notice how committee consensus bloats pre-code calendar days without solving specification
                ambiguity, whereas vague prose + ad-hoc coding looks fastest on day 1 but explodes total delivery time
                through post-launch rework.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
