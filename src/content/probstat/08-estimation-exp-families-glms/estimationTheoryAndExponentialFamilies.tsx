import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function MeanVsMedianCauchySvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Sample Mean vs Sample Median on Gaussian N(0,1) vs Cauchy(0,1) heavy tails"
    >
      {/* Left: Gaussian */}
      <rect x="12" y="10" width="390" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="31" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        A. Thin-Tailed Gaussian N(μ, σ²): Mean Wins
      </text>
      <text x="28" y="47" fontSize="9.1" fill="var(--text-muted)">
        Sample mean achieves exact Cramér–Rao bound; median loses 36% efficiency
      </text>

      <line x1="40" y1="158" x2="384" y2="158" stroke="var(--border-strong)" strokeWidth="1.4" />
      {/* Sample Mean sampling curve (narrow, tall) */}
      <path
        d="M 110 158 C 154 156 178 118 212 64 C 246 118 270 156 314 158 Z"
        fill="var(--ok-soft)"
        fillOpacity="0.65"
        stroke="var(--ok)"
        strokeWidth="2.2"
      />
      {/* Sample Median sampling curve (wider, shorter) */}
      <path
        d="M 80 158 C 134 155 166 130 212 88 C 258 130 290 155 344 158 Z"
        fill="var(--teal-soft)"
        fillOpacity="0.4"
        stroke="var(--teal)"
        strokeWidth="1.8"
        strokeDasharray="5 3"
      />
      <text x="212" y="57" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Mean X̄: Var = σ² / n
      </text>
      <text x="328" y="102" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Median: ~1.571 σ²/n
      </text>

      <rect x="34" y="170" width="346" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="207" y="186.5" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Relative Efficiency = Var(X̄)/Var(Med) = 2/π ≈ 63.7%
      </text>

      {/* Right: Cauchy */}
      <rect x="418" y="10" width="390" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="434" y="31" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        B. Heavy-Tailed Cauchy(x₀, γ): Mean Diverges!
      </text>
      <text x="434" y="47" fontSize="9.1" fill="var(--text-muted)">
        One extreme spike wrecks X̄ regardless of n; Median stays O(1/√n)
      </text>

      <line x1="446" y1="158" x2="790" y2="158" stroke="var(--border-strong)" strokeWidth="1.4" />
      {/* Cauchy X̄ wide non-shrinking curve */}
      <path
        d="M 454 152 Q 520 144 618 112 Q 716 144 782 152"
        fill="var(--danger-soft)"
        fillOpacity="0.5"
        stroke="var(--danger)"
        strokeWidth="2.1"
        strokeDasharray="5 3"
      />
      {/* Median narrow curve at n=100 */}
      <path
        d="M 548 158 C 578 156 596 116 618 66 C 640 116 658 156 688 158 Z"
        fill="var(--teal-soft)"
        fillOpacity="0.65"
        stroke="var(--teal)"
        strokeWidth="2.2"
      />
      <text x="618" y="59" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Median: Var ≈ π²γ² / (4n)
      </text>
      <text x="726" y="108" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        X̄ ~ Cauchy(x₀, γ) ∀n!
      </text>

      <rect x="440" y="170" width="346" height="26" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="613" y="186.5" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        E[|X|] = ∞ ⇒ Mean NEVER converges (LLN fails!)
      </text>
    </svg>
  );
}

function SamplingDistributionsTriadSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Exact finite-sample distributions Chi-squared, Student t, and Snedecor F built from standard normal draws"
    >
      {/* 1. Chi-squared */}
      <rect x="10" y="10" width="256" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        1. Chi-Squared: χ²_k
      </text>
      <text x="24" y="45" fontSize="8.6" fill="var(--text-muted)">
        Sum of k squared N(0,1) draws
      </text>
      <rect x="24" y="56" width="228" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="138" y="72" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        V = ∑ᵢ₌₁ᵏ Zᵢ² ~ χ²_k
      </text>
      <text x="138" y="85" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        E[V] = k,  Var(V) = 2k
      </text>
      <text x="24" y="112" fontSize="8.3" fill="var(--text-secondary)">
        • Cochran’s Theorem: (n−1)S²/σ² ~ χ²_{'{n−1}'}
      </text>
      <text x="24" y="128" fontSize="8.3" fill="var(--text-secondary)">
        • Independent of sample mean X̄!
      </text>
      <text x="24" y="144" fontSize="8.3" fill="var(--text-secondary)">
        • Powers Pearson goodness-of-fit, SRM
      </text>
      <rect x="24" y="158" width="228" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="138" y="173.5" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Special case: Gamma(k/2, 1/2)
      </text>

      {/* 2. Student t */}
      <rect x="282" y="10" width="256" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="296" y="30" fontSize="10.6" fontWeight="700" fill="var(--teal)">
        2. Student’s t: t_ν
      </text>
      <text x="296" y="45" fontSize="8.6" fill="var(--text-muted)">
        Unknown σ² inflates tail uncertainty
      </text>
      <rect x="296" y="56" width="228" height="36" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="410" y="72" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        T = Z / √(V / ν) ~ t_ν
      </text>
      <text x="410" y="85" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Z ~ N(0,1) ⊥ V ~ χ²_ν
      </text>
      <text x="296" y="112" fontSize="8.3" fill="var(--text-secondary)">
        • (X̄−μ)/(S/√n) ~ t_{'{n−1}'} (exact ∀n!)
      </text>
      <text x="296" y="128" fontSize="8.3" fill="var(--text-secondary)">
        • Power-law tails: ν=1 is Cauchy!
      </text>
      <text x="296" y="144" fontSize="8.3" fill="var(--text-secondary)">
        • At n=10: t₀.975,9 = 2.26 (vs z=1.96)
      </text>
      <rect x="296" y="158" width="228" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="173.5" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Converges to N(0,1) as ν → ∞
      </text>

      {/* 3. Snedecor F */}
      <rect x="554" y="10" width="256" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="568" y="30" fontSize="10.6" fontWeight="700" fill="var(--purple)">
        3. Snedecor’s F: F_{'{d₁, d₂}'}
      </text>
      <text x="568" y="45" fontSize="8.6" fill="var(--text-muted)">
        Ratio of independent mean squares
      </text>
      <rect x="568" y="56" width="228" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="682" y="72" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        F = (U / d₁) / (V / d₂) ~ F_{'{d₁,d₂}'}
      </text>
      <text x="682" y="85" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        U ~ χ²_{'{d₁}'} ⊥ V ~ χ²_{'{d₂}'}
      </text>
      <text x="568" y="112" fontSize="8.3" fill="var(--text-secondary)">
        • Nested OLS ANOVA &amp; feature F-tests
      </text>
      <text x="568" y="128" fontSize="8.3" fill="var(--text-secondary)">
        • Exact variance-ratio test: s₁² / s₂²
      </text>
      <text x="568" y="144" fontSize="8.3" fill="var(--text-secondary)">
        • Identity: T ~ t_ν ⇒ T² ~ F_{'{1, ν}'}
      </text>
      <rect x="568" y="158" width="228" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="682" y="173.5" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        d₁·F_{'{d₁,d₂}'} → χ²_{'{d₁}'} as d₂ → ∞
      </text>
    </svg>
  );
}

function SufficiencyRaoBlackwellSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Neyman-Fisher sufficiency factorization compressing sample data and Rao-Blackwell conditional projection reducing estimator variance"
    >
      {/* Left: Neyman-Fisher Sufficiency */}
      <rect x="12" y="10" width="390" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="31" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Neyman–Fisher Sufficiency Factorization
      </text>
      <text x="28" y="46" fontSize="8.9" fill="var(--text-muted)">
        p_θ(x₁,…,xₙ) = h(x) · g_θ(T(x)) → zero Fisher information lost!
      </text>

      <rect x="28" y="60" width="110" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="83" y="79" textAnchor="middle" fontSize="8.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Raw Sample
      </text>
      <text x="83" y="95" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (X₁, X₂, …, Xₙ)
      </text>
      <text x="83" y="109" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        O(n) storage
      </text>

      <line x1="142" y1="89" x2="188" y2="89" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="186,84 196,89 186,94" fill="var(--accent)" />
      <text x="169" y="80" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        T(X)
      </text>

      <rect x="198" y="60" width="188" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="292" y="78" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Minimal Sufficient T(X)
      </text>
      <text x="292" y="94" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        Bernoulli/Poisson: ∑Xᵢ
      </text>
      <text x="292" y="109" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        Gaussian: (∑Xᵢ, ∑Xᵢ²)
      </text>

      <rect x="28" y="130" width="358" height="60" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="148" fontSize="8.6" fontWeight="700" fill="var(--text)">
        Conditional Independence Invariant
      </text>
      <text x="40" y="164" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        P(X₁,…,Xₙ | T(X)=t, θ) does NOT depend on θ!
      </text>
      <text x="40" y="179" fontSize="8" fill="var(--text-muted)">
        Once you store T(X), individual order/timestamps carry 0 bits about θ.
      </text>

      {/* Right: Rao-Blackwell */}
      <rect x="418" y="10" width="390" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="434" y="31" fontSize="11" fontWeight="700" fill="var(--teal)">
        B. Rao–Blackwell Variance Collapse (UMVUE)
      </text>
      <text x="434" y="46" fontSize="8.9" fill="var(--text-muted)">
        Condition any crude unbiased θ̃ on complete sufficient T(X)
      </text>

      <rect x="434" y="60" width="358" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="613" y="78" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        θ̂_RB = E[ θ̃ | T(X) ]  ⇒  E[θ̂_RB] = θ
      </text>
      <text x="613" y="94" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Var(θ̂_RB) = Var(θ̃) − E[Var(θ̃ | T)] ≤ Var(θ̃)
      </text>

      <rect x="434" y="114" width="358" height="76" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="446" y="132" fontSize="8.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Worked Poisson(λ) Zero-Rate: θ = e⁻λ (n = 20)
      </text>
      <text x="446" y="149" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Crude: θ̃ = 1&#123;X₁=0&#125; → Var = 0.1170 (noisy!)
      </text>
      <text x="446" y="165" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        RB: E[1&#123;X₁=0&#125; | ∑Xᵢ = S] = (1 − 1/n)^S
      </text>
      <text x="446" y="180" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Var drops 60.7× → 0.00193 (Unique UMVUE!)
      </text>
    </svg>
  );
}

function LikelihoodTestsAndGaussMarkovSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Wilks Likelihood Ratio, Wald, and Rao Score tests on curved log-likelihood and Gauss-Markov OLS BLUE theorem"
    >
      {/* Left: Likelihood Trinity */}
      <rect x="12" y="10" width="424" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="31" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. The Asymptotic Test Trinity on Log-Likelihood ℓ(θ)
      </text>
      <text x="28" y="46" fontSize="8.8" fill="var(--text-muted)">
        Testing H₀: θ = θ₀ vs. MLE θ̂ — all three converge to χ²_r under H₀
      </text>

      {/* Axes */}
      <line x1="56" y1="168" x2="410" y2="168" stroke="var(--border-strong)" strokeWidth="1.4" />
      {/* Concave log-likelihood curve peaking at x=286, y=68 */}
      <path
        d="M 68 156 Q 170 68 286 68 Q 354 68 402 142"
        fill="none"
        stroke="var(--text)"
        strokeWidth="2.3"
      />
      {/* theta_0 at x=130, curve y=113 */}
      <line x1="130" y1="113" x2="130" y2="168" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="130" cy="113" r="4" fill="var(--warn)" />
      <text x="130" y="181" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        θ₀ (Null)
      </text>

      {/* Score tangent at theta_0 */}
      <line x1="88" y1="143" x2="180" y2="79" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="86" y="102" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Score U(θ₀)
      </text>

      {/* theta_hat at x=286, curve y=68 */}
      <line x1="286" y1="68" x2="286" y2="168" stroke="var(--teal)" strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="286" cy="68" r="4" fill="var(--teal)" />
      <text x="286" y="181" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        θ̂_MLE
      </text>

      {/* LRT vertical gap */}
      <line x1="130" y1="68" x2="286" y2="68" stroke="var(--border-strong)" strokeDasharray="3 3" />
      <line x1="158" y1="68" x2="158" y2="113" stroke="var(--ok)" strokeWidth="2.4" />
      <text x="208" y="88" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        LRT: 2(ℓ(θ̂)−ℓ(θ₀))
      </text>

      {/* Wald horizontal gap */}
      <line x1="130" y1="155" x2="286" y2="155" stroke="var(--accent)" strokeWidth="2.4" />
      <text x="208" y="150" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Wald: (θ̂−θ₀)²·I(θ̂)
      </text>
      <text x="232" y="198" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        Score needs only H₀ fit; LRT is invariant &amp; resists Wald separation!
      </text>

      {/* Right: Gauss-Markov */}
      <rect x="450" y="10" width="358" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="466" y="31" fontSize="11" fontWeight="700" fill="var(--teal)">
        B. Gauss–Markov Theorem (OLS is BLUE)
      </text>
      <text x="466" y="46" fontSize="8.8" fill="var(--text-muted)">
        Linear model y = Xβ + ε with zero Gaussian assumption!
      </text>

      <rect x="466" y="60" width="326" height="58" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="478" y="77" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Three Spherical-Error Assumptions
      </text>
      <text x="478" y="93" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        1) E[ε|X] = 0   2) Cov(ε|X) = σ²I_n   3) rank(X) = p
      </text>
      <text x="478" y="108" fontSize="7.9" fill="var(--text-secondary)">
        (Exogeneity + Homoscedasticity + Uncorrelated errors)
      </text>

      <rect x="466" y="128" width="326" height="68" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="478" y="146" fontSize="8.8" fontWeight="700" fill="var(--text)">
        BLUE: Best Linear Unbiased Estimator
      </text>
      <text x="478" y="162" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Cov(β̃) − Cov(β̂_OLS) ⪰ 0  ∀ linear unbiased β̃
      </text>
      <text x="478" y="178" fontSize="8" fill="var(--text-muted)">
        Caveat: Ridge / James–Stein biased shrinkage can beat OLS MSE!
      </text>
    </svg>
  );
}

