import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { PowerLawTailLab } from './labs/PowerLawTailLab';

function CorrelatedVarianceSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of independent errors scaling standard deviation as sqrt(N) versus positively correlated errors scaling standard deviation linearly as N"
    >
      {/* Left: Independent replicas */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        A. Independent Shards (Cov(Xᵢ, Xⱼ) = 0)
      </text>
      <text x="30" y="49" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Errors cancel across shards; standard deviation scales as √N
      </text>

      {[0, 1, 2, 3].map((i) => {
        const bx = 36 + i * 88;
        const delta = i % 2 === 0 ? '+σ' : '−σ';
        const color = i % 2 === 0 ? 'var(--accent)' : 'var(--teal)';
        const fill = i % 2 === 0 ? 'var(--accent-soft)' : 'var(--teal-soft)';
        return (
          <g key={`ind-${i}`}>
            <rect x={bx} y="68" width="76" height="44" rx="6" fill={fill} stroke={color} strokeWidth="1.5" />
            <text x={bx + 38} y="87" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Shard {i + 1}
            </text>
            <text x={bx + 38} y="103" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
              {delta}
            </text>
          </g>
        );
      })}

      <rect x="30" y="128" width="354" height="64" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="207" y="149" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Var(∑ Xᵢ) = Nσ² ⇒ Standard Deviation SD(X̄) = σ/√N
      </text>
      <text x="207" y="167" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Adding N = 100 independent replicas shrinks mean noise 10×
      </text>
      <text x="207" y="182" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Assumption: no shared rack power, switch, or bad deploy!
      </text>

      {/* Right: Correlated fleet */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        B. Correlated Fleet (Cov(Xᵢ, Xⱼ) = ρσ² &gt; 0)
      </text>
      <text x="436" y="49" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Shared failure domain (power / switch): N(N−1) cross-terms!
      </text>

      {[0, 1, 2, 3].map((i) => {
        const bx = 442 + i * 88;
        return (
          <g key={`cor-${i}`}>
            <rect x={bx} y="68" width="76" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
            <text x={bx + 38} y="87" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Shard {i + 1}
            </text>
            <text x={bx + 38} y="103" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
              +σ (all!)
            </text>
          </g>
        );
      })}

      <rect x="436" y="128" width="354" height="64" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="613" y="149" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Var(∑ Xᵢ) = Nσ² + N(N−1)ρσ²  ⇒  SD(X̄) ≈ √ρ · σ
      </text>
      <text x="613" y="167" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Even ρ = 0.25 caps noise reduction at 2× regardless of N!
      </text>
      <text x="613" y="182" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Law of Large Numbers fails to vanish cross-correlation floor
      </text>
    </svg>
  );
}

function CovarianceMatrixEllipseSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Covariance matrix anatomy showing diagonal variances and symmetric off-diagonal covariances paired with a rotated 2D probability contour ellipse aligned along principal component eigenvectors"
    >
      <defs>
        <marker id="cov-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="cov-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Covariance Matrix Anatomy */}
      <rect x="14" y="10" width="386" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        A. Covariance Matrix Σ ∈ ℝᵈˣᵈ (Symmetric &amp; PSD)
      </text>
      <text x="30" y="49" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Positive Semidefinite (PSD): wᵀΣw = Var(wᵀX) ≥ 0 for all w ∈ ℝᵈ
      </text>

      {/* 2x2 Matrix Grid */}
      <rect x="44" y="66" width="154" height="48" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="121" y="87" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Σ₁₁ = Var(X₁) = σ₁²
      </text>
      <text x="121" y="103" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Diagonal ≥ 0
      </text>

      <rect x="206" y="66" width="164" height="48" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="288" y="87" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Σ₁₂ = Cov(X₁, X₂)
      </text>
      <text x="288" y="103" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        = ρ σ₁ σ₂ (symmetric)
      </text>

      <rect x="44" y="122" width="154" height="48" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="121" y="143" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Σ₂₁ = Cov(X₂, X₁)
      </text>
      <text x="121" y="159" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Equals Σ₁₂ (Σ = Σᵀ)
      </text>

      <rect x="206" y="122" width="164" height="48" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="288" y="143" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Σ₂₂ = Var(X₂) = σ₂²
      </text>
      <text x="288" y="159" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Diagonal ≥ 0
      </text>

      <text x="207" y="194" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Outer product formula: Σ = E[(X − μ)(X − μ)ᵀ]
      </text>

      {/* Right: Spectral Geometry / Confidence Ellipse */}
      <rect x="420" y="10" width="386" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. Principal Component Analysis (PCA) &amp; Ellipse Axes
      </text>
      <text x="436" y="49" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Σ = QΛQᵀ: Eigenvectors qᵢ tilt ellipse; semi-axes = √λᵢ
      </text>

      {/* Axes */}
      <line x1="470" y1="126" x2="766" y2="126" stroke="var(--border)" strokeWidth="1.2" />
      <line x1="618" y1="64" x2="618" y2="188" stroke="var(--border)" strokeWidth="1.2" />

      {/* Rotated Ellipse */}
      <g transform="translate(618, 126) rotate(-28)">
        <ellipse cx="0" cy="0" rx="108" ry="38" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
        <line x1="0" y1="0" x2="104" y2="0" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#cov-arr-acc)" />
        <line x1="0" y1="0" x2="0" y2="-35" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#cov-arr-ok)" />
      </g>
      <text x="724" y="79" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        q₁ (√λ₁)
      </text>
      <text x="580" y="84" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        q₂ (√λ₂)
      </text>

      <text x="613" y="198" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Mahalanobis distance: (x−μ)ᵀΣ⁻¹(x−μ) = c² defines contour!
      </text>
    </svg>
  );
}

