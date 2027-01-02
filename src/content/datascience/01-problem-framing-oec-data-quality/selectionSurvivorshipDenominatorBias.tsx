import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';

function CohortVsSurvivorSvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of true enrolled cohort denominator versus survivor-only and active-user denominators"
    >
      {/* Left: True Cohort */}
      <rect x="14" y="12" width="252" height="200" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="140" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        1. True Enrolled Cohort (Day 0)
      </text>
      <text x="140" y="52" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        All 100 signups enter denominator
      </text>
      <rect x="34" y="68" width="212" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="140" y="89" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
        60 Retained ($100 spend each)
      </text>
      <rect x="34" y="110" width="212" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="140" y="131" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--danger)">
        40 Early Churners ($0 spend)
      </text>
      <text x="140" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ARPU = $6,000 / 100 = $60.00
      </text>
      <text x="140" y="192" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Unbiased causal baseline
      </text>

      {/* Center: Survivorship Bias */}
      <rect x="284" y="12" width="252" height="200" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="410" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        2. Survivorship Bias (Post-Filter)
      </text>
      <text x="410" y="52" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Conditioned on &ldquo;still active at Day 90&rdquo;
      </text>
      <rect x="304" y="68" width="212" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="410" y="89" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
        60 Retained ($100 spend each)
      </text>
      <rect x="304" y="110" width="212" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="410" y="131" textAnchor="middle" fontSize="10" fill="var(--text-faint)">
        40 Early Churners DROPPED!
      </text>
      <text x="410" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ARPU = $6,000 / 60 = $100.00 (+67%!)
      </text>
      <text x="410" y="192" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        Phantom lift if variant triggers churn
      </text>

      {/* Right: Activity / Length-Biased Denominator */}
      <rect x="554" y="12" width="252" height="200" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="680" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        3. Length / Denominator Bias
      </text>
      <text x="680" y="52" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Sampling by session instead of user
      </text>
      <rect x="574" y="68" width="212" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="680" y="89" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
        Heavy users: 10 sessions/mo (10x weight)
      </text>
      <rect x="574" y="110" width="212" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="680" y="131" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Light users: 1 session/mo (1x weight)
      </text>
      <text x="680" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Survey/session avg &ne; user avg
      </text>
      <text x="680" y="192" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Inspection paradox (power-user skew)
      </text>
    </svg>
  );
}

