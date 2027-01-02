import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function TypeSMAndDeltaSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Gelman-Carlin Type S and Type M errors under low statistical power"
    >
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="207" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        A. Low Power (12%): Why "Significant" Wins Lie
      </text>
      <text x="207" y="49" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        True lift D = +0.5 pp, SE = 1.0 pp, rejection cutoff = ±1.96 pp
      </text>

      {/* Center line & thresholds */}
      <line x1="40" y1="150" x2="374" y2="150" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="115" y1="70" x2="115" y2="158" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="4 3" />
      <line x1="295" y1="70" x2="295" y2="158" stroke="var(--ok)" strokeWidth="1.4" strokeDasharray="4 3" />
      <line x1="227" y1="70" x2="227" y2="158" stroke="var(--accent)" strokeWidth="1.4" />

      {/* Bell-like curve centered at x=227 */}
      <path
        d="M 55 150 Q 115 142 155 102 Q 200 58 227 58 Q 254 58 299 102 Q 339 142 370 150"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.2"
      />
      <text x="227" y="172" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        True D = +0.5
      </text>
      <text x="90" y="172" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">
        Type S (&lt; -1.96)
      </text>
      <text x="330" y="172" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">
        Type M (&gt; +1.96)
      </text>
      <text x="207" y="194" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Any p &lt; 0.05 crossing ±1.96 is &ge;3.9x larger than true +0.5!
      </text>

      {/* Right: Ratio Metric Clustering */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="613" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        B. Ratio Metrics: Why Event-Level Variance Fails
      </text>
      <text x="613" y="49" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        CTR = Sum(Clicks_i) / Sum(Views_i) across users i = 1..n
      </text>

      <rect x="440" y="68" width="160" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="520" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--warn)">
        Naive Binomial SE
      </text>
      <text x="520" y="105" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Treats views as i.i.d.
      </text>
      <text x="520" y="119" textAnchor="middle" fontSize="8.6" fill="var(--danger)">
        Underestimates SE!
      </text>

      <rect x="626" y="68" width="160" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="706" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Delta Method SE
      </text>
      <text x="706" y="105" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Aggregates (Y_i, X_i) per user
      </text>
      <text x="706" y="119" textAnchor="middle" fontSize="8.6" fill="var(--ok)">
        Includes Cov(Y_i, X_i)
      </text>

      <rect x="440" y="140" width="346" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="613" y="160" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Var(Y_bar / X_bar) ≈ (1/n μ_X²) [Var(Y) - 2R·Cov(Y,X) + R²·Var(X)]
      </text>
      <text x="613" y="179" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Single SQL pass over user_id sums gives exact asymptotic SE!
      </text>
    </svg>
  );
}