export const estimationTheoryAndExponentialFamiliesTopic: Topic = {
  id: 'probstat-08-estimation-exp-families',
  number: '7.1',
  title: 'Point Estimation Theory, Fisher Information & Exponential Families',
  summary:
    'Understand sample mean vs. sample median efficiency on Gaussian vs. Cauchy tails, bias–variance MSE decomposition, exact finite-sample χ², t, and F sampling distributions, Neyman–Fisher Sufficiency, Rao–Blackwell UMVUE, Canonical Exponential Families, Fisher Information & the Cramér–Rao Lower Bound (CRLB), Wilks/Wald/Score tests, and the Gauss–Markov BLUE theorem.',
  status: 'ready',
  sections: [
    {
      id: 'sampling-distributions-mean-median-mse',
      number: '7.1.1',
      title: 'Sampling Distributions (χ², t, F), Mean vs. Median & Bias–Variance Trade-Off',
      depth: 'concept',
      summary:
        'Contrast estimator efficiency on thin-tailed Gaussian vs. heavy-tailed Cauchy data, decompose Mean Squared Error into Bias² + Variance, and master exact finite-sample χ², Student’s t, and Snedecor’s F sampling laws.',
      prerequisites: [
        'Chapter 3 (probstat-02-distributions): Gaussian, CLT & Heavy-Tail Distributions',
        'Chapter 4 (probstat-03-concentration): Variance & Weak Law of Large Numbers',
      ],
      terms: [
        'Bias–Variance Decomposition (MSE)',
        'Relative Efficiency (Gaussian vs. Cauchy)',
        'Chi-Squared Distribution (χ²_k)',
        "Student's t-Distribution (t_ν)",
        "Snedecor's F-Distribution (F_{d₁,d₂})",
      ],
      slides: [
        {
          id: 'mean-vs-median-gaussian-cauchy',
          title: 'Sample Mean vs. Sample Median: Gaussian Efficiency vs. Cauchy Collapse',
          subtitle:
            'Why the sample mean is optimal on thin-tailed Gaussians yet completely fails to converge on Cauchy tails',
          tag: 'Concept · Tail Robustness',
          fragments: 2,
          takeaway:
            'On Gaussian N(μ, σ²), the sample mean achieves 1.57× lower variance than the sample median; on Cauchy(x₀, γ), the sample mean never concentrates at all while the sample median converges at O(1/√n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <MeanVsMedianCauchySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Hand-Tracing n = 100 Samples</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="n=100" /> draws from <MathFormula tex="\mathcal{N}(0, 1)" />:{' '}
                      <MathFormula tex="\mathrm{Var}(\bar{X}) = 1/100 = 0.010" /> (<MathFormula tex="\mathrm{SE}=0.100" />),
                      whereas <MathFormula tex="\mathrm{Var}(\mathrm{Med}) \approx \frac{\pi}{2 \cdot 100} = 0.0157" />{' '}
                      (<MathFormula tex="\mathrm{SE}=0.125" />). The median needs <MathFormula tex="57\%" /> more data!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Cauchy Breaks Sample Means
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="X_i \sim \mathrm{Cauchy}(0, 1)" /> (PDF{' '}
                      <MathFormula tex="\frac{1}{\pi(1+x^2)}" />), characteristic function invariance yields{' '}
                      <MathFormula tex="\bar{X}_n \stackrel{d}{=} X_1" /> for <strong>every <MathFormula tex="n" /></strong>!
                      Even <MathFormula tex="n = 10^6" /> gives no narrowing, while the sample median converges cleanly with{' '}
                      <MathFormula tex="\mathrm{Var}(\mathrm{Med}) \approx \frac{\pi^2}{4n} = 0.0247" /> at{' '}
                      <MathFormula tex="n=100" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the two panels of the diagram above from left to right. Think of an <strong>estimator</strong>{' '}
                <MathFormula tex="\hat{\theta}" /> as any recipe turning <MathFormula tex="n" /> observations into a
                single guess for an unknown population parameter <MathFormula tex="\theta" /> (here, the center). On{' '}
                <strong>thin-tailed Gaussian data (left panel)</strong>, both the sample mean{' '}
                <MathFormula tex="\bar{X}" /> and sample median shrink toward the truth at rate{' '}
                <MathFormula tex="1/\sqrt{n}" />, with the mean winning by variance ratio{' '}
                <MathFormula tex="\pi/2 \approx 1.57\times" />. On <strong>heavy-tailed Cauchy data (right panel)</strong>,
                rare extreme outliers arrive frequently enough that averaging them keeps <MathFormula tex="\bar{X}_n" />{' '}
                just as wild at <MathFormula tex="n = 1{,}000{,}000" /> as at <MathFormula tex="n = 1" />—while the median
                calmly ignores extreme tails and converges cleanly!
              </p>
              <p>
                Notice the first-principles lesson: <strong>no single location estimator dominates everywhere</strong>.
                The sample mean weights extreme values linearly, which harvests maximum precision under Gaussian tails
                but lets a single <MathFormula tex="10^4" />-ms network stall hijack an entire latency average.
              </p>
              <Callout kind="production" title="Robust Telemetry: Trimmed Means &amp; Median-of-Means">
                Production latency dashboards report percentiles (<MathFormula tex="p_{50}, p_{95}, p_{99}" />) or
                Winsorized/trimmed means precisely because real RPC/tail distributions behave closer to heavy-tailed
                Pareto/Cauchy mixtures than clean Gaussians!
              </Callout>
            </>
          ),
          terms: ['Relative Efficiency (Gaussian vs. Cauchy)'],
          references: [
            {
              label: 'Statistical Inference (2nd ed.)',
              authors: 'G. Casella & R. L. Berger',
              venue: 'Duxbury Press, Ch. 5 & Ch. 10',
              year: 2002,
              note: 'Asymptotic relative efficiency of sample mean vs. sample median.',
            },
          ],
        },
        {
          id: 'bias-variance-and-chi2-t-f',
          title: 'Bias–Variance Decomposition (MSE) & Exact χ², t, F Sampling Distributions',
          subtitle:
            'Why slightly biased estimators can beat unbiased ones in Mean Squared Error, plus exact small-sample laws derived from Gaussian draws',
          tag: 'Concept · Finite-Sample Laws',
          fragments: 2,
          takeaway:
            'MSE(θ̂) = Bias(θ̂)² + Var(θ̂), allowing controlled shrinkage bias to reduce total error; finite-sample Gaussian inference relies on Cochran’s χ²_{n−1}, Student’s t_{n−1}, and Snedecor’s F_{d₁,d₂}.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <SamplingDistributionsTriadSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. MSE = Bias² + Variance (Exact Identity)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Expanding <MathFormula tex="\mathbb{E}[(\hat{\theta} - \theta)^2]" /> around{' '}
                      <MathFormula tex="\mathbb{E}[\hat{\theta}]" /> eliminates the cross-term:{' '}
                      <MathFormula tex="\mathrm{MSE}(\hat{\theta}) = (\mathbb{E}[\hat{\theta}] - \theta)^2 + \mathrm{Var}(\hat{\theta})" />.
                      For Gaussian variance, biased{' '}
                      <MathFormula tex="\frac{1}{n+1}\sum (X_i - \bar{X})^2" /> has <em>strictly lower MSE</em> than
                      unbiased Bessel <MathFormula tex="S^2 = \frac{1}{n-1}\sum (X_i - \bar{X})^2" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Why Exact χ², t, F Matter for Small n
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      When <MathFormula tex="n = 8" /> canary servers are benchmarked, plugging sample{' '}
                      <MathFormula tex="S" /> into a normal <MathFormula tex="\pm 1.96" /> interval under-covers! Student’s{' '}
                      <MathFormula tex="t_7" /> widens the 95% critical factor to <MathFormula tex="2.365" />, while{' '}
                      <MathFormula tex="F_{d_1,d_2}" /> compares nested model variances directly.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the three exact Gaussian sampling distributions chain together: start with i.i.d.{' '}
                <MathFormula tex="Z_i \sim \mathcal{N}(0, 1)" />; sum their squares to get{' '}
                <MathFormula tex="\chi^2_k" />; divide <MathFormula tex="Z" /> by <MathFormula tex="\sqrt{\chi^2_\nu / \nu}" />{' '}
                to get <MathFormula tex="t_\nu" />; and take the ratio of two independent mean-squares{' '}
                <MathFormula tex="(\chi^2_{d_1}/d_1)/(\chi^2_{d_2}/d_2)" /> to get <MathFormula tex="F_{d_1, d_2}" />!
              </p>
              <Callout kind="invariant" title="Cochran’s Independence Miracle">
                Only for Gaussian samples are the sample mean <MathFormula tex="\bar{X}" /> and sample variance{' '}
                <MathFormula tex="S^2" /> <strong>statistically independent</strong>! That independence is precisely why
                the numerator <MathFormula tex="(\bar{X}-\mu)/(\sigma/\sqrt{n}) \sim \mathcal{N}(0,1)" /> and denominator{' '}
                <MathFormula tex="(n-1)S^2/\sigma^2 \sim \chi^2_{n-1}" /> form an exact Student-<MathFormula tex="t_{n-1}" />{' '}
                pivot.
              </Callout>
            </>
          ),
          terms: [
            'Bias–Variance Decomposition (MSE)',
            'Chi-Squared Distribution (χ²_k)',
            "Student's t-Distribution (t_ν)",
            "Snedecor's F-Distribution (F_{d₁,d₂})",
          ],
          references: [
            {
              label: 'All of Statistics: A Concise Course in Statistical Inference',
              authors: 'L. Wasserman',
              venue: 'Springer, Ch. 6 & Ch. 8',
              year: 2004,
              note: 'MSE bias-variance decomposition and exact χ², t, and F derivations.',
            },
          ],
        },
        {
          id: 'check-sampling-mean-median-mse',
          title: 'Diagnostic Check: Cauchy Tails, MSE Decomposition & Finite-Sample Laws',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.1',
          fragments: 0,
          takeaway:
            'Sample mean fails to concentrate on Cauchy tails; MSE = Bias² + Variance lets shrunk biased estimators beat unbiased ones; small-n Gaussian inference with estimated S uses Student’s t_{n−1}.',
          visual: (
            <CheckQuestion
              scenario="A latency telemetry pipeline monitors n = 10 canary requests per deployment from a symmetric heavy-tailed Cauchy(μ, γ) distribution, and also runs a separate n = 6 Gaussian N(μ, σ²) regression benchmark with unknown variance σ²."
              prompt="Which pair of statistical choices is mathematically sound?"
              options={[
                {
                  id: 'a',
                  label: 'Use the sample mean X̄ for the Cauchy canary (since CLT shrinks variance by 1/10) and standard normal ±1.96 z-quantiles for the n = 6 Gaussian benchmark',
                  detail: 'CLT applies identically to Cauchy distributions, and n = 6 needs no t-correction.',
                },
                {
                  id: 'b',
                  label: 'Use the sample mean X̄ for Cauchy because it is always unbiased and minimizes MSE = Bias² + Var across all distributions',
                  detail: 'The sample mean has finite variance for every continuous distribution.',
                },
                {
                  id: 'c',
                  label: 'Use the sample median (or trimmed estimator) for the Cauchy canary because X̄ stays Cauchy(μ, γ) for any n, and use Student’s t_{n−1} = t₅ critical values for the n = 6 Gaussian benchmark with estimated S',
                  detail: 'Cauchy has infinite mean/variance so X̄ never concentrates, while Student’s t₅ accounts for estimating σ² from (n−1)S²/σ² ~ χ²₅.',
                },
                {
                  id: 'd',
                  label: 'Use Bessel’s unbiased S² = ∑(Xᵢ − X̄)²/(n − 1) because unbiased estimators always achieve the lowest possible MSE = Bias² + Var',
                  detail: 'Adding zero bias guarantees minimum Mean Squared Error.',
                },
              ]}
              correctId="c"
              explanation="Because Cauchy(μ, γ) has infinite expectation and variance, the sample mean X̄ follows Cauchy(μ, γ) for every sample size n and never converges—whereas the sample median converges cleanly at O(1/√n). For n = 6 Gaussian draws with unknown σ², replacing σ by S yields an exact t_{n−1} = t₅ pivot (wider than ±1.96). Also, unbiasedness does not guarantee minimum MSE: multiplying ∑(Xᵢ − X̄)² by 1/(n+1) lowers MSE despite a tiny bias!"
            />
          ),
          notes: (
            <>
              <p>
                Notice how Option D exposes a classic interview trap: <strong>unbiasedness</strong> is just one
                constraint (<MathFormula tex="\mathbb{E}[\hat{\theta}] = \theta" />). In high-noise or multi-parameter
                regimes (Ridge, Stein shrinkage, <MathFormula tex="\frac{1}{n+1}\sum (X_i - \bar{X})^2" />), trading a
                small bias for a large variance drop strictly improves <MathFormula tex="\mathrm{MSE}" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sufficient-stats-rao-blackwell-exp-families',
      number: '7.1.2',
      title: 'Sufficient Statistics, Rao–Blackwell UMVUE & Canonical Exponential Families',
      depth: 'concept',
      summary:
        'Compress n samples losslessly via Neyman–Fisher Factorization, collapse estimator variance to the unique UMVUE via Rao–Blackwell, and unify Bernoulli, Poisson, Gaussian, and Gamma inside Canonical Exponential Families.',
      prerequisites: ['Section 7.1.1 (Bias–Variance & Sampling Laws)'],
      terms: [
        'Sufficient Statistic & Neyman–Fisher Factorization',
        'Rao–Blackwell Theorem & UMVUE',
        'Canonical Exponential Family',
        'Log-Partition Function A(η)',
      ],
      slides: [
        {
          id: 'sufficiency-and-rao-blackwell',
          title: 'Sufficient Statistics (Neyman–Fisher) & Rao–Blackwell UMVUE',
          subtitle:
            'Compressing raw datasets without losing parameter information, and systematically turning crude unbiased guesses into optimal estimators',
          tag: 'Foundations · Sufficiency & UMVUE',
          fragments: 2,
          takeaway:
            'By Neyman–Fisher Factorization p_θ(x) = h(x)g_θ(T(x)), T(X) retains 100% of information about θ; Rao–Blackwell conditioning E[θ̃ | T(X)] strictly reduces variance toward the unique UMVUE.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <SufficiencyRaoBlackwellSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Neyman–Fisher Factorization</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="X_1,\dots,X_n \stackrel{\text{i.i.d.}}{\sim} \mathrm{Poisson}(\lambda)" />,{' '}
                      <MathFormula tex="p_\lambda(x) = \underbrace{\left(\prod_{i=1}^n \frac{1}{x_i!}\right)}_{h(x)} \cdot \underbrace{e^{-n\lambda}\lambda^{\sum x_i}}_{g_\lambda(T(x))}" />
                      . The total count <MathFormula tex="T(X) = \sum X_i" /> is <strong>sufficient</strong>—discarding
                      per-request counts loses zero statistical information!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Rao–Blackwell + Lehmann–Scheffé
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      By the Law of Total Variance,{' '}
                      <MathFormula tex="\mathrm{Var}(\tilde{\theta}) = \mathrm{Var}(\mathbb{E}[\tilde{\theta}\mid T]) + \mathbb{E}[\mathrm{Var}(\tilde{\theta}\mid T)]" />.
                      If <MathFormula tex="T" /> is also <em>complete</em> (no non-zero zero-mean functions of{' '}
                      <MathFormula tex="T" />), Lehmann–Scheffé guarantees{' '}
                      <MathFormula tex="\hat{\theta}_{\text{RB}} = \mathbb{E}[\tilde{\theta}\mid T]" /> is the unique{' '}
                      <strong>Uniformly Minimum Variance Unbiased Estimator (UMVUE)</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how counterintuitive the Poisson zero-probability UMVUE looks at first:{' '}
                <MathFormula tex="\hat{\theta}_{\text{MLE}} = e^{-\bar{X}}" /> is actually slightly <em>biased</em>{' '}
                upward by Jensen’s inequality (<MathFormula tex="\mathbb{E}[e^{-\bar{X}}] > e^{-\lambda}" />), whereas
                Rao–Blackwellizing <MathFormula tex="\mathbf{1}_{X_1=0}" /> yields the exact unbiased UMVUE{' '}
                <MathFormula tex="\left(1 - \frac{1}{n}\right)^{\sum X_i}" />!
              </p>
              <Callout kind="invariant" title="Streaming Telemetry Compression">
                Sufficient statistics power distributed observability: edge nodes only emit rolling sufficient summaries{' '}
                <MathFormula tex="(n, \sum X_i, \sum X_i^2)" /> rather than raw events, enabling exact global mean,
                variance, and Gaussian MLE merging across clusters.
              </Callout>
            </>
          ),
          terms: [
            'Sufficient Statistic & Neyman–Fisher Factorization',
            'Rao–Blackwell Theorem & UMVUE',
          ],
          references: [
            {
              label: 'Information and Accuracy Attainable in the Estimation of Statistical Parameters',
              authors: 'C. R. Rao',
              venue: 'Bulletin of the Calcutta Mathematical Society, 37: 81–91',
              year: 1945,
              note: 'Co-discovered the Cramér–Rao bound and Rao–Blackwell conditioning.',
            },
            {
              label: 'Conditional Expectation and Unbiased Sequential Estimation',
              authors: 'D. Blackwell',
              venue: 'The Annals of Mathematical Statistics, 18(1): 105–110',
              year: 1947,
              note: 'Proved variance reduction via conditional expectation given sufficient statistics.',
            },
          ],
        },
        {
          id: 'canonical-exponential-families',
          title: 'Canonical Exponential Families & Log-Partition Cumulants A(η)',
          subtitle:
            'The master template unifying Bernoulli, Poisson, Gaussian, Exponential, and Gamma — and why their log-likelihoods are globally concave',
          tag: 'Foundations · Exponential Families',
          fragments: 2,
          takeaway:
            'Every Canonical Exponential Family p(x|η) = h(x)exp(ηᵀT(x) − A(η)) has gradient ∇A(η) = E[T(X)] and positive-semidefinite Hessian ∇²A(η) = Cov(T(X)) = I(η), making MLE globally concave!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Derivation
                title="Canonical Exponential Family Form &amp; Log-Partition Cumulant Identities"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Canonical Exponential Family Density / PMF',
                    tex: String.raw`p(x \mid \eta) = h(x)\exp\!\Big(\eta^\top T(x) - A(\eta)\Big), \qquad A(\eta) = \ln \int h(x)\exp(\eta^\top T(x))\,dx`,
                    note: 'η is the natural (canonical) parameter, T(x) the sufficient statistic, h(x) the base measure, and A(η) the log-partition normalizer ensuring ∑ or ∫ p(x|η) = 1.',
                  },
                  {
                    label: 'First Derivative Generates Mean μ = E[T(X)]',
                    tex: String.raw`\nabla_\eta A(\eta) = \frac{\int h(x)\,T(x)\exp(\eta^\top T(x))\,dx}{\int h(x)\exp(\eta^\top T(x))\,dx} = \mathbb{E}_\eta[T(X)] = \mu`,
                    note: 'Check Bernoulli(p): p(x) = exp(x·ln[p/(1−p)] − ln(1+e^η)), so η = ln(p/(1−p)) and A′(η) = e^η/(1+e^η) = σ(η) = p!',
                  },
                  {
                    label: 'Second Derivative Generates Covariance & Fisher Information',
                    tex: String.raw`\nabla_\eta^2 A(\eta) = \operatorname{Cov}_\eta(T(X)) = \mathcal{I}(\eta) \succeq 0`,
                    note: 'For Poisson(λ): η = ln λ, T(x) = x, A(η) = e^η ⇒ A′(η) = e^η = λ and A″(η) = e^η = λ = Var(X)!',
                  },
                  {
                    label: 'Moment-Matching MLE Optimality',
                    tex: String.raw`\nabla_\eta \ell(\eta) = \sum_{i=1}^n T(x_i) - n\,\nabla_\eta A(\eta) = 0 \implies \mathbb{E}_{\hat{\eta}}[T(X)] = \frac{1}{n}\sum_{i=1}^n T(x_i)`,
                    note: 'Because A(η) is convex, −ℓ(η) is convex! Any stationary point where expected sufficient stats match empirical averages is a global MLE.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Quick Canonical Dictionary</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Bernoulli(<MathFormula tex="p" />):</strong> <MathFormula tex="\eta = \ln\frac{p}{1-p}" />{' '}
                      (Logit), <MathFormula tex="A(\eta) = \ln(1+e^\eta)" />.<br />
                      <strong>Poisson(<MathFormula tex="\lambda" />):</strong> <MathFormula tex="\eta = \ln\lambda" />{' '}
                      (Log), <MathFormula tex="A(\eta) = e^\eta" />.<br />
                      <strong>Gaussian(<MathFormula tex="\mu,\sigma^2" />):</strong>{' '}
                      <MathFormula tex="\eta = \mu/\sigma^2" />, <MathFormula tex="A(\eta) = \frac{1}{2}\sigma^2\eta^2" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Why Exponential Families Power GLMs &amp; Bayes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      By the Pitman–Koopman–Darmois theorem, <em>only</em> exponential families admit fixed-dimension
                      sufficient statistics as <MathFormula tex="n\to\infty" />—explaining why they uniquely unlock both
                      conjugate Bayesian updating (Chapter 9) and Generalized Linear Models!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <MathFormula tex="A(\eta)" /> is called the <strong>log-partition function</strong> (and
                cumulant generating function): differentiating <MathFormula tex="A(\eta)" /> effortlessly produces every
                cumulant of <MathFormula tex="T(X)" />, and since covariance matrices are always positive semidefinite,{' '}
                <MathFormula tex="A(\eta)" /> is <strong>always convex</strong>—eliminating spurious local maxima during
                MLE training!
              </p>
            </>
          ),
          terms: ['Canonical Exponential Family', 'Log-Partition Function A(η)'],
          references: [
            {
              label: 'Graphical Models, Exponential Families, and Variational Inference',
              authors: 'M. J. Wainwright & M. I. Jordan',
              venue: 'Foundations and Trends in Machine Learning, 1(1–2): 1–305',
              year: 2008,
              note: 'Definitive treatment of natural parameters, log-partition duality, and Fisher geometry.',
            },
          ],
        },
        {
          id: 'check-sufficiency-and-exp-families',
          title: 'Diagnostic Check: Sufficiency, Rao–Blackwell & Exponential Families',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'Factorization identifies sufficient T(X), Rao–Blackwell conditioning guarantees variance ≤ crude estimator, and log-partition derivatives ∇A(η), ∇²A(η) give mean and covariance/Fisher info.',
          visual: (
            <CheckQuestion
              scenario="You model i.i.d. daily incident counts X₁, …, X_n ~ Poisson(λ) and rewrite the PMF in canonical exponential family form p(x | η) = h(x) exp(η·x − A(η))."
              prompt="Which statement accurately describes the sufficient statistic, canonical parameters, and UMVUE for θ = P(X = 0) = e^{−λ}?"
              options={[
                {
                  id: 'a',
                  label: 'T(X) = ∑Xᵢ is sufficient by Neyman–Fisher factorization; η = ln λ and A(η) = e^η satisfy A′(η) = A″(η) = λ; and Rao–Blackwellizing 1{X₁=0} on T(X) yields the unique UMVUE (1 − 1/n)^{∑Xᵢ}',
                  detail: 'Matching exponential terms gives η = ln λ, A(η) = e^η, and E[1{X₁=0} | ∑Xᵢ = s] = ((n−1)/n)^s.',
                },
                {
                  id: 'b',
                  label: 'The sample maximum max(Xᵢ) is sufficient for Poisson(λ), and the canonical parameter is η = λ with A(η) = λ²/2',
                  detail: 'Poisson shares the Gaussian quadratic log-partition function.',
                },
                {
                  id: 'c',
                  label: 'Conditioning 1{X₁=0} on ∑Xᵢ increases estimator variance because conditional expectations discard individual observations',
                  detail: 'Rao–Blackwell increases variance while preserving unbiasedness.',
                },
                {
                  id: 'd',
                  label: 'Log-partition A(η) can be concave in η, creating multiple spurious local maxima in Poisson MLE',
                  detail: 'Poisson log-likelihood is non-convex in the natural parameter η.',
                },
              ]}
              correctId="a"
              explanation="Writing e^{−λ} λ^x / x! = (1/x!) exp(x·ln λ − e^{ln λ}) identifies h(x) = 1/x!, T(x) = x, η = ln λ, and A(η) = e^η. Differentiating gives A′(η) = e^η = λ (mean) and A″(η) = e^η = λ (variance, always ≥ 0 so A is convex!). By Neyman–Fisher factorization ∑Xᵢ is complete and sufficient, and Rao–Blackwell conditioning E[1{X₁=0} | ∑Xᵢ = s] = (1 − 1/n)^s yields the unique UMVUE."
            />
          ),
          notes: (
            <>
              <p>
                Notice how fast you can derive any exponential family’s mean and variance just by reading off{' '}
                <MathFormula tex="A(\eta)" />: no messy infinite series or integration by parts required!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'fisher-crlb-tests-and-gauss-markov',
      number: '7.1.3',
      title: 'Fisher Information, Cramér–Rao Lower Bound, Wilks/Wald/Score Tests & Gauss–Markov BLUE',
      depth: 'mechanism',
      summary:
        'Prove the Cramér–Rao Lower Bound (CRLB) via Cauchy–Schwarz, compare the asymptotic Likelihood Ratio, Wald, and Rao Score test trinity, and establish the Gauss–Markov BLUE optimality of Ordinary Least Squares (OLS).',
      prerequisites: [
        'Section 7.1.2 (Canonical Exponential Families)',
        'Linear Algebra Basics (XᵀX & Cauchy–Schwarz)',
      ],
      terms: [
        'Score Function U(θ)',
        'Fisher Information I(θ)',
        'Cramér–Rao Lower Bound (CRLB)',
        'Wilks Likelihood Ratio / Wald / Rao Score Tests',
        'Gauss–Markov Theorem (OLS BLUE)',
      ],
      slides: [
        {
          id: 'fisher-info-and-crlb-proof',
          title: 'Score Function, Fisher Information I(θ) & Cramér–Rao Lower Bound (CRLB)',
          subtitle:
            'Proving the fundamental variance speed limit for any unbiased estimator using the Cauchy–Schwarz inequality',
          tag: 'Formal Theory · CRLB Proof',
          fragments: 0,
          takeaway:
            'Fisher Information I_n(θ) = n·I₁(θ) measures log-likelihood curvature; by Cauchy–Schwarz, every unbiased estimator satisfies Var(θ̂) ≥ 1 / I_n(θ), with equality achieved iff θ̂ − θ is linear in the score U(θ).',
          visual: (
            <Derivation
              title="Cauchy–Schwarz Proof of the Cramér–Rao Lower Bound (CRLB)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Score Function U(θ) Has Zero Mean',
                  tex: String.raw`U(\theta) = \nabla_\theta \ell(\theta; X) = \sum_{i=1}^n \frac{\partial \ln p(X_i \mid \theta)}{\partial \theta}, \qquad \mathbb{E}_\theta[U(\theta)] = \int \frac{\partial_\theta p(x\mid\theta)}{p(x\mid\theta)} p(x\mid\theta)\,dx = \frac{\partial}{\partial \theta}(1) = 0`,
                  note: 'Differentiating under the integral (regularity condition) proves the expected score at the true θ is identically zero.',
                },
                {
                  label: 'Fisher Information Equivalence: Variance = Negative Curvature',
                  tex: String.raw`\mathcal{I}_n(\theta) = \operatorname{Var}_\theta(U(\theta)) = \mathbb{E}_\theta[U(\theta)^2] = -\mathbb{E}_\theta\!\left[\frac{\partial^2 \ell(\theta; X)}{\partial \theta^2}\right] = n\,\mathcal{I}_1(\theta)`,
                  note: 'Independent observations add Fisher information linearly! Sharper log-likelihood curvature −ℓ″(θ) means higher I(θ) and tighter parameter precision.',
                },
                {
                  label: 'Covariance Between Estimator θ̂ and Score U(θ)',
                  tex: String.raw`\text{Let } m(\theta) = \mathbb{E}_\theta[\hat{\theta}] = \theta + b(\theta). \quad \operatorname{Cov}_\theta(\hat{\theta}, U(\theta)) = \int \hat{\theta}(x)\,\partial_\theta p(x\mid\theta)\,dx = m'(\theta) = 1 + b'(\theta)`,
                  note: 'For any unbiased estimator (bias b(θ) = 0), Cov(θ̂, U(θ)) = 1 identically!',
                },
                {
                  label: 'Apply Cauchy–Schwarz: Cov(θ̂, U)² ≤ Var(θ̂)·Var(U)',
                  tex: String.raw`\operatorname{Var}_\theta(\hat{\theta}) \ge \frac{\big(1 + b'(\theta)\big)^2}{\mathcal{I}_n(\theta)} \quad \xrightarrow{\text{unbiased } b(\theta)=0} \quad \operatorname{Var}_\theta(\hat{\theta}) \ge \frac{1}{\mathcal{I}_n(\theta)}`,
                  note: 'CRLB equality holds iff θ̂ − θ = c(θ)·U(θ) (linear in score), which holds exactly for canonical exponential family sample means like X̄ in N(μ, σ²)!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Think of <strong>Fisher Information</strong> <MathFormula tex="\mathcal{I}(\theta)" /> as the curvature
                of the log-likelihood bowl at the truth: a steep, narrow peak gives huge <MathFormula tex="\mathcal{I}(\theta)" />{' '}
                and tiny variance <MathFormula tex="1/\mathcal{I}(\theta)" />; a flat plateau gives tiny{' '}
                <MathFormula tex="\mathcal{I}(\theta)" /> and huge uncertainty! Inline reminder of the{' '}
                <strong>Cauchy–Schwarz inequality</strong> used in Step 4: for any two random variables{' '}
                <MathFormula tex="A, B" />, <MathFormula tex="\mathrm{Cov}(A, B)^2 \le \mathrm{Var}(A)\,\mathrm{Var}(B)" />{' '}
                (equivalently, correlation <MathFormula tex="\rho(A,B) \in [-1, 1]" />).
              </p>
              <Callout kind="invariant" title="CRLB Regularity Pitfall: Uniform(0, θ)">
                The CRLB requires the support of <MathFormula tex="X" /> <em>not</em> to depend on{' '}
                <MathFormula tex="\theta" />! For <MathFormula tex="X_i \sim \mathrm{Uniform}(0, \theta)" />, the sample
                maximum achieves variance <MathFormula tex="O(1/n^2)" />—beating the <MathFormula tex="O(1/n)" /> CRLB
                rate because differentiation under the integral fails at the moving boundary <MathFormula tex="x=\theta" />.
              </Callout>
            </>
          ),
          terms: ['Score Function U(θ)', 'Fisher Information I(θ)', 'Cramér–Rao Lower Bound (CRLB)'],
          references: [
            {
              label: 'Mathematical Methods of Statistics',
              authors: 'H. Cramér',
              venue: 'Princeton University Press',
              year: 1946,
              note: 'Independent formulation of the Cramér–Rao inequality.',
            },
          ],
        },
        {
          id: 'wilks-wald-score-and-gauss-markov',
          title: 'Likelihood Ratio / Wald / Score Trinity & Gauss–Markov BLUE Theorem',
          subtitle:
            'Comparing the three classical chi-squared hypothesis tests on curved likelihoods, plus why OLS is the Best Linear Unbiased Estimator (BLUE)',
          tag: 'Mechanism · Tests & OLS BLUE',
          fragments: 2,
          takeaway:
            'Wilks LRT, Wald, and Rao Score tests are asymptotically equivalent χ²_r tests, though LRT is reparameterization-invariant and Score needs only the null fit; Gauss–Markov proves OLS is BLUE without assuming Gaussian errors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <LikelihoodTestsAndGaussMarkovSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Choosing Between LRT, Wald &amp; Score</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Wilks LRT</strong> (<MathFormula tex="2[\ell(\hat{\theta}) - \ell(\theta_0)] \xrightarrow{d} \chi^2_r" />)
                      is invariant under reparameterization and avoids Wald’s Hauck–Donner failure.{' '}
                      <strong>Rao Score</strong> (<MathFormula tex="U(\theta_0)^\top \mathcal{I}(\theta_0)^{-1} U(\theta_0)" />)
                      screens millions of candidate features in genomics/ads without refitting{' '}
                      <MathFormula tex="H_1" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Gauss–Markov Proof Intuition (BLUE)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Write any linear unbiased estimator <MathFormula tex="\tilde{\beta} = ((X^\top X)^{-1}X^\top + D)y" />.
                      Unbiasedness forces <MathFormula tex="DX = 0" />, so{' '}
                      <MathFormula tex="\mathrm{Cov}(\tilde{\beta}) = \sigma^2(X^\top X)^{-1} + \sigma^2 DD^\top \succeq \mathrm{Cov}(\hat{\beta}_{\text{OLS}})" />
                      ! Note: under heteroscedasticity (<MathFormula tex="\Sigma \neq \sigma^2 I" />), Generalized Least
                      Squares (GLS) <MathFormula tex="(X^\top \Sigma^{-1} X)^{-1}X^\top\Sigma^{-1}y" /> becomes BLUE.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read <strong>Panel A (left)</strong> of the diagram above geometrically on the concave log-likelihood
                curve <MathFormula tex="\ell(\theta)" />: testing whether null hypothesis <MathFormula tex="\theta_0" />{' '}
                matches the MLE peak <MathFormula tex="\hat{\theta}" /> can be measured three ways—<strong>vertically</strong>{' '}
                by drop in log-likelihood (<strong>Wilks LRT</strong>, green bar), <strong>horizontally</strong> by
                scaled distance along the axis (<strong>Wald</strong>, blue bar), or by the <strong>slope</strong> at{' '}
                <MathFormula tex="\theta_0" /> alone (<strong>Rao Score</strong>, purple tangent line). All three share
                the same asymptotic <MathFormula tex="\chi^2_r" /> null distribution!
              </p>
              <p>
                Now read <strong>Panel B (right)</strong> and note the quick matrix-order notation:{' '}
                <MathFormula tex="A \succeq 0" /> means symmetric matrix <MathFormula tex="A" /> is positive semidefinite
                (<MathFormula tex="v^\top A v \ge 0" /> for every vector <MathFormula tex="v" />), which guarantees every
                coordinate’s variance <MathFormula tex="\mathrm{Var}(\tilde{\beta}_j) \ge \mathrm{Var}(\hat{\beta}_{\text{OLS},j})" />.
                Memorize two key distinctions about the <strong>Gauss–Markov Theorem</strong>: (1) it does{' '}
                <strong>not</strong> require Gaussian noise—any zero-mean, uncorrelated, constant-variance noise suffices;
                (2) OLS is only optimal among <em>linear unbiased</em> estimators. If errors are Laplace or Cauchy,
                nonlinear L1/median regression beats OLS; if predictors are collinear, biased Ridge/James–Stein
                shrinkage beats OLS in MSE!
              </p>
            </>
          ),
          terms: [
            'Wilks Likelihood Ratio / Wald / Rao Score Tests',
            'Gauss–Markov Theorem (OLS BLUE)',
          ],
          references: [
            {
              label: 'The Large-Sample Distribution of the Likelihood Ratio for Testing Composite Hypotheses',
              authors: 'S. S. Wilks',
              venue: 'The Annals of Mathematical Statistics, 9(1): 60–62',
              year: 1938,
              note: 'Proved 2(ℓ(θ̂) − ℓ(θ₀)) → χ²_r under H₀.',
            },
          ],
        },
        {
          id: 'check-crlb-tests-gauss-markov',
          title: 'Diagnostic Check: CRLB, Likelihood Tests & Gauss–Markov BLUE',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.3',
          fragments: 0,
          takeaway:
            'CRLB = 1/I_n(θ) bounds unbiased variance; Score tests require fitting only H₀; Gauss–Markov proves OLS is BLUE under spherical errors without Gaussianity.',
          visual: (
            <CheckQuestion
              scenario="A platform team screens 500,000 candidate sparse ad features against a baseline null Generalized Linear Model (GLM) with fixed intercept and 10 core covariates, and separately verifies Ordinary Least Squares (OLS) properties on non-Gaussian bounded latency residuals with constant variance σ² and zero correlation."
              prompt="Which conclusion holds for both problems?"
              options={[
                {
                  id: 'a',
                  label: 'Wald tests are fastest for screening 500,000 features because they do not require fitting H₁, and Gauss–Markov fails because the residuals are non-Gaussian',
                  detail: 'Wald needs only H₀, while Gauss–Markov requires exact Normality.',
                },
                {
                  id: 'b',
                  label: 'The Cramér–Rao Lower Bound guarantees that OLS achieves minimum MSE among all biased and unbiased estimators combined',
                  detail: 'BLUE rules out Ridge or James–Stein having lower MSE.',
                },
                {
                  id: 'c',
                  label: 'Wilks Likelihood Ratio Test requires zero model fits at all, and Fisher information shrinks as I_n(θ) = I₁(θ)/n',
                  detail: 'More i.i.d. samples dilute Fisher information.',
                },
                {
                  id: 'd',
                  label: 'Rao Score tests screen all 500,000 features using only the baseline H₀ fit (no per-feature H₁ MLE needed), and OLS remains the Best Linear Unbiased Estimator (BLUE) on those residuals despite non-Gaussianity',
                  detail: 'Score evaluates ∇ℓ(θ₀)ᵀ I(θ₀)⁻¹ ∇ℓ(θ₀) at θ₀ alone, and Gauss–Markov requires only E[ε|X]=0 and Cov(ε|X)=σ²I.',
                },
              ]}
              correctId="d"
              explanation="The Rao Score statistic U(θ₀)ᵀ I(θ₀)⁻¹ U(θ₀) only needs the baseline H₀ MLE fit—making it orders of magnitude faster than fitting 500,000 separate H₁ models for Wald or Wilks LRT! Meanwhile, Gauss–Markov establishes OLS as BLUE under E[ε|X]=0 and Cov(ε|X)=σ²I without assuming Gaussian noise (Normality is only needed for exact finite-sample t/F p-values)."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the three tests complement each other in practice: use <strong>Score</strong> for
                ultra-fast feature screening, <strong>Wilks LRT</strong> for reliable nested model comparison, and{' '}
                <strong>Wald</strong> (with caution under separation!) for quick single-coefficient confidence
                intervals.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
