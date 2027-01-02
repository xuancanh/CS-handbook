import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { ClassicalMlBiasVarianceGbdtLab } from './labs/ClassicalMlBiasVarianceGbdtLab';

function Cart8RowSplitSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="CART Gini impurity comparison on an 8-row loan risk dataset comparing Split A Retries versus Split B LatePay"
    >
      {/* Left: Root Node */}
      <rect x="14" y="14" width="224" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="126" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Root Node (n = 8)
      </text>
      <text x="126" y="54" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        4 High-Risk (+), 4 Low-Risk (−)
      </text>
      <rect x="26" y="64" width="200" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="126" y="79" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        G(root) = 1 − (0.5² + 0.5²)
      </text>
      <text x="126" y="94" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        = 1 − 0.500 = 0.500
      </text>

      <text x="28" y="122" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Sample Rows:
      </text>
      <text x="28" y="138" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        #1..#3: Retries≥3, LatePay≥2 → +
      </text>
      <text x="28" y="153" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        #4: Retries=1, LatePay=2 → +
      </text>
      <text x="28" y="168" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        #5: Retries=3, LatePay=0 → −
      </text>
      <text x="28" y="183" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        #6..#8: Retries≤2, LatePay≤1 → −
      </text>
      <text x="126" y="204" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Gini uses 0 logs (faster than Entropy)
      </text>

      {/* Middle: Split A (Suboptimal) */}
      <rect x="256" y="14" width="268" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="390" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Split A: Retries ≥ 3 (Gain = 0.125)
      </text>
      <line x1="390" y1="48" x2="322" y2="86" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="390" y1="48" x2="458" y2="86" stroke="var(--border-strong)" strokeWidth="1.5" />

      <rect x="270" y="88" width="108" height="66" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="324" y="106" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Yes (n=4)
      </text>
      <text x="324" y="122" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        3 (+), 1 (−)
      </text>
      <text x="324" y="140" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        G_L = 0.375
      </text>

      <rect x="402" y="88" width="108" height="66" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="456" y="106" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        No (n=4)
      </text>
      <text x="456" y="122" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 (+), 3 (−)
      </text>
      <text x="456" y="140" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        G_R = 0.375
      </text>

      <text x="390" y="178" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        G_w = 0.5(0.375) + 0.5(0.375) = 0.375
      </text>
      <text x="390" y="198" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        ΔG = 0.500 − 0.375 = 0.125
      </text>

      {/* Right: Split B (Winner) */}
      <rect x="540" y="14" width="268" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
      <text x="674" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Split B: LatePay ≥ 2 ✓ (Gain = 0.500)
      </text>
      <line x1="674" y1="48" x2="606" y2="86" stroke="var(--ok)" strokeWidth="1.7" />
      <line x1="674" y1="48" x2="742" y2="86" stroke="var(--ok)" strokeWidth="1.7" />

      <rect x="554" y="88" width="108" height="66" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="608" y="106" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Yes (n=4)
      </text>
      <text x="608" y="122" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        4 (+), 0 (−)
      </text>
      <text x="608" y="140" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        G_L = 0.000
      </text>

      <rect x="686" y="88" width="108" height="66" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="740" y="106" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        No (n=4)
      </text>
      <text x="740" y="122" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        0 (+), 4 (−)
      </text>
      <text x="740" y="140" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        G_R = 0.000
      </text>

      <text x="674" y="178" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        G_w = 0.5(0.000) + 0.5(0.000) = 0.000
      </text>
      <text x="674" y="198" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ΔG = 0.500 − 0.000 = 0.500 ★
      </text>
    </svg>
  );
}

function BaggingVsBoostingSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of parallel Bagging Random Forests reducing variance versus sequential Gradient Boosting reducing bias"
    >
      <defs>
        <marker id="ens-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ens-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Parallel Bagging / Random Forest */}
      <rect x="12" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Bagging &amp; Random Forests (Parallel)
      </text>
      <text x="28" y="48" fontSize="9.7" fill="var(--text-muted)">
        Bootstrap rows (63.2% unique) + m ≈ √d feature subsampling
      </text>

      {[0, 1, 2].map((idx) => (
        <g key={`rf-${idx}`}>
          <rect
            x={30 + idx * 122}
            y="66"
            width="106"
            height="58"
            rx="7"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="1.4"
          />
          <text
            x={83 + idx * 122}
            y="88"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            Deep Tree {idx + 1}
          </text>
          <text
            x={83 + idx * 122}
            y="104"
            textAnchor="middle"
            fontSize="8.8"
            fill="var(--text-secondary)"
          >
            low bias, high var
          </text>
          <line x1={83 + idx * 122} y1="124" x2="205" y2="148" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#ens-arr)" />
        </g>
      ))}

      <rect x="92" y="150" width="226" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--accent)" />
      <text x="205" y="168" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Average: (1/B) Σ h_b(x)
      </text>
      <text x="205" y="183" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Cuts Variance: ρσ² + (1−ρ)σ²/B
      </text>

      {/* Right: Sequential Boosting */}
      <rect x="420" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Gradient Boosting / GBDT (Sequential)
      </text>
      <text x="436" y="48" fontSize="9.7" fill="var(--text-muted)">
        Each shallow tree fits negative gradient (residual) of prior ensemble
      </text>

      <rect x="436" y="76" width="84" height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="478" y="97" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Tree 1
      </text>
      <text x="478" y="113" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        fits y − f₀
      </text>

      <line x1="520" y1="102" x2="556" y2="102" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ens-arr-ok)" />
      <text x="538" y="93" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        r₁
      </text>

      <rect x="562" y="76" width="84" height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="604" y="97" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Tree 2
      </text>
      <text x="604" y="113" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        fits −g⁽¹⁾
      </text>

      <line x1="646" y1="102" x2="682" y2="102" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ens-arr-ok)" />
      <text x="664" y="93" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        r₂
      </text>

      <rect x="688" y="76" width="96" height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="736" y="97" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Tree T
      </text>
      <text x="736" y="113" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        depth 3..8
      </text>

      <rect x="436" y="150" width="356" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--ok)" />
      <text x="614" y="168" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Additive Sum: F_T(x) = f₀ + Σ η·h_t(x)
      </text>
      <text x="614" y="183" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Slashes Bias sequentially; shrinkage η + early stop curb variance
      </text>
    </svg>
  );
}

function SvmMarginAndKernelSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Maximum-margin hyperplane with Support Vectors and Radial Basis Function kernel lifting non-linear circles"
    >
      {/* Left: Maximum Margin & Hinge Slack */}
      <rect x="12" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Maximum Margin Hyperplane (2 / ‖w‖₂)
      </text>

      {/* Margin band */}
      <polygon points="88,184 274,46 314,46 128,184" fill="var(--accent-soft)" />
      <line x1="108" y1="184" x2="294" y2="46" stroke="var(--accent)" strokeWidth="2.4" />
      <line x1="88" y1="184" x2="274" y2="46" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="4 3" />
      <line x1="128" y1="184" x2="314" y2="46" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="4 3" />

      {/* Support Vectors */}
      <circle cx="152" cy="136" r="5.5" fill="var(--ok)" stroke="var(--text)" strokeWidth="1.6" />
      <circle cx="216" cy="89" r="5.5" fill="var(--ok)" stroke="var(--text)" strokeWidth="1.6" />
      <circle cx="96" cy="108" r="4.5" fill="var(--ok)" />
      <circle cx="122" cy="76" r="4.5" fill="var(--ok)" />

      <rect x="242" y="94" width="9" height="9" rx="1.5" fill="var(--warn)" stroke="var(--text)" strokeWidth="1.6" />
      <rect x="292" y="146" width="9" height="9" rx="1.5" fill="var(--warn)" />
      <rect x="330" y="114" width="9" height="9" rx="1.5" fill="var(--warn)" />

      {/* Slack point */}
      <circle cx="240" cy="128" r="4.5" fill="var(--danger)" />
      <text x="250" y="132" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        slack ξᵢ &gt; 0
      </text>

      <text x="206" y="198" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Outlined points = Support Vectors (αᵢ &gt; 0 on wᵀx+b = ±1)
      </text>

      {/* Right: RBF Kernel Lift */}
      <rect x="420" y="10" width="388" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        B. RBF Kernel Trick: K(x, x′) = exp(−γ‖x − x′‖²)
      </text>

      {/* 2D Non-linear concentric rings */}
      <circle cx="516" cy="116" r="46" fill="none" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="516" cy="116" r="18" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <circle cx="512" cy="114" r="3.5" fill="var(--ok)" />
      <circle cx="521" cy="119" r="3.5" fill="var(--ok)" />
      <rect x="472" y="102" width="7" height="7" fill="var(--warn)" />
      <rect x="554" y="122" width="7" height="7" fill="var(--warn)" />
      <text x="516" y="178" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        2D: Not linearly separable
      </text>

      <text x="596" y="120" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--purple)">
        →
      </text>
      <text x="596" y="104" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--purple)">
        φ(x)
      </text>

      {/* 3D lifted separating plane */}
      <polygon points="628,124 780,124 794,104 642,104" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <circle cx="696" cy="80" r="4.5" fill="var(--ok)" />
      <circle cx="718" cy="84" r="4.5" fill="var(--ok)" />
      <rect x="666" y="142" width="8" height="8" fill="var(--warn)" />
      <rect x="744" y="146" width="8" height="8" fill="var(--warn)" />
      <text x="710" y="178" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        ∞-D inner product in O(d)
      </text>
      <text x="614" y="198" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Dual training scales O(n²–n³): fast for n &lt; 50k, slow at 1M+
      </text>
    </svg>
  );
}

function GmmAndPcaSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Gaussian Mixture Model elliptical covariances via Expectation-Maximization versus Principal Component Analysis eigenvectors"
    >
      {/* Left: GMM Elliptical Soft Clusters */}
      <rect x="12" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        A. Gaussian Mixture Model (GMM) via EM
      </text>
      <text x="28" y="48" fontSize="9.6" fill="var(--text-muted)">
        Soft posterior γᵢⱼ = P(cluster j | xᵢ) + full Σⱼ ellipses
      </text>

      <ellipse cx="144" cy="116" rx="76" ry="26" transform="rotate(-24 144 116)" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
      <ellipse cx="268" cy="126" rx="64" ry="22" transform="rotate(18 268 126)" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <circle cx="122" cy="124" r="4" fill="var(--teal)" />
      <circle cx="152" cy="112" r="4" fill="var(--teal)" />
      <circle cx="264" cy="126" r="4" fill="var(--accent)" />
      <circle cx="294" cy="134" r="4" fill="var(--accent)" />

      {/* Ambiguous overlap point */}
      <circle cx="212" cy="110" r="5.5" fill="var(--warn)" stroke="var(--text)" strokeWidth="1.4" />
      <text x="212" y="96" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        γ = (0.55, 0.45)
      </text>

      <text x="206" y="192" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        k-Means is the Σⱼ = εI, hard-assignment limit of GMM
      </text>

      {/* Right: PCA Eigenvector Projection */}
      <rect x="420" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        B. Principal Component Analysis (PCA)
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        Orthogonal eigenvectors of covariance C = X̃ᵀX̃/(n−1)
      </text>

      <line x1="472" y1="164" x2="758" y2="66" stroke="var(--purple)" strokeWidth="2.5" />
      <text x="792" y="57" textAnchor="end" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        PC1 (λ₁ max var)
      </text>

      <line x1="594" y1="78" x2="628" y2="152" stroke="var(--text-muted)" strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="634" y="156" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        PC2 ⊥ PC1
      </text>

      {/* Projected residuals */}
      {[
        { x: 512, y: 132, px: 521, py: 147 },
        { x: 556, y: 148, px: 550, py: 137 },
        { x: 646, y: 84, px: 653, py: 102 },
        { x: 702, y: 98, px: 696, py: 87 },
      ].map((pt, i) => (
        <g key={`pca-pt-${i}`}>
          <line x1={pt.x} y1={pt.y} x2={pt.px} y2={pt.py} stroke="var(--danger)" strokeWidth="1.3" strokeDasharray="2 2" />
          <circle cx={pt.x} cy={pt.y} r="4" fill="var(--text)" />
          <circle cx={pt.px} cy={pt.py} r="3.5" fill="var(--purple)" />
        </g>
      ))}

      <text x="614" y="192" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Minimizes orthogonal MSE ‖X̃ − X̃VₖVₖᵀ‖²_F (standardize units first!)
      </text>
    </svg>
  );
}

