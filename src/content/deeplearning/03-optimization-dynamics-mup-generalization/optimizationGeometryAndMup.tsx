import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

const MUON_NS_CODE = `def newton_schulz_5(G, steps=5, eps=1e-7):
    # G: 2D momentum buffer of shape (d_out, d_in) in bfloat16
    a, b, c = (3.4445, -4.7750, 2.0315)
    X = G.bfloat16()
    transposed = X.size(0) > X.size(1)
    if transposed:
        X = X.T                                  # Ensure tall-vs-wide: rows <= cols

    # Normalize Frobenius norm so all singular values start in [0, 1]
    X = X / (X.norm() + eps)

    # Quintic polynomial p(s) = a*s + b*s^3 + c*s^5 pushes all s_i -> ~1
    for _ in range(steps):
        A = X @ X.T                              # Symmetric Gram matrix (r, r)
        B = b * A + c * (A @ A)                  # Odd-degree matrix polynomial
        X = a * X + B @ X                        # Approximates polar factor U @ V.T

    return X.T if transposed else X`;

function RavineAndBasinSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of an ill-conditioned loss ravine causing gradient descent zig-zagging versus sharp and flat minima generalization"
    >
      <defs>
        <marker id="dl3-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="dl3-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Panel A: Ill-Conditioned Ravine */}
      <rect x="12" y="10" width="388" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="31" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        A. Ill-Conditioned Ravine: L(w₁,w₂) = 0.05w₁² + 5w₂²
      </text>
      <text x="28" y="47" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        λ₁ = 0.10, λ₂ = 10.0  ⇒  κ = λ₂ / λ₁ = 100
      </text>

      <ellipse cx="215" cy="122" rx="154" ry="44" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <ellipse cx="215" cy="122" rx="104" ry="28" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <ellipse cx="215" cy="122" rx="54" ry="14" fill="none" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="4 2" />

      {/* GD zig-zag */}
      <polyline
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.1"
        points="82,92 104,152 126,96 148,146 170,103 192,138"
      />
      <circle cx="82" cy="92" r="4.2" fill="var(--danger)" />
      <circle cx="215" cy="122" r="4.5" fill="var(--ok)" />
      <text x="78" y="80" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        w₀=(10,1): ∇L=(1,10)
      </text>
      <text x="215" y="186" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Step η=0.15 &lt; 2/λ₂=0.20 flips w₂ (−0.5×) while crawling along w₁!
      </text>

      {/* Panel B: Sharp vs Flat Basin (SAM intuition) */}
      <rect x="418" y="10" width="390" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="31" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Sharp Minimum vs. Flat Basin Under Test Shift
      </text>
      <text x="434" y="47" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Train→Test distribution shift Δw perturbs loss by ½ Δwᵀ H Δw
      </text>

      {/* Sharp basin */}
      <path d="M 454 78 Q 492 224 530 78" fill="none" stroke="var(--danger)" strokeWidth="2.3" />
      <circle cx="492" cy="150" r="4.2" fill="var(--danger)" />
      <line x1="492" y1="150" x2="516" y2="110" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#dl3-arr-danger)" />
      <text x="492" y="180" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Sharp (high λ_max)
      </text>

      {/* Flat basin */}
      <path d="M 578 86 C 610 156, 738 156, 770 86" fill="none" stroke="var(--ok)" strokeWidth="2.3" />
      <circle cx="674" cy="138" r="4.5" fill="var(--ok)" />
      <line x1="674" y1="138" x2="718" y2="134" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#dl3-arr-ok)" />
      <text x="674" y="180" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Flat Basin (SAM target: low max_‖ϵ‖≤ρ L)
      </text>
    </svg>
  );
}

function AdamVsAdamwSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of coupled L2 regularization in Adam versus decoupled weight decay in AdamW"
    >
      {/* Left: Adam + L2 */}
      <rect x="12" y="10" width="390" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        A. Adam + L₂ Penalty (Coupled Bug!)
      </text>
      <text x="28" y="49" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Inject into gradient:  g̃_t = g_t + λ · θ_t
      </text>
      <text x="28" y="67" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2. Accumulate into v_t:   v_t = β₂v_(t−1) + (1−β₂)g̃_t²
      </text>
      <rect x="28" y="82" width="358" height="44" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="40" y="101" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        θ_(t+1) = θ_t − η·(m̂_t / (√v̂_t + ε)) − η·(λθ_t / √v̂_t)
      </text>
      <text x="40" y="117" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Large-gradient params get LARGE v̂_t ⇒ decay shrinks!
      </text>
      <text x="28" y="150" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Numerical trap: if √v̂_t = 10 vs 0.1, effective decay
      </text>
      <text x="28" y="166" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        differs by 100× across coordinates → optimal λ couples to η!
      </text>

      {/* Right: AdamW */}
      <rect x="418" y="10" width="390" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="434" y="32" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. AdamW (Decoupled Weight Decay ✓)
      </text>
      <text x="434" y="49" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1. Moments see PURE data grad:  g_t = ∇L_data(θ_t)
      </text>
      <text x="434" y="67" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        2. Decay bypasses √v̂_t preconditioner completely
      </text>
      <rect x="434" y="82" width="358" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="446" y="101" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        θ_(t+1) = (1 − η·λ)θ_t − η·(m̂_t / (√v̂_t + ε))
      </text>
      <text x="446" y="117" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Uniform multiplicative shrinkage (1 − ηλ) on ALL coords
      </text>
      <text x="434" y="150" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Every weight decays at identical rate η·λ per step,
      </text>
      <text x="434" y="166" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        separating curvature scaling (√v̂_t) from norm control (λ)!
      </text>
    </svg>
  );
}

function MupWidthScalingSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Standard parametrization width blowup versus Maximal Update Parametrization width-invariant feature updates"
    >
      {/* Left: SP */}
      <rect x="12" y="10" width="390" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="28" y="31" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Standard Parametrization (SP): Width Trap
      </text>
      <text x="28" y="50" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Init W_ij ~ N(0, 1/n),  Adam LR = η (constant in n)
      </text>
      <rect x="28" y="64" width="358" height="52" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="40" y="83" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Step 1 update: ΔW_ij ≈ −η · sign(g_ij) = Θ(η)
      </text>
      <text x="40" y="102" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Aligned sum: Δh_out = ΔW · x = Σ_(j=1)^n Θ(η) = Θ(η·n)!
      </text>
      <text x="28" y="138" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        • If η = Θ(1): activations explode as width n → ∞
      </text>
      <text x="28" y="156" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        • If η = Θ(1/n): output layer stalls or vanishes
      </text>
      <text x="28" y="174" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Result: Optimal η* shifts leftward at every 2× width!
      </text>

      {/* Right: μP */}
      <rect x="418" y="10" width="390" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="434" y="31" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Maximal Update (μP): Coordinate Invariance ✓
      </text>
      <text x="434" y="50" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Layer-wise (init var, Adam LR) tuned to width n:
      </text>
      <rect x="434" y="64" width="358" height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="446" y="83" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Input: σ²=Θ(1), η=η_base | Hidden: σ²=1/n, η=η_base/n
      </text>
      <text x="446" y="102" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Output readout: σ²=1/n² (or 1/n mult), η=η_base/n
      </text>
      <text x="434" y="138" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        • Every hidden feature: h^(ℓ) = Θ(1) AND Δh^(ℓ) = Θ(1)
      </text>
      <text x="434" y="156" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        • Zero-shot HP transfer: n = 256 sweep → n = 4096+
      </text>
      <text x="434" y="174" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Result: Wider models always strictly improve at same η*!
      </text>
    </svg>
  );
}