function HeavyTailComparisonSvg() {
  // Log-log CCDF from x = 1 to 1000
  const gaussPts: string[] = [];
  const pareto2Pts: string[] = [];
  const pareto12Pts: string[] = [];

  for (let i = 0; i <= 50; i++) {
    const logX = (i / 50) * 3; // 1 to 1000
    const x = Math.pow(10, logX);
    const px = 64 + (logX / 3) * 316;

    // Pareto alpha=1.2
    const p12 = Math.max(1e-4, Math.pow(x, -1.2));
    const y12 = 58 + ((0 - Math.log10(p12)) / 4) * 144;
    pareto12Pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${Math.min(202, y12).toFixed(1)}`);

    // Pareto alpha=2.2
    const p2 = Math.max(1e-4, Math.pow(x, -2.2));
    const y2 = 58 + ((0 - Math.log10(p2)) / 4) * 144;
    pareto2Pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${Math.min(202, y2).toFixed(1)}`);

    // Light-tail proxy: exp(-0.8*(x-1))
    const g = Math.max(1e-4, Math.exp(-0.85 * (x - 1)));
    const yg = 58 + ((0 - Math.log10(g)) / 4) * 144;
    gaussPts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${Math.min(202, yg).toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Log-log Complementary Cumulative Distribution Function comparing exponential light tail decay against straight-line Pareto power-law decay"
    >
      {/* Left: Log-Log CCDF */}
      <rect x="14" y="10" width="392" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.3" fontWeight="700" fill="var(--text)">
        A. Log–Log Complementary CDF (CCDF): P(X &gt; x)
      </text>
      <text x="28" y="47" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Pareto (x_min/x)^α = straight line of slope −α
      </text>

      {[0, -1, -2, -3, -4].map((lp) => {
        const py = 58 + ((0 - lp) / 4) * 144;
        return (
          <g key={`g-${lp}`}>
            <line x1="64" y1={py} x2="380" y2={py} stroke="var(--border)" strokeDasharray="3 3" />
            <text x="58" y={py + 3} textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              10^{lp}
            </text>
          </g>
        );
      })}
      <line x1="64" y1="58" x2="64" y2="202" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="64" y1="202" x2="380" y2="202" stroke="var(--border-strong)" strokeWidth="1.4" />

      <path d={gaussPts.join(' ')} fill="none" stroke="var(--ok)" strokeWidth="2.4" />
      <path d={pareto2Pts.join(' ')} fill="none" stroke="var(--warn)" strokeWidth="2.4" />
      <path d={pareto12Pts.join(' ')} fill="none" stroke="var(--danger)" strokeWidth="2.6" />

      <rect x="218" y="56" width="160" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="228" y="72" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        — Pareto α=1.2 (Var=∞)
      </text>
      <text x="228" y="88" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        — Pareto α=2.2 (Var&lt;∞)
      </text>
      <text x="228" y="104" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        — Exponential / Light
      </text>

      <text x="222" y="212" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        x = 1 ms  →  10 ms  →  100 ms  →  1,000 ms
      </text>

      {/* Right: Regimes of Alpha */}
      <rect x="422" y="10" width="384" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="438" y="32" fontSize="11.3" fontWeight="700" fill="var(--danger)">
        B. Pareto α Regimes &amp; Moment Cliffs
      </text>
      <text x="438" y="47" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        k-th moment E[Xᵏ] &lt; ∞  ⟺  α &gt; k
      </text>

      <rect x="438" y="60" width="352" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="450" y="78" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        0 &lt; α ≤ 1: Mean = ∞, Var = ∞
      </text>
      <text x="450" y="95" fontSize="9" fill="var(--text-secondary)">
        Sample average climbs indefinitely; single outlier dominates sum
      </text>

      <rect x="438" y="112" width="352" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="450" y="130" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1 &lt; α ≤ 2: Mean &lt; ∞, Var = ∞ (Classic 80/20: α ≈ 1.16)
      </text>
      <text x="450" y="147" fontSize="9" fill="var(--text-secondary)">
        Finite mean exists, but sample σ² never settles &amp; CLT FAILS!
      </text>

      <rect x="438" y="164" width="352" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="450" y="182" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        α &gt; 2: Mean &lt; ∞, Var &lt; ∞ (CLT Applies)
      </text>
      <text x="450" y="198" fontSize="9" fill="var(--text-secondary)">
        Still far heavier tail than Gaussian: P99.9 stays huge!
      </text>
    </svg>
  );
}

