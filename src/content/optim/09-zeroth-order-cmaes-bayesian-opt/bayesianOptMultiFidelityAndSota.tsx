import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { BayesianCmaesOptLab } from './labs/BayesianCmaesOptLab';

function GpSurrogateAndAcquisitionSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Gaussian Process surrogate showing posterior mean and uncertainty confidence band shrinking at observed points and guiding GP-UCB and Expected Improvement acquisition"
    >
      <rect x="14" y="10" width="444" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. Gaussian Process (Matérn 5/2) Posterior μ_t(x) ± 2σ_t(x)
      </text>
      <text x="30" y="48" fontSize="9.0" fill="var(--text-muted)">
        Uncertainty σ_t(x) vanishes at observed runs and balloons in unexplored gaps
      </text>

      {/* Confidence band */}
      <polygon
        points="46,112 112,126 178,94 244,76 310,104 376,120 434,116 434,158 376,144 310,132 244,148 178,118 112,150 46,154"
        fill="var(--accent-soft)"
        fillOpacity="0.55"
      />
      <polyline
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.4"
        points="46,133 112,138 178,106 244,112 310,118 376,132 434,137"
      />
      <circle cx="112" cy="138" r="4.5" fill="var(--text)" />
      <circle cx="178" cy="106" r="4.5" fill="var(--text)" />
      <circle cx="310" cy="118" r="4.5" fill="var(--text)" />
      <circle cx="376" cy="132" r="4.5" fill="var(--text)" />
      <line x1="244" y1="62" x2="244" y2="170" stroke="var(--ok)" strokeWidth="2" strokeDasharray="4 2" />
      <circle cx="244" cy="76" r="4.5" fill="var(--ok)" />
      <text x="236" y="185" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Next Query x_{'{'}t+1{'}'} = argmax α_t(x) (wide σ_t + high μ_t!)
      </text>

      <rect x="474" y="10" width="332" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="490" y="32" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        B. Acquisition Rules (Exploit vs. Explore)
      </text>
      <rect x="492" y="48" width="296" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="640" y="65" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        GP-UCB: μ_t(x) + √β_t · σ_t(x)
      </text>
      <text x="640" y="80" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        Provable sublinear regret via info gain γ_T
      </text>

      <rect x="492" y="96" width="296" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="640" y="113" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        EI / LogEI: E[max(0, f(x) − f⁺)]
      </text>
      <text x="640" y="128" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        Parameter-free; LogEI cures gradient vanishing!
      </text>

      <rect x="492" y="144" width="296" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--teal-border)" />
      <text x="640" y="161" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Thompson Sampling: argmax f̃ ~ GP
      </text>
      <text x="640" y="176" textAnchor="middle" fontSize="7.7" fill="var(--text-muted)">
        Natural asynchronous batch parallelism
      </text>
    </svg>
  );
}

function TwoPointGpSvg() {
  return (
    <svg
      viewBox="0 0 820 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Tiny two-point Gaussian Process posterior conditioned on x equals 0 with y equals 1 and x equals 2 with y equals 0 under an RBF kernel with lengthscale 1"
    >
      <rect x="14" y="10" width="792" height="156" rx="10" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.4" />
      <text x="32" y="30" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        2-Point RBF Gaussian Process (ℓ = 1, σ_n = 0): Exact Posterior μ(x) ± 1σ(x)
      </text>
      {/* Axes: x in [-0.5, 5.0] -> svgX = 120 + x*110; y -> svgY = 110 - y*40 */}
      <line x1="60" y1="110" x2="770" y2="110" stroke="var(--border-strong)" strokeWidth="1.1" strokeDasharray="3 3" />
      <text x="52" y="113" textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0
      </text>
      <text x="52" y="73" textAnchor="end" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1
      </text>
      {/* Exact ±1σ confidence band */}
      <polygon
        points="65,56 120,70 175,59 230,65 285,85 340,110 395,95 450,81 505,74 560,71 670,70 670,150 560,150 505,149 450,145 395,132 340,110 285,119 230,112 175,93 120,70 65,93"
        fill="var(--accent-soft)"
        fillOpacity="0.5"
      />
      {/* Exact posterior mean curve */}
      <polyline
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.3"
        points="65,74 120,70 175,76 230,89 285,102 340,110 395,113 450,113 505,112 560,111 670,110"
      />
      {/* Observed points */}
      <circle cx="120" cy="70" r="5" fill="var(--text)" />
      <text x="120" y="56" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        (0, 1.0) σ=0
      </text>
      <circle cx="340" cy="110" r="5" fill="var(--text)" />
      <text x="340" y="130" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        (2, 0.0) σ=0
      </text>
      {/* Midpoint x*=1 */}
      <line x1="230" y1="62" x2="230" y2="122" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="3 2" />
      <circle cx="230" cy="89" r="4.8" fill="var(--ok)" />
      <text x="230" y="140" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x*=1: μ=0.534, σ=0.593
      </text>
      {/* Far point x*=5 */}
      <line x1="670" y1="68" x2="670" y2="152" stroke="var(--purple)" strokeWidth="1.6" strokeDasharray="3 2" />
      <circle cx="670" cy="110" r="4.5" fill="var(--purple)" />
      <text x="670" y="56" textAnchor="middle" fontSize="8.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        x*=5: μ≈0.00, σ≈1.00
      </text>
    </svg>
  );
}

