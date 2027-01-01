import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, SequenceDiagram } from '@/primitives';

function AiSdlcBottleneckShiftSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="SDLC Bottleneck Shift in 2024-2026: AI coding drops authoring cost sharply, shifting the system constraint to human PR verification, architecture coherence, and automated CI gates"
    >
      <defs>
        <marker id="aiArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="aiArrDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Top row: Pre-AI */}
      <text x="20" y="26" fontSize="9.6" fontWeight="700" fill="var(--text-muted)">
        Pre-2023 SDLC: Authoring Was the Slow Constraint
      </text>
      <rect x="20" y="38" width="246" height="48" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="143" y="59" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--accent)">
        1. Human Authoring (65% of time)
      </text>
      <text x="143" y="74" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Slow typing, boilerplate, API lookup
      </text>

      <line x1="268" y1="62" x2="298" y2="62" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#aiArr)" />

      <rect x="304" y="38" width="230" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="419" y="59" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--text)">
        2. Human Review + CI (25%)
      </text>
      <text x="419" y="74" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Moderate arrival rate, matches capacity
      </text>

      <line x1="536" y1="62" x2="566" y2="62" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#aiArr)" />

      <rect x="572" y="38" width="228" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="686" y="59" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)">
        3. Canary Deploy (10%)
      </text>
      <text x="686" y="74" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Steady validated delivery
      </text>

      {/* Bottom row: 2024-2026 Unguarded AI */}
      <text x="20" y="122" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        2024–2026 AI SDLC (Without Governance): Bottleneck Shifts to Verification!
      </text>
      <rect x="20" y="134" width="174" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="107" y="155" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)">
        1. AI Authoring (2x+)
      </text>
      <text x="107" y="170" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Cheap 800-LOC PRs;
      </text>
      <text x="107" y="182" textAnchor="middle" fontSize="7.1" fill="var(--warn)">
        duplication + churn risk
      </text>

      <line x1="196" y1="163" x2="226" y2="163" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#aiArrDanger)" />

      <rect x="232" y="134" width="322" height="58" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="393" y="155" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        2. NEW BOTTLENECK: Review &amp; Verification Queue
      </text>
      <text x="393" y="171" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        Human attention fixed! Unchecked AI PRs flood reviewers =&gt; LGTM rubber-stamps!
      </text>
      <text x="393" y="184" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        Fix: AGENTS.md + Strict Types/Tests/SAST + Small PRs
      </text>

      <line x1="556" y1="163" x2="586" y2="163" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#aiArr)" />

      <rect x="592" y="134" width="208" height="58" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="696" y="155" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--purple)">
        3. Validated Delivery
      </text>
      <text x="696" y="171" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        Only rises when Step 2
      </text>
      <text x="696" y="183" textAnchor="middle" fontSize="7.2" fill="var(--text-secondary)">
        automation scales too!
      </text>

      <text x="410" y="218" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Theory of Constraints: Optimizing a non-bottleneck (typing speed) stalls the queue downstream
      </text>
    </svg>
  );
}

const AGENTS_MD_EXAMPLE = `# AGENTS.md — Repository Contract for AI Coding Agents
# Scope: Payments & Ledger Service (Tier-1 SLO: 99.95%)

## 1. Build, Typecheck & Deterministic Verification
- Run before proposing any PR: \`pytest -q && mypy --strict src/\`
- Never disable or weaken existing assertions or add \`# type: ignore\`.

## 2. Architectural Invariants & Reuse Rules
- Reuse \`src/ledger/money.py\` (integer minor-units); NEVER use \`float\` for currency.
- Search \`src/shared/\` before writing new HTTP/retry/idempotency helpers (no copy-paste clones).
- All DB schema edits MUST set \`lock_timeout = '2s'\` and follow Expand-Contract (Ch. 3).

## 3. Forbidden Touch Zones (Require Staff Human Ownership)
- Do NOT auto-edit \`infra/iam/\`, \`migrations/prod/\`, or \`tests/regression/\`.`;

