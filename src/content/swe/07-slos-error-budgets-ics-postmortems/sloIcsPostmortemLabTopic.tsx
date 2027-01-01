import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment } from '@/primitives';
import { SloBurnRateIcsLab } from './labs/SloBurnRateIcsLab';

export const sloIcsPostmortemLabTopic: Topic = {
  id: 'slo-ics-postmortem-lab',
  number: '7.3',
  title: 'Staff Reliability Triage Playbook & Interactive SLO/ICS Lab',
  summary:
    'Apply Staff-level reliability triage recipes to diagnose noisy alerting, SRE toil spirals, and chaotic incident war rooms, and test Multi-Window Burn-Rate + ICS dynamics interactively.',
  status: 'ready',
  sections: [
    {
      id: 'staff-reliability-triage-playbook',
      number: '7.3.1',
      title: 'Staff Triage Playbook: Alert Fatigue, Toil Spirals & Postmortem Follow-Through',
      depth: 'sota',
      summary:
        'Production debugging playbooks for tuning sparse-traffic burn alerts, enforcing PRR pager handbacks, and turning blameless postmortems into completed engineering work.',
      terms: ['pager handback', 'burn-rate tuning', 'action item SLA', 'SEV-1 triage'],
      slides: [
        {
          id: 'staff-reliability-recipes',
          title: 'Production Reliability Triage Recipes (On-Call & Post-Incident)',
          subtitle: 'Rapidly diagnosing why reliability processes fail under real organizational pressure.',
          tag: 'Production Playbook',
          fragments: 1,
          takeaway: 'Track Alert Precision (% of pages tied to real budget burn), enforce a 30-day closure SLA on P0 postmortem fixes, and hand pages back to feature teams whenever toil >50% or PRRs fail.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    Alerting &amp; Toil Triage
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                    <li><strong>Symptom:</strong> On-call receives 40+ pages/week, yet 85% auto-resolve before login.<br /><strong>Root Cause:</strong> Static CPU/error thresholds or missing short-window burn gates. Fix: migrate to MWBR (1h/5m @ 14.4x) + delete unactionable alerts.</li>
                    <li><strong>Symptom:</strong> SRE team spends 70% of sprint on manual certificate/pod restarts.<br /><strong>Root Cause:</strong> Violated &lt;50% toil cap &amp; skipped PRR. Fix: pause new onboarding, automate top 2 toil drivers, or return pager rotation to product owners.</li>
                  </ul>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    ICS &amp; Postmortem Governance
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', lineHeight: 1.55 }}>
                    <li><strong>Symptom:</strong> Incident channel descends into silent confusion or 10 conflicting theories.<br /><strong>Root Cause:</strong> No explicit IC declared. Fix: automate IC assignment on SEV declaration + enforce 15-min Comms cadence.</li>
                    <li><strong>Symptom:</strong> Same outage recurs 6 months later despite &ldquo;completed&rdquo; postmortem.<br /><strong>Root Cause:</strong> P0 structural tickets sit in backlog unprioritized. Fix: block feature releases via Error Budget Policy until P0 fixes ship.</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['alert precision', 'toil budget', 'postmortem backlog', 'IC handoff'],
          notes: (
            <>
              <p>
                Use the two triage panels above to diagnose chronic reliability failures quickly during Staff reviews:
              </p>
              <ul>
                <li>
                  <strong>Alerting &amp; Toil Triage (Left Panel):</strong> If on-call receives 40+ pages/week that
                  auto-resolve before login, the root cause is static CPU/error thresholds or missing short-window gates
                  — migrate to MWBR (<code>1h/5m @ 14.4x</code>) and delete unactionable alerts. If manual operational work
                  climbs to <code>70%</code> of sprint time, invoke the <code>&lt;50%</code> toil cap and PRR gate:
                  pause onboarding new services, automate the top two toil drivers, or hand the pager back to product
                  owners.
                </li>
                <li>
                  <strong>ICS &amp; Postmortem Governance (Right Panel):</strong> If Slack war rooms descend into silent
                  confusion or conflicting hypotheses, auto-assign an explicit <strong>IC</strong> upon SEV declaration
                  and enforce a 15-minute <strong>Comms Lead</strong> update cadence. If the same outage repeats 6 months
                  later despite a &ldquo;completed&rdquo; postmortem, tie P0 structural fixes directly to the{' '}
                  <strong>Error Budget Policy</strong> deploy freeze so reliability tickets cannot rot in the backlog.
                </li>
              </ul>
              <Callout kind="production" title="Measure Your Pager Like a Product">
                Staff SREs audit two weekly pager metrics: <strong>Pages per On-Call Shift</strong> (target &le; 2
                actionable pages/week) and <strong>Actionable Signal Ratio</strong> (% of pages requiring human action to
                protect SLO). Any alert that fires 5 times with &ldquo;closed as transient&rdquo; is a bug in your
                monitoring code — fix or delete it immediately.
              </Callout>
            </>
          ),
        },
        {
          id: 'ch7-interactive-lab-slide',
          title: 'Interactive Lab: SLO Multi-Window Burn-Rate & 3 AM ICS Simulator',
          subtitle: 'Inject outages across reliability tiers, compare Static vs. Single-Window vs. MWBR alerting, and command a 3 AM SEV-1.',
          tag: 'Interactive Lab',
          visual: <SloBurnRateIcsLab />,
          terms: ['99.9% = 43.2m', '14.4x burn rate', 'MWBR gate', 'ICS roles', 'Swiss-Cheese'],
          notes: (
            <p>
              In Tab 1, try setting SLO to <code>99.9%</code>, Error Rate to <code>2.0%</code>, and Incident Duration to{' '}
              <code>4 min</code>. Toggle between <strong>Static &gt;0.5% Err</strong>, <strong>Single Window (1h)</strong>,
              and <strong>Multi-Window (1h/5m + 6h/30m)</strong> to observe how MWBR catches real fast burns in minutes
              while clearing cleanly within 5 minutes of recovery. Then open Tab 2 to contrast hero-mode debugging and
              blameful 5-Whys against ICS + Swiss-Cheese structural preventions.
            </p>
          ),
        },
        {
          id: 'check-staff-slo-ics-triage',
          title: 'Retrieval Check: Diagnosing Chronic Pager Burnout & Repeat Outages',
          subtitle: 'Combine Error Budgets, Toil caps, ICS, and Blameless Postmortem enforcement in one Staff decision.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An internal platform team runs on-call for 18 microservices. Over the last 60 days: (1) Toil jumped to 68% of engineering hours due to manual Kafka partition rebalances; (2) A 99.9% service burned 130% of its monthly error budget across three identical bad deploys, yet feature launches continued unchecked; (3) Postmortems list 'human error during deploy' and remain open for 5 months."
              prompt="Which Staff/Principal intervention plan directly breaks ALL THREE failure loops?"
              options={[
                {
                  id: 'a',
                  label: 'Raise every service SLO to 99.99% and add mandatory weekend on-call shifts so engineers fix alerts faster',
                  detail: 'Stricter SLO + more human staffing',
                },
                {
                  id: 'b',
                  label: 'Switch from Multi-Window burn alerts to static 1-minute CPU > 70% alerts so problems are caught earlier',
                  detail: 'Static infrastructure paging',
                },
                {
                  id: 'c',
                  label: 'Enforce the pre-signed Error Budget Policy (freeze non-reliability deploys at 0% budget until automated canary rollback & postmortem P0s ship), invoke the <50% toil cap to halt new service onboarding/automate Kafka rebalancing (or hand pages back via PRR), and replace blameful postmortems with owned Swiss-Cheese structural guardrails',
                  detail: 'Objective Error Budget freeze + <50% toil relief + structural postmortem enforcement',
                },
                {
                  id: 'd',
                  label: 'Require the Incident Commander to write code fixes during the outage and hold a 5-Whys blame review to discipline the deployers',
                  detail: 'IC coding + disciplinary 5-Whys',
                },
              ]}
              correctId="c"
              explanation="Raising SLOs or adding static CPU alerts worsens burnout and noise, while blaming deployers drives hiding mistakes. Breaking the spiral requires structural governance: enforce the Error Budget Policy deploy freeze so P0 postmortem fixes actually ship, restore the <50% toil cap by automating Kafka rebalancing (and blocking unready services via PRR/pager handback), and adopt Swiss-Cheese blameless reviews."
            />
          ),
          terms: ['Error Budget Policy', '<50% toil cap', 'PRR handback', 'Swiss-Cheese guardrails'],
          notes: (
            <p>
              With Chapter 7 complete, you have the operational half of Staff engineering: quantifying reliability with
              SLIs/SLOs, automating precision paging via Multi-Window Burn Rates, commanding 3 AM crises with ICS, and
              converting outages into durable systemic safety. Next in Chapter 8, we zoom out to{' '}
              <strong>Socio-Technical Org Scaling, Team Topologies &amp; Staff Leadership</strong>.
            </p>
          ),
        },
      ],
    },
  ],
};