export const treesEnsemblesSvmUnsupervisedTopic: Topic = {
  id: 'trees-ensembles-svm-unsupervised',
  number: '1.2',
  title: 'Decision Trees, GBDTs (XGBoost/LightGBM), SVMs & Unsupervised Learning',
  summary:
    'CART Gini/Entropy splits and pruning, Random Forest decorrelation vs. Gradient Boosted Decision Trees (XGBoost, LightGBM, CatBoost), Support Vector Machines and RBF kernels, k-Means, Gaussian Mixture Models, PCA, and why GBDTs remain SOTA on tabular data.',
  status: 'ready',
  sections: [
    {
      id: 'decision-trees-bagging-gbdt',
      number: '1.2.1',
      title: 'Decision Trees (CART), Random Forests & Gradient Boosted Decision Trees',
      depth: 'mechanism',
      summary:
        'Greedy Gini vs. Entropy splits on an 8-row dataset, cost-complexity pruning, parallel Bagging variance reduction, and sequential XGBoost / LightGBM / CatBoost boosting.',
      prerequisites: ['Topic 1.1 (Bias–Variance decomposition, MSE, Binary Cross-Entropy, L2 regularization)'],
      terms: [
        'Classification and Regression Trees (CART)',
        'Gini Impurity',
        'Random Forest',
        'Gradient Boosted Decision Trees (GBDT)',
        'XGBoost',
        'LightGBM',
        'CatBoost',
      ],
      slides: [
        {
          id: 'cart-gini-entropy-pruning',
          title: 'Decision Trees (CART): Gini vs. Entropy, 8-Row Split & Pruning',
          subtitle:
            'Partitioning feature space with Classification and Regression Trees (CART) and greedy Information Gain (IG)',
          tag: 'Mechanism · Trees',
          fragments: 3,
          takeaway:
            'CART greedily maximizes Gini or Entropy reduction at every node, requires no feature scaling, and needs depth caps or cost-complexity pruning to prevent leaf memorization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Cart8RowSplitSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Gini vs. Entropy Impurity</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Gini <MathFormula tex="G(S) = 1 - \sum_k p_k^2" /> avoids <MathFormula tex="\log_2" /> calls and
                      is <code>sklearn</code>’s fast default; Entropy <MathFormula tex="H(S) = -\sum_k p_k\log_2 p_k" />{' '}
                      agrees on ~98% of splits.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Monotonic Scale Invariance</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Splits test thresholds <MathFormula tex="x_j \ge t" /> using rank order only—multiplying a column
                      by <MathFormula tex="10^4" /> or taking <MathFormula tex="\log(x_j)" /> yields the exact same
                      tree!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. Depth Overfit &amp; Pruning
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Unconstrained depth <MathFormula tex="D \to n" /> isolates 1 row per leaf (Variance explosion).
                      Guard with <code>min_samples_leaf</code>, <code>max_depth</code>, or{' '}
                      <strong>Cost-Complexity Pruning</strong> <MathFormula tex="R(T) + \alpha |T|" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In regression trees, instead of Gini impurity, CART chooses the split minimizing the sum of squared
                errors around each child’s mean <MathFormula tex="\bar{y}_L, \bar{y}_R" />. Notice why single CART trees
                are unstable: flipping just 2 rows near the root can pick a completely different root feature, altering
                every downstream branch (high variance!).
              </p>
              <Callout kind="invariant" title="Axis-Aligned Inductive Bias">
                Standard CART splits orthogonal to one coordinate axis at a time (<MathFormula tex="x_j \ge t" />). A
                simple diagonal boundary <MathFormula tex="x_1 + x_2 &gt; 0" /> requires a staircase of many tree
                splits—until ensembles smooth it out!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Classification and Regression Trees',
              authors: 'Breiman, L., Friedman, J. H., Olshen, R. A., & Stone, C. J.',
              venue: 'Wadsworth & Brooks/Cole',
              year: 1984,
            },
          ],
        },
        {
          id: 'bagging-random-forest-vs-gbdt',
          title: 'Ensembles: Bagging (Random Forests) vs. Boosting (GBDTs)',
          subtitle:
            'Parallel Out-of-Bag (OOB) variance reduction vs. sequential Gradient Boosted Decision Trees (GBDT)',
          tag: 'Mechanism · Ensembles',
          fragments: 3,
          takeaway:
            'Random Forests average deep decorrelated trees in parallel to slash Variance; GBDTs chain shallow trees sequentially on pseudo-residuals to slash Bias.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BaggingVsBoostingSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Bootstrap &amp; OOB Validation</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Sampling <MathFormula tex="n" /> rows with replacement includes{' '}
                      <MathFormula tex="1 - (1 - 1/n)^n \approx 63.2\%" /> unique rows; the unused{' '}
                      <MathFormula tex="36.8\%" /> act as free <strong>Out-of-Bag (OOB)</strong> validation rows!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Why m ≈ √d Decorrelates</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If 1 dominant feature drives every bootstrap tree, correlation <MathFormula tex="\rho \to 1" />{' '}
                      negates averaging. Restricting each split to <MathFormula tex="m \approx \sqrt{d}" /> random
                      features cuts <MathFormula tex="\rho" /> so ensemble variance shrinks!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">3. Boosting Reduces Bias Sequentially</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      GBDTs start with weak shallow trees (<code>max_depth=3..8</code>) and iteratively fit negative
                      loss gradients <MathFormula tex="-g_i" /> with shrinkage <MathFormula tex="\eta \in [0.01, 0.3]" />{' '}
                      and early stopping.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Map Bagging vs. Boosting directly onto the Bias–Variance decomposition from Topic 1.1:
              </p>
              <ul>
                <li>
                  <strong>Bagging / Random Forests (Parallel, Left Panel):</strong> Each deep tree trains independently
                  on a bootstrap sample (drawing <MathFormula tex="n" /> rows with replacement leaves{' '}
                  <MathFormula tex="(1 - 1/n)^n \to e^{-1} \approx 36.8\%" /> out-of-bag for free validation). One deep
                  tree has low bias and high variance; averaging <MathFormula tex="B" /> trees with pairwise correlation{' '}
                  <MathFormula tex="\rho" /> reduces variance to{' '}
                  <MathFormula tex="\rho\sigma^2 + \frac{1-\rho}{B}\sigma^2" />. Feature subsampling{' '}
                  <MathFormula tex="m \approx \sqrt{d}" /> drives <MathFormula tex="\rho" /> down so the average truly
                  improves over any single tree.
                </li>
                <li>
                  <strong>Gradient Boosting / GBDT (Sequential, Right Panel):</strong> Starts from a constant baseline{' '}
                  <MathFormula tex="f_0" /> and chains shallow weak trees (high bias, low variance), where tree{' '}
                  <MathFormula tex="t" /> fits the negative gradient (for MSE, literally the residual{' '}
                  <MathFormula tex="y_i - F_{t-1}(x_i)" />). Shrinkage <MathFormula tex="\eta" /> scales each tree’s
                  step small so later trees refine errors instead of overfitting noise.
                </li>
              </ul>
              <Callout kind="production" title="Tuning Priority Order">
                For Random Forests, more trees (<code>n_estimators</code>) almost never overfits—only slows inference.
                For GBDTs, too many trees <em>does</em> overfit once validation loss bottoms out, so always pair low{' '}
                <code>learning_rate</code> with early stopping!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Random Forests',
              authors: 'Breiman, L.',
              venue: 'Machine Learning, 45(1), pp. 5–32',
              year: 2001,
            },
            {
              label: 'Greedy Function Approximation: A Gradient Boosting Machine',
              authors: 'Friedman, J. H.',
              venue: 'Annals of Statistics, 29(5), pp. 1189–1232',
              year: 2001,
            },
          ],
        },
        {
          id: 'xgboost-lightgbm-catboost-internals',
          title: 'Inside XGBoost, LightGBM & CatBoost: Second-Order Gain, Histograms & Oblivious Trees',
          subtitle:
            'Extreme Gradient Boosting (XGBoost), Light Gradient-Boosting Machine (LightGBM) with Gradient-based One-Side Sampling (GOSS) & Exclusive Feature Bundling (EFB), and Categorical Boosting (CatBoost)',
          tag: 'Internals · Production GBDTs',
          fragments: 3,
          takeaway:
            'XGBoost derives exact Newton leaf weights via second-order Taylor gradients/Hessians, LightGBM quantizes floats into 256-bin uint8 histograms, and CatBoost builds symmetric SIMD-friendly oblivious trees with ordered target encoding.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="XGBoost Second-Order Taylor Objective & Optimal Leaf Gain"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Second-Order Taylor Expansion at Iteration t',
                    tex: '\\tilde{\\mathcal{L}}^{(t)} = \\sum_{i=1}^n \\left[ g_i f_t(x_i) + \\frac{1}{2} h_i f_t(x_i)^2 \\right] + \\gamma T + \\frac{1}{2}\\lambda \\sum_{j=1}^T w_j^2',
                    note: 'First derivative gᵢ = ∂ŷℓ(yᵢ, ŷ⁽ᵗ⁻¹⁾) and Hessian (second derivative / curvature) hᵢ = ∂²ŷℓ(yᵢ, ŷ⁽ᵗ⁻¹⁾) turn arbitrary differentiable losses into quadratics.',
                  },
                  {
                    label: 'Group Samples by Leaf j (G_j = Σ gᵢ, H_j = Σ hᵢ)',
                    tex: '\\tilde{\\mathcal{L}}^{(t)} = \\sum_{j=1}^T \\left[ G_j w_j + \\frac{1}{2}(H_j + \\lambda) w_j^2 \\right] + \\gamma T',
                    note: 'Every point landing in leaf j shares the same leaf score w_j, decoupling the objective across leaves.',
                  },
                  {
                    label: 'Closed-Form Optimal Leaf Weight & Split Gain',
                    tex: 'w_j^* = -\\frac{G_j}{H_j + \\lambda}, \\qquad \\text{Gain} = \\frac{1}{2}\\left[ \\frac{G_L^2}{H_L+\\lambda} + \\frac{G_R^2}{H_R+\\lambda} - \\frac{(G_L+G_R)^2}{H_L+H_R+\\lambda} \\right] - \\gamma',
                    note: 'γ acts as minimum loss reduction to accept a split; λ shrinks weights on sparse low-Hessian leaves.',
                  },
                ]}
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. XGBoost Sparsity-Aware Splits</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Learns a default Left/Right branch direction specifically for <code>Not a Number (NaN)</code>{' '}
                      missing values by testing both placements on <MathFormula tex="G_L, H_L" /> during training—zero
                      mean imputation needed!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. LightGBM: Bins, GOSS &amp; EFB</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Quantizes floats into 256 <code>uint8</code> histogram bins (replacing <MathFormula tex="O(n\log n)" />{' '}
                      sorts with <MathFormula tex="O(\text{bins})" /> subtraction!), keeps large-gradient rows via{' '}
                      <strong>GOSS</strong>, and packs sparse one-hot columns via <strong>EFB</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">3. CatBoost: Oblivious + Ordered</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Uses the same feature/threshold at every node of depth <MathFormula tex="d" /> (oblivious
                      tree)—turning inference into a branchless <strong>SIMD</strong> (one CPU instruction evaluating
                      multiple values in parallel) <MathFormula tex="2^d" />-entry bit lookup—plus ordered target
                      encoding to kill prediction shift!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why LightGBM’s histogram subtraction trick is so fast: once the parent node histogram and smaller
                child histogram are computed, the larger child histogram is simply{' '}
                <code>hist_right = hist_parent - hist_left</code>—cutting memory scans in half!
              </p>
              <Callout kind="production" title="Choosing Between XGBoost, LightGBM & CatBoost">
                Start with <strong>LightGBM</strong> for 10M+ rows (fastest histogram training),{' '}
                <strong>CatBoost</strong> when high-cardinality categorical strings dominate or ultra-low-latency SIMD
                inference matters, and <strong>XGBoost</strong> for GPU histogram parity and mature distributed Spark/Dask
                ecosystems.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'XGBoost: A Scalable Tree Boosting System',
              authors: 'Chen, T., & Guestrin, C.',
              venue: 'Proceedings of the 22nd ACM SIGKDD International Conference',
              year: 2016,
            },
            {
              label: 'LightGBM: A Highly Efficient Gradient Boosting Decision Tree',
              authors: 'Ke, G. et al.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS)',
              year: 2017,
            },
            {
              label: 'CatBoost: unbiased boosting with categorical features',
              authors: 'Prokhorenkova, L., Gusev, G., Vorobev, A., Dorogush, A. V., & Gulin, A.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS)',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-rf-vs-gbdt',
          title: 'Diagnostic Check: Random Forests vs. GBDT Internals',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.2.1',
          takeaway:
            'Feature subsampling m ≈ √d decorrelates Random Forest trees to reduce Variance, while LightGBM/XGBoost achieve speed and accuracy via uint8 histogram binning and second-order Taylor gains.',
          visual: (
            <CheckQuestion
              scenario="A Random Forest of 300 deep trees has high validation error despite low OOB variance because 1 strong feature dominates every tree, while a competing LightGBM model runs 12× faster on 20M rows."
              prompt="Why did setting max_features=1.0 hurt the Random Forest, and what LightGBM optimization yields the 12× training speedup?"
              options={[
                {
                  id: 'a',
                  label: 'max_features=1.0 causes trees to fit residuals sequentially; LightGBM uses exact O(n log n) presorting',
                  detail: 'Random Forests train sequentially when all features are visible.',
                },
                {
                  id: 'b',
                  label: 'Bootstrap sampling keeps only 36.8% of rows; LightGBM replaces trees with linear regression',
                  detail: 'GOSS removes all trees deeper than depth 1.',
                },
                {
                  id: 'c',
                  label: 'max_features=1.0 lets the dominant feature correlate all trees (ρ → 1); LightGBM bins floats into uint8 histograms + subtracts child bins',
                  detail: 'Decorrelation needs m ≈ √d random feature subsets, and histograms avoid repeated O(n log n) sorting.',
                },
                {
                  id: 'd',
                  label: 'Random Forests lack Gini impurity; LightGBM skips Hessian curvature terms',
                  detail: 'Only XGBoost supports Gini splits on tabular data.',
                },
              ]}
              correctId="c"
              explanation="When max_features=1.0 (Bagging without feature subsampling), every tree splits on the same strongest predictor near the root, keeping inter-tree correlation ρ high so averaging barely reduces variance ρσ². Meanwhile, LightGBM quantizes continuous features into 256-bin uint8 histograms and subtracts sibling histograms in O(bins) instead of re-sorting millions of rows per split."
            />
          ),
          notes: (
            <>
              <p>
                Walk through both questions and why the distractors fail:
              </p>
              <ul>
                <li>
                  <strong>Why A fails:</strong> Random Forests always train trees independently in parallel regardless
                  of <code>max_features</code>; it is GBDT (not RF) that fits residuals sequentially. And LightGBM
                  avoids exact <MathFormula tex="O(n\log n)" /> presorting by using histograms.
                </li>
                <li>
                  <strong>Why B fails:</strong> Bootstrap keeps ~63.2% unique rows (36.8% are OOB), and GOSS keeps
                  large-gradient rows while downsampling tiny-gradient rows—it does not replace trees with linear
                  regression.
                </li>
                <li>
                  <strong>Why C is right:</strong> With <code>max_features=1.0</code>, the single strongest column wins
                  every root split across all 300 trees, keeping inter-tree correlation <MathFormula tex="\rho" /> near
                  1 so averaging cannot cancel variance. LightGBM’s 256-bin <code>uint8</code> histogram + sibling
                  subtraction (<code>parent - left = right</code>) cuts memory scans drastically.
                </li>
                <li>
                  <strong>Why D fails:</strong> Random Forests use Gini impurity by default, and LightGBM uses the exact
                  same second-order gradient/Hessian Taylor gains as XGBoost.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'svm-and-unsupervised-learning',
      number: '1.2.2',
      title: 'Support Vector Machines (SVMs), k-Means, Gaussian Mixture Models & PCA',
      depth: 'internals',
      summary:
        'Maximum-margin hyperplanes, Hinge Loss and RBF kernel trick; k-Means Lloyd iterations and Silhouette diagnostics; Gaussian Mixture Models (EM) and PCA dimensionality reduction.',
      prerequisites: ['Section 1.2.1 (Hyperplanes, L2 regularization, inner products, Euclidean distances)'],
      terms: [
        'Support Vector Machine (SVM)',
        'Radial Basis Function (RBF) Kernel',
        'Hinge Loss',
        'k-Means',
        'Within-Cluster Sum of Squares (WCSS)',
        'Gaussian Mixture Model (GMM)',
        'Principal Component Analysis (PCA)',
      ],
      slides: [
        {
          id: 'svm-margin-hinge-rbf',
          title: 'Support Vector Machines (SVM): Maximum Margin, Hinge Loss & RBF Kernel',
          subtitle:
            'Maximizing geometric margin 2/‖w‖₂ with Support Vector Machine (SVM) Hinge Loss and the Radial Basis Function (RBF) kernel trick',
          tag: 'Mechanism & Internals · Kernels',
          fragments: 3,
          takeaway:
            'Soft-margin SVMs balance L2 margin width against Hinge Loss slack, lifting inner products to infinite dimensions via the RBF kernel at an O(n²–n³) sample scaling cost.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SvmMarginAndKernelSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Primal Soft-Margin Objective</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\min_{w,b} \frac{1}{2}\|w\|_2^2 + C\sum_{i=1}^n \max(0, 1 - y_i(w^Tx_i + b))" />{' '}
                      for <MathFormula tex="y_i \in \{-1,+1\}" />. Points well past the margin contribute zero loss and
                      zero gradient!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Dual Sparsity &amp; RBF Kernel</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Prediction becomes <MathFormula tex="\sum_{i \in \text{SV}} \alpha_i y_i K(x_i, x) + b" />.
                      Swapping <MathFormula tex="\langle x_i, x \rangle" /> for{' '}
                      <MathFormula tex="\exp(-\gamma\|x_i - x\|_2^2)" /> fits curved boundaries without computing{' '}
                      <MathFormula tex="\phi(x)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3. The O(n²–n³) Scaling Cliff
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Kernel SVM must evaluate an <MathFormula tex="n \times n" /> Gram matrix—at{' '}
                      <MathFormula tex="n=10^6" />, <MathFormula tex="10^{12}" /> entries exceed 8 TB! Also requires
                      feature scaling and <strong>Platt calibration</strong> (fitting a tiny sigmoid curve on raw SVM
                      scores to turn distances into 0–1 probabilities).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how closely soft-margin SVM resembles L2-regularized Logistic Regression: both minimize{' '}
                <MathFormula tex="\text{loss} + \lambda\|w\|_2^2" />! The difference is Hinge Loss (zero penalty once
                margin <MathFormula tex="y_i z_i \ge 1" />, producing sparse support vectors) versus smooth Log-Loss
                (never exactly zero, producing well-calibrated probabilities directly).
              </p>
              <ul>
                <li>
                  <strong>How hyperparameter <MathFormula tex="C" /> works:</strong> Small <MathFormula tex="C" />{' '}
                  prioritizes a wide, forgiving margin (higher bias, lower variance); large <MathFormula tex="C" />{' '}
                  heavily penalizes margin violations (narrow margin, risks overfitting noisy outliers).
                </li>
                <li>
                  <strong>How RBF <MathFormula tex="\gamma" /> works:</strong> Small <MathFormula tex="\gamma" /> gives
                  smooth global decision boundaries; huge <MathFormula tex="\gamma" /> wraps tight islands around
                  individual training points.
                </li>
              </ul>
              <Callout kind="production" title="When to Actually Use Kernel SVM">
                Use RBF SVMs on small-to-medium (<MathFormula tex="n \le 30{,}000" />), dense, continuous-feature
                datasets (bioinformatics, calibrated sensor manifolds); switch to <code>LinearSVC</code> or GBDTs for
                large-scale tabular data.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Support-Vector Networks',
              authors: 'Cortes, C., & Vapnik, V.',
              venue: 'Machine Learning, 20(3), pp. 273–297',
              year: 1995,
            },
          ],
        },
        {
          id: 'kmeans-lloyds-diagnostics',
          title: 'k-Means Clustering: Lloyd’s Algorithm, k-means++ & Silhouette Diagnostics',
          subtitle:
            'Minimizing Within-Cluster Sum of Squares (WCSS) via alternating centroid updates and avoiding non-spherical traps',
          tag: 'Mechanism · Unsupervised',
          fragments: 3,
          takeaway:
            'Lloyd’s alternating minimization monotonically decreases WCSS from k-means++ seeds, diagnosed via Elbow and Silhouette scores, but fails on non-convex shapes or unequal variances.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '0.35rem 0.9rem',
                  padding: '0.45rem 0.75rem',
                  borderRadius: '8px',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ fontFamily: 'inherit', color: 'var(--text)' }}>Exact 2D Points:</strong>
                <span>P1=(1.0, 1.0)</span>
                <span>P2=(1.5, 2.0)</span>
                <span>P3=(2.0, 1.5)</span>
                <span>P4=(6.0, 5.0)</span>
                <span>P5=(6.5, 6.0)</span>
                <span>P6=(7.0, 5.5)</span>
              </div>
              <StateTrace
                title="Lloyd’s k-Means Trace on 6 Points (k = 2): C1 near (1.5,1.5), C2 near (6.5,5.5)"
                columns={['Algorithm State', 'Centroids / Assignments', 'WCSS (Inertia)']}
                steps={[
                  {
                    label: 'Init (Skewed Seeds)',
                    summary: 'Initialize μ₁=(1.0, 1.0), μ₂=(2.0, 1.5); assign each point to closest Euclidean centroid.',
                    state: {
                      'Centroid μ₁ / μ₂': '(1.0, 1.0) / (2.0, 1.5)',
                      'Cluster Assignments': 'C₁={P1}, C₂={P2, P3, P4, P5, P6}',
                      'WCSS Σ‖xᵢ − μⱼ‖²': '110.25',
                    },
                  },
                  {
                    label: 'Iter 1 (M-Step + Reassign)',
                    summary: 'Recompute μ₂ = mean(P2..P6) = (4.6, 4.0); now P2 and P3 switch to closer μ₁.',
                    state: {
                      'Centroid μ₁ / μ₂': '(1.0, 1.0) / (4.6, 4.0)',
                      'Cluster Assignments': 'C₁={P1, P2, P3}, C₂={P4, P5, P6}',
                      'WCSS Σ‖xᵢ − μⱼ‖²': '45.20 (after M-step)',
                    },
                  },
                  {
                    label: 'Iter 2 (Converged)',
                    summary: 'Recompute μ₁=(1.5, 1.5), μ₂=(6.5, 5.5); assignments stop changing—local optimum reached.',
                    status: 'ok',
                    state: {
                      'Centroid μ₁ / μ₂': '(1.5, 1.5) / (6.5, 5.5)',
                      'Cluster Assignments': 'C₁={P1..P3}, C₂={P4..P6} (stable)',
                      'WCSS Σ‖xᵢ − μⱼ‖²': '2.00 ✓',
                    },
                  },
                ]}
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. k-means++ Smart Seeding</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Random centroids trap Lloyd’s algorithm in poor local minima. <code>k-means++</code> picks each new
                      seed with probability <MathFormula tex="\propto D(x)^2" />, guaranteeing{' '}
                      <MathFormula tex="O(\log k)" /> approximation!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Elbow &amp; Silhouette Diagnostics</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      WCSS drops toward 0 as <MathFormula tex="k \to n" />, so use the <strong>Elbow</strong> kink or{' '}
                      <strong>Silhouette Score</strong>{' '}
                      <MathFormula tex="s(i) = \frac{b(i)-a(i)}{\max(a(i), b(i))} \in [-1, 1]" /> comparing intra- vs.
                      nearest-cluster distance.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. Isotropic Voronoi Blind Spots
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Euclidean distance creates equal-radius spherical Voronoi cells—failing on stretched ellipses,
                      unequal cluster sizes, unscaled units, or concentric rings (use GMM or HDBSCAN instead).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify the exact arithmetic from the 6 coordinates printed above the trace:
              </p>
              <ul>
                <li>
                  <strong>Init:</strong> With seeds <MathFormula tex="\mu_1=(1.0, 1.0)" /> and{' '}
                  <MathFormula tex="\mu_2=(2.0, 1.5)" />, only P1 goes to <MathFormula tex="C_1" /> (distance²{' '}
                  <code>0.00</code>); P2..P6 land in <MathFormula tex="C_2" /> with squared distances{' '}
                  <code>0.50 + 0.00 + 28.25 + 40.50 + 41.00 = 110.25</code>.
                </li>
                <li>
                  <strong>Iter 1 M-step:</strong> The new mean of P2..P6 is{' '}
                  <MathFormula tex="\mu_2 = (23/5, 20/5) = (4.6, 4.0)" />, cutting WCSS to{' '}
                  <code>0 + 13.61 + 13.01 + 2.96 + 7.61 + 8.01 = 45.20</code>. Reassigning moves P2 and P3 to closer{' '}
                  <MathFormula tex="\mu_1" /> (distance² <code>1.25</code> each, dropping WCSS further to{' '}
                  <code>21.08</code>).
                </li>
                <li>
                  <strong>Iter 2 (Converged):</strong> Recomputing centroids yields{' '}
                  <MathFormula tex="\mu_1=(1.5, 1.5)" /> and <MathFormula tex="\mu_2=(6.5, 5.5)" />, each with
                  intra-cluster WCSS <code>1.00</code> (total <strong>2.00</strong>). Assignments stop changing.
                </li>
              </ul>
              <Callout kind="invariant" title="Always Standardize Before k-Means">
                Because <MathFormula tex="k" />-Means uses isotropic Euclidean distance, a column in dollars (
                <MathFormula tex="10^5" />) completely swamps a column in years (<MathFormula tex="10^1" />) unless you
                Z-score scale features first.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Least squares quantization in PCM',
              authors: 'Lloyd, S. P.',
              venue: 'IEEE Transactions on Information Theory, 28(2), pp. 129–137',
              year: 1982,
            },
            {
              label: 'k-means++: The Advantages of Careful Seeding',
              authors: 'Arthur, D., & Vassilvitskii, S.',
              venue: 'ACM-SIAM Symposium on Discrete Algorithms (SODA)',
              year: 2007,
            },
          ],
        },
        {
          id: 'gmm-em-and-pca',
          title: 'Gaussian Mixture Models (GMM / EM) & Principal Component Analysis (PCA)',
          subtitle:
            'Soft Expectation–Maximization (EM) density clustering vs. Singular Value Decomposition (SVD) / Principal Component Analysis (PCA)',
          tag: 'Mechanism & Theory · Latent Structure',
          fragments: 3,
          takeaway:
            'GMM/EM learns soft elliptical clusters via responsibilities γᵢⱼ, while PCA projects centered standardized data onto top-k covariance eigenvectors to maximize retained variance.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <GmmAndPcaSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. GMM E-Step &amp; M-Step</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>E-step:</strong> compute soft responsibility{' '}
                      <MathFormula tex="\gamma_{ij} = \frac{\pi_j \mathcal{N}(x_i|\mu_j,\Sigma_j)}{\sum_m \pi_m \mathcal{N}(x_i|\mu_m,\Sigma_m)}" />
                      . <strong>M-step:</strong> re-estimate mixing weights <MathFormula tex="\pi_j" />, means{' '}
                      <MathFormula tex="\mu_j" />, and covariances <MathFormula tex="\Sigma_j" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. PCA via Covariance / SVD</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Factor centered matrix <MathFormula tex="\tilde{X} = U\Sigma V^T" />. Columns of{' '}
                      <MathFormula tex="V_k" /> are eigenvectors of <MathFormula tex="\tilde{X}^T\tilde{X}" /> retaining
                      fraction <MathFormula tex="\frac{\sum_{j=1}^k \sigma_j^2}{\sum_{j=1}^d \sigma_j^2}" /> of total
                      variance.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. Unsupervised Traps
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      GMM covariances collapse if a cluster shrinks onto 1 point (add{' '}
                      <code>reg_covar</code>); PCA maximizes <em>unsupervised</em> variance, which can discard a
                      small-variance feature that strongly predicts <MathFormula tex="y" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the duality of PCA: finding the <MathFormula tex="k" />-dimensional subspace that{' '}
                <strong>maximizes projected variance</strong> <MathFormula tex="\text{tr}(V_k^T C V_k)" /> is
                mathematically identical to finding the subspace that{' '}
                <strong>minimizes squared orthogonal reconstruction error</strong>{' '}
                <MathFormula tex="\|\tilde{X} - \tilde{X} V_k V_k^T\|_F^2" />.
              </p>
              <ul>
                <li>
                  <strong>Choosing PCA components <MathFormula tex="k" />:</strong> Plot cumulative explained variance{' '}
                  <MathFormula tex="\sum_{j=1}^k \lambda_j / \sum_{j=1}^d \lambda_j" /> (a scree plot) and often keep
                  enough axes to retain 90–95% variance.
                </li>
                <li>
                  <strong>Soft vs. Hard clustering:</strong> Look at the yellow point in Panel A with responsibility{' '}
                  <MathFormula tex="\gamma = (0.55, 0.45)" />—GMM tells you it sits on the overlap boundary, whereas{' '}
                  <MathFormula tex="k" />-Means throws away uncertainty and forces a hard 0/1 label.
                </li>
              </ul>
              <Callout kind="pitfall" title="Remember: PCA Is Sensitive to Units & Train-Only Fit">
                Fit both <code>StandardScaler</code> and <code>PCA</code> on <code>X_train</code> only! Also avoid
                blindly replacing supervised features with top PCA components unless collinearity or memory forces it.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Maximum Likelihood from Incomplete Data via the EM Algorithm',
              authors: 'Dempster, A. P., Laird, N. M., & Rubin, D. B.',
              venue: 'Journal of the Royal Statistical Society Series B, 39(1), pp. 1–38',
              year: 1977,
            },
            {
              label: 'On Lines and Planes of Closest Fit to Systems of Points in Space',
              authors: 'Pearson, K.',
              venue: 'Philosophical Magazine, 2(11), pp. 559–572',
              year: 1901,
            },
          ],
        },
        {
          id: 'check-svm-kmeans-pca',
          title: 'Diagnostic Check: RBF SVM Scaling, k-Means & PCA',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.2.2',
          takeaway:
            'k-Means enforces equal isotropic Voronoi cells (failing on elliptical clusters where GMM succeeds), RBF SVMs scale quadratically/cubically with n, and PCA requires unit standardization.',
          visual: (
            <CheckQuestion
              scenario="An anomaly-detection team runs k-Means (k=2) on two elongated, overlapping diagonal clusters (one dense narrow cluster and one wide stretched ellipse) and also runs unstandardized PCA where feature 1 is income ($20,000–$300,000) and feature 2 is debt_ratio (0.05–0.95)."
              prompt="What two failure modes occur?"
              options={[
                {
                  id: 'a',
                  label: 'k-Means learns soft posterior ellipses automatically; PCA ignores income because of high variance',
                  detail: 'Lloyd updates estimate full covariance matrices Σⱼ per cluster.',
                },
                {
                  id: 'b',
                  label: 'k-Means slices the wide ellipse along an isotropic Voronoi midpoint; unstandardized PC1 aligns ~100% with raw income',
                  detail: 'Euclidean centroids cannot model anisotropic variance, and raw dollar variance dwarfs 0–1 ratios.',
                },
                {
                  id: 'c',
                  label: 'k-Means diverges with increasing WCSS; PCA requires class labels y to compute eigenvectors',
                  detail: 'Lloyd iterations can increase inertia before converging.',
                },
                {
                  id: 'd',
                  label: 'GMM fails on ellipses while k-Means handles unequal covariance; PCA outputs sparse L1 weights',
                  detail: 'GMM assumes isotropic spherical covariances.',
                },
              ]}
              correctId="b"
              explanation="k-Means partitions points by nearest Euclidean centroid (equal spherical Voronoi cells), cutting across elongated clusters of unequal spread—whereas GMM/EM estimates full covariances Σⱼ. Simultaneously, because PCA maximizes raw variance and income variance (~10¹⁰) dwarfs debt_ratio variance (~0.05), unstandardized PC1 simply recovers income unless standardized first."
            />
          ),
          notes: (
            <>
              <p>
                Compare the geometry of k-Means, GMM, and PCA across every option:
              </p>
              <ul>
                <li>
                  <strong>Why A fails:</strong> Standard Lloyd’s k-Means tracks only cluster centroids{' '}
                  <MathFormula tex="\mu_j" /> (never full covariance matrices <MathFormula tex="\Sigma_j" />), and PCA
                  chases the <em>highest</em> raw variance—so income dominates!
                </li>
                <li>
                  <strong>Why B is right:</strong> Isotropic Euclidean cells bisect elongated ellipses awkwardly, and
                  unstandardized income variance (<MathFormula tex="\sim 10^{10}" />) overwhelms debt ratio variance (
                  <MathFormula tex="\sim 0.05" />), pinning PC1 onto raw income.
                </li>
                <li>
                  <strong>Why C fails:</strong> Both the assignment step and centroid-mean step can only decrease (or
                  maintain) WCSS—Lloyd’s algorithm is guaranteed to terminate. And PCA is purely unsupervised (never
                  uses labels <MathFormula tex="y" />).
                </li>
                <li>
                  <strong>Why D fails:</strong> That reverses GMM and k-Means; GMM handles anisotropic ellipses via full{' '}
                  <MathFormula tex="\Sigma_j" /> (use BIC <MathFormula tex="p\ln n - 2\ln\hat{L}" /> to pick{' '}
                  <MathFormula tex="k" />). And PCA produces dense orthogonal eigenvectors, not sparse L1 weights.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'tabular-sota-production-lab',
      number: '1.2.3',
      title: 'Tabular SOTA, Production Sizing/Diagnostics & Interactive Lab',
      depth: 'sota',
      summary:
        'Why GBDTs outperform deep Transformers on structured tabular data, 2024–2026 tabular foundation models (TabPFN v2), Staff production sizing/CLI diagnostics, interactive 4-mode POE lab, and final check.',
      prerequisites: ['Sections 1.2.1–1.2.2 (CART, Random Forests, XGBoost/LightGBM/CatBoost, SVM, k-Means, PCA)'],
      terms: [
        'Multi-Layer Perceptron (MLP)',
        'TabPFN',
        'SHapley Additive exPlanations (SHAP)',
        'Open Neural Network Exchange (ONNX)',
        'Service Level Objective (SLO)',
      ],
      slides: [
        {
          id: 'why-gbdts-beat-transformers-tabular',
          title: 'State of the Art (SOTA, 2022–2026): Why GBDTs Still Beat Deep Transformers on Tabular Data',
          subtitle:
            'Inductive bias of Gradient Boosted Decision Trees (GBDT) vs. Multi-Layer Perceptron (MLP) & Transformer architectures across Central Processing Unit (CPU) and Graphics Processing Unit (GPU) budgets',
          tag: 'SOTA · Tabular Benchmarks',
          fragments: 3,
          takeaway:
            'GBDTs remain SOTA on medium-to-large heterogeneous tabular benchmarks because axis-aligned splits match threshold targets, ignore noisy columns, skip scaling, and infer in microseconds on CPUs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Typical Medium-Scale Tabular Benchmark Trade-Offs (100k Rows · 50 Mixed Features)"
                defaultScale="log"
                items={[
                  {
                    label: 'LightGBM / XGBoost',
                    sublabel: '256-bin histograms · native NaN · CPU inference ~0.04 ms/row',
                    value: 0.04,
                    displayValue: '0.04 ms/row (Top accuracy)',
                    tone: 'ok',
                  },
                  {
                    label: 'CatBoost (Oblivious SIMD)',
                    sublabel: 'Ordered categoricals · branchless bit-lookup ~0.02 ms/row',
                    value: 0.02,
                    displayValue: '0.02 ms/row (Best categoricals)',
                    tone: 'teal',
                  },
                  {
                    label: 'Feature Tokenizer Transformer (FT-Transformer, GPU)',
                    sublabel: 'Feature tokenizer + attention · heavy hyperparameter tuning',
                    value: 2.8,
                    displayValue: '2.80 ms/row (GPU required)',
                    tone: 'warn',
                  },
                  {
                    label: 'RBF Kernel SVM (CPU)',
                    sublabel: 'O(n²) Gram training bottleneck at 100k+ rows',
                    value: 14.0,
                    displayValue: '14.0 ms/row (High train cost)',
                    tone: 'danger',
                  },
                ]}
                footnote="Illustrative latency & accuracy regime synthesized from Grinsztajn et al. (NeurIPS 2022) and McElfresh et al. (NeurIPS 2023 TabZilla)."
              />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Irregular Non-Smooth Targets</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Credit limits, fraud rules, and triage thresholds jump sharply at discrete cutoffs (e.g.,{' '}
                      <code>age &gt;= 65</code>). Neural nets suffer <strong>spectral bias</strong> toward overly smooth
                      curves, whereas trees cut exact step functions!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Immunity to Noisy Columns</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Grinsztajn et al. (NeurIPS 2022) proved adding uninformative features collapses MLPs and
                      Transformers linearly, while GBDTs simply never split on columns with low gain <MathFormula tex="\Delta G" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. 2025 Frontier: When Deep Wins
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Tabular Prior-Data Fitted Network foundation models like <strong>TabPFN v2</strong> (Hollmann et
                      al., <em>Nature</em> 2025) excel via in-context learning on small datasets (
                      <MathFormula tex="n \le 10{,}000" />), and neural encoders win on multimodal text/image + table
                      joins!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Staff engineers never reach for a 100M-parameter Transformer on an enterprise SQL table before benchmarking
                a tuned LightGBM/CatBoost baseline—often GBDTs win on accuracy, consume 100× less compute, and deploy on
                commodity CPUs without GPU clusters.
              </p>
              <Callout kind="research" title="Why Tabular Data Differs from Vision & Text">
                Images and text have spatial/sequential translation invariance (convolutions and self-attention share
                weights across pixels/tokens). Tabular columns have no positional symmetry—column 3 (
                <code>income</code>) and column 4 (<code>zip_code</code>) are heterogeneous measurements!
              </Callout>
              <p>
                Also factor in operational simplicity: a 500-tree LightGBM model trains in seconds on a laptop CPU,
                handles native <code>NaN</code> values, requires zero feature scaling, and exposes exact feature
                attributions—making it the default first baseline before any deep tabular architecture.
              </p>
            </>
          ),
          references: [
            {
              label: 'Why do tree-based models still outperform deep learning on tabular data?',
              authors: 'Grinsztajn, L., Oyallon, E., & Varoquaux, G.',
              venue: 'NeurIPS Datasets and Benchmarks Track',
              year: 2022,
            },
            {
              label: 'When Do Neural Nets Outperform Boosted Trees on Tabular Data?',
              authors: 'McElfresh, D. et al.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS)',
              year: 2023,
            },
            {
              label: 'Accurate predictions on small data with a tabular foundation model (TabPFN v2)',
              authors: 'Hollmann, N. et al.',
              venue: 'Nature, 637, pp. 319–326',
              year: 2025,
            },
          ],
        },
        {
          id: 'staff-production-sizing-diagnostics',
          title: 'Staff Production Reality: Memory Sizing Math, CLI Diagnostics & Failure Modes',
          subtitle:
            'Random Access Memory (RAM) sizing for 64-bit Floating-Point (FP64) vs. uint8 bins, Command-Line Interface (CLI) workflows, Open Neural Network Exchange (ONNX) / Treelite deployment, and SHapley Additive exPlanations (SHAP) audits',
          tag: 'Staff App · Diagnostics',
          fragments: 2,
          takeaway:
            'Size GBDT training RAM via n×d×1 byte uint8 histograms, compile serving trees to branchless C/ONNX for <1 ms SLOs, audit target leakage with TreeExplainer SHAP, and guard against tree extrapolation cliffs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Production GBDT Sizing, SHAP Leakage Audit & Compiled Inference"
                filename="prod_gbdt_diagnostics.py"
                language="python"
                code={`# 1. Memory Sizing Math: 10M rows x 200 features
#    FP64 dense: 10e6 * 200 * 8 B = 16.0 GB (plus sort indices)
#    LightGBM uint8 bins: 10e6 * 200 * 1 B = 2.0 GB (fits 1 CPU box!)

# 2. Guard leaf-wise overfitting: bind num_leaves < 2**max_depth
clf = lgb.LGBMClassifier(max_depth=6, num_leaves=31, min_child_samples=100)
clf.fit(X_tr, y_tr, eval_set=[(X_val, y_val)], callbacks=[lgb.early_stopping(50)])

# 3. Leakage audit with exact polynomial-time TreeExplainer SHAP
explainer = shap.TreeExplainer(clf)
shap_vals = explainer.shap_values(X_val.iloc[:2000])
# Red flag: >70% attribution on a post-outcome ID or timestamp column!

# 4. Compile to branchless C / ONNX Runtime for < 0.1 ms p99 SLO
tl_model = treelite.frontend.from_lightgbm(clf.booster_)
tl_model.export_lib(toolchain="gcc", libpath="./model.so", params={"parallel_comp": 4})`}
                steps={[
                  {
                    title: 'Histogram RAM Sizing Math',
                    lines: [1, 2, 3],
                    tag: 'SIZING',
                    explanation:
                      'Quantizing 10M × 200 features to uint8 bins cuts training memory 8× (16 GB → 2.0 GB) while avoiding O(n²)=800 TB kernel matrices.',
                  },
                  {
                    title: 'Leaf-Wise num_leaves & Early Stopping',
                    lines: [5, 6, 7],
                    tag: 'TUNING',
                    explanation:
                      'LightGBM grows best-first by num_leaves; unconstrained max_depth=-1 with num_leaves=255 memorizes tail cohorts. Cap num_leaves ≤ 2^(max_depth−1).',
                  },
                  {
                    title: 'SHAP Leakage Audit & Treelite Compilation',
                    lines: [9, 10, 11, 12, 14, 15, 16],
                    tag: 'SERVING',
                    explanation:
                      'SHAP (game-theoretic contribution of each feature to one prediction) runs via TreeExplainer in exact O(TLD²) time to expose leakage; compiling to Treelite or ONNX (portable format runnable outside Python) hits sub-ms CPU p99 SLOs (latency targets).',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. The Tree Extrapolation Cliff
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Trees output <strong>piecewise constants</strong>! Beyond the maximum training value{' '}
                      <MathFormula tex="x_{\max}" />, <MathFormula tex="\hat{y}(10\cdot x_{\max}) = \hat{y}(x_{\max})" />
                      —catastrophic for growing demand forecasting unless predicting residuals over a linear trend!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Latency Budget &amp; CLI Inspection</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      500 trees × depth 6 = at most 3,000 scalar comparisons (~20–80 µs/row on 1 CPU core vs. 10 ms{' '}
                      <strong>Service Level Objective (SLO)</strong>). Profile Python serialization overhead with{' '}
                      <code>py-spy top --pid &lt;pid&gt;</code>; JSON/pickle parsing often costs 10× more than tree
                      traversal!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the production rule of thumb for LightGBM’s leaf-wise growth: unlike XGBoost’s level-wise growth,
                a depth-unlimited LightGBM tree with <code>num_leaves=128</code> can create a skinny 30-level chain
                isolating tiny noisy pockets. Pairing <code>max_depth=6</code>, <code>num_leaves=31</code>, and{' '}
                <code>min_child_samples=100</code> prevents memorization.
              </p>
              <Callout kind="production" title="Hidden Serving Bottleneck: Python Feature Glue">
                In real-time scoring services, Pandas DataFrame creation for a single 1-row request takes ~1–3 ms—50×
                slower than Treelite/ONNX tree evaluation (~0.04 ms). Pass raw contiguous NumPy/C arrays directly to the
                compiled predictor!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'From local explanations to global understanding with explainable AI for trees',
              authors: 'Lundberg, S. M. et al.',
              venue: 'Nature Machine Intelligence, 2(1), pp. 56–67',
              year: 2020,
            },
            {
              label: 'Hidden Technical Debt in Machine Learning Systems',
              authors: 'Sculley, D. et al.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS)',
              year: 2015,
            },
          ],
        },
        {
          id: 'lab-classical-ml-poe',
          title: 'Interactive Lab: Bias–Variance, CART Gini, XGBoost & k-Means/PCA',
          subtitle:
            'Predict → Observe → Explain (POE) across regularization λ, 8-row Gini splits, 2nd-order Taylor boosting, and clustering/eigenvectors',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Regularization λ balances Bias² vs. Variance, CART greedily maximizes Gini Gain, XGBoost damps Newton leaf steps with L2 λ and shrinkage η, and PCA captures variance axes where k-Means assumes spherical cells.',
          visual: <ClassicalMlBiasVarianceGbdtLab />,
          notes: (
            <>
              <p>
                Walk through all 4 lab modes in Step-0 POE order—commit to a prediction before toggling parameters or
                stepping forward:
              </p>
              <ol>
                <li>
                  <strong>Bias–Variance &amp; Regularization:</strong> Sweep <MathFormula tex="\lambda" /> and watch
                  Train vs. Validation MSE move in opposite directions across the sweet spot.
                </li>
                <li>
                  <strong>CART Gini Splits:</strong> Compare candidate thresholds on the 8-row loan dataset to confirm
                  why pure leaves maximize <MathFormula tex="\Delta G" />.
                </li>
                <li>
                  <strong>XGBoost 2nd-Order Boosting:</strong> Observe how L2 leaf penalty <MathFormula tex="\lambda" />{' '}
                  and shrinkage <MathFormula tex="\eta" /> damp Newton leaf weights <MathFormula tex="-G_j/(H_j+\lambda)" />.
                </li>
                <li>
                  <strong>k-Means &amp; PCA:</strong> Contrast spherical Voronoi splits against the dominant variance
                  eigenvector.
                </li>
              </ol>
              <p>
                Once comfortable with single-split generalization and production failure modes, Chapter 2 formalizes
                Empirical Risk Minimization (ERM), PAC/VC generalization bounds, Double Descent, ROC-AUC vs. PR-AUC
                under extreme class imbalance, and Feature Store point-in-time (<code>ASOF</code>) joins.
              </p>
            </>
          ),
          references: [
            {
              label: 'Pattern Recognition and Machine Learning',
              authors: 'Bishop, C. M.',
              venue: 'Springer',
              year: 2006,
            },
          ],
        },
        {
          id: 'check-tabular-sota-production',
          title: 'Diagnostic Check: Tabular SOTA, Sizing & Production Failure Modes',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 1.2.3',
          takeaway:
            'GBDTs cannot extrapolate linear trends outside the training range, LightGBM uint8 histograms save 8× RAM over FP64, and Treelite/ONNX compilation avoids Python/Pandas serving latency.',
          visual: (
            <CheckQuestion
              scenario="A retail platform forecasts monthly revenue (which grew 2.5× over the last 3 years) using XGBoost trained directly on raw timestamp_month and store_features. Offline random-split RMSE looked great, but Q1 live predictions flatlined right at last year's peak."
              prompt="Why did XGBoost flatline instead of forecasting continued growth, and how should the team fix it?"
              options={[
                {
                  id: 'a',
                  label: 'XGBoost lacked L1 Lasso regularization to boost tree extrapolation slope',
                  detail: 'L1 penalties enable decision trees to project linear trends past max(x).',
                },
                {
                  id: 'b',
                  label: 'Switching to RBF Kernel SVM on 50M rows eliminates flatlining with O(1) training',
                  detail: 'Kernel SVMs extrapolate unbounded linear trends automatically.',
                },
                {
                  id: 'c',
                  label: 'Increasing num_leaves to 4096 with max_depth=-1 forces trees to predict higher values',
                  detail: 'Deeper leaves extrapolate past the training target range.',
                },
                {
                  id: 'd',
                  label: 'Decision trees output piecewise-constant leaf means bounded by training y; detrend with a linear model or predict Δy with walk-forward CV',
                  detail: 'Beyond max(timestamp_month), every tree routes to the rightmost training leaf.',
                },
              ]}
              correctId="d"
              explanation="Decision trees partition space into piecewise-constant boxes and can never output a value outside the range of their training leaf means. For any future month > max(train_month), XGBoost routes to the exact same terminal leaf! Combine a linear/Ridge trend baseline with XGBoost predicting detrended residuals (or predict month-over-month deltas Δy) evaluated with chronological walk-forward CV."
            />
          ),
          notes: (
            <>
              <p>
                Check why each option either fixes or worsens the extrapolation cliff:
              </p>
              <ul>
                <li>
                  <strong>Why A fails:</strong> L1 Lasso only shrinks leaf scores toward zero; tree outputs remain flat
                  constants bounded between the minimum and maximum training leaf averages.
                </li>
                <li>
                  <strong>Why B fails:</strong> RBF Kernel SVMs suffer an <MathFormula tex="O(n^2\text{–}n^3)" />{' '}
                  memory/runtime wall on 50M rows, and Gaussian kernels actually decay back toward the intercept far
                  outside the training data!
                </li>
                <li>
                  <strong>Why C fails:</strong> Deeper trees only slice historical months into smaller constant boxes—they
                  still cannot invent a value higher than last year’s maximum observed revenue.
                </li>
                <li>
                  <strong>Why D is right:</strong> Fit a linear/Ridge trend first and train XGBoost on the detrended
                  residuals (or forecast month-over-month deltas <MathFormula tex="\Delta y" />), validated with
                  chronological walk-forward CV.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