export const covarianceAndHeavyTailsTopic: Topic = {
  id: 'covariance-and-heavy-tails',
  number: '2.2',
  title: 'Variance, Covariance Matrices & Heavy-Tail Power Laws',
  summary:
    'Quantify dispersion and correlated dependencies via Covariance Matrices (Σ ⪰ 0), derive why Pareto power laws with α ≤ 2 exhibit infinite variance, and master tail-latency engineering.',
  status: 'ready',
  sections: [
    {
      id: 'variance-and-covariance-matrices',
      number: '2.2.1',
      title: 'Variance, Covariance & Covariance Matrices',
      depth: 'mechanism',
      summary:
        'Master the computational variance identity, why positive correlation breaks 1/√N error reduction, and why Covariance Matrices are symmetric Positive Semidefinite (PSD).',
      prerequisites: ['Section 2.1.3 (Gaussian & CLT)'],
      terms: [
        'Variance',
        'Covariance',
        'Pearson Correlation',
        'Covariance Matrix',
        'Positive Semidefinite (PSD)',
      ],
      slides: [
        {
          id: 'variance-and-correlated-failures',
          title: 'Variance, Covariance & Why Correlated Failures Defeat Replication',
          subtitle:
            'Dispersion around the mean—and the N(N − 1) cross-covariance penalty when replicas share failure domains',
          tag: 'Mechanism · Joint Dispersion',
          fragments: 2,
          takeaway:
            'Variance satisfies Var(X) = E[X²] − E[X]², and Var(X + Y) = Var(X) + Var(Y) + 2Cov(X, Y): positive correlation creates an irreducible noise floor.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CorrelatedVarianceSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Variance &amp; Covariance Definitions
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\operatorname{Var}(X) = \mathbb{E}[(X - \mu_X)^2] = \mathbb{E}[X^2] - \mathbb{E}[X]^2" />{' '}
                      scales quadratically: <MathFormula tex="\operatorname{Var}(aX+b) = a^2\operatorname{Var}(X)" />.{' '}
                      <MathFormula tex="\operatorname{Cov}(X, Y) = \mathbb{E}[(X-\mu_X)(Y-\mu_Y)] = \mathbb{E}[XY] - \mathbb{E}[X]\mathbb{E}[Y]" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Correlation ρ ∈ [−1, 1] &amp; Independence Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Pearson correlation <MathFormula tex="\rho(X,Y) = \frac{\operatorname{Cov}(X,Y)}{\sigma_X \sigma_Y} \in [-1, 1]" />{' '}
                      measures <em>linear</em> association only: <MathFormula tex="X \sim \mathcal{N}(0,1),\; Y = X^2" />{' '}
                      has <MathFormula tex="\operatorname{Cov}(X,Y) = \mathbb{E}[X^3] = 0" />, yet <MathFormula tex="Y" /> is
                      100% determined by <MathFormula tex="X" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how <strong>correlated variance</strong> breaks naive "just add more replicas/samples" intuition:
              </p>
              <ul>
                <li>
                  If <MathFormula tex="N" /> cache nodes share a bad configuration push or a congested top-of-rack switch,
                  their pairwise correlation is <MathFormula tex="\rho &gt; 0" />. Then{' '}
                  <MathFormula tex="\operatorname{Var}(\bar{X}_N) = \frac{\sigma^2}{N} + \frac{N-1}{N}\rho \sigma^2 \to \rho\sigma^2 &gt; 0" />
                  !
                </li>
                <li>
                  On the flip side, <strong>negative covariance</strong> (<MathFormula tex="\rho &lt; 0" />, e.g., antithetic
                  variates in Monte Carlo simulation or hedging assets) makes <MathFormula tex="\operatorname{Var}(X+Y)" />{' '}
                  <em>smaller</em> than <MathFormula tex="\operatorname{Var}(X) + \operatorname{Var}(Y)" />.
                </li>
              </ul>
            </>
          ),
          terms: ['Variance', 'Covariance', 'Pearson Correlation'],
          references: [
            {
              label: 'Introduction to Probability (2nd ed., Chapter 7: Covariance)',
              authors: 'Blitzstein, J. K., & Hwang, J.',
              venue: 'CRC Press',
              year: 2019,
            },
            {
              label: 'All of Statistics: A Concise Course in Statistical Inference (Chapter 3)',
              authors: 'Wasserman, L.',
              venue: 'Springer',
              year: 2004,
            },
          ],
        },
        {
          id: 'covariance-matrices-psd-geometry',
          title: 'Covariance Matrices (Σ) & Positive Semidefiniteness (PSD)',
          subtitle:
            'How Σ = E[(X−μ)(X−μ)ᵀ] packages d-dimensional correlation and drives Principal Component Analysis (PCA)',
          tag: 'Mechanism · Multivariate Geometry',
          fragments: 2,
          takeaway:
            'Every Covariance Matrix Σ is symmetric and Positive Semidefinite (PSD) because wᵀΣw = Var(wᵀX) ≥ 0, giving non-negative eigenvalues that orient PCA ellipsoids.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CovarianceMatrixEllipseSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Quadratic Form Proof of PSD (<MathFormula tex="\Sigma \succeq 0" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Projecting random vector <MathFormula tex="X \in \mathbb{R}^d" /> onto any direction{' '}
                      <MathFormula tex="w \in \mathbb{R}^d" /> gives scalar <MathFormula tex="w^T X" /> with variance{' '}
                      <MathFormula tex="\operatorname{Var}(w^T X) = w^T \Sigma w \ge 0" />. Hence all eigenvalues{' '}
                      <MathFormula tex="\lambda_i(\Sigma) \ge 0" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Affine Covariance Law (<MathFormula tex="AX + b" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Transforming <MathFormula tex="Y = AX + b" /> shifts mean to <MathFormula tex="A\mu + b" /> and
                      updates covariance to <MathFormula tex="\Sigma_Y = A \Sigma_X A^T" />. Setting{' '}
                      <MathFormula tex="A = \Sigma^{-1/2}" /> <em>whitens</em> correlated features into{' '}
                      <MathFormula tex="\Sigma_Y = I" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Probability and Linear Algebra fuse in <strong>Covariance Matrices</strong>:
              </p>
              <ul>
                <li>
                  If two metrics in your telemetry vector are collinear (e.g., <MathFormula tex="X_2 = 2 X_1" />), then{' '}
                  <MathFormula tex="w = [2, -1]^T" /> has <MathFormula tex="w^T \Sigma w = \operatorname{Var}(0) = 0" />,
                  making <MathFormula tex="\Sigma" /> singular (PSD but not Positive Definite) — so{' '}
                  <MathFormula tex="\Sigma^{-1}" /> does not exist without regularization (<MathFormula tex="\Sigma + \epsilon I" />)!
                </li>
                <li>
                  In <strong>Principal Component Analysis (PCA)</strong>, the top eigenvector <MathFormula tex="q_1" />{' '}
                  maximizes projected variance <MathFormula tex="q_1^T \Sigma q_1 = \lambda_1" /> over unit vectors.
                </li>
              </ul>
            </>
          ),
          terms: ['Covariance Matrix', 'Positive Semidefinite (PSD)'],
          references: [
            {
              label: 'Pattern Recognition and Machine Learning (Chapter 2.3 & Chapter 12: PCA)',
              authors: 'Bishop, C. M.',
              venue: 'Springer',
              year: 2006,
            },
            {
              label: 'Introduction to Linear Algebra (6th ed., Chapter 6: Positive Definite Matrices)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
          ],
        },
        {
          id: 'covariance-bilinearity-derivation',
          title: 'Derivation: Bilinearity of Covariance & Multivariate Normal',
          subtitle: 'From outer products E[(X−μ)(X−μ)ᵀ] to quadratic forms and Mahalanobis contours',
          tag: 'Mechanism · Proof',
          fragments: 0,
          takeaway:
            'Bilinearity of covariance yields Var(wᵀX) = wᵀΣw ≥ 0 directly, and Σ⁻¹ defines the Mahalanobis metric inside the multivariate Gaussian density.',
          visual: (
            <Derivation
              title="Deriving Var(wᵀX) = wᵀΣw and Multivariate Gaussian Geometry"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Center the Random Vector',
                  tex: '\\tilde{X} = X - \\mu, \\qquad \\Sigma = \\mathbb{E}[\\tilde{X}\\tilde{X}^T] \\in \\mathbb{R}^{d \\times d}',
                  note: 'Entry (i, j) is E[(X_i − μ_i)(X_j − μ_j)] = Cov(X_i, X_j). Symmetry follows from (X̃X̃ᵀ)ᵀ = X̃X̃ᵀ.',
                },
                {
                  label: 'Project Along Weight Vector w ∈ ℝᵈ',
                  tex: '\\operatorname{Var}(w^T X) = \\mathbb{E}[(w^T \\tilde{X})^2] = \\mathbb{E}[w^T \\tilde{X} \\tilde{X}^T w] = w^T \\mathbb{E}[\\tilde{X}\\tilde{X}^T] w = w^T \\Sigma w \\ge 0',
                  note: 'Pulling deterministic w out of expectation proves Σ is Positive Semidefinite (PSD) in one line.',
                },
                {
                  label: 'Affine Map Y = AX + b',
                  tex: '\\Sigma_{AX+b} = \\mathbb{E}[(A\\tilde{X})(A\\tilde{X})^T] = A \\mathbb{E}[\\tilde{X}\\tilde{X}^T] A^T = A \\Sigma_X A^T',
                  note: 'Translation b cancels out of (Y − E[Y]); linear scaling A wraps Σ on left and right.',
                },
                {
                  label: 'Multivariate Gaussian Density N(μ, Σ) (when Σ ≻ 0)',
                  tex: 'f(x) = \\frac{1}{(2\\pi)^{d/2} |\\Sigma|^{1/2}} \\exp\\!\\left(-\\tfrac{1}{2}(x - \\mu)^T \\Sigma^{-1} (x - \\mu)\\right)',
                  note: 'Constant-density contours satisfy Mahalanobis distance (x−μ)ᵀΣ⁻¹(x−μ) = c², forming ellipsoids along eigenvectors of Σ.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Watch out for a key property of the <strong>Multivariate Normal</strong>: for general distributions, zero
              covariance (<MathFormula tex="\operatorname{Cov}(X,Y)=0" />) does <em>not</em> imply independence; however,
              for jointly Gaussian variables (<MathFormula tex="X \sim \mathcal{N}(\mu, \Sigma)" />),{' '}
              <MathFormula tex="\Sigma_{ij} = 0" /> <em>does</em> make <MathFormula tex="X_i" /> and{' '}
              <MathFormula tex="X_j" /> independent because the density factors into a product!
            </p>
          ),
          terms: ['Covariance Matrix', 'Positive Semidefinite (PSD)'],
          references: [
            {
              label: 'Probabilistic Machine Learning: An Introduction (Chapter 3)',
              authors: 'Murphy, K. P.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-covariance-matrix-portfolio',
          title: 'Diagnostic Check: Correlated Variance & PSD Matrix Validity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          fragments: 0,
          takeaway:
            'Correlated workloads add 2·Cov(X,Y) to sum variance, and any valid Covariance Matrix must have non-negative diagonal variances and non-negative eigenvalues (wᵀΣw ≥ 0).',
          visual: (
            <CheckQuestion
              scenario="A cluster runs two identical microservices X and Y, each with latency standard deviation σ = 10 ms (Var = 100 ms²). Because both read from the same database primary, their latencies have Pearson correlation ρ = +0.50."
              prompt="What is the variance of their average latency ½(X + Y), and why would a proposed matrix [[100, 120], [120, 100]] be IMPOSSIBLE as a Covariance Matrix?"
              options={[
                {
                  id: 'a',
                  label: 'Average variance = 50 ms² (Cov ignored); matrix fails because off-diagonals exceed 0',
                  detail: 'Correlated variables always add variances independently.',
                },
                {
                  id: 'b',
                  label: 'Average variance = 100 ms²; matrix fails only because it is symmetric',
                  detail: 'Perfectly positive correlation doubles variance.',
                },
                {
                  id: 'c',
                  label: 'Average variance = 25 ms²; matrix fails because its trace is positive',
                  detail: 'Averaging two streams cuts variance by 4× regardless of correlation.',
                },
                {
                  id: 'd',
                  label: 'Average variance = 75 ms²; matrix fails because |ρ| = 1.2 > 1 (eigenvalue λ₂ = −20 < 0, violating PSD!)',
                  detail: 'Var((X+Y)/2) = ¼(100 + 100 + 2·50) = 75 ms², and wᵀΣw with w=[1,−1]ᵀ gives −40 < 0.',
                },
              ]}
              correctId="d"
              explanation="First, Cov(X, Y) = ρ·σ_X·σ_Y = 0.5 × 10 × 10 = 50 ms², so Var(½(X+Y)) = ¼(100 + 100 + 2×50) = 300/4 = 75 ms² (larger than the 50 ms² independent baseline!). Second, [[100, 120], [120, 100]] implies ρ = 120/100 = 1.2 > 1 and gives Var(X − Y) = [1, −1] Σ [1, −1]ᵀ = 100 + 100 − 240 = −40 < 0, violating Positive Semidefiniteness."
            />
          ),
          notes: (
            <p>
              Whenever you estimate a sample covariance matrix from noisy telemetry (especially when dimension{' '}
              <MathFormula tex="d &gt; n" />), numerical errors or missing-data pairwise correlations can create negative
              eigenvalues — always verify PSD or apply shrinkage before inverting <MathFormula tex="\Sigma" />!
            </p>
          ),
        },
      ],
    },
    {
      id: 'heavy-tail-pareto-power-laws',
      number: '2.2.2',
      title: 'Heavy-Tail & Pareto Power-Law Distributions',
      depth: 'internals',
      summary:
        'Contrast subexponential heavy tails against Gaussian decay, derive the exact α ≤ 2 infinite-variance threshold, and explain extreme 99.9th Percentile Tail Latency (P99.9) and file-size skew.',
      prerequisites: ['Section 2.1.3 (CLT)', 'Section 2.2.1 (Variance)'],
      terms: [
        'Pareto Distribution',
        'Power Law',
        'Heavy-Tailed Distribution',
        'Complementary Cumulative Distribution Function (CCDF)',
        'Tail Latency (P99 / P99.9)',
      ],
      slides: [
        {
          id: 'pareto-power-law-anatomy',
          title: 'Heavy Tails & Pareto Power Laws: P(X > x) = (x_min / x)^α',
          subtitle:
            'Why log–log Complementary Cumulative Distribution Function (CCDF) plots expose scale-free tails invisible to linear histograms',
          tag: 'Internals · Power-Law Physics',
          fragments: 2,
          takeaway:
            'A Pareto tail decays polynomially as x^(−α) (a straight line of slope −α on log–log axes) rather than exponentially, so extreme events occur orders of magnitude more often than Gaussian or Exponential intuition predicts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <HeavyTailComparisonSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Pareto PDF, Quantiles &amp; Zipf Duality
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For scale <MathFormula tex="x_{\min} &gt; 0" /> and shape <MathFormula tex="\alpha &gt; 0" />, PDF is{' '}
                      <MathFormula tex="f(x) = \frac{\alpha x_{\min}^\alpha}{x^{\alpha + 1}}" /> (<MathFormula tex="x \ge x_{\min}" />)
                      and quantile is <MathFormula tex="x_p = x_{\min}(1-p)^{-1/\alpha}" />. Discrete{' '}
                      <strong>Zipf’s Law</strong> (word/cache-key frequency <MathFormula tex="\propto r^{-s}" />) matches
                      Pareto with <MathFormula tex="\alpha \approx 1/s" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Scale-Free &amp; "Single Big Jump" Principle
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Conditioned on <MathFormula tex="X &gt; t" />, <MathFormula tex="\mathbb{P}(X &gt; c t \mid X &gt; t) = c^{-\alpha}" />{' '}
                      regardless of <MathFormula tex="t" />! Unlike light tails where large sums happen via many medium
                      bumps, heavy-tail sums explode via <strong>one massive outlier</strong> (subexponential catastrophe).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the striking behavioral reversal between <strong>Exponential</strong> and <strong>Pareto</strong>{' '}
                when a task has already run for a long time <MathFormula tex="t" />:
              </p>
              <ul>
                <li>
                  <strong>Exponential:</strong> Constant expected remaining time <MathFormula tex="1/\lambda" /> (no aging).
                </li>
                <li>
                  <strong>Pareto (<MathFormula tex="X \sim \operatorname{Pareto}(x_{\min}, \alpha)" />):</strong> Decreasing
                  hazard rate <MathFormula tex="h(t) = \alpha / t" />! Conditioned on <MathFormula tex="T &gt; t" />, the
                  expected remaining duration is <MathFormula tex="\frac{t}{\alpha - 1}" /> (for <MathFormula tex="\alpha &gt; 1" />)
                  — <strong>the longer a job has already run, the LONGER it is expected to keep running!</strong> This is
                  why killing or hedging stragglers works so dramatically on heavy-tailed workloads.
                </li>
              </ul>
            </>
          ),
          terms: ['Pareto Distribution', 'Power Law', 'Heavy-Tailed Distribution', 'Complementary Cumulative Distribution Function (CCDF)'],
          references: [
            {
              label: 'Power laws, Pareto distributions and Zipf’s law',
              authors: 'Newman, M. E. J.',
              venue: 'Contemporary Physics, 46(5), pp. 323–351',
              year: 2005,
            },
            {
              label: 'The Fundamentals of Heavy Tails: Properties, Emergence, and Estimation',
              authors: 'Nair, J., Wierman, A., & Zwart, B.',
              venue: 'Cambridge University Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'pareto-infinite-variance-derivation',
          title: 'Derivation: Why α ≤ 2 Triggers Infinite Variance (and α ≤ 1 Infinite Mean)',
          subtitle: 'Exact moment integral threshold explaining why sample standard deviation diverges in heavy-tailed workloads',
          tag: 'Internals · Moment Divergence',
          fragments: 0,
          takeaway:
            'Integrating x^k · α x_min^α x^(−α−1) dx converges if and only if α > k: thus α ≤ 2 forces E[X²] = Var(X) = ∞, breaking Gaussian confidence intervals and CLT.',
          visual: (
            <Derivation
              title="Exact Convergence Threshold for Pareto k-th Moments E[Xᵏ]"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Set Up the k-th Moment Integral',
                  tex: '\\mathbb{E}[X^k] = \\int_{x_{\\min}}^{\\infty} x^k \\cdot \\frac{\\alpha x_{\\min}^\\alpha}{x^{\\alpha+1}}\\,dx = \\alpha x_{\\min}^\\alpha \\int_{x_{\\min}}^{\\infty} x^{k - \\alpha - 1}\\,dx',
                  note: 'Here k = 1 tests finiteness of the mean E[X]; k = 2 tests finiteness of the second moment E[X²] (and Variance).',
                },
                {
                  label: 'Evaluate the Power-Law Antiderivative (for α ≠ k)',
                  tex: '\\mathbb{E}[X^k] = \\alpha x_{\\min}^\\alpha \\left[ \\frac{x^{k - \\alpha}}{k - \\alpha} \\right]_{x_{\\min}}^{\\infty}',
                  note: 'Convergence at the upper limit x → ∞ requires the exponent (k − α) to be strictly negative!',
                },
                {
                  label: 'Exact Threshold Condition: α > k',
                  tex: '\\mathbb{E}[X^k] = \\begin{cases} \\dfrac{\\alpha\\, x_{\\min}^k}{\\alpha - k} &lt; \\infty, &amp; \\text{if } \\alpha &gt; k \\\\[6pt] +\\infty, &amp; \\text{if } \\alpha \\le k \\end{cases}',
                  note: 'At the boundary α = k, ∫ x^(−1) dx = [ln x]_{x_min}^∞ = +∞, so equality also diverges!',
                },
                {
                  label: 'Systems Regimes: α ≤ 1 and 1 < α ≤ 2',
                  tex: '\\alpha \\le 1 \\implies \\mathbb{E}[X] = \\infty,\\qquad 1 &lt; \\alpha \\le 2 \\implies \\mathbb{E}[X] = \\frac{\\alpha x_{\\min}}{\\alpha-1} &lt; \\infty \\text{ yet } \\operatorname{Var}(X) = \\infty',
                  note: 'In 1 < α ≤ 2 (common in web file sizes & packet bursts!), mean exists, but Var(X) = ∞ so sample SD wanders upward forever and standard CLT fails.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <Callout kind="invariant" title="Never Trust Sample Standard Deviation on α ≤ 2 Telemetry">
                In a finite dataset of <MathFormula tex="N = 10{,}000" /> latencies from a Pareto(<MathFormula tex="\alpha=1.5" />)
                service, Python/NumPy will happily print a finite number for <code>np.std(latencies)</code>! Yet that
                number is a mathematical mirage: if you collect <MathFormula tex="10\times" /> more requests, the sample
                standard deviation will climb upward rather than converge because <MathFormula tex="\operatorname{Var}(X) = \infty" />.
                Use quantiles (P50, P95, P99, P99.9) and trimmed/log-scale summaries instead.
              </Callout>
            </>
          ),
          terms: ['Pareto Distribution', 'Heavy-Tailed Distribution'],
          references: [
            {
              label: 'The Fundamentals of Heavy Tails (Chapter 1 & Chapter 3: Regularly Varying Tails)',
              authors: 'Nair, J., Wierman, A., & Zwart, B.',
              venue: 'Cambridge University Press',
              year: 2022,
            },
            {
              label: 'Power-Law Distributions in Empirical Data',
              authors: 'Clauset, A., Shalizi, C. R., & Newman, M. E. J.',
              venue: 'SIAM Review, 51(4), pp. 661–703',
              year: 2009,
            },
          ],
        },
        {
          id: 'systems-tail-latency-and-file-skew',
          title: 'Systems Reality: Why P99.9 Workloads & Fan-Out Defeat Gaussian Intuition',
          subtitle:
            'Comparing 99.9th Percentile Tail Latency (P99.9) / Median (P50) skew across Gaussian, Exponential, Log-Normal, and Pareto distributions',
          tag: 'Internals · Network & Storage Skew',
          fragments: 2,
          takeaway:
            'Under fan-out across k microservices, a 1% per-node tail becomes 1 − 0.99^k ≈ 63% user-visible tail at k = 100—and Pareto file sizes/latencies stretch P99.9/P50 from 1.6× (Gaussian) to > 60×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="P99.9 / P50 Tail-to-Median Ratio (All Scaled to Comparable Typical Latency)"
                defaultScale="log"
                items={[
                  {
                    label: 'Gaussian N(μ=3, σ=0.6)',
                    sublabel: 'P50 = 3.00 ms · P99.9 = 4.85 ms (super-exponential tail)',
                    value: 1.62,
                    displayValue: '1.62×',
                    tone: 'ok',
                  },
                  {
                    label: 'Exponential (λ=1/3)',
                    sublabel: 'P50 = 2.08 ms · P99.9 = 20.7 ms (memoryless light tail)',
                    value: 9.97,
                    displayValue: '9.97×',
                    tone: 'accent',
                  },
                  {
                    label: 'Log-Normal (σ_ln = 1.0)',
                    sublabel: 'P50 = 1.00 ms · P99.9 = 22.0 ms (multiplicative cascade)',
                    value: 22.0,
                    displayValue: '22.0×',
                    tone: 'warn',
                  },
                  {
                    label: 'Pareto (α = 1.5, Var = ∞)',
                    sublabel: 'P50 = 1.59 ms · P99.9 = 100.0 ms (α ≤ 2 infinite variance)',
                    value: 63.0,
                    displayValue: '63.0×',
                    tone: 'danger',
                  },
                  {
                    label: 'Pareto (α = 0.8, Mean = ∞)',
                    sublabel: 'P50 = 2.38 ms · P99.9 = 5,623 ms (catastrophic tail)',
                    value: 2364,
                    displayValue: '2,364×',
                    tone: 'danger',
                  },
                ]}
                footnote="Note: Log₁₀ scale hides how extreme 2,364× looks on linear plots—toggle Linear scale above to feel the Gaussian vs. Pareto shock!"
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Web File Sizes &amp; Cache Object Skew
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Crovella &amp; Bestavros (1997) proved HTTP response sizes follow Pareto tails (
                      <MathFormula tex="\alpha \approx 1.1\text{--}1.3" />): most files are tiny kilobyte assets, yet the
                      largest 1% of video/blob objects consume &gt; 50% of network bytes and cause self-similar packet
                      bursts.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Tail at Scale: Fan-Out Amplification
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      As Dean &amp; Barroso (2013) showed, if a single user query fans out to <MathFormula tex="k = 100" />{' '}
                      independent storage leaves each with <MathFormula tex="P_{99}" /> probability{' '}
                      <MathFormula tex="p = 0.01" />, the parent request hits a slow leaf with probability{' '}
                      <MathFormula tex="1 - (1 - 0.01)^{100} \approx 63.4\%" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Log-Normal</strong> (<MathFormula tex="e^{\mathcal{N}(\mu,\sigma^2)}" />, arising from
                multiplying many small random slowdown factors) is also widespread in microservice RPC latencies: while
                technically all moments of Log-Normal are finite, for <MathFormula tex="\sigma_{\ln} \ge 1" /> its finite-sample
                tail closely mimics a power law over several orders of magnitude!
              </p>
            </>
          ),
          terms: ['Tail Latency (P99 / P99.9)', 'Pareto Distribution'],
          references: [
            {
              label: 'The Tail at Scale',
              authors: 'Dean, J., & Barroso, L. A.',
              venue: 'Communications of the ACM, 56(2), pp. 74–80',
              year: 2013,
            },
            {
              label: 'Self-Similarity in World Wide Web Traffic: Evidence and Possible Causes',
              authors: 'Crovella, M. E., & Bestavros, A.',
              venue: 'IEEE/ACM Transactions on Networking, 5(6), pp. 835–846',
              year: 1997,
            },
          ],
        },
      ],
    },
    {
      id: 'heavy-tail-diagnostics-and-lab',
      number: '2.2.3',
      title: 'Tail Measurement, SOTA Mitigations & Power-Law Lab',
      depth: 'sota',
      summary:
        'Measure heavy tails accurately with HdrHistogram and the Hill estimator, mitigate tail amplification with hedged requests and Shortest Remaining Processing Time (SRPT), and test moment divergence in PowerLawTailLab.',
      prerequisites: ['Section 2.2.2 (Heavy-Tail & Pareto Power Laws)'],
      terms: [
        'HdrHistogram',
        'Coordinated Omission',
        'Hill Estimator',
        'Hedged Requests',
        'Shortest Remaining Processing Time (SRPT)',
        'Predict–Observe–Explain (POE)',
      ],
      slides: [
        {
          id: 'sota-tail-measurement-and-mitigation',
          title: 'State of the Art (SOTA): Tail Telemetry & Heavy-Tail Mitigations',
          subtitle:
            'High Dynamic Range Histograms (HdrHistogram), Hill tail-index estimation, Hedged Requests, and size-aware scheduling',
          tag: 'State of the Art (SOTA) · Production Systems',
          fragments: 2,
          takeaway:
            'Measure sub-millisecond to multi-second tails without Coordinated Omission via HdrHistogram, estimate α via the Hill estimator, and crush heavy-tail queues with Hedged Requests and Shortest Remaining Processing Time (SRPT).',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. SOTA Tail Measurement &amp; α Estimation
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.45rem' }}>
                    <div>
                      <strong>HdrHistogram (Tene, 2015):</strong> Logarithmic-linear buckets maintain fixed relative
                      precision across 6+ orders of magnitude (1 µs → 1 hr) without overflowing RAM or misreporting P99.9.
                    </div>
                    <div>
                      <strong>Coordinated Omission Fix:</strong> Never let a benchmark client pause issuing requests during
                      a server GC stall—record intended schedule timestamps alongside actual completion times!
                    </div>
                    <div>
                      <strong>Hill Estimator (α̂):</strong> Estimate power-law exponent from top <MathFormula tex="k" /> order
                      statistics <MathFormula tex="X_{(1)} \ge \dots \ge X_{(k)}" /> via{' '}
                      <MathFormula tex="\hat{\alpha}^{-1} = \frac{1}{k}\sum_{i=1}^k \ln(X_{(i)} / X_{(k+1)})" /> plus
                      Clauset–Shalizi–Newman goodness-of-fit before claiming power-law behavior.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Architectural Heavy-Tail Mitigations
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.45rem' }}>
                    <div>
                      <strong>Hedged Requests (Dean &amp; Barroso):</strong> Send a backup request only if the primary
                      exceeds P95 latency (~5% extra traffic cuts P99.9 by &gt; 80% because Pareto stragglers stay slow!).
                    </div>
                    <div>
                      <strong>Power of Two Choices (Mitzenmacher):</strong> Polling 2 random servers instead of 1 reduces
                      max queue load exponentially from <MathFormula tex="\Theta(\ln n / \ln \ln n)" /> to{' '}
                      <MathFormula tex="\Theta(\ln \ln n)" />.
                    </div>
                    <div>
                      <strong>Shortest Remaining Processing Time (SRPT):</strong> Preempting huge Pareto jobs behind tiny
                      requests prevents head-of-line blocking—provably optimal for mean latency under heavy tails
                      (Harchol-Balter, 2013).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the mathematics of Section 2.2.2 dictates production architecture:
              </p>
              <ul>
                <li>
                  Why do <strong>Hedged Requests</strong> work so well? Because under decreasing hazard (heavy tails), a
                  request that has already waited past P95 is likely stuck on a pathological replica or lock — a fresh
                  replica draws an independent sample near P50!
                </li>
                <li>
                  Why does <strong>Shortest Remaining Processing Time (SRPT)</strong> dominate First-Come First-Served
                  (FCFS) on Pareto workloads? In FCFS (Chapter 4 <MathFormula tex="M/G/1" /> Pollaczek–Khinchine), waiting
                  time scales with <MathFormula tex="\mathbb{E}[S^2]" />, which is <em>infinite</em> when{' '}
                  <MathFormula tex="\alpha \le 2" />! Size-aware scheduling shields short jobs from the infinite-variance
                  tail.
                </li>
              </ul>
              <Callout kind="production" title="Avoid Naive Log-Log Linear Regression for α">
                Clauset, Shalizi, and Newman (2009) showed that ordinary least-squares fitting on a binned log-log
                histogram produces heavily biased <MathFormula tex="\hat{\alpha}" /> estimates. Always use Maximum
                Likelihood Estimation (MLE) — i.e., the Hill estimator above a validated <MathFormula tex="x_{\min}" /> —
                and test whether a Log-Normal fits equally well.
              </Callout>
            </>
          ),
          terms: ['HdrHistogram', 'Coordinated Omission', 'Hill Estimator', 'Hedged Requests', 'Shortest Remaining Processing Time (SRPT)'],
          references: [
            {
              label: 'The Tail at Scale',
              authors: 'Dean, J., & Barroso, L. A.',
              venue: 'Communications of the ACM, 56(2), pp. 74–80',
              year: 2013,
            },
            {
              label: 'Power-Law Distributions in Empirical Data',
              authors: 'Clauset, A., Shalizi, C. R., & Newman, M. E. J.',
              venue: 'SIAM Review, 51(4), pp. 661–703',
              year: 2009,
            },
            {
              label: 'Performance Modeling and Design of Computer Systems (Chapter 30: SRPT Scheduling)',
              authors: 'Harchol-Balter, M.',
              venue: 'Cambridge University Press',
              year: 2013,
            },
          ],
        },
        {
          id: 'power-law-tail-lab',
          title: 'Interactive Lab: Gaussian vs. Exponential vs. Pareto Heavy Tails',
          subtitle:
            'Run Predict–Observe–Explain (POE) at Step 0 to forecast moment convergence, log–log CCDF slopes, empirical mean drift, and P99.9 / P50 tail skew',
          tag: 'Interactive Lab · Section 2.2.3',
          fragments: 0,
          takeaway:
            'On log–log survival axes, light tails plunge super-linearly while Pareto(α) forms a straight line of slope −α—causing sample variance to explode for α ≤ 2 and sample mean to drift forever for α ≤ 1.',
          visual: <PowerLawTailLab />,
          notes: (
            <>
              <p>
                Step through all four presets starting from Step 0 (<strong>Inspect &amp; Predict</strong> →{' '}
                <strong>Moment Integral</strong> → <strong>Empirical Trace</strong> →{' '}
                <strong>P99.9 &amp; Verdict</strong>):
              </p>
              <ol>
                <li>
                  <strong>Gaussian N(3.0, 0.6²):</strong> Rapid tail collapse; <MathFormula tex="P_{99.9}/P_{50} = 1.62\times" />;
                  empirical mean locks onto 3.00 ms.
                </li>
                <li>
                  <strong>Exponential (μ = 3.0 ms):</strong> Memoryless light tail; <MathFormula tex="P_{99.9}/P_{50} = 9.97\times" />;
                  all moments finite and CLT holds.
                </li>
                <li>
                  <strong>Pareto (α = 1.5):</strong> Exact same mean (3.00 ms!), yet <MathFormula tex="\alpha \le 2" /> makes
                  theoretical variance <MathFormula tex="\infty" /> and <MathFormula tex="P_{99.9}/P_{50} = 63.0\times" />.
                </li>
                <li>
                  <strong>Pareto (α = 0.8):</strong> <MathFormula tex="\alpha \le 1" /> makes even the mean{' '}
                  <MathFormula tex="\infty" />; a single extreme draw takes a massive share of the 1,000-sample sum and{' '}
                  <MathFormula tex="P_{99.9}/P_{50} = 2{,}364\times" />!
                </li>
              </ol>
            </>
          ),
          terms: ['Predict–Observe–Explain (POE)', 'Pareto Distribution', 'Complementary Cumulative Distribution Function (CCDF)'],
        },
        {
          id: 'check-heavy-tail-pareto',
          title: 'Diagnostic Check: Pareto Infinite Variance & Tail Diagnostics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.3',
          fragments: 0,
          takeaway:
            'A Pareto(α = 1.4) workload has finite population mean but infinite variance (α ≤ 2), breaking sample-SD alerting and standard CLT—requiring quantile telemetry and hedged/SRPT mitigations.',
          visual: (
            <CheckQuestion
              scenario="An object store measures response sizes (in kilobytes) across 50,000 requests and finds a straight-line log–log Complementary Cumulative Distribution Function (CCDF) above x_min = 4 KB with Maximum Likelihood Estimation (MLE) Hill tail index α̂ = 1.4."
              prompt="Which statement accurately describes the moments, Central Limit Theorem (CLT) behavior, and monitoring strategy for these response sizes?"
              options={[
                {
                  id: 'a',
                  label: 'Both population mean and variance are finite (α > 1), so μ + 3σ alerting captures 99.7% of objects',
                  detail: 'Only α ≤ 1 breaks variance and the Gaussian 3σ rule.',
                },
                {
                  id: 'b',
                  label: 'Population mean is infinite (α < 2), so sample median cannot be computed reliably',
                  detail: 'Quantiles like P50 and P99 require finite moments to exist.',
                },
                {
                  id: 'c',
                  label: 'Population mean is finite (14 KB), yet theoretical variance is INFINITE (α = 1.4 ≤ 2)—sample σ wanders upward, standard CLT fails, and alerting should track P99/P99.9 quantiles rather than μ + 3σ',
                  detail: 'E[X] = α x_min / (α−1) = 1.4×4/0.4 = 14 KB < ∞, but α ≤ 2 diverges E[X²]; quantiles always exist for every distribution.',
                },
                {
                  id: 'd',
                  label: 'The distribution is Exponential because log–log CCDF is linear, so remaining transfer size is memoryless',
                  detail: 'Exponential survival is linear on semi-log (linear x, log y) plots, not log–log plots.',
                },
              ]}
              correctId="c"
              explanation="For Pareto(x_min = 4, α = 1.4), since 1 < α ≤ 2, the mean E[X] = (1.4 × 4)/(1.4 − 1) = 14 KB is finite, whereas the second moment integral diverges (Var(X) = ∞). Consequently, standard CLT and μ + 3σ thresholds fail; engineers use quantile telemetry (HdrHistogram P95/P99/P99.9) and size-aware scheduling (SRPT) instead."
            />
          ),
          notes: (
            <p>
              In Chapter 3, we move from characterizing specific distributions to proving universal distribution-free tail
              bounds (<strong>Markov, Chebyshev, Chernoff, and Hoeffding inequalities</strong>) that explain exactly when
              sums concentrate exponentially tightly versus when heavy tails defeat concentration!
            </p>
          ),
        },
      ],
    },
  ],
};
