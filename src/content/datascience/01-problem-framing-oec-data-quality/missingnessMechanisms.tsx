import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';

function MissingnessDagsSvg() {
  return (
    <svg
      viewBox="0 0 820 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Causal diagrams comparing MCAR, MAR, and MNAR missingness mechanisms"
    >
      <defs>
        <marker id="missArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
        <marker id="missArrowDanger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* MCAR */}
      <rect x="14" y="10" width="252" height="208" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="140" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        1. MCAR (Missing Completely at Random)
      </text>
      <rect x="36" y="56" width="84" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="78" y="77" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
        X_obs (Tier)
      </text>
      <rect x="160" y="56" width="84" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="202" y="77" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
        Y (Spend)
      </text>
      <rect x="98" y="132" width="84" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="140" y="153" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        R (Observed?)
      </text>
      <text x="140" y="114" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        No arrows into R!
      </text>
      <text x="140" y="190" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        P(R=1 | X_obs, Y) = P(R=1)
      </text>
      <text x="140" y="206" textAnchor="middle" fontSize="8.6" fill="var(--ok)">
        Complete-case mean is unbiased
      </text>

      {/* MAR */}
      <rect x="284" y="10" width="252" height="208" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="410" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        2. MAR (Missing at Random)
      </text>
      <rect x="306" y="56" width="84" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="348" y="77" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
        X_obs (Tier)
      </text>
      <rect x="430" y="56" width="84" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="472" y="77" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
        Y (Spend)
      </text>
      <rect x="368" y="132" width="84" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="410" y="153" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        R (Observed?)
      </text>
      <line x1="348" y1="90" x2="395" y2="130" stroke="var(--text-secondary)" strokeWidth="1.6" markerEnd="url(#missArrow)" />
      <line x1="390" y1="73" x2="426" y2="73" stroke="var(--text-secondary)" strokeWidth="1.3" strokeDasharray="3 2" markerEnd="url(#missArrow)" />
      <text x="410" y="190" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        P(R=1 | X_obs, Y) = P(R=1 | X_obs)
      </text>
      <text x="410" y="206" textAnchor="middle" fontSize="8.6" fill="var(--accent)">
        Recoverable via IPW / MICE on X_obs
      </text>

      {/* MNAR */}
      <rect x="554" y="10" width="252" height="208" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="680" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        3. MNAR (Missing Not at Random)
      </text>
      <rect x="576" y="56" width="84" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="618" y="77" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
        X_obs (Tier)
      </text>
      <rect x="700" y="56" width="84" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="742" y="77" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)">
        Y (Spend)
      </text>
      <rect x="638" y="132" width="84" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="680" y="153" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        R (Observed?)
      </text>
      <line x1="618" y1="90" x2="665" y2="130" stroke="var(--text-secondary)" strokeWidth="1.4" markerEnd="url(#missArrow)" />
      <line x1="742" y1="90" x2="695" y2="130" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#missArrowDanger)" />
      <text x="680" y="190" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        P(R=1 | X_obs, Y) depends on Y!
      </text>
      <text x="680" y="206" textAnchor="middle" fontSize="8.6" fill="var(--danger)">
        Unidentifiable without external model
      </text>
    </svg>
  );
}

