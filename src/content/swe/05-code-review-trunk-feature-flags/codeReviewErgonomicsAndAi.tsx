import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart, StateTrace } from '@/primitives';

const AI_GENERATED_PR_CODE = `def process_stripe_webhook(payload: dict, sig_header: str) -> dict:
    """Verify webhook signature and credit user wallet idempotently."""
    # TRAP 1: Hallucinated fallback when env var missing!
    secret = os.getenv("STRIPE_WEBHOOK_SECRET", "whsec_default_dev")
    verify_signature(payload, sig_header, secret)

    event_id = payload["id"]
    # TRAP 2: Non-atomic check-then-act race across concurrent workers
    if db.query("SELECT 1 FROM processed_events WHERE id = %s", event_id):
        return {"status": "duplicate_ignored"}

    # TRAP 3: Swallows DB deadlock/timeout and returns 200 OK to Stripe!
    try:
        db.credit_wallet(payload["user_id"], payload["amount_cents"])
        db.insert("processed_events", id=event_id)
    except Exception as exc:
        logger.warning(f"Webhook processing glitch: {exc}")
    return {"status": "ok"}`;

function ReviewCurveAndStackedDagSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Empirical defect detection dropping sharply above 400 LOC alongside a 4-commit Stacked PR dependency chain"
    >
      {/* Left: Defect Detection Curve */}
      <rect x="12" y="10" width="380" height="225" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="202" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Empirical Defect Detection vs. PR Size
      </text>
      <line x1="48" y1="196" x2="372" y2="196" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="48" y1="48" x2="48" y2="196" stroke="var(--border-strong)" strokeWidth="1.2" />

      {/* Sweet spot highlight */}
      <rect x="48" y="48" width="90" height="148" fill="var(--ok-soft)" opacity="0.65" />
      <text x="93" y="64" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">
        ≤200 LOC
      </text>

      {/* Curve */}
      <path
        d="M 55 68 C 95 72, 130 95, 175 132 C 225 166, 290 180, 362 186"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.4"
      />
      <circle cx="115" cy="84" r="4.5" fill="var(--ok)" />
      <text x="148" y="84" fontSize="8" fontWeight="700" fill="var(--ok)">~75–85% caught</text>

      <circle cx="315" cy="181" r="4.5" fill="var(--danger)" />
      <text x="315" y="166" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">1,000+ LOC: &quot;LGTM&quot; rubber-stamp</text>

      <text x="68" y="214" fontSize="8" fill="var(--text-muted)">100 LOC</text>
      <text x="175" y="214" textAnchor="middle" fontSize="8" fill="var(--text-muted)">400 LOC</text>
      <text x="355" y="214" textAnchor="end" fontSize="8" fill="var(--text-muted)">1,200+ LOC</text>

      {/* Right: Stacked PRs */}
      <rect x="408" y="10" width="380" height="225" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="598" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Stacked PRs: 4 Atomic Merges Instead of 1 Giant Diff
      </text>

      <rect x="445" y="48" width="305" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="598" y="69" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        PR #1 (120 LOC): Expand Schema + Null-Safe Column
      </text>

      <line x1="598" y1="82" x2="598" y2="96" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="445" y="96" width="305" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="598" y="117" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        PR #2 (180 LOC): Core Domain Logic + Unit Tests
      </text>

      <line x1="598" y1="130" x2="598" y2="144" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="445" y="144" width="305" height="34" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="598" y="165" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        PR #3 (160 LOC): Flag-Gated API Handler + Metrics
      </text>

      <line x1="598" y1="178" x2="598" y2="192" stroke="var(--border-strong)" strokeWidth="1.5" />
      <rect x="445" y="192" width="305" height="32" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="598" y="212" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--teal)">
        PR #4 (110 LOC): UI Integration Behind Kill Switch
      </text>
    </svg>
  );
}

