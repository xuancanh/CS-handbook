import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment } from '@/primitives';
import { DoraDevexAiSdlcLab } from './labs/DoraDevexAiSdlcLab';

export const devExAiSdlcLabTopic: Topic = {
  id: 'devex-ai-sdlc-lab',
  number: '9.3',
  title: 'Staff Productivity & AI-SDLC Triage Playbook + Interactive Lab',
  summary:
    'Apply Staff/Principal recipes to debug Goodharted telemetry, justify Platform ROI, relieve AI-induced PR bottlenecks, and experiment interactively in the Chapter 9 simulator.',
  status: 'ready',
  sections: [
    {
      id: 'staff-productivity-ai-triage',
      number: '9.3.1',
      title: 'Staff Playbook: Fixing Metric Gaming, Review Bottlenecks & AI Code Rot',
      depth: 'sota',
      summary:
        'Production debugging playbooks for engineering telemetry rollouts, Platform ROI audits, and governing AI-generated diffs at org scale.',
      terms: ['telemetry rollout', 'review queue SLA', 'AI code rot', 'stacked PRs'],
      slides: [
        {
          id: 'staff-devex-ai-recipes',
          title: 'Production Engineering Telemetry & AI-SDLC Triage Recipes',
          subtitle: 'Spot distortions early before dashboards erode engineering trust or codebases accumulate silent clones.',
          tag: 'Production Playbook',
          fragments: 1,
          takeaway: 'Instrument PR Pickup/Review Wait separately from Coding Time, enforce automated duplication/SAST/type gates pre-review, and pair every productivity metric with CFR + DevEx Flow surveys.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    DORA / SPACE / Platform Triage
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                    <li><strong>Symptom:</strong> Lead Time for Changes is 48 hours despite 12-minute CI.<br /><strong>Root Cause:</strong> PRs sit 36 hours waiting for first human review. Fix: track PR Pickup Time, cap PR size (&lt;300 LOC), and adopt stacked PRs + team review SLAs.</li>
                    <li><strong>Symptom:</strong> CFO questions a 10-person Platform team&apos;s budget.<br /><strong>Root Cause:</strong> Team reported &ldquo;Kubernetes clusters upgraded&rdquo; instead of DevEx hours reclaimed. Fix: publish quarterly hours-saved × headcount ROI + CFR deltas.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    AI-Assisted SDLC Guardrails
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                    <li><strong>Symptom:</strong> 4 different utility functions for JWT parsing appear in 3 weeks.<br /><strong>Root Cause:</strong> Agents lack canonical module map. Fix: document shared modules in <code>AGENTS.md</code> + enable AST/clone duplication warnings in CI.</li>
                    <li><strong>Symptom:</strong> Junior engineer merges 700-line AI PR nobody can debug in prod.<br /><strong>Root Cause:</strong> Missing ownership &amp; test gates. Fix: require author walkthrough summary + mutation/property tests on critical paths.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['PR Pickup Time', 'stacked PRs', 'AGENTS.md', 'clone detection'],
          notes: (
            <>
              <p>
                Walk through all four production triage recipes across both panels:
              </p>
              <ul>
                <li>
                  <strong>Recipe 1 — High Lead Time (48h) Despite Fast CI (12m):</strong> The bottleneck is almost
                  certainly <em>PR Pickup Time</em> (36h waiting for first human review). Instrument pickup latency
                  separately, cap PRs under 300 LOC, and institute stacked PRs plus team review SLAs.
                </li>
                <li>
                  <strong>Recipe 2 — CFO Questions Platform Team Budget:</strong> Infrastructure activity reports
                  (&ldquo;upgraded 4 Kubernetes clusters&rdquo;) fail executive audits because they lack business
                  leverage. Translate work into quarterly <em>DevEx hours reclaimed × headcount ROI</em> alongside CFR
                  reductions.
                </li>
                <li>
                  <strong>Recipe 3 — Four Duplicate JWT Helpers in Three Weeks:</strong> Agents lack a shared module map
                  and default to regenerating helpers locally. Document canonical shared modules in{' '}
                  <code>AGENTS.md</code> and wire AST/clone duplication warnings into CI.
                </li>
                <li>
                  <strong>Recipe 4 — Unmaintainable 700-Line AI PR Merged by Junior Dev:</strong> Missing authorship
                  accountability and verification depth. Require an author walkthrough summary in the PR description plus
                  mutation or property tests on critical paths before merge.
                </li>
              </ul>
              <Callout kind="production" title="Decompose Lead Time Into 4 Sub-Clocks">
                Never look at Lead Time for Changes as a single blurry number. Split it into: (1){' '}
                <strong>Coding → PR Open</strong>, (2) <strong>PR Open → First Review</strong> (often the #1 bottleneck!),
                (3) <strong>Review → Merge</strong> (CI wait + rework cycles), and (4) <strong>Merge → Production</strong>{' '}
                (CD batching/deploy). Fixing #2 or #4 often cuts total Lead Time by 70% without asking anyone to type faster.
              </Callout>
            </>
          ),
        },
        {
          id: 'ch9-interactive-lab-slide',
          title: 'Interactive Lab: DORA / Platform ROI & AI-SDLC Verification Simulator',
          subtitle: 'Trigger Goodhart’s Law vs. paired telemetry, size Platform ROI break-even, and watch AGENTS.md + CI gates clear AI review queues.',
          tag: 'Interactive Lab',
          visual: <DoraDevexAiSdlcLab />,
          terms: ['DORA', 'Goodhart Law', 'Platform ROI', 'AGENTS.md', 'code churn'],
          notes: (
            <p>
              In Tab 1, toggle between <strong>Paired DORA + SPACE/DevEx</strong> and <strong>Goodhart Trap (Rank by
              LOC &amp; PRs)</strong>, then slide <strong>Supported Product Engineers</strong> down to <code>35</code>{' '}
              to see why oversized platform teams go negative-ROI in small orgs. In Tab 2, crank <strong>AI Adoption</strong>{' '}
              to <code>90%</code> and toggle <strong>AGENTS.md</strong> and <strong>Automated Verification Gate</strong>{' '}
              off vs. on to see how unguarded AI stalls human review queues while governed AI scales net validated delivery.
            </p>
          ),
        },
        {
          id: 'check-staff-devex-ai-capstone',
          title: 'Retrieval Check: Capstone Staff Telemetry & AI Governance Decision',
          subtitle: 'Combine DORA, SPACE/DevEx, Platform ROI, and 2024–2026 AI SDLC governance in one Staff scenario.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A 180-engineer SaaS org introduces AI coding assistants across all 20 Stream-Aligned squads. One quarter later, PR volume is up +60%, yet: (1) PR Review Queue wait jumped from 3h to 28h; (2) 14-day code churn and duplicated helpers doubled; (3) An executive proposes ranking individuals by 'AI-assisted LOC merged per sprint' to boost ROI."
              prompt="Which Staff/Principal action plan accurately solves the bottleneck AND prevents Goodhart collapse?"
              options={[
                {
                  id: 'a',
                  label: 'Adopt the individual AI-assisted LOC leaderboard and turn off CI typechecking so PRs merge faster',
                  detail: 'Goodhart LOC ranking + disable verification',
                },
                {
                  id: 'b',
                  label: 'Veto the individual LOC leaderboard (citing Goodhart’s Law + duplication inflation); keep team-level paired DORA + SPACE/DevEx (tracking PR Pickup Time, CFR, 14-day churn, and DevEx Flow), deploy hierarchical AGENTS.md pointing to canonical shared modules, and automate strict type/test/SAST/clone CI gates + small stacked PRs so human reviewers focus only on architecture & invariants',
                  detail: 'Team-level paired telemetry + AGENTS.md + automated verification gates + small PR discipline',
                },
                {
                  id: 'c',
                  label: 'Hire a 25-person centralized Architecture Review Board to manually read every line of AI code across all 20 squads',
                  detail: 'Expand human serial bottleneck',
                },
                {
                  id: 'd',
                  label: 'Ban all AI coding assistants permanently and measure engineers strictly by raw commit counts instead',
                  detail: 'Revert AI tooling + replace with commit count Goodhart trap',
                },
              ]}
              correctId="b"
              explanation="Ranking individuals on AI-assisted LOC accelerates copy-paste duplication and churn (Goodhart's Law) while worsening the 28-hour PR review bottleneck. The Staff solution pairs team-level DORA + SPACE/DevEx telemetry (measuring PR review wait and churn alongside speed/stability) with AGENTS.md context contracts, deterministic CI type/test/SAST/duplication gates, and small stacked PRs."
            />
          ),
          terms: ['Goodhart Law', 'AGENTS.md', 'DORA + SPACE', 'verification gate'],
          notes: (
            <p>
              With Chapters 7, 8, and 9 complete, you now span the full Staff/Principal engineering arc of Software Engineering:{' '}
              <strong>Reliability &amp; Incident Command</strong> (SLOs, Multi-Window Burn Rates, PRRs, ICS, Blameless
              Postmortems), <strong>Socio-Technical Scaling</strong> (Team Topologies, Cognitive Load, Paved Roads,
              Staff+ Archetypes), and <strong>Engineering Telemetry &amp; AI-Era SDLC Governance</strong> (DORA, SPACE,
              DevEx, Goodhart resistance, Platform ROI, <code>AGENTS.md</code>, and automated verification gates).
            </p>
          ),
        },
      ],
    },
  ],
};
