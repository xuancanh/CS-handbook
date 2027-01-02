import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
} from '@/primitives';
import { FisherCrlbGlmLab } from './labs/FisherCrlbGlmLab';

function GlmCanonicalLinksSvg() {
  return (
    <svg
      viewBox="0 0 820 216"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Generalized Linear Model three-part architecture and canonical link functions for Gaussian, Logistic, Poisson, and Gamma families"
    >
      {/* Top Architecture Banner */}
      <rect x="12" y="10" width="796" height="52" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        GLM Three-Component Architecture:  Yᵢ ~ EDF(θᵢ, φ)   |   ηᵢ = xᵢᵀβ   |   g(μᵢ) = ηᵢ
      </text>
      <text x="26" y="48" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Canonical Link sets θᵢ = ηᵢ = xᵢᵀβ  ⇒  Score Xᵀ(y − μ) = 0  &amp;  IRLS weights Wᵢᵢ = V(μᵢ) = b″(θᵢ)
      </text>

      {/* 4 GLM Cards */}
      {[
        {
          x: 12,
          title: '1. Gaussian (OLS)',
          tone: 'var(--accent)',
          soft: 'var(--accent-soft)',
          border: 'var(--accent-border)',
          support: 'y ∈ (−∞, +∞)',
          link: 'Identity: g(μ) = μ',
          inv: 'μ = xᵀβ',
          varFn: 'V(μ) = 1 (const)',
          use: 'Continuous latency Δ',
        },
        {
          x: 214,
          title: '2. Bernoulli (Logit)',
          tone: 'var(--teal)',
          soft: 'var(--teal-soft)',
          border: 'var(--teal-border)',
          support: 'y ∈ {0, 1}',
          link: 'Logit: ln[μ/(1−μ)]',
          inv: 'μ = σ(xᵀβ)',
          varFn: 'V(μ) = μ(1−μ)',
          use: 'Ads CTR & churn prob',
        },
        {
          x: 416,
          title: '3. Poisson (Count)',
          tone: 'var(--ok)',
          soft: 'var(--ok-soft)',
          border: 'var(--ok-border)',
          support: 'y ∈ {0, 1, 2, …}',
          link: 'Log: g(μ) = ln μ',
          inv: 'μ = exp(xᵀβ)',
          varFn: 'V(μ) = μ',
          use: 'Arrivals & error rates',
        },
        {
          x: 618,
          title: '4. Gamma (Positive)',
          tone: 'var(--purple)',
          soft: 'var(--purple-soft)',
          border: 'var(--purple-border)',
          support: 'y ∈ (0, +∞)',
          link: '−1/μ (or Log ln μ)',
          inv: 'μ = exp(xᵀβ) [log]',
          varFn: 'V(μ) = μ² (CV² const)',
          use: 'Skewed RPC cost/ms',
        },
      ].map((c) => (
        <g key={c.title}>
          <rect x={c.x} y="74" width="190" height="132" rx="9" fill="var(--bg-elevated)" stroke={c.border} strokeWidth="1.5" />
          <rect x={c.x + 8} y="82" width="174" height="22" rx="5" fill={c.soft} />
          <text x={c.x + 95} y="96.5" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={c.tone}>
            {c.title}
          </text>
          <text x={c.x + 14} y="122" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            Support: {c.support}
          </text>
          <text x={c.x + 14} y="139" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {c.link}
          </text>
          <text x={c.x + 14} y="156" fontSize="8.2" fontFamily="var(--font-mono)" fill={c.tone}>
            Inv: {c.inv}
          </text>
          <text x={c.x + 14} y="173" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {c.varFn}
          </text>
          <text x={c.x + 14} y="192" fontSize="8" fill="var(--text-muted)">
            Use: {c.use}
          </text>
        </g>
      ))}
    </svg>
  );
}

function SeparationHauckDonnerSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Linear separation in logistic regression driving slope beta to infinity and flattening log-likelihood curvature"
    >
      {/* Left: Separated Step Function */}
      <rect x="12" y="10" width="390" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="31" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        A. Complete Separation: y = 0 (x ≤ 0) vs. y = 1 (x &gt; 0)
      </text>
      <text x="28" y="46" fontSize="8.8" fill="var(--text-muted)">
        MLE pushes σ(βx) toward an infinitely steep step as β̂ → +∞
      </text>

      <line x1="48" y1="158" x2="380" y2="158" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="214" y1="62" x2="214" y2="164" stroke="var(--border-strong)" strokeDasharray="4 3" />

      {/* y=0 dots */}
      {[82, 122, 166, 196].map((cx) => (
        <circle key={cx} cx={cx} cy="158" r="4.5" fill="var(--accent)" />
      ))}
      {/* y=1 dots */}
      {[232, 268, 310, 352].map((cx) => (
        <circle key={cx} cx={cx} cy="74" r="4.5" fill="var(--ok)" />
      ))}

      {/* Steep step curve */}
      <path d="M 54 158 L 204 157 L 224 75 L 376 74" fill="none" stroke="var(--danger)" strokeWidth="2.4" />
      {/* Ridge stabilized curve */}
      <path d="M 54 156 Q 178 152 214 116 Q 250 80 376 76" fill="none" stroke="var(--teal)" strokeWidth="2" strokeDasharray="5 3" />

      <text x="128" y="102" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Unregularized: β̂ → +∞
      </text>
      <text x="294" y="128" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        L2 Ridge: β̂ finite
      </text>

      <rect x="34" y="172" width="346" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="207" y="186.5" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Weights Wᵢᵢ = pᵢ(1−pᵢ) → 0 ⇒ Fisher Info I(β̂) → 0!
      </text>

      {/* Right: Hauck-Donner Effect */}
      <rect x="418" y="10" width="390" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="434" y="31" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        B. Hauck–Donner Effect: Wald Test Lies!
      </text>
      <text x="434" y="46" fontSize="8.8" fill="var(--text-muted)">
        Log-likelihood ℓ(β) rises to a flat ceiling at 0 as β → ∞
      </text>

      <line x1="454" y1="74" x2="788" y2="74" stroke="var(--border)" strokeDasharray="3 3" />
      <path d="M 464 166 Q 534 80 780 75" fill="none" stroke="var(--text)" strokeWidth="2.3" />
      <text x="778" y="67" textAnchor="end" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ℓ(β) → 0 plateau
      </text>

      <rect x="440" y="104" width="346" height="40" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="452" y="121" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Wald: z = β̂ / SE(β̂) → 0  (SE blows up faster than β̂!)
      </text>
      <text x="452" y="136" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Reports p = 0.99 on the STRONGEST predictor in your dataset!
      </text>

      <rect x="440" y="152" width="346" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="452" y="169" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fixes: 1) Wilks LRT ΔD  2) L2/MAP Ridge  3) Firth Penalty
      </text>
      <text x="452" y="184" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Firth adds ½ ln det I(β) (Jeffreys prior) → finite β̂ always!
      </text>
    </svg>
  );
}