export const optimizationGeometryAndMupTopic: Topic = {
  id: 'optimization-geometry-mup',
  number: '3.1',
  title: 'Optimization Geometry, Preconditioned Updates (AdamW/Muon) & μP Scaling',
  summary:
    'Loss-landscape Hessian spectrum & Edge of Stability, Sharpness-Aware Minimization (SAM), Heavy-Ball Momentum vs. AdamW decoupled weight decay vs. Newton–Schulz Muon orthogonalization, and Maximal Update Parametrization (μP) zero-shot hyperparameter transfer.',
  status: 'ready',
  sections: [
    {
      id: 'dl-hessian-sam',
      number: '3.1.1',
      title: 'Loss-Landscape Geometry, Hessian Spectrum & Sharpness-Aware Minimization (SAM)',
      depth: 'concept',
      summary:
        'Why anisotropic ravines slow gradient descent, what the deep-network Hessian spectrum looks like at the Edge of Stability, and how SAM minimizes worst-case neighborhood loss.',
      prerequisites: ['Multivariable gradients & Hessian matrices'],
      terms: [
        'Condition Number κ',
        'Hessian Spectrum',
        'Edge of Stability (EoS)',
        'Sharpness-Aware Minimization (SAM)',
        'm-Sharpness',
      ],
      slides: [
        {
          id: 'landscape-ravine-intuition',
          title: 'First-Principles Intuition: Anisotropic Ravines & Basin Sharpness',
          subtitle: 'Stage 1 · Why high curvature along one axis bottlenecks progress along every flat axis',
          tag: 'Concept · Loss Geometry',
          fragments: 2,
          takeaway:
            'Gradient Descent step size η is capped by 2/λ_max of the steepest ravine wall, forcing tiny progress along flat valleys (κ = λ_max / λ_min ≫ 1) while flat basins tolerate distribution shifts better than sharp wells.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <RavineAndBasinSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Hand-Traceable Numerical Ravine</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Take <MathFormula tex="L(w_1, w_2) = 0.05 w_1^2 + 5 w_2^2" /> with Hessian{' '}
                      <MathFormula tex="H = \operatorname{diag}(0.1,\, 10)" /> (condition number{' '}
                      <MathFormula tex="\kappa = 100" />). Starting at <MathFormula tex="w_0 = (10,\, 1)" />,{' '}
                      <MathFormula tex="\nabla L = (1,\, 10)" />. At <MathFormula tex="\eta = 0.15" /> (safe since{' '}
                      <MathFormula tex="\eta &lt; 2/10 = 0.20" />), one step gives{' '}
                      <MathFormula tex="w_1 = (9.85,\, -0.50)" />: <MathFormula tex="w_2" /> flips sign violently while{' '}
                      <MathFormula tex="w_1" /> moves only <MathFormula tex="1.5\%" />!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Why Sharpness Matters at Test Time</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Over-parameterized networks have infinitely many zero-loss minima. If train-to-test shift perturbs
                      the effective optimum by <MathFormula tex="\Delta w" />, second-order Taylor error scales as{' '}
                      <MathFormula tex="\frac{1}{2}\Delta w^\top H \Delta w \le \frac{1}{2}\lambda_{\max}(H)\|\Delta w\|_2^2" />
                      . Wide, flat basins suffer dramatically smaller generalization degradation.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Curvature Ceiling vs. Progress Rate">
                  In full-batch Gradient Descent, stability along the steepest eigenvector demands{' '}
                  <MathFormula tex="\eta &lt; 2/\lambda_{\max}(H)" />, which limits per-step contraction along the
                  flattest direction to <MathFormula tex="1 - \eta \lambda_{\min} &gt; 1 - 2/\kappa" />. For{' '}
                  <MathFormula tex="\kappa = 10^4" />, GD needs <MathFormula tex="\mathcal{O}(\kappa)" /> steps unless
                  momentum or curvature preconditioning reshapes the step.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every optimization algorithm in deep learning—from Heavy-Ball Momentum to AdamW and Newton–Schulz Muon—is
                ultimately fighting the ill-conditioning of <MathFormula tex="H = \nabla^2 L(w)" /> while keeping
                iterates inside wide, generalizable basins.
              </p>
              <p>
                Notice our 2D numerical example: <MathFormula tex="\lambda_1 = 0.1" /> and{' '}
                <MathFormula tex="\lambda_2 = 10" /> means <MathFormula tex="1 - \eta\lambda_1 = 0.985" /> (slow
                decay) while <MathFormula tex="1 - \eta\lambda_2 = -0.50" /> (oscillation). Raising{' '}
                <MathFormula tex="\eta" /> above <MathFormula tex="0.20" /> immediately blows up{' '}
                <MathFormula tex="w_2" />.
              </p>
            </>
          ),
          terms: ['Condition Number κ', 'Anisotropic Ravine', 'Flat Basin'],
        },
        {
          id: 'hessian-spectrum-eos',
          title: 'Deep Network Hessian Spectrum & the Edge of Stability (EoS)',
          subtitle: 'Stage 2 · Bulk near zero, C-class outlier spikes, and λ_max(H) ≈ 2/η',
          tag: 'Theory · Spectral Dynamics',
          fragments: 2,
          takeaway:
            'Deep neural Hessians decompose into a near-zero bulk (redundant/flat directions) plus ~C outlier directions; during GD training, λ_max(H) rises ("progressive sharpening") until locking right around 2/η—the Edge of Stability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Typical Empirical Hessian Eigenvalue Regimes in a C-Class Transformer / ResNet"
                defaultScale="log"
                items={[
                  {
                    label: 'Outlier Top Eigenvalues (1..C)',
                    sublabel: 'Class/token logit curvature & normalization scale',
                    value: 140,
                    displayValue: 'λ ≈ 50 – 200 (≫ 0)',
                    tone: 'danger',
                  },
                  {
                    label: 'Edge of Stability Ceiling (2 / η)',
                    sublabel: 'Dynamical attractor for GD with LR η = 0.02',
                    value: 100,
                    displayValue: 'λ_max ≈ 2/η = 100',
                    tone: 'warn',
                  },
                  {
                    label: 'Active Feature Subspace',
                    sublabel: 'Moderately curved directions driving representation learning',
                    value: 6,
                    displayValue: 'λ ≈ 0.5 – 10',
                    tone: 'accent',
                  },
                  {
                    label: 'Degenerate Flat Bulk (~95% of dims)',
                    sublabel: 'Scale/permutation symmetries & nullspace',
                    value: 0.2,
                    displayValue: '|λ| ≤ 0.05 (≈ 0)',
                    tone: 'ok',
                  },
                ]}
                footnote="Note: Small negative eigenvalues (λ_min < 0) also appear early in training near saddle points, though their magnitude is typically smaller than the top positive outliers."
              />
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Edge of Stability (Cohen et al., ICLR 2021)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Classical convex theory predicts GD diverges whenever <MathFormula tex="\lambda_{\max}(H) &gt; 2/\eta" />.
                    In deep networks, <strong>progressive sharpening</strong> pushes <MathFormula tex="\lambda_{\max}(H)" />{' '}
                    upward until it crosses <MathFormula tex="2/\eta" />; instead of exploding to infinity, third- and
                    fourth-order terms push the iterate slightly back into flatter regions, causing non-monotone loss
                    micro-spikes while <MathFormula tex="\lambda_{\max}(H_t)" /> hovers persistently at{' '}
                    <MathFormula tex="\approx 2/\eta" /> and training loss still decreases over long horizons!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="research" title="Why Cosine LR Decay Drops Loss at the End">
                  Near the end of pre-training, decaying <MathFormula tex="\eta \to 0" /> lifts the Edge-of-Stability
                  ceiling <MathFormula tex="2/\eta \to \infty" />, allowing iterates oscillating across the{' '}
                  <MathFormula tex="2/\eta" /> canyon walls to finally settle cleanly down into the valley floor.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Lanczos / Hessian-vector product (<MathFormula tex="Hv = \nabla_w (\nabla L(w)^\top v)" />) probes show
                that ~95%+ of parameters sit in a near-zero curvature bulk. Only a tiny subspace (scaling roughly with
                output classes or dominant token clusters) carries huge positive eigenvalues.
              </p>
              <p>
                In AdamW, the preconditioned Hessian <MathFormula tex="P^{-1/2} H P^{-1/2}" /> exhibits an analogous{' '}
                <em>Adaptive Edge of Stability</em> ceiling determined by <MathFormula tex="\eta" /> and{' '}
                <MathFormula tex="\beta_2" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Gradient Descent on Neural Networks Typically Occurs at the Edge of Stability',
              authors: 'Cohen, Kaur, Li, Kolter, Talwalkar',
              venue: 'ICLR',
              year: 2021,
            },
          ],
          terms: ['Hessian Spectrum', 'Progressive Sharpening', 'Edge of Stability (EoS)'],
        },
        {
          id: 'sam-minimax-derivation',
          title: 'Sharpness-Aware Minimization (SAM): Minimax Formulation & Perturbation Step',
          subtitle: 'Stage 3 · Optimizing worst-case loss inside an ℓ₂ ball of radius ρ',
          tag: 'Mechanism · Minimax Regularization',
          fragments: 1,
          takeaway:
            'SAM replaces empirical risk L(w) with max_{‖ε‖₂ ≤ ρ} L(w + ε); a first-order Taylor expansion gives closed-form adversarial perturbation ε̂(w) = ρ ∇L(w)/‖∇L(w)‖₂, then takes the descent step using ∇L(w + ε̂(w)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Derivation of Sharpness-Aware Minimization (SAM) Update (Foret et al., ICLR 2021)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Minimax Neighborhood Objective',
                    tex: '\\min_{w} L_{\\text{SAM}}(w) \\triangleq \\min_{w} \\max_{\\|\\epsilon\\|_2 \\le \\rho} L(w + \\epsilon) + \\frac{\\lambda}{2}\\|w\\|_2^2',
                    note: 'Seek weights w whose entire ρ-ball neighborhood has low loss, implicitly bounding sharpness max_{‖ε‖≤ρ} L(w+ε) − L(w).',
                  },
                  {
                    label: 'First-Order Taylor Approximation of Inner Max',
                    tex: '\\epsilon^*(w) \\approx \\arg\\max_{\\|\\epsilon\\|_2 \\le \\rho} \\big(L(w) + \\epsilon^\\top \\nabla_w L(w)\\big) = \\rho \\frac{\\nabla_w L(w)}{\\|\\nabla_w L(w)\\|_2} \\triangleq \\hat{\\epsilon}(w)',
                    note: 'By Cauchy–Schwarz, the dual-norm maximizer of a linear form inside an ℓ₂ ball of radius ρ aligns with the unit gradient.',
                  },
                  {
                    label: 'Chain Rule & First-Order SAM Gradient Approximation',
                    tex: '\\nabla_w L(w + \\hat{\\epsilon}(w)) = \\left(I + \\frac{\\partial \\hat{\\epsilon}(w)}{\\partial w}\\right) \\nabla_w L(w)\\Big|_{w + \\hat{\\epsilon}} \\approx \\nabla_w L(w)\\Big|_{w + \\hat{\\epsilon}(w)}',
                    note: 'Dropping the second-order Hessian term ∂ε̂/∂w avoids expensive Hessian-vector products while preserving sharpness alignment.',
                  },
                  {
                    label: 'Two-Pass Parameter Update',
                    tex: 'w_{t+1} = w_t - \\eta\\, \\nabla_w L_B\\big(w_t + \\hat{\\epsilon}_B(w_t)\\big), \\qquad \\hat{\\epsilon}_B(w_t) = \\rho \\frac{\\nabla_w L_B(w_t)}{\\|\\nabla_w L_B(w_t)\\|_2}',
                    note: 'Pass 1 computes gradient at w_t to form ε̂; Pass 2 evaluates the descent gradient at perturbed weights w_t + ε̂.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Adaptive SAM (ASAM) Scale Invariance">
                  Because ReLU and Normalization layers are scale-invariant (<MathFormula tex="f(\alpha W_1, \alpha^{-1} W_2) = f(W_1, W_2)" />),
                  standard <MathFormula tex="\ell_2" />-SAM can be fooled by rescaling weights. <strong>ASAM</strong>{' '}
                  rescales the perturbation radius proportionally to weight magnitude,{' '}
                  <MathFormula tex="\|\mathbf{T}_w^{-1} \epsilon\|_2 \le \rho" />, making sharpness invariant to
                  reparametrizations.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why dropping <MathFormula tex="\partial \hat{\epsilon}/\partial w" /> works in practice: near
                gradient norms that vary smoothly, <MathFormula tex="\nabla L(w + \hat{\epsilon}) \approx \nabla L(w) + H(w)\hat{\epsilon}" />{' '}
                already adds <MathFormula tex="\rho \frac{H \nabla L}{\|\nabla L\|}" />, pushing the optimizer away from
                high-curvature ridge directions.
              </p>
            </>
          ),
          references: [
            {
              label: 'Sharpness-Aware Minimization for Efficiently Improving Generalization',
              authors: 'Foret, Kleiner, Mobahi, Neyshabur',
              venue: 'ICLR',
              year: 2021,
            },
          ],
          terms: ['Sharpness-Aware Minimization (SAM)', 'Dual-Norm Perturbation', 'ASAM'],
        },
        {
          id: 'sam-tradeoffs-msharpness',
          title: 'Deep Trade-Offs: 2× Compute Cost, m-Sharpness & LLM Pre-Training Regimes',
          subtitle: 'Stage 4 · When flat-basin search pays off vs. when compute-optimal tokens win',
          tag: 'Internals · Compute vs. Sharpness',
          fragments: 2,
          takeaway:
            'SAM doubles forward/backward FLOPs per step and depends critically on micro-batch size m (m-sharpness); in compute-constrained LLM pre-training, spending 2× FLOPs on more tokens usually beats SAM, whereas data-constrained ViTs/fine-tuning benefit strongly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    m-Sharpness Paradox (Batch Averaging)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Surprisingly, computing <MathFormula tex="\hat{\epsilon}" /> separately on each GPU micro-batch of
                    size <MathFormula tex="m" /> (e.g. <MathFormula tex="m=32" />) and averaging the resulting SAM
                    gradients generalizes <strong>better</strong> than computing one <MathFormula tex="\hat{\epsilon}" />{' '}
                    on the full global batch <MathFormula tex="B = 4096" />! Averaging gradients before normalizing cancels
                    example-level sharpness signals, reducing SAM toward plain SGD.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Compute-Matched Trade-Off (Chinchilla Lens)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    SAM incurs <strong>2× FLOPs/step</strong> (2 forwards + 2 backwards). On fixed epoch budgets (ImageNet,
                    ViTs without large pre-training, noisy-label datasets, or small SFT sets), SAM gains +1%–3% accuracy.
                    On compute-bounded LLM pre-training (1 pass over trillions of tokens), training <strong>2× more tokens</strong>{' '}
                    with AdamW/Muon yields lower perplexity than half as many tokens with SAM.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <StateTrace
                  title="SAM vs. Standard AdamW Step Budget Comparison (Per Optimization Step)"
                  columns={['Dimension', 'Standard AdamW / Muon', 'SAM (ρ = 0.05)']}
                  steps={[
                    {
                      label: 'Forward + Backward Passes',
                      status: 'normal',
                      summary: 'SAM executes Pass 1 at w_t to obtain ε̂, then Pass 2 at w_t + ε̂.',
                      state: {
                        'Forward passes / step': '1× (2× with SAM)',
                        'Backward passes / step': '1× (2× with SAM)',
                        'Peak activation memory': '1× (2× only if overlapping)',
                        'Extra optimizer state': '0 bytes vs. +1× ε̂ buffer',
                      },
                    },
                    {
                      label: 'Distributed AllReduce Impact',
                      status: 'ok',
                      summary: 'With m-sharpness, each rank computes local ε̂_m independently, requiring only 1 gradient AllReduce!',
                      state: {
                        'Forward passes / step': '2× (local micro-batch)',
                        'Backward passes / step': '2× (local micro-batch)',
                        'Peak activation memory': '1× (discard Pass 1 graph)',
                        'Extra optimizer state': '1× temp ε̂ buffer (freed/step)',
                      },
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Avoid Full-Batch Averaged ε̂ in Distributed SAM">
                  If your DDP/FSDP wrapper synchronizes gradients <em>before</em> computing{' '}
                  <MathFormula tex="\hat{\epsilon}" />, you silently lose <MathFormula tex="m" />-sharpness regularization
                  and pay 2× compute for almost zero generalization gain. Compute <MathFormula tex="\hat{\epsilon}_m" />{' '}
                  inside <code>no_sync()</code> per micro-batch!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                To amortize SAM’s 2× cost in long runs, variants such as <strong>LookSAM</strong> reuse the perturbation
                projection periodically (every <MathFormula tex="k" /> steps) or restrict perturbation to sensitive layers.
              </p>
            </>
          ),
          terms: ['m-Sharpness', 'Compute-Matched Evaluation', 'no_sync Micro-Batching'],
        },
        {
          id: 'check-sam-hessian',
          title: 'Diagnostic Check: Hessian Conditioning & SAM Perturbation Geometry',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.1',
          fragments: 0,
          takeaway:
            'SAM adds a normalized ascent step ε̂ = ρ ∇L(w)/‖∇L(w)‖₂ before evaluating the descent gradient, penalizing directions where gradient grows rapidly (large Hessian curvature).',
          visual: (
            <CheckQuestion
              scenario="A model sits near two zero-loss valleys: Valley A has Hessian eigenvalues (0.1, 120) and Valley B has (0.5, 2.0). A training run uses SAM with radius ρ = 0.05."
              prompt="Why does SAM steer the trajectory out of Valley A and into Valley B, even though both valleys reach L(w) ≈ 0?"
              options={[
                {
                  id: 'a',
                  label: 'SAM computes λ_max(H) via Lanczos iterations and divides every parameter step by local curvature',
                  detail: 'First-order SAM never computes Hessian eigenvalues explicitly; it uses a 1-step gradient perturbation.',
                },
                {
                  id: 'b',
                  label: 'Evaluating at w + ρ ∇L/‖∇L‖₂ adds a ½ρ² ĝᵀHĝ sharpness penalty, giving Valley A huge worst-case loss',
                  detail: 'Correct: L(w+ε̂) ≈ L(w) + ρ‖∇L‖₂ + ½ρ² ĝᵀHĝ spikes sharply along λ_max = 120 even for ρ = 0.05, yielding large outer gradients pushing toward Valley B.',
                },
                {
                  id: 'c',
                  label: 'SAM sets learning rate η > 2/λ_max so Valley A diverges via Edge of Stability while Valley B stays stable',
                  detail: 'SAM modifies the objective via w + ε̂, not by raising η above 2/λ_max.',
                },
                {
                  id: 'd',
                  label: 'SAM drops weight decay completely and adds ℓ₀ parameter pruning to eliminate high-curvature axes',
                  detail: 'SAM optimizes worst-case ℓ₂ neighborhood loss and is orthogonal to weight decay or ℓ₀ pruning.',
                },
              ]}
              correctId="b"
              explanation="Under SAM, the perturbation ε̂(w) steps distance ρ uphill along the gradient. When curvature along that direction is λ_max = 120 (Valley A), ∇L(w + ε̂) ≈ ∇L(w) + H ε̂ injects a strong curvature restoring force proportional to H ε̂, penalizing sharp valleys in favor of flat Valley B (λ_max = 2.0)."
            />
          ),
          notes: (
            <>
              <p>
                Verify the scale numerically: <MathFormula tex="\frac{1}{2}\rho^2 \lambda_{\max}" /> for{' '}
                <MathFormula tex="\rho=0.05" /> is <MathFormula tex="0.15" /> in Valley A vs.{' '}
                <MathFormula tex="0.0025" /> in Valley B—a 60× sharpness penalty!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-adamw-muon-optimizers',
      number: '3.1.2',
      title: 'Momentum, Adam vs. AdamW Decoupled Weight Decay & Newton–Schulz Muon',
      depth: 'mechanism',
      summary:
        'From heavy-ball momentum and diagonal adaptive RMS preconditioning (Adam/AdamW) to matrix-space spectral orthogonalization via quintic Newton–Schulz iteration (Muon).',
      prerequisites: ['Section 3.1.1 (Condition number κ)', 'Singular Value Decomposition (SVD)'],
      terms: [
        'Heavy-Ball Momentum',
        'AdamW Decoupled Weight Decay',
        'Muon Optimizer',
        'Polar Factor (msign)',
        'Newton–Schulz Iteration',
      ],
      slides: [
        {
          id: 'momentum-adam-preconditioning',
          title: 'Heavy-Ball Momentum vs. Adam Coordinate-Wise Preconditioning',
          subtitle: 'Stage 1–2 · Canceling ravine oscillations vs. normalizing per-parameter gradient scale',
          tag: 'Mechanism · First-Order & Diagonal Adaptive',
          fragments: 2,
          takeaway:
            'Momentum averages gradients temporally to cancel high-frequency ravine zig-zags and accelerate flat valleys by 1/(1−β₁); Adam additionally divides each coordinate by its empirical RMS gradient √v̂_t, acting as a diagonal preconditioner.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">SGD + Heavy-Ball Momentum (Polyak)</div>
                  <MathFormula
                    tex="m_t = \beta_1 m_{t-1} + g_t, \qquad \theta_{t+1} = \theta_t - \eta m_t"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Along oscillating ravine walls (<MathFormula tex="g_t" /> alternates sign), terms cancel out. Along
                    consistent flat valleys (<MathFormula tex="g_t \approx c" />), momentum builds up to{' '}
                    <MathFormula tex="\frac{c}{1-\beta_1}" /> (10× boost for <MathFormula tex="\beta_1 = 0.9" />), reducing
                    iteration complexity from <MathFormula tex="\mathcal{O}(\kappa)" /> to{' '}
                    <MathFormula tex="\mathcal{O}(\sqrt{\kappa})" /> on quadratics!
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Adam: First + Second Moment Preconditioning</div>
                  <MathFormula
                    tex="v_t = \beta_2 v_{t-1} + (1-\beta_2) g_t^{\odot 2}, \qquad \Delta\theta_t = -\eta \frac{\hat{m}_t}{\sqrt{\hat{v}_t} + \epsilon}"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    With bias corrections <MathFormula tex="\hat{m}_t = m_t/(1-\beta_1^t)" /> and{' '}
                    <MathFormula tex="\hat{v}_t = v_t/(1-\beta_2^t)" />, Adam rescales every parameter so its step
                    magnitude is roughly <MathFormula tex="\pm \eta" /> regardless of whether gradients are{' '}
                    <MathFormula tex="10^{-6}" /> (rare embeddings) or <MathFormula tex="10^{-1}" /> (head weights).
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Hand-Traceable Transformer Scale Mismatch</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Suppose rare token embedding <MathFormula tex="e_{\text{rare}}" /> receives gradient{' '}
                    <MathFormula tex="g_1 = 10^{-4}" /> while LayerNorm/MLP weight <MathFormula tex="w_{\text{mlp}}" />{' '}
                    receives <MathFormula tex="g_2 = 10^{-1}" /> (a <MathFormula tex="10^3\times" /> ratio). SGD moves{' '}
                    <MathFormula tex="e_{\text{rare}}" /> <MathFormula tex="1000\times" /> slower! In Adam (steady-state{' '}
                    <MathFormula tex="\sqrt{\hat{v}_t} \approx |g_t|" />), both coordinates take balanced steps{' '}
                    <MathFormula tex="|\Delta \theta| \approx \eta \cdot 1.0" />—explaining why Transformers overwhelmingly
                    prefer adaptive optimizers over plain SGD.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Adam as Smoothed Sign Descent">
                  Notice that when <MathFormula tex="\beta_1 = \beta_2 = 0" />, Adam collapses to exact{' '}
                  <strong>SignSGD</strong>: <MathFormula tex="\Delta \theta = -\eta \operatorname{sign}(g)" />. Adam is
                  best understood as variance-normalized momentum whose trust region is an{' '}
                  <MathFormula tex="\ell_\infty" />-like box of radius <MathFormula tex="\eta" /> around each coordinate.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why <MathFormula tex="\epsilon" /> matters in practice: typically <MathFormula tex="\epsilon = 10^{-8}" />{' '}
                in float32, though large LLM pre-training often tunes <MathFormula tex="\beta_2 = 0.95" /> (faster
                adaptation to gradient spikes than default <MathFormula tex="0.999" />) and checks that{' '}
                <MathFormula tex="\epsilon" /> does not dominate very small gradients in late training.
              </p>
            </>
          ),
          references: [
            {
              label: 'Adam: A Method for Stochastic Optimization',
              authors: 'Kingma, Ba',
              venue: 'ICLR',
              year: 2015,
            },
          ],
          terms: ['Heavy-Ball Momentum', 'Bias Correction', 'Diagonal Preconditioner'],
        },
        {
          id: 'adam-vs-adamw-decoupled',
          title: 'Why L₂ Regularization ≠ Weight Decay: Adam vs. AdamW',
          subtitle: 'Stage 2–3 · Decoupling shrinkage from the √v̂_t second-moment denominator',
          tag: 'Mechanism · Decoupled Decay',
          fragments: 2,
          takeaway:
            'In SGD, L₂ regularization (λ/2 ‖θ‖²) equals weight decay (θ ← (1−ηλ)θ); in Adam, adding λθ to the gradient feeds λθ into √v̂_t and divides the shrinkage by √v̂_t, crippling regularization on large-gradient parameters. AdamW applies (1−ηλ)θ directly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <AdamVsAdamwSvg />
              <Fragment index={1}>
                <Derivation
                  title="Proof: Why L₂ Penalty Fails Under Adaptive Preconditioning P⁻¹"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'SGD Equivalence (P = I)',
                      tex: '\\theta_{t+1} = \\theta_t - \\eta(g_t + \\lambda\\theta_t) = (1 - \\eta\\lambda)\\theta_t - \\eta g_t',
                      note: 'With identity preconditioner, L₂ gradient λθ_t produces exact multiplicative decay (1 − ηλ).',
                    },
                    {
                      label: 'General Preconditioned Update with Coupled L₂',
                      tex: '\\theta_{t+1} = \\theta_t - \\eta P_t^{-1}(g_t + \\lambda\\theta_t) = \\big(I - \\eta\\lambda P_t^{-1}\\big)\\theta_t - \\eta P_t^{-1} g_t',
                      note: 'For Adam, P_t = diag(√v̂_t + ε), so shrinkage varies wildly across weights as ηλ / √v̂_{t,i}!',
                    },
                    {
                      label: 'AdamW Decoupled Update (Loshchilov & Hutter, ICLR 2019)',
                      tex: '\\theta_{t+1} = (1 - \\eta\\lambda)\\theta_t - \\eta \\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t} + \\epsilon}',
                      note: 'Shrinkage (1 − ηλ) is decoupled from P_t^{-1}, restoring uniform weight norm decay and clean (η, λ) hyperparameter tuning.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Exempt 1D Biases & Norm Gains from Weight Decay">
                  In production Transformer recipes, apply <MathFormula tex="\lambda = 0.1" /> only to 2D linear/embedding
                  weights, and set <MathFormula tex="\lambda = 0" /> on LayerNorm/RMSNorm <MathFormula tex="\gamma" />{' '}
                  scales and biases—decaying norm gains toward <MathFormula tex="0" /> collapses residual branch variance.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice also how <strong>schedule-dependent</strong> coupled vs. decoupled decay behave: in AdamW,
                when the learning rate <MathFormula tex="\eta_t" /> decays via cosine schedule, the effective decay{' '}
                <MathFormula tex="\eta_t \lambda" /> shrinks proportionally so late-stage weights stop decaying toward
                zero—whereas coupled L2 with fixed <MathFormula tex="\lambda" /> can keep perturbing moments!
              </p>
            </>
          ),
          references: [
            {
              label: 'Decoupled Weight Decay Regularization',
              authors: 'Loshchilov, Hutter',
              venue: 'ICLR',
              year: 2019,
            },
          ],
          terms: ['AdamW Decoupled Weight Decay', 'Coupled L2 Regularization'],
        },
        {
          id: 'muon-newton-schulz-mechanism',
          title: 'Muon: Orthogonalized Matrix Momentum via Quintic Newton–Schulz',
          subtitle: 'Stage 3 & Stage 5 · Matrix-space steepest descent under spectral norm (Jordan et al., 2024)',
          tag: 'SOTA · Matrix Preconditioning',
          fragments: 2,
          takeaway:
            'Muon treats hidden weights as 2D linear operators W ∈ ℝ^{d_out×d_in} rather than flat vectors, replacing momentum M = UΣVᵀ with its nearest orthogonal polar factor msign(M) = UVᵀ computed via 5 matrix-multiply-only Newton–Schulz steps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Matrix Steepest Descent & Polar Decomposition</div>
                <MathFormula
                  tex="M_t = \beta M_{t-1} + G_t, \qquad O_t = \operatorname{msign}(M_t) = U V^\top \;\;(\text{where } M_t = U\Sigma V^\top), \qquad W_{t+1} = (1 - \eta\lambda)W_t - \eta \sqrt{\max(1, d_{\text{out}}/d_{\text{in}})}\, O_t"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Why <MathFormula tex="U V^\top" />? Minimizing linearized loss{' '}
                  <MathFormula tex="\langle M_t, \Delta W \rangle_F" /> subject to spectral norm bound{' '}
                  <MathFormula tex="\|\Delta W\|_2 \le 1" /> (bounding worst-case activation amplification{' '}
                  <MathFormula tex="\|\Delta W x\|_2 / \|x\|_2" />) has unique closed-form solution{' '}
                  <MathFormula tex="\Delta W = -U V^\top" />—every nonzero singular value of <MathFormula tex="M_t" /> is
                  snapped to <MathFormula tex="1" />!
                </p>
              </div>
              <Fragment index={1}>
                <CodeWalkthrough
                  title="5-Step Quintic Newton–Schulz Orthogonalization (Muon)"
                  filename="muon_ns.py"
                  language="python"
                  code={MUON_NS_CODE}
                  steps={[
                    {
                      title: 'Tune quintic odd polynomial coefficients',
                      lines: [3],
                      tag: 'Fast Contraction',
                      explanation:
                        'Coefficients (a=3.4445, b=−4.7750, c=2.0315) maximize slope at s=0 so tiny singular values (e.g. s=0.01) shoot rapidly toward ~0.85–1.15 in just 5 iterations instead of 15+ steps of cubic NS.',
                    },
                    {
                      title: 'Frobenius normalization into convergence basin',
                      lines: [4, 5, 6, 7, 10],
                      tag: 'Spectral Guard',
                      explanation:
                        'Dividing by ‖X‖_F guarantees every singular value σ_i(X) ∈ [0, 1], safely inside the quintic polynomial’s convergence interval without requiring any SVD or eigendecomposition.',
                    },
                    {
                      title: 'Matrix-multiply-only bfloat16 iteration',
                      lines: [13, 14, 15, 16],
                      tag: 'Tensor-Core Friendly',
                      explanation:
                        'Since X = UΣVᵀ, A = X Xᵀ = UΣ²Uᵀ and (aI + bA + cA²)X = U(aΣ + bΣ³ + cΣ⁵)Vᵀ applies p(σ_i) directly to every singular value using pure Tensor-Core GEMMs!',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2}>
                <Callout kind="research" title="Hand-Traceable 1D Singular Value Contraction">
                  Evaluate <MathFormula tex="p(s) = 3.4445s - 4.7750s^3 + 2.0315s^5" /> at{' '}
                  <MathFormula tex="s = 0.2" />: step 1 yields <MathFormula tex="p(0.2) = 0.651" />; step 2 gives{' '}
                  <MathFormula tex="p(0.651) = 1.160" />; step 3 gives <MathFormula tex="p(1.160) = 0.996" />—collapsing
                  a 5× gap to nearly <MathFormula tex="1.0" /> in three Tensor-Core MatMuls!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Muon does <em>not</em> need exact convergence to <MathFormula tex="1.000" />: keeping singular
                values in the band <MathFormula tex="[0.7, 1.3]" /> already eliminates the <MathFormula tex="100\times" />{' '}
                ill-conditioning of gradient updates while running cleanly in <code>bfloat16</code>!
              </p>
              <p>
                In Attention projections, Jordan et al. (2024) apply Muon per-head or to Q/K/V matrices individually so
                orthogonalization respects head boundaries.
              </p>
            </>
          ),
          references: [
            {
              label: 'Muon: An optimizer for hidden layers in neural networks',
              authors: 'Jordan, Jin, Boza, You, Cesista, Newhouse, Bernstein',
              venue: 'arXiv / Technical Report',
              year: 2024,
            },
            {
              label: 'Old Optimizer, New Norm: An Anthology',
              authors: 'Bernstein, Newhouse',
              venue: 'arXiv:2409.20325',
              year: 2024,
            },
          ],
          terms: ['Muon Optimizer', 'Polar Factor (msign)', 'Quintic Newton–Schulz'],
        },
        {
          id: 'adamw-vs-muon-tradeoffs',
          title: 'AdamW vs. Muon Trade-Offs: Memory, Hybrid Partitioning & Failure Modes',
          subtitle: 'Stage 4 · Why 2D hidden matrices use Muon while 1D params & embeddings stay on AdamW',
          tag: 'Internals · Optimizer Partitioning',
          fragments: 1,
          takeaway:
            'Muon halves per-parameter optimizer state on 2D hidden layers (1 momentum buffer M vs. AdamW’s m and v) and achieves superior conditioning, but 1D vectors (norms/biases) and sparse embeddings/heads must remain on AdamW.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Production Optimizer Partitioning Across Transformer Parameter Classes"
                columns={['Parameter Group', 'Chosen Optimizer & State', 'Geometric Rationale']}
                steps={[
                  {
                    label: '2D Hidden Weights (Q/K/V/O, MLP)',
                    status: 'ok',
                    summary: 'Dense linear maps benefit maximally from spectral orthogonalization and 50% optimizer state reduction.',
                    state: {
                      'Tensor shape': '(d_out, d_in) 2D matrix',
                      'Optimizer': 'Muon (Nesterov M + NS-5)',
                      'State memory / param': '1× bfloat16 buffer (2 bytes)',
                      'Preconditioning geometry': 'Spectral polar UVᵀ (basis-free)',
                    },
                  },
                  {
                    label: 'Token Embeddings & LM Unembedding',
                    status: 'normal',
                    summary: 'Extremely sparse token updates (few rows active per batch) break full-matrix orthogonalization.',
                    state: {
                      'Tensor shape': '(V_vocab, d_model)',
                      'Optimizer': 'AdamW (decoupled λ)',
                      'State memory / param': '2× fp32/bf16 buffers (m, v)',
                      'Preconditioning geometry': 'Row-wise adaptive RMS scaling',
                    },
                  },
                  {
                    label: '1D RMSNorm Gains & Biases',
                    status: 'fault',
                    summary: 'Applying polar msign(v) to a 1D vector normalizes it to unit vector v/‖v‖₂—erasing scale info!',
                    state: {
                      'Tensor shape': '(d_model,) 1D vector',
                      'Optimizer': 'AdamW (λ = 0.0)',
                      'State memory / param': '2× buffers (negligible total)',
                      'Preconditioning geometry': 'Coordinate-wise adaptive step',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Do Not Feed Concatenated QKV or Biases Blindly Into Muon">
                  Applying Newton–Schulz to a 1D bias collapses its update magnitude to <MathFormula tex="1" /> regardless
                  of loss curvature. Likewise, orthogonalizing concatenated <code>W_qkv</code> couples Q, K, and V
                  singular subspaces—split Q, K, V (or per-head slices) before running Newton–Schulz, and match
                  RMS update norms using the <MathFormula tex="\sqrt{\max(1, d_{\text{out}}/d_{\text{in}})}" />{' '}
                  width factor so one LR transfers cleanly!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the synergy with distributed training: computing Newton–Schulz on each tensor takes{' '}
                <MathFormula tex="\mathcal{O}(d^3)" /> FLOPs once per optimizer step—negligible compared to{' '}
                <MathFormula tex="\mathcal{O}(B \cdot L \cdot d^2)" /> forward/backward FLOPs when batch token count{' '}
                <MathFormula tex="B \cdot L \gg d" /> (typically &lt; 1%–1.5% step overhead).
              </p>
            </>
          ),
          terms: ['Hybrid Muon+AdamW', 'Basis-Free Preconditioning', 'Optimizer State Footprint'],
        },
        {
          id: 'check-adamw-muon',
          title: 'Diagnostic Check: AdamW Decoupling & Muon Singular Value Action',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.2',
          fragments: 0,
          takeaway:
            'AdamW prevents adaptive second moments √v̂_t from attenuating weight decay, while Muon replaces momentum M with its approximate polar factor UVᵀ via quintic Newton–Schulz.',
          visual: (
            <CheckQuestion
              scenario="A 2D hidden projection weight W ∈ ℝ^{1024×1024} has momentum buffer M = U Σ Vᵀ whose largest singular value is σ₁ = 20.0 and smallest is σ₁₀₂₄ = 0.2 (spectral ratio 100×)."
              prompt="Comparing AdamW and Muon on this weight matrix, which statement accurately describes their updates?"
              options={[
                {
                  id: 'a',
                  label: 'AdamW orthogonalizes the full 1024×1024 momentum matrix M into UVᵀ using its diagonal second moment v_t',
                  detail: 'AdamW’s v_t is strictly element-wise (diagonal in the standard coordinate basis) and cannot rotate away off-axis singular anisotropy.',
                },
                {
                  id: 'b',
                  label: 'Muon must store both first and second moment buffers (m and v) plus compute an exact per-step SVD',
                  detail: 'Muon stores only 1 momentum buffer M and avoids SVD entirely via 5 matrix-multiply Newton–Schulz steps.',
                },
                {
                  id: 'c',
                  label: 'Muon’s Newton–Schulz maps nonzero σ_i(M)/‖M‖_F toward ~1 with only 1 buffer M, equalizing rotated directions',
                  detail: 'Correct! Quintic NS maps nonzero σ_i/‖M‖_F → ~1 (approximating polar factor UVᵀ) in bfloat16 MatMuls, giving rotation-invariant spectral conditioning with 1 buffer M.',
                },
                {
                  id: 'd',
                  label: 'In AdamW, adding λW directly to the gradient before computing v_t is identical to decoupled decay (1 − ηλ)W',
                  detail: 'Adding λW to the gradient couples decay to 1/√v̂_t; AdamW specifically avoids that coupling.',
                },
              ]}
              correctId="c"
              explanation="Because Newton–Schulz applies an odd matrix polynomial p(M) = U p(Σ) Vᵀ without ever changing singular vectors U and V, it equalizes rotated singular values toward ~1 (approximating the polar factor UVᵀ) using only 1 momentum buffer M. AdamW only rescales individual coordinates in the axis-aligned basis."
            />
          ),
          notes: (
            <>
              <p>
                Notice the subtle difference between <strong>axis-aligned</strong> conditioning (AdamW) and{' '}
                <strong>rotation-invariant</strong> spectral conditioning (Muon): if you rotate inputs/activations by an
                orthogonal matrix <MathFormula tex="Q" />, Muon’s trajectory is completely invariant whereas AdamW’s
                diagonal <MathFormula tex="\sqrt{\hat{v}_t}" /> changes!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-mup-width-transfer',
      number: '3.1.3',
      title: 'Maximal Update Parametrization (μP) & Production Hyperparameter Transfer',
      depth: 'sota',
      summary:
        'Deriving width-invariant feature learning (Δh = Θ(1)) under Tensor Programs V, exact SGD/AdamW/Muon width-scaling tables, coordinate checks, and production LR-sweep transfer playbooks.',
      prerequisites: ['Section 3.1.2 (AdamW & Muon)', 'Chapter 2 (Variance-preserving initialization)'],
      terms: [
        'Standard Parametrization (SP)',
        'Maximal Update Parametrization (μP)',
        'Coordinate Check',
        'Zero-Shot Hyperparameter Transfer',
        'abc-Parametrization',
      ],
      slides: [
        {
          id: 'sp-width-failure-intuition',
          title: 'Why Standard Parametrization (SP) Breaks as Model Width Scales',
          subtitle: 'Stage 1–2 · Coherence between gradient updates ΔW and activations x creates Θ(n) blowup',
          tag: 'Concept · Width Scaling Pathology',
          fragments: 2,
          takeaway:
            'At initialization t=0, random W_ij ~ N(0, 1/n) is uncorrelated with x so Wx = Θ(1); after 1 Adam step, ΔW correlates with xᵀ, making ΔW x sum n aligned terms of Θ(η) to yield Θ(ηn) blowup unless LR shrinks with width.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MupWidthScalingSvg />
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">The Random vs. Correlated Sum Distinction (Law of Large Numbers vs. CLT)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    At step <MathFormula tex="t=0" />, weights <MathFormula tex="W_{ij}^{(0)}" /> and inputs{' '}
                    <MathFormula tex="x_j" /> are independent zero-mean variables: by the Central Limit Theorem,{' '}
                    <MathFormula tex="\sum_{j=1}^n W_{ij}^{(0)} x_j = \Theta(\sqrt{n \cdot \sigma^2})" /> gives{' '}
                    <MathFormula tex="\Theta(1)" /> when <MathFormula tex="\sigma^2 = 1/n" />. After one step, however,{' '}
                    <MathFormula tex="\Delta W_{ij} \propto -\eta \cdot \delta_i x_j" /> (or{' '}
                    <MathFormula tex="-\eta \operatorname{sign}(\delta_i x_j)" /> in Adam) is{' '}
                    <strong>positively correlated</strong> with <MathFormula tex="x_j" />! By the Law of Large Numbers,{' '}
                    <MathFormula tex="\sum_{j=1}^n \Delta W_{ij} x_j" /> scales as <MathFormula tex="\Theta(n \cdot \eta)" />,{' '}
                    <strong>not</strong> <MathFormula tex="\sqrt{n}\cdot\eta" />!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Why SP Sweeps Are Unaffordable at 70B+ Scale">
                  Under SP, every time you widen a model from <MathFormula tex="d=1024 \to 4096" />, optimal{' '}
                  <MathFormula tex="\eta^*" /> shifts downward unpredictably (because input, hidden, and readout layers
                  disagree on the right power of <MathFormula tex="1/n" />). Tuning <MathFormula tex="\eta^*" /> directly
                  at <MathFormula tex="d=4096" /> burns millions of GPU-hours.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This correlation insight (Yang et al., 2022) is the single most important mathematical realization behind
                modern scaling engineering: random initialization sums scale as <MathFormula tex="\sqrt{n}" />, while
                gradient-aligned updates sum coherently as <MathFormula tex="n" />!
              </p>
            </>
          ),
          terms: ['Standard Parametrization (SP)', 'Correlated Sum Scaling'],
        },
        {
          id: 'mup-derivation-coordinate-check',
          title: 'Deriving μP Invariants: Input, Hidden & Output Readout Scaling',
          subtitle: 'Stage 2 · Tensor Programs V conditions for Θ(1) feature updates across all widths',
          tag: 'Theory · abc-Parametrization',
          fragments: 1,
          takeaway:
            'μP sets unique (init variance σ², LR η, output multiplier) exponents for Input, Hidden, and Output weights so activations h^(ℓ) = Θ(1), feature updates Δh^(ℓ) = Θ(1), and logits = Θ(1) simultaneously as width n → ∞.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Deriving μP Scaling for AdamW (Yang et al., NeurIPS 2022)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Input Layer (d_in fixed, width n → ∞)',
                    tex: 'h^{(1)} = W_{\\text{in}} x, \\quad W_{\\text{in}} \\in \\mathbb{R}^{n \\times d_{\\text{in}}}, \\quad \\sigma_{\\text{in}}^2 = \\Theta(1), \\quad \\eta_{\\text{in}}^{\\text{Adam}} = \\Theta(1)',
                    note: 'Since d_in is constant while n grows, each entry of h^(1) sums d_in = Θ(1) terms; both init and Adam update stay Θ(1) at η_in = Θ(1).',
                  },
                  {
                    label: '2. Hidden Layer (n → n, correlated sum of n terms)',
                    tex: '\\Delta h^{(\\ell+1)} = \\Delta W^{(\\ell)} h^{(\\ell)} \\sim n \\cdot \\eta_{\\text{hid}}^{\\text{Adam}} \\cdot \\Theta(1) = \\Theta(1) \\implies \\eta_{\\text{hid}}^{\\text{Adam}} = \\Theta\\!\\left(\\frac{1}{n}\\right), \\quad \\sigma_{\\text{hid}}^2 = \\Theta\\!\\left(\\frac{1}{n}\\right)',
                    note: 'Because Adam step entries have size Θ(η_hid) and align with h^(ℓ), setting η_hid = η_base / n cancels the coherent factor of n!',
                  },
                  {
                    label: '3. Output Readout Layer (n → d_out fixed)',
                    tex: 'f(x) = W_{\\text{out}} h^{(L)}, \\quad \\Delta f(x) = \\Delta W_{\\text{out}} h^{(L)} \\sim n \\cdot \\eta_{\\text{out}}^{\\text{Adam}} = \\Theta(1) \\implies \\eta_{\\text{out}}^{\\text{Adam}} = \\Theta\\!\\left(\\frac{1}{n}\\right)',
                    note: 'To prevent initial logits W_out h^(L) from blowing up AND ensure backprop δ^(L) = W_outᵀ ∇L has scale Θ(1/n) matching ΔW_hid, we need W_out ~ N(0, 1/n²) (or W_out ~ N(0, 1/n) multiplied by 1/√n, with LR scaled accordingly).',
                  },
                  {
                    label: '4. Attention Logits 1/d_head vs. 1/√d_head',
                    tex: '\\text{Attn}(Q, K) = \\operatorname{softmax}\\!\\left(\\frac{Q K^\\top}{d_{\\text{head}}}\\right) \\quad \\text{(in }\\mu\\text{P as } d_{\\text{head}} \\text{ scales)}',
                    note: 'After feature learning, Q and K correlate, making Q·Kᵀ scale as Θ(d_head) instead of Θ(√d_head); μP switches attention scaling from 1/√d_head to 1/d_head when scaling head dim!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Equivalence of Output Multiplier vs. 1/n² Init">
                  In practice, initializing <MathFormula tex="W_{\text{out}} \sim \mathcal{N}(0, 1/n^2)" /> with{' '}
                  <MathFormula tex="\eta_{\text{out}} = \eta_{\text{base}}/n" /> can underflow low-precision{' '}
                  <code>bf16</code>. Production codebases instead initialize{' '}
                  <MathFormula tex="W_{\text{out}} \sim \mathcal{N}(0, 1/n)" /> and multiply logits by width factor{' '}
                  <MathFormula tex="m_{\text{out}} = n_{\text{base}} / n" /> (with{' '}
                  <MathFormula tex="\eta_{\text{out}} = \eta_{\text{base}}" /> or adjusted equivalently), preserving{' '}
                  <code>bf16</code> dynamic range!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify the backprop scale at the output layer: when <MathFormula tex="f(x) = \frac{1}{n} \tilde{W}_{\text{out}} h^{(L)}" />{' '}
                (with <MathFormula tex="\tilde{W}_{\text{out}} \sim \mathcal{N}(0, 1)" /> or{' '}
                <MathFormula tex="1/n" />), <MathFormula tex="\nabla_{h^{(L)}} L = \frac{1}{n}\tilde{W}_{\text{out}}^\top \nabla_f L" />{' '}
                scales properly so upstream Adam moments stay balanced across widths.
              </p>
            </>
          ),
          references: [
            {
              label: 'Tensor Programs V: Tuning Large Neural Networks via Zero-Shot Hyperparameter Transfer',
              authors: 'Yang, Hu, Babuschkin, Sidor, Liu, Farhi, Ryder, Pachocki, Chen & Gao',
              venue: 'NeurIPS / arXiv:2203.03466',
              year: 2022,
            },
          ],
          terms: ['abc-Parametrization', 'Attention 1/d_head Scaling', 'Output Multiplier'],
        },
        {
          id: 'mup-scaling-table-trace',
          title: 'μP Scaling Matrix Across SGD, AdamW & Muon + Coordinate Checks',
          subtitle: 'Stage 3 · Exact width-exponent rules and empirical Θ(1) coordinate verification',
          tag: 'Mechanism · Width Scaling Rules',
          fragments: 1,
          takeaway:
            'Every optimizer requires its own width exponents: under AdamW hidden LR scales as 1/n, under SGD hidden LR is Θ(1) (with output LR 1/n), and under Muon spectral LR scales as √(d_out/d_in); a 10-step Coordinate Check immediately catches any mis-scaled layer.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ overflowX: 'auto' }}>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  μP Width-Scaling Exponents (Base Width n₀ → Target Width n = s · n₀)
                </div>
                <table className="state-trace-table" style={{ fontSize: '0.78rem' }}>
                  <thead>
                    <tr>
                      <th>Layer Type</th>
                      <th>Init Variance (σ²)</th>
                      <th>SGD LR Scale</th>
                      <th>AdamW LR Scale</th>
                      <th>Muon Spectral Scale</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">Input / Embed (d_in → n)</td>
                      <td className="mono">Θ(1) [const]</td>
                      <td className="mono">Θ(n) [or mult]</td>
                      <td className="mono">Θ(1) [η_base]</td>
                      <td className="mono">Use AdamW</td>
                    </tr>
                    <tr>
                      <td className="mono">Hidden Matrix (n → n)</td>
                      <td className="mono">Θ(1/n)</td>
                      <td className="mono">Θ(1) [η_base]</td>
                      <td className="mono">Θ(1/n)</td>
                      <td className="mono">Θ(√(d_out/d_in)) [Θ(1) if n×n]</td>
                    </tr>
                    <tr>
                      <td className="mono">Output Readout (n → V)</td>
                      <td className="mono">Θ(1/n²) [or 1/n mult]</td>
                      <td className="mono">Θ(1/n)</td>
                      <td className="mono">Θ(1/n)</td>
                      <td className="mono">Use AdamW</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <Fragment index={1}>
                <StateTrace
                  title="μP Coordinate Check: Mean |Δh^(ℓ)| After 5 Training Steps (Target: Flat Across Widths)"
                  columns={['Diagnostic Metric', 'n = 256 (Proxy)', 'n = 4096 (16× Target)']}
                  steps={[
                    {
                      label: 'Standard Parametrization (BUG!)',
                      status: 'fault',
                      summary: 'With constant AdamW LR η = 1e-3, hidden updates explode ~16× in SP as width increases 16×.',
                      state: {
                        'E[|Δh_embed|]': '0.042',
                        'E[|Δh_mlp|]': '0.085 (→ 1.38 at n=4096!)',
                        'E[|Δlogits|]': '0.19 (→ 3.41 NaN risk!)',
                        'Coordinate check': 'FAIL — width-dependent drift',
                      },
                    },
                    {
                      label: 'μP Parametrization (VERIFIED)',
                      status: 'ok',
                      summary: 'With η_hid = η_base / s and output multiplier 1/s, every layer’s update norm holds flat across 16× width!',
                      state: {
                        'E[|Δh_embed|]': '0.042 (→ 0.041)',
                        'E[|Δh_mlp|]': '0.085 (→ 0.086)',
                        'E[|Δlogits|]': '0.19 (→ 0.18)',
                        'Coordinate check': 'PASS — Θ(1) across widths',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why SGD hidden LR is <MathFormula tex="\Theta(1)" /> while AdamW hidden LR is{' '}
                <MathFormula tex="\Theta(1/n)" />: in SGD, the backward gradient into a hidden layer already carries a{' '}
                <MathFormula tex="1/n" /> factor from the output scaling, whereas AdamW’s coordinate normalization{' '}
                <MathFormula tex="\hat{m}/\sqrt{\hat{v}}" /> divides out that <MathFormula tex="1/n" /> factor—requiring
                us to put <MathFormula tex="1/n" /> explicitly back into AdamW’s hidden learning rate!
              </p>
            </>
          ),
          terms: ['Coordinate Check', 'Spectral μP', 'Width Multiplier s = n/n₀'],
        },
        {
          id: 'mup-production-playbook',
          title: 'Production μP LR-Sweep Playbook & Boundary Caveats',
          subtitle: 'Stage 5–6 · Sweeping on a 40M proxy to zero-shot transfer to a 70B run',
          tag: 'SOTA · Production Engineering',
          fragments: 1,
          takeaway:
            'A production μP workflow validates flat coordinate checks in <5 minutes, sweeps (η_base, init_std, decay) on a tiny n=256 proxy for <1% FLOPs, and transfers zero-shot to n=4096+, while separately adjusting batch size and depth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SequenceDiagram
                title="Production Zero-Shot μP Transfer Pipeline"
                actors={[
                  { id: 'cc', label: '1. Coord Check', sublabel: 'n = 128..1024' },
                  { id: 'proxy', label: '2. Proxy Sweep', sublabel: 'n = 256 (40M)' },
                  { id: 'target', label: '3. Target Run', sublabel: 'n = 4096 (7B–70B)' },
                ]}
                steps={[
                  {
                    from: 'cc',
                    to: 'cc',
                    label: 'Run 10-step activation delta audit',
                    detail: 'Plot E[|Δh^(ℓ)|] vs. width n ∈ {128, 256, 512, 1024} on 100k tokens. Confirm curves overlap horizontally.',
                    cost: '< 2 GPU-min',
                  },
                  {
                    from: 'cc',
                    to: 'proxy',
                    label: 'Freeze verified μP scaling rules',
                    detail: 'Lock base width n_base = 256 so scale factor s = n / 256 = 1 on proxy and s = 16 on target.',
                    kind: 'normal',
                  },
                  {
                    from: 'proxy',
                    to: 'proxy',
                    label: 'Grid sweep (η_base, init_std, wd, eps)',
                    detail: 'Run 30–50 short proxy models across 3× learning rates & decays (<1% of target compute budget).',
                    cost: '~0.5% budget',
                  },
                  {
                    from: 'proxy',
                    to: 'target',
                    label: 'Zero-shot transfer η*_base to s = 16',
                    detail: 'Scale hidden LR by 1/16, output mult by 1/16, attention by 1/d_head; launch full 70B run with no LR guess.',
                    cost: '99.5% budget saved',
                    kind: 'return',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="What μP Does NOT Transfer Automatically">
                  <ul style={{ margin: '0.25rem 0 0 1.1rem', padding: 0, fontSize: '0.82rem' }}>
                    <li>
                      <strong>Depth &amp; Sequence Length:</strong> Classical μP guarantees transfer across{' '}
                      <strong>width</strong> <MathFormula tex="n" /> at fixed depth <MathFormula tex="L" />. Deep
                      residual networks need depth-aware scaling (<MathFormula tex="1/\sqrt{L}" /> residual branch
                      scaling or Depth-μP / CompleteP, 2024–2025).
                    </li>
                    <li>
                      <strong>Weight Decay Coupling:</strong> Keep decoupled decay constant{' '}
                      <MathFormula tex="\lambda \cdot \eta_{\text{base}}" /> (or independent{' '}
                      <MathFormula tex="\tau_{\text{epoch}}" /> timescale) rather than letting{' '}
                      <MathFormula tex="\eta_{\text{hid}} \lambda" /> shrink by <MathFormula tex="1/n" />!
                    </li>
                    <li>
                      <strong>Weight-Tied Embeddings:</strong> If input embeddings and LM head share weights, they
                      cannot simultaneously use <MathFormula tex="\Theta(1)" /> and <MathFormula tex="\Theta(1/n)" /> LR
                      without untying or applying an explicit <MathFormula tex="1/n" /> output multiplier!
                    </li>
                  </ul>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Real-world examples include OpenAI (GPT-4 scaling studies), Cerebras-GPT (open-source μP Llama/GPT recipes),
                and 2024–2025 Spectral μP / CompleteP pipelines combining width + depth transfer with Muon.
              </p>
            </>
          ),
          terms: ['Proxy Sweep', 'CompleteP / Depth-μP', 'Weight-Tied Caveat'],
        },
        {
          id: 'check-mup-transfer',
          title: 'Diagnostic Check: μP Coordinate Check & Hidden LR Scaling',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.3',
          fragments: 0,
          takeaway:
            'Under AdamW μP, hidden layer learning rate scales inversely with width (η_hid = η_base · n_base / n) to cancel the Θ(n) coherent alignment sum ΔW·h.',
          visual: (
            <CheckQuestion
              scenario="An engineer tunes an optimal base AdamW learning rate η*_base = 1.6e-3 on a width n_base = 256 proxy Transformer, and now scales ONLY the model width 8× to n = 2048 under μP (same depth, batch size, and token count)."
              prompt="What AdamW learning rate should the n = 2048 run assign to hidden weight matrices W_hid ∈ ℝ^{2048×2048} vs. input embeddings W_in ∈ ℝ^{V×2048}?"
              options={[
                {
                  id: 'a',
                  label: 'Hidden W_hid uses η = 2.0e-4 (= 1.6e-3 / 8), while Input W_in keeps η = 1.6e-3',
                  detail: 'Correct! Hidden AdamW updates sum across n=2048 aligned incoming features (requiring 1/8 LR), whereas each input token row depends on fixed input dimension 1.',
                },
                {
                  id: 'b',
                  label: 'Both W_hid and W_in keep η = 1.6e-3 because AdamW normalizes gradients per axis',
                  detail: 'That is Standard Parametrization (SP), which causes hidden Δh to blow up 8× due to coherent sums.',
                },
                {
                  id: 'c',
                  label: 'Hidden W_hid scales up 8× to η = 1.28e-2 while Input W_in divides by 8 to 2e-4',
                  detail: 'Increasing hidden LR by 8× causes immediate divergence (64× activation delta growth!).',
                },
                {
                  id: 'd',
                  label: 'Hidden W_hid scales by 1/√8 ≈ 5.66e-4 because width sums grow as √n not n',
                  detail: 'Only random uncorrelated init sums scale as √n; gradient-aligned updates scale as n, requiring 1/n.',
                },
              ]}
              correctId="a"
              explanation="Because AdamW produces entries of magnitude Θ(η_hid) that align with incoming activations h of dimension n, the output delta ΔW_hid h scales as Θ(n · η_hid). Scaling η_hid by n_base/n = 1/8 gives 1.6e-3 / 8 = 2.0e-4, holding Δh = Θ(1) across widths while W_in (fixed fan-in = 1 token) retains η = 1.6e-3."
            />
          ),
          notes: (
            <>
              <p>
                Always verify with a 10-step Coordinate Check before committing compute: if{' '}
                <MathFormula tex="\mathbb{E}[|\Delta h^{(\ell)}|]" /> moves upward at <MathFormula tex="n=2048" />, a
                layer missed the <MathFormula tex="1/8" /> multiplier!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
