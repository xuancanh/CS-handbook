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

function BetaShrinkageOverviewSvg() {
  const mapX = (pct: number) => 60 + (pct / 60) * 320;
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Conjugate Beta-Binomial updating shrinking noisy 1/2 Click-Through Rate toward the 10% prior while stabilizing 150/1000"
    >
      {/* Left Panel: Beta curves */}
      <rect x="12" y="10" width="398" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--text)">
        A. Conjugate Beta(α₀ + k, β₀ + n − k) Updating
      </text>
      <text x="28" y="47" fontSize="8.4" fill="var(--text-muted)">
        Prior Beta(2, 18) = 20 pseudo-impressions at 10.0% CTR
      </text>

      <line x1="60" y1="168" x2="386" y2="168" stroke="var(--border-strong)" strokeWidth="1.4" />
      {[0, 15, 30, 45, 60].map((pct) => (
        <g key={pct}>
          <line x1={mapX(pct)} y1="62" x2={mapX(pct)} y2="168" stroke="var(--border)" strokeDasharray="3 3" />
          <text x={mapX(pct)} y="182" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {pct}%
          </text>
        </g>
      ))}

      {/* Prior Beta(2, 18) */}
      <path
        d="M 60 168 Q 84 102 114 122 Q 160 160 218 168 Z"
        fill="var(--accent-soft)"
        fillOpacity="0.6"
        stroke="var(--accent)"
        strokeWidth="1.8"
        strokeDasharray="4 3"
      />
      <text x="114" y="96" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Prior: 10.0%
      </text>

      {/* Ad X Posterior Beta(3, 19): wide */}
      <path
        d="M 64 168 Q 108 106 133 116 Q 194 152 254 168 Z"
        fill="var(--warn-soft)"
        fillOpacity="0.58"
        stroke="var(--warn)"
        strokeWidth="2"
      />
      {/* Ad X raw MLE 50% */}
      <line x1={mapX(50)} y1="68" x2={mapX(50)} y2="168" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
      <rect x={mapX(50) - 44} y="60" width="88" height="16" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x={mapX(50)} y="71" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        1/2 MLE: 50%
      </text>

      {/* Ad Y Posterior Beta(152, 868): narrow */}
      <path
        d={`M ${mapX(11)} 168 Q ${mapX(14)} 82 ${mapX(14.9)} 64 Q ${mapX(15.8)} 82 ${mapX(19)} 168 Z`}
        fill="var(--ok-soft)"
        fillOpacity="0.72"
        stroke="var(--ok)"
        strokeWidth="2.2"
      />
      <rect x={mapX(14.9) + 12} y="64" width="124" height="16" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x={mapX(14.9) + 74} y="75" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ad Y Post: 14.9%
      </text>

      <rect x="44" y="188" width="334" height="16" rx="4" fill="var(--accent-soft)" />
      <text x="211" y="199" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Posterior Mean = (α₀ + k) / (α₀ + β₀ + n)
      </text>

      {/* Right Panel: Precision-weighted shrinkage */}
      <rect x="424" y="10" width="384" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="440" y="32" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        B. Convex Combination of Prior &amp; Data
      </text>
      <text x="440" y="47" fontSize="9.2" fill="var(--text-muted)">
        Data weight w = n / (α₀ + β₀ + n) rises smoothly with sample size n
      </text>

      {/* Card 1: Ad X */}
      <rect x="440" y="60" width="352" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--warn-border)" />
      <text x="452" y="77" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Ad X (n = 2, k = 1): Prior dominates (w = 2 / 22 = 9.1%)
      </text>
      <text x="452" y="94" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        E[θ | D] = 0.909·(10.0%) + 0.091·(50.0%) = 13.6%
      </text>
      <text x="452" y="109" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Shrunk −36.4 percentage points away from noisy 50% MLE
      </text>

      {/* Card 2: Ad Y */}
      <rect x="440" y="128" width="352" height="64" rx="7" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="452" y="145" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ad Y (n = 1,000, k = 150): Data dominates (w = 98.0%)
      </text>
      <text x="452" y="162" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        E[θ | D] = 0.020·(10.0%) + 0.980·(15.0%) = 14.9%
      </text>
      <text x="452" y="178" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Evidence overwhelms prior; Ad Y (14.9%) &gt; Ad X (13.6%)
      </text>
    </svg>
  );
}

function McmcConvergenceDiagnosticsSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="MCMC trace plots showing cold-start burn-in, well-mixed stationary chains with R-hat near 1.00, and stuck poorly-mixed chains with R-hat above 1.4"
    >
      {/* Left: Well-mixed with burn-in */}
      <rect x="12" y="10" width="390" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="31" fontSize="11" fontWeight="700" fill="var(--ok)">
        A. Healthy MCMC: Burn-In Discarded + Stationary Mixing
      </text>
      <text x="28" y="46" fontSize="9" fill="var(--text-muted)">
        Multiple dispersed chains converge to the same target band (split-R̂ = 1.002)
      </text>

      {/* Burn-in shaded zone */}
      <rect x="34" y="58" width="96" height="114" rx="4" fill="var(--warn-soft)" fillOpacity="0.65" />
      <line x1="130" y1="58" x2="130" y2="172" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="82" y="72" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Warmup / Burn-in
      </text>

      {/* Stationary band */}
      <line x1="34" y1="115" x2="384" y2="115" stroke="var(--border-strong)" strokeDasharray="3 3" />
      <path
        d="M 36 164 L 64 148 L 94 128 L 128 112 L 154 96 L 178 130 L 204 98 L 230 126 L 258 92 L 286 128 L 314 96 L 342 124 L 370 100 L 384 114"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="2"
      />
      <path
        d="M 36 68 L 66 86 L 98 104 L 130 118 L 156 128 L 182 94 L 208 124 L 234 96 L 262 132 L 290 98 L 318 128 L 346 95 L 372 122 L 384 108"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.8"
      />
      <rect x="148" y="180" width="230" height="18" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="263" y="192" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Post-warmup: R̂ = 1.002 · High ESS
      </text>

      {/* Right: Non-converged / sticky */}
      <rect x="418" y="10" width="390" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="434" y="31" fontSize="11" fontWeight="700" fill="var(--danger)">
        B. Broken MCMC: Sticky Autocorrelation &amp; Mode Trapping
      </text>
      <text x="434" y="46" fontSize="9" fill="var(--text-muted)">
        Between-chain variance B ≫ within-chain variance W → R̂ = 1.48 &gt; 1.01
      </text>

      <line x1="440" y1="115" x2="790" y2="115" stroke="var(--border-strong)" strokeDasharray="3 3" />
      {/* Chain 1 stuck high */}
      <path
        d="M 442 74 L 478 78 L 518 72 L 560 79 L 604 75 L 650 82 L 696 76 L 742 80 L 786 77"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.1"
      />
      {/* Chain 2 drifting slowly low */}
      <path
        d="M 442 158 L 482 154 L 522 149 L 562 146 L 602 141 L 644 139 L 688 134 L 736 132 L 786 128"
        fill="none"
        stroke="var(--warn)"
        strokeWidth="2.1"
      />
      <text x="615" y="66" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Chain 1 trapped in Mode A (ρ₁ ≈ 0.97)
      </text>
      <text x="615" y="164" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Chain 2 slow random-walk drift
      </text>

      <rect x="442" y="180" width="346" height="18" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="615" y="192" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        ABORT INFERENCE: ESS = 19 / 1,000 · R̂ = 1.48
      </text>
    </svg>
  );
}

