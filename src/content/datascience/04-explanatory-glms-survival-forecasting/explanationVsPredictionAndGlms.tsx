import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function OlsVsGlmSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="OLS linear regression predicting negative counts versus GLM log-link keeping counts positive and capturing heteroscedasticity"
    >
      {/* Left: OLS failure */}
      <rect x="14" y="10" width="386" height="194" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="207" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        1. Linear OLS on Skewed Counts / Spend
      </text>
      <text x="207" y="49" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        y = β₀ + β₁x + ε assumes constant Gaussian variance
      </text>

      <line x1="48" y1="148" x2="372" y2="148" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="60" y1="68" x2="60" y2="178" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="56" y1="170" x2="365" y2="76" stroke="var(--danger)" strokeWidth="2.2" />
      <circle cx="95" cy="144" r="4" fill="var(--text-secondary)" />
      <circle cx="155" cy="138" r="4" fill="var(--text-secondary)" />
      <circle cx="235" cy="118" r="4" fill="var(--text-secondary)" />
      <circle cx="320" cy="82" r="4" fill="var(--text-secondary)" />
      <text x="115" y="176" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Predicts y &lt; 0 for small x!
      </text>
      <text x="290" y="135" fontSize="8.8" fill="var(--text-secondary)">
        Additive +β₁ fails ratios
      </text>

      {/* Right: GLM */}
      <rect x="420" y="10" width="386" height="194" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="613" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        2. Generalized Linear Model: g(μ) = η = Xβ
      </text>
      <text x="613" y="49" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Log link ln(μ) = β₀ + β₁x =&gt; μ = exp(β₀)·exp(β₁x) &gt; 0
      </text>

      <line x1="454" y1="148" x2="778" y2="148" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="466" y1="68" x2="466" y2="168" stroke="var(--border-strong)" strokeWidth="1.4" />
      <path d="M 472 146 Q 580 140 650 118 T 766 68" fill="none" stroke="var(--ok)" strokeWidth="2.4" />
      <circle cx="505" cy="144" r="4" fill="var(--text-secondary)" />
      <circle cx="570" cy="137" r="4" fill="var(--text-secondary)" />
      <circle cx="655" cy="116" r="4" fill="var(--text-secondary)" />
      <circle cx="742" cy="76" r="4" fill="var(--text-secondary)" />
      <text x="620" y="176" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Strictly positive μ &gt; 0; multiplicative effects exp(β₁)
      </text>
    </svg>
  );
}

