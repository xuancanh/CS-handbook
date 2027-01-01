import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment } from '@/primitives';
import { TeamTopologiesLoadLab } from './labs/TeamTopologiesLoadLab';

export const orgScalingStaffLabTopic: Topic = {
  id: 'org-scaling-staff-lab',
  number: '8.3',
  title: 'Staff Org-Design Triage Playbook & Interactive Topology Lab',
  summary:
    'Apply Staff/Principal socio-technical recipes to fix broken platform adoption, cross-team coupling, and Staff burnout, and explore org scaling interactively.',
  status: 'ready',
  sections: [
    {
      id: 'staff-org-design-triage',
      number: '8.3.1',
      title: 'Staff Playbook: Fixing Platform Rejection, Enabling Drift & Staff Traps',
      depth: 'sota',
      summary:
        'Production org-design triage patterns when Golden Paths stall, Enabling teams turn into permanent crutches, or Staff engineers burn out doing glue work.',
      terms: ['Platform NPS', 'Enabling exit criteria', 'glue work', 'escape hatch'],
      slides: [
        {
          id: 'staff-org-triage-recipes',
          title: 'Socio-Technical Failure Modes & Staff Triage Recipes',
          subtitle: 'Diagnosing why org structures drift back into silos even after a "Team Topologies reorg."',
          tag: 'Production Playbook',
          fragments: 1,
          takeaway: 'Set explicit exit dates on Enabling & Collaboration modes, measure voluntary Golden Path adoption + Platform NPS, and ensure Staff+ engineers ship high-leverage systems rather than uncredited coordination glue.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    Platform &amp; Enabling Drift Triage
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                    <li><strong>Symptom:</strong> Platform built a Golden Path, yet 70% of squads still copy-paste old Terraform.<br /><strong>Root Cause:</strong> Missing migration codemod or painful local feedback loop. Fix: pair via Collaboration mode with 2 lighthouse teams to eliminate migration friction.</li>
                    <li><strong>Symptom:</strong> Enabling team is still writing performance tests for Squad X 9 months later.<br /><strong>Root Cause:</strong> No exit criteria. Fix: define 6-week Facilitating milestones + transfer runbooks cleanly.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Staff+ Leverage Guardrails
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                    <li><strong>Symptom:</strong> Staff engineer spends 35 hrs/wk in alignment meetings with zero architectural traction.<br /><strong>Root Cause:</strong> Trying to solve an unclear VP product priority via consensus meetings. Fix: escalate the missing strategy trade-off via concise 2-page written options doc.</li>
                    <li><strong>Symptom:</strong> Every team asks the same Staff Solver to review every PR.<br /><strong>Root Cause:</strong> Missing automated fitness checks &amp; senior sponsorship. Fix: encode invariants in CI + delegate domain ownership.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['lighthouse team', 'exit criteria', 'written strategy', 'fitness function'],
          notes: (
            <>
              <p>
                Even after a well-intentioned &ldquo;Team Topologies reorg,&rdquo; organizations drift back into old
                silos in predictable ways. Walk through the four triage recipes on the canvas:
              </p>
              <ul>
                <li>
                  <strong>1. Golden Path ignored (70% copy-paste old Terraform):</strong> Mandating adoption fails when
                  the root cause is a missing migration codemod or painful local dev loop. Pair in bounded{' '}
                  <strong>Collaboration</strong> mode with two lighthouse Stream teams to eliminate migration friction.
                </li>
                <li>
                  <strong>2. Enabling team still writing perf tests 9 months later:</strong> Without explicit exit
                  criteria, Facilitating quietly turns into permanent Ops outsourcing. Set time-boxed 6-week milestones
                  and hand back clean runbooks so the Stream squad owns the skill.
                </li>
                <li>
                  <strong>3. Staff engineer stuck 35 hrs/wk in alignment meetings:</strong> Meetings cannot substitute for
                  an unmade executive priority call. Escalate the missing VP/CTO strategy trade-off via a crisp 2-page
                  written options doc.
                </li>
                <li>
                  <strong>4. Every team begs the same Staff Solver to review every PR:</strong> Hero code review is a
                  single-point bottleneck. Encode recurring invariants as automated CI fitness checks and sponsor senior
                  engineers on each squad to own domain decisions.
                </li>
              </ul>
              <Callout kind="production" title="Avoid the 'Reorg Without Changing Interfaces' Trap">
                Renaming Jira teams from &ldquo;Backend Team&rdquo; to &ldquo;Stream-Aligned Squad&rdquo; changes nothing
                if three squads still share one unpartitioned SQL schema and deploy train. Under the Inverse Conway
                Maneuver, org boundaries only accelerate flow when paired with matching{' '}
                <strong>code, data, and deploy autonomy</strong>.
              </Callout>
            </>
          ),
        },
        {
          id: 'ch8-interactive-lab-slide',
          title: 'Interactive Lab: Socio-Technical Org Scaling & Staff Archetype Simulator',
          subtitle: 'Scale an org from 10 to 1,000 engineers across silos vs. Team Topologies, and test Golden Paths vs. ARB mandates.',
          tag: 'Interactive Lab',
          visual: <TeamTopologiesLoadLab />,
          terms: ['N(N-1)/2', 'cognitive load', 'Golden Path', 'Staff archetypes'],
          notes: (
            <p>
              In Tab 1, drag <strong>Engineering Org Size</strong> from <code>20</code> to <code>600</code> and compare{' '}
              <strong>Functional Silos</strong> vs. <strong>Unbounded Microservices</strong> (with low Golden Path
              coverage) vs. <strong>Team Topologies (Stream + Platform)</strong> at <code>75%</code> Golden Path coverage.
              Watch how extraneous toil and cross-team sync tax crush Germane headroom unless Platform X-as-a-Service
              absorbs infra complexity! Then test Tab 2 for Staff+ intervention trade-offs.
            </p>
          ),
        },
        {
          id: 'check-staff-org-scaling',
          title: 'Retrieval Check: Scaling Past 150 Engineers Without Stalling Flow',
          subtitle: 'Synthesize Dunbar limits, Team Topologies, Cognitive Load, and Staff leadership.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Your fintech company grew from 25 to 220 engineers in 18 months. A centralized 'Platform Mandate Committee' recently banned all non-standard tooling and rejected 14 squad RFCs because the squads couldn't wait 6 weeks for the committee's custom platform fork. Meanwhile, a 4-person 'Enablement Guild' has been manually operating observability dashboards for 9 Stream-Aligned teams."
              prompt="Which Staff+ Principal plan resolves BOTH organizational dysfunctions?"
              options={[
                {
                  id: 'a',
                  label: 'Dissolve the coercive mandate gate in favor of a voluntary Golden Path (X-as-a-Service) co-built with lighthouse Stream teams plus a documented off-road escape hatch, and time-box the Enablement Guild into true Facilitating mode so Stream squads own their own dashboards/SLOs',
                  detail: 'Product-minded Paved Road + time-boxed Enabling uplift',
                },
                {
                  id: 'b',
                  label: 'Keep the 6-week mandate committee and expand the Enablement Guild into a permanent Tier-1 Ops team that runs dashboards for all 220 engineers forever',
                  detail: 'Permanent approval gate + permanent ops silo',
                },
                {
                  id: 'c',
                  label: 'Ask every Stream-Aligned squad to build and maintain its own private CI runner cluster and observability stack to eliminate Platform completely',
                  detail: 'Maximize extraneous cognitive load per squad',
                },
                {
                  id: 'd',
                  label: 'Require all 220 engineers to attend a single weekly 3-hour architecture sync to maintain shared context',
                  detail: 'All-to-all N(N-1)/2 synchronization past Dunbar 150',
                },
              ]}
              correctId="a"
              explanation="Past Dunbar's ~150-person boundary, all-to-all sync and human approval committees collapse. Replacing coercive mandates with a high-utility Golden Path (plus an explicit escape hatch) restores trust and speed, while converting the Enablement Guild back to time-boxed Facilitating mode transfers observability ownership back to Stream-Aligned squads instead of creating a new Ops bottleneck."
            />
          ),
          terms: ['Golden Path', 'escape hatch', 'Facilitating mode', 'Dunbar 150'],
          notes: (
            <p>
              With Chapter 8 complete, you now see how socio-technical boundaries, cognitive load budgets, Paved Roads,
              and Staff+ influence scale engineering velocity. In Chapter 9 — our capstone chapter — we measure and
              govern that entire system using <strong>DORA, SPACE, DevEx, and 2024–2026 AI-Assisted SDLC governance</strong>.
            </p>
          ),
        },
      ],
    },
  ],
};