export const aiAssistedSdlcGovernanceTopic: Topic = {
  id: 'ai-assisted-sdlc-governance',
  number: '9.2',
  title: 'Staff Governance of the 2024–2026 AI-Assisted SDLC',
  summary:
    'Solve the real bottlenecks of AI-assisted engineering: suppress rising 14-day code churn and copy-paste duplication, relieve the PR verification queue via Theory of Constraints, architect AGENTS.md repo context, and enforce automated type/test/security gates.',
  status: 'ready',
  sections: [
    {
      id: 'ai-churn-duplication-and-review-bottleneck',
      number: '9.2.1',
      title: 'Internals: Code Churn, Copy-Paste Duplication & The PR Verification Shift',
      depth: 'internals',
      summary:
        'Understand why AI assistants cut authoring time while raising 14-day code churn, code duplication, and human PR review queues — and how Theory of Constraints explains net delivery.',
      prerequisites: ['Section 9.1.2 (DORA & Goodhart)'],
      terms: ['code churn', 'copy-paste duplication', 'PR review bottleneck', 'Theory of Constraints', 'rubber-stamp LGTM'],
      slides: [
        {
          id: 'toc-and-authoring-shift-primer',
          title: 'Theory of Constraints & Key Signals in the AI-Assisted SDLC',
          subtitle: 'Speeding up a non-bottleneck step piles up queues downstream; watch four signals before celebrating AI code volume.',
          tag: 'First Principles',
          fragments: 2,
          takeaway: 'By Theory of Constraints, accelerating code typing without expanding verification capacity moves the bottleneck into PR review—surfacing as rising 14-day churn, copy-paste duplication, and swollen queues.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    Theory of Constraints (ToC) in Delivery
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', lineHeight: 1.55 }}>
                    Every delivery pipeline has a single throughput-limiting <strong>constraint</strong> (bottleneck).
                    If an AI assistant doubles how fast engineers open PRs while human review and CI verification
                    capacity stay fixed, work-in-progress simply <strong>piles up in a queue downstream</strong>. Net
                    production delivery stays flat—or worsens as context-switching and merge conflicts spike.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                    Four Core AI-SDLC Signals Defined
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.76rem', lineHeight: 1.5 }}>
                    <li>
                      <strong>14-Day Code Churn:</strong> % of newly committed lines reverted, deleted, or rewritten
                      within 14 days (signals rushed or misunderstood merges).
                    </li>
                    <li>
                      <strong>Copy-Paste Duplication:</strong> Generating fresh local helper clones instead of reusing
                      shared modules, multiplying future bug-fix sites.
                    </li>
                    <li>
                      <strong>SAST (Static Application Security Testing):</strong> Automated pre-merge scanning of source
                      code for SQLi, auth flaws, and secrets without running the app.
                    </li>
                    <li>
                      <strong>PR Verification Queue:</strong> Open PRs waiting on CI checks and human reviewer attention
                      before safe merge.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Theory of Constraints', '14-day code churn', 'copy-paste duplication', 'SAST', 'PR Verification Queue'],
          notes: (
            <>
              <p>
                Before inspecting the pipeline diagram on the next slide, lock in the core systems rule from{' '}
                <strong>Theory of Constraints (ToC)</strong>: an improvement anywhere <em>other</em> than the system
                bottleneck does not increase net throughput—it merely builds inventory (open Pull Requests) directly in
                front of the bottleneck.
              </p>
              <p>
                That is why unguarded AI coding often creates an illusion of speed locally while slowing the org down:
                generating code got cheap, so engineers open larger PRs faster, overwhelming the{' '}
                <strong>PR Verification Queue</strong>. Meanwhile, <strong>14-day code churn</strong> and{' '}
                <strong>copy-paste duplication</strong> reveal whether AI output is actually sticking cleanly or being
                rewritten right after merge, and <strong>SAST</strong> catches insecure patterns automatically before a
                tired reviewer misses them.
              </p>
            </>
          ),
        },
        {
          id: 'ai-sdlc-bottleneck-shift',
          title: 'Theory of Constraints: Authoring Got Cheap, Verification Became Expensive',
          subtitle: 'Typing code was never the only constraint — understanding, verifying, and safely integrating code into production is.',
          tag: 'Internals',
          fragments: 2,
          takeaway: 'When AI accelerates authoring 2x without matching investments in repo context and automated verification, the system bottleneck moves into human PR review — creating 24-hour queues or dangerous rubber-stamp approvals.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AiSdlcBottleneckShiftSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      Trap 1: Rising Code Churn &amp; Duplication
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', lineHeight: 1.55 }}>
                      Empirical 2024–2025 codebase analyses (e.g., GitClear) observed a striking shift: <strong>code
                      churn</strong> (lines reverted or rewritten within 14 days) and <strong>copy-paste duplicated
                      blocks</strong> climbed while &ldquo;moved/refactored&rdquo; reuse fell. Why? Generating a fresh
                      35-line helper with an LLM takes 2 seconds — faster than searching whether a shared module already
                      exists!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      Trap 2: Asymmetric Review &amp; Maintenance Debt
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', lineHeight: 1.55 }}>
                      Reviewing an unfamiliar 900-line AI-generated PR takes <em>more</em> cognitive load than reviewing
                      human code when the author didn&apos;t deeply internalize edge cases. Left unchecked, reviewers
                      suffer fatigue and hit &ldquo;LGTM,&rdquo; pushing subtle bugs, silent duplication, and
                      unmaintainable abstractions onto on-call.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['code churn', 'code duplication', 'asymmetric review cost', 'LGTM fatigue'],
          notes: (
            <>
              <p>
                Compare the two rows of the pipeline diagram step by step:
              </p>
              <ul>
                <li>
                  <strong>Top Row — Pre-2023 SDLC:</strong> <em>Human Authoring</em> consumed ~65% of cycle time (slow
                  typing, boilerplate, API lookup). Because PRs arrived at a moderate pace, <em>Human Review + CI</em>{' '}
                  (~25%) matched arrival capacity, feeding steady <em>Canary Deploys</em> (~10%).
                </li>
                <li>
                  <strong>Bottom Row — 2024–2026 Unguarded AI SDLC:</strong> AI accelerates Step 1 (<em>Authoring</em>{' '}
                  jumps 2x+ with large 800-LOC PRs and higher duplication/churn risk). That flood slams into Step 2 (
                  <em>Review &amp; Verification Queue</em>), where human attention is still fixed—producing multi-day
                  queues or exhausted &ldquo;LGTM&rdquo; rubber-stamps. Step 3 (<em>Validated Delivery</em>) only scales
                  when Step 2 automation scales alongside authoring!
                </li>
              </ul>
              <p>
                Notice the economic asymmetry: AI reduced the marginal cost of <em>producing lines of code</em> toward
                zero, while the marginal cost of <em>reading, trusting, and maintaining code</em> over a 5-year lifecycle
                stayed high. As a Staff engineer, your job is to keep the verification &amp; architecture gates stronger
                than the authoring firehose!
              </p>
            </>
          ),
          references: [
            {
              label: 'Coding on Copilot / AI Code Quality Research (Code Churn & Duplication Trends)',
              authors: 'GitClear Research',
              year: 2024,
            },
            {
              label: '2024 Accelerate State of DevOps Report (AI Adoption & Delivery Stability)',
              authors: 'DORA / Google Cloud',
              year: 2024,
            },
          ],
        },
        {
          id: 'ai-churn-worked-metrics',
          title: 'Worked Metrics: Why Queue Wait Explodes and Verification Gates Restore Flow',
          subtitle: 'Tracing Little’s Law across PR arrival rate, fixed human review capacity, and 14-day code churn.',
          tag: 'Worked Numbers',
          fragments: 1,
          takeaway: 'When PR arrivals (8/day) exceed fixed human review capacity (5/day), Little’s Law drives queue wait from 4h to 28h and 14-day churn from 12% to 29% until automated pre-review gates prune defects before humans look.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                    1. Unguarded AI Overload (Little’s Law Collapse)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                    <li>
                      <strong>Arrival vs. Capacity:</strong> AI doubles authoring from <strong>4 PRs/day &rarr; 8 PRs/day</strong>,
                      while team human review capacity stays fixed at <strong>5 PRs/day</strong> (+3 PRs/day net backlog growth).
                    </li>
                    <li>
                      <strong>Queue Wait (Little’s Law, L = &lambda; &times; W):</strong> As open unreviewed PRs pile up
                      from 2 PRs to 14 PRs (plus rework ping-pong), average review wait explodes from{' '}
                      <strong>4h &rarr; 28h</strong>.
                    </li>
                    <li>
                      <strong>Quality Collapse:</strong> Fatigued reviewers rubber-stamp huge diffs;{' '}
                      <strong>14-day churn</strong> more than doubles from <strong>12% &rarr; 29%</strong> as buggy or
                      duplicated blocks get rewritten post-merge.
                    </li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    2. Pre-Review Verification Gates Restore Flow
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                    <li>
                      <strong>Shift Rejections Left:</strong> Automated CI checks (strict types, unit/property tests,
                      SAST, clone detection) + <code>AGENTS.md</code> reject broken or duplicated drafts{' '}
                      <em>inside the agent loop</em> before a human is pinged.
                    </li>
                    <li>
                      <strong>Raise Effective Review Capacity:</strong> Small (&lt;300 LOC), pre-verified PRs take half
                      the human minutes to inspect, lifting review throughput from 5 PRs/day to <strong>9–10 PRs/day</strong>.
                    </li>
                    <li>
                      <strong>Restored Equilibrium:</strong> Service rate exceeds arrival rate (10 &gt; 8 PRs/day),
                      shrinking review wait back under <strong>4h</strong> and pulling 14-day churn back toward baseline.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Little Law', '14-day code churn', 'review capacity', 'pre-review verification gate'],
          notes: (
            <>
              <p>
                Walk through the numbers to see how a seemingly modest authoring boost triggers a queue meltdown. With
                human review capacity capped at <strong>5 PRs/day</strong>, jumping from <strong>4 PRs/day</strong>{' '}
                (utilization 80%, steady <strong>4h</strong> wait) to <strong>8 PRs/day</strong> pushes utilization past
                100% (+3 unreviewed PRs added daily). By Little&apos;s Law (<code>WIP = Arrival Rate × Wait Time</code>),
                accumulated backlog plus multi-round rework stretches average wait from <strong>4h to 28h</strong>, and
                rubber-stamped merges drive <strong>14-day churn from 12% to 29%</strong>.
              </p>
              <p>
                Pre-review automated verification gates break the bottleneck on both sides: deterministic CI checks +{' '}
                <code>AGENTS.md</code> filter out hallucinations and copy-paste clones <em>before</em> entering the
                human queue, while small (&lt;300 LOC) clean diffs double effective human review throughput so queue wait
                collapses back down.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'agents-md-and-verification-gates',
      number: '9.2.2',
      title: '2024–2026 SOTA: AGENTS.md Repo Context, Ownership & Automated Verification Gates',
      depth: 'sota',
      summary:
        'Architect AGENTS.md repository context files, establish non-negotiable human ownership rules for AI-written code, and enforce deterministic CI gates (strict types, tests, SAST, AST fitness checks).',
      prerequisites: ['Section 9.2.1 (AI SDLC Bottlenecks)'],
      terms: ['AGENTS.md', 'repo context', 'automated verification gate', 'SAST', 'fitness function', 'human accountability'],
      slides: [
        {
          id: 'agents-md-architecture',
          title: 'AGENTS.md / Repo-Context Architecture: Giving Agents Architectural Rails',
          subtitle: 'Replacing repetitive prompt reminders with version-controlled, directory-scoped engineering contracts.',
          tag: '2024–2026 SOTA',
          visual: (
            <CodeWalkthrough
              title="Hierarchical AGENTS.md Specification Pattern"
              filename="AGENTS.md (bash/markdown)"
              language="bash"
              code={AGENTS_MD_EXAMPLE}
              steps={[
                {
                  title: 'Executable Verification Commands First',
                  lines: [4, 5, 6],
                  tag: 'Self-Check Loop',
                  explanation: 'Give agents the exact local test & strict typecheck commands so failures are caught inside the agent loop BEFORE opening a PR against human reviewers.',
                },
                {
                  title: 'Module Reuse & Domain Invariants',
                  lines: [8, 9, 10, 11],
                  tag: 'Stop Duplication',
                  explanation: 'Explicitly point agents to canonical shared modules (e.g., money.py) and architectural patterns (Expand-Contract) so they reuse rather than hallucinate parallel clones.',
                },
                {
                  title: 'Protected High-Risk Boundaries',
                  lines: [13, 14],
                  tag: 'Blast Radius',
                  explanation: 'Mark IAM policies, prod migrations, and regression test suites as protected so agents cannot weaken assertions or bypass security boundaries.',
                },
              ]}
            />
          ),
          terms: ['AGENTS.md', 'scoped context', 'reuse directives', 'protected paths'],
          notes: (
            <>
              <p>
                Just as <code>README.md</code> onboards humans, <code>AGENTS.md</code> (and hierarchical subdirectory{' '}
                <code>AGENTS.md</code> files in monorepos) acts as a deterministic architectural onboarding contract for
                AI coding tools. Keep it <strong>concise, verifiable, and updated in PRs</strong>: if an agent keeps
                repeating an architectural mistake in review, encode the correction once in <code>AGENTS.md</code>{' '}
                <em>and</em> enforce it in a linter so the mistake never recurs.
              </p>
            </>
          ),
        },
        {
          id: 'maintaining-ai-code-and-gates',
          title: 'Maintaining AI-Written Code & Multi-Layer Automated Verification Gates',
          subtitle: 'Shifting verification from tired human eyes to fast deterministic compilers, tests, and security scanners.',
          tag: 'Verification Pipeline',
          visual: (
            <SequenceDiagram
              title="2025–2026 Governed AI-Assisted PR Verification Pipeline"
              actors={[
                { id: 'author', label: 'Human + AI Agent', sublabel: 'Co-Author' },
                { id: 'gates', label: 'CI Verification Gate', sublabel: 'Types / Tests / SAST' },
                { id: 'fitness', label: 'Arch & Dup Checks', sublabel: 'AST / Clone / Lint' },
                { id: 'reviewer', label: 'Human Reviewer', sublabel: 'Design & Edge Cases' },
              ]}
              steps={[
                {
                  from: 'author',
                  to: 'gates',
                  label: 'Open small PR (<300 LOC) with explicit intent',
                  detail: 'Author owns every line (never "the AI wrote it"). Diff stays small and single-purpose so verification stays tractable.',
                  cost: '0m',
                },
                {
                  from: 'gates',
                  to: 'gates',
                  label: 'Strict Types + Unit/Property Tests + SAST + Secret Scan',
                  detail: 'Deterministic checks catch hallucinated APIs, null errors, SQLi/XSS, leaked keys, and vulnerable dependencies BEFORE pinging a human.',
                  cost: '1–3m',
                },
                {
                  from: 'gates',
                  to: 'fitness',
                  label: 'Duplication & Module-Boundary Fitness Check',
                  detail: 'AST/import-linter verifies no forbidden cross-module imports or copy-pasted clone blocks were introduced; test-file edits flagged explicitly.',
                  cost: '+30s',
                },
                {
                  from: 'fitness',
                  to: 'reviewer',
                  label: 'Green Gate -> Human reviews architecture & invariants',
                  detail: 'Human reviewer skips formatting/type nits and focuses 100% on domain invariants, failure modes, observability, and maintainability.',
                  cost: '5–10m',
                  kind: 'return',
                },
              ]}
            />
          ),
          terms: ['strict typing', 'SAST', 'AST fitness check', 'human authorship accountability'],
          notes: (
            <>
              <p>
                Walk through the four steps of the governed verification sequence from left to right:
              </p>
              <ul>
                <li>
                  <strong>Step 1 — Open Small PR (&lt;300 LOC, 0m):</strong> The <em>Human + AI Agent</em> co-author
                  submits a small, single-purpose PR with explicit intent. Ownership is non-negotiable: the human author
                  owns every line.
                </li>
                <li>
                  <strong>Step 2 — Deterministic CI Verification Gate (1–3m):</strong> Before any teammate is notified,
                  CI runs strict typechecking, unit/property tests, SAST, and secret scanning—catching hallucinated APIs,
                  SQLi/XSS, leaked keys, and broken edge cases automatically.
                </li>
                <li>
                  <strong>Step 3 — Architecture &amp; Duplication Fitness Check (+30s):</strong> AST and import-boundary
                  linters verify no forbidden cross-module imports or copy-pasted clone blocks slipped in, and explicitly
                  flag any edits to regression tests.
                </li>
                <li>
                  <strong>Step 4 — Focused Human Review (5–10m):</strong> Only after all automated gates turn green
                  does the PR reach the <em>Human Reviewer</em>, who skips syntax/type nits and invests 100% of attention
                  in domain invariants, failure modes, observability, and long-term maintainability.
                </li>
              </ul>
              <Callout kind="invariant" title="The #1 Rule for Maintaining AI-Written Code: No Orphaned Abstractions">
                Never merge code you cannot explain and debug at 3 AM. In high-performing teams, AI accelerates drafting
                and test generation, but <strong>human authorship accountability</strong> remains absolute: authors prune
                unnecessary AI verbosity, verify edge cases, and keep PRs small enough that reviewers genuinely inspect
                intent rather than rubber-stamping 1,200-line walls of plausible-looking code.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-ai-sdlc-governance',
          title: 'Retrieval Check: Governing AI Coding Velocity Safely',
          subtitle: 'Identify why raw AI adoption can hurt net delivery and how Staff governance fixes it.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Six months after rolling out AI coding tools across 80 engineers, total lines of code committed rose +55%, yet Lead Time for Changes worsened from 8 hours to 34 hours, 14-day code churn jumped to 29%, and three subtle auth-bypass bugs slipped into production."
              prompt="Which Staff engineering diagnosis and governance fix addresses the actual system failure?"
              options={[
                {
                  id: 'a',
                  label: 'Mandate that engineers generate even larger 1,500-LOC AI PRs so reviewers see fewer total PRs per week',
                  detail: 'Batch changes into huge diffs',
                },
                {
                  id: 'b',
                  label: 'Remove human code reviews and unit tests on AI PRs so Lead Time drops back under 8 hours',
                  detail: 'Skip verification completely',
                },
                {
                  id: 'c',
                  label: 'Praise the +55% LOC increase as proof of productivity and ban refactoring PRs',
                  detail: 'Goodhart LOC celebration',
                },
                {
                  id: 'd',
                  label: 'AI lowered authoring cost while overloading human verification and encouraging copy-paste duplication. Institute repo-scoped AGENTS.md reuse/invariant specs, enforce strict automated type/test/SAST + duplication CI gates pre-review, cap PR sizes via small stacked diffs, and track 14-day churn & CFR alongside LTFC',
                  detail: 'AGENTS.md + automated verification gates + small PRs + churn/CFR guardrails',
                },
              ]}
              correctId="d"
              explanation="Raw LOC spikes coupled with rising 14-day churn, auth bugs, and longer Lead Time prove the bottleneck shifted to unverified AI code flooding human reviewers. Fixing this requires shifting checks left into deterministic CI gates (types, tests, SAST, duplication/boundary linters), encoding architecture/reuse rules in AGENTS.md, keeping PRs small, and measuring churn + CFR instead of LOC."
            />
          ),
          terms: ['PR review bottleneck', 'AGENTS.md', 'SAST gate', '14-day churn'],
          notes: (
            <p>
              Notice how Chapters 5 (Code Review &amp; TBD), 6 (Tech Debt &amp; Fitness Functions), 7 (SLOs &amp;
              Canaries), 8 (Platform Golden Paths), and 9 (DORA/DevEx &amp; AI Verification Gates) all converge on one
              principle: <strong>fast, sustainable software engineering is an automated feedback-and-verification
              system</strong>.
            </p>
          ),
        },
      ],
    },
  ],
};
