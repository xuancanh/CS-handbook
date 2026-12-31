import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MetricChart } from '@/primitives';

function DoraSpaceDevexTriangleSvg() {
  return (
    <svg
      viewBox="0 0 820 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Engineering Productivity Telemetry Stack: DORA Four Keys for delivery throughput and stability, SPACE multi-dimensional telemetry, and DevEx human friction pillars"
    >
      {/* Card 1: DORA */}
      <rect x="14" y="16" width="256" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="142" y="39" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        1. DORA (System Delivery)
      </text>
      <rect x="28" y="54" width="228" height="72" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="142" y="72" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--accent)">
        Velocity (Throughput)
      </text>
      <text x="142" y="89" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        • Deployment Frequency (DF)
      </text>
      <text x="142" y="105" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        • Lead Time for Changes (LTFC)
      </text>

      <rect x="28" y="138" width="228" height="76" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="142" y="156" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--ok)">
        Stability (Safety)
      </text>
      <text x="142" y="173" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        • Change Failure Rate (CFR)
      </text>
      <text x="142" y="189" textAnchor="middle" fontSize="7.4" fill="var(--text-secondary)">
        • Failed Deploy Recovery Time (MTTR)
      </text>
      <text x="142" y="205" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        + Reliability (SLO attainment)
      </text>

      {/* Card 2: SPACE */}
      <rect x="282" y="16" width="256" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="410" y="39" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        2. SPACE (Multi-Dimensional)
      </text>
      {[
        { y: 54, k: 'S', label: 'Satisfaction & Well-being' },
        { y: 88, k: 'P', label: 'Performance (Business Outcomes)' },
        { y: 122, k: 'A', label: 'Activity (Counts — NEVER solo!)' },
        { y: 156, k: 'C', label: 'Communication & Collaboration' },
        { y: 190, k: 'E', label: 'Efficiency & Flow (No blockers)' },
      ].map((row) => (
        <g key={row.k}>
          <rect x="296" y={row.y} width="228" height="27" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
          <text x="310" y={row.y + 17} fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
            {row.k}
          </text>
          <text x="330" y={row.y + 17} fontSize="7.6" fill="var(--text-secondary)">
            {row.label}
          </text>
        </g>
      ))}

      {/* Card 3: DevEx */}
      <rect x="550" y="16" width="256" height="216" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="678" y="39" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        3. DevEx (Human Friction)
      </text>
      <rect x="564" y="56" width="228" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="678" y="75" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--ok)">
        Feedback Loops
      </text>
      <text x="678" y="91" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        Fast local tests, CI, PR review
      </text>

      <rect x="564" y="112" width="228" height="46" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="678" y="131" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--accent)">
        Cognitive Load
      </text>
      <text x="678" y="147" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        Clear docs, Paved Roads, low toil
      </text>

      <rect x="564" y="168" width="228" height="46" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="678" y="187" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="var(--purple)">
        Flow State
      </text>
      <text x="678" y="203" textAnchor="middle" fontSize="7.3" fill="var(--text-secondary)">
        Deep uninterrupted maker blocks
      </text>
    </svg>
  );
}