export const errorsPowerRatioTopic: Topic = {
  id: 'errors-power-mde-and-ratio-metrics',
  number: '3.1',
  title: 'Power, Type S/M Errors & Delta Method Ratio Variance',
  summary:
    'Type I/II errors, Gelman–Carlin Type S (sign) and Type M (magnitude) exaggeration in underpowered tests, MDE sizing math, and Delta Method variance for ratio metrics.',
  status: 'ready',
  sections: [
    {
      id: 'power-mde-type-sm',
      number: '3.1.1',
      title: 'Type I/II, MDE Sizing & Gelman–Carlin Type S/M Errors',
      depth: 'concept',
      summary:
        'Why underpowered tests inflate reported effect sizes via winner’s curse, and hand-worked MDE sample-size math.',
      terms: ['Type I Error (alpha)', 'Type II Error (beta)', 'Statistical Power', 'MDE', 'Type S Error', 'Type M Error'],
      slides: [
        {
          id: 'power-type-sm-primer',
          title: 'Beyond False Positives: Why Underpowered Wins Are Misleading',
          subtitle: 'Type I, Type II, MDE, Type S, and Type M defined cleanly',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'In an underpowered test, any result that clears p < 0.05 is almost guaranteed to be massively exaggerated (Type M) or even the wrong sign (Type S).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Motivating Puzzle:</strong> You run a small A/B test with only 15% power to
                  detect realistic 0.5% lifts. Surprisingly, it comes back statistically significant
                  (<MathFormula tex="p = 0.03" />) with a huge <strong>+2.4%</strong> conversion gain!
                  Why should a Staff data scientist distrust that +2.4% forecast?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Classical Errors &amp; Power</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Type I (<MathFormula tex="\alpha" />):</strong> Rejecting a true null
                      (false alarm, typically 5%).
                      <br />
                      <strong>Type II (<MathFormula tex="\beta" />):</strong> Missing a real effect
                      (false negative, typically 20%).
                      <br />
                      <strong>Power (<MathFormula tex="1 - \beta" />):</strong> Probability of
                      detecting a real effect of size MDE (typically 80%).
                      <br />
                      <strong>MDE:</strong> Minimum Detectable Effect—smallest lift your sample size
                      can reliably catch.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Gelman–Carlin (2014) Type S &amp; Type M</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Type S (Sign Error):</strong> Conditional on hitting{' '}
                      <MathFormula tex="p < \alpha" />, probability the estimated sign is{' '}
                      <em>opposite</em> the true effect!
                      <br />
                      <strong>Type M (Magnitude / Exaggeration Ratio):</strong> Conditional on{' '}
                      <MathFormula tex="p < \alpha" />, expected ratio{' '}
                      <MathFormula tex="\mathbb{E}[|\hat{\Delta}| / |\Delta_{\text{true}}|]" />—often
                      3&times; to 10&times; under low power!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Intuition: The Significance Filter</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    To clear <MathFormula tex="|Z| > 1.96" /> when <MathFormula tex="\text{SE} = 1.0\%" />,
                    your estimate MUST exceed <MathFormula tex="1.96\%" />! If true lift is{' '}
                    <MathFormula tex="+0.5\%" />, only draws with huge lucky positive noise (or huge
                    unlucky negative noise below <MathFormula tex="-1.96\%" />) survive publication or
                    launch review.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Andrew Gelman and John Carlin (2014) reframed sample-size planning around a practical
                question: instead of asking &ldquo;is the null hypothesis literally zero?&rdquo;, ask{' '}
                <em>
                  &ldquo;if my experiment turns out significant at p &lt; 0.05, how wrong might my sign
                  and effect size be?&rdquo;
                </em>
              </p>
              <p>
                When a startup celebrates a +4% revenue win from a 10%-power experiment, they project
                +$4M/year to the board—only to discover in post-launch holdouts that true lift was +0.4%
                (a 10&times; Type M exaggeration). Pre-registering sample size via MDE prevents this
                winner&apos;s curse.
              </p>
            </>
          ),
        },
        {
          id: 'type-sm-and-delta-svg',
          title: 'Visualizing Type S/M Exaggeration & Ratio Clustering',
          subtitle: 'How significance thresholds create bias and why ratio metrics cluster by user',
          tag: 'Visual Model',
          takeaway:
            'Low power turns random noise into exaggerated launches; event-level variance turns correlated user clicks into fake p-values.',
          visual: <TypeSMAndDeltaSvg />,
          notes: (
            <>
              <p>
                Panel A illustrates why low power is so dangerous: the bell curve of{' '}
                <MathFormula tex="\hat{\Delta}" /> is wide (<MathFormula tex="\text{SE}=1.0" />) around a
                small true lift (<MathFormula tex="+0.5" />). Notice that a significant tail even exists on
                the far left below <MathFormula tex="-1.96" />—that is Type S error!
              </p>
              <p>
                Panel B previews the second half of this topic: why computing{' '}
                <MathFormula tex="\text{SE}(\text{CTR})" /> as if every pageview were an independent
                coin flip breaks whenever users generate multiple pageviews.
              </p>
            </>
          ),
        },
        {
          id: 'mde-worked-derivation',
          title: 'Sample Size & MDE Math Worked Step-by-Step',
          subtitle: 'Sizing a two-arm conversion test by hand from scratch',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'Required sample size per arm scales as 16·σ² / MDE² at α=0.05 and 80% power—halving MDE demands 4x the users!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Two-Arm Sample Size Formula & Rule of 16"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Z-score sum for separation between H0 and H1',
                    tex: String.raw`\text{MDE} = (z_{1-\alpha/2} + z_{1-\beta}) \cdot \sqrt{\frac{2\sigma^2}{n}}`,
                    note: 'For two equal arms of size n each, variance of difference is 2σ² / n.',
                  },
                  {
                    label: 'Solve for per-arm sample size n',
                    tex: String.raw`n = \frac{2\,(z_{1-\alpha/2} + z_{1-\beta})^2\,\sigma^2}{\text{MDE}^2}`,
                    note: 'At α=0.05 (z=1.96) and 80% power (z=0.842), 2·(1.96+0.842)² = 2·(2.802)² ≈ 15.7 ≈ 16.',
                  },
                  {
                    label: 'Worked Example: p = 0.10 baseline, detect +1.0 pp (0.01)',
                    tex: String.raw`\sigma^2 = p(1-p) = 0.10(0.90) = 0.09 \implies n \approx \frac{16 \times 0.09}{0.01^2} = \frac{1.44}{0.0001} = 14{,}400\text{ / arm}`,
                    note: 'Total experiment size across both arms = 28,800 users.',
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Quick Sensitivity Check (Rule of 16)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Want to detect <strong>+0.5 pp</strong> (half the MDE above)? Because{' '}
                    <MathFormula tex="\text{MDE}^2" /> sits in the denominator, you need{' '}
                    <MathFormula tex="2^2 = 4\times" /> the users:{' '}
                    <span className="mono">57,600 / arm</span> (115,200 total)!
                  </p>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Never Compute Post-Hoc Observed Power">
                  Once an experiment finishes, &ldquo;observed power&rdquo; plugged in with{' '}
                  <MathFormula tex="\hat{\Delta}" /> is just a 1-to-1 transform of the p-value and adds
                  zero new information. Always evaluate power using your <strong>pre-specified MDE</strong>{' '}
                  (practical business threshold).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The <strong>Rule of 16</strong> (<MathFormula tex="n \approx 16 \sigma^2 / \text{MDE}^2" />
                ) is one of the highest-leverage mental formulas in data science. In 10 seconds during a
                product review, you can tell a PM whether a requested 0.2% lift test is feasible inside a
                2-week traffic window or will need 8 months.
              </p>
            </>
          ),
        },
        {
          id: 'power-type-sm-check',
          title: 'Retrieval Check: Power & Type S/M Trade-Offs',
          subtitle: 'Testing your intuition on non-centrality and variance scaling',
          tag: 'Retrieval Check',
          takeaway:
            'Cutting variance in half via CUPED or Winsorization cuts required experiment duration in half.',
          visual: (
            <CheckQuestion
              prompt="Your experiment currently has 20% statistical power for a true lift of +0.4 pp because SE = 0.35 pp (n = 10,000 per arm). If you apply variance reduction that cuts SE in half (to 0.175 pp), what happens?"
              options={[
                {
                  id: 'a',
                  label: 'MDE stays identical, and Type M exaggeration doubles',
                },
                {
                  id: 'b',
                  label: 'Power rises sharply above 60% AND both Type S sign error and Type M exaggeration collapse',
                },
                {
                  id: 'c',
                  label: 'Type I error alpha automatically increases from 0.05 to 0.20',
                },
                {
                  id: 'd',
                  label: 'You must collect 4x more users to preserve power',
                },
              ]}
              correctId="b"
              explanation="Cutting SE in half doubles the signal-to-noise ratio (0.4 / 0.175 = 2.29 vs 1.14), boosting power from ~21% to ~63% (while keeping alpha fixed at 0.05). Higher SNR dramatically reduces both Type S sign errors and Type M winner's-curse exaggeration."
            />
          ),
          notes: (
            <>
              <p>
                Notice that cutting SE in half (<MathFormula tex="\text{SE} \to \text{SE}/2" />) is
                mathematically equivalent to multiplying sample size by <MathFormula tex="4\times" />! That
                is why variance reduction (Chapter 6: CUPED) and proper Winsorization are worth entire
                quarters of extra traffic.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'delta-method-ratio-metrics',
      number: '3.2',
      title: 'Ratio Metrics & The Delta Method Variance',
      depth: 'internals',
      summary:
        'Taylor-series derivation of Var(Y_bar / X_bar), 4-user concrete hand calculation, and production SQL implementation.',
      terms: ['Ratio Metric', 'Delta Method', 'Unit of Randomization', 'Within-User Covariance'],
      slides: [
        {
          id: 'delta-method-derivation',
          title: 'Deriving Delta Method Variance for Ratio Metrics',
          subtitle: 'Handling CTR (Clicks / Views) and Revenue per Session under user randomization',
          tag: 'Derivation',
          takeaway:
            'Linearizing R = Y_bar / X_bar around (μ_Y, μ_X) reveals the missing Cov(Y_i, X_i) term that naive formulas omit.',
          visual: (
            <Derivation
              title="Delta Method Variance for R = Y_bar / X_bar (n i.i.d. Users)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Aggregate numerator & denominator to the randomized user i',
                  tex: String.raw`\hat{R} = \frac{\bar{Y}}{\bar{X}}, \quad \bar{Y} = \frac{1}{n}\sum_{i=1}^n Y_i,\; \bar{X} = \frac{1}{n}\sum_{i=1}^n X_i`,
                  note: 'Here Y_i = clicks (or spend) of user i; X_i = views (or sessions) of user i. Users i=1..n are independent!',
                },
                {
                  label: 'First-order Taylor expansion around true means (μ_Y, μ_X)',
                  tex: String.raw`\hat{R} - R \approx \frac{1}{\mu_X}(\bar{Y} - \mu_Y) - \frac{\mu_Y}{\mu_X^2}(\bar{X} - \mu_X) = \frac{1}{\mu_X}\big[(\bar{Y} - R\bar{X})\big]`,
                  note: 'Since R = μ_Y / μ_X, notice the linearized residual per user is simply Z_i = Y_i - R·X_i!',
                },
                {
                  label: 'Take variance across independent users',
                  tex: String.raw`\operatorname{Var}(\hat{R}) \approx \frac{1}{n\,\mu_X^2}\Big[\operatorname{Var}(Y_i) - 2R\operatorname{Cov}(Y_i, X_i) + R^2\operatorname{Var}(X_i)\Big]`,
                  note: 'Equivalently: Var(Z_i) / (n · μ_X²) where Z_i = Y_i - R·X_i!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Look at Step 3—it hides an astonishingly useful shortcut known in industry (Deng et al.,
                Microsoft): define the linearized user-level metric{' '}
                <MathFormula tex="Z_i = Y_i - \hat{R} X_i" />. Then the asymptotic variance of the ratio{' '}
                <MathFormula tex="\hat{R}" /> is simply{' '}
                <MathFormula tex="\operatorname{Var}(Z_i) / (n \bar{X}^2)" />!
              </p>
              <p>
                Even better: notice the sign of <MathFormula tex="-2 R \operatorname{Cov}(Y_i, X_i)" />.
                When heavy viewers also click more (<MathFormula tex="\operatorname{Cov}(Y, X) > 0" />),
                positive covariance partially offsets denominator variance, whereas uneven click rates
                across heavy vs. light users inflate variance far above naive binomial assumptions.
              </p>
            </>
          ),
        },
        {
          id: 'delta-method-worked-4users',
          title: 'Worked 4-User Example: Naive Binomial SE vs. Delta Method SE',
          subtitle: 'Computing exact Delta variance by hand on 4 users with heterogeneous CTR',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'Even with exact same aggregate clicks (4/40 = 10%), user heterogeneity causes naive SE to miss by >2x.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Observed User Totals (n = 4 Users, Total Views = 40, Total Clicks = 4)</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>User i</th>
                      <th>Clicks Y_i</th>
                      <th>Views X_i</th>
                      <th>User CTR</th>
                      <th>Linearized Z_i = Y_i - 0.1·X_i</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">u1</td>
                      <td className="mono">0</td>
                      <td className="mono">10</td>
                      <td className="mono">0%</td>
                      <td className="mono">0 − 1.0 = −1.0</td>
                    </tr>
                    <tr>
                      <td className="mono">u2</td>
                      <td className="mono">0</td>
                      <td className="mono">10</td>
                      <td className="mono">0%</td>
                      <td className="mono">0 − 1.0 = −1.0</td>
                    </tr>
                    <tr>
                      <td className="mono">u3</td>
                      <td className="mono">0</td>
                      <td className="mono">10</td>
                      <td className="mono">0%</td>
                      <td className="mono">0 − 1.0 = −1.0</td>
                    </tr>
                    <tr>
                      <td className="mono">u4 (clicker)</td>
                      <td className="mono">4</td>
                      <td className="mono">10</td>
                      <td className="mono">40%</td>
                      <td className="mono">4 − 1.0 = +3.0</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Step-by-Step Variance Comparison (R_hat = 4 / 40 = 0.10, X_bar = 10)</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Naive Binomial Variance <MathFormula tex="p(1-p)/N_{\text{views}} = 0.1(0.9)/40" />:</span>
                      <span className="mono" style={{ color: 'var(--warn)' }}>0.00225 &rarr; SE = 4.74 pp</span>
                    </div>
                    <div className="kv-row">
                      <span>Sample Var(Z_i) = [(-1)² + (-1)² + (-1)² + 3²] / (4 - 1) = 12 / 3:</span>
                      <span className="mono">Var(Z) = 4.00</span>
                    </div>
                    <div className="kv-row">
                      <span>Delta Method Variance = Var(Z) / (n · X_bar²) = 4.00 / (4 · 100):</span>
                      <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                        0.0100 &rarr; SE = 10.00 pp (2.11x wider!)
                      </span>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--danger">
                  <span style={{ fontSize: '0.83rem' }}>
                    <strong>Why It Doubled:</strong> All 4 clicks came from <em>one</em> user{' '}
                    <code>u4</code>! Because clicks cluster within a user, effective sample size is
                    close to 4 users—not 40 independent coin flips.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify the formula both ways: here <MathFormula tex="X_i = 10" /> is constant so{' '}
                <MathFormula tex="\operatorname{Var}(X)=0" /> and{' '}
                <MathFormula tex="\operatorname{Cov}(Y, X)=0" />. Then{' '}
                <MathFormula tex="\operatorname{Var}(Y_i) = (1+1+1+9)/3 = 4.0" />, and dividing by{' '}
                <MathFormula tex="n \bar{X}^2 = 4 \cdot 100 = 400" /> gives <MathFormula tex="0.0100" />,
                matching <MathFormula tex="\text{SE} = 10.0\%" /> cleanly!
              </p>
              <p>
                Notice how fast <MathFormula tex="Z_i = Y_i - \hat{R} X_i" /> works even when{' '}
                <MathFormula tex="X_i" /> varies across users—you don&apos;t even need to expand all 3
                covariance terms explicitly if you compute <MathFormula tex="Z_i" /> per user, though the
                expanded SQL form below lets a single query compute everything in one scan.
              </p>
            </>
          ),
        },
        {
          id: 'delta-sql-and-check',
          title: 'Single-Pass SQL Delta Method & Check',
          subtitle: 'Computing exact clustered ratio variance across millions of users in SQL',
          tag: 'Internals & Check',
          takeaway:
            'A single SQL GROUP BY variant computing VAR_SAMP(y), VAR_SAMP(x), and COVAR_SAMP(y, x) yields exact Delta Method SEs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Exact User-Clustered Ratio Metric SE in SQL"
                filename="delta_method_ctr.sql"
                language="sql"
                code={`WITH user_totals AS (
  SELECT
    variant,
    user_id,
    SUM(clicks) AS y,
    SUM(views)  AS x
  FROM exp_events
  GROUP BY variant, user_id
)
SELECT
  variant,
  COUNT(*)                               AS n_users,
  SUM(y) / SUM(x)                        AS ratio_r,
  AVG(x)                                 AS mean_x,
  SQRT(
    (VAR_SAMP(y)
     - 2.0 * (SUM(y) / SUM(x)) * COVAR_SAMP(y, x)
     + POWER(SUM(y) / SUM(x), 2) * VAR_SAMP(x))
    / (COUNT(*) * POWER(AVG(x), 2))
  )                                      AS delta_se
FROM user_totals
GROUP BY variant;`}
                steps={[
                  {
                    title: 'Roll up to randomized user_id',
                    lines: [1, 9],
                    tag: 'Clustering',
                    explanation:
                      'Aggregates all clicks (y) and views (x) per user so rows entering VAR_SAMP and COVAR_SAMP are genuinely independent.',
                  },
                  {
                    title: 'Apply Delta Method formula in one pass',
                    lines: [15, 20],
                    tag: 'Delta Variance',
                    explanation:
                      'Combines VAR_SAMP(y), COVAR_SAMP(y, x), and VAR_SAMP(x) divided by n_users * mean_x^2—zero bootstrap loops needed at petabyte scale.',
                  },
                ]}
              />

              <CheckQuestion
                prompt="You run a user-randomized experiment measuring Revenue per Session (total_revenue / total_sessions). Each user averages 8 sessions, and high-spending users also generate more sessions (Cov(rev_i, sess_i) > 0). Why must you use the Delta Method instead of an unclustered session-level t-test?"
                options={[
                  {
                    id: 'a',
                    label: 'Because sessions within the same user are positively correlated, making session-level t-test SEs too small and inflating false positives',
                  },
                  {
                    id: 'b',
                    label: 'Because the Delta Method forces every user to have exactly 1 session',
                  },
                  {
                    id: 'c',
                    label: 'Because session-level t-tests cannot compute sample means',
                  },
                  {
                    id: 'd',
                    label: 'Because Delta Method assumes Poisson counts with zero covariance',
                  },
                ]}
                correctId="a"
                explanation="Randomization was at the user level, not the session level. Treating 8 correlated sessions from the same user as 8 independent draws underestimates standard error and inflates Type I error. User-level aggregation + Delta Method correctly accounts for both within-user clustering and numerator/denominator covariance."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly this connects back to Chapter 2: the SQL query above gives the
                analytical equivalent of the <strong>user-clustered bootstrap</strong>, running in
                seconds on billions of rows in BigQuery, Snowflake, or Spark SQL.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