export const selectionAndDenominatorBiasTopic: Topic = {
  id: 'selection-survivorship-denominator-bias',
  number: '1.3',
  title: 'Survivorship, Selection & Denominator Bias',
  summary:
    'Abraham Wald’s bomber insight, why conditioning on post-treatment survival fabricates phantom lifts, length-biased sampling, and SQL denominator audits.',
  status: 'ready',
  sections: [
    {
      id: 'survivorship-selection-denominator',
      number: '1.3.1',
      title: 'Survivorship, Selection & Denominator Bias in Production',
      depth: 'mechanism',
      summary:
        'From Wald’s missing bullet holes to modern SQL denominator bugs where breaking onboarding improves retention.',
      terms: ['Survivorship Bias', 'Selection Bias', 'Denominator Bias', 'Inspection Paradox', 'Cohort Conditioning'],
      slides: [
        {
          id: 'bias-vocab-primer',
          title: 'How Breaking Onboarding Can Make "Active Metrics" Go Up',
          subtitle: 'Three structural data-selection traps defined from first principles',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Whenever your filter or denominator depends on events AFTER treatment or enrollment, your metric is vulnerable to selection bias.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--danger">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Classic Horror Story:</strong> A new signup flow accidentally crashes for
                  40% of casual low-intent visitors. Only determined power users push through and
                  complete onboarding. A query measuring <em>&ldquo;Spend per Onboarded User&rdquo;</em>{' '}
                  suddenly jumps <strong>+35%</strong>—and the PM nearly ships a broken flow!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Selection Bias</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Systematic difference between users included in your dataset and the target
                      population you want to generalize to (e.g., analyzing only voluntary survey
                      responders or opted-in beta testers).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Survivorship Bias</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A temporal selection bias where only units that &ldquo;survived&rdquo; a gate
                      or time cutoff appear in the data—ignoring failures that vanished (Wald&apos;s
                      WWII bombers returning with bullet holes on wings, not engines).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Denominator Bias</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Computing a rate <MathFormula tex="N/D" /> where the denominator{' '}
                      <MathFormula tex="D" /> shifts under the treatment (e.g., &ldquo;Revenue per
                      Active User&rdquo; when an outage drives away casual users, shrinking{' '}
                      <MathFormula tex="D" />).
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">The Unifying Principle: Post-Treatment Conditioning</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    All three traps violate one rule: <strong>never filter or re-define the
                    denominator using an event that happened after randomization or cohort start.</strong>
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                During World War II, Abraham Wald noticed that military planners wanted to put extra
                armor on the wings and fuselage of bombers returning from missions—because that is where
                the bullet holes were. Wald realized the missing data: bombers hit in the engines or
                cockpit <em>never flew home</em> to be inspected.
              </p>
              <p>
                Product analytics has the exact same trap every day. Whenever you join on an inner table
                like <code>completed_onboarding</code> or <code>active_last_7_days</code>, you silently
                erase every user who bounced—making a worse user experience look &ldquo;higher
                quality&rdquo; among survivors.
              </p>
            </>
          ),
        },
        {
          id: 'cohort-vs-survivor-diagram',
          title: 'Visualizing Cohort vs. Survivor vs. Length-Biased Denominators',
          subtitle: 'How changing the denominator transforms the exact same underlying revenue',
          tag: 'Visual Model',
          takeaway:
            'Same revenue ($6,000), radically different story ($60 vs. $100) depending purely on who sits in the denominator.',
          visual: <CohortVsSurvivorSvg />,
          notes: (
            <>
              <p>
                Trace the three panels left to right:
              </p>
              <ul>
                <li>
                  <strong>Panel 1 (True Enrolled Cohort):</strong> 100 users signed up on Day 0; 60
                  spent $100 each and 40 churned with $0. True ARPU is <code>$6,000 / 100 = $60</code>.
                </li>
                <li>
                  <strong>Panel 2 (Survivorship Bias):</strong> Conditioning on Day-90 survivors drops
                  the 40 churners from the denominator, reporting <code>$6,000 / 60 = $100</code>. If a
                  bug caused 10 more users to churn without losing revenue, &ldquo;survivor ARPU&rdquo;
                  would rise even higher!
                </li>
                <li>
                  <strong>Panel 3 (Length / Inspection Paradox):</strong> If you intercept users with an
                  in-app popup during sessions, a user logging in 10 times/month is 10&times; more
                  likely to be sampled than a once-a-month user—biasing user satisfaction surveys
                  heavily toward power users.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'denominator-worked-math',
          title: 'Worked Example: Phantom +20% ARPU Lift From a Crash Bug',
          subtitle: 'Proving numerically how a denominator shift reverses the true treatment effect',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'Always decompose a ratio change (N/D) into its numerator lift and denominator shrinkage separately.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">A/B Test of New Checkout UI (1,000 Assigned Users Each)</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Group</th>
                      <th>Assigned Users</th>
                      <th>Users Reaching Checkout</th>
                      <th>Total Revenue</th>
                      <th>Rev / Assigned User</th>
                      <th>Rev / Checkout User</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Control</td>
                      <td className="mono">1,000</td>
                      <td className="mono">500 (50%)</td>
                      <td className="mono">$25,000</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>$25.00</td>
                      <td className="mono">$50.00</td>
                    </tr>
                    <tr className="state-trace-row fault">
                      <td style={{ fontWeight: 600 }}>Treatment (Buggy)</td>
                      <td className="mono">1,000</td>
                      <td className="mono">400 (40%)</td>
                      <td className="mono">$24,000</td>
                      <td className="mono" style={{ color: 'var(--danger)' }}>$24.00 (-4%)</td>
                      <td className="mono" style={{ color: 'var(--warn)' }}>$60.00 (+20%!)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Log-Lift Decomposition Check</div>
                  <MathFormula
                    tex={String.raw`\ln\!\left(\frac{\text{Rev}_T / D_T}{\text{Rev}_C / D_C}\right) = \underbrace{\ln\!\left(\frac{24{,}000}{25{,}000}\right)}_{\text{Numerator: }-4.1\%} - \underbrace{\ln\!\left(\frac{400}{500}\right)}_{\text{Denominator: }-22.3\%} = +18.2\% \;\;(\approx +20\% \text{ illusion!})`}
                    display
                  />
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--danger">
                  <span style={{ fontSize: '0.84rem' }}>
                    <strong>Forensic Verdict:</strong> Treatment lost <strong>$1,000 (-4%)</strong> in
                    real revenue because 100 low-basket users dropped out before checkout. Conditioning
                    the denominator on <em>Users Reaching Checkout</em> shrank{' '}
                    <MathFormula tex="D_T" /> by 20%, manufacturing a fake <strong>+20%</strong> gain!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the algebraic decomposition in Step 2: any change in a ratio metric{' '}
                <MathFormula tex="N/D" /> equals numerator change minus denominator change. Whenever a
                ratio improves, your very first sanity check as a data scientist is:{' '}
                <em>did the numerator go up, or did the denominator shrink?</em>
              </p>
              <p>
                Even when teams intentionally inspect conditional metrics like{' '}
                <em>Average Order Value (AOV) among buyers</em>, it must be strictly labeled{' '}
                <strong>diagnostic</strong> and never replace <em>Revenue per Assigned User</em> as the
                OEC.
              </p>
            </>
          ),
        },
        {
          id: 'sql-denominator-audit-check',
          title: 'SQL Denominator Audit & Final Check',
          subtitle: 'Replacing inner-join survivor queries with cohort-anchored SQL',
          tag: 'Internals & Check',
          takeaway:
            'Inner joins and post-treatment WHERE filters are the leading SQL source of survivorship bias.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Cohort-Anchored Retention vs. Broken Survivor Query"
                filename="denominator_audit.sql"
                language="sql"
                code={`-- BAD: Drops users with 0 post-signup activity (Survivor Bias!)
SELECT cohort_month, AVG(spend_90d) AS biased_arpu
FROM users u
INNER JOIN orders o ON o.user_id = u.user_id
GROUP BY cohort_month;

-- GOOD: Anchors denominator on Day-0 enrolled cohort via LEFT JOIN
SELECT
  u.cohort_month,
  COUNT(DISTINCT u.user_id)                           AS cohort_size,
  COALESCE(SUM(o.amount), 0) / COUNT(DISTINCT u.user_id) AS true_cohort_arpu
FROM users u
LEFT JOIN orders o
  ON o.user_id = u.user_id
 AND o.ordered_at >= u.signup_at
 AND o.ordered_at <  u.signup_at + INTERVAL '90 days'
GROUP BY u.cohort_month;`}
                steps={[
                  {
                    title: 'Spotting the INNER JOIN trap',
                    lines: [1, 5],
                    tag: 'Bug',
                    explanation:
                      'INNER JOIN orders silently drops every user who never bought anything, AND duplicates users with multiple orders if you take AVG(spend_90d) carelessly.',
                  },
                  {
                    title: 'Anchoring with LEFT JOIN + fixed horizon',
                    lines: [7, 16],
                    tag: 'Invariant',
                    explanation:
                      'Every Day-0 signup stays in COUNT(DISTINCT u.user_id), zero-order users contribute $0 via COALESCE, and the fixed 90-day window prevents older cohorts from looking better purely due to longer follow-up.',
                  },
                ]}
              />

              <CheckQuestion
                prompt="A mobile game studio measures 'Average Session Length' by running SELECT AVG(duration_min) FROM sessions WHERE ended_at IS NOT NULL. When the app starts crashing mid-session in a new release (leaving ended_at NULL on crashed sessions), what happens to the reported metric?"
                options={[
                  {
                    id: 'a',
                    label: 'It artificially INCREASES or stays high because crashed sessions are excluded by WHERE ended_at IS NOT NULL (survivorship bias)',
                  },
                  { id: 'b', label: 'It drops sharply to zero' },
                  { id: 'c', label: 'It stays unbiased because crashes happen under MCAR' },
                  { id: 'd', label: 'It switches from MAR to MCAR automatically' },
                ]}
                correctId="a"
                explanation="Filtering WHERE ended_at IS NOT NULL drops crashed sessions—and longer or crash-prone sessions that never wrote an end heartbeat vanish from the query. Especially if crashes occur early or on problematic devices/flows, excluding incomplete sessions hides failures and inflates the apparent average session quality of surviving sessions."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the third bug fixed in the good SQL above: <strong>observation window bias</strong>.
                Without <code>o.ordered_at &lt; u.signup_at + INTERVAL &apos;90 days&apos;</code>,
                January cohorts have 12 months to accumulate spend while November cohorts only have 1
                month—making it look like product quality collapsed over the year!
              </p>
              <p>
                Always combine three checks on every cohort query: (1) <code>LEFT JOIN</code> from the
                entry table, (2) equal follow-up horizon per cohort, and (3) exclude immature cohorts
                that haven&apos;t yet finished the 90-day window.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