export const doraSpaceDevexGoodhartTopic: Topic = {
  id: 'dora-space-devex-goodhart',
  number: '9.1',
  title: 'DORA, SPACE, DevEx, Goodhart’s Law & Platform ROI Sizing',
  summary:
    'Measure engineering delivery without poisoning culture: pair DORA throughput and stability metrics, balance telemetry across SPACE and DevEx pillars, neutralize Goodhart’s Law gaming, and size Platform ROI quantitatively.',
  status: 'ready',
  sections: [
    {
      id: 'dora-space-and-devex-foundations',
      number: '9.1.1',
      title: 'First Principles: DORA Four Keys, SPACE & DevEx Pillars',
      depth: 'concept',
      summary:
        'Understand why throughput and stability move together in elite teams, and why DORA must be paired with SPACE perceptual/behavioral signals and DevEx friction metrics.',
      terms: ['DORA', 'Deployment Frequency', 'Lead Time for Changes', 'Change Failure Rate', 'MTTR', 'SPACE', 'DevEx'],
      slides: [
        {
          id: 'dora-space-devex-stack',
          title: 'The Three Complementary Lenses: DORA, SPACE & DevEx',
          subtitle: 'DORA measures the software delivery pipeline; SPACE guards against blind spots; DevEx pinpoints daily developer friction.',
          tag: 'First Principles',
          fragments: 2,
          takeaway: 'High-performing teams do NOT trade stability for speed — small batches, Trunk-Based Development, and automated CI improve Deployment Frequency, Lead Time, Change Failure Rate, and Recovery Time simultaneously.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DoraSpaceDevexTriangleSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      Why DORA Throughput &amp; Stability Correlate Positively
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.55 }}>
                      Intuitively managers think &ldquo;move slower to break less.&rdquo; Empirical DORA research proves
                      the opposite: infrequent giant releases bundle 40 risky changes at once, spiking{' '}
                      <strong>CFR</strong> and making rollback agonizing. Shipping tiny incremental PRs behind feature
                      flags lowers both <strong>LTFC</strong> and <strong>Failed Deployment Recovery Time</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      SPACE Rule + DevEx Core
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.55 }}>
                      <strong>SPACE Rule:</strong> Never judge productivity from one metric (especially raw Activity);
                      combine <strong>&ge;3 dimensions</strong> mixing objective system telemetry with perceptual developer
                      surveys. <strong>DevEx</strong> translates those findings into actionable engineering investments
                      across <em>Feedback Loops</em>, <em>Cognitive Load</em>, and <em>Flow State</em>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['DORA Four Keys', 'Failed Deployment Recovery Time', 'SPACE', 'DevEx'],
          notes: (
            <>
              <p>
                In the 2023–2024 DORA reports, <em>Mean Time to Recovery (MTTR)</em> was refined into{' '}
                <strong>Failed Deployment Recovery Time</strong> to separate recovery from code/config pushes from
                external hardware/cloud outages, alongside explicit <strong>Operational Reliability</strong>{' '}
                (meeting SLOs). Notice how Chapter 7&apos;s SLOs and Chapter 9&apos;s DORA metrics interlock: shipping
                fast with zero reliability is not elite — it is reckless!
              </p>
            </>
          ),
          references: [
            {
              label: 'Accelerate: The Science of Lean Software and DevOps',
              authors: 'Nicole Forsgren, Jez Humble, Gene Kim',
              year: 2018,
            },
            {
              label: 'The SPACE of Developer Productivity',
              authors: 'Nicole Forsgren, Margaret-Anne Storey, Chandra Maddila, Thomas Zimmermann, Brian Houck, Jenna Butler',
              venue: 'ACM Queue',
              year: 2021,
            },
            {
              label: 'DevEx: What Actually Drives Productivity',
              authors: 'Abi Noda, Margaret-Anne Storey, Nicole Forsgren, Michaela Greiler',
              venue: 'ACM Queue',
              year: 2023,
            },
          ],
        },
      ],
    },
    {
      id: 'goodhart-law-and-platform-roi',
      number: '9.1.2',
      title: 'Goodhart’s Law Metric Gaming & Platform-Engineering ROI Sizing',
      depth: 'mechanism',
      summary:
        'Prevent Goodhart’s Law distortions ("lines of code", "PR count", individual velocity rankings) using paired team guardrails, and build a rigorous CFO-grade Platform ROI model.',
      prerequisites: ['Section 9.1.1 (DORA, SPACE & DevEx)'],
      terms: ['Goodhart Law', 'LOC anti-pattern', 'PR count gaming', 'paired metrics', 'Platform ROI'],
      slides: [
        {
          id: 'goodhart-gaming-traps',
          title: 'Goodhart’s Law: Why Individual Activity Quotas Destroy Codebases',
          subtitle: '"When a measure becomes a target, it ceases to be a good measure." — Charles Goodhart',
          tag: 'Incentive Design',
          fragments: 2,
          takeaway: 'Never tie individual bonuses or rankings to Lines of Code, Commit Count, PR Count, or Story Points; aggregate DORA/SPACE at the team/system level and pair speed metrics with quality/rework guardrails.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                    Classic Metric Gaming Failure Modes
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                    <li><strong>Lines of Code (LOC):</strong> Punishes deleting dead code and rewards AI-generated boilerplate/duplication.</li>
                    <li><strong>PR Count / Commits:</strong> Engineers fracture one logical change into 8 tiny PRs and stop spending time mentoring or doing deep reviews for teammates!</li>
                    <li><strong>Story Point Targets:</strong> Instant point inflation (a 2-point task quietly becomes an 8-pointer).</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Goodhart-Resistant Telemetry Design
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                    <li><strong>Team &amp; System Scope Only:</strong> Telemetry diagnoses <em>system bottlenecks</em> (e.g., slow CI, flaky tests), never individual HR stack-ranking.</li>
                    <li><strong>Always Pair Counter-Metrics:</strong> Pair Deployment Frequency with <em>Change Failure Rate</em> + <em>Rework / 14-day Churn</em> + <em>DevEx Survey</em>.</li>
                    <li><strong>Focus on Wait Time, Not Typing Speed:</strong> Measure PR review queue latency &amp; CI p90, not developer keystrokes.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Goodhart Law', 'counter-metrics', 'rework rate', 'system bottlenecks'],
          notes: (
            <Callout kind="pitfall" title="The 'Lines of Code' Zombie Returns in the AI Era">
              In 2024–2026, vendors selling naive &ldquo;AI developer productivity dashboards&rdquo; sometimes celebrate
              &ldquo;+45% more lines of code generated!&rdquo; Without pairing against 14-day code churn, duplication,
              and Change Failure Rate, high AI line counts often measure <em>technical debt generation speed</em> rather
              than delivered customer value.
            </Callout>
          ),
        },
        {
          id: 'platform-roi-derivation-and-chart',
          title: 'Platform-Engineering ROI Sizing: Proving Leverage Without Vanity Metrics',
          subtitle: 'Justifying platform headcount with crisp capacity math rather than hand-wavy "developer happiness" pitches.',
          tag: 'ROI Math',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Platform Engineering Capacity-Recovery & Break-Even Model"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Annual Reclaimed Engineering Value',
                    tex: 'V_{\\text{saved}} = N_{\\text{devs}} \\times \\Delta h_{\\text{wk}} \\times 48\\text{ wks} \\times C_{\\text{hr}}',
                    note: 'Example: 120 devs saving 2.5 hrs/wk (faster CI + 1-click preview envs + Paved Road) at $100/hr blended cost = $1,440,000/yr capacity reclaimed.',
                  },
                  {
                    label: 'Annual Platform Investment Cost',
                    tex: 'C_{\\text{plat}} = N_{\\text{plat}} \\times C_{\\text{eng,yr}} + C_{\\text{infra}}',
                    note: 'Example: 6 platform engineers at $220k fully-loaded + $40k cloud tooling = $1,360,000/yr (or break-even around ~114 supported product devs at 2.5 hrs/wk).',
                  },
                  {
                    label: 'Net Leverage & Break-Even Org Threshold',
                    tex: 'N_{\\text{break-even}} = \\left\\lceil \\frac{C_{\\text{plat}}}{\\Delta h_{\\text{wk}} \\times 48 \\times C_{\\text{hr}}} \\right\\rceil',
                    note: 'Tiny orgs (<40 devs) rarely get positive ROI from a large dedicated Platform team — use managed SaaS + 1–2 DevEx generalists until scale justifies custom platforms.',
                  },
                ]}
              />
              <MetricChart
                title="Annual Value Reclaimed vs. Platform Size ($100/hr, 2.5 hrs/wk saved per dev)"
                defaultScale="linear"
                items={[
                  { label: '30 Devs (Too Small for 6-eng Platform)', sublabel: 'Value $360k vs. $1.36M cost', value: 360, displayValue: '$360k (-74% ROI)', tone: 'danger' },
                  { label: '120 Devs (Break-Even Region)', sublabel: 'Value $1.44M vs. $1.36M cost', value: 1440, displayValue: '$1.44M (+6% ROI)', tone: 'warn' },
                  { label: '250 Devs (Strong Platform Leverage)', sublabel: 'Value $3.00M vs. $1.36M cost', value: 3000, displayValue: '$3.00M (2.2x ROI)', tone: 'ok' },
                ]}
                footnote="Real platform ROI also compounds via avoided SEV-1 outages and faster onboarding (Time-to-First-PR), not just CI minutes saved."
              />
            </div>
          ),
          terms: ['Platform ROI', 'break-even headcount', 'Time-to-First-PR', 'capacity recovery'],
          notes: (
            <p>
              Notice why early-stage startups (20–35 engineers) over-investing in a 6-person bespoke Kubernetes platform
              lose money: the denominator (<code>N_devs</code>) is too small to amortize the fixed cost. Scale platform
              headcount in proportion to total product engineers (commonly ~5–10% of engineering once past ~60–80
              engineers).
            </p>
          ),
        },
        {
          id: 'check-goodhart-and-roi',
          title: 'Retrieval Check: Defeating Goodhart’s Law & Evaluating Platform ROI',
          subtitle: 'Spot metric-gaming traps and apply paired SPACE/DORA + ROI reasoning.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineering VP announces a quarterly goal: 'Increase individual developer productivity by ranking engineers on PRs merged and Lines of Code added.' Three months later, PRs merged doubled, yet Deployment Frequency stayed flat, Change Failure Rate jumped from 6% to 21%, and senior engineers complain nobody helps with code reviews or refactoring anymore."
              prompt="Which diagnosis and corrective policy aligns with DORA, SPACE, and DevEx?"
              options={[
                {
                  id: 'a',
                  label: 'Add Commit Count as a third individual leaderboard metric so engineers commit even more frequently',
                  detail: 'Add another gameable Activity count',
                },
                {
                  id: 'b',
                  label: 'Stop measuring engineering metrics altogether because all telemetry causes Goodhart gaming',
                  detail: 'Zero visibility into CI/review bottlenecks',
                },
                {
                  id: 'c',
                  label: 'Abolish individual Activity leaderboards (Goodhart’s Law caused PR splitting, copy-paste LOC bloat, and zero altruistic review); shift to team/pipeline-level DORA (paired DF + LTFC + CFR + Recovery Time) combined with SPACE/DevEx surveys and PR Review Wait Time telemetry',
                  detail: 'Team-level paired DORA + SPACE/DevEx without individual rankings',
                },
                {
                  id: 'd',
                  label: 'Keep the LOC leaderboard, because +100% PR volume proves throughput doubled even if CFR tripled',
                  detail: 'Ignore stability collapse',
                },
              ]}
              correctId="c"
              explanation="Individual PR/LOC leaderboards trigger textbook Goodhart's Law: developers split changes into micro-PRs, duplicate code instead of refactoring (since deleting code lowers net LOC!), and hoard authoring time rather than reviewing teammates' PRs. Eliminating individual quotas and pairing team-level DORA (speed + stability) with DevEx feedback/flow metrics fixes incentives while preserving bottleneck visibility."
            />
          ),
          terms: ['Goodhart Law', 'PR splitting', 'paired DORA', 'DevEx telemetry'],
          notes: (
            <p>
              A simple rule of thumb: if an engineering metric can be improved by writing worse software or refusing to
              help a teammate, it must <em>never</em> be tied to individual performance evaluation.
            </p>
          ),
        },
      ],
    },
  ],
};