export const bayesianOptMultiFidelityAndSotaTopic: Topic = {
  id: 'bayesian-opt-multifidelity-and-sota',
  number: '9.2',
  title: 'Gaussian Processes, GP-UCB Regret, Multi-Fidelity BO & 2024–2026 SOTA',
  summary:
    'Sample-efficient black-box tuning via Matérn 5/2 Gaussian Process surrogates, Expected Improvement (EI), GP-UCB regret bounds (γ_T), ASHA/Hyperband/BOHB multi-fidelity pruning, GP O(N³) and d > 20 scaling walls, 2024–2026 TuRBO/BoTorch/Optuna & MeZO LLM fine-tuning, plus BayesianCmaesOptLab.',
  status: 'ready',
  sections: [
    {
      id: 'gaussian-processes-acquisition-and-bohb',
      number: '9.2.1',
      title: 'Gaussian Processes (RBF/Matérn 5/2), Acquisitions & Multi-Fidelity BO',
      depth: 'internals',
      summary:
        'Building Bayesian Optimization from a plain-English sketch-map analogy and exact 2-point GP conditioning, contrasting RBF vs. Matérn 5/2 kernels, hand-tracing EI vs. GP-UCB, proving GP-UCB regret bounds (information gain γ_T), budgeting ASHA/Hyperband/BOHB rungs, and diagnosing the three hard BO scaling cliffs.',
      prerequisites: ['nelder-mead-and-cmaes-adaptation'],
      terms: [
        'Gaussian Process (GP)',
        'Matérn 5/2 Kernel',
        'Expected Improvement (EI)',
        'GP-UCB Regret Bound',
        'Hyperband / ASHA / BOHB',
      ],
      slides: [
        {
          id: 'bo-recipe-and-vocab-primer',
          title: 'Expensive Trials: Bayesian Optimization Sketch-Map Primer',
          subtitle: 'When every single test costs 4 hours on a cluster of GPUs, you cannot afford 10,000 random guesses',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'Bayesian Optimization fits a cheap probabilistic surrogate (a Gaussian Process) giving both a predicted score μ(x) and error bars σ(x), then picks the next expensive trial using an acquisition rule balancing high reward and high uncertainty.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Everyday Motivating Problem: 50-Trial Budget at 4 Hours per Run
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Imagine tuning learning rate, weight decay, and dropout for a Vision Transformer where{' '}
                  <strong>one run takes 4 GPU hours</strong>. CMA-ES wants thousands of tries — way over budget! Instead,
                  after every few runs you sketch a smooth curve through your measured scores <em>plus error bars</em>:
                  tight bars where you already tested, wide bars in unexplored gaps. You pick the next run where you
                  might beat your record!
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      1. Surrogate &amp; Kernel Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <li>
                        <strong>Gaussian Process (GP):</strong> a flexible &ldquo;curve with error bars&rdquo; that
                        returns both a best guess <MathFormula tex="\mu_t(x)" /> (<strong>posterior mean</strong>) and an
                        uncertainty width <MathFormula tex="\sigma_t(x)" /> (<strong>posterior std dev</strong>).
                      </li>
                      <li>
                        <strong>RBF vs. Matérn 5/2 kernel:</strong> similarity rules telling the GP how quickly nearby
                        settings behave alike (RBF = ultra-smooth; Matérn 5/2 = realistic ML curves).
                      </li>
                      <li>
                        <strong>Lengthscale</strong> <MathFormula tex="\ell" />: how far apart two settings can be and
                        still share information.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. Acquisition, Regret &amp; Early Stopping
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <li>
                        <strong>Acquisition function (EI, LogEI, UCB, TS):</strong> a cheap formula scoring which
                        untested point is smartest to try next (balancing <em>exploit</em> high{' '}
                        <MathFormula tex="\mu" /> vs. <em>explore</em> wide <MathFormula tex="\sigma" />).
                      </li>
                      <li>
                        <strong>Regret</strong> <MathFormula tex="R_T" />: total score missed over <MathFormula tex="T" />{' '}
                        trials compared to an oracle that knew <MathFormula tex="x^*" /> on day one.
                      </li>
                      <li>
                        <strong>Hyperband / ASHA / BOHB:</strong> kill obviously terrible trials after 1 epoch instead
                        of wasting 27 epochs waiting for them to fail!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the sharp shift in budget between Section 9.1 and Section 9.2: CMA-ES works best with thousands of
                cheap evaluations; <strong>Bayesian Optimization (BO)</strong> shines when every single evaluation is so
                expensive (training runs, wet-lab chemistry, chip synthesis) that spending a few milliseconds of CPU math
                to choose the smartest next experiment saves hours or days of compute.
              </p>
              <p>
                Two quick math refreshers will make the upcoming slides feel effortless. First,{' '}
                <strong>multivariate Gaussian conditioning</strong> is just updating a joint bell curve after you learn
                some entries: observing <MathFormula tex="y_1, \dots, y_N" /> shifts the mean toward the data and
                shrinks variance to zero near those points. Second, solving linear systems with the{' '}
                <MathFormula tex="N \times N" /> kernel matrix uses <strong>Cholesky factorization</strong> (the
                symmetric matrix version of taking a square root), which costs <MathFormula tex="O(N^3)" /> operations
                — super fast for <MathFormula tex="N = 100" />, painful past <MathFormula tex="N = 2{,}000" />!
              </p>
              <p>
                Keep the two vocabulary boxes on canvas nearby. Next, we will inspect the exact closed-form GP curve
                and then compute a tiny 2-point GP posterior completely by hand!
              </p>
            </>
          ),
        },
        {
          id: 'gp-surrogates-rbf-vs-matern52',
          title: 'Gaussian Process Surrogates: Exact Posterior Mean & Uncertainty',
          subtitle:
            'Conditioning an RBF or Matérn 5/2 prior on N expensive black-box observations to quantify both predicted value μ_t(x) and epistemic uncertainty σ_t(x)',
          tag: 'Formal Theory · GP Surrogates',
          fragments: 2,
          takeaway:
            'A GP computes closed-form μ_t(x) and σ_t²(x) via (K + σ_n²I)⁻¹ in O(N³); Matérn 5/2 (twice differentiable) models realistic noisy ML validation curves far better than infinitely smooth RBF.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <GpSurrogateAndAcquisitionSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Closed-Form GP Posterior Equations
                    </div>
                    <MathFormula
                      tex="\mu_t(x) = k_*^T (K + \sigma_n^2 I)^{-1} y, \qquad \sigma_t^2(x) = k(x, x) - k_*^T (K + \sigma_n^2 I)^{-1} k_*"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Here <MathFormula tex="K_{ij} = k(x_i, x_j)" /> and <MathFormula tex="(k_*)_i = k(x, x_i)" />.
                      Notice <MathFormula tex="\sigma_t^2(x)" /> shrinks strictly whenever new points are observed near{' '}
                      <MathFormula tex="x" /> — giving principled exploration!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. RBF vs. Matérn 5/2 Kernel Choice
                    </div>
                    <MathFormula
                      tex="k_{5/2}(r) = \left(1 + \frac{\sqrt{5}r}{\ell} + \frac{5r^2}{3\ell^2}\right)\exp\!\left(-\frac{\sqrt{5}r}{\ell}\right), \quad r = \|x - x'\|_2"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Squared-Exponential (<strong>RBF</strong>) forces <MathFormula tex="C^\infty" /> sample paths — too
                      rigid for real hyperparameter valleys! <strong>Matérn 5/2</strong> is exactly twice mean-square
                      differentiable (<MathFormula tex="C^2" />), making it the default in <code>BoTorch</code> and{' '}
                      <code>Spearmint</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read the two panels above:</strong> Panel A shows four black observed runs. At each black
                dot, the shaded blue uncertainty band <MathFormula tex="\mu_t(x) \pm 2\sigma_t(x)" /> pinches tight
                (low uncertainty because we literally measured there!). Right in the wide gap between the second and
                third dots, the blue tube swells dramatically — so the green dashed acquisition line chooses that spot
                as the next experiment. Panel B summarizes the three popular scoring formulas we will compare next.
              </p>
              <p>
                Look at the variance formula in Box 1: the first term <MathFormula tex="k(x, x)" /> is our prior
                uncertainty before seeing any data (usually <MathFormula tex="1" />), and we <em>subtract</em> the
                positive quadratic form <MathFormula tex="k_*^T (K + \sigma_n^2 I)^{-1} k_*" /> representing what the
                observed points already tell us about <MathFormula tex="x" />. Far away from all data,{' '}
                <MathFormula tex="k_* \to 0" />, so the GP honestly snaps back to full prior uncertainty!
              </p>
              <p>
                Finally, notice why <strong>automatic relevance determination (ARD)</strong> lengthscales{' '}
                <MathFormula tex="\ell_1, \dots, \ell_d" /> (using{' '}
                <MathFormula tex="r = \sqrt{\sum_j (x_j - x'_j)^2 / \ell_j^2}" />) are so practical: they are fitted
                automatically by maximizing the GP marginal log-likelihood. Any irrelevant knob learns a huge{' '}
                <MathFormula tex="\ell_j" />, letting the GP ignore it instead of wasting trials along dead axes!
              </p>
            </>
          ),
        },
        {
          id: 'worked-2point-gp-and-ei-vs-ucb',
          title: 'Worked Trace: 2-Point GP Posterior & 1-Step EI vs. GP-UCB',
          subtitle: 'Hand-verifying exact posterior mean/variance at midpoint x* = 1 and watching uncertainty beat safety in both EI and UCB',
          tag: 'Worked Trace · Exact Numbers',
          fragments: 2,
          takeaway:
            'Conditioning a zero-mean RBF GP on (0, 1) and (2, 0) predicts μ(1) = 0.534 with uncertainty σ(1) = 0.593 (vs. σ = 0 at data points and σ ≈ 1 far away) — letting EI and GP-UCB favor high-uncertainty regions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <TwoPointGpSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. 2-Point RBF GP (ℓ = 1, σ_n = 0): x₁=0, y₁=1 &amp; x₂=2, y₂=0
                    </div>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      RBF kernel <MathFormula tex="k(a,b) = e^{-(a-b)^2/2}" /> gives{' '}
                      <MathFormula tex="k(0,2) = e^{-2} \approx 0.1353" /> and at midpoint <MathFormula tex="x_* = 1" />,{' '}
                      <MathFormula tex="k_* = (e^{-0.5}, e^{-0.5}) \approx (0.6065, 0.6065)" />.<br />
                      Solve <MathFormula tex="K\alpha = y" />: since <MathFormula tex="y = (1, 0)^T" />,{' '}
                      <MathFormula tex="\alpha_1 + \alpha_2 = \frac{1}{1 + e^{-2}} \approx 0.8808" />.<br />
                      <strong>Mean:</strong>{' '}
                      <MathFormula tex="\mu(1) = \frac{e^{-0.5}}{1 + e^{-2}} \approx 0.5342" /> (slightly above{' '}
                      <MathFormula tex="0.5" />!).<br />
                      <strong>Variance:</strong>{' '}
                      <MathFormula tex="\sigma^2(1) = 1 - \frac{2e^{-1}}{1 + e^{-2}} \approx 0.3519 \implies \sigma(1) \approx 0.5933" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. 1-Step Comparison: EI vs. GP-UCB (√β = 2, Best f⁺ = 1.0)
                    </div>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.74rem', fontFamily: 'var(--font-mono)' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)' }}>
                          <th style={{ textAlign: 'left', padding: '0.2rem' }}>Candidate</th>
                          <th style={{ textAlign: 'right', padding: '0.2rem' }}>μ, σ</th>
                          <th style={{ textAlign: 'right', padding: '0.2rem' }}>Z</th>
                          <th style={{ textAlign: 'right', padding: '0.2rem' }}>EI</th>
                          <th style={{ textAlign: 'right', padding: '0.2rem' }}>UCB</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style={{ padding: '0.22rem 0.2rem' }}>A (safe)</td>
                          <td style={{ textAlign: 'right', padding: '0.22rem 0.2rem' }}>0.9, 0.1</td>
                          <td style={{ textAlign: 'right', padding: '0.22rem 0.2rem' }}>−1.0</td>
                          <td style={{ textAlign: 'right', padding: '0.22rem 0.2rem' }}>0.0083</td>
                          <td style={{ textAlign: 'right', padding: '0.22rem 0.2rem' }}>1.10</td>
                        </tr>
                        <tr style={{ color: 'var(--ok)', fontWeight: 700 }}>
                          <td style={{ padding: '0.22rem 0.2rem' }}>B (gap!)</td>
                          <td style={{ textAlign: 'right', padding: '0.22rem 0.2rem' }}>0.6, 0.5</td>
                          <td style={{ textAlign: 'right', padding: '0.22rem 0.2rem' }}>−0.8</td>
                          <td style={{ textAlign: 'right', padding: '0.22rem 0.2rem' }}>0.0601</td>
                          <td style={{ textAlign: 'right', padding: '0.22rem 0.2rem' }}>1.60</td>
                        </tr>
                      </tbody>
                    </table>
                    <p style={{ margin: '0.4rem 0 0', fontSize: '0.77rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      Even though Point A has higher mean (<MathFormula tex="0.9 &gt; 0.6" />), Point B&rsquo;s wider
                      uncertainty (<MathFormula tex="\sigma = 0.5" />) wins <strong>7.2× higher EI</strong> and beats A
                      on GP-UCB (<MathFormula tex="1.60 &gt; 1.10" />)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Nothing demystifies a Gaussian Process faster than computing one with two points and a pocket
                calculator. Look at the diagram above first: the curve passes <em>exactly</em> through{' '}
                <MathFormula tex="(0, 1)" /> and <MathFormula tex="(2, 0)" /> with zero uncertainty because we assumed
                noise-free observations (<MathFormula tex="\sigma_n = 0" />). Between them at the midpoint{' '}
                <MathFormula tex="x_* = 1" />, uncertainty swells to <MathFormula tex="\sigma = 0.593" />. Far out at{' '}
                <MathFormula tex="x_* = 5" />, the curve forgets both observations and reverts to the prior mean{' '}
                <MathFormula tex="0" /> and full prior standard deviation <MathFormula tex="\sigma = 1" />.
              </p>
              <p>
                Wait — check a subtle surprise in Box 1! Why is the midpoint mean <MathFormula tex="0.5342" /> instead of{' '}
                <MathFormula tex="0.5000" />? Because our GP has prior mean <MathFormula tex="0" />: at distance{' '}
                <MathFormula tex="1" /> from <MathFormula tex="x_1 = 0" />, the observed <MathFormula tex="y_1 = 1" />{' '}
                has slightly higher weight than half because <MathFormula tex="1/(1 + e^{-2}) \approx 0.8808" /> and
                multiplying by <MathFormula tex="e^{-0.5} \approx 0.6065" /> gives <MathFormula tex="0.5342" />. (With a
                constant-mean prior fitted to the data average <MathFormula tex="0.5" />, the midpoint would land
                cleanly at <MathFormula tex="0.5" />.)
              </p>
              <p>
                Now check Box 2 to see acquisition math in action against our best score so far{' '}
                <MathFormula tex="f^+ = 1.0" />. Safe Point A sits at <MathFormula tex="\mu = 0.9, \sigma = 0.1" /> (
                <MathFormula tex="Z = -1.0, \Phi(-1) = 0.1587, \phi(-1) = 0.2420" />), giving{' '}
                <MathFormula tex="\mathrm{EI} = (-0.1)(0.1587) + (0.1)(0.2420) = 0.0083" />. Uncertain Point B sits at{' '}
                <MathFormula tex="\mu = 0.6, \sigma = 0.5" /> (
                <MathFormula tex="Z = -0.8, \Phi(-0.8) = 0.2119, \phi(-0.8) = 0.2897" />), giving{' '}
                <MathFormula tex="\mathrm{EI} = (-0.4)(0.2119) + (0.5)(0.2897) = 0.0601" />! Both EI and GP-UCB wisely
                send your next expensive GPU run to Point B because it actually has a real chance to beat{' '}
                <MathFormula tex="1.0" />!
              </p>
            </>
          ),
        },
        {
          id: 'acquisitions-ei-ucb-ts-regret',
          title: 'Acquisitions (EI, UCB, Thompson) & GP-UCB Regret Bounds',
          subtitle:
            'Turning GP posterior uncertainty into sample-efficient queries with provable no-regret guarantees',
          tag: 'Formal Theory · Regret Bounds',
          fragments: 2,
          takeaway:
            'GP-UCB achieves sublinear cumulative regret R_T = O*(√(T β_T γ_T)) governed by maximum information gain γ_T; EI/LogEI needs no β_T schedule, and Thompson Sampling parallelizes batches cleanly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                  Srinivas et al. (2010) GP-UCB Cumulative Regret Theorem
                </div>
                <MathFormula
                  tex="x_t = \arg\max_x \Big[\mu_{t-1}(x) + \beta_t^{1/2}\,\sigma_{t-1}(x)\Big], \qquad R_T = \sum_{t=1}^T \big(f(x^*) - f(x_t)\big) \le \sqrt{C_1\, T\, \beta_T\, \gamma_T}"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  With <MathFormula tex="\beta_t = O(d \ln t)" />, the <strong>maximum information gain</strong>{' '}
                  <MathFormula tex="\gamma_T = \max_{|A|=T} \frac{1}{2}\ln|I + \sigma_n^{-2} K_A|" /> grows only
                  polylogarithmically for RBF (<MathFormula tex="(\ln T)^{d+1}" />) or sublinearly for Matérn kernels — so
                  average regret <MathFormula tex="R_T / T \to 0" />!
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Expected Improvement (EI) &amp; LogEI (2023)
                    </div>
                    <MathFormula
                      tex="\mathrm{EI}(x) = (\mu_t(x) - f^+)\Phi(Z) + \sigma_t(x)\phi(Z), \quad Z = \frac{\mu_t(x) - f^+}{\sigma_t(x)}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Zero <MathFormula tex="\beta_t" /> tuning! Wait: vanilla <MathFormula tex="\mathrm{EI}" /> suffers
                      vanishing numerical gradients (<MathFormula tex="10^{-12}" />) in flat regions — Ament et al. (2023)
                      introduced <code>LogEI</code> / <code>qLogEI</code> in <code>BoTorch</code> to fix numerical
                      underflow!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Thompson Sampling (TS) for Batch Queries
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Draw <MathFormula tex="B" /> independent posterior functions{' '}
                      <MathFormula tex="\tilde{f}_1, \dots, \tilde{f}_B \sim \mathcal{GP}(\mu_t, \Sigma_t)" /> (via
                      Random Fourier Features or Cholesky) and pick <MathFormula tex="\arg\max_x \tilde{f}_j(x)" />.
                      Produces naturally diverse parallel batches without sequential fantasies!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the intuition behind Srinivas et al.&rsquo;s celebrated regret bound: <MathFormula tex="\gamma_T" />{' '}
                measures how many bits of information <MathFormula tex="T" /> observations can possibly reveal about a
                smooth function. Because smooth functions strongly correlate nearby points, each new query brings
                diminishing extra entropy, so <MathFormula tex="\gamma_T" /> grows much slower than{' '}
                <MathFormula tex="T" />! Dividing the cumulative bound by <MathFormula tex="T" /> gives average regret{' '}
                <MathFormula tex="R_T/T = O^*(\sqrt{\beta_T \gamma_T / T}) \to 0" /> — guaranteeing convergence to the
                global optimum under the kernel prior.
              </p>
              <p>
                In day-to-day engineering, pick among the three acquisition rules by workflow: <strong>GP-UCB</strong>{' '}
                gives explicit knob control (<MathFormula tex="\sqrt{\beta_t}" />) and clean theory;{' '}
                <strong>EI / LogEI</strong> eliminates tuning <MathFormula tex="\beta_t" />; and{' '}
                <strong>Thompson Sampling</strong> shines when you have <MathFormula tex="B" /> idle GPUs right now and
                want <MathFormula tex="B" /> distinct, promising configs simultaneously without waiting sequentially.
              </p>
              <p>
                Finally, remember why <code>LogEI</code> (Ament et al., NeurIPS 2023) replaced vanilla EI as the default
                inside Meta&rsquo;s <code>BoTorch</code>: whenever <MathFormula tex="Z &lt; -5" /> across most of a
                high-dimensional search box, <MathFormula tex="\mathrm{EI}(x) &lt; 10^{-7}" /> underflows flat to zero
                so L-BFGS stalls and guesses randomly — whereas <MathFormula tex="\ln \mathrm{EI}(x)" /> stays smooth
                and sharply sloped everywhere!
              </p>
            </>
          ),
          references: [
            {
              label: 'Gaussian Process Optimization in the Bandit Setting: No Regret and Experimental Design',
              authors: 'Srinivas, N., Krause, A., Kakade, S. M., & Seeger, M.',
              venue: 'International Conference on Machine Learning (ICML)',
              year: 2010,
            },
            {
              label: 'Unexpected Improvements to Expected Improvement for Bayesian Optimization (LogEI)',
              authors: 'Ament, S., Daulton, S., Eriksson, D., Balandat, M., & Bakshy, E.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 36)',
              year: 2023,
            },
          ],
        },
        {
          id: 'multifidelity-asha-bohb-and-gp-cliffs',
          title: 'Multi-Fidelity (ASHA / Hyperband / BOHB) & The 3 GP Scaling Cliffs',
          subtitle:
            'Killing bad hyperparameter configs at epoch 1 instead of epoch 27 — concrete 27-config rung math and confronting GP O(N³), d > 20, and drift',
          tag: 'Trade-Offs · Multi-Fidelity & Scaling Cliffs',
          fragments: 2,
          takeaway:
            'Successive halving cuts a 27-config 27-epoch sweep from 729 to 108 epochs (6.75× cheaper); ASHA removes sync barriers, and global GPs break past N ≈ 2,000 (O(N³)), d > 20, or drift.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Concrete ASHA Rung Table (27 Configs, η = 3)
                    </div>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.74rem', fontFamily: 'var(--font-mono)' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)' }}>
                          <th style={{ textAlign: 'left', padding: '0.18rem' }}>Rung</th>
                          <th style={{ textAlign: 'right', padding: '0.18rem' }}>Configs</th>
                          <th style={{ textAlign: 'right', padding: '0.18rem' }}>Epochs</th>
                          <th style={{ textAlign: 'right', padding: '0.18rem' }}>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style={{ padding: '0.16rem 0.18rem' }}>R1 (screen)</td>
                          <td style={{ textAlign: 'right', padding: '0.16rem 0.18rem' }}>27</td>
                          <td style={{ textAlign: 'right', padding: '0.16rem 0.18rem' }}>1</td>
                          <td style={{ textAlign: 'right', padding: '0.16rem 0.18rem' }}>27 ep</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '0.16rem 0.18rem' }}>R2 (top 1/3)</td>
                          <td style={{ textAlign: 'right', padding: '0.16rem 0.18rem' }}>9</td>
                          <td style={{ textAlign: 'right', padding: '0.16rem 0.18rem' }}>3</td>
                          <td style={{ textAlign: 'right', padding: '0.16rem 0.18rem' }}>27 ep</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '0.16rem 0.18rem' }}>R3 (top 1/3)</td>
                          <td style={{ textAlign: 'right', padding: '0.16rem 0.18rem' }}>3</td>
                          <td style={{ textAlign: 'right', padding: '0.16rem 0.18rem' }}>9</td>
                          <td style={{ textAlign: 'right', padding: '0.16rem 0.18rem' }}>27 ep</td>
                        </tr>
                        <tr style={{ color: 'var(--ok)', fontWeight: 700 }}>
                          <td style={{ padding: '0.16rem 0.18rem' }}>R4 (final)</td>
                          <td style={{ textAlign: 'right', padding: '0.16rem 0.18rem' }}>1</td>
                          <td style={{ textAlign: 'right', padding: '0.16rem 0.18rem' }}>27</td>
                          <td style={{ textAlign: 'right', padding: '0.16rem 0.18rem' }}>27 ep</td>
                        </tr>
                      </tbody>
                    </table>
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Total: <strong>108 epochs</strong> (vs. naive <MathFormula tex="27 \times 27 = 729" /> epochs —{' '}
                      <strong>6.75× cheaper!</strong>; with 3 rungs 1/3/9: 81 vs. 243 = 3×). <strong>ASHA</strong>{' '}
                      promotes asynchronously; <strong>BOHB</strong> replaces random sampling with KDE Bayesian proposals!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      2. The 3 Hard Gaussian Process Failure Cliffs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>(a) Cubic <MathFormula tex="O(N^3)" /> wall:</strong> Cholesky on{' '}
                      <MathFormula tex="K_{N\times N}" /> chokes past <MathFormula tex="N \approx 2{,}000" /> evals.
                      <br />
                      <strong>(b) <MathFormula tex="d &gt; 20" /> boundary explosion:</strong> In high dimensions almost
                      all hypercube volume lies near corners, so <MathFormula tex="\sigma_t(x)" /> stays maximal at edges
                      and acquisition wastes budgets exploring corners!
                      <br />
                      <strong>(c) Non-stationary shift:</strong> Hardware/data drift invalidates old{' '}
                      <MathFormula tex="y_i" /> unless time-decay kernels or sliding windows are used.
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="When Early Stopping (ASHA) Can Backfire">
                ASHA assumes rank-order correlation between early epochs (rung <MathFormula tex="r=1" />) and final
                performance (<MathFormula tex="r=27" />). Comparing a Cosine schedule with <MathFormula tex="T=3" />{' '}
                against <MathFormula tex="T=27" /> (or heavy warmup) inverts early rankings — always compare configs on a
                consistent warmup/lr trajectory or delay the first rung <MathFormula tex="r_{\min}" /> past warmup!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Study the rung table in Box 1: every rung consumes the <em>exact same</em> compute slice of 27 epochs
                because as we triple each surviving run&rsquo;s budget (<MathFormula tex="1 \to 3 \to 9 \to 27" />), we
                simultaneously cut the number of survivors by <MathFormula tex="\eta = 3" /> (
                <MathFormula tex="27 \to 9 \to 3 \to 1" />). Notice we count total epochs conservatively (if checkpoints
                resume seamlessly from epoch 1 to 3, actual extra work is even less!). Compared against running all 27
                configs blindly for 27 epochs (729 total), Successive Halving spends only 108 epochs — nearly a{' '}
                <strong>7× speedup</strong>!
              </p>
              <p>
                <strong>Hyperband</strong> wraps several such brackets together (hedging against slow-starting configs),{' '}
                <strong>ASHA</strong> (Li et al., MLSys 2020) deletes the global waiting barrier so fast GPUs promote
                finished trials immediately instead of idling behind stragglers, and <strong>BOHB</strong> (Falkner et
                al., ICML 2018) swaps uniform random sampling for fast Kernel Density Estimator (KDE) Bayesian proposals!
              </p>
              <p>
                Meanwhile, Box 2 explains why global Gaussian Processes are not a silver bullet: past{' '}
                <MathFormula tex="N \approx 2{,}000" /> the <MathFormula tex="O(N^3)" /> Cholesky cost dominates wall
                clock; past <MathFormula tex="d &gt; 20" /> the volume of a hypercube concentrates near its boundary
                corners, seducing uncertainty-driven acquisitions to hug the walls forever; and under production data
                drift, stale scores poison the surrogate. Section 9.2.2 shows how 2024–2026 tools defeat all three!
              </p>
            </>
          ),
          references: [
            {
              label: 'A System for Massively Parallel Hyperparameter Tuning (ASHA)',
              authors: 'Li, L., Jamieson, K., Rostamizadeh, A., Gonina, E., Ben-tzur, J., et al.',
              venue: 'Proceedings of Machine Learning and Systems (MLSys)',
              year: 2020,
            },
            {
              label: 'BOHB: Robust and Efficient Hyperparameter Optimization at Scale',
              authors: 'Falkner, S., Klein, A., & Hutter, F.',
              venue: 'International Conference on Machine Learning (ICML)',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-gp-regret-asha',
          title: 'Diagnostic Check: GP Surrogates, GP-UCB Regret & ASHA',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.1',
          fragments: 0,
          takeaway:
            'Matérn 5/2 models C² curves better than RBF, GP-UCB regret scales with maximum information gain γ_T, ASHA removes sync barriers, and global GPs break past N ≈ 2,000 or d > 20.',
          visual: (
            <CheckQuestion
              scenario="A cluster runs hyperparameter tuning across 64 GPUs for an expensive Vision Transformer (each full 30-epoch run takes 4 hours, d = 12 continuous hyperparameters). Initially the team runs synchronous Hyperband with a global RBF Gaussian Process surrogate over 3,000 accumulated trials."
              prompt="Which two failure modes explain the cluster’s slow wall-clock utilization and surrogate bottleneck, and what fixes them?"
              options={[
                {
                  id: 'a',
                  label: 'Synchronous Hyperband has zero barriers, while GP Cholesky scales as O(N) so 3,000 trials take microseconds',
                  detail: 'Hyperband waits for every rung straggler to finish before promoting, and exact GP Cholesky scales as O(N³), not O(N).',
                },
                {
                  id: 'b',
                  label: 'Replacing RBF with linear regression fixes O(N³), while increasing d from 12 to 200 eliminates corner exploration',
                  detail: 'Linear regression cannot model nonlinear hyperparameter optima, and higher d worsens boundary volume explosion.',
                },
                {
                  id: 'c',
                  label: 'Synchronous Hyperband stalls fast GPUs on stragglers, and exact GP Cholesky hits its O(N³) wall at N = 3,000; switching to ASHA + Matérn 5/2 (with windowing/BOHB) fixes both',
                  detail: 'ASHA promotes trials asynchronously without global barriers, and Matérn 5/2 fits realistic C² loss curves cleanly.',
                },
                {
                  id: 'd',
                  label: 'GP-UCB regret grows exponentially with T unless β_t is set to 0 for pure exploitation',
                  detail: 'Setting β_t = 0 drops exploration and gets trapped in suboptimal peaks; GP-UCB achieves sublinear regret O*(√(T β_T γ_T)).',
                },
              ]}
              correctId="c"
              explanation="In synchronous Hyperband across 64 GPUs, fast trials sit idle waiting for the slowest trial in each rung—ASHA eliminates this barrier via lock-free asynchronous promotion. Meanwhile, exact GP Cholesky O(N³) slows dramatically above ~2,000 points, requiring windowed/sparse GPs or BOHB KDE surrogates with Matérn 5/2."
            />
          ),
          notes: (
            <>
              <p>
                Connect the two symptoms in the prompt straight to the mechanisms in Section 9.2.1: first, 64 GPUs with
                synchronous Hyperband mean whenever 63 configs finish a rung early, all 63 GPUs sit idle burning budget
                waiting for the single slowest straggler. Second, accumulating <MathFormula tex="N = 3{,}000" /> exact
                GP points triggers the cubic Cholesky bottleneck (<MathFormula tex="3000^3 \approx 2.7 \times 10^{10}" />{' '}
                flops per refit!). Option <strong>(c)</strong> fixes both with asynchronous ASHA promotion plus a
                windowed/sparse Matérn 5/2 surrogate (or BOHB KDEs).
              </p>
              <p>
                Quickly rule out every distractor: <strong>(a)</strong> gets both facts backwards (Hyperband{' '}
                <em>does</em> have rung barriers, and GP Cholesky is <MathFormula tex="O(N^3)" />, not{' '}
                <MathFormula tex="O(N)" />). <strong>(b)</strong> throws away nonlinear modeling completely with linear
                regression and claims higher <MathFormula tex="d" /> cures corner exploration — the exact opposite of
                the <MathFormula tex="d &gt; 20" /> volume explosion! <strong>(d)</strong> confuses sublinear regret{' '}
                <MathFormula tex="O^*(\sqrt{T\beta_T\gamma_T})" /> with exponential regret, and setting{' '}
                <MathFormula tex="\beta_t = 0" /> disables exploration completely (trapping you on the first decent
                point you see).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'turbo-mezo-production-autotuners-and-lab',
      number: '9.2.2',
      title: '2024–2026 SOTA: BoTorch, Optuna, TuRBO, MeZO & Production Auto-Tuners',
      depth: 'sota',
      summary:
        'Modern black-box & HPO stacks: BoTorch batched qLogEI & Optuna pruners, Trust-Region BO (TuRBO) scaling Bayesian optimization to d = 100+, MeZO in-place PRNG seed replay for memory-efficient LLM fine-tuning, designing fixed-budget cluster auto-tuners, and BayesianCmaesOptLab.',
      prerequisites: ['gaussian-processes-acquisition-and-bohb'],
      terms: [
        'BoTorch (qLogEI)',
        'Optuna',
        'Trust-Region Bayesian Optimization (TuRBO)',
        'Memory-Efficient Zeroth-Order Optimizer (MeZO)',
        'PRNG Seed Replay',
      ],
      slides: [
        {
          id: 'sota-bo-zo-vocab-primer',
          title: 'Modern Tooling Map: Pairing Each Cliff With Its 2024–2026 Cure',
          subtitle: 'Connecting TuRBO, BoTorch, Optuna, and MeZO directly back to the exact scaling walls we just proved',
          tag: 'Intuition · SOTA Tool Map',
          fragments: 1,
          takeaway:
            'Every headline 2024–2026 tool solves one specific bottleneck: TuRBO cures d > 20 corner collapse, BoTorch qLogEI cures EI underflow & batching, Optuna cures cluster stragglers, and MeZO cures LLM backprop VRAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Cliff: d &gt; 20 Corner Collapse → TuRBO
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>TuRBO</strong> (Trust-Region Bayesian Optimization) replaces one giant global GP over the
                    whole hypercube with small local GP boxes centered on your current best points — echoing the Trust
                    Region safeguard from Chapter 7!
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    Cliff: EI Underflow &amp; Sync GPUs → BoTorch / Optuna
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>BoTorch</strong> runs GPU-accelerated batched <code>qLogEI</code> (fixing flat EI gradient
                    underflow); <strong>Optuna</strong> wraps distributed TPE / BoTorch samplers around lock-free{' '}
                    <code>ASHA</code> pruners for real cluster HPO.
                  </p>
                </div>
              </div>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    Cliff: 30B LLM Backprop OOM → MeZO (PRNG Seed Replay)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>MeZO</strong> (Memory-Efficient Zeroth-Order Optimizer) runs 2-point ZO-SGD on a 30B LLM
                    without ever storing the 30B perturbation vector <MathFormula tex="z" />! It simply saves one 64-bit
                    random seed (<strong>PRNG seed replay</strong>) and regenerates the exact same random{' '}
                    <MathFormula tex="z" /> in place inside inference-only VRAM.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before reading the benchmarks and architecture trace, pause to map every single acronym to its plain
                purpose. None of these tools are mysterious black magic — each is an engineered patch for one specific
                mathematical bottleneck from Sections 9.1 and 9.2.1!
              </p>
              <p>
                Quick reminder of <strong>Trust Regions</strong> from Chapter 7: when a local model stops being accurate
                far away from your current point, you restrict optimization to a small box of side length{' '}
                <MathFormula tex="L" /> around the best point, growing <MathFormula tex="L" /> when predictions succeed
                and shrinking <MathFormula tex="L" /> when they stall. <strong>TuRBO</strong> applies that exact same
                safety idea to a Gaussian Process surrogate so high-dimensional BO stops wandering into corners!
              </p>
              <p>
                Next, let&rsquo;s inspect the exact memory footprint chart comparing Full AdamW, LoRA, and{' '}
                <strong>MeZO</strong> on a 30B-parameter language model.
              </p>
            </>
          ),
        },
        {
          id: 'sota-botorch-optuna-turbo-mezo',
          title: '2024–2026 SOTA: BoTorch/Optuna, TuRBO & MeZO LLM Fine-Tuning',
          subtitle:
            'How Trust-Region BO defeats the d > 20 curse and how MeZO fine-tunes 30B+ LLMs in inference-only VRAM using 2 forward passes',
          tag: '2024–2026 SOTA · TuRBO & MeZO',
          fragments: 1,
          takeaway:
            'TuRBO maintains adaptive local GP trust-region boxes to scale BO to d = 100–1000; BoTorch qLogEI & Optuna ASHA power production HPO; MeZO replays a 64-bit PRNG seed across 2 forward passes to cut LLM tuning VRAM by ~8×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    BoTorch &amp; Optuna Stack
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <strong>BoTorch</strong> (PyTorch GPU) executes batched Monte-Carlo <code>qLogEI</code> &amp;
                    multi-objective <code>qNEHVI</code>; <strong>Optuna</strong> pairs TPE / <code>BoTorch</code>{' '}
                    samplers with distributed <code>ASHA</code> (<code>SuccessiveHalvingPruner</code>) over SQL/Redis!
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    TuRBO (d = 100–1000 BO)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Eriksson et al. (2019): restricts local GP surrogates + Thompson Sampling inside adaptive{' '}
                    <strong>trust-region hyperrectangles</strong> <MathFormula tex="L_j" /> around best incumbents — doubling{' '}
                    <MathFormula tex="L" /> on consecutive improvements and halving on stalls!
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    MeZO (Forward-Only LLM Tuning)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Malladi et al. (2023) &amp; 2024–2026 ZO-LLM extensions: perturbs weights in-place via one 64-bit{' '}
                    <strong>PRNG seed</strong> (<MathFormula tex="\theta \pm \mu z" />), runs 2 forward passes, and
                    regenerates <MathFormula tex="z" /> on the fly — zero activation graphs and zero AdamW{' '}
                    <MathFormula tex="(m, v)" />!
                  </p>
                </div>
              </div>
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="30B-Parameter LLM Fine-Tuning Memory Footprint (FP16 Weights)"
                  defaultScale="linear"
                  items={[
                    {
                      label: 'Full-Param AdamW Backprop',
                      sublabel: 'Weights (60 GB) + Grads + FP32 Master/m/v + Activations',
                      value: 480,
                      displayValue: '~480 GB (8× H100)',
                      tone: 'danger',
                    },
                    {
                      label: 'LoRA Backprop (r = 16, batch=4)',
                      sublabel: 'Frozen 60 GB base + adapter state + backward activations',
                      value: 92,
                      displayValue: '~92 GB (2× H100)',
                      tone: 'warn',
                    },
                    {
                      label: 'MeZO (2-Point PRNG Seed Replay)',
                      sublabel: 'Inference-only 60 GB + ~2 GB buffer/proj_grad (1× H100!)',
                      value: 62,
                      displayValue: '~62 GB (1× 80 GB H100)',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Why MeZO beats the O(d) curse on fine-tuning: Malladi et al. showed pretrained LLMs have tiny effective Hessian rank (r_eff ≪ 30B), so ZO-SGD converges at O(r_eff / ε²) rather than O(d / ε²)!"
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace <strong>MeZO&rsquo;s exact 3-step PRNG seed replay</strong> so you see why it only needs ~62 GB
                instead of ~480 GB: (1) save one 64-bit integer seed <MathFormula tex="s" />, reset RNG to{' '}
                <MathFormula tex="s" />, add <MathFormula tex="+\mu z" /> in-place layer by layer, and run a forward
                pass to get scalar loss <MathFormula tex="\mathcal{L}_+" />; (2) reset RNG to <MathFormula tex="s" />,
                subtract <MathFormula tex="2\mu z" /> in-place (landing at <MathFormula tex="\theta - \mu z" />), and
                run the second forward pass on the <em>exact same batch</em> (CRN!) to get{' '}
                <MathFormula tex="\mathcal{L}_-" />; (3) add <MathFormula tex="+\mu z" /> to restore{' '}
                <MathFormula tex="\theta" />, compute the single scalar projected gradient{' '}
                <MathFormula tex="g = (\mathcal{L}_+ - \mathcal{L}_-)/(2\mu)" />, and reset RNG to{' '}
                <MathFormula tex="s" /> one last time to update <MathFormula tex="\theta \leftarrow \theta - \eta g z" />!
              </p>
              <p>
                Notice the extraordinary theoretical punchline behind MeZO: on a <em>randomly initialized</em>{' '}
                <MathFormula tex="30\text{B}" /> network, ZO-SGD would indeed pay <MathFormula tex="30\text{B}" />{' '}
                dimension scaling and fail completely. Because <em>pretrained</em> LLMs already sit in a task manifold
                with tiny local effective Hessian rank{' '}
                <MathFormula tex="r_{\text{eff}} = \operatorname{tr}(H)/\|H\|_2 \ll d" />, MeZO scales with{' '}
                <MathFormula tex="r_{\text{eff}}" /> instead of <MathFormula tex="d" /> — making forward-only
                fine-tuning practical on single GPUs or non-differentiable integer/quantized inference engines!
              </p>
            </>
          ),
          references: [
            {
              label: 'Scalable Global Optimization via Local Bayesian Optimization (TuRBO)',
              authors: 'Eriksson, D., Pearce, M., Gardner, J., Turner, R. D., & Poloczek, M.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 32)',
              year: 2019,
            },
            {
              label: 'BoTorch: A Framework for Efficient Monte-Carlo Bayesian Optimization',
              authors: 'Balandat, M., Karrer, B., Jiang, D., Daulton, S., Letham, B., et al.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 33)',
              year: 2020,
            },
            {
              label: 'Fine-Tuning Language Models with Just Forward Passes (MeZO)',
              authors: 'Malladi, S., Gao, T., Nichani, E., Damian, A., Lee, J. D., et al.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 36)',
              year: 2023,
            },
          ],
        },
        {
          id: 'staff-production-autotuner-design',
          title: 'Staff Playbook: Designing Fixed-Budget Cluster & HPO Auto-Tuners',
          subtitle:
            'Synthesizing sample-efficient surrogates, asynchronous multi-fidelity rungs, and drift-aware sliding windows under strict compute budgets',
          tag: 'Staff App · Auto-Tuner Architecture',
          fragments: 1,
          takeaway:
            'Match solver to (d, eval cost, budget): BoTorch qLogEI for d ≤ 15, TuRBO for d = 20..200, Optuna ASHA for curve pruning, CMA-ES for fast rugged sims, and MeZO for VRAM-bound forward-only tuning.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Production Cluster Auto-Tuner Lifecycle (Fixed 500 GPU-Hour Budget, d = 32 Knobs)"
                columns={['Stage / Component', 'Active State', 'Transition']}
                steps={[
                  {
                    label: '1. Space-Filling Sobol Warmup',
                    status: 'normal',
                    summary:
                      'Spend ~10% budget (2×d = 64 cheap Rung-1 trials) via scrambled Sobol quasi-random sequences to cover the 32D hypercube uniformly before fitting any GP.',
                    state: {
                      Sampler: 'Scrambled Sobol Quasi-Monte Carlo',
                      'Trust Region': 'Full [0, 1]³² normalized + log transforms',
                      'ASHA Rungs': 'Rung 1 (1 ep): 64 trials queued async',
                      'Budget Used': '45 / 500 GPU-hrs (9%)',
                    },
                  },
                  {
                    label: '2. TuRBO + ASHA Main Loop',
                    status: 'ok',
                    summary:
                      'Fit ARD Matérn 5/2 GP inside active TuRBO box L around best Rung-2/3 incumbent; propose batched Thompson/qLogEI candidates while ASHA kills bottom 2/3 at Rung 1.',
                    state: {
                      Sampler: 'TuRBO (3 local GPs) + qLogEI / TS',
                      'Trust Region': 'L = 0.40 → 0.80 after 3 consecutive gains',
                      'ASHA Rungs': 'R1→R2 (3ep)→R3 (9ep)→R4 (27ep)',
                      'Budget Used': '320 / 500 GPU-hrs (64%)',
                    },
                  },
                  {
                    label: '3. Non-Stationary Drift Mitigation',
                    status: 'fault',
                    summary:
                      'Detect dataset/traffic shift: stale trials from week 1 bias the GP! Switch GP kernel to k_space × k_time(Δt) or drop observations older than sliding window W = 250.',
                    state: {
                      Sampler: 'TuRBO + Time-Kernel k_time(Δt)',
                      'Trust Region': 'Reset stuck box (L < L_min = 0.03)',
                      'ASHA Rungs': 'Top-k checkpoint warm-starts retained',
                      'Budget Used': '440 / 500 GPU-hrs (88%)',
                    },
                  },
                  {
                    label: '4. Final Full-Fidelity Verification',
                    status: 'ok',
                    summary:
                      'Promote top 3 candidates to full 27-epoch evaluation with 3 seeds each to verify variance and deploy winning config.',
                    state: {
                      Sampler: 'Top-3 Confirmation (3× seeds)',
                      'Trust Region': 'Converged incumbent deployed',
                      'ASHA Rungs': 'Best R4 beats manual baseline by +2.4%',
                      'Budget Used': '500 / 500 GPU-hrs (100% — on budget!)',
                    },
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Three Golden Rules of Black-Box Auto-Tuners">
                  (1) <strong>Log-transform scale parameters</strong> (learning rate, regularization, batch size) before
                  fitting GPs or CMA-ES; (2) <strong>Never trust single-seed peaks</strong> — re-evaluate top candidates
                  across multiple seeds; (3) <strong>Cap exact GP history</strong> at sliding{' '}
                  <MathFormula tex="N \le 1{,}000" /> or use <code>TuRBO</code> / <code>Optuna</code> TPE so fitting
                  time never exceeds trial evaluation time!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the 4-stage lifecycle like a blueprint you can reuse on any fixed-budget tuning project.
                Stage 1 uses <strong>scrambled Sobol sequences</strong> (low-discrepancy quasi-random points that fill
                space much more evenly than naive uniform random dots) so the initial GP never hallucinates a fake peak
                from clumped samples. Stage 2 pairs <strong>TuRBO</strong> with <strong>ASHA</strong>, combining local
                trust-region geometry with lock-free early stopping.
              </p>
              <p>
                Stage 3 prevents a classic production bug: when live traffic, hardware drivers, or training data shift
                mid-campaign, your old best trial becomes a stale hallucination. Multiplying by a time-decay kernel{' '}
                <MathFormula tex="k_{\text{time}}(\Delta t)" /> or keeping a sliding window{' '}
                <MathFormula tex="W = 250" /> both keeps the surrogate honest and caps Cholesky{' '}
                <MathFormula tex="O(N^3)" /> cost. Stage 4 spends the final 12% confirming top candidates across 3
                independent seeds so you deploy genuine performance rather than a lucky random seed!
              </p>
              <p>
                Notice how cleanly the entire 9-chapter Optimization curriculum unifies here: when smooth analytic
                gradients and Hessians exist, Chapters 1–8 deliver <MathFormula tex="O(\log 1/\epsilon)" /> or quadratic
                convergence; when gradients vanish, Chapter 9 blends quasi-random coverage, Bayesian uncertainty, trust
                regions (echoing Chapter 7!), and asynchronous bandit pruning to squeeze maximum signal from fixed compute.
              </p>
            </>
          ),
          references: [
            {
              label: 'Optuna: A Next-generation Hyperparameter Optimization Framework',
              authors: 'Akiba, T., Sano, S., Yanase, T., Ohta, T., & Koyama, M.',
              venue: 'ACM SIGKDD International Conference on Knowledge Discovery & Data Mining',
              year: 2019,
            },
          ],
        },
        {
          id: 'bayesian-cmaes-interactive-lab',
          title: 'Interactive Lab: Zeroth-Order SGD, CMA-ES, GP-UCB/EI & TuRBO / MeZO',
          subtitle:
            'Predict–Observe–Explain (POE) across O(d/ε²) ZO scaling, CMA-ES covariance ellipses, Matérn 5/2 GP-UCB/EI acquisition, and TuRBO/ASHA/MeZO',
          tag: 'Interactive Lab · Section 9.2.2',
          fragments: 0,
          takeaway:
            'ZO-SGD scales linearly in d unless intrinsic rank is tiny (MeZO); CMA-ES rotates ellipses along valleys; GP-UCB/EI uses σ(x) uncertainty to discover hidden optima; TuRBO + ASHA scale HPO.',
          visual: <BayesianCmaesOptLab />,
          notes: (
            <>
              <p>
                Explore all four Step-0 <strong>Predict–Observe–Explain (POE)</strong> scenarios in the capstone lab —
                pick your prediction <em>before</em> advancing past Step 0 so your intuition gets a real test!
              </p>
              <ol>
                <li>
                  <strong>ZO-SGD O(d/ε²) Penalty:</strong> Compare dimension-independent GD (<MathFormula tex="\eta = 0.5/L" />)
                  against <MathFormula tex="d = 2, 20, 200" /> 2-point probes and inspect the <MathFormula tex="\mu" />{' '}
                  bias–variance cliff.
                </li>
                <li>
                  <strong>CMA-ES vs. Nelder–Mead:</strong> Watch Nelder–Mead flatten while CMA-ES rotates{' '}
                  <MathFormula tex="C_t" /> along the <MathFormula tex="\kappa \approx 47" /> tilted valley.
                </li>
                <li>
                  <strong>GP-UCB &amp; EI Acquisition:</strong> Sweep <MathFormula tex="\sqrt{\beta}" /> from{' '}
                  <MathFormula tex="0.0" /> to <MathFormula tex="4.0" /> to watch GP-UCB jump from{' '}
                  <MathFormula tex="x = 0.38" /> into the uncertain gap at <MathFormula tex="x = 0.52" />!
                </li>
                <li>
                  <strong>TuRBO, ASHA &amp; MeZO:</strong> Compare global GP corner collapse vs. TuRBO boxes, async ASHA
                  rungs, and MeZO&rsquo;s 480 GB → ~62 GB VRAM savings.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Zeroth-Order SGD (ZO-SGD)',
            'Covariance Matrix Adaptation Evolution Strategy (CMA-ES)',
            'Gaussian Process (GP)',
          ],
        },
        {
          id: 'check-sota-autotuners-mezo',
          title: 'Diagnostic Check: TuRBO, MeZO & Production Auto-Tuner Design',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.2.2',
          fragments: 0,
          takeaway:
            'TuRBO cures d > 20 BO boundary explosion, ASHA prunes multi-GPU runs asynchronously, and MeZO cuts LLM tuning VRAM to inference-only footprints via PRNG seed replay.',
          visual: (
            <CheckQuestion
              scenario="A Staff ML Platform team faces two requests under strict resource limits: (1) tune d = 85 continuous+log compiler/distributed-training knobs for a cluster job (each full run takes 2 hours, budget = 300 GPU-hours across 16 GPUs, intermediate metrics available every 15 minutes); (2) fine-tune a 30B-parameter LLM on a single 80 GB H100 where storing backward activation graphs + AdamW (m, v) hits OOM."
              prompt="Which optimization stack meets both requirements with minimal wasted compute and VRAM?"
              options={[
                {
                  id: 'a',
                  label: 'Use Nelder–Mead simplex search in d = 85 for Task 1, and full-parameter AdamW backprop on 1× 80 GB H100 for Task 2',
                  detail: 'Nelder–Mead collapses completely above d = 10, and full 30B AdamW backprop requires ~480 GB VRAM.',
                },
                {
                  id: 'b',
                  label: 'Use a single global RBF GP with synchronous Hyperband on d = 85 for Task 1, and exact Moré–Sorensen Trust-Region Newton on 30B parameters for Task 2',
                  detail: 'Global GPs suffer boundary explosion at d = 85, and Moré–Sorensen requires O(d³) dense Cholesky on 30B weights.',
                },
                {
                  id: 'c',
                  label: 'Run exhaustive grid search (10 points per axis) for Task 1, and finite-difference ZO-SGD with independent seeds and μ = 10⁻⁸ for Task 2',
                  detail: '10⁸⁵ grid runs are impossible, and uncoupled seeds with μ = 10⁻⁸ diverge from FP16/BF16 noise.',
                },
                {
                  id: 'd',
                  label: 'Use TuRBO local trust-region BO + ASHA asynchronous rung pruning (after log-scaling knobs) for Task 1, and MeZO 2-point forward-only tuning with PRNG seed replay for Task 2',
                  detail: 'TuRBO scales BO to d = 85 without corner collapse, ASHA cuts GPU-hours asynchronously, and MeZO fits 30B fine-tuning inside ~62 GB inference VRAM.',
                },
              ]}
              correctId="d"
              explanation="TuRBO prevents high-dimensional GP boundary collapse at d = 85 by adapting local trust-region boxes, while ASHA eliminates sync barriers across the 16 GPUs. For the 30B LLM on a single 80 GB H100, MeZO replays a single 64-bit PRNG seed across 2 forward passes with shared batch seed—eliminating activation graphs and AdamW (m, v) state to fit inside ~62 GB."
            />
          ),
          notes: (
            <>
              <p>
                Match each requirement in Task 1 and Task 2 to option <strong>(d)</strong>: for Task 1,{' '}
                <MathFormula tex="d = 85" /> is well past the global GP boundary cliff (<MathFormula tex="d &gt; 20" />),
                so <strong>TuRBO</strong> focuses local Matérn 5/2 GPs inside adaptive boxes while{' '}
                <strong>ASHA</strong> exploits the 15-minute intermediate metrics across 16 GPUs with zero straggler
                barriers (and remember to log-transform learning-rate / scale knobs first!). For Task 2,{' '}
                <strong>MeZO</strong> replaces backward activations and AdamW&rsquo;s <MathFormula tex="(m, v)" />{' '}
                buffers with 2-point PRNG seed replay (~62 GB vs. ~480 GB), fitting comfortably inside one 80 GB H100.
              </p>
              <p>
                Notice why every distractor blows up instantly: <strong>(a)</strong> collapses Nelder–Mead at{' '}
                <MathFormula tex="d = 85" /> and OOMs by 6× on Task 2. <strong>(b)</strong> hits corner explosion and
                straggler idling on Task 1, while Moré–Sorensen Trust-Region Newton needs dense{' '}
                <MathFormula tex="O(d^3)" /> Hessian Cholesky — totally impossible on 30B weights! <strong>(c)</strong>{' '}
                asks for <MathFormula tex="10^{85}" /> grid evaluations (more than the number of atoms in the observable
                universe!) and repeats the exact uncoupled-seed <MathFormula tex="\mu = 10^{-8}" /> precision bug from
                Section 9.1.1.
              </p>
              <p>
                Congratulations on completing the 9-chapter Optimization curriculum — spanning multivariable Hessians,
                convexity, LP/ILP, KKT duality, conic SDPs, operator splitting, Trust-Region/SQP second-order solvers,
                stochastic/LLM optimizers, and black-box evolutionary &amp; Bayesian optimization!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