export const codeReviewErgonomicsAndAiTopic: Topic = {
  id: 'code-review-ergonomics-and-ai',
  number: '5.1',
  title: 'Code Review Ergonomics, Static Governance & AI-Code Review',
  summary:
    'Empirical PR-size cliffs, Stacked PR workflows, Staff review hierarchies eliminating style bike-shedding via AST linters, and auditing AI-generated PR traps.',
  status: 'ready',
  sections: [
    {
      id: 'empirical-review-and-stacked-prs',
      number: '5.1.1',
      title: 'Empirical Code Review Ergonomics & Stacked PRs',
      depth: 'concept',
      summary:
        'Why 1,000-line PRs earn rubber-stamp "LGTM" approvals while 200-line stacked atomic changes maximize defect catch rate and review velocity.',
      terms: ['200-LOC Threshold', 'Stacked PRs', 'Review Latency', 'Cognitive Load'],
      slides: [
        {
          id: 'pr-size-and-stacking',
          title: 'The 200-LOC Review Cliff & Stacked PR Chains',
          subtitle: 'Human working memory saturates long before a 1,000-line diff ends.',
          tag: 'Empirical Data',
          fragments: 2,
          takeaway: 'Ask a human to review 20 lines and they find 10 issues; ask them to review 1,000 lines and they write "LGTM."',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ReviewCurveAndStackedDagSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.6rem',
                  padding: '0.65rem 0.8rem',
                  borderRadius: 10,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <strong style={{ color: 'var(--text)' }}>LOC (Lines of Code):</strong> Total added + deleted lines in
                  a diff. Defect catch density drops steeply past ~200–400 LOC.
                </div>
                <div style={{ minWidth: 0 }}>
                  <strong style={{ color: 'var(--text)' }}>LGTM (&quot;Looks Good To Me&quot;):</strong> Informal
                  approval—healthy on a verified 150-LOC diff, dangerous when rubber-stamping 1,000+ LOC.
                </div>
                <div style={{ minWidth: 0 }}>
                  <strong style={{ color: 'var(--text)' }}>Stacked PR:</strong> A chain of small, dependent Pull
                  Requests (PR #1 → PR #2 → PR #3), each compiling and passing tests on one cohesive seam.
                </div>
                <div style={{ minWidth: 0 }}>
                  <strong style={{ color: 'var(--text)' }}>Rebase:</strong> Replaying local branch commits onto the
                  latest <code>main</code> (or updated parent PR via <code>git rebase --update-refs</code>) to keep
                  stacked diffs clean.
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Empirical Studies (SmartBear / Rigby &amp; Bird)</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Industry studies of enterprise &amp; OSS reviews (SmartBear/Cisco; Rigby &amp; Bird at Microsoft/Apache)
                      consistently show defect-detection density collapses past <strong>200–400 LOC</strong> in a single
                      review session, and review turnaround degrades nonlinearly.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">How Stacked PRs Unlock Continuous Flow</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Instead of idling while PR #1 awaits review, the author branches PR #2 atop PR #1 locally (using{' '}
                      <code>git rebase --update-refs</code>, Graphite, or Sapling). Reviewers see small, compilable
                      200-LOC slices in parallel!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Large PRs fail twice: first in <strong>queue latency</strong> (nobody wants to open a 1,200-line diff
                between meetings, so it sits for 4 days, inflating WIP via Little&apos;s Law), and second in{' '}
                <strong>defect escape</strong> (when someone finally opens it, cognitive overload pushes them to scan
                formatting and stamp <code>LGTM</code>).
              </p>
              <p>
                <strong>Stacked PRs</strong> resolve the classic objection (<em>&quot;My feature genuinely takes 800 lines
                to build!&quot;</em>) by separating <strong>change authoring</strong> from <strong>change
                integration</strong>:
              </p>
              <ul>
                <li>Each PR in the stack compiles, passes unit tests, and changes one cohesive seam.</li>
                <li>Incomplete user-facing behavior stays inert behind a feature flag until the final stack item lands.</li>
                <li>Rebasing a stack on upstream changes updates dependent refs automatically (e.g., Git&apos;s native <code>--update-refs</code>).</li>
              </ul>
            </>
          ),
          references: [
            { label: 'Convergent Contemporary Software Peer Review Practices', authors: 'Peter C. Rigby & Christian Bird', venue: 'ESEC/FSE', year: 2013 },
            { label: 'Best Kept Secrets of Peer Code Review', authors: 'Jason Cohen (SmartBear)', venue: 'SmartBear', year: 2006 },
          ],
        },
        {
          id: 'review-ergonomics-chart',
          title: 'Comparing Review Turnaround & Defect Catch Across Batch Sizes',
          subtitle: 'Smaller batches slash both review wait time and merge conflicts.',
          tag: 'Benchmarks',
          visual: (
            <MetricChart
              title="Typical Review Turnaround vs. PR Size (Internal Platform Telemetry Pattern)"
              defaultScale="linear"
              items={[
                { label: '≤ 150 LOC (Atomic / Stacked)', sublabel: 'Reviewed in 1 coffee break (~10 min)', value: 2.5, displayValue: '~2.5 hrs wait', tone: 'ok' },
                { label: '250 LOC (Standard Slice)', sublabel: 'High defect catch, same-day merge', value: 5.0, displayValue: '~5 hrs wait', tone: 'teal' },
                { label: '600 LOC (Multi-Layer PR)', sublabel: 'Deferred to next day, skim risk rises', value: 18, displayValue: '~18 hrs wait', tone: 'warn' },
                { label: '1,200+ LOC (Mega-Branch)', sublabel: 'Multi-day stall + rubber-stamp approval', value: 52, displayValue: '~52+ hrs wait', tone: 'danger' },
              ]}
              footnote="Splitting one 1,000-LOC PR into five 200-LOC stacked PRs often cuts total calendar merge latency by >3× while catching 2–3× more subtle logic bugs."
            />
          ),
          notes: (
            <>
              <p>
                Walk through each batch-size bar to see how queue latency and defect escape compound together:
              </p>
              <ul>
                <li>
                  <strong>&le; 150 LOC (~2.5 hrs wait):</strong> Small enough to review in a 10-minute break between
                  meetings. The reviewer holds the entire change in working memory and catches subtle boundary bugs.
                </li>
                <li>
                  <strong>250 LOC (~5 hrs wait):</strong> A standard single-seam slice—still fast enough for same-day
                  review and merge with strong defect detection.
                </li>
                <li>
                  <strong>600 LOC (~18 hrs wait):</strong> Crosses multiple layers, so reviewers defer it to the next
                  day (&quot;when I have a quiet hour&quot;), inflating WIP and increasing surface-level skimming.
                </li>
                <li>
                  <strong>1,200+ LOC (~52+ hrs wait):</strong> Sits unreviewed for 2+ days across 20+ touched files while
                  teammates merge to <code>main</code>, triggering painful rebase conflicts that invalidate prior
                  approvals, reset the queue, and invite an exhausted <code>LGTM</code> rubber-stamp.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'review-ergonomics-check',
          title: 'Retrieval Check: Breaking Down a Large Feature',
          subtitle: 'Choose the best review workflow for a 900-LOC billing feature.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An engineer needs to ship a 900-LOC feature spanning a DB migration, domain pricing calculator, REST endpoint, and telemetry."
              prompt="Which workflow delivers the fastest feedback AND highest defect-catch rate?"
              options={[
                {
                  id: 'a',
                  label: 'Decompose into 4 stacked ~200-LOC PRs (migration → pure domain logic + tests → flag-gated endpoint → telemetry) so reviewers inspect small compilable units daily',
                  detail: 'Maintains <24h feedback loops and high working-memory fidelity.',
                },
                { id: 'b', label: 'Open one 900-LOC draft PR on day 10 and tag 6 reviewers to split the reading' },
                { id: 'c', label: 'Split into 4 unrelated PRs without a feature flag so half-finished endpoints go live to users' },
                { id: 'd', label: 'Skip code review on migrations and tests so the main PR shrinks to 450 LOC' },
              ]}
              correctId="a"
              explanation="Stacking 4 cohesive ~200-LOC PRs keeps every diff small enough for deep human inspection while protecting production via a feature flag until the final slice integrates."
            />
          ),
          notes: (
            <>
              <p>
                Never skip review on migrations or tests (option D)—schema migrations are irreversible blast-radius
                events, and flawed tests give false confidence!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'staff-review-hierarchy-static-gates',
      number: '5.1.2',
      title: 'Staff Review Hierarchy & Automated Static Governance',
      depth: 'mechanism',
      summary:
        'Automate formatting, lints, and architectural import rules in CI so human reviewers focus 100% on invariants, concurrency, failure modes, and deletability.',
      terms: ['Staff Review Hierarchy', 'Bike-Shedding', 'AST Policy', 'CODEOWNERS', 'Merge Queue'],
      slides: [
        {
          id: 'staff-review-hierarchy-primer',
          title: 'The 4-Tier Staff Review Hierarchy & Static Gates',
          subtitle: 'Spend scarce human attention on invariants—let deterministic CI enforce style and imports.',
          tag: 'Mental Model',
          fragments: 2,
          takeaway: 'Review top-down from Invariants to Tests; push every mechanical rule below the automation line into CI.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  padding: '0.8rem 0.95rem',
                  borderRadius: 10,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem',
                }}
              >
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>
                  4-Tier Staff Review Priority Hierarchy (Highest → Lowest Leverage)
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem', fontSize: '0.78rem' }}>
                  <div style={{ minWidth: 0, padding: '0.45rem 0.6rem', borderRadius: 8, background: 'var(--danger-soft)', border: '1px solid var(--danger)' }}>
                    <strong style={{ color: 'var(--danger)' }}>1. Invariants &amp; Failure Modes</strong>
                    <div style={{ color: 'var(--text-secondary)' }}>Concurrency races, idempotency, auth boundaries, timeouts, data loss.</div>
                  </div>
                  <div style={{ minWidth: 0, padding: '0.45rem 0.6rem', borderRadius: 8, background: 'var(--accent-soft)', border: '1px solid var(--accent)' }}>
                    <strong style={{ color: 'var(--accent)' }}>2. Interfaces &amp; Boundaries</strong>
                    <div style={{ color: 'var(--text-secondary)' }}>Public API contracts, module encapsulation, no leaked DB models.</div>
                  </div>
                  <div style={{ minWidth: 0, padding: '0.45rem 0.6rem', borderRadius: 8, background: 'var(--purple-soft)', border: '1px solid var(--purple)' }}>
                    <strong style={{ color: 'var(--purple)' }}>3. Simplicity &amp; Deletability</strong>
                    <div style={{ color: 'var(--text-secondary)' }}>Reuse existing repo helpers; easy to delete or swap in 6 months.</div>
                  </div>
                  <div style={{ minWidth: 0, padding: '0.45rem 0.6rem', borderRadius: 8, background: 'var(--teal-soft)', border: '1px solid var(--teal)' }}>
                    <strong style={{ color: 'var(--teal)' }}>4. Tests &amp; Observability</strong>
                    <div style={{ color: 'var(--text-secondary)' }}>Tests verify observable behavior (not mocks); failure metrics/logs exist.</div>
                  </div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Governance Traps: Bike-Shedding &amp; Nit:</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Bike-Shedding:</strong> Spending 20 comments debating naming or formatting while missing
                      a production race condition.
                      <br />
                      <strong>Nit:</strong> Prefix for optional, non-blocking suggestions paired with an approval so
                      valid PRs merge without extra round-trips.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Automated Gates: AST Policy &amp; CODEOWNERS</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>AST Policy:</strong> Structural static checks (Semgrep, Ruff, Dep-Cruiser) parsing the
                      syntax tree—not fragile regex—to block forbidden imports or unsafe APIs in CI.
                      <br />
                      <strong>CODEOWNERS:</strong> Config mapping paths to owning teams, paged only after CI turns green.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Reading a PR top-down along the <strong>4-Tier Priority Hierarchy</strong> prevents wasted effort: if
                Tier 1 (invariants) or Tier 2 (boundaries) is fundamentally flawed, the implementation will change
                anyway—so reviewing Tier 3 naming or Tier 4 test style first wastes both the author&apos;s and
                reviewer&apos;s time.
              </p>
              <p>
                Notice the bright automation line below Tier 4: every mechanical rule (whitespace, import sorting,
                forbidden cross-module dependencies) belongs in formatters, linters, and <strong>AST policies</strong>{' '}
                so humans never act as slow, inconsistent compilers.
              </p>
            </>
          ),
        },
        {
          id: 'review-pipeline-trace',
          title: 'Automated Policy Gates Before Human Attention',
          subtitle: 'If a deterministic tool can catch it, a human reviewer should never type a comment about it.',
          tag: 'Governance Pipeline',
          visual: (
            <StateTrace
              title="PR Lifecycle: Static AST Gates → Staff Invariant Review"
              columns={['Gate / Stage', 'Outcome', 'Transition']}
              steps={[
                {
                  label: '1. Formatter & Linter Gate',
                  summary: 'Prettier/gofmt/ruff-format + clippy/eslint auto-enforce style & common bug patterns.',
                  status: 'ok',
                  state: {
                    'Bike-shedding risk': '0% (style auto-fixed on commit)',
                    'Human Reviewer Load': 'Waiting for CI green before ping',
                    'AST Policy Check': 'Pending',
                    'Invariants Verified': 'No',
                  },
                },
                {
                  label: '2. AST Architectural & Schema Gate',
                  summary: 'Semgrep / Buf / Dep-cruiser blocks forbidden cross-module imports or breaking protobuf wire changes.',
                  status: 'fault',
                  state: {
                    'Bike-shedding risk': '0%',
                    'Human Reviewer Load': 'Still 0 min spent (blocked automatically)',
                    'AST Policy Check': 'FAIL: billing/ imported internal payments/db.py!',
                    'Invariants Verified': 'No',
                  },
                },
                {
                  label: '3. Author Fixes Boundary Import',
                  summary: 'Author routes through payments public interface; all CI + property/unit tests pass.',
                  status: 'ok',
                  state: {
                    'Bike-shedding risk': '0%',
                    'Human Reviewer Load': 'Now notified via CODEOWNERS',
                    'AST Policy Check': 'PASS (clean module boundary)',
                    'Invariants Verified': 'Pending human review',
                  },
                },
                {
                  label: '4. Staff Human Review',
                  summary: 'Reviewer inspects concurrency invariants, idempotency, failure rollback, and test signal.',
                  status: 'ok',
                  state: {
                    'Bike-shedding risk': '0%',
                    'Human Reviewer Load': '12 min focused high-leverage review',
                    'AST Policy Check': 'PASS',
                    'Invariants Verified': 'YES (idempotency key + timeout verified)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4 pipeline stages in order to see how static gates protect human reviewer bandwidth:
              </p>
              <ol>
                <li>
                  <strong>Step 1 — Formatter &amp; Linter Gate:</strong> Auto-enforces style and trivial lint patterns on
                  commit/CI; human reviewers stay unassigned so bike-shedding risk stays at 0%.
                </li>
                <li>
                  <strong>Step 2 — AST Architectural &amp; Schema Gate:</strong> Structural analysis catches an illegal
                  cross-module import (<code>billing/</code> reaching into internal <code>payments/db.py</code>) and
                  fails CI immediately—saving human reviewers from spotting boundary leaks manually.
                </li>
                <li>
                  <strong>Step 3 — Author Fixes Boundary Import:</strong> Author routes through the public{' '}
                  <code>payments</code> interface; once all CI checks pass, <code>CODEOWNERS</code> automatically pings
                  the right domain reviewer.
                </li>
                <li>
                  <strong>Step 4 — Staff Human Review:</strong> Reviewer spends 12 focused minutes verifying Tier 1
                  invariants (idempotency keys, timeouts, rollback behavior) rather than style or imports.
                </li>
              </ol>
              <Callout kind="invariant" title="Zero Human Style Nitpicks">
                Every human comment about indentation, import order, or missing type annotations is a process failure.
                Encode style and mechanical rules into formatters, strict linters, and <code>semgrep</code> /{' '}
                <code>ruff</code> / <code>clippy</code> AST rules so CI blocks them before a teammate ever opens the PR.
              </Callout>
            </>
          ),
          references: [
            { label: 'Google Engineering Practices: Code Review Guide', authors: 'Google', venue: 'google.github.io/eng-practices', year: 2020 },
          ],
        },
        {
          id: 'staff-review-check',
          title: 'Retrieval Check: Highest-Leverage Review Feedback',
          subtitle: 'Rank four potential review comments on a new payment retry worker.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="You are reviewing a 180-LOC PR introducing an async payment retry worker. CI formatting passed, and you have 10 minutes."
              prompt="Which issue MUST block merge immediately over all others?"
              options={[
                { id: 'a', label: 'A helper function uses camelCase instead of snake_case' },
                { id: 'b', label: 'One docstring lacks a period at the end of the sentence' },
                { id: 'c', label: 'A 15-line loop could be rewritten as a 3-line list comprehension' },
                {
                  id: 'd',
                  label: 'The worker retries charges on HTTP 504 timeout without passing an idempotency key, risking double-charging customers on transient network drops',
                  detail: 'Corrupts financial correctness invariant under real production partial failure.',
                },
              ]}
              correctId="d"
              explanation="Invariants, correctness under failure, and data-corruption risks (double-charging!) always take absolute priority. Style/naming/sugar nitpicks belong in linters or optional non-blocking 'Nit:' comments."
            />
          ),
          notes: (
            <>
              <p>
                Marking non-blocking suggestions with <code>Nit:</code> (and approving when invariants hold) keeps velocity
                high while preserving strict standards on correctness and boundaries.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'reviewing-ai-generated-code',
      number: '5.1.3',
      title: 'Reviewing AI-Generated Code: Subtle Edge-Case & Hallucination Traps',
      depth: 'sota',
      summary:
        'Why 2024–2026 LLM/agent PRs look superficially polished while hiding hallucinated defaults, check-then-act races, swallowed exceptions, and tautological tests.',
      terms: ['AI Code Review', 'Test Tautology', 'Hallucinated Fallback', 'Silent Failure'],
      slides: [
        {
          id: 'ai-code-asymmetry-primer',
          title: 'The AI-Code Asymmetry Inversion & 4-Point Audit',
          subtitle: 'Clean syntax and 100% line coverage no longer signal sound production logic.',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway: 'Because LLMs always emit tidy formatting and polite docstrings, audit failure policies, atomicity, and test independence explicitly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  padding: '0.75rem 0.9rem',
                  borderRadius: 10,
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--text)' }}>2024–2026 Asymmetry Inversion:</strong> Historically, messy
                formatting and missing docstrings warned reviewers of rushed, buggy code. Modern coding agents emit
                immaculate syntax, types, and comments every time—lulling humans into rubber-stamping subtle logic,
                concurrency, and security defects.
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">4 Canonical AI-PR Failure Modes</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <div>
                        <strong>Hallucinated Fallback:</strong> Copying tutorial defaults (e.g.,{' '}
                        <code>os.getenv(&quot;SECRET&quot;, &quot;dev_secret&quot;)</code>) or fake flags when config is missing.
                      </div>
                      <div>
                        <strong>Check-then-Act Race:</strong> Splitting <code>SELECT</code> and <code>INSERT</code> into
                        two non-atomic steps so concurrent workers both pass and double-process.
                      </div>
                      <div>
                        <strong>Fail-Closed vs. Fail-Open:</strong> <em>Fail-closed</em> rejects on dependency outage
                        (safe); <em>fail-open</em> allows traffic/200 OK when broad <code>except</code> swallows errors.
                      </div>
                      <div>
                        <strong>Test Tautology:</strong> Tests that mirror the buggy code&apos;s own assumptions or
                        over-mock internals—hitting 100% coverage while catching 0 bugs.
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">4-Point AI-PR Audit Checklist</div>
                    <ol style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <li>
                        <strong>Fail-Closed Config &amp; APIs:</strong> Reject missing secrets; verify library kwargs
                        actually exist.
                      </li>
                      <li>
                        <strong>Atomicity &amp; Transactions:</strong> Replace check-then-act with DB{' '}
                        <code>UNIQUE</code> constraints, timeouts, and idempotency keys.
                      </li>
                      <li>
                        <strong>Error Propagation:</strong> Hunt broad <code>try/except</code> blocks returning{' '}
                        <code>200 OK</code>, <code>True</code>, or <code>[]</code>.
                      </li>
                      <li>
                        <strong>Test Independence &amp; Reuse:</strong> Verify assertions against the external spec, and
                        check for duplicated repo helpers.
                      </li>
                    </ol>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                The single highest-leverage habit when reviewing an agent-authored PR is{' '}
                <strong>specification-first reading</strong>: read the feature contract and invariants first, then verify
                that the test assertions actually enforce those invariants before trusting green CI or 100% coverage.
              </p>
            </>
          ),
        },
        {
          id: 'ai-code-traps-walkthrough',
          title: 'Dissecting an AI-Generated Webhook PR (Spot the 3 Traps)',
          subtitle: 'LLMs optimize for plausible local syntax—not global production invariants.',
          tag: '2024–2026 SOTA',
          visual: (
            <CodeWalkthrough
              title="Plausible-Looking AI PR with Subtle Production Failures"
              filename="stripe_webhook.py"
              language="python"
              code={AI_GENERATED_PR_CODE}
              steps={[
                {
                  title: 'Trap 1: Dangerous fallback default on missing config',
                  lines: [3, 4, 5],
                  tag: 'Security Trap',
                  explanation: 'LLMs frequently copy tutorial defaults like os.getenv("SECRET", "whsec_default_dev"). If prod env config is missing, the service silently validates signatures against a public string instead of failing closed!',
                },
                {
                  title: 'Trap 2: Check-then-act idempotency race',
                  lines: [7, 8, 9, 10],
                  tag: 'Concurrency Bug',
                  explanation: 'SELECT followed by INSERT is not atomic! Two concurrent webhook retries both pass the SELECT check and credit the wallet twice. Must use UNIQUE constraint INSERT ... ON CONFLICT DO NOTHING inside one DB transaction.',
                },
                {
                  title: 'Trap 3: Swallowed exception returns 200 OK',
                  lines: [12, 13, 14, 15, 16, 17, 18],
                  tag: 'Silent Data Loss',
                  explanation: 'Catching broad Exception and returning {"status": "ok"} tells Stripe the webhook succeeded—permanently dropping the payment credit while hiding the outage!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                As coding agents generate larger percentages of PR volume in 2024–2026, human reviewers face an{' '}
                <strong>asymmetry inversion</strong>: previously, messy formatting correlated with buggy code, so clean
                prose signaled care. AI code always has clean formatting, polite comments, and tidy docstrings—lulling
                reviewers into rubber-stamping!
              </p>
              <p>
                Apply a <strong>4-point AI-PR audit checklist</strong> on every agent-authored diff:
              </p>
              <ul>
                <li>
                  <strong>Fail-closed config &amp; API validity:</strong> Hunt for silent fallback defaults, deprecated
                  flags, or hallucinated library parameters.
                </li>
                <li>
                  <strong>Concurrency &amp; transaction boundaries:</strong> Check-then-act races, missing timeouts,
                  unbounded retries, and missing idempotency keys.
                </li>
                <li>
                  <strong>Swallowed error paths:</strong> Broad <code>try/catch</code> blocks returning success or empty
                  lists instead of propagating failure.
                </li>
                <li>
                  <strong>Test tautologies &amp; helper duplication:</strong> Did the agent mock out the exact function
                  under test so the test always passes, or reimplement an existing repository helper poorly?
                </li>
              </ul>
              <Callout kind="pitfall" title="The AI Test-Tautology Anti-Pattern">
                When asked to &quot;add unit tests&quot; alongside implementation, LLMs often write tests that mirror
                the buggy code&apos;s own assumptions or assert on over-mocked internals. Always inspect assertions
                against the <em>specification</em> (Chapter 1) before reading the implementation!
              </Callout>
            </>
          ),
          references: [
            { label: 'DORA Accelerate State of DevOps Report (AI Adoption & Delivery Stability)', authors: 'DORA / Google Cloud', venue: 'dora.dev', year: 2024 },
          ],
        },
        {
          id: 'ai-review-check',
          title: 'Retrieval Check: Auditing an AI-Generated Test Suite',
          subtitle: 'Identify why an AI-generated PR with 100% line coverage still broke production.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An AI coding agent opens a PR refactoring rate-limit enforcement, complete with 100% line coverage in pytest. After merge, production drops all rate limits whenever Redis briefly times out."
              prompt="Which AI-review failure mode most likely explains how 100% coverage missed this?"
              options={[
                { id: 'a', label: 'The AI used spaces instead of tabs in the test file' },
                {
                  id: 'b',
                  label: 'The code caught RedisTimeout inside a broad except Exception fallback returning allowed=True, and the AI-generated test mocked Redis to raise the error and asserted allowed=True because the AI inferred fail-open behavior from its own code',
                  detail: 'Tests mirrored the implementation’s flawed fail-open assumption rather than an independent invariant spec.',
                },
                { id: 'c', label: '100% line coverage mathematically guarantees zero runtime bugs' },
                { id: 'd', label: 'Stacked PRs prevented pytest from executing integration tests' },
              ]}
              correctId="b"
              explanation="Line coverage only proves lines executed—not that the asserted policy matches business invariants! AI agents routinely write tautological tests that validate their own silent-fallback assumptions unless humans verify error policies and invariants."
            />
          ),
          notes: (
            <>
              <p>
                Rule of thumb for 2024–2026 teams: <strong>never let the same model pass its own unreviewed policy
                assumptions</strong>. Pair agent PRs with independent property tests, strict fail-closed defaults, and
                human invariant review.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
