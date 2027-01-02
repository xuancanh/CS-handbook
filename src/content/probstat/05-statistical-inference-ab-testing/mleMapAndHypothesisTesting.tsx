import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function LikelihoodVsProbabilitySvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Probability P(X | theta) varying data with fixed parameter theta and Likelihood L(theta; x) varying parameter theta with fixed observed data x"
    >
      {/* Left Panel: Probability */}
      <rect x="14" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Probability: Fixed θ, Varying Future Data X
      </text>
      <text x="30" y="48" fontSize="9.5" fill="var(--text-muted)">
        P(X = k | θ = 0.5) sums to 1.0 across all k ∈ &#123;0,…,n&#125;
      </text>

      {/* Binomial bars for n=10, p=0.5 */}
      <line x1="46" y1="158" x2="380" y2="158" stroke="var(--border-strong)" strokeWidth="1.4" />
      {[
        { k: 1, h: 6 },
        { k: 2, h: 18 },
        { k: 3, h: 42 },
        { k: 4, h: 74 },
        { k: 5, h: 90 },
        { k: 6, h: 74 },
        { k: 7, h: 42 },
        { k: 8, h: 18 },
        { k: 9, h: 6 },
      ].map((b, idx) => (
        <g key={b.k}>
          <rect
            x={60 + idx * 33}
            y={158 - b.h}
            width="22"
            height={b.h}
            rx="3"
            fill={b.k === 7 ? 'var(--teal-soft)' : 'var(--accent-soft)'}
            stroke={b.k === 7 ? 'var(--teal)' : 'var(--accent)'}
            strokeWidth={b.k === 7 ? 1.8 : 1.2}
          />
          <text
            x={71 + idx * 33}
            y="172"
            textAnchor="middle"
            fontSize="8.8"
            fontFamily="var(--font-mono)"
            fill="var(--text-muted)"
          >
            {b.k}
          </text>
        </g>
      ))}
      <rect x="46" y="180" width="334" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="213" y="193.5" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ∑_k P(X = k | θ) = 1.0  (Generative distribution)
      </text>

      {/* Right Panel: Likelihood */}
      <rect x="418" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. Likelihood: Fixed Data k = 7 / 10, Varying θ
      </text>
      <text x="434" y="48" fontSize="9.5" fill="var(--text-muted)">
        L(θ; k=7) = C(10,7) θ⁷ (1−θ)³ is NOT a density in θ!
      </text>

      {/* Axes */}
      <line x1="452" y1="158" x2="784" y2="158" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="452" y1="64" x2="452" y2="158" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Likelihood curve peaking at theta = 0.7 */}
      <path
        d="M 452 158 Q 520 157 570 144 Q 625 124 684 72 Q 726 98 780 158"
        fill="var(--teal-soft)"
        fillOpacity="0.65"
        stroke="var(--teal)"
        strokeWidth="2.4"
      />

      {/* MLE peak marker */}
      <line x1="684" y1="72" x2="684" y2="158" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 3" />
      <circle cx="684" cy="72" r="4.5" fill="var(--ok)" />
      <rect x="598" y="54" width="166" height="18" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="681" y="66.5" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        θ̂_MLE = k/n = 0.70
      </text>

      <text x="452" y="172" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        θ = 0
      </text>
      <text x="684" y="172" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.70
      </text>
      <text x="780" y="172" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        θ = 1
      </text>

      <rect x="448" y="180" width="338" height="20" rx="4" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="617" y="193.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Maximize ℓ(θ) = log L(θ; x) → turns products into sums!
      </text>
    </svg>
  );
}

function HypothesisTestingErrorsSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Null distribution H0 and Alternative distribution H1 showing critical threshold z_alpha, Type I error alpha, Type II error beta, and statistical power 1 - beta"
    >
      {/* Left: H0 vs H1 curves */}
      <rect x="14" y="10" width="496" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Null (H₀) vs. Alternative (H₁) Distributions &amp; Decision Threshold
      </text>
      <text x="30" y="48" fontSize="9.5" fill="var(--text-muted)">
        Moving the threshold right shrinks Type I error (α) but grows Type II error (β)
      </text>

      {/* Baseline */}
      <line x1="36" y1="164" x2="490" y2="164" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* H0 bell curve centered at x=170 */}
      <path
        d="M 46 164 C 90 163 116 140 138 102 C 154 74 162 66 170 66 C 178 66 186 74 202 102 C 224 140 250 163 294 164 Z"
        fill="var(--accent-soft)"
        fillOpacity="0.55"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      <text x="170" y="59" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        H₀: Δ = 0
      </text>

      {/* H1 bell curve centered at x=330 */}
      <path
        d="M 206 164 C 250 163 276 140 298 102 C 314 74 322 66 330 66 C 338 66 346 74 362 102 C 384 140 410 163 454 164 Z"
        fill="var(--teal-soft)"
        fillOpacity="0.5"
        stroke="var(--teal)"
        strokeWidth="2"
      />
      <text x="330" y="59" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        H₁: Δ = δ₁ (&gt; 0)
      </text>

      {/* Alpha tail highlight (x >= 254 under H0) */}
      <path
        d="M 254 148 C 266 156 278 162 294 164 L 254 164 Z"
        fill="var(--danger)"
        fillOpacity="0.55"
      />

      {/* Beta tail highlight (x <= 254 under H1) */}
      <path
        d="M 206 164 C 226 162 242 155 254 146 L 254 164 Z"
        fill="var(--warn)"
        fillOpacity="0.6"
      />

      {/* Critical threshold line */}
      <line x1="254" y1="62" x2="254" y2="164" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" />
      <text x="254" y="179" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Critical z_α
      </text>

      {/* Annotations */}
      <rect x="34" y="185" width="142" height="19" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="105" y="198" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        α = Type I (False Pos)
      </text>

      <rect x="184" y="185" width="142" height="19" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="255" y="198" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        β = Type II (False Neg)
      </text>

      <rect x="334" y="185" width="162" height="19" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="415" y="198" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Power = 1 − β (True Pos)
      </text>

      {/* Right: 2x2 Confusion Matrix */}
      <rect x="524" y="10" width="282" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="540" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. Decision Matrix &amp; p-Value Truth
      </text>
      <text x="540" y="48" fontSize="9.3" fill="var(--text-muted)">
        p-value = P(T ≥ t_obs | H₀), NOT P(H₀ | data)!
      </text>

      {/* 2x2 Cells */}
      <rect x="540" y="64" width="120" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="600" y="83" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        H₀ True, Keep H₀
      </text>
      <text x="600" y="98" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Prob = 1 − α
      </text>

      <rect x="668" y="64" width="124" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="730" y="83" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        H₀ True, Reject H₀
      </text>
      <text x="730" y="98" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        Type I Error (α)
      </text>

      <rect x="540" y="116" width="120" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="600" y="135" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        H₁ True, Keep H₀
      </text>
      <text x="600" y="150" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--warn)">
        Type II Error (β)
      </text>

      <rect x="668" y="116" width="124" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="730" y="135" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--teal)">
        H₁ True, Reject H₀
      </text>
      <text x="730" y="150" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--teal)">
        Power (1 − β)
      </text>

      <rect x="540" y="168" width="252" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="666" y="188" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Standard target: α = 0.05, Power = 80%
      </text>
    </svg>
  );
}