export const bayesianUpdatingMcmcAndVariationalInferenceTopic: Topic = {
  id: 'bayesian-mcmc-and-variational-inference',
  number: '9.1',
  title: 'Conjugate Bayesian Updating, MCMC (MH / HMC–NUTS) & Variational Inference',
  summary:
    'Progress from exact Beta–Binomial and Normal–Normal conjugate updates (and small-sample CTR shrinkage) to Markov Chain Monte Carlo (Metropolis–Hastings detailed balance, split-R̂/ESS diagnostics, HMC–NUTS gradient geometry) and Variational Inference (ELBO, reverse-KL variance trade-offs, and 2024–2026 SOTA).',
  status: 'ready',
  sections: [
    {
      id: 'conjugate-bayesian-updating',
      number: '9.1.1',
      title: 'Conjugate Bayesian Updating & Small-Sample Shrinkage',
      depth: 'concept',
      summary:
        'Build from Bayes’ rule to closed-form conjugate posteriors (Beta–Binomial and Normal–Normal), hand-trace Click-Through Rate (CTR) shrinkage, and identify exactly when the partition function becomes intractable.',
      prerequisites: [
        'Chapter 2 (probstat-01-bayes): Bayes’ Theorem & Conditioning',
        'Chapter 7 (probstat-08-estimation-exp-families-glms): Canonical Exponential Families',
      ],
      terms: [
        'Conjugate Prior',
        'Beta–Binomial Model',
        'Normal–Normal Precision Update',
        'Empirical Bayes Shrinkage',
        'Marginal Likelihood (Partition Function)',
      ],
      slides: [
        {
          id: 'bayes-conjugacy-intuition',
          title: 'Conjugate Updating: Fixing Noisy Small-Sample Click-Through Rates',
          subtitle:
            'Why raw Maximum Likelihood Estimation (MLE) misranks 1/2 clicks above 150/1,000, and how Conjugate Priors yield closed-form shrinkage',
          tag: 'Concept · Worked Example',
          fragments: 3,
          takeaway:
            'A conjugate prior keeps the posterior in the same distribution family as the prior, shrinking small-n Maximum Likelihood Estimation (MLE) spikes toward prior knowledge with zero numerical integration.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <BetaShrinkageOverviewSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Raw MLE Trap</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Ad X gets <MathFormula tex="1/2" /> clicks (<MathFormula tex="\hat{p}_{\text{MLE}} = 50\%" />); Ad Y
                      gets <MathFormula tex="150/1{,}000" /> (<MathFormula tex="15\%" />). Sorting by raw{' '}
                      <strong>Maximum Likelihood Estimation (MLE)</strong> promotes noise over steady evidence.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Conjugate Beta–Binomial
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Pair prior <MathFormula tex="\text{Beta}(\alpha_0, \beta_0)" /> with Binomial likelihood{' '}
                      <MathFormula tex="k \sim \text{Bin}(n, \theta)" />. Exponent addition gives{' '}
                      <MathFormula tex="\text{Beta}(\alpha_0+k, \beta_0+n-k)" /> in closed form!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Shrinkage Ranking
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Under <MathFormula tex="\text{Beta}(2, 18)" /> (mean 10%), Ad X shrinks to{' '}
                      <MathFormula tex="3/22 = 13.6\%" />, while Ad Y stays at{' '}
                      <MathFormula tex="152/1020 = 14.9\%" />—restoring the true ranking!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the difference between <strong>Maximum A Posteriori (MAP)</strong> point estimation (from Chapter 8)
                and <strong>full Bayesian updating</strong>: MAP returns only a single mode, whereas conjugate updating
                returns the entire posterior distribution—giving exact 95% credible intervals, posterior predictive
                probabilities, and Thompson Sampling draws for online ranking.
              </p>
              <Callout kind="production" title="Empirical Bayes in Ad Ranking &amp; Marketplace Trust Scores">
                Rather than guessing <MathFormula tex="(\alpha_0, \beta_0)" /> by hand, production ranking systems fit
                the global prior hyperparameters via Method of Moments or marginal MLE across historical creatives
                (<strong>Empirical Bayes</strong>), then update each item online in <MathFormula tex="O(1)" /> time via
                two integer additions.
              </Callout>
            </>
          ),
          terms: ['Conjugate Prior', 'Beta–Binomial Model', 'Empirical Bayes Shrinkage'],
          references: [
            {
              label: 'Bayesian Data Analysis (3rd ed.)',
              authors: 'A. Gelman, J. B. Carlin, H. S. Stern, D. B. Dunson, A. Vehtari & D. B. Rubin',
              venue: 'Chapman & Hall/CRC',
              year: 2013,
              note: 'Chapters 2–3 cover single-parameter Beta–Binomial and Normal–Normal conjugacy.',
            },
          ],
        },
        {
          id: 'beta-binomial-normal-normal-derivation',
          title: 'Formal Conjugate Derivations: Beta–Binomial & Normal–Normal Precision',
          subtitle:
            'Two foundational closed-form Bayesian updates: binomial count pseudo-observations and Gaussian precision-weighted means',
          tag: 'Formal Theory · Step-by-Step',
          fragments: 0,
          takeaway:
            'In conjugate families, updating simply adds data counts (Beta–Binomial) or data precisions τ = 1/σ² (Normal–Normal), making sequential streaming updates identical to batch updates.',
          visual: (
            <Derivation
              title="Closed-Form Conjugate Updates: Beta–Binomial & Normal–Normal"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Bayes’ Rule up to Proportionality',
                  tex: String.raw`p(\theta \mid D) = \frac{p(D \mid \theta)\,p(\theta)}{\int p(D \mid \theta')\,p(\theta')\,d\theta'} \propto p(D \mid \theta)\,p(\theta)`,
                  note: 'When prior and likelihood belong to conjugate exponential families, matching the kernel exponents in θ determines the normalized posterior without computing the integral.',
                },
                {
                  label: 'Beta–Binomial Kernel Multiplication',
                  tex: String.raw`p(\theta \mid k, n) \propto \big[\theta^k (1-\theta)^{n-k}\big]\,\big[\theta^{\alpha_0 - 1}(1-\theta)^{\beta_0 - 1}\big] = \theta^{(\alpha_0+k)-1}(1-\theta)^{(\beta_0+n-k)-1}`,
                  note: 'Recognizing the Beta kernel yields θ | k,n ~ Beta(α₀ + k, β₀ + n − k). Prior α₀, β₀ act literally as α₀ prior successes and β₀ prior failures.',
                },
                {
                  label: 'Beta Posterior Mean as Convex Shrinkage',
                  tex: String.raw`\mathbb{E}[\theta \mid D] = \frac{\alpha_0 + k}{\alpha_0 + \beta_0 + n} = \underbrace{\frac{\alpha_0 + \beta_0}{\alpha_0 + \beta_0 + n}}_{1-w}\cdot \frac{\alpha_0}{\alpha_0+\beta_0} + \underbrace{\frac{n}{\alpha_0 + \beta_0 + n}}_{w}\cdot \frac{k}{n}`,
                  note: 'Hand-check Ad X (1/2, Beta(2,18)): (20/22)·0.10 + (2/22)·0.50 = 3/22 = 13.64%. For Ad Y (150/1000): 152/1020 = 14.90%.',
                },
                {
                  label: 'Normal–Normal Conjugacy (Known Likelihood Variance σ²)',
                  tex: String.raw`\theta \sim \mathcal{N}(\mu_0, \sigma_0^2),\;\; x_1,\dots,x_n \stackrel{\text{i.i.d.}}{\sim} \mathcal{N}(\theta, \sigma^2) \;\implies\; \theta \mid \bar{x} \sim \mathcal{N}(\mu_n, \sigma_n^2)`,
                  note: 'Completing the square in the log-posterior exponent shows the posterior remains Gaussian for any sample size n.',
                },
                {
                  label: 'Precision Additivity (τ = 1/σ²)',
                  tex: String.raw`\tau_n = \tau_0 + n\tau_{\text{lik}} = \frac{1}{\sigma_0^2} + \frac{n}{\sigma^2}, \qquad \mu_n = \frac{\tau_0\,\mu_0 + n\tau_{\text{lik}}\,\bar{x}}{\tau_0 + n\tau_{\text{lik}}}`,
                  note: 'Information (precision) adds! With σ₀ = 10 ms, μ₀ = 50 ms, and n = 16 latency samples averaging x̄ = 70 ms (σ = 20 ms): τ₀ = 0.01, nτ_lik = 16/400 = 0.04 → τ_n = 0.05 (σ_n = 4.47 ms), μ_n = (0.01·50 + 0.04·70)/0.05 = 66 ms.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Every exponential family likelihood admits a finite-dimensional <strong>sufficient statistic</strong>{' '}
                <MathFormula tex="T(D)" /> and a natural conjugate prior. Here, <MathFormula tex="(k, n)" /> is sufficient
                for Binomial data, and <MathFormula tex="(n, \bar{x})" /> is sufficient for fixed-variance Gaussian data.
              </p>
              <Callout kind="invariant" title="Sequential Coherence (Order Invariance)">
                Updating batch-by-batch (<MathFormula tex="\text{prior} \to \text{Batch 1} \to \text{Batch 2}" />) yields
                the <em>exact</em> same posterior as pooling all data at once—a defining consistency invariant of
                exact Bayesian updating.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Bayesian Data Analysis (3rd ed.)',
              authors: 'A. Gelman et al.',
              venue: 'Chapman & Hall/CRC',
              year: 2013,
              note: 'Precision-weighted Normal–Normal conjugate posterior equations.',
            },
          ],
        },
        {
          id: 'intractable-partition-function',
          title: 'When Conjugacy Fails: The Intractable Partition Function Curse',
          subtitle:
            'Why hierarchical Generalized Linear Models (GLMs) and non-conjugate priors break closed forms and blow up grid quadrature in O(Gᵈ)',
          tag: 'Mechanism Bridge · Intractability',
          fragments: 3,
          takeaway:
            'Non-conjugate models turn the normalizing evidence Z = ∫ p(D|θ)p(θ) dθ into a d-dimensional integral costing O(Gᵈ) on a grid—forcing us toward MCMC sampling or Variational optimization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ textAlign: 'center', padding: '0.7rem' }}>
                <MathFormula
                  display
                  tex={String.raw`p(\theta \mid D) = \frac{p(D \mid \theta)\,p(\theta)}{Z}, \qquad Z = \int_{\mathbb{R}^d} p(D \mid \theta)\,p(\theta)\,d\theta \;\;(\text{Intractable for } d \gg 1)`}
                />
              </div>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Non-Conjugate Likelihoods
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Even simple Bayesian Logistic Regression (<MathFormula tex="\sigma(w^\top x)" />) with a Gaussian
                      prior has no closed-form integral for <MathFormula tex="Z" />—nor do hierarchical random effects or
                      heavy-tailed Student-t priors.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Grid Quadrature Explosion
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Evaluating <MathFormula tex="G = 50" /> grid points per coordinate in <MathFormula tex="d = 20" />{' '}
                      dimensions requires <MathFormula tex="50^{20} \approx 10^{34}" /> evaluations—and 99.99% of grid
                      volume lies outside the posterior typical set!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      3. Two Escape Hatches
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>1) Markov Chain Monte Carlo (MCMC):</strong> asymptotically exact sampling without{' '}
                      <MathFormula tex="Z" />. <strong>2) Variational Inference (VI):</strong> fast deterministic
                      optimization over a tractable surrogate family.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause to read the denominator <MathFormula tex="Z = \int p(D\mid\theta)p(\theta)\,d\theta" /> in plain
                English: <MathFormula tex="Z" /> (called the <strong>marginal likelihood</strong> or{' '}
                <strong>partition function</strong>) is a single normalizing number ensuring the posterior probabilities
                integrate to 1. Computing it requires summing over <em>every possible parameter vector</em> in{' '}
                <MathFormula tex="d" /> dimensions—impossible on a grid once <MathFormula tex="d &gt; 4" />!
              </p>
              <p>
                Notice what we <em>can</em> always evaluate in <MathFormula tex="O(N)" /> time: the unnormalized joint
                log-density <MathFormula tex="\log \tilde{\pi}(\theta) = \log p(D \mid \theta) + \log p(\theta)" />. Every
                modern Bayesian engine (Stan, PyMC, NumPyro) works directly with{' '}
                <MathFormula tex="\log \tilde{\pi}(\theta)" /> and its gradient{' '}
                <MathFormula tex="\nabla_\theta \log \tilde{\pi}(\theta)" />, bypassing <MathFormula tex="Z" />{' '}
                completely!
              </p>
            </>
          ),
          terms: ['Marginal Likelihood (Partition Function)', 'Curse of Dimensionality'],
        },
      ],
    },
    {
      id: 'mcmc-metropolis-hastings-and-hmc-nuts',
      number: '9.1.2',
      title: 'Markov Chain Monte Carlo (MCMC): Metropolis–Hastings, Diagnostics & HMC–NUTS',
      depth: 'mechanism',
      summary:
        'Cancel the intractable partition function via Metropolis–Hastings detailed balance, enforce convergence with burn-in, split-R̂, and Effective Sample Size (ESS), and overcome O(d²) random-walk collapse using Hamiltonian Monte Carlo (HMC) and No-U-Turn Sampler (NUTS).',
      prerequisites: [
        'Section 9.1.1 (Intractable Partition Function)',
        'Chapter 5 (probstat-04-markov-queueing): Stationary Distributions & Ergodicity',
      ],
      terms: [
        'Markov Chain Monte Carlo (MCMC)',
        'Metropolis–Hastings (MH)',
        'Detailed Balance',
        'Split-R̂ & Effective Sample Size (ESS)',
        'Hamiltonian Monte Carlo (HMC)',
        'No-U-Turn Sampler (NUTS)',
      ],
      slides: [
        {
          id: 'metropolis-hastings-detailed-balance',
          title: 'Metropolis–Hastings (MH): Canceling Z via Detailed Balance',
          subtitle:
            'Constructing an ergodic Markov chain whose stationary distribution equals the exact Bayesian posterior π(θ) without ever computing Z',
          tag: 'Mechanism · Detailed Balance',
          fragments: 0,
          takeaway:
            'Metropolis–Hastings cancels the intractable normalizing constant Z in the ratio p(D|θ′)p(θ′) / [p(D|θ)p(θ)] and guarantees exact stationarity via detailed balance.',
          visual: (
            <Derivation
              title="Metropolis–Hastings (MH) Acceptance Ratio & Detailed Balance Proof"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Target & Proposal Kernel',
                  tex: String.raw`\pi(\theta) = \frac{\tilde{\pi}(\theta)}{Z}, \qquad \theta' \sim q(\theta' \mid \theta)`,
                  note: 'We can evaluate unnormalized π̃(θ) = p(D|θ)p(θ) at any point, and propose candidate θ′ from an easy distribution q(θ′|θ) (e.g., Gaussian N(θ, ε²I)).',
                },
                {
                  label: 'Metropolis–Hastings Acceptance Probability',
                  tex: String.raw`\alpha(\theta \to \theta') = \min\!\left(1,\; \frac{\tilde{\pi}(\theta')\,q(\theta \mid \theta')}{\tilde{\pi}(\theta)\,q(\theta' \mid \theta)}\right)`,
                  note: 'Crucial trick: Z cancels identically in π(θ′)/π(θ) = π̃(θ′)/π̃(θ)! If u ~ Uniform(0,1) ≤ α, move to θ′; otherwise stay at θ (repeat θ in the chain!).',
                },
                {
                  label: 'Detailed Balance Check (θ ≠ θ′)',
                  tex: String.raw`\pi(\theta)\,T(\theta \to \theta') = \pi(\theta)\,q(\theta' \mid \theta)\,\min\!\left(1, \frac{\pi(\theta')q(\theta \mid \theta')}{\pi(\theta)q(\theta' \mid \theta)}\right) = \min\!\big(\pi(\theta)q(\theta'\mid\theta),\; \pi(\theta')q(\theta\mid\theta')\big)`,
                  note: 'The right-hand side is symmetric in θ and θ′, so π(θ)T(θ → θ′) = π(θ′)T(θ′ → θ) holds identically!',
                },
                {
                  label: 'Stationarity Implication',
                  tex: String.raw`\int \pi(\theta)\,T(\theta \to \theta')\,d\theta = \int \pi(\theta')\,T(\theta' \to \theta)\,d\theta = \pi(\theta')\underbrace{\int T(\theta' \to \theta)\,d\theta}_{=1} = \pi(\theta')`,
                  note: 'Detailed balance + irreducibility/aperiodicity guarantees the chain converges to the exact posterior π(θ) as samples N → ∞.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                A classic beginner bug in implementing <strong>Metropolis–Hastings (MH)</strong> is dropping rejected
                proposals from the trace! If a proposal is rejected, you <em>must</em> append the current state{' '}
                <MathFormula tex="\theta^{(t)}" /> again as <MathFormula tex="\theta^{(t+1)}" />; otherwise high-density
                regions where proposals get rejected often are underweighted, breaking detailed balance!
              </p>
              <Callout kind="pitfall" title="Symmetric vs. Asymmetric Proposals">
                For a symmetric Gaussian random walk (<MathFormula tex="q(\theta'\mid\theta) = q(\theta\mid\theta')" />),
                the Hastings correction factor cancels to 1. For positive-domain proposals (e.g., log-normal step on{' '}
                <MathFormula tex="\sigma &gt; 0" />), omitting <MathFormula tex="q(\theta\mid\theta') / q(\theta'\mid\theta)" />{' '}
                silently biases the chain!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Equation of State Calculations by Fast Computing Machines',
              authors: 'N. Metropolis, A. W. Rosenbluth, M. N. Rosenbluth, A. H. Teller & E. Teller',
              venue: 'Journal of Chemical Physics, 21(6): 1087–1092',
              year: 1953,
              note: 'Original symmetric Metropolis algorithm.',
            },
            {
              label: 'Monte Carlo Sampling Methods Using Markov Chains and Their Applications',
              authors: 'W. K. Hastings',
              venue: 'Biometrika, 57(1): 97–109',
              year: 1970,
              note: 'Generalization to asymmetric proposal distributions q(θ′|θ).',
            },
          ],
        },
        {
          id: 'mcmc-diagnostics-burnin-rhat-ess',
          title: 'Markov Chain Monte Carlo (MCMC) Diagnostics: Burn-In, Split-R̂ & ESS',
          subtitle:
            'Why raw MCMC draws are correlated and how to certify convergence via Effective Sample Size (ESS) and Monte Carlo Standard Error (MCSE)',
          tag: 'Internals · Diagnostics',
          fragments: 3,
          takeaway:
            'Never trust an MCMC chain without verifying split-R̂ ≤ 1.01 across ≥ 4 dispersed chains and Effective Sample Size (ESS) ≥ 400 (controlling Monte Carlo Standard Error MCSE = σ / √ESS).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <McmcConvergenceDiagnosticsSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Warmup / Burn-In</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Chains initialized in tails take transient steps to reach the stationary typical set. Discard
                      initial warmup draws (typically 50% in Stan/PyMC) used for step-size &amp; mass-matrix tuning.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Rank-Normalized Split-R̂
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Split each of <MathFormula tex="M \ge 4" /> chains in half and compare between-chain variance{' '}
                      <MathFormula tex="B" /> to within-chain variance <MathFormula tex="W" />:{' '}
                      <MathFormula tex="\hat{R} = \sqrt{\widehat{\text{Var}}^+ / W}" />. Require{' '}
                      <MathFormula tex="\hat{R} \le 1.01" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Effective Sample Size (ESS)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Positive lag-<MathFormula tex="k" /> autocorrelation <MathFormula tex="\rho_k" /> shrinks{' '}
                      <MathFormula tex="N" /> correlated draws to{' '}
                      <MathFormula tex="\text{ESS} = \frac{N}{1 + 2\sum_{k=1}^\infty \rho_k}" />, giving{' '}
                      <strong>Monte Carlo Standard Error (MCSE)</strong> <MathFormula tex="= \sigma / \sqrt{\text{ESS}}" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the trace and autocorrelation plots in the diagram above from left to right: a healthy
                MCMC chain looks like a fuzzy caterpillar bouncing rapidly across the same horizontal band (low
                autocorrelation, split-<MathFormula tex="\hat{R} \le 1.01" /> across multiple chains). A slow, sticky
                chain drifts gradually like a snake, producing high lag-<MathFormula tex="k" /> correlation{' '}
                <MathFormula tex="\rho_k" /> and collapsing Effective Sample Size (<MathFormula tex="\text{ESS}" />) far
                below the raw iteration count <MathFormula tex="N" />!
              </p>
              <p>
                Vehtari et al. (2021) demonstrated that classic Gelman–Rubin <MathFormula tex="\hat{R}" /> misses
                non-stationarity when chains have infinite variance or differ only in tail scale (e.g., one chain in a
                narrow mode, another in a wide mode). Modern probabilistic programming languages compute{' '}
                <strong>rank-normalized, folded split-<MathFormula tex="\hat{R}" /></strong> plus separate{' '}
                <strong>Bulk-ESS</strong> (for means/medians) and <strong>Tail-ESS</strong> (for 5%/95% quantiles).
              </p>
            </>
          ),
          terms: ['Split-R̂ & Effective Sample Size (ESS)', 'Monte Carlo Standard Error (MCSE)', 'Warmup / Burn-In'],
          references: [
            {
              label: 'Rank-Normalization, Folding, and Localization: An Improved R-hat for Assessing Convergence of MCMC',
              authors: 'A. Vehtari, A. Gelman, D. Simpson, B. Carpenter & P.-C. Bürkner',
              venue: 'Bayesian Analysis, 16(2): 667–718',
              year: 2021,
              note: 'Establishes the strict R̂ ≤ 1.01 threshold and Bulk/Tail ESS diagnostics.',
            },
          ],
        },
        {
          id: 'hmc-and-nuts-gradient-geometry',
          title: 'HMC & NUTS: Defeating the O(d²) Random-Walk Curse via Gradients',
          subtitle:
            'How Hamiltonian Monte Carlo (HMC) and the No-U-Turn Sampler (NUTS) replace blind diffusion with symplectic physics on ∇ log π(θ)',
          tag: 'Advanced Trade-Offs · Geometry',
          fragments: 0,
          takeaway:
            'In d dimensions, random-walk Metropolis–Hastings takes O(d²) steps to traverse the typical set, whereas HMC–NUTS uses gradients ∇ log π(θ) and momentum to mix in O(d^(1/4)) evaluations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Why Random-Walk Metropolis–Hastings Fails at High d
                  </div>
                  <p style={{ margin: '0 0 0.35rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    In <MathFormula tex="d" /> dimensions, posterior mass concentrates in a thin{' '}
                    <strong>typical set shell</strong> of radius <MathFormula tex="O(\sqrt{d})" /> and thickness{' '}
                    <MathFormula tex="O(1)" />. Blind isotropic jumps of size <MathFormula tex="\sigma" /> leave the thin
                    shell and get rejected unless <MathFormula tex="\epsilon = O(d^{-1/2})" />—requiring{' '}
                    <MathFormula tex="O(d^2)" /> steps to diffuse across the posterior!
                  </p>
                  <MathFormula display tex={String.raw`\text{Optimal MH Acceptance} \approx 23.4\%, \quad \text{ESS/eval} \propto d^{-1}\text{ to } d^{-2}`} />
                </div>

                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Hamiltonian Monte Carlo (HMC) &amp; NUTS
                  </div>
                  <p style={{ margin: '0 0 0.35rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Augment position <MathFormula tex="\theta" /> with momentum{' '}
                    <MathFormula tex="r \sim \mathcal{N}(0, M)" /> and Hamiltonian{' '}
                    <MathFormula tex="H(\theta, r) = -\log \tilde{\pi}(\theta) + \tfrac{1}{2}r^\top M^{-1}r" />. Volume-preserving{' '}
                    <strong>leapfrog</strong> steps follow <MathFormula tex="\nabla_\theta \log \tilde{\pi}(\theta)" />{' '}
                    along the typical-set contour; <strong>NUTS</strong> doubles binary trajectory trees until the chain
                    starts turning back!
                  </p>
                  <MathFormula display tex={String.raw`\text{Optimal HMC Acceptance} \approx 65\text{–}80\%, \quad \text{Cost} = O(d^{1/4})`} />
                </div>
              </div>

              <MetricChart
                title="Effective Independent Draws (ESS) per 1,000 Posterior Evaluations (d = 100 Correlated Target, ρ = 0.90)"
                defaultScale="linear"
                items={[
                  {
                    label: 'HMC–NUTS (Automatic Step + Tree)',
                    sublabel: 'Gradient-guided leapfrog with dynamic path length',
                    value: 620,
                    displayValue: '620 ESS / 1k evals',
                    tone: 'teal',
                  },
                  {
                    label: 'Fixed-L HMC (Untuned Path)',
                    sublabel: 'Good acceptance, occasional U-turn redundancy',
                    value: 290,
                    displayValue: '290 ESS / 1k evals',
                    tone: 'accent',
                  },
                  {
                    label: 'Random-Walk Metropolis–Hastings',
                    sublabel: 'O(d²) diffusive exploration across correlated ridge',
                    value: 8,
                    displayValue: '8 ESS / 1k evals (77× slower)',
                    tone: 'danger',
                  },
                ]}
                footnote="Illustrative benchmark scaling from Roberts & Rosenthal (2001) and Neal (2011) / Hoffman & Gelman (2014): HMC requires continuous differentiable parameters (discrete latent variables must be marginalized out)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the one crucial requirement of <strong>HMC–NUTS</strong>: <MathFormula tex="\log \tilde{\pi}(\theta)" />{' '}
                must be differentiable with respect to <MathFormula tex="\theta" />. When a model contains discrete
                latent variables (e.g., cluster assignments <MathFormula tex="z_i \in \{1,\dots,K\}" />), Stan/PyMC
                marginalize <MathFormula tex="z_i" /> out analytically so NUTS can run purely over the continuous
                parameters!
              </p>
              <Callout kind="pitfall" title="Divergent Transitions in Hierarchical Funnels">
                In hierarchical Bayesian models (Neal’s funnel), high curvature near small group variance{' '}
                <MathFormula tex="\tau \to 0" /> breaks fixed-step leapfrog energy conservation, triggering{' '}
                <strong>divergent transitions</strong>. Fix: use <strong>non-centered parameterization</strong> (
                <MathFormula tex="\theta_j = \mu + \tau z_j,\; z_j \sim \mathcal{N}(0,1)" />)!
              </Callout>
            </>
          ),
          terms: ['Hamiltonian Monte Carlo (HMC)', 'No-U-Turn Sampler (NUTS)', 'Typical Set', 'Divergent Transitions'],
          references: [
            {
              label: 'The No-U-Turn Sampler: Adaptively Setting Path Lengths in Hamiltonian Monte Carlo',
              authors: 'M. D. Hoffman & A. Gelman',
              venue: 'Journal of Machine Learning Research, 15(47): 1593–1623',
              year: 2014,
              note: 'Introduces recursive leapfrog tree doubling and dual-averaging step-size adaptation.',
            },
          ],
        },
      ],
    },
    {
      id: 'variational-inference-sota-and-audit',
      number: '9.1.3',
      title: 'Variational Inference (ELBO), 2024–2026 SOTA & Executable Python Audit',
      depth: 'internals',
      summary:
        'Derive the Evidence Lower Bound (ELBO) for Variational Inference (VI), analyze why reverse Kullback–Leibler (KL) divergence underestimates variance, examine 2024–2026 State-of-the-Art (SOTA) Pathfinder/Flow VI, audit Beta–Binomial and MH in Python, and test mastery.',
      prerequisites: [
        'Section 9.1.2 (MCMC & HMC–NUTS)',
        'Information Theory / KL Divergence Basics',
      ],
      terms: [
        'Variational Inference (VI)',
        'Evidence Lower Bound (ELBO)',
        'Reverse KL Divergence',
        'Mean-Field Approximation',
        'Pathfinder Quasi-Newton VI',
      ],
      slides: [
        {
          id: 'variational-inference-elbo',
          title: 'Variational Inference (VI): Optimizing the Evidence Lower Bound (ELBO)',
          subtitle:
            'Replacing stochastic Markov chain sampling with fast deterministic optimization by minimizing reverse Kullback–Leibler (KL) divergence',
          tag: 'Internals · ELBO Derivation',
          fragments: 0,
          takeaway:
            'Because log p(D) = ELBO(φ) + KL(q_φ(θ) ∥ p(θ|D)) and KL ≥ 0, maximizing the Evidence Lower Bound (ELBO) simultaneously tightens a lower bound on log evidence and minimizes KL to the exact posterior.',
          visual: (
            <Derivation
              title="Deriving the Evidence Lower Bound (ELBO) Identity"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Postulate a Tractable Variational Family q_φ(θ)',
                  tex: String.raw`q_\phi(\theta) \in \mathcal{Q}, \qquad \text{e.g., Mean-Field Gaussian } q_\phi(\theta) = \prod_{j=1}^d \mathcal{N}(\theta_j \mid \mu_j, \sigma_j^2)`,
                  note: 'Instead of simulating a chain, choose parameters φ = (μ, σ) from a family whose density and entropy are cheap to evaluate and differentiate.',
                },
                {
                  label: 'Decompose Log Marginal Evidence via Importance Identity',
                  tex: String.raw`\log p(D) = \mathbb{E}_{q_\phi(\theta)}\!\left[\log \frac{p(D,\theta)}{q_\phi(\theta)} \cdot \frac{q_\phi(\theta)}{p(\theta \mid D)}\right]`,
                  note: 'Multiply and divide inside log p(D) = log[p(D,θ)/p(θ|D)] by q_φ(θ), then take the expectation over θ ~ q_φ(θ) (since log p(D) is constant in θ).',
                },
                {
                  label: 'Split into ELBO(φ) + Reverse KL Divergence',
                  tex: String.raw`\log p(D) = \underbrace{\mathbb{E}_{q_\phi}\!\left[\log \frac{p(D,\theta)}{q_\phi(\theta)}\right]}_{\text{ELBO}(\phi)} + \underbrace{\mathrm{KL}\!\big(q_\phi(\theta) \,\|\, p(\theta \mid D)\big)}_{\ge 0}`,
                  note: 'Crucial insight: log p(D) is fixed with respect to φ! Therefore maximizing ELBO(φ) is mathematically identical to minimizing reverse KL(q_φ ∥ p_posterior).',
                },
                {
                  label: 'Decompose ELBO into Fit vs. Prior Regularization',
                  tex: String.raw`\mathrm{ELBO}(\phi) = \mathbb{E}_{q_\phi(\theta)}[\log p(D \mid \theta)] - \mathrm{KL}\!\big(q_\phi(\theta) \,\|\, p(\theta)\big)`,
                  note: 'Maximizing ELBO balances expected data log-likelihood (fit) against staying close to the prior p(θ) (preventing collapse to a point-mass MLE/MAP).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Quick inline reminder of <strong>Kullback–Leibler (KL) divergence</strong> used in Step 3:{' '}
                <MathFormula tex="\mathrm{KL}(q \| p) = \mathbb{E}_{\theta \sim q}\!\big[\ln \frac{q(\theta)}{p(\theta)}\big]" />{' '}
                measures the directed gap from distribution <MathFormula tex="q" /> to target <MathFormula tex="p" />. It
                is always non-negative (<MathFormula tex="\ge 0" />) and equals 0 if and only if{' '}
                <MathFormula tex="q = p" />—which is why maximizing <MathFormula tex="\mathrm{ELBO}(\phi)" /> squeezes{' '}
                <MathFormula tex="q_\phi" /> tightly toward the true posterior!
              </p>
              <p>
                Notice how <strong>Black-Box / Automatic Differentiation Variational Inference (ADVI)</strong> computes
                gradients <MathFormula tex="\nabla_\phi \text{ELBO}(\phi)" /> via the{' '}
                <strong>reparameterization trick</strong> (<MathFormula tex="\theta = \mu + \sigma \odot \epsilon,\; \epsilon \sim \mathcal{N}(0, I)" />),
                enabling Stochastic Gradient Descent (SGD) over mini-batches of millions of rows where full-dataset HMC
                would stall!
              </p>
            </>
          ),
          references: [
            {
              label: 'Variational Inference: A Review for Statisticians',
              authors: 'D. M. Blei, A. Kucukelbir & J. D. McAuliffe',
              venue: 'Journal of the American Statistical Association, 112(518): 859–877',
              year: 2017,
              note: 'Canonical derivation of ELBO, mean-field coordinate ascent, and stochastic black-box VI.',
            },
          ],
        },
        {
          id: 'vi-mode-seeking-vs-mcmc-and-sota',
          title: 'Markov Chain Monte Carlo (MCMC) vs. Variational Inference (VI) & 2024–2026 State of the Art (SOTA)',
          subtitle:
            'Why reverse Kullback–Leibler (KL) divergence causes under-dispersed uncertainty in Mean-Field VI, plus 2024–2026 Pathfinder & Graphics Processing Unit (GPU) HMC breakthroughs',
          tag: 'SOTA · 2024–2026 Advances',
          fragments: 3,
          takeaway:
            'Mean-field VI scales to billions of tokens via mini-batches but underestimates posterior variance via zero-forcing reverse KL; 2024–2026 pipelines pair Pathfinder VI initialization with GPU-vectorized HMC.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Reverse KL Zero-Forcing Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\mathrm{KL}(q \| p) = \int q \log(q/p)" /> pays infinite penalty whenever{' '}
                      <MathFormula tex="q(\theta) &gt; 0" /> where <MathFormula tex="p(\theta\mid D) \approx 0" />. A
                      factorized Gaussian shrinks inside one ridge—<strong>underestimating variance</strong> and dropping
                      correlated uncertainty!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. When to Pick MCMC vs. VI
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Pick <strong>HMC–NUTS (MCMC)</strong> for calibrated credible intervals, causal inference, and
                      hierarchical models (<MathFormula tex="N \le 10^5" />). Pick <strong>VI</strong> for massive
                      streaming corpora, Variational Autoencoders, or fast posterior point predictions.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. 2024–2026 SOTA: Pathfinder + GPU HMC
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Pathfinder</strong> (Zhang et al., 2022; adopted in Stan/PyMC/BlackJAX 2024–2026) fits
                      parallel Limited-memory BFGS (L-BFGS) quasi-Newton Gaussians along optimization paths to
                      initialize GPU-vectorized Hamiltonian Monte Carlo (HMC)—cutting warmup 10×! Normalizing-flow VI
                      captures skewed non-Gaussian posteriors.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="2024–2026 Hybrid Standard: VI Warm-Start → Importance Sampling / HMC">
                Modern libraries (BlackJAX, PyMC, Stan) run <strong>Pathfinder</strong> first for sub-second mode
                discovery and inverse-Hessian mass-matrix estimation, diagnose variational accuracy via{' '}
                <strong>Pareto-Smoothed Importance Sampling (PSIS)</strong> <MathFormula tex="\hat{k} \le 0.7" />, and
                launch parallel HMC chains directly inside the typical set.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Memorize the asymmetry between <strong>forward KL</strong> (<MathFormula tex="\mathrm{KL}(p\|q)" />,
                moment-matching / mean-seeking, used in Expectation Propagation) and <strong>reverse KL</strong> (
                <MathFormula tex="\mathrm{KL}(q\|p)" />, mode-seeking / variance-underestimating, used in ELBO VI).
                Whenever business decisions depend on calibrated tail risk (e.g., 95% credible bounds on ad spend or
                clinical safety), never rely on raw mean-field VI variances without PSIS or MCMC verification!
              </p>
            </>
          ),
          terms: ['Reverse KL Divergence', 'Pathfinder Quasi-Newton VI', 'Pareto-Smoothed Importance Sampling (PSIS)'],
          references: [
            {
              label: 'Pathfinder: Parallel Quasi-Newton Variational Inference',
              authors: 'L. Zhang, B. Carpenter, A. Gelman & A. Vehtari',
              venue: 'Journal of Machine Learning Research, 23(306): 1–49',
              year: 2022,
              note: 'Fast quasi-Newton ELBO approximation + PSIS resampling and HMC initialization.',
            },
          ],
        },
        {
          id: 'python-beta-mcmc-audit',
          title: 'Executable Audit: Beta–Binomial Shrinkage & Metropolis–Hastings ESS in Python',
          subtitle:
            'Hand-verifying exact conjugate CTR shrinkage alongside a 2D correlated Metropolis–Hastings (MH) Markov Chain Monte Carlo (MCMC) sampler and Effective Sample Size (ESS) calculator',
          tag: 'Internals · Python Audit',
          fragments: 0,
          takeaway:
            'A 25-line dependency-free Python script verifies Beta–Binomial CTR shrinkage (13.6% vs. 14.9%) and demonstrates why correlated Metropolis–Hastings proposals lose >95% efficiency to lag-1 autocorrelation.',
          visual: (
            <CodeWalkthrough
              title="bayes_conjugate_and_mh_audit.py"
              language="python"
              code={`import math, random

# 1. Exact Beta-Binomial shrinkage (Prior Beta(2, 18), mean 10%)
def beta_post_mean(k, n, alpha0=2.0, beta0=18.0):
    return (alpha0 + k) / (alpha0 + beta0 + n)

print(f"Ad X (1/2) -> {beta_post_mean(1, 2):.4f} | Ad Y (150/1000) -> {beta_post_mean(150, 1000):.4f}")

# 2. Random-Walk MH on correlated 2D Gaussian (rho = 0.95)
rho, step_sd, n_draws = 0.95, 0.25, 4000
def log_pi(x, y):
    inv_det = 1.0 / (1.0 - rho * rho)
    return -0.5 * inv_det * (x * x - 2.0 * rho * x * y + y * y)

random.seed(7)
x, y, acc, chain_x = 0.0, 0.0, 0, []
for _ in range(n_draws):
    xp, yp = x + random.gauss(0, step_sd), y + random.gauss(0, step_sd)
    if math.log(random.random()) < log_pi(xp, yp) - log_pi(x, y):
        x, y, acc = xp, yp, acc + 1
    chain_x.append(x)  # Always append current state on reject!

mu = sum(chain_x) / len(chain_x)
var = sum((v - mu) ** 2 for v in chain_x) / len(chain_x)
rho1 = sum((a - mu) * (b - mu) for a, b in zip(chain_x[:-1], chain_x[1:])) / ((len(chain_x) - 1) * var)
ess_approx = len(chain_x) * (1.0 - rho1) / (1.0 + rho1)
print(f"MH acc={acc/n_draws:.3f}, lag1_rho={rho1:.3f}, approx_ESS={ess_approx:.1f} / {n_draws}")`}
              steps={[
                {
                  title: '1. Exact Conjugate Beta–Binomial Update',
                  lines: [3, 4, 5, 7],
                  tag: 'Closed Form',
                  explanation:
                    'Adds (k, n−k) directly to (α₀, β₀), shrinking noisy 1/2 (50%) down to 0.1364 while 150/1000 yields 0.1490.',
                },
                {
                  title: '2. Correlated Log-Posterior Target',
                  lines: [10, 11, 12, 13],
                  tag: 'Target Geometry',
                  explanation:
                    'Evaluates log π̃(x,y) for a bivariate Gaussian with ρ = 0.95—a narrow diagonal canyon where isotropic random walks struggle.',
                },
                {
                  title: '3. Metropolis–Hastings Step & Rejection Invariant',
                  lines: [17, 18, 19, 20, 21],
                  tag: 'Detailed Balance',
                  explanation:
                    'Accepts with probability min(1, π̃′/π̃) in log-space for numerical stability, and crucially appends (x) again on rejection to preserve detailed balance.',
                },
                {
                  title: '4. Lag-1 Autocorrelation & First-Order Autoregressive AR(1) ESS',
                  lines: [23, 24, 25, 26, 27],
                  tag: 'Diagnostics',
                  explanation:
                    'Even at a clean acceptance rate (0.664), ρ₁ ≈ 0.98 collapses 4,000 draws to only ~42 effective independent samples—motivating HMC–NUTS.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Trace <code>bayes_conjugate_and_mh_audit.py</code> top to bottom: Part 1 confirms that adding observed
                clicks directly to the prior pseudo-counts shrinks noisy 1/2 (50% MLE) down to 13.64% while leaving
                high-volume 150/1,000 almost untouched at 14.90%. Part 2 runs 4,000 Random-Walk MH steps along a tight
                diagonal Gaussian ridge (<MathFormula tex="\rho = 0.95" />). Notice line 20 works in{' '}
                <strong>log-probability space</strong> (<code>log_pi(xp, yp) - log_pi(x, y)</code>) to prevent
                floating-point underflow, line 21 always re-appends the current state on reject, and line 26 uses the
                AR(1) approximation <MathFormula tex="\text{ESS} \approx N \frac{1-\rho_1}{1+\rho_1}" /> to show why{' '}
                <MathFormula tex="\rho_1 \approx 0.98" /> collapses 4,000 raw draws down to only ~42 independent samples!
              </p>
            </>
          ),
        },
        {
          id: 'check-bayesian-mcmc-vi',
          title: 'Diagnostic Check: Conjugate Shrinkage, HMC–NUTS & Variational Inference',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.3',
          fragments: 0,
          takeaway:
            'HMC–NUTS beats random-walk O(d²) scaling using gradients when parameters are continuous, while reverse-KL Variational Inference trades calibrated tail variance for mini-batch speed.',
          visual: (
            <CheckQuestion
              scenario="An experimentation team fits a 120-parameter hierarchical Bayesian model (continuous regression weights with strongly correlated random slopes) on N = 25,000 observations. First they try isotropic Random-Walk Metropolis–Hastings (MH), getting split-R̂ = 1.38 and Effective Sample Size (ESS) = 24 out of 2,000 draws. Next they try Mean-Field Variational Inference (VI) via the Evidence Lower Bound (ELBO), which finishes in 2 seconds."
              prompt="Which engineering assessment and remediation is statistically sound?"
              options={[
                {
                  id: 'a',
                  label: 'Keep the Random-Walk MH chain and discard every 10th draw (thinning) to force split-R̂ down to 1.00',
                  detail: 'Thinning lowers autocorrelation and repairs non-converged chains.',
                },
                {
                  id: 'b',
                  label: 'Switch to Hamiltonian Monte Carlo with No-U-Turn Sampler (HMC–NUTS) (with non-centered parameterization if needed) to eliminate O(d²) random-walk wandering, because Mean-Field VI’s reverse Kullback–Leibler (KL) objective systematically underestimates posterior variance on correlated slopes',
                  detail: 'HMC–NUTS uses gradients ∇ log π(θ) to mix in O(d^(1/4)) evaluations and preserves exact posterior covariance.',
                },
                {
                  id: 'c',
                  label: 'Trust the Mean-Field VI 95% credible intervals unconditionally because maximizing ELBO guarantees wider, conservative uncertainty bounds',
                  detail: 'Reverse KL(q ∥ p) is mode-covering and overestimates tail variance.',
                },
                {
                  id: 'd',
                  label: 'Replace the hierarchical model with a Beta–Binomial conjugate prior on the 120 regression weights so the normalizing integral Z cancels',
                  detail: 'Beta–Binomial is conjugate to arbitrary 120-dimensional hierarchical regressions.',
                },
              ]}
              correctId="b"
              explanation="Random-walk MH suffers O(d²) diffusive mixing in d = 120 correlated dimensions (R̂ = 1.38 means it has not converged—thinning only wastes samples without fixing non-convergence!). Mean-Field VI minimizes reverse KL(q ∥ p), which is zero-forcing and underestimates variance along correlated ridges. HMC–NUTS exploits gradients ∇ log π(θ) to traverse correlated posteriors in O(d^(1/4)) steps with full covariance fidelity."
            />
          ),
          notes: (
            <>
              <p>
                Notice why thinning (Option A) is a classic misconception: throwing away 90% of draws from a converged
                chain only <em>reduces</em> Effective Sample Size (saving RAM at the cost of higher MCSE), and never fixes
                a chain with <MathFormula tex="\hat{R} = 1.38" />!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