export const explanatoryGlmsTopic: Topic = {
  id: 'explanation-vs-prediction-and-glms',
  number: '4.1',
  title: 'Explanation vs. Prediction & Generalized Linear Models',
  summary:
    'Shmueli’s explanation vs. prediction distinction, Poisson, Negative Binomial, and Gamma GLMs with log links for count and spend data, plus overdispersion triage.',
  status: 'ready',
  sections: [
    {
      id: 'shmueli-and-glm-basics',
      number: '4.1.1',
      title: 'Explanation vs. Prediction & GLM Link Functions',
      depth: 'concept',
      summary:
        'Why predictive accuracy does not equal interpretable slopes, how link functions work, and a 4-row worked GLM calculation.',
      terms: ['Explanatory Modeling', 'Predictive Modeling', 'Link Function g(μ)', 'Poisson GLM', 'Gamma GLM', 'Negative Binomial'],
      slides: [
        {
          id: 'explain-predict-glm-primer',
          title: 'Two Cultures of Modeling & Why Counts Break Linear Regression',
          subtitle: 'Explanation vs. Prediction (Shmueli) and the GLM anatomy defined clearly',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Explanatory models seek unbiased parameter estimates β under causal theory; GLMs map linear predictors Xβ to valid count/positive domains via g(μ).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">Explanation vs. Prediction (Shmueli, 2010)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Explanatory:</strong> Tests theoretical hypotheses (<MathFormula tex="\hat{\beta}" />{' '}
                    must be unbiased, minimal omitted-variable bias, honest SEs). Dropping a collinear
                    proxy can <em>improve</em> explanation even if <MathFormula tex="R^2" /> falls!
                    <br />
                    <strong>Predictive:</strong> Minimizes out-of-sample error{' '}
                    <MathFormula tex="\mathbb{E}[(Y - \hat{f}(X))^2]" />—willing to trade interpretability
                    and collinearity for lower variance (GBDTs, regularization).
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">The Three Pieces of Any GLM</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    1. <strong>Random Component:</strong> Outcome distribution (Poisson, NegBin, Gamma,
                    Bernoulli).
                    <br />
                    2. <strong>Systematic Component:</strong> Linear score{' '}
                    <MathFormula tex="\eta_i = \beta_0 + \beta_1 x_{i1} + \dots" />.
                    <br />
                    3. <strong>Link Function <MathFormula tex="g(\mu_i) = \eta_i" />:</strong> Connects
                    mean <MathFormula tex="\mu_i = \mathbb{E}[Y_i]" /> to{' '}
                    <MathFormula tex="\eta_i" /> (e.g., <MathFormula tex="\ln(\mu_i) = \eta_i" />).
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Poisson (Log Link)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      For non-negative integer counts (support tickets, orders/mo). Assumes{' '}
                      <MathFormula tex="\operatorname{Var}(Y) = \mu" /> (equidispersion).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Negative Binomial (Log Link)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      For <strong>overdispersed</strong> counts (<MathFormula tex="\operatorname{Var}(Y) = \mu + \mu^2/\theta > \mu" />
                      )—almost all real user click/order counts!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Gamma (Log Link)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      For continuous positive right-skewed spend/duration (<MathFormula tex="Y > 0" />),
                      where SD scales linearly with mean (<MathFormula tex="\operatorname{Var}(Y) \propto \mu^2" />).
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Don’t Transform Y—Transform the Link!">
                  Fitting OLS on <MathFormula tex="\ln(Y)" /> predicts{' '}
                  <MathFormula tex="\mathbb{E}[\ln Y]" /> (geometric mean, requiring Duan smearing
                  retransformation to recover <MathFormula tex="\mathbb{E}[Y]" /> in dollars!). A{' '}
                  <strong>Gamma/Poisson log-link GLM</strong> models{' '}
                  <MathFormula tex="\ln(\mathbb{E}[Y \mid X])" /> directly—so{' '}
                  <MathFormula tex="\exp(\hat{\eta})" /> gives exact arithmetic expected dollars with
                  zero smearing bias and handles <MathFormula tex="Y=0" /> counts natively!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that huge practical insight in the callout: data scientists often run{' '}
                <code>OLS on log(spend + 1)</code> and exponentiate predictions back to dollars—which
                systematically underestimates total revenue because of Jensen&apos;s inequality (
                <MathFormula tex="\exp(\mathbb{E}[\ln Y]) < \mathbb{E}[Y]" />). Using a log-link GLM
                solves this cleanly.
              </p>
            </>
          ),
        },
        {
          id: 'ols-vs-glm-diagram',
          title: 'Visualizing Linear OLS Failure vs. Log-Link GLM',
          subtitle: 'Positivity, multiplicative effects, and heteroscedastic variance structure',
          tag: 'Visual Model',
          takeaway:
            'A log link ensures μ > 0 everywhere and turns linear β_1 changes into percentage lifts exp(β_1) - 1.',
          visual: <OlsVsGlmSvg />,
          notes: (
            <>
              <p>
                Look at the curve on the right: when <MathFormula tex="\ln(\mu) = \beta_0 + \beta_1 x" />,
                increasing <MathFormula tex="x" /> by 1 unit multiplies the expected count or spend by{' '}
                <MathFormula tex="e^{\beta_1}" /> (called an <strong>Incidence Rate Ratio (IRR)</strong>{' '}
                in Poisson/NegBin or a <strong>Cost Ratio</strong> in Gamma GLMs). For example,{' '}
                <MathFormula tex="\beta_1 = 0.25 \implies e^{0.25} = 1.284" /> (+28.4% relative lift).
              </p>
            </>
          ),
        },
        {
          id: 'glm-worked-example',
          title: 'Worked Example: Interpreting Poisson & Gamma Log-Link Coefficients',
          subtitle: 'Calculating expected orders, multiplicative ratios, and exposure offsets by hand',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'Use an exposure offset + ln(days_active) in Poisson/NegBin GLMs so users observed for 30 days vs. 10 days are modeled on a rate-per-day scale.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  Fitted NegBin Order-Count GLM: ln(μ) = -2.0 + 0.50·Promo + 0.20·Mobile + ln(DaysActive)
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>1. Baseline Desktop User, No Promo, 30 Days Active:</span>
                    <span className="mono">
                      η = -2.0 + 0 + 0 + ln(30) &rarr; μ = e^(-2.0) × 30 = 0.1353 × 30 = 4.06 orders
                    </span>
                  </div>
                  <Fragment index={1}>
                    <div className="kv-row">
                      <span>2. Same User With Promo = 1 (Incidence Rate Ratio = e^0.50 = 1.649):</span>
                      <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                        μ = 4.06 × 1.649 = 6.70 orders (+64.9% lift!)
                      </span>
                    </div>
                  </Fragment>
                  <Fragment index={2}>
                    <div className="kv-row">
                      <span>3. Mobile User (Mobile = 1, Promo = 1, only 10 Days Active):</span>
                      <span className="mono">
                        μ = e^(-2.0 + 0.50 + 0.20) × 10 = e^(-1.30) × 10 = 0.2725 × 10 = 2.73 orders
                      </span>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the <strong>exposure offset</strong> <MathFormula tex="+\ln(\text{DaysActive})" />{' '}
                with coefficient fixed to 1.0: it ensures a user active for 10 days is expected to place
                one-third as many orders as an identical user active for 30 days, converting the count
                model cleanly into a <em>rate</em> model{' '}
                <MathFormula tex="\ln(\mu / \text{DaysActive}) = X\beta" />!
              </p>
            </>
          ),
        },
        {
          id: 'glm-irls-check',
          title: 'Exponential Dispersion Family, IRLS & Check',
          subtitle: 'How GLMs fit via Iteratively Reweighted Least Squares and retrieval check',
          tag: 'Theory & Check',
          takeaway:
            'GLMs maximize log-likelihood via IRLS (Fisher Scoring) and measure goodness of fit via Deviance.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Exponential Dispersion Family & IRLS Scoring"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Exponential Dispersion Family density',
                    tex: String.raw`f(y; \theta, \phi) = \exp\!\left(\frac{y\theta - b(\theta)}{a(\phi)} + c(y, \phi)\right), \quad \mu = b'(\theta),\; \operatorname{Var}(Y) = a(\phi)\,b''(\theta)`,
                    note: 'The variance function V(μ) = b″(θ) automatically links mean to variance: V(μ)=μ (Poisson), V(μ)=μ² (Gamma).',
                  },
                  {
                    label: 'IRLS (Newton-Raphson / Fisher Scoring) update',
                    tex: String.raw`\beta^{(t+1)} = (X^\top W^{(t)} X)^{-1} X^\top W^{(t)} z^{(t)}, \quad w_i \propto \frac{1}{V(\mu_i)\,[g'(\mu_i)]^2}`,
                    note: 'Each iteration solves a weighted least-squares problem with working response z and variance-stabilizing weights w_i.',
                  },
                ]}
              />

              <CheckQuestion
                prompt="You want to interpret how a 10% shipping fee discount affects Dollar Spend per Buyer (strictly positive, heavily right-skewed with SD proportional to mean) while preserving exact dollar additivity without retransformation bias. Which model is best?"
                options={[
                  { id: 'a', label: 'Linear OLS on raw spend' },
                  { id: 'b', label: 'OLS on log(spend), then predict exp(y_hat) directly' },
                  { id: 'c', label: 'Poisson GLM with identity link' },
                  { id: 'd', label: 'Gamma GLM with log link (or robust Huber/sandwich SEs on Gamma log-link)' },
                ]}
                correctId="d"
                explanation="Option A allows negative predictions and fails heteroscedasticity (Var proportional to mu^2). Option B estimates the geometric mean and underpredicts arithmetic dollar spend upon exponentiation unless Duan-smeared. Option C fits integer counts, not continuous dollars. Option D (Gamma GLM with log link) models continuous positive right-skewed outcomes directly on ln(E[Y|X]) with Var proportional to mu^2."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how neatly the Exponential Dispersion Family unifies linear regression (
                <MathFormula tex="V(\mu)=1" />), logistic regression (<MathFormula tex="V(\mu)=\mu(1-\mu)" />
                ), Poisson (<MathFormula tex="V(\mu)=\mu" />), and Gamma (<MathFormula tex="V(\mu)=\mu^2" />
                )—all solved by the exact same IRLS machinery.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'overdispersion-tweedie',
      number: '4.1.2',
      title: 'Overdispersion, Negative Binomial & Tweedie Spend',
      depth: 'internals',
      summary:
        'Diagnosing Poisson overdispersion, comparing Poisson vs. NegBin vs. Zero-Inflated/Tweedie models, and Python statsmodels code.',
      terms: ['Overdispersion', 'Dispersion Parameter phi', 'Zero-Inflation', 'Tweedie GLM', 'Sandwich SE'],
      slides: [
        {
          id: 'overdispersion-metric-chart',
          title: 'Why Poisson Breaks on User Activity Counts',
          subtitle: 'Comparing Dispersion φ = Pearson χ² / df across count & spend models',
          tag: 'Internals',
          takeaway:
            'If Pearson dispersion φ >> 1.5, Poisson standard errors are severely too narrow; switch to Negative Binomial or quasi-Poisson sandwich SEs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Typical User Order-Count Fit: Pearson Dispersion Ratio (phi = Var / mu; Ideal ≈ 1.0)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Poisson GLM (Broken SEs)',
                    sublabel: 'Forces Var = mu; ignores user heterogeneity',
                    value: 6.4,
                    displayValue: '6.40x',
                    tone: 'danger',
                  },
                  {
                    label: 'Quasi-Poisson (Scaled SE)',
                    sublabel: 'Multiplies SE by sqrt(6.4) = 2.53x',
                    value: 1.0,
                    displayValue: '1.00x (scaled)',
                    tone: 'warn',
                  },
                  {
                    label: 'Negative Binomial (NB2)',
                    sublabel: 'Gamma-Poisson mixture; Var = mu + mu²/theta',
                    value: 1.03,
                    displayValue: '1.03x (AIC best)',
                    tone: 'ok',
                  },
                  {
                    label: 'Tweedie (p = 1.5) for Spend',
                    sublabel: 'Point mass at $0 + continuous Gamma > $0',
                    value: 1.02,
                    displayValue: '1.02x (spend)',
                    tone: 'accent',
                  },
                ]}
                footnote="When φ = 6.4 under Poisson, true p-values of 0.30 look like p = 0.002! Always check model.pearson_chi2 / model.df_resid."
              />

              <Callout kind="production" title="Tweedie GLM for Zero-Inflated User Spend (Revenue with Many $0s)">
                Real user spend has 80% zeros (non-buyers) and 20% skewed positive dollars. Instead of
                splitting into a brittle two-stage hurdle model, a <strong>Tweedie GLM</strong> (power{' '}
                <MathFormula tex="1 < p < 2" />, Compound Poisson–Gamma) models exact zero mass plus
                skewed positive tails in one unified log-link equation!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Why is virtually every human behavior count overdispersed relative to Poisson? Because
                different users have different latent baselines (unobserved heterogeneity)—power users
                place 20 orders while casual users place 0 or 1. Mixing Poisson rates across a Gamma
                prior yields the <strong>Negative Binomial</strong> distribution analytically!
              </p>
            </>
          ),
        },
        {
          id: 'glm-python-check',
          title: 'Python statsmodels GLM Pipeline & Check',
          subtitle: 'Fitting Negative Binomial and Tweedie GLMs with exposure offsets and robust SEs',
          tag: 'Code & Check',
          takeaway:
            'Always specify cov_type="HC3" (sandwich robust SEs) and inspect Pearson dispersion when reporting explanatory GLM p-values.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Explanatory NegBin & Tweedie GLMs with Robust SEs"
                filename="explanatory_glms.py"
                language="python"
                code={`import numpy as np
import statsmodels.api as sm
import statsmodels.formula.api as smf

# 1. Negative Binomial GLM for overdispersed order counts with exposure offset
nb_fit = smf.glm(
    "orders ~ promo + is_mobile + country",
    data=df,
    family=sm.families.NegativeBinomial(alpha=0.5),
    offset=np.log(df["days_active"]),
).fit(cov_type="HC3")

print("Dispersion:", nb_fit.pearson_chi2 / nb_fit.df_resid)
print("IRR:", np.exp(nb_fit.params))

# 2. Tweedie GLM (var_power=1.5) for total spend including $0 non-buyers
tw_fit = smf.glm(
    "spend ~ promo + is_mobile + country",
    data=df,
    family=sm.families.Tweedie(var_power=1.5, link=sm.families.links.Log()),
).fit(cov_type="HC3")`}
                steps={[
                  {
                    title: 'Negative Binomial + log(days_active) offset',
                    lines: [6, 11],
                    tag: 'Counts',
                    explanation:
                      'Models order rate per active day while allowing quadratic overdispersion (alpha = 1/theta). Using cov_type="HC3" guards SEs even if dispersion is mildly misspecified.',
                  },
                  {
                    title: 'Tweedie for $0 + positive spend',
                    lines: [16, 21],
                    tag: 'Zero-Inflated Spend',
                    explanation:
                      'var_power in (1, 2) bridges Poisson counts (p=1) and continuous Gamma spend (p=2) in one log-link model.',
                  },
                ]}
              />

              <CheckQuestion
                prompt="You fit a Poisson GLM predicting weekly support tickets per account and find Pearson chi2 / df_resid = 8.5. What happens if you trust the default Poisson p-values?"
                options={[
                  { id: 'a', label: 'Standard errors are sqrt(8.5) ≈ 2.9x too small, producing many false-positive covariates' },
                  { id: 'b', label: 'Point estimates β are biased upward by 8.5x' },
                  { id: 'c', label: 'Standard errors are 8.5x too wide, hiding real effects' },
                  { id: 'd', label: 'Poisson automatically converts to Negative Binomial internally' },
                ]}
                correctId="a"
                explanation="Poisson GLM score equations can still estimate the mean β consistently (if the log-mean specification is right), but default Poisson SEs assume Var = μ. When true Var = 8.5μ, default SEs are underestimated by sqrt(8.5) ≈ 2.92x, inflating z-stats and creating false positives. Use Negative Binomial or sandwich/quasi-Poisson SEs."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Keep in mind that <code>smf.glm(..., family=NegativeBinomial(alpha=0.5))</code> fixes{' '}
                <code>alpha</code>, whereas <code>smf.negativebinomial(...)</code> estimates{' '}
                <code>alpha</code> jointly via MLE! Always verify dispersion near 1.0 after fitting.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