export const mleMapAndHypothesisTestingTopic: Topic = {
  id: 'probstat-05-mle-map-hypothesis-testing',
  number: '8.1',
  title: 'Point Estimation (MLE vs. MAP) & Hypothesis Testing',
  summary:
    'Maximum Likelihood Estimation (MLE) vs. Maximum A Posteriori (MAP) estimation and its L1/L2 regularization duality, followed by Null Hypothesis Significance Testing (NHST), p-values, Type I/II errors, statistical power, Minimum Detectable Effect (MDE) sample sizing, and CUPED variance reduction.',
  status: 'ready',
  sections: [
    {
      id: 'mle-vs-map-estimation',
      number: '8.1.1',
      title: 'Maximum Likelihood Estimation (MLE) vs. Maximum A Posteriori (MAP)',
      depth: 'concept',
      summary:
        'Estimate unknown parameters θ from observed independent and identically distributed (i.i.d.) data via Maximum Likelihood Estimation (MLE), then introduce prior beliefs via Maximum A Posteriori (MAP) estimation to unify Bayesian shrinkage with L1/L2 regularization.',
      prerequisites: [
        'Chapter 2 (Bayes’ Theorem)',
        'Chapter 3 (Bernoulli & Gaussian Distributions, CLT)',
        'Chapter 7 (Fisher Information, CRLB & Exponential Families)',
      ],
      terms: [
        'Maximum Likelihood Estimation (MLE)',
        'Log-Likelihood Function',
        'Fisher Information & Cramér–Rao Lower Bound (CRLB)',
        'Maximum A Posteriori (MAP)',
        'L1 / L2 Regularization Duality',
      ],
      slides: [
        {
          id: 'mle-likelihood-vs-probability',
          title: 'Likelihood Function & Maximum Likelihood Estimation (MLE)',
          subtitle:
            'Flipping the lens on independent and identically distributed (i.i.d.) data: finding θ that makes observed data most plausible',
          tag: 'Concept · MLE',
          fragments: 2,
          takeaway:
            'Maximum Likelihood Estimation (MLE) maximizes the sum of log-likelihoods ∑ log p(xᵢ | θ) and asymptotically achieves the Cramér–Rao Lower Bound (CRLB) variance.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <LikelihoodVsProbabilitySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Closed-Form MLE Examples</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="n" /> independent and identically distributed (i.i.d.) Bernoulli(
                      <MathFormula tex="p" />) clicks with <MathFormula tex="k" /> conversions, differentiating{' '}
                      <MathFormula tex="\ell(p) = k \ln p + (n-k)\ln(1-p)" /> yields{' '}
                      <MathFormula tex="\hat{p}_{\text{MLE}} = k/n" />. For Gaussian{' '}
                      <MathFormula tex="\mathcal{N}(\mu, \sigma^2)" />,{' '}
                      <MathFormula tex="\hat{\mu}_{\text{MLE}} = \bar{X}" /> and{' '}
                      <MathFormula tex="\hat{\sigma}^2_{\text{MLE}} = \frac{1}{n}\sum (X_i - \bar{X})^2" />{' '}
                      (slightly biased by <MathFormula tex="(n-1)/n" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Asymptotic Optimality &amp; Fisher Information
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Under regularity conditions, MLE is consistent (<MathFormula tex="\hat{\theta}_n \to \theta^*" />),
                      invariant (<MathFormula tex="\widehat{g(\theta)} = g(\hat{\theta})" />), and asymptotically normal:{' '}
                      <MathFormula tex="\sqrt{n}(\hat{\theta}_{\text{MLE}} - \theta^*) \xrightarrow{d} \mathcal{N}(0, \mathcal{I}(\theta^*)^{-1})" />
                      — attaining the <strong>Cramér–Rao Lower Bound (CRLB)</strong> for minimum unbiased variance.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two panels of the diagram above with a tiny coin-flip example: suppose you flip a coin
                4 times and observe <strong>3 Heads, 1 Tail</strong>. <em>Probability</em> fixes the coin fairness (say{' '}
                <MathFormula tex="p = 0.5" />) and asks "what data might occur?" <strong>Likelihood</strong>{' '}
                <MathFormula tex="\mathcal{L}(p; \text{HHHT}) = p^3(1-p)" /> freezes the observed data (HHHT) and sweeps{' '}
                <MathFormula tex="p \in [0, 1]" /> to ask "which parameter makes our observed data most plausible?"
                Checking <MathFormula tex="p = 0.25 \to 0.012" />, <MathFormula tex="p = 0.50 \to 0.063" />, and{' '}
                <MathFormula tex="p = 0.75 \to 0.105" /> peaks right at <MathFormula tex="\hat{p}_{\text{MLE}} = 3/4" />!
              </p>
              <p>
                A frequent point of confusion is treating <MathFormula tex="\mathcal{L}(\theta; x)" /> as a probability
                distribution over <MathFormula tex="\theta" />. It is <strong>not</strong>: integrating{' '}
                <MathFormula tex="\mathcal{L}(\theta; x)" /> over <MathFormula tex="\theta" /> does not equal 1. Instead,
                likelihood measures relative plausibility across candidate parameter values given fixed data{' '}
                <MathFormula tex="x_1,\dots,x_n" />.
              </p>
              <Callout kind="invariant" title="Why Log-Likelihood Is Universal in ML &amp; Systems">
                Taking logs converts numerically underflowing products <MathFormula tex="\prod_{i=1}^n p(x_i \mid \theta)" />{' '}
                into sums <MathFormula tex="\sum_{i=1}^n \ln p(x_i \mid \theta)" /> without changing the argmax, and
                for exponential families (Bernoulli, Poisson, Gaussian) yields a strictly concave objective.
              </Callout>
            </>
          ),
          terms: [
            'Maximum Likelihood Estimation (MLE)',
            'Log-Likelihood Function',
            'Fisher Information & Cramér–Rao Lower Bound (CRLB)',
          ],
          references: [
            {
              label: 'On the Mathematical Foundations of Theoretical Statistics',
              authors: 'R. A. Fisher',
              venue: 'Philosophical Transactions of the Royal Society A, 222: 309–368',
              year: 1922,
              note: 'Origin of likelihood, sufficiency, consistency, and Fisher information.',
            },
            {
              label: 'Statistical Inference (2nd ed.)',
              authors: 'G. Casella & R. L. Berger',
              venue: 'Duxbury Press, Ch. 7 & Ch. 10',
              year: 2002,
              note: 'Cramér–Rao Lower Bound and asymptotic efficiency of MLE.',
            },
          ],
        },
        {
          id: 'map-regularization-duality',
          title: 'Maximum A Posteriori (MAP) Estimation & Regularization Duality',
          subtitle:
            'Adding prior p(θ) via Bayes’ rule turns Maximum A Posteriori (MAP) estimation into penalized log-likelihood (L2 Ridge & L1 Lasso)',
          tag: 'Concept · MAP vs. MLE',
          fragments: 2,
          takeaway:
            'Maximum A Posteriori (MAP) estimation adds log p(θ) to log-likelihood: a Gaussian prior yields L2 (Ridge) weight decay, a Laplace prior yields L1 (Lasso) sparsity, and a Beta prior yields pseudocount smoothing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Derivation
                title="Deriving MAP Estimation and Its Equivalence to Regularized MLE"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Maximize Bayes Posterior Mode',
                    tex: '\\hat{\\theta}_{\\text{MAP}} = \\arg\\max_{\\theta} \\, p(\\theta \\mid x_1,\\dots,x_n) = \\arg\\max_{\\theta} \\, \\frac{p(x_1,\\dots,x_n \\mid \\theta)\\, p(\\theta)}{p(x_1,\\dots,x_n)}',
                    note: 'The marginal evidence p(x) does not depend on θ, so we drop the denominator when maximizing.',
                  },
                  {
                    label: 'Convert to Additive Log-Posterior',
                    tex: '\\hat{\\theta}_{\\text{MAP}} = \\arg\\max_{\\theta} \\left[ \\sum_{i=1}^{n} \\ln p(x_i \\mid \\theta) + \\ln p(\\theta) \\right]',
                    note: 'As n → ∞, the data term grows O(n) while ln p(θ) stays O(1), so MAP converges toward MLE.',
                  },
                  {
                    label: 'Gaussian Prior → L2 (Ridge) Regularization',
                    tex: '\\theta \\sim \\mathcal{N}(0, \\tau^2 I) \\implies \\ln p(\\theta) = -\\frac{\\|\\theta\\|_2^2}{2\\tau^2} + C \\quad\\text{(L2 penalty } \\lambda \\|\\theta\\|_2^2\\text{)}',
                    note: 'For linear regression with noise variance σ², MAP yields Ridge regression with λ = σ² / (2τ²).',
                  },
                  {
                    label: 'Beta(α, β) Prior → Bernoulli Laplace Smoothing',
                    tex: '\\hat{p}_{\\text{MAP}} = \\frac{k + \\alpha - 1}{n + \\alpha + \\beta - 2}, \\qquad \\text{Laplace } (\\alpha=\\beta=2): \\; \\frac{k+1}{n+2}',
                    note: 'Prevents catastrophic 0% or 100% click-through rate estimates when a new ad has n = 3 impressions.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">When MLE Breaks in Production</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Suppose a brand-new landing page sees <MathFormula tex="k=1" /> conversion out of{' '}
                      <MathFormula tex="n=1" /> click. MLE predicts <MathFormula tex="\hat{p}_{\text{MLE}} = 100\%" />!
                      With <MathFormula tex="k=0" /> out of <MathFormula tex="n=5" />, MLE assigns{' '}
                      <MathFormula tex="0\%" /> probability—killing exploration forever.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      MAP Shrinkage &amp; L1 Laplace Prior
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Replacing a Gaussian prior with a sharp-peaked <strong>Laplace prior</strong>{' '}
                      <MathFormula tex="p(\theta_j) \propto \exp(-|\theta_j|/b)" /> gives{' '}
                      <MathFormula tex="\ln p(\theta) = -\frac{1}{b}\|\theta\|_1 + C" />, which is{' '}
                      <strong>L1 (Lasso)</strong> regularization—pushing weak feature weights cleanly to zero.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a subtle geometric caveat: unlike MLE, <strong>MAP is not invariant under nonlinear
                reparameterization</strong>! If you transform <MathFormula tex="\phi = g(\theta)" />, the Jacobian
                factor <MathFormula tex="|\det J|" /> shifts the mode of the posterior density.
              </p>
              <Callout kind="production" title="Empirical Bayes Shrinkage in Ads &amp; Rankings">
                Production click-through-rate (CTR) and conversion pipelines use MAP / Beta-Binomial Empirical Bayes
                shrinkage so low-traffic items borrow strength from the global baseline before accumulating thousands of
                impressions.
              </Callout>
            </>
          ),
          terms: ['Maximum A Posteriori (MAP)', 'L1 / L2 Regularization Duality'],
          references: [
            {
              label: 'All of Statistics: A Concise Course in Statistical Inference',
              authors: 'L. Wasserman',
              venue: 'Springer, Ch. 9 & Ch. 11',
              year: 2004,
              note: 'Parametric MLE vs. Bayesian posterior estimation.',
            },
            {
              label: 'Probabilistic Machine Learning: An Introduction',
              authors: 'K. P. Murphy',
              venue: 'MIT Press, Ch. 4 & Ch. 11',
              year: 2022,
              note: 'MAP estimation and L1/L2 regularization equivalence.',
            },
          ],
        },
        {
          id: 'check-mle-vs-map',
          title: 'Diagnostic Check: MLE vs. MAP Shrinkage & Prior Geometry',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.1',
          fragments: 0,
          takeaway:
            'MAP equals penalized MLE with log p(θ) acting as a finite-sample regularizer (L2 for Gaussian, L1 for Laplace, pseudocounts for Beta), vanishing relative to O(n) data likelihood as n → ∞.',
          visual: (
            <CheckQuestion
              scenario="An ad ranking service estimates per-campaign conversion probability p from k conversions in n impressions. Campaign X has n = 2 impressions and k = 2 conversions. You compare Maximum Likelihood Estimation (MLE) against Maximum A Posteriori (MAP) with a Beta(α = 3, β = 19) prior reflecting the 10% site-wide mode."
              prompt="Which statement accurately compares the MLE and MAP estimates for Campaign X?"
              options={[
                {
                  id: 'a',
                  label: 'MLE outputs 0.10 while MAP outputs 1.00 because the Beta prior amplifies small samples',
                  detail: 'The prior forces small-n campaigns to extreme boundary predictions.',
                },
                {
                  id: 'b',
                  label: 'MLE outputs 1.00 (overfitting n = 2), whereas MAP shrinks toward the prior mode at (2 + 3 − 1) / (2 + 3 + 19 − 2) = 4/22 ≈ 0.182',
                  detail: 'Prior pseudocounts dominate when n is tiny, then fade as n grows large.',
                },
                {
                  id: 'c',
                  label: 'Both MLE and MAP converge to different limits as n → ∞ because the Beta prior never vanishes',
                  detail: 'The log-prior term grows linearly with n alongside the log-likelihood.',
                },
                {
                  id: 'd',
                  label: 'A Gaussian prior on regression weights produces L1 sparsity, whereas a Laplace prior produces L2 Ridge shrinkage',
                  detail: 'Quadratic log-prior corresponds to absolute-value regularization.',
                },
              ]}
              correctId="b"
              explanation="With k = 2, n = 2, MLE gives k/n = 2/2 = 1.00 (100% conversion rate from two clicks!). MAP with Beta(3, 19) adds pseudocounts (α−1 = 2, β−1 = 18), producing (2+2)/(2+20) = 4/22 ≈ 18.2%, smoothly pulling the noisy estimate toward the 10% baseline. As n → ∞, the O(n) log-likelihood overwhelms the O(1) prior, so MAP and MLE converge to the same truth."
            />
          ),
          notes: (
            <>
              <p>
                Always inspect small-<MathFormula tex="n" /> behavior when deploying estimators in production: MLE has
                zero bias-mitigating prior when <MathFormula tex="n=2" />, whereas MAP acts as principled Bayesian
                shrinkage.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'hypothesis-testing-power-mde',
      number: '8.1.2',
      title: 'Hypothesis Testing: p-Values, Type I/II Errors, Power & CUPED',
      depth: 'mechanism',
      summary:
        'Formulate Null Hypothesis Significance Testing (NHST), interpret p-values without inverse-probability fallacies, compute sample sizes from Minimum Detectable Effect (MDE) and Power (1 − β), and cut required traffic using Controlled-Experiment Using Pre-Experiment Data (CUPED).',
      prerequisites: [
        'Section 8.1.1 (MLE & Asymptotic Normality)',
        'Chapter 3 (Central Limit Theorem)',
        'Chapter 7 (t & χ² Sampling Distributions)',
      ],
      terms: [
        'Null Hypothesis Significance Testing (NHST)',
        'p-Value',
        'Type I Error (α) & Type II Error (β)',
        'Statistical Power (1 − β)',
        'Minimum Detectable Effect (MDE)',
        'Confidence Interval (CI)',
        'CUPED (Controlled-Experiment Using Pre-Experiment Data)',
      ],
      slides: [
        {
          id: 'hypothesis-testing-pvalues-power',
          title: 'Null vs. Alternative Hypotheses, p-Values & Error Tradeoffs',
          subtitle:
            'Null Hypothesis Significance Testing (NHST) via Central Limit Theorem (CLT) test statistics: balancing false positives (α) against statistical power (1 − β)',
          tag: 'Mechanism · Hypothesis Testing',
          fragments: 2,
          takeaway:
            'A p-value is P(data at least this extreme | H₀ true) — never P(H₀ true | data) — and lowering Type I error α without adding samples lowers statistical power (1 − β).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <HypothesisTestingErrorsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Two-Sample z-Test via CLT</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For Control <MathFormula tex="A" /> and Treatment <MathFormula tex="B" /> with sample means{' '}
                      <MathFormula tex="\bar{X}_A, \bar{X}_B" />, the Central Limit Theorem (CLT) gives{' '}
                      <MathFormula tex="Z = \frac{\bar{X}_B - \bar{X}_A}{\sqrt{s_A^2/n_A + s_B^2/n_B}} \sim \mathcal{N}(0, 1)" />{' '}
                      under <MathFormula tex="H_0: \mu_B = \mu_A" />. Reject <MathFormula tex="H_0" /> when{' '}
                      <MathFormula tex="p = 2(1 - \Phi(|Z|)) \le \alpha" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. The Classic p-Value Fallacy
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Seeing <MathFormula tex="p = 0.03" /> does <strong>NOT</strong> mean "there is a 3% chance{' '}
                      <MathFormula tex="H_0" /> is true"! By Bayes’ theorem (Chapter 2),{' '}
                      <MathFormula tex="\mathbb{P}(H_0 \mid p \le 0.05)" /> depends heavily on the prior probability{' '}
                      <MathFormula tex="\mathbb{P}(H_1)" /> and statistical power <MathFormula tex="1-\beta" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the two overlapping bell curves in the diagram above carefully: the <strong>left curve</strong> is
                the world where the feature has <em>zero real effect</em> (<MathFormula tex="H_0: \Delta = 0" />), and
                the <strong>right curve</strong> is the world where it has a true lift{' '}
                <MathFormula tex="\Delta &gt; 0" /> (<MathFormula tex="H_1" />). Drawing a vertical decision bar splits
                both curves into four outcomes: the shaded red tail under <MathFormula tex="H_0" /> is the{' '}
                <strong>false-alarm rate</strong> <MathFormula tex="\alpha" /> (Type I error), the shaded orange tail
                under <MathFormula tex="H_1" /> is the <strong>missed-win rate</strong> <MathFormula tex="\beta" /> (Type
                II error), and the remaining bulk under <MathFormula tex="H_1" /> is{' '}
                <strong>statistical power</strong> <MathFormula tex="1 - \beta" />!
              </p>
              <p>
                Think of <MathFormula tex="\alpha" /> and <MathFormula tex="\beta" /> as a seesaw for a fixed sample
                size <MathFormula tex="n" />: tightening <MathFormula tex="\alpha" /> from <MathFormula tex="0.05" /> to{' '}
                <MathFormula tex="0.001" /> shifts the critical threshold rightward, reducing false positives but
                increasing <MathFormula tex="\beta" /> (costing power <MathFormula tex="1-\beta" />).
              </p>
              <Callout kind="pitfall" title="Statistical Significance ≠ Practical Significance">
                With <MathFormula tex="n = 10{,}000{,}000" /> users per arm, a microscopic{' '}
                <MathFormula tex="+0.01\%" /> lift can produce <MathFormula tex="p &lt; 10^{-5}" /> while yielding zero
                business value. Always inspect the <strong>Confidence Interval (CI)</strong> magnitude alongside the
                p-value!
              </Callout>
            </>
          ),
          terms: [
            'Null Hypothesis Significance Testing (NHST)',
            'p-Value',
            'Type I Error (α) & Type II Error (β)',
            'Statistical Power (1 − β)',
          ],
          references: [
            {
              label: 'On the Problem of the Most Efficient Tests of Statistical Hypotheses',
              authors: 'J. Neyman & E. S. Pearson',
              venue: 'Philosophical Transactions of the Royal Society A, 231: 289–337',
              year: 1933,
              note: 'Formalized Type I/II errors, power, and likelihood-ratio optimality.',
            },
            {
              label: 'The ASA Statement on p-Values: Context, Process, and Purpose',
              authors: 'R. L. Wasserstein & N. A. Lazar',
              venue: 'The American Statistician, 70(2): 129–133',
              year: 2016,
              note: 'Canonical clarification of what p-values do and do not measure.',
            },
          ],
        },
        {
          id: 'mde-sample-size-and-cuped',
          title: 'Sample Size Planning (MDE) & Variance Reduction (CUPED)',
          subtitle:
            'Why halving your Minimum Detectable Effect (MDE) costs 4× traffic — and how Controlled-Experiment Using Pre-Experiment Data (CUPED) wins back samples',
          tag: 'Mechanism · Power & CUPED',
          fragments: 3,
          takeaway:
            'Required A/B sample size scales inversely with the square of Minimum Detectable Effect (n ∝ σ² / Δ²); CUPED slashes variance by (1 − ρ²) using pre-experiment covariates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Derivation
                title="Deriving Two-Sample A/B Sample Size per Arm &amp; CUPED Variance Reduction"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Standard Error of Difference (Two Equal Arms)',
                    tex: '\\text{SE}(\\hat{\\Delta}) = \\sqrt{\\frac{\\sigma^2}{n} + \\frac{\\sigma^2}{n}} = \\sigma\\sqrt{\\frac{2}{n}}',
                    note: 'Each arm has n independent users with outcome variance σ² (for Bernoulli p, σ² = p(1−p)).',
                  },
                  {
                    label: 'Power Condition Under Alternative Δ = MDE',
                    tex: '\\frac{\\Delta}{\\sigma\\sqrt{2/n}} \\ge z_{1-\\alpha/2} + z_{1-\\beta} \\implies n \\approx \\frac{2\\,(z_{1-\\alpha/2} + z_{1-\\beta})^2\\, \\sigma^2}{\\Delta^2}',
                    note: 'For α=0.05 (z=1.96) and 80% power (z=0.84), 2(1.96+0.84)² ≈ 15.68, so n ≈ 16 σ² / Δ².',
                  },
                  {
                    label: 'CUPED Control Variate Estimator',
                    tex: 'Y_{\\text{CUPED}, i} = Y_i - \\theta\\,(X_i - \\bar{X}), \\qquad \\theta^* = \\frac{\\operatorname{Cov}(Y, X)}{\\operatorname{Var}(X)}',
                    note: 'Xᵢ is pre-experiment metric (uncorrelated with treatment assignment!). Thus E[Y_CUPED] = E[Y] (zero bias).',
                  },
                  {
                    label: 'Variance Reduction Factor (1 − ρ²)',
                    tex: '\\operatorname{Var}(Y_{\\text{CUPED}}) = \\operatorname{Var}(Y)\\,(1 - \\rho_{X,Y}^2)',
                    note: 'If pre-experiment spend correlates ρ = 0.7 with experiment spend, variance & required n drop by 49%!',
                  },
                ]}
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Quadratic 1/Δ² Scaling
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Detecting a <MathFormula tex="0.5\%" /> lift instead of a <MathFormula tex="1.0\%" /> lift
                      requires <MathFormula tex="4\times" /> the users (or <MathFormula tex="4\times" /> runtime).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Confidence Interval (CI) Duality
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A <MathFormula tex="95\%" /> Confidence Interval (CI){' '}
                      <MathFormula tex="\hat{\Delta} \pm 1.96\,\text{SE}" /> excludes <MathFormula tex="0" /> iff{' '}
                      <MathFormula tex="p &lt; 0.05" />, while showing precision even for non-significant tests.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. CUPED Unbiasedness Invariant
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Never include <em>post-assignment</em> features as <MathFormula tex="X_i" />! Only pre-experiment
                      covariates are independent of treatment, preserving unbiased Average Treatment Effect (ATE).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the algebraic beauty of <strong>CUPED (Controlled-Experiment Using Pre-Experiment Data)</strong>:
                subtracting <MathFormula tex="\theta(X_i - \bar{X})" /> using the pooled pre-experiment mean{' '}
                <MathFormula tex="\bar{X}" /> leaves the Average Treatment Effect (ATE){' '}
                <MathFormula tex="\mathbb{E}[Y_{\text{CUPED}, B}] - \mathbb{E}[Y_{\text{CUPED}, A}]" /> completely
                unchanged because <MathFormula tex="X" /> was measured <em>before</em> randomization!
              </p>
              <Callout kind="production" title="Rule of Thumb: 16 σ² / Δ²">
                At <MathFormula tex="p = 0.10" /> baseline conversion (<MathFormula tex="\sigma^2 = 0.09" />), detecting
                a <MathFormula tex="1\%" /> absolute lift (<MathFormula tex="\Delta = 0.01" />) needs{' '}
                <MathFormula tex="n \approx 16 \times 0.09 / 0.01^2 = 14{,}400" /> users <em>per arm</em>. Detecting{' '}
                <MathFormula tex="0.25\%" /> needs <MathFormula tex="230{,}400" /> per arm!
              </Callout>
            </>
          ),
          terms: [
            'Minimum Detectable Effect (MDE)',
            'Confidence Interval (CI)',
            'CUPED (Controlled-Experiment Using Pre-Experiment Data)',
          ],
          references: [
            {
              label: 'Improving the Sensitivity of Online Controlled Experiments by Utilizing Pre-Experiment Data',
              authors: 'A. Deng, Y. Xu, R. Kohavi & T. Walker',
              venue: 'ACM WSDM, pp. 123–132',
              year: 2013,
              note: 'Introduced CUPED variance reduction in large-scale web A/B testing.',
            },
            {
              label: 'Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing',
              authors: 'R. Kohavi, D. Tang & Y. Xu',
              venue: 'Cambridge University Press',
              year: 2020,
              note: 'Industry reference for power, MDE, and variance reduction.',
            },
          ],
        },
        {
          id: 'check-power-mde-pvalue',
          title: 'Diagnostic Check: Power, MDE Scaling & p-Value Interpretation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.2',
          fragments: 0,
          takeaway:
            'Halving Minimum Detectable Effect (MDE) requires 4× sample size per arm; CUPED reduces variance by (1 − ρ²) using pre-experiment covariates; p-values measure P(data | H₀), never P(H₀ | data).',
          visual: (
            <CheckQuestion
              scenario="Your A/B experiment platform currently runs for 7 days (n = 20,000 users per arm) at α = 0.05 and 80% power to detect a Minimum Detectable Effect (MDE) of Δ = 1.0% absolute lift. Product leadership asks to halve the MDE to Δ = 0.5% while maintaining 80% power."
              prompt="Which statement about the required sample size and variance reduction is correct?"
              options={[
                {
                  id: 'a',
                  label: 'Sample size doubles to 40,000 per arm (14 days), and p ≤ 0.05 proves there is at most a 5% chance the null is true',
                  detail: 'Sample size scales linearly with 1/Δ, and p-values give the posterior probability of H₀.',
                },
                {
                  id: 'b',
                  label: 'Sample size stays 20,000 per arm if you simply raise α from 0.05 to 0.10 without increasing power',
                  detail: 'Changing α leaves Type I error intact and directly halves MDE.',
                },
                {
                  id: 'c',
                  label: 'Adding post-experiment session length as a CUPED covariate shrinks variance by (1 − ρ²) without introducing bias',
                  detail: 'Any correlated covariate from during the experiment is safe to subtract.',
                },
                {
                  id: 'd',
                  label: 'Sample size quadruples to 80,000 per arm (n ∝ 1/Δ²), though CUPED with pre-experiment correlation ρ = 0.7 cuts required samples by ~49%',
                  detail: 'MDE enters squared in n ≈ 16σ²/Δ², and pre-experiment CUPED shrinks σ² by (1 − 0.7²) = 0.51.',
                },
              ]}
              correctId="d"
              explanation="Because n ≈ 2(z_{1-α/2} + z_{1-β})² σ² / Δ², halving Δ multiplies n by 2² = 4 (from 20k to 80k per arm). Using CUPED with a strictly pre-experiment covariate of correlation ρ = 0.7 multiplies σ² by (1 − 0.7²) = 0.51, cutting the needed sample size nearly in half (~40,800 per arm) with zero bias!"
            />
          ),
          notes: (
            <>
              <p>
                Keep the <MathFormula tex="1/\Delta^2" /> law top of mind during experiment reviews: if a team proposes
                testing a subtle UI polish with an expected <MathFormula tex="0.1\%" /> lift, calculate{' '}
                <MathFormula tex="16\sigma^2/\Delta^2" /> immediately—you will often discover the test would need months
                of traffic unless variance is reduced via CUPED or a higher-sensitivity proxy metric.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