export const missingnessMechanismsTopic: Topic = {
  id: 'missingness-mechanisms',
  number: '1.2',
  title: 'Missingness Mechanisms: MCAR, MAR & MNAR',
  summary:
    'Rubin’s missingness taxonomy, causal diagrams, concrete small-table calculations proving why naive imputation fails, and IPW / sensitivity analysis.',
  status: 'ready',
  sections: [
    {
      id: 'mcar-mar-mnar-taxonomy',
      number: '1.2.1',
      title: 'The Missingness Taxonomy: MCAR, MAR, and MNAR',
      depth: 'concept',
      summary:
        'Vocabulary primer, causal arrows into the missingness indicator R, and step-by-step worked numerical examples.',
      terms: ['MCAR', 'MAR', 'MNAR', 'Missingness Indicator R', 'Complete-Case Analysis'],
      slides: [
        {
          id: 'missingness-vocab-primer',
          title: 'Why Dropping NULLs Silently Corrupts Estimates',
          subtitle: 'Rubin’s three missingness mechanisms defined cleanly in plain English',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'You can never verify MAR vs. MNAR from the observed data alone—you must reason about how data was logged.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Motivating Scenario:</strong> You survey or log monthly spend{' '}
                  <MathFormula tex="Y" /> across 6,000 users, but 33% of rows have{' '}
                  <code>spend = NULL</code>. Define a binary flag <MathFormula tex="R = 1" /> if
                  spend is observed and <MathFormula tex="R = 0" /> if missing. If you just run{' '}
                  <code>AVG(spend)</code>, SQL silently drops every <MathFormula tex="R = 0" /> row
                  (<strong>Complete-Case Analysis</strong>). When is that safe?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">MCAR</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Missing Completely at Random:</strong> Missingness is pure coin-flip
                      noise unrelated to both observed features <MathFormula tex="X_{\text{obs}}" />{' '}
                      and the missing value <MathFormula tex="Y" /> (e.g., 10% random telemetry packet
                      loss).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">MAR</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Missing at Random:</strong> Conditional on <em>observed</em> features{' '}
                      <MathFormula tex="X_{\text{obs}}" /> (e.g., older Android app version),
                      missingness no longer depends on the hidden value <MathFormula tex="Y" />.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">MNAR</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Missing Not at Random:</strong> Missingness depends directly on the
                      unobserved value <MathFormula tex="Y" /> itself (e.g., high earners refuse to
                      disclose income, or frustrated users close the app before the survey loads).
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Do Not Let the Name MAR Fool You!">
                  &ldquo;Missing at Random&rdquo; (MAR) does <em>not</em> mean uniformly random—that
                  is MCAR! MAR means &ldquo;random <em>after conditioning on</em> what we already
                  observed.&rdquo; Under MAR, dropping NULLs is biased, but reweighting or imputing
                  with <MathFormula tex="X_{\text{obs}}" /> fixes it.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Donald Rubin (1976) formalized missing data by treating the missingness mask{' '}
                <MathFormula tex="R \in \{0, 1\}" /> as a random variable generated by your product,
                device SDK, or survey UI.
              </p>
              <p>
                Think of the three mechanisms as a ladder of difficulty: under <strong>MCAR</strong>,
                the observed subset is a smaller mini-copy of the whole population. Under{' '}
                <strong>MAR</strong>, the observed subset is skewed across known segments (like iOS vs.
                older Android), so we can rebalance it. Under <strong>MNAR</strong>, the missing values
                differ systematically <em>even within identical observed segments</em>—so no generic
                imputer can deduce the gap without domain assumptions.
              </p>
            </>
          ),
        },
        {
          id: 'missingness-dag-visual',
          title: 'Causal Arrows Into Missingness R',
          subtitle: 'Reading MCAR, MAR, and MNAR directly off the causal graph',
          tag: 'Visual Model',
          takeaway:
            'Only an arrow from unobserved Y directly into R breaks statistical identifiability.',
          visual: <MissingnessDagsSvg />,
          notes: (
            <>
              <p>
                Compare the arrows pointing into the indicator node <strong>R (Observed?)</strong>{' '}
                across the three panels:
              </p>
              <ul>
                <li>
                  <strong>MCAR (left):</strong> Zero arrows enter <code>R</code>. Whether spend is
                  logged is independent of both user tier and spend.
                </li>
                <li>
                  <strong>MAR (center):</strong> Only observed <code>X_obs (Tier)</code> points into{' '}
                  <code>R</code>. Even though <code>Tier</code> also correlates with{' '}
                  <code>Spend</code> (dashed arrow), blocking/conditioning on <code>Tier</code>{' '}
                  separates <code>R</code> from <code>Spend</code>.
                </li>
                <li>
                  <strong>MNAR (right):</strong> A red arrow goes directly from{' '}
                  <code>Y (Spend)</code> into <code>R</code>. Because <code>Y</code> itself is
                  missing whenever <code>R=0</code>, we cannot learn that red arrow from the observed
                  rows alone.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'missingness-worked-table',
          title: 'Worked Example: Same 6 Users Under MCAR, MAR & MNAR',
          subtitle: 'Computing complete-case bias step by step by hand',
          tag: 'Worked Table',
          fragments: 2,
          takeaway:
            'Under MAR, complete-case overestimates the true mean ($46.7 vs $40) because one observed stratum was thinned out.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  Ground Truth Population (N = 6 Users, True Mean Spend = $40.00)
                </div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Observed Tier (X_obs)</th>
                      <th>True Spend Y</th>
                      <th>MCAR (R)</th>
                      <th>MAR (R)</th>
                      <th>MNAR (R)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">u1</td>
                      <td>Pro</td>
                      <td className="mono">$60</td>
                      <td className="mono">1 ($60)</td>
                      <td className="mono">1 ($60)</td>
                      <td className="mono">1 ($60)</td>
                    </tr>
                    <tr>
                      <td className="mono">u2</td>
                      <td>Pro</td>
                      <td className="mono">$60</td>
                      <td className="mono" style={{ color: 'var(--text-muted)' }}>0 (NULL)</td>
                      <td className="mono">1 ($60)</td>
                      <td className="mono">1 ($60)</td>
                    </tr>
                    <tr>
                      <td className="mono">u3</td>
                      <td>Pro</td>
                      <td className="mono">$60</td>
                      <td className="mono">1 ($60)</td>
                      <td className="mono">1 ($60)</td>
                      <td className="mono">1 ($60)</td>
                    </tr>
                    <tr>
                      <td className="mono">u4</td>
                      <td>Free</td>
                      <td className="mono">$20</td>
                      <td className="mono">1 ($20)</td>
                      <td className="mono" style={{ color: 'var(--text-muted)' }}>0 (NULL)</td>
                      <td className="mono">1 ($30)*</td>
                    </tr>
                    <tr>
                      <td className="mono">u5</td>
                      <td>Free</td>
                      <td className="mono">$20</td>
                      <td className="mono" style={{ color: 'var(--text-muted)' }}>0 (NULL)</td>
                      <td className="mono" style={{ color: 'var(--text-muted)' }}>0 (NULL)</td>
                      <td className="mono" style={{ color: 'var(--text-muted)' }}>0 ($10)*</td>
                    </tr>
                    <tr>
                      <td className="mono">u6</td>
                      <td>Free</td>
                      <td className="mono">$20</td>
                      <td className="mono">1 ($20)</td>
                      <td className="mono">1 ($20)</td>
                      <td className="mono" style={{ color: 'var(--text-muted)' }}>0 ($20)*</td>
                    </tr>
                  </tbody>
                </table>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                  *In MNAR column, Free users have true values $30, $10, $20 (still mean $20), and the
                  two lowest ($10, $20) go missing!
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Hand-Calculated Complete-Case Averages</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>MCAR Complete-Case Mean (u1, u3, u4, u6):</span>
                      <span className="mono" style={{ color: 'var(--ok)' }}>
                        (60 + 60 + 20 + 20) / 4 = $40.00 (Bias: $0.00)
                      </span>
                    </div>
                    <div className="kv-row">
                      <span>MAR Complete-Case Mean (u1, u2, u3, u6):</span>
                      <span className="mono" style={{ color: 'var(--warn)' }}>
                        (60 + 60 + 60 + 20) / 4 = $50.00 (Bias: +$10.00!)
                      </span>
                    </div>
                    <div className="kv-row">
                      <span>MNAR Complete-Case Mean (u1, u2, u3, u4=$30):</span>
                      <span className="mono" style={{ color: 'var(--danger)' }}>
                        (60 + 60 + 60 + 30) / 4 = $52.50 (Bias: +$12.50!)
                      </span>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.83rem' }}>
                    <strong>Key Difference Between MAR and MNAR:</strong> Under MAR, the single
                    observed Free user (<code>u6 = $20</code>) still matches the true Free-tier mean
                    ($20), so reweighting Free by <code>3×</code> recovers <code>(180 + 60)/6 = $40</code>.
                    Under MNAR, the sole observed Free user (<code>u4 = $30</code>) is skewed above the
                    missing Free users ($10, $20), so even reweighting Free by <code>3×</code> gives{' '}
                    <code>(180 + 90)/6 = $45</code>—still biased!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Work through those three columns slowly—this 6-user table makes the difference between
                MCAR, MAR, and MNAR unforgettable.
              </p>
              <p>
                Under <strong>MCAR</strong>, 1 of 3 Pro users and 1 of 3 Free users dropped out, so
                Pro-to-Free proportions stay 50/50 and complete-case returns the exact truth ($40.00).
                Under <strong>MAR</strong>, an older Android bug hit Free-tier users harder (2 of 3
                missing), inflating Pro&apos;s share from 50% to 75% of observed rows and pushing the
                naive mean to $50.00. Under <strong>MNAR</strong>, even <em>within</em> the Free tier,
                the lowest spenders opted out—so neither naive averaging nor tier reweighting recovers
                $40.00.
              </p>
            </>
          ),
        },
        {
          id: 'rubin-factorization-check',
          title: 'Formal Factorization & Diagnostic Check',
          subtitle: 'Rubin likelihood factorization and identifying mechanisms in practice',
          tag: 'Theory & Check',
          takeaway:
            'Under MAR, the missingness model separates cleanly from the outcome likelihood.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Rubin Likelihood Factorization</div>
                <div className="derivation-math">
                  <MathFormula
                    tex={String.raw`P(Y_{\text{obs}}, R \mid X_{\text{obs}}; \theta, \psi) = \int P(Y_{\text{obs}}, Y_{\text{mis}} \mid X_{\text{obs}}; \theta) \; P(R \mid X_{\text{obs}}, Y_{\text{obs}}, Y_{\text{mis}}; \psi) \, dY_{\text{mis}}`}
                    display
                  />
                </div>
                <p style={{ margin: '0.45rem 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Here <MathFormula tex="\theta" /> parameterizes the data distribution and{' '}
                  <MathFormula tex="\psi" /> parameterizes the missingness mechanism. Under{' '}
                  <strong>MAR</strong>, <MathFormula tex="P(R \mid X_{\text{obs}}, Y_{\text{obs}}, Y_{\text{mis}}; \psi) = P(R \mid X_{\text{obs}}, Y_{\text{obs}}; \psi)" />,
                  so the missingness term pulls completely outside the integral—meaning likelihood-based
                  models and multiple imputation ignore <MathFormula tex="\psi" /> without bias (given
                  distinct parameters).
                </p>
              </div>

              <CheckQuestion
                prompt="An e-commerce checkout log drops transaction_value for 30% of orders, and engineering finds this only happens on Safari 16 browsers (which have the same spend distribution as Chrome within each user country). Which mechanism applies, and what happens to a naive global mean?"
                options={[
                  {
                    id: 'a',
                    label: 'MNAR; global mean is biased and cannot be repaired using browser/country',
                  },
                  {
                    id: 'b',
                    label: 'MCAR; global mean is unbiased because browser bugs are unrelated to purchases',
                  },
                  {
                    id: 'c',
                    label: 'MAR; global mean is biased if Safari 16 users skew toward wealthier countries, but IPW/imputation conditioning on browser & country recovers the unbiased mean',
                  },
                  {
                    id: 'd',
                    label: 'MAR; mean-imputing missing rows with the global observed average fixes variance and bias',
                  },
                ]}
                correctId="c"
                explanation="Because missingness is caused by an observed variable (browser = Safari 16) that correlates with country/wealth, the global observed pool under-represents wealthy countries—biasing the complete-case mean (not MCAR). Conditioning on browser and country makes missingness independent of spend, so MAR holds and IPW/MICE recovers the unbiased mean. Mean imputation (D) leaves bias and artificially shrinks variance."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Option D in the check question is such a classic production bug: replacing{' '}
                <code>NULL</code> values with the overall observed mean (<strong>unconditional mean
                imputation</strong>) preserves the biased sample mean and collapses the standard
                deviation by piling 30% of your points onto a single constant!
              </p>
              <p>
                In real pipelines, always log metadata about <em>how</em> a value failed to arrive
                (device OS, app version, timeout code, survey page seen). Turning an unknown failure
                into an observed covariate <MathFormula tex="X_{\text{obs}}" /> is how teams convert
                dangerous MNAR problems into tractable MAR problems.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'imputation-ipw-mnar-sensitivity',
      number: '1.3',
      title: 'Imputation, Inverse Probability Weighting & MNAR Sensitivity',
      depth: 'internals',
      summary:
        'Why single mean imputation fails, how IPW and MICE work under MAR, Python implementation, and delta-adjusted MNAR sensitivity bounds.',
      terms: ['IPW', 'MICE', 'Propensity of Observation', 'Pattern-Mixture Model', 'Tipping-Point Analysis'],
      slides: [
        {
          id: 'ipw-vs-mice-mechanism',
          title: 'Fixing MAR: IPW Reweighting vs. MICE Imputation',
          subtitle: 'Two complementary engines—weighting observed rows vs. predicting missing values',
          tag: 'Mechanism',
          fragments: 2,
          takeaway:
            'IPW models the observation probability P(R=1|X); MICE models the outcome P(Y|X). Doubly robust estimators combine both.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">Approach 1: Inverse Probability Weighting (IPW)</div>
                  <MathFormula
                    tex={String.raw`\hat{\mu}_{\text{IPW}} = \frac{1}{N}\sum_{i=1}^{N} \frac{R_i \cdot Y_i}{\hat{\pi}(X_i)}, \quad \hat{\pi}(X_i) = \hat{P}(R_i=1 \mid X_i)`}
                    display
                  />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    If Free-tier users are only observed <MathFormula tex="1/3" /> of the time (
                    <MathFormula tex="\hat{\pi}=0.333" />), each observed Free user gets weight{' '}
                    <MathFormula tex="1 / 0.333 = 3" /> so they represent their missing peers.
                  </p>
                </div>

                <div className="panel-box">
                  <div className="panel-box-title">Approach 2: Multiple Imputation (MICE)</div>
                  <MathFormula
                    tex={String.raw`Y_i^{(m)} \sim \hat{P}(Y \mid X_i) \quad (m = 1, \dots, M)`}
                    display
                  />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Chained equations iteratively draw <strong>stochastic</strong> (not deterministic!)
                    imputations across <MathFormula tex="M=5\text{–}20" /> completed datasets and pool
                    variance via <strong>Rubin&apos;s Rules</strong> so uncertainty from missingness is
                    not erased.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Worked IPW Check on the MAR Table (N = 6)</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Pro stratum: 3/3 observed &rarr; <MathFormula tex="\hat{\pi}(\text{Pro}) = 1.0" />, weight = 1.0 each:</span>
                      <span className="mono">1.0·(60 + 60 + 60) = 180</span>
                    </div>
                    <div className="kv-row">
                      <span>Free stratum: 1/3 observed (u6 = $20) &rarr; <MathFormula tex="\hat{\pi}(\text{Free}) = 1/3" />, weight = 3.0:</span>
                      <span className="mono">3.0·(20) = 60</span>
                    </div>
                    <div className="kv-row">
                      <span>IPW Mean Estimate (180 + 60) / 6:</span>
                      <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>$40.00 (Exact Truth!)</span>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Positivity Violation (Extreme Weights)">
                  If <MathFormula tex="\hat{\pi}(X_i) \approx 0.01" /> in some stratum, weight{' '}
                  <MathFormula tex="1/0.01 = 100" /> lets a single noisy user dominate the entire
                  estimate. Always inspect propensity overlap and clip/stabilize weights or combine with
                  outcome regression (AIPW).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why both IPW and MICE are vastly superior to single mean imputation: IPW leaves
                missing values untouched and inflates the weight of under-represented observed rows,
                while MICE draws <em>multiple</em> plausible values (including residual noise) and pools
                within-imputation and between-imputation variance using Rubin&apos;s formula:{' '}
                <MathFormula tex="T = \bar{U} + (1 + 1/M)B" />.
              </p>
              <p>
                In tree-based ML pipelines, keeping missingness informative by passing explicit{' '}
                <code>is_missing</code> indicator flags alongside imputed values helps prediction, but
                for <strong>explanatory inference</strong> (estimating a population mean or regression
                slope), IPW or MICE is required.
              </p>
            </>
          ),
        },
        {
          id: 'mnar-python-sensitivity',
          title: 'Python Pipeline: MAR IPW & MNAR Delta-Adjusted Sensitivity Bounds',
          subtitle: 'Tipping-point sensitivity analysis when MNAR cannot be ruled out',
          tag: 'Code & SOTA',
          takeaway:
            'When MNAR is plausible, report a tipping-point curve across delta shifts instead of a single fragile point estimate.',
          visual: (
            <CodeWalkthrough
              title="IPW Under MAR + Pattern-Mixture Sensitivity Check for MNAR"
              filename="missing_sensitivity.py"
              language="python"
              code={`import numpy as np
from sklearn.linear_model import LogisticRegression

def estimate_mean_with_sensitivity(X_obs, y, r_obs, deltas=(0.0, -5.0, -15.0)):
    # 1. Fit observation propensity pi(x) = P(R=1 | X_obs)
    prop_model = LogisticRegression().fit(X_obs, r_obs)
    pi = np.clip(prop_model.predict_proba(X_obs)[:, 1], 0.05, 1.0)

    # 2. MAR Horvitz-Thompson / Hajek IPW mean (for R=1 rows)
    w = r_obs / pi
    mu_mar_ipw = np.sum(w * np.nan_to_num(y)) / np.sum(w)

    # 3. MNAR Pattern-Mixture Tipping-Point Bounds:
    #    Assume missing rows differ from MAR prediction by delta
    p_obs = r_obs.mean()
    bounds = {d: mu_mar_ipw + (1.0 - p_obs) * d for d in deltas}
    return mu_mar_ipw, bounds`}
              steps={[
                {
                  title: 'Model observation propensity',
                  lines: [5, 7],
                  tag: 'MAR Propensity',
                  explanation:
                    'LogisticRegression predicts P(R=1 | X_obs). Clipping at 0.05 prevents a single near-zero propensity row from blowing up variance.',
                },
                {
                  title: 'Compute Hajek IPW mean',
                  lines: [9, 11],
                  tag: 'Reweighting',
                  explanation:
                    'Dividing by np.sum(w) (Hajek normalization) stabilizes finite-sample variance compared to dividing by fixed N.',
                },
                {
                  title: 'Sweep MNAR delta shifts',
                  lines: [13, 17],
                  tag: 'Sensitivity',
                  explanation:
                    'Delta = 0 recovers MAR. Negative deltas (e.g., missing spenders spend $5 or $15 less than MAR predicts) reveal how large MNAR bias would need to be to overturn a decision.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Regulators (like the FDA in clinical trials) and Staff experimenters use{' '}
                <strong>tipping-point sensitivity analysis</strong> whenever MNAR is plausible. Instead
                of claiming &ldquo;the true lift is +$4.20,&rdquo; you state:{' '}
                <em>
                  &ldquo;Under MAR, lift is +$4.20; the missing treatment users would have to spend
                  $18 less than comparable observed users (an extreme MNAR shift) to flip the decision
                  to negative.&rdquo;
                </em>
              </p>
              <p>
                That reframes an unidentifiable philosophical argument into a crisp quantitative risk
                boundary that executives can decide on.
              </p>
            </>
          ),
        },
        {
          id: 'missingness-check-slide',
          title: 'Synthesis Check: Choosing the Right Missing-Data Repair',
          subtitle: 'Verify when IPW works and when MNAR breaks it',
          tag: 'Retrieval Check',
          takeaway:
            'Always audit why rows are missing before choosing complete-case, IPW/MICE, or MNAR sensitivity bounds.',
          visual: (
            <CheckQuestion
              prompt="You are estimating average annual income from an optional user profile field. 70% of users leave it blank, and user research shows low-income users skip it far more often even within the same age, country, and device tier. Which statement is true?"
              options={[
                {
                  id: 'a',
                  label: 'MICE using age, country, and device will recover the unbiased population mean',
                },
                {
                  id: 'b',
                  label: 'IPW on age and country guarantees zero bias because 30% observed is a large sample',
                },
                {
                  id: 'c',
                  label: 'Single median imputation preserves the true distribution variance',
                },
                {
                  id: 'd',
                  label: 'Missingness is MNAR because it depends on income itself even within observed strata; you need external validation or delta-adjusted sensitivity bounds',
                },
              ]}
              correctId="d"
              explanation="Because the propensity to report depends on income itself even after conditioning on all observed covariates (age, country, device), this is MNAR. Neither MICE nor IPW on observed features can remove within-stratum bias; only external auxiliary data or sensitivity/tipping-point bounds address it."
            />
          ),
          notes: (
            <>
              <p>
                Large sample size does <strong>not</strong> cure bias—it only shrinks standard errors
                around the <em>wrong</em> number (the &ldquo;Big Data Paradox,&rdquo; Meng 2018)! Having
                10 million observed rows under MNAR just gives you a tighter confidence interval centered
                far from the truth.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