export const generalizedLinearModelsAndCalibrationTopic: Topic = {
  id: 'probstat-08-glms-and-calibration',
  number: '7.2',
  title: 'Generalized Linear Models (GLMs), IRLS, Overdispersion & Calibrated Production Inference',
  summary:
    'Build Generalized Linear Models (GLMs) from Exponential Dispersion Families and canonical link functions, run Iteratively Reweighted Least Squares (IRLS), diagnose linear separation, Poisson overdispersion, collinearity, and link misspecification, explore FisherCrlbGlmLab, master 2024–2026 Split Conformal Prediction & glmnet coordinate descent, and deploy Staff-level Ads CTR calibration & ANOVA F-gates.',
  status: 'ready',
  sections: [
    {
      id: 'glms-canonical-links-deviance-irls',
      number: '7.2.1',
      title: 'Generalized Linear Models (GLMs), Canonical Links, Deviance & IRLS Solver',
      depth: 'mechanism',
      summary:
        'Connect Exponential Families to regression via canonical links g(μ) = θ, measure fit with Deviance, and solve GLMs in quadratic Newton steps via Iteratively Reweighted Least Squares (IRLS).',
      prerequisites: [
        'Section 7.1.2 (Canonical Exponential Families)',
        'Section 7.1.3 (Fisher Information & Gauss–Markov OLS)',
      ],
      terms: [
        'Generalized Linear Model (GLM)',
        'Canonical Link Function',
        'Deviance & Saturated Model',
        'Iteratively Reweighted Least Squares (IRLS / Fisher Scoring)',
      ],
      slides: [
        {
          id: 'glm-architecture-and-canonical-links',
          title: 'GLM Architecture & Canonical Link Functions (Logit, Log, Gamma)',
          subtitle:
            'Extending linear regression beyond Gaussian noise by linking linear predictors η = Xβ to Exponential Dispersion means',
          tag: 'Mechanism · GLM Links',
          fragments: 2,
          takeaway:
            'A GLM pairs an Exponential Dispersion Family with a smooth monotonic link g(μ) = xᵀβ; choosing the canonical link g(μ) = θ yields a globally concave log-likelihood with score Xᵀ(y − μ) = 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <GlmCanonicalLinksSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Exponential Dispersion Family (EDF)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Density <MathFormula tex="f(y;\theta,\phi) = \exp\!\big(\frac{y\theta - b(\theta)}{a(\phi)} + c(y,\phi)\big)" />{' '}
                      gives <MathFormula tex="\mu = b'(\theta)" /> and{' '}
                      <MathFormula tex="\mathrm{Var}(Y) = a(\phi)\,b''(\theta) = a(\phi)\,V(\mu)" />. Unlike OLS where
                      variance is constant, Logistic and Poisson variances depend directly on the predicted mean{' '}
                      <MathFormula tex="\mu" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Why Canonical Links Are Special
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Setting <MathFormula tex="g(\mu_i) = \theta_i = x_i^\top \beta" /> makes{' '}
                      <MathFormula tex="X^\top y" /> sufficient for <MathFormula tex="\beta" />, guarantees the Hessian{' '}
                      <MathFormula tex="-X^\top W X" /> equals expected Fisher information (so Newton–Raphson = Fisher
                      Scoring!), and ensures exact mean calibration <MathFormula tex="\sum y_i = \sum \hat{\mu}_i" /> when
                      an intercept is present.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three building blocks of every <strong>Generalized Linear Model (GLM)</strong> above:
                (1) the <strong>random component</strong> picks the outcome distribution (Gaussian for continuous latency,
                Bernoulli for binary clicks, Poisson for event counts); (2) the <strong>linear predictor</strong>{' '}
                <MathFormula tex="\eta_i = x_i^\top \beta" /> multiplies features by weights; and (3) the{' '}
                <strong>link function</strong> <MathFormula tex="g(\mu_i) = \eta_i" /> connects the constrained mean{' '}
                <MathFormula tex="\mu_i" /> (like <MathFormula tex="p \in (0,1)" /> or <MathFormula tex="\lambda &gt; 0" />)
                smoothly to the unbounded real line <MathFormula tex="\eta_i \in (-\infty, \infty)" />.
              </p>
              <p>
                Notice a crucial modeling distinction for <strong>Gamma regression</strong> (popular for skewed RPC
                latency or insurance claim costs): its <em>canonical</em> link is negative inverse{' '}
                <MathFormula tex="g(\mu) = -1/\mu" />, which can accidentally predict negative means if{' '}
                <MathFormula tex="x^\top \beta" /> crosses zero. In production latency modeling, engineers routinely use
                a <strong>log-link Gamma GLM</strong> (<MathFormula tex="\ln \mu_i = x_i^\top \beta" />) so{' '}
                <MathFormula tex="\hat{\mu}_i > 0" /> always holds and coefficients act multiplicatively!
              </p>
            </>
          ),
          terms: ['Generalized Linear Model (GLM)', 'Canonical Link Function'],
          references: [
            {
              label: 'Generalized Linear Models (2nd ed.)',
              authors: 'P. McCullagh & J. A. Nelder',
              venue: 'Chapman & Hall/CRC',
              year: 1989,
              note: 'Foundational treatise on EDFs, canonical links, deviance, and quasi-likelihood.',
            },
          ],
        },
        {
          id: 'glm-deviance-and-irls-walkthrough',
          title: 'Deviance & Iteratively Reweighted Least Squares (IRLS) Algorithm',
          subtitle:
            'Solving nonlinear Logistic and Poisson MLEs in 4–6 weighted Ordinary Least Squares updates using local Fisher curvature',
          tag: 'Mechanism · IRLS Solver',
          fragments: 0,
          takeaway:
            'IRLS linearizes the link at current μ^(t) to form working response z_i and variance weights W_ii, solving β^(t+1) = (XᵀWX)⁻¹XᵀWz until Deviance D(y, μ̂) stabilizes.',
          visual: (
            <CodeWalkthrough
              title="irls_logistic_glm.py"
              language="python"
              code={`import math

# Non-separable Logistic IRLS: y ~ Bernoulli(sigmoid(b0 + b1*x))
xs = [-2.0, -1.0, -0.5, 0.5, 1.0, 2.0]
ys = [0.0, 0.0, 1.0, 0.0, 1.0, 1.0]
b0, b1 = 0.0, 0.0

for step in range(1, 6):
    h00 = h01 = h11 = g0 = g1 = 0.0
    for x, y in zip(xs, ys):
        eta = b0 + b1 * x
        p = 1.0 / (1.0 + math.exp(-eta))
        w = p * (1.0 - p)  # Canonical logit variance V(mu) = W_ii
        h00 += w; h01 += w * x; h11 += w * x * x
        g0 += (y - p); g1 += x * (y - p)
    det = h00 * h11 - h01 * h01
    db0 = (h11 * g0 - h01 * g1) / det
    db1 = (-h01 * g0 + h00 * g1) / det
    b0 += db0; b1 += db1
    print(f"iter={step}: b0={b0:.4f}, b1={b1:.4f}, |step|={abs(db0)+abs(db1):.2e}")`}
              steps={[
                {
                  title: '1. Initialize Linear Predictor & Overlapping Observations',
                  lines: [3, 4, 5, 6],
                  tag: 'Setup',
                  explanation:
                    'Starts at β = (0, 0) (predicted p = 0.5 everywhere) on 6 non-separable points (note x = −0.5 has y = 1 while x = 0.5 has y = 0).',
                },
                {
                  title: '2. Accumulate Fisher Info XᵀWX & Score Xᵀ(y − μ)',
                  lines: [9, 10, 11, 12, 13, 14, 15],
                  tag: 'IRLS Weights',
                  explanation:
                    'For canonical links, W_ii = V(μ_i) = p_i(1 − p_i) and the normal step β^(t+1) = β^(t) + (XᵀWX)⁻¹ Xᵀ(y − μ) equals Weighted OLS on working response z = η + W⁻¹(y − μ).',
                },
                {
                  title: '3. Solve 2×2 Fisher Scoring Step & Converge Quadratically',
                  lines: [16, 17, 18, 19, 20],
                  tag: 'Newton Step',
                  explanation:
                    'Converges quadratically in 5 iterations to β̂ = (0.0000, 1.3511) with step norm 5.95×10⁻⁶! At convergence, (XᵀWX)⁻¹ is the asymptotic covariance matrix.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how <strong>Deviance</strong> generalizes Residual Sum of Squares (<MathFormula tex="\mathrm{RSS}" />)
                to any Exponential Dispersion Family:{' '}
                <MathFormula tex="D(y, \hat{\mu}) = 2\phi\big[\ell(y_{\text{sat}}; y) - \ell(\hat{\mu}; y)\big]" />.
                For Gaussian OLS, <MathFormula tex="D = \sum(y_i - \hat{\mu}_i)^2 = \mathrm{RSS}" />; for Logistic,{' '}
                <MathFormula tex="D = 2\sum [y_i\ln\frac{y_i}{\hat{p}_i} + (1-y_i)\ln\frac{1-y_i}{1-\hat{p}_i}]" />{' '}
                (twice the binary cross-entropy gap over the saturated model)!
              </p>
              <Callout kind="invariant" title="IRLS General Working Response &amp; Weights (Any Link)">
                For a non-canonical link <MathFormula tex="g(\mu) = \eta" />, IRLS sets working response{' '}
                <MathFormula tex="z_i = \eta_i + (y_i - \mu_i)g'(\mu_i)" /> and diagonal weight{' '}
                <MathFormula tex="W_{ii} = \big[V(\mu_i)(g'(\mu_i))^2\big]^{-1}" />—matching Fisher Scoring identically.
              </Callout>
            </>
          ),
          terms: ['Deviance & Saturated Model', 'Iteratively Reweighted Least Squares (IRLS / Fisher Scoring)'],
          references: [
            {
              label: 'Generalized Linear Models',
              authors: 'J. A. Nelder & R. W. M. Wedderburn',
              venue: 'Journal of the Royal Statistical Society: Series A, 135(3): 370–384',
              year: 1972,
              note: 'Unified linear, logistic, probit, and log-linear regression under IRLS.',
            },
          ],
        },
        {
          id: 'check-glm-links-irls',
          title: 'Diagnostic Check: Canonical Links, Deviance & IRLS',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.1',
          fragments: 0,
          takeaway:
            'Canonical links equate θ = Xβ, IRLS weights equal V(μ) for canonical links (p(1−p) for Logit, μ for Poisson), and Deviance generalizes RSS to all EDFs.',
          visual: (
            <CheckQuestion
              scenario="You implement Iteratively Reweighted Least Squares (IRLS) from scratch for a Poisson regression model of hourly API error counts Y_i ~ Poisson(μ_i) using the canonical log link ln(μ_i) = x_iᵀβ."
              prompt="What are the exact IRLS diagonal weights W_{ii}, working response z_i, and Fisher covariance matrix at convergence?"
              options={[
                {
                  id: 'a',
                  label: 'W_{ii} = 1 constant (identical to OLS), z_i = y_i, and Cov(β̂) = (XᵀX)⁻¹',
                  detail: 'Poisson regression uses unit weights regardless of μ_i.',
                },
                {
                  id: 'b',
                  label: 'W_{ii} = μ_i = exp(x_iᵀβ), z_i = η_i + (y_i − μ_i)/μ_i, and asymptotic Cov(β̂) = (XᵀWX)⁻¹',
                  detail: 'For canonical log link, g′(μ) = 1/μ and V(μ) = μ, so W_{ii} = [μ·(1/μ)²]⁻¹ = μ.',
                },
                {
                  id: 'c',
                  label: 'W_{ii} = μ_i(1 − μ_i), z_i = ln(y_i), and Cov(β̂) = XᵀWX',
                  detail: 'Poisson uses the Bernoulli variance function and cannot handle y_i = 0.',
                },
                {
                  id: 'd',
                  label: 'W_{ii} = 1 / μ_i, z_i = η_i + μ_i(y_i − μ_i), and Deviance equals RSS = ∑(y_i − μ_i)²',
                  detail: 'Higher-rate buckets receive smaller weight in Poisson Fisher Scoring.',
                },
              ]}
              correctId="b"
              explanation="For Poisson(μ) with canonical link g(μ) = ln μ, we have V(μ) = μ and g′(μ) = 1/μ. Plugging into the general IRLS formulas gives W_{ii} = [V(μ_i) g′(μ_i)²]⁻¹ = [μ_i · 1/μ_i²]⁻¹ = μ_i, and working response z_i = η_i + (y_i − μ_i)/μ_i (note this safely accepts y_i = 0!). At convergence, the inverse Fisher matrix (XᵀWX)⁻¹ gives the asymptotic parameter covariance."
            />
          ),
          notes: (
            <>
              <p>
                Notice why working response <MathFormula tex="z_i = \eta_i + (y_i - \mu_i)/\mu_i" /> handles{' '}
                <MathFormula tex="y_i = 0" /> effortlessly, whereas naively fitting OLS to{' '}
                <MathFormula tex="\ln(y_i)" /> crashes whenever a bucket records zero errors!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'glm-failure-modes-separation-overdispersion',
      number: '7.2.2',
      title: 'GLM Failure Modes: Separation, Overdispersion, Collinearity & Link Misspecification',
      depth: 'internals',
      summary:
        'Diagnose complete/quasi-complete separation and Hauck–Donner Wald collapse in Logistic regression, fix Poisson overdispersion via Quasi-Poisson and Negative Binomial, and catch collinearity and link misspecification.',
      prerequisites: ['Section 7.2.1 (GLMs, Canonical Links & IRLS)'],
      terms: [
        'Linear / Quasi-Complete Separation',
        'Hauck–Donner Effect & Firth Penalization',
        'Poisson Overdispersion (φ̂ > 1)',
        'Quasi-Poisson vs. Negative Binomial',
        'Link Misspecification (Pregibon Test)',
      ],
      slides: [
        {
          id: 'logistic-separation-and-hauck-donner',
          title: 'Linear & Quasi-Complete Separation in Logistic Regression',
          subtitle:
            'Why perfect prediction sends β̂ → ∞, collapses Fisher Information to zero, and causes Wald p-values to report false non-significance',
          tag: 'Internals · Separation Trap',
          fragments: 2,
          takeaway:
            'Under linear or quasi-complete separation, logistic MLE does not exist (β̂ → ∞); Wald SE explodes faster than β̂ (Hauck–Donner effect), requiring Likelihood Ratio Tests plus L2/MAP Ridge or Firth penalization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <SeparationHauckDonnerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Complete vs. Quasi-Complete Separation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Complete separation:</strong> a hyperplane <MathFormula tex="x^\top \beta > 0" /> predicts{' '}
                      <MathFormula tex="y=1" /> with 0 errors. <strong>Quasi-complete:</strong> common in sparse categorical
                      ads/fraud features—e.g. a rare <code>country=XX</code> bucket with <MathFormula tex="0/40" />{' '}
                      conversions! Unregularized IRLS pushes <MathFormula tex="\hat{\beta}_{\text{XX}} \to -\infty" /> until
                      weights hit machine precision <MathFormula tex="0" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Two Clean Fixes: Ridge MAP &amp; Firth
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Adding an L2 Ridge / Gaussian MAP prior (<MathFormula tex="-\frac{\lambda}{2}\|\beta\|_2^2" />)
                      modifies Fisher scoring to <MathFormula tex="(X^\top W X + \lambda I)" />, guaranteeing strict
                      concavity and bounded weights. For small-sample inference where you still want minimal bias,{' '}
                      <strong>Firth’s penalized likelihood</strong> adds{' '}
                      <MathFormula tex="\frac{1}{2}\ln\det I(\beta)" /> (Jeffreys invariant prior).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the separation diagram above from left to right: when a feature cleanly separates all{' '}
                <MathFormula tex="y=0" /> and <MathFormula tex="y=1" /> cases, making the logistic S-curve steeper and
                steeper (<MathFormula tex="\hat{\beta} \to +\infty" />) pushes predicted probabilities ever closer to
                0 and 1, continuously raising the log-likelihood without ever reaching a finite peak! As{' '}
                <MathFormula tex="\hat{p}_i \to 0" /> or <MathFormula tex="1" />, the IRLS variance weight{' '}
                <MathFormula tex="W_{ii} = \hat{p}_i(1-\hat{p}_i) \to 0" />, making Fisher Information collapse to zero
                and exploding <MathFormula tex="\mathrm{SE}(\hat{\beta}) = 1/\sqrt{\mathcal{I}(\hat{\beta})}" /> even
                faster than <MathFormula tex="\hat{\beta}" /> grows!
              </p>
              <p>
                Notice how deceptive the <strong>Hauck–Donner effect</strong> (1977) is in automated feature-importance
                reports: an engineer looks at the Logistic regression summary table, sees{' '}
                <MathFormula tex="\hat{\beta} = 18.4, \;\mathrm{SE} = 3100, \; p = 0.995" />, and mistakenly drops the
                single strongest predictive feature in the entire model! Always cross-check against Wilks LRT{' '}
                <MathFormula tex="\Delta D" /> or fit with L2 regularization.
              </p>
            </>
          ),
          terms: [
            'Linear / Quasi-Complete Separation',
            'Hauck–Donner Effect & Firth Penalization',
          ],
          references: [
            {
              label: "Wald's Test as Applied to Hypotheses in Logit Analysis",
              authors: 'W. W. Hauck & A. Donner',
              venue: 'Journal of the American Statistical Association, 72(360): 851–853',
              year: 1977,
              note: 'Proved Wald z-statistics collapse to 0 under extreme log-odds / separation.',
            },
            {
              label: 'Bias Reduction of Maximum Likelihood Estimates',
              authors: 'D. Firth',
              venue: 'Biometrika, 80(1): 27–38',
              year: 1993,
              note: 'Jeffreys-prior penalization removing first-order MLE bias and curing separation.',
            },
          ],
        },
        {
          id: 'overdispersion-collinearity-and-link-misspec',
          title: 'Overdispersion (Quasi-Poisson vs. NegBin), Collinearity & Link Misspecification',
          subtitle:
            'Why real-world counts violate Var(Y) = E[Y], how collinearity destabilizes XᵀWX, and catching bad link assumptions',
          tag: 'Internals · GLM Traps',
          fragments: 3,
          takeaway:
            'When Poisson count variance exceeds the mean (φ̂ > 1), use Quasi-Poisson (Var = φμ) or Negative Binomial (Var = μ + αμ²); diagnose collinearity via Fisher matrix conditioning and link errors via calibration/Pregibon checks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Poisson Overdispersion
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Poisson forces <MathFormula tex="\mathrm{Var}(Y)=\mu" />. Bursty retries or latent user heterogeneity
                      make <MathFormula tex="\mathrm{Var}(Y) \gg \mu" />! Check Pearson dispersion{' '}
                      <MathFormula tex="\hat{\phi} = \frac{1}{n-p}\sum \frac{(y_i-\hat{\mu}_i)^2}{\hat{\mu}_i}" />.
                      If <MathFormula tex="\hat{\phi}=4" />, raw Poisson SEs are <MathFormula tex="2\times" /> too small.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Quasi-Poisson vs. NegBin
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>Quasi-Poisson</strong> keeps point <MathFormula tex="\hat{\beta}" /> identical and scales
                      SEs by <MathFormula tex="\sqrt{\hat{\phi}}" /> (<MathFormula tex="\mathrm{Var} = \phi\mu" />).{' '}
                      <strong>Negative Binomial (NegBin)</strong> models latent Gamma rate heterogeneity (
                      <MathFormula tex="\mathrm{Var} = \mu + \alpha\mu^2" />), giving a full likelihood for LRT, AIC, and
                      prediction intervals!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. Collinearity &amp; Link Errors
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Correlated features make <MathFormula tex="X^\top W X" /> ill-conditioned (inflating SEs and flipping
                      signs; check weighted VIF). <strong>Link misspecification</strong> (e.g., Identity OLS on CTRs or
                      skewed counts) predicts impossible values (<MathFormula tex="\hat{p} &lt; 0" />) — catch it with
                      Pregibon’s <MathFormula tex="\hat{\eta}^2" /> test &amp; calibration curves!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="Zero-Inflation vs. Plain Overdispersion">
                If your telemetry has massive excess zeros (e.g., 92% of user sessions trigger 0 crashes while 8% trigger
                bursts of 5–40), check whether a <strong>Zero-Inflated Poisson / NegBin (ZIP/ZINB)</strong> or{' '}
                <strong>Hurdle model</strong> fits structural zeros better than plain NegBin!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the variance-weight difference between <strong>Quasi-Poisson</strong> (<MathFormula tex="\phi\mu" />)
                and <strong>Negative Binomial</strong> (<MathFormula tex="\mu + \alpha\mu^2" />): Quasi-Poisson gives
                higher IRLS weight to large-<MathFormula tex="\mu" /> observations, whereas Negative Binomial weights
                moderate counts more evenly because quadratic <MathFormula tex="\alpha\mu^2" /> dominates at large{' '}
                <MathFormula tex="\mu" />!
              </p>
            </>
          ),
          terms: [
            'Poisson Overdispersion (φ̂ > 1)',
            'Quasi-Poisson vs. Negative Binomial',
            'Link Misspecification (Pregibon Test)',
          ],
          references: [
            {
              label: 'Goodness of Link Tests for Generalized Linear Models',
              authors: 'D. Pregibon',
              venue: 'Journal of the Royal Statistical Society: Series C, 29(1): 15–24',
              year: 1980,
              note: 'Score test adding η̂² to detect link misspecification in GLMs.',
            },
          ],
        },
        {
          id: 'check-glm-failures',
          title: 'Diagnostic Check: Separation, Overdispersion & Link Selection',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.2',
          fragments: 0,
          takeaway:
            'Separation causes β̂ → ∞ and Hauck–Donner Wald failure (fixed by LRT + Ridge/Firth); Poisson φ̂ > 1.5 requires Quasi-Poisson or Negative Binomial to prevent false-positive p-values.',
          visual: (
            <CheckQuestion
              scenario="A Staff Engineer audits two models: (1) A Logistic fraud classifier where a new rule feature 'is_tor_exit = 1' has 100% fraud (38/38 positive), and the unregularized GLM prints β̂ = 19.2, SE = 4,100, Wald p = 0.996; (2) A Poisson GLM of per-tenant API retry counts reporting Pearson dispersion φ̂ = 6.25."
              prompt="What is the correct diagnosis and fix for BOTH models?"
              options={[
                {
                  id: 'a',
                  label: 'Drop is_tor_exit immediately because Wald p = 0.996 proves it is useless, and keep the Poisson GLM since φ̂ > 1 increases power safely',
                  detail: 'Wald p-values are always trustworthy, and overdispersion makes Poisson conservative.',
                },
                {
                  id: 'b',
                  label: 'Keep unregularized Logistic MLE and switch Poisson to Identity OLS so variance stays constant',
                  detail: 'OLS handles overdispersed counts without link distortion.',
                },
                {
                  id: 'c',
                  label: 'Model 1 suffers quasi-complete separation + Hauck–Donner Wald collapse (use Wilks LRT + L2 Ridge or Firth penalization); Model 2 is heavily overdispersed (Poisson SEs are √6.25 = 2.5× too narrow—switch to Negative Binomial or Quasi-Poisson)',
                  detail: 'Separation flattens Fisher info I(β̂)→0 while LRT stays huge; φ̂ = 6.25 inflates true variance 6.25× above μ.',
                },
                {
                  id: 'd',
                  label: 'Model 1 suffers from Poisson overdispersion, and Model 2 needs a smaller IRLS convergence tolerance',
                  detail: 'Tightening IRLS tolerance fixes count variance misspecification.',
                },
              ]}
              correctId="c"
              explanation="In Model 1, 38/38 fraud creates quasi-complete separation: IRLS drives β̂ → ∞, flattening p(1−p) → 0 and making Wald SE explode faster than β̂ (Hauck–Donner effect, false p = 0.996!). Using Wilks LRT or L2/Firth penalization restores valid inference. In Model 2, φ̂ = 6.25 means true variance is 6.25× the Poisson assumption, shrinking raw Poisson SEs by √6.25 = 2.5× and flooding alerts with false positives until you switch to Negative Binomial or Quasi-Poisson."
            />
          ),
          notes: (
            <>
              <p>
                Memorize that quick mental diagnostic: whenever you see <MathFormula tex="|\hat{\beta}| &gt; 8" /> paired
                with a gigantic SE in Logistic regression, think <strong>separation + Hauck–Donner</strong> immediately!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'lab-sota-and-staff-glm-prod',
      number: '7.2.3',
      title: 'Interactive Fisher/GLM Lab, 2024–2026 SOTA & Staff Production Telemetry',
      depth: 'sota',
      summary:
        'Explore Cauchy tails, Rao–Blackwell CRLB, Logistic separation, and Poisson overdispersion in FisherCrlbGlmLab; master 2024–2026 Split Conformal Prediction & glmnet coordinate descent; and deploy Staff-level Ads CTR calibration, offset count telemetry, and nested ANOVA F-gates.',
      prerequisites: [
        'Sections 7.1.1–7.1.3 (Estimation Theory, Exponential Families & CRLB)',
        'Sections 7.2.1–7.2.2 (GLMs, IRLS & Failure Modes)',
      ],
      terms: [
        'Split Conformal Prediction',
        'Cyclic Coordinate Descent (glmnet)',
        'Ads CTR Canonical Calibration',
        'Exposure Offset & Nested ANOVA F-Test',
      ],
      slides: [
        {
          id: 'fisher-crlb-glm-lab-slide',
          title: 'Interactive Lab: Cauchy Tails, CRLB, IRLS Separation & Overdispersion',
          subtitle:
            'Predict–Observe–Explain (POE) across 4 regimes: Mean vs. Median on Cauchy, Rao–Blackwell vs. CRLB, Logistic Separation, and Poisson Overdispersion',
          tag: 'SOTA · Interactive POE Lab',
          fragments: 0,
          takeaway:
            'Interactive exploration confirms: medians beat means on Cauchy tails, Rao–Blackwell collapses variance to the CRLB, separation breaks Wald SEs, and φ̂ > 1 breaks raw Poisson intervals.',
          visual: <FisherCrlbGlmLab />,
          notes: (
            <>
              <p>
                Walk through all 4 presets in <strong>Predict–Observe–Explain (POE)</strong> order:
              </p>
              <ol>
                <li>
                  <strong>1. Mean vs. Median (Cauchy):</strong> Watch Sample Mean stay frozen at IQR = 2.00 on Cauchy while
                  Sample Median shrinks cleanly as <MathFormula tex="O(1/\sqrt{n})" />.
                </li>
                <li>
                  <strong>2. Rao–Blackwell &amp; CRLB:</strong> Watch conditioning on <MathFormula tex="S = \sum X_i" />{' '}
                  drop Poisson zero-rate variance 60.7× right down to the finite-sample Cramér–Rao floor.
                </li>
                <li>
                  <strong>3. IRLS &amp; Separation:</strong> Watch <MathFormula tex="\hat{\beta} \to \infty" /> trigger
                  Hauck–Donner Wald collapse (<MathFormula tex="p = 0.99" />), cured by L2 Ridge regularization.
                </li>
                <li>
                  <strong>4. Poisson Overdispersion:</strong> Watch <MathFormula tex="\hat{\phi} = 4.20" /> double SE
                  width via Quasi-Poisson and Negative Binomial.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'sota-conformal-and-glmnet',
          title: '2024–2026 SOTA: Split Conformal Prediction & Scalable glmnet Solvers',
          subtitle:
            'Distribution-free finite-sample coverage guarantees on top of any GLM/ML predictor, plus elastic-net cyclic coordinate descent at million-feature scale',
          tag: 'SOTA · 2024–2026 Modern Stack',
          fragments: 2,
          takeaway:
            'Split Conformal Prediction delivers exact finite-sample P(Y_new ∈ C(X_new)) ≥ 1−α with zero distributional assumptions, while glmnet coordinate descent solves L1/L2-penalized GLMs across 10⁶ sparse features.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. Distribution-Free Split Conformal Prediction
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Classic GLM prediction intervals break under skewness or link misspecification.{' '}
                      <strong>Split Conformal</strong> (Vovk et al.; Angelopoulos &amp; Bates 2023/2024) scores a
                      held-out calibration set <MathFormula tex="s_i = |y_i - \hat{f}(x_i)|" /> (or quantile residuals in{' '}
                      <strong>Conformalized Quantile Regression [CQR]</strong>), takes{' '}
                      <MathFormula tex="\hat{q}" /> at rank{' '}
                      <MathFormula tex="\lceil(n_{\text{cal}}+1)(1-\alpha)\rceil / n_{\text{cal}}" />, and outputs{' '}
                      <MathFormula tex="\hat{f}(x_{\text{new}}) \pm \hat{q}" />—guaranteeing exact finite-sample{' '}
                      <MathFormula tex="\mathbb{P}(Y_{\text{new}} \in C) \ge 1-\alpha" /> under exchangeability!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Scalable Regularized GLMs (glmnet / Proximal CD)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Forming <MathFormula tex="(X^\top W X)^{-1}" /> costs <MathFormula tex="O(np^2 + p^3)" />—infeasible
                      when <MathFormula tex="p = 10^6" /> ad IDs! <strong>glmnet</strong> (Friedman, Hastie &amp;
                      Tibshirani) and modern Python/Rust engines (<code>glum</code>, <code>scikit-learn</code>) wrap
                      penalized IRLS quadratic subproblems inside <strong>cyclic coordinate descent</strong> with{' '}
                      <strong>Sequential Strong Rules</strong> and warm starts—solving full elastic-net paths in{' '}
                      <MathFormula tex="O(\text{nnz}(X))" />!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="2024–2026 Adoption: Adaptive Conformal Inference (ACI) &amp; MAPIE">
                Open-source libraries like <code>MAPIE</code> and <code>TorchCP</code> (2024–2026) extend Split Conformal
                to heteroscedastic CQR, Adaptive Prediction Sets (APS) for multi-class GLMs, and Gibbs–Candès{' '}
                <strong>Adaptive Conformal Inference (ACI)</strong> that dynamically adjusts <MathFormula tex="\alpha_t" />{' '}
                to maintain rolling calibration even under non-stationary distribution drift!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the exchangeability proof behind <strong>Split Conformal Prediction</strong> is shockingly simple:
                because <MathFormula tex="s_1, \dots, s_{n_{\text{cal}}}, s_{\text{new}}" /> are exchangeable draws, the
                rank of <MathFormula tex="s_{\text{new}}" /> among <MathFormula tex="n_{\text{cal}}+1" /> values is
                uniform on <MathFormula tex="\{1,\dots,n_{\text{cal}}+1\}" />—no Gaussianity, no asymptotics, no true
                model specification needed!
              </p>
            </>
          ),
          terms: ['Split Conformal Prediction', 'Cyclic Coordinate Descent (glmnet)'],
          references: [
            {
              label: 'Conformal Prediction: A Gentle Introduction',
              authors: 'A. N. Angelopoulos & S. Bates',
              venue: 'Foundations and Trends in Machine Learning, 16(4): 494–591',
              year: 2023,
              note: 'Modern reference on Split Conformal, CQR, and APS classification sets.',
            },
            {
              label: 'Regularization Paths for Generalized Linear Models via Coordinate Descent',
              authors: 'J. Friedman, T. Hastie & R. Tibshirani',
              venue: 'Journal of Statistical Software, 33(1): 1–22',
              year: 2010,
              note: 'Foundational glmnet algorithm pairing IRLS outer loops with cyclic coordinate descent.',
            },
          ],
        },
        {
          id: 'staff-production-ctr-telemetry-anova',
          title: 'Staff Production Playbook: Ads CTR Calibration, Offsets & ANOVA F-Gates',
          subtitle:
            'Deploying calibrated log-loss classifiers, exposure-offset count models, and nested F / Deviance release gates in production',
          tag: 'Staff Prod · Playbook',
          fragments: 3,
          takeaway:
            'Canonical logit MLE guarantees exact group mean calibration (∑p̂ = ∑y); telemetry GLMs use ln(exposure) offsets + φ̂ dispersion gates; nested ANOVA F-tests and ΔD LRTs gate feature complexity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Ads CTR Log-Loss Calibration
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      In RTB auctions, bid <MathFormula tex="= \hat{p}_{\text{CTR}} \cdot V" /> requires exact
                      calibration! At canonical logit MLE, score <MathFormula tex="X^\top(y - \hat{p}) = 0" /> ensures{' '}
                      <MathFormula tex="\sum \hat{p}_i = \sum y_i" /> globally and inside every one-hot slice. For
                      trees/neural nets, fit <strong>Platt scaling</strong> (1D logistic GLM on logits) and monitor{' '}
                      <strong>ECE</strong> &amp; Normalized Cross-Entropy (NE).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Telemetry Offsets &amp; φ̂ Gate
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Never regress raw request/error counts when bucket durations <MathFormula tex="T_i" /> or traffic{' '}
                      <MathFormula tex="N_i" /> vary! Model rate <MathFormula tex="\mu_i/T_i" /> via fixed{' '}
                      <strong>offset</strong> <MathFormula tex="\ln \mu_i = \ln T_i + x_i^\top\beta" /> (coefficient
                      pinned at 1.0). Gate dashboards on <MathFormula tex="\hat{\phi} = \chi^2_{\text{Pearson}}/(n-p)" />
                      : auto-upgrade Poisson <MathFormula tex="\to" /> NegBin when <MathFormula tex="\hat{\phi} &gt; 1.5" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Nested ANOVA F &amp; Deviance Gates
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Before shipping <MathFormula tex="q" /> new latency/cost features on <MathFormula tex="n" /> runs,
                      gate with exact nested{' '}
                      <MathFormula tex="F = \frac{(\mathrm{RSS}_{\text{red}} - \mathrm{RSS}_{\text{full}})/q}{\mathrm{RSS}_{\text{full}}/(n-p)} \sim F_{q, n-p}" />{' '}
                      (or quasi-likelihood{' '}
                      <MathFormula tex="F = \frac{(D_{\text{red}} - D_{\text{full}})/q}{\hat{\phi}} \sim F_{q, n-p}" />
                      )—preventing overfitting from noisy high-cardinality embeddings!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Production Sizing Check: Log-Loss vs. Calibration Drift">
                Remember that L2 regularization in logistic regression shrinks predicted log-odds toward zero (slightly
                under-predicting extreme <MathFormula tex="p" /> near 0 or 1), and downsampling negatives in CTR training
                shifts the intercept by <MathFormula tex="-\ln(r_{\text{neg}})" />. Always apply the prior-odds offset
                correction <MathFormula tex="\eta_{\text{cal}} = \eta_{\text{sampled}} + \ln(r_{\text{neg}})" /> before
                bidding!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three production pillars above: (1) <strong>CTR calibration</strong> ensures predicted
                click probabilities average to the true click rate—essential whenever downstream auctions multiply{' '}
                <MathFormula tex="\hat{p} \times \text{value}" /> (recall <em>Expected Calibration Error [ECE]</em>{' '}
                measures the average gap between predicted and observed click frequency across probability buckets);
                (2) <strong>exposure offsets</strong> prevent conflating "more traffic" with "higher error rate" by
                fixing the coefficient of <MathFormula tex="\ln T_i" /> to 1; and (3) <strong>nested ANOVA F-gates</strong>{' '}
                test whether extra features reduce residual error significantly more than pure chance noise!
              </p>
              <p>
                That negative-downsampling offset rule is a classic Staff Ads/ML Systems interview essential: if you train
                on 100% of clicks and 10% of non-clicks (<MathFormula tex="r_{\text{neg}} = 0.10" />), every predicted
                probability is biased upward unless you add <MathFormula tex="\ln(0.10) = -2.3026" /> to the logit!
              </p>
            </>
          ),
          terms: ['Ads CTR Canonical Calibration', 'Exposure Offset & Nested ANOVA F-Test'],
        },
        {
          id: 'python-conformal-and-anova-audit',
          title: 'Executable Audit: Split Conformal Coverage & Nested ANOVA F-Gate in Python',
          subtitle:
            'Verifying finite-sample Split Conformal interval coverage on skewed errors and computing an exact nested F-statistic in 25 lines',
          tag: 'Internals · Python Audit',
          fragments: 0,
          takeaway:
            'Split Conformal guarantees ≥ 90% empirical coverage on skewed residuals without assuming Normality, and nested ANOVA F-tests quantify whether q new features genuinely beat residual noise.',
          visual: (
            <CodeWalkthrough
              title="conformal_and_anova_gate.py"
              language="python"
              code={`import math, random

# 1. Split Conformal Prediction (target alpha = 0.10 -> >= 90% coverage)
random.seed(42)
n_cal, n_test, alpha = 200, 1000, 0.10
# Skewed non-Gaussian residuals around predictor f_hat(x) = 2.0 * x
cal_scores = sorted(abs(random.gammavariate(2.0, 5.0) - 10.0) for _ in range(n_cal))
rank_idx = math.ceil((n_cal + 1) * (1.0 - alpha)) - 1  # 0-indexed finite-sample rank
q_hat = cal_scores[min(rank_idx, n_cal - 1)]

covered = sum(
    abs(random.gammavariate(2.0, 5.0) - 10.0) <= q_hat for _ in range(n_test)
)
print(f"Split Conformal q_hat={q_hat:.2f}, empirical coverage={covered/n_test:.3f}")

# 2. Nested ANOVA F-test gating q=3 new features (n=120, full p=8)
rss_red, rss_full, q, n, p = 460.0, 392.0, 3, 120, 8
f_stat = ((rss_red - rss_full) / q) / (rss_full / (n - p))
print(f"Nested F({q}, {n-p}) = {f_stat:.2f}  (gate threshold ~ 2.69 at alpha=0.05)")`}
              steps={[
                {
                  title: '1. Compute Finite-Sample Conformal Quantile q̂',
                  lines: [4, 5, 7, 8, 9],
                  tag: 'Split Conformal',
                  explanation:
                    'Sorts n_cal = 200 calibration residuals from a skewed shifted Gamma distribution and picks index ⌈201·0.90⌉ − 1 = 180.',
                },
                {
                  title: '2. Verify Distribution-Free ≥ 90% Coverage',
                  lines: [11, 12, 13, 14],
                  tag: 'Coverage Audit',
                  explanation:
                    'Evaluates 1,000 fresh skewed draws against ±q̂ (12.44): achieves 0.934 empirical coverage (≥ 0.90) with zero Gaussian assumption!',
                },
                {
                  title: '3. Exact Nested ANOVA F-Test Release Gate',
                  lines: [17, 18, 19],
                  tag: 'Model Complexity',
                  explanation:
                    'Adding q = 3 features drops RSS from 460 to 392, yielding F(3, 112) = 6.48 > 2.69—confirming real variance explained beyond noise.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the <MathFormula tex="(n_{\text{cal}} + 1)(1 - \alpha)" /> ceiling formula in Line 8: omitting the{' '}
                <MathFormula tex="+1" /> finite-sample adjustment slightly under-covers when{' '}
                <MathFormula tex="n_{\text{cal}}" /> is small. Keeping <MathFormula tex="n_{\text{cal}}+1" /> makes the
                finite-sample coverage bound <MathFormula tex="\ge 1-\alpha" /> mathematically exact!
              </p>
            </>
          ),
        },
        {
          id: 'check-ch6-synthesis',
          title: 'Concluding Synthesis Check: Estimation Theory, GLMs & Production Calibration',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.3',
          fragments: 0,
          takeaway:
            'Combine CRLB/sufficiency foundations, canonical GLM calibration, negative-downsampling logit correction, exposure offsets, and distribution-free Split Conformal intervals in production ML & telemetry.',
          visual: (
            <CheckQuestion
              scenario="A Staff Engineer launches an Ads CTR & Latency Telemetry platform: (I) CTR logistic regression is trained on 100% of clicks and 10% of sampled non-clicks (r_neg = 0.10); (II) Hourly API error-count regression tracks variable window lengths T_i and exhibits Pearson dispersion φ̂ = 3.8; (III) Tail-latency prediction intervals must guarantee ≥ 90% empirical coverage on skewed non-Gaussian residuals."
              prompt="Which combination of statistical fixes is completely accurate?"
              options={[
                {
                  id: 'a',
                  label: '(I) Multiply predicted CTR probabilities directly by 0.10; (II) Divide counts by T_i and use raw Poisson; (III) Use OLS ± 1.645·σ intervals',
                  detail: 'Linearly scaling probabilities preserves log-odds calibration, and Gaussian z-intervals cover skewed errors.',
                },
                {
                  id: 'b',
                  label: '(I) Add ln(0.10) = −2.3026 to the logit η before applying sigmoid (restoring calibrated CTR); (II) Include ln(T_i) as an exposure offset with coefficient pinned to 1 and switch to Negative Binomial / Quasi-Poisson for φ̂ = 3.8; (III) Calibrate ±q̂ via Split Conformal Prediction at rank ⌈(n_cal+1)·0.90⌉',
                  detail: 'Prior-odds logit shift fixes sampling bias; exposure offset + NegBin handles rate denominators & overdispersion; Split Conformal guarantees ≥ 90% finite-sample coverage.',
                },
                {
                  id: 'c',
                  label: '(I) Leave logits unadjusted because canonical logit score Xᵀ(y − p̂) = 0 auto-corrects downsampling; (II) Drop T_i from the model; (III) Replace Split Conformal with Wald SEs',
                  detail: 'Score calibration matches the downsampled training target, not the true population.',
                },
                {
                  id: 'd',
                  label: '(I) Replace Logistic with Gamma GLM; (II) Use Cauchy sample mean to estimate φ̂; (III) Use Rao–Blackwell UMVUE intervals',
                  detail: 'Gamma models binary clicks and Cauchy sample means converge rapidly.',
                },
              ]}
              correctId="b"
              explanation="(I) By Bayes’ rule in log-odds, downsampling negatives by r_neg shifts logit(P_sampled) = logit(P_true) − ln(r_neg), so adding ln(0.10) = −2.3026 restores calibrated CTR bids. (II) Variable exposure T_i enters log-rate GLMs as an offset ln(T_i) (pinned slope 1), and φ̂ = 3.8 demands Negative Binomial or Quasi-Poisson instead of raw Poisson. (III) Split Conformal guarantees ≥ 90% finite-sample coverage without Gaussian error assumptions."
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing <strong>Chapter 7: Parametric Estimation Theory, Exponential Families &amp;
                Generalized Linear Models</strong>! You now bridge exact sampling laws (<MathFormula tex="\chi^2, t, F" />),
                Sufficiency &amp; Rao–Blackwell, Fisher Information &amp; CRLB, and Gauss–Markov BLUE directly into IRLS
                GLMs, separation/overdispersion diagnostics, Split Conformal Prediction, and production telemetry. Next in
                Chapter 8, we apply these foundations to{' '}
                <strong>Statistical Inference, Sequential Testing &amp; Production A/B Pitfalls</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
