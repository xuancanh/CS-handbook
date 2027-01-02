import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function MatrixCalcShapesSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Shape alignment rules in matrix calculus: scalar-by-vector gradient, vector-by-vector Jacobian, and batched Multi-Layer Perceptron linear layer chain rule"
    >
      <defs>
        <marker id="mc-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="mc-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Panel 1: Gradient of Scalar f(x) */}
      <rect x="12" y="10" width="252" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Scalar → Vector Gradient
      </text>
      <text x="26" y="48" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        f: ℝⁿ → ℝ ⇒ ∇_x f ∈ ℝⁿ (same shape!)
      </text>
      <rect x="26" y="64" width="224" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="138" y="84" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        f(x) = ½ xᵀ A x − bᵀ x
      </text>
      <text x="138" y="104" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        ∇_x f = ½(A + Aᵀ)x − b
      </text>
      <rect x="26" y="132" width="224" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="36" y="152" fontSize="9.1" fontWeight="700" fill="var(--text)">
        Symmetric Positive Definite (SPD):
      </text>
      <text x="36" y="168" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        A = Aᵀ ≻ 0 ⇒ ∇f = Ax − b
      </text>
      <text x="36" y="184" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Hessian ∇²f(x) = A ∈ ℝⁿˣⁿ
      </text>

      {/* Panel 2: Vector -> Vector Jacobian */}
      <rect x="284" y="10" width="252" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="298" y="32" fontSize="11" fontWeight="700" fill="var(--purple)">
        2. Vector → Vector Jacobian
      </text>
      <text x="298" y="48" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        y = g(x) ∈ ℝᵐ ⇒ J ∈ ℝᵐˣⁿ
      </text>
      <rect x="298" y="64" width="224" height="68" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="410" y="85" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        J_ij = ∂y_i / ∂x_j
      </text>
      <text x="410" y="104" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--purple)">
        Row i = (∇_x y_i)ᵀ (numerator layout)
      </text>
      <text x="410" y="121" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Linear y = Wx ⇒ J = W
      </text>
      <rect x="298" y="142" width="224" height="52" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="162" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Chain Rule: ∇_x L = Jᵀ (∇_y L)
      </text>
      <text x="410" y="180" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (n×m) · (m×1) = (n×1) match!
      </text>

      {/* Panel 3: Batched MLP Matrix Chain Rule */}
      <rect x="556" y="10" width="252" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="570" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. Batched MLP Layer Y = X W
      </text>
      <text x="570" y="48" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        X ∈ ℝᴮˣᵈ_in, W ∈ ℝᵈ_in×d_out
      </text>
      <rect x="570" y="64" width="224" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="682" y="84" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ∇_W L = Xᵀ (∇_Y L)
      </text>
      <text x="682" y="104" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (d_in×B) · (B×d_out) = (d_in×d_out)
      </text>
      <rect x="570" y="132" width="224" height="62" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="682" y="152" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ∇_X L = (∇_Y L) Wᵀ
      </text>
      <text x="682" y="170" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (B×d_out) · (d_out×d_in) = (B×d_in)
      </text>
      <text x="682" y="185" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Invariant: shape(∇_M L) ≡ shape(M)
      </text>
    </svg>
  );
}

function HvpPearlmutterSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of O(n squared) explicit Hessian materialization versus O(1)-pass Pearlmutter Hessian-Vector Product HVP via Forward-over-Reverse Automatic Differentiation"
    >
      <defs>
        <marker id="hvp-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Naive Dense Hessian */}
      <rect x="12" y="10" width="356" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        1. Materializing Full Hessian H ∈ ℝⁿˣⁿ (Crashes RAM)
      </text>
      <text x="28" y="48" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        n = 10⁹ parameters ⇒ n² = 10¹⁸ floats (4 Exabytes!)
      </text>

      <rect x="28" y="64" width="116" height="92" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="86" y="96" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Hᵢⱼ = ∂²L/∂xᵢ∂xⱼ
      </text>
      <text x="86" y="116" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        10⁹ × 10⁹ matrix
      </text>
      <text x="86" y="136" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        n backprops!
      </text>

      <rect x="156" y="64" width="196" height="92" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="162" y="86" fontSize="9.3" fontWeight="700" fill="var(--text)">
        Why Krylov / Newton Fails Here:
      </text>
      <text x="162" y="104" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Memory: O(n²) blows HBM
      </text>
      <text x="162" y="122" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Compute: O(n) backprops
      </text>
      <text x="162" y="140" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        • Even 1M params = 4 TB!
      </text>

      <rect x="28" y="166" width="324" height="24" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="190" y="182" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Verdict: Never materialize H for deep models or 10M-DOF PDEs
      </text>

      {/* Right: Pearlmutter O(1) HVP */}
      <rect x="386" y="10" width="422" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="402" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        2. Pearlmutter HVP (Hessian–Vector Product): O(1) Passes
      </text>
      <text x="402" y="48" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Hv = ∇_x (g(x)ᵀ v) = JVP(g, x, v) · Only ~2× gradient FLOPs!
      </text>

      {/* Pipeline boxes */}
      <rect x="402" y="68" width="112" height="78" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="458" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Step 1: VJP
      </text>
      <text x="458" y="105" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        g(x) = ∇_x L(x)
      </text>
      <text x="458" y="124" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 reverse AD pass
      </text>

      <line x1="518" y1="107" x2="544" y2="107" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#hvp-arr-ok)" />

      <rect x="548" y="68" width="124" height="78" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="610" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Step 2: JVP
      </text>
      <text x="610" y="105" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        ∂g(x+εv)/∂ε |₀
      </text>
      <text x="610" y="124" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 forward AD pass
      </text>

      <line x1="676" y1="107" x2="700" y2="107" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#hvp-arr-ok)" />

      <rect x="704" y="68" width="88" height="78" rx="7" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="748" y="96" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Exact Hv
      </text>
      <text x="748" y="114" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ∈ ℝⁿ
      </text>
      <text x="748" y="132" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        O(n) RAM!
      </text>

      <rect x="402" y="166" width="390" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="597" y="182" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        HVP = JVP(VJP(L)): Exact Hv · Zero n×n allocation!
      </text>
    </svg>
  );
}

function KroneckerVecIdentitySvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Kronecker product A otimes B block structure and vectorization identity vec(AXB) = (B transpose otimes A) vec(X) enabling K-FAC Fisher matrix inversion in O(d cubed)"
    >
      <defs>
        <marker id="kron-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="kron-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Block Definition of A \otimes B */}
      <rect x="12" y="10" width="382" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        1. Kronecker Product A ⊗ B (Block Scaling)
      </text>
      <text x="28" y="48" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        A ∈ ℝᵐˣⁿ, B ∈ ℝᵖˣᵠ ⇒ A ⊗ B ∈ ℝᵐᵖˣⁿᵠ
      </text>

      {/* Matrix A */}
      <rect x="28" y="68" width="84" height="72" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="70" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        a₁₁  a₁₂
      </text>
      <text x="70" y="120" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        a₂₁  a₂₂
      </text>
      <text x="126" y="108" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">
        ⊗ B =
      </text>

      {/* 2x2 Block Matrix */}
      <rect x="150" y="60" width="228" height="106" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <rect x="158" y="68" width="102" height="42" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="209" y="93" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        a₁₁ B
      </text>
      <rect x="268" y="68" width="102" height="42" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="319" y="93" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        a₁₂ B
      </text>
      <rect x="158" y="116" width="102" height="42" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="209" y="141" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        a₂₁ B
      </text>
      <rect x="268" y="116" width="102" height="42" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="319" y="141" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        a₂₂ B
      </text>

      <text x="203" y="191" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (A ⊗ B)(C ⊗ D) = (AC) ⊗ (BD) · (A ⊗ B)⁻¹ = A⁻¹ ⊗ B⁻¹
      </text>

      {/* Right: vec(AXB) & K-FAC */}
      <rect x="408" y="10" width="400" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="424" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        2. Vectorization Trick &amp; K-FAC Fisher Inverse
      </text>
      <text x="424" y="48" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Column-stack vec(X) turns huge d²×d² into two d×d matmuls
      </text>

      <rect x="424" y="64" width="368" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="608" y="90" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        vec(A X B) = (Bᵀ ⊗ A) vec(X)
      </text>

      <rect x="424" y="118" width="368" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="608" y="137" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Layer y = W a ⇒ ∇_W L = g aᵀ ⇒ vec(∇_W L) = a ⊗ g
      </text>
      <text x="608" y="154" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        FIM ≈ E[aaᵀ] ⊗ E[ggᵀ] = A ⊗ G (2d² params, not d⁴!)
      </text>

      <rect x="424" y="172" width="368" height="24" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="608" y="188" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        (A⁻¹ ⊗ G⁻¹) vec(∇W) = vec(G⁻¹ (∇W) A⁻¹)
      </text>
    </svg>
  );
}

const HVP_PYTORCH_CODE = `import torch
from torch.func import grad, jvp, vjp

def loss_fn(params, x, y):
    # Two-layer MLP forward + MSE loss (no explicit Hessian built)
    h = torch.tanh(x @ params["W1"] + params["b1"])
    pred = h @ params["W2"] + params["b2"]
    return 0.5 * ((pred - y) ** 2).mean()

def hvp_forward_over_reverse(params, v, x, y):
    # 1) grad_fn computes VJP: g(params) = grad_params L
    grad_fn = grad(lambda p: loss_fn(p, x, y))
    # 2) Forward-mode JVP differentiates g along tangent v -> exact H @ v
    _, hv = jvp(grad_fn, (params,), (v,))
    return hv

def gauss_newton_mvp(model_fn, params, v, x):
    # Generalized Gauss-Newton (GGN): J^T (H_loss (J v)) is always PSD!
    z, jv = jvp(lambda p: model_fn(p, x), (params,), (v,))
    _, vjp_fn = vjp(lambda p: model_fn(p, x), params)
    # For MSE loss, outer Hessian H_loss = I / B -> pull back jv directly
    (ggn_v,) = vjp_fn(jv / x.shape[0])
    return ggn_v`;

export const matrixCalculusAndKroneckerTopic: Topic = {
  id: 'matrix-calculus-kronecker',
  number: '8.1',
  title: 'Matrix Calculus, Hessian–Vector Products & Kronecker Curvature',
  summary:
    'Master scalar-by-vector gradients, Jacobians, Magnus–Neudecker trace differentials, matrix-free Hessian–Vector Products (HVP) via double backprop, Kronecker products (A ⊗ B), K-FAC natural gradients, and 2024–2026 Shampoo/SOAP preconditioners.',
  status: 'ready',
  sections: [
    {
      id: 'matrix-derivatives-and-trace-tricks',
      number: '8.1.1',
      title: 'Vector & Matrix Derivatives, Quadratic Forms & Trace Tricks',
      depth: 'concept',
      summary:
        'Connect directional derivatives and shape-preserving gradient conventions to quadratic forms, batched Multi-Layer Perceptron (MLP) backpropagation, and Magnus–Neudecker trace differential proofs.',
      prerequisites: ['Chapter 2 (Vector Spaces)', 'Chapter 4 (Symmetric PSD Quadratic Forms)'],
      terms: [
        'Gradient Layout',
        'Jacobian Matrix',
        'Quadratic Form Gradient',
        'Trace Differential',
        'Jacobi Determinant Formula',
      ],
      slides: [
        {
          id: 'matrix-calc-basics-grad-jacobian',
          title: 'From Scalar Derivatives to Gradients, Jacobians & Quadratic Forms',
          subtitle:
            'Shape-invariant gradient rules for linear/quadratic forms and batched Multi-Layer Perceptron (MLP) layers without index errors',
          tag: 'Basics · Matrix Calculus',
          fragments: 3,
          takeaway:
            'In gradient (denominator) layout, ∇_M L shares the exact shape of M, turning batched MLP backprop Y = XW into shape-forced matrix transposes ∇_W L = Xᵀ(∇_Y L) and ∇_X L = (∇_Y L)Wᵀ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MatrixCalcShapesSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Linear &amp; Quadratic Rules
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="f(x) = c^T x" />, <MathFormula tex="\nabla_x f = c" />. For{' '}
                      <MathFormula tex="q(x) = x^T A x" />, product rule gives{' '}
                      <MathFormula tex="\nabla_x q = (A + A^T)x" />, which simplifies to{' '}
                      <MathFormula tex="2Ax" /> whenever <MathFormula tex="A = A^T" /> is symmetric.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Hand-Traceable 2×2 Example
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Let <MathFormula tex="A = \begin{bmatrix}4 &amp; 1\\ 1 &amp; 2\end{bmatrix}" /> (Symmetric Positive
                      Definite (SPD)) and <MathFormula tex="b = [5, 3]^T" />. Then{' '}
                      <MathFormula tex="f(x) = \frac{1}{2}x^TAx - b^Tx" /> has{' '}
                      <MathFormula tex="\nabla f(x) = Ax - b" /> and minimum at <MathFormula tex="Ax^* = b" />{' '}
                      (<MathFormula tex="x^* = [1, 1]^T" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Batched MLP Chain Rule
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="Y = XW" /> (<MathFormula tex="B \times d_{\text{in}}" /> times{' '}
                      <MathFormula tex="d_{\text{in}} \times d_{\text{out}}" />), matching shapes uniquely forces{' '}
                      <MathFormula tex="\nabla_W \mathcal{L} = X^T (\nabla_Y \mathcal{L})" /> and{' '}
                      <MathFormula tex="\nabla_X \mathcal{L} = (\nabla_Y \mathcal{L}) W^T" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Scan the three SVG panels from left to right—they encode the exact layout contract used throughout
                deep learning and scientific optimization:
              </p>
              <ul>
                <li>
                  <strong>Panel 1 (Gradient &amp; Hessian):</strong> For a scalar loss <MathFormula tex="f:\mathbb{R}^n \to \mathbb{R}" />,
                  the <strong>gradient</strong> <MathFormula tex="\nabla_x f \in \mathbb{R}^n" /> collects all first
                  partials <MathFormula tex="\partial f/\partial x_i" />, and the <strong>Hessian</strong>{' '}
                  <MathFormula tex="\nabla^2 f \in \mathbb{R}^{n\times n}" /> collects second partials{' '}
                  <MathFormula tex="\partial^2 f / \partial x_i \partial x_j" />. Check Fragment 2’s{' '}
                  <MathFormula tex="2\times 2" /> example by hand: at <MathFormula tex="x = [2, 1]^T" />,{' '}
                  <MathFormula tex="f(x) = -2" /> and <MathFormula tex="\nabla f(x) = [4, 1]^T" />, dropping to{' '}
                  <MathFormula tex="[0, 0]^T" /> at <MathFormula tex="x^* = [1, 1]^T" />.
                </li>
                <li>
                  <strong>Panel 2 (Jacobian):</strong> When output <MathFormula tex="y \in \mathbb{R}^m" /> is a
                  vector, the <strong>Jacobian</strong> <MathFormula tex="J_{ij} = \partial y_i / \partial x_j" /> uses
                  numerator layout (<MathFormula tex="m \times n" />), so reverse-mode backprop always multiplies by{' '}
                  <MathFormula tex="J^T" /> to pull an <MathFormula tex="m" />-vector back to <MathFormula tex="n" />.
                </li>
                <li>
                  <strong>Panel 3 (Batched MLP Shape Check):</strong> Most matrix calculus bugs disappear if you enforce
                  one rule: <MathFormula tex="\text{shape}(\nabla_M \mathcal{L}) \equiv \text{shape}(M)" />. For{' '}
                  <MathFormula tex="Y = XW" />, <MathFormula tex="X^T (\nabla_Y \mathcal{L})" /> is the{' '}
                  <em>only</em> matrix product matching <MathFormula tex="W" />’s shape{' '}
                  <MathFormula tex="d_{\text{in}} \times d_{\text{out}}" />!
                </li>
              </ul>
              <Callout kind="invariant" title="Dimension-Check Rule for Any Backprop Step">
                If <MathFormula tex="\mathcal{L}" /> is a scalar loss, <MathFormula tex="\nabla_M \mathcal{L}" /> MUST
                have the exact shape of <MathFormula tex="M" /> so gradient descent{' '}
                <MathFormula tex="M \leftarrow M - \eta \nabla_M \mathcal{L}" /> type-checks without guessing transposes.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Matrix Differential Calculus with Applications in Statistics and Econometrics',
              authors: 'Magnus, J. R., & Neudecker, H.',
              venue: 'Wiley (3rd Edition)',
              year: 2019,
            },
            {
              label: 'The Matrix Cookbook',
              authors: 'Petersen, K. B., & Pedersen, M. S.',
              venue: 'Technical University of Denmark',
              year: 2012,
            },
          ],
        },
        {
          id: 'trace-derivative-identities-derivation',
          title: 'Trace Derivative Tricks & Differential Form: Computing ∇_A f(A) Without Indices',
          subtitle:
            'Use the Frobenius inner product df = tr((∇_A f)ᵀ dA) and cyclic trace invariance to derive linear, quadratic, and log-determinant matrix gradients cleanly',
          tag: 'Formal Theory · Trace Differentials',
          fragments: 0,
          takeaway:
            'Writing the scalar differential df in the canonical trace form tr(Gᵀ dA) immediately reads off the exact matrix gradient ∇_A f = G without summing messy index subscripts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Magnus–Neudecker Trace Differential Method: ∇_A tr(AB), ∇_A tr(AᵀCA) & ∇_A log det(A)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Canonical Trace Differential & Frobenius Inner Product',
                    tex: 'df = \\langle \\nabla_A f,\\, dA \\rangle_F = \\operatorname{tr}\\!\\big((\\nabla_A f)^T\\, dA\\big)',
                    note: 'First-order Taylor expansion in matrix space: the coefficient of dA inside tr((·)ᵀ dA) uniquely identifies the gradient ∇_A f.',
                  },
                  {
                    label: 'Linear Trace Derivatives via Cyclic Permutation',
                    tex: 'd\\,\\operatorname{tr}(AB) = \\operatorname{tr}(dA\\, B) = \\operatorname{tr}(B\\, dA) \\;\\Longrightarrow\\; \\nabla_A \\operatorname{tr}(AB) = B^T,\\quad \\nabla_A \\operatorname{tr}(A^T B) = B',
                    note: 'Because tr(XY) = tr(YX) and tr(Xᵀ) = tr(X), moving dA to the right leaves B = (Bᵀ)ᵀ in front, yielding ∇_A tr(AB) = Bᵀ.',
                  },
                  {
                    label: 'Matrix Quadratic / Frobenius Loss Gradient',
                    tex: 'd\\,\\operatorname{tr}(A^T C A) = \\operatorname{tr}(dA^T C A + A^T C\\, dA) = \\operatorname{tr}\\!\\big((C A + C^T A)^T dA\\big) \\;\\Longrightarrow\\; \\nabla_A \\operatorname{tr}(A^T C A) = (C + C^T)A',
                    note: 'Apply the product rule, transpose the first term using tr(Xᵀ)=tr(X), and cyclically permute dA to the right. For C = I, ∇_A ‖A‖_F² = 2A.',
                  },
                  {
                    label: 'Jacobi Formula & Log-Determinant Barrier Gradient',
                    tex: 'd\\log\\det(A) = \\frac{1}{\\det A}\\, d\\det(A) = \\operatorname{tr}(A^{-1} dA) \\;\\Longrightarrow\\; \\nabla_A \\log\\det(A) = (A^{-1})^T',
                    note: 'Vital in Gaussian covariance MLE, normalizing flows, and interior-point semidefinite programming; for Symmetric Positive Definite (SPD) A, ∇_A log det(A) = A⁻¹.',
                  },
                ]}
              />
              <div className="panel-box" style={{ minWidth: 0, padding: '0.5rem 0.75rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong>Worked 2×2 Trace Sanity Check:</strong> Let{' '}
                  <MathFormula tex="A = \begin{bmatrix}2 &amp; 1\\ 0 &amp; 3\end{bmatrix}" /> and{' '}
                  <MathFormula tex="B = \begin{bmatrix}4 &amp; 5\\ 6 &amp; 7\end{bmatrix}" />. Then{' '}
                  <MathFormula tex="\operatorname{tr}(AB) = 14 + 21 = 35" />. Notice{' '}
                  <MathFormula tex="A_{12} = 1" /> multiplies <MathFormula tex="B_{21} = 6" />, so{' '}
                  <MathFormula tex="\partial \operatorname{tr}(AB)/\partial A_{12} = B_{21} = (B^T)_{12} = 6" />—proving
                  visually why <MathFormula tex="\nabla_A \operatorname{tr}(AB) = B^T" /> (NOT <MathFormula tex="B" />!).
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does the Magnus–Neudecker trace-differential method beat element-by-element partial derivatives{' '}
                <MathFormula tex="\partial f / \partial A_{ij}" />? Because every matrix rule stays intact—no exploding
                index sums—and the Frobenius inner product <MathFormula tex="\operatorname{tr}(G^T dA)" /> is simply
                the matrix dot product <MathFormula tex="\sum_{ij} G_{ij}\, dA_{ij}" />!
              </p>
              <ul>
                <li>
                  <strong>How to read Steps 2–4:</strong> Move every <MathFormula tex="dA" /> to the far right using
                  cyclic permutation <MathFormula tex="\operatorname{tr}(XY) = \operatorname{tr}(YX)" /> and transpose
                  invariance <MathFormula tex="\operatorname{tr}(X^T) = \operatorname{tr}(X)" />. Whatever sits to the
                  left of <MathFormula tex="dA" />, once transposed, is your exact gradient.
                </li>
                <li>
                  <strong>Verify the 2×2 sanity check:</strong> Entry <MathFormula tex="A_{12}" /> pairs with{' '}
                  <MathFormula tex="B_{21} = 6" /> (not <MathFormula tex="B_{12} = 5" />), matching{' '}
                  <MathFormula tex="B^T" /> exactly. That single off-diagonal check catches 90% of matrix calculus
                  transpose bugs!
                </li>
              </ul>
              <Callout kind="production" title="Worked Trace-Trick Proof for Batched Linear Backprop">
                For <MathFormula tex="Y = XW" />, the chain rule says{' '}
                <MathFormula tex="d\mathcal{L} = \operatorname{tr}\big((\nabla_Y \mathcal{L})^T dY\big)" />. Substituting{' '}
                <MathFormula tex="dY = (dX)W + X(dW)" /> and cyclically permuting gives{' '}
                <MathFormula tex="\operatorname{tr}(W (\nabla_Y \mathcal{L})^T dX) + \operatorname{tr}((\nabla_Y \mathcal{L})^T X dW)" />
                , immediately proving <MathFormula tex="\nabla_X \mathcal{L} = (\nabla_Y \mathcal{L}) W^T" /> and{' '}
                <MathFormula tex="\nabla_W \mathcal{L} = X^T (\nabla_Y \mathcal{L})" />!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Matrix Differential Calculus with Applications in Statistics and Econometrics',
              authors: 'Magnus, J. R., & Neudecker, H.',
              venue: 'Wiley (3rd Edition)',
              year: 2019,
            },
            {
              label: 'The Matrix Cookbook',
              authors: 'Petersen, K. B., & Pedersen, M. S.',
              venue: 'Technical University of Denmark',
              year: 2012,
            },
          ],
        },
        {
          id: 'check-matrix-calc-trace',
          title: 'Diagnostic Check: 2×2 Matrix Quadratic & Trace-Differential Gradient',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.1',
          fragments: 0,
          takeaway:
            'By cyclic trace invariance tr(dA B) = tr((Bᵀ)ᵀ dA) and d(½‖A‖_F²) = tr(Aᵀ dA), matrix gradients read directly off the trace differential without index mistakes.',
          visual: (
            <CheckQuestion
              scenario="Define the scalar objective f(A) = tr(AB) + ½‖A‖_F² for 2×2 matrices, with fixed B = [[1, 2], [3, 4]] and current iterate A = [[1, 0], [0, 2]]."
              prompt="Using the trace differential method, what is the exact gradient ∇_A f(A) evaluated at A = [[1, 0], [0, 2]]?"
              options={[
                {
                  id: 'a',
                  label: 'B + A = [[2, 2], [3, 6]]',
                  detail: 'Forgets the transpose in ∇_A tr(AB) = Bᵀ (mixes up entries (1,2) and (2,1)).',
                },
                {
                  id: 'b',
                  label: 'Bᵀ + A = [[2, 3], [2, 6]]',
                  detail: 'df = tr(B dA) + tr(Aᵀ dA) = tr((Bᵀ + A)ᵀ dA) ⇒ ∇_A f = Bᵀ + A = [[1,3],[2,4]] + [[1,0],[0,2]].',
                },
                {
                  id: 'c',
                  label: 'Bᵀ + 2A = [[3, 3], [2, 8]]',
                  detail: 'Misses the ½ factor in front of ‖A‖_F² = tr(AᵀA).',
                },
                {
                  id: 'd',
                  label: 'ABᵀ = [[1, 3], [4, 8]]',
                  detail: 'Confuses the derivative of a linear trace term with a matrix multiplication.',
                },
              ]}
              correctId="b"
              explanation="Write the differential df = d(tr(AB)) + ½ d(tr(AᵀA)) = tr(dA·B) + ½ tr(dAᵀA + Aᵀ dA). Cyclically permuting the first term gives tr(B dA) = tr((Bᵀ)ᵀ dA), and transposing dAᵀA gives tr(Aᵀ dA) so the two ½ terms add to tr(Aᵀ dA). Combining yields df = tr((Bᵀ + A)ᵀ dA), so ∇_A f = Bᵀ + A = [[1, 3], [2, 4]] + [[1, 0], [0, 2]] = [[2, 3], [2, 6]]!"
            />
          ),
          notes: (
            <>
              <p>
                Always double-check a trace gradient on <em>one</em> off-diagonal entry—here <MathFormula tex="A_{12}" />
                :
              </p>
              <ul>
                <li>
                  In <MathFormula tex="\operatorname{tr}(AB) = (AB)_{11} + (AB)_{22}" />, the entry{' '}
                  <MathFormula tex="A_{12}" /> appears inside <MathFormula tex="(AB)_{11} = A_{11}B_{11} + A_{12}B_{21}" />.
                  Its coefficient is <MathFormula tex="B_{21} = 3" />, <em>not</em> <MathFormula tex="B_{12} = 2" />!
                  That single check immediately eliminates Option A.
                </li>
                <li>
                  For the regularizer <MathFormula tex="\frac{1}{2}\|A\|_F^2 = \frac{1}{2}(A_{11}^2 + A_{12}^2 + A_{21}^2 + A_{22}^2)" />,
                  differentiating with respect to <MathFormula tex="A_{ij}" /> gives <MathFormula tex="A_{ij}" /> (not{' '}
                  <MathFormula tex="2A_{ij}" />), eliminating Option C.
                </li>
                <li>
                  Adding <MathFormula tex="B^T = \begin{bmatrix}1 &amp; 3\\ 2 &amp; 4\end{bmatrix}" /> and{' '}
                  <MathFormula tex="A = \begin{bmatrix}1 &amp; 0\\ 0 &amp; 2\end{bmatrix}" /> yields Option B:{' '}
                  <MathFormula tex="\begin{bmatrix}2 &amp; 3\\ 2 &amp; 6\end{bmatrix}" />.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'hvp-double-backprop-internals',
      number: '8.1.2',
      title: 'Jacobians vs. Hessian–Vector Products (HVP) via Double Backprop',
      depth: 'mechanism',
      summary:
        'Contrast Forward-mode Jacobian–Vector Products (JVP) and Reverse-mode Vector–Jacobian Products (VJP), and derive Pearlmutter’s O(1)-pass Hessian–Vector Product (HVP) used in PyTorch and Hessian-Free optimization.',
      prerequisites: ['Section 8.1.1 (Gradients & Jacobians)'],
      terms: [
        'Hessian–Vector Product (HVP)',
        'Automatic Differentiation (AD)',
        'Jacobian–Vector Product (JVP)',
        'Vector–Jacobian Product (VJP)',
        'Generalized Gauss–Newton (GGN)',
      ],
      slides: [
        {
          id: 'jacobian-vs-hvp-double-backprop',
          title: 'Why Materializing an n × n Hessian Crashes — And How HVP Runs in O(1) Passes',
          subtitle:
            'Pearlmutter’s directional derivative identity computes Hessian–Vector Products (HVP) in O(n) High Bandwidth Memory (HBM) and ~2× gradient Floating-Point Operations (FLOPs) via Automatic Differentiation (AD)',
          tag: 'Internals · Second-Order AD',
          fragments: 3,
          takeaway:
            'Computing Hv = JVP(∇_x L, x, v) costs only O(1) graph passes and O(n) memory, making second-order Krylov/Conjugate Gradient optimization feasible on billion-parameter neural networks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <HvpPearlmutterSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. JVP vs. VJP Primitives
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Forward-mode Automatic Differentiation (AD) computes a{' '}
                      <strong>Jacobian–Vector Product (JVP)</strong> <MathFormula tex="Jv" /> in 1 forward pass.
                      Reverse-mode AD computes a <strong>Vector–Jacobian Product (VJP)</strong>{' '}
                      <MathFormula tex="u^T J" /> in 1 backward pass (giving <MathFormula tex="\nabla_x \mathcal{L}" />{' '}
                      when <MathFormula tex="u = 1" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Pearlmutter’s HVP Trick
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Since <MathFormula tex="H(x) = \nabla_x g(x)" /> where <MathFormula tex="g(x) = \nabla_x \mathcal{L}(x)" />,
                      the product <MathFormula tex="H v" /> is simply the directional derivative of{' '}
                      <MathFormula tex="g" /> along <MathFormula tex="v" />:{' '}
                      <MathFormula tex="H v = \nabla_x \big(g(x)^T v\big) = \text{JVP}(g, x, v)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      3. Forward-over-Reverse Wins
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Reverse-over-reverse (<code>grad(dot(g, v))</code>) builds a second backward tape and doubles
                      activation High Bandwidth Memory (HBM). <strong>Forward-over-reverse</strong> (
                      <code>jvp(grad(L), x, v)</code>) propagates tangents inline with lower memory and higher arithmetic
                      intensity.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the red left panel and green right pipeline in the SVG above—this single insight unlocks
                second-order optimization at LLM scale:
              </p>
              <ul>
                <li>
                  <strong>Why materializing <MathFormula tex="H" /> dies (Left):</strong> Even at{' '}
                  <MathFormula tex="n = 10^6" /> parameters (tiny by modern standards), storing{' '}
                  <MathFormula tex="H \in \mathbb{R}^{n \times n}" /> in FP32 needs 4 TB of RAM and{' '}
                  <MathFormula tex="n" /> separate backward passes.
                </li>
                <li>
                  <strong>Why Pearlmutter’s HVP works (Right):</strong> Treating tangent <MathFormula tex="v" /> as a
                  constant, the directional derivative of the gradient map <MathFormula tex="g(x) = \nabla_x \mathcal{L}(x)" />{' '}
                  satisfies <MathFormula tex="\text{JVP}(g, x, v) = (\nabla_x g(x)) v = H(x) v" /> (and symmetrically{' '}
                  <MathFormula tex="\nabla_x(g(x)^T v) = H^T v = Hv" /> for <MathFormula tex="C^2" /> losses).
                </li>
                <li>
                  <strong>Forward-over-Reverse wins memory:</strong> Step 1 computes <MathFormula tex="g(x)" /> via one
                  reverse pass (VJP); Step 2 propagates tangent <MathFormula tex="v" /> forward (JVP) without allocating
                  a second backward tape!
                </li>
              </ul>
              <Callout kind="pitfall" title="Indefinite Hessians in Deep Learning (Why GGN Matters)">
                Near non-convex saddle points, the exact Hessian <MathFormula tex="H" /> has negative eigenvalues, which
                breaks standard Conjugate Gradient (CG). Replacing <MathFormula tex="H" /> with the{' '}
                <strong>Generalized Gauss–Newton (GGN)</strong> matrix <MathFormula tex="G = J^T H_{\text{loss}} J" />{' '}
                (via 1 JVP followed by 1 VJP) guarantees a Symmetric Positive Semidefinite (PSD) operator!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Fast Exact Multiplication by the Hessian',
              authors: 'Pearlmutter, B. A.',
              venue: 'Neural Computation, 6(1), 147–160',
              year: 1994,
            },
            {
              label: 'Deep Learning via Hessian-Free Optimization',
              authors: 'Martens, J.',
              venue: 'International Conference on Machine Learning (ICML)',
              year: 2010,
            },
          ],
        },
        {
          id: 'pytorch-hvp-code-walkthrough',
          title: 'Production Implementation: Matrix-Free Hessian–Vector Product (HVP) in PyTorch',
          subtitle:
            'Trace composable torch.func.grad, jvp, and vjp kernels computing exact Hv and Positive Semidefinite (PSD) Gauss–Newton matrix–vector products without allocating n × n',
          tag: 'Internals · PyTorch torch.func',
          fragments: 0,
          takeaway:
            'Composing torch.func.jvp over torch.func.grad computes exact HVP in one fused forward-over-reverse pass, while jvp followed by vjp yields exact PSD Gauss–Newton products.',
          visual: (
            <CodeWalkthrough
              title="Matrix-Free HVP & Generalized Gauss–Newton (GGN) in PyTorch"
              filename="hvp_ggn_kernels.py"
              language="python"
              code={HVP_PYTORCH_CODE}
              steps={[
                {
                  title: 'Functional Scalar Loss (No Global State)',
                  lines: [4, 5, 6, 7, 8],
                  tag: 'Functional AD',
                  explanation:
                    'torch.func transforms require pure functions of parameter dicts. Keeping loss_fn stateless lets grad, jvp, and vjp compose cleanly across PyTrees.',
                },
                {
                  title: 'Reverse-Mode VJP Creates Gradient Map g(p)',
                  lines: [10, 11, 12],
                  tag: 'VJP',
                  explanation:
                    'grad(lambda p: ...) wraps one reverse-mode pass to map parameters p -> gradient PyTree g(p) in O(1) passes.',
                },
                {
                  title: 'Forward-Mode JVP Over grad_fn Computes Exact Hv',
                  lines: [13, 14, 15],
                  tag: 'Forward-over-Reverse',
                  explanation:
                    'jvp(grad_fn, (params,), (v,)) propagates tangent vector v forward through the backward graph of grad_fn, returning exact Hessian–vector product Hv without storing an n×n matrix or second backward tape.',
                },
                {
                  title: 'JVP + VJP Yields Positive Semidefinite GGN Product',
                  lines: [17, 18, 19, 20, 21, 22, 23],
                  tag: 'Gauss–Newton PSD',
                  explanation:
                    'For Hessian-free Conjugate Gradient, J^T (H_loss (J v)) guarantees positive semidefiniteness: jvp computes J v in 1 forward pass, and vjp_fn pulls H_loss (J v) back in 1 reverse pass.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through the four annotated blocks of <code>hvp_ggn_kernels.py</code> side by side with the pipeline
                diagram from the previous slide:
              </p>
              <ul>
                <li>
                  <strong>Lines 4–15 (Exact HVP):</strong> Keeping <code>loss_fn</code> stateless lets{' '}
                  <code>torch.func.grad</code> return a pure PyTree map <code>g(params)</code>. Calling{' '}
                  <code>jvp(grad_fn, (params,), (v,))</code> differentiates <code>g</code> along tangent <code>v</code>{' '}
                  without ever building a second reverse-mode tape on top of <code>dot(g, v)</code>.
                </li>
                <li>
                  <strong>Lines 17–23 (PSD Gauss–Newton):</strong> When training deep nets, exact Hessians turn
                  indefinite near saddle points and break Conjugate Gradient. Computing <code>jv</code> forward, scaling
                  by the convex loss Hessian (<MathFormula tex="I/B" /> for MSE), and pulling back with{' '}
                  <code>vjp_fn</code> produces an exact Positive Semidefinite product{' '}
                  <MathFormula tex="J^T H_{\text{loss}} J v" /> in two linear passes!
                </li>
                <li>
                  <strong>Kernel Gotcha:</strong> Certain fused attention ops lack forward-mode JVP rules; wrap them
                  in the PyTorch math-SDP fallback context when running second-order diagnostics.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Fast Exact Multiplication by the Hessian',
              authors: 'Pearlmutter, B. A.',
              venue: 'Neural Computation, 6(1), 147–160',
              year: 1994,
            },
          ],
        },
        {
          id: 'check-hvp-and-matrix-grad',
          title: 'Diagnostic Check: Matrix Chain Rule & Hessian–Vector Product (HVP) Complexity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.2',
          fragments: 0,
          takeaway:
            'Hessian–Vector Products run in O(1) graph passes and O(n) memory by differentiating a directional projection of the gradient rather than materializing the n×n Hessian.',
          visual: (
            <CheckQuestion
              scenario="You are running Newton–Conjugate Gradient on an n = 500,000,000 parameter model. Each inner CG iteration needs H v for a given vector v ∈ ℝⁿ, and you also inspect gradients of a batched linear layer Y = X W (X ∈ ℝ^{B×d_in}, W ∈ ℝ^{d_in×d_out})."
              prompt="Which pair correctly states (1) the asymptotic cost of computing H v via forward-over-reverse AD, and (2) the exact weight gradient ∇_W L?"
              options={[
                {
                  id: 'a',
                  label: 'O(1) gradient passes (~2–3× single grad FLOPs) & O(n) memory; ∇_W L = Xᵀ (∇_Y L)',
                  detail: 'jvp(grad(L), params, v) computes Hv without an n×n matrix; Xᵀ(∇_Y L) matches W’s shape d_in × d_out.',
                },
                {
                  id: 'b',
                  label: 'O(n) gradient passes & O(n²) memory; ∇_W L = (∇_Y L) Xᵀ',
                  detail: 'Requires computing every column of H individually and multiplying gradient by Xᵀ.',
                },
                {
                  id: 'c',
                  label: 'O(log n) gradient passes & O(n log n) memory; ∇_W L = (∇_Y L)ᵀ X',
                  detail: 'Binary-tree Hessian divide-and-conquer halves memory to n log n.',
                },
                {
                  id: 'd',
                  label: 'O(1) gradient passes & O(n) memory; ∇_W L = X (∇_Y L)ᵀ',
                  detail: 'HVP is O(1) passes, while X(∇_Y L)ᵀ maps ℝ^{B×d_in} × ℝ^{d_out×B}.',
                },
              ]}
              correctId="a"
              explanation="Pearlmutter's forward-over-reverse trick evaluates H v = JVP(∇L, params, v) in O(1) passes (~2–3× the FLOPs of one gradient) and O(n) memory—never forming the n×n Hessian (which for n = 5×10⁸ would take 10¹⁸ bytes!). For Y = XW with X ∈ ℝ^{B×d_in} and ∇_Y L ∈ ℝ^{B×d_out}, matching the shape of W (d_in × d_out) uniquely requires ∇_W L = Xᵀ (∇_Y L) (eliminating B and D, which aren't even conformable or produce the wrong shape)."
            />
          ),
          notes: (
            <>
              <p>
                Always verify matrix calculus identities using <strong>two instant checks</strong>:
              </p>
              <ul>
                <li>
                  <strong>Compute/RAM check (Pearlmutter’s trick):</strong> Differentiating the scalar dot product{' '}
                  <MathFormula tex="(\nabla \mathcal{L})^T v" /> gives <MathFormula tex="Hv" /> directly in ~2–3× the
                  cost of a single backward pass (<MathFormula tex="O(1)" /> passes, <MathFormula tex="O(n)" /> RAM).
                  Materializing <MathFormula tex="H" /> (Option B) for <MathFormula tex="n = 5 \times 10^8" /> would
                  require <MathFormula tex="2.5 \times 10^{17}" /> floats (an exabyte!).
                </li>
                <li>
                  <strong>Shape check for <MathFormula tex="Y = XW" />:</strong> Given{' '}
                  <MathFormula tex="X \in \mathbb{R}^{B \times d_{\text{in}}}" /> and{' '}
                  <MathFormula tex="\nabla_Y \mathcal{L} \in \mathbb{R}^{B \times d_{\text{out}}}" />, only{' '}
                  <MathFormula tex="X^T (\nabla_Y \mathcal{L})" /> matches <MathFormula tex="W" />’s shape{' '}
                  <MathFormula tex="(d_{\text{in}} \times B)(B \times d_{\text{out}}) = d_{\text{in}} \times d_{\text{out}}" />.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'kronecker-kfac-shampoo-soap',
      number: '8.1.3',
      title: 'Kronecker Products (A ⊗ B), K-FAC & 2024–2026 SOAP / Shampoo Optimizers',
      depth: 'sota',
      summary:
        'Derive the Kronecker mixed-product and vec(AXB) identities, see how Kronecker-Factored Approximate Curvature (K-FAC) compresses O(d⁴) Fisher matrices to O(d²), and compare 2024–2026 Shampoo and SOAP optimizers.',
      prerequisites: ['Section 8.1.1 (Matrix Calculus)', 'Chapter 4 (Spectral Theorem)', 'Chapter 7 (Kronecker & Tensor Algebra)'],
      terms: [
        'Kronecker Product (A ⊗ B)',
        'Vectorization Identity vec(AXB)',
        'Kronecker-Factored Approximate Curvature (K-FAC)',
        'Fisher Information Matrix (FIM)',
        'Shampoo Optimizer',
        'SOAP (Shampoo with Adam in Eigenbasis)',
      ],
      slides: [
        {
          id: 'kronecker-vec-identity-kfac',
          title: 'Kronecker Products (A ⊗ B), vec(AXB) & Kronecker-Factored Approximate Curvature (K-FAC)',
          subtitle:
            'How the identity vec(AXB) = (Bᵀ ⊗ A)vec(X) compresses a d² × d² Fisher Information Matrix (FIM) from O(d⁴) storage to O(d²) and O(d⁶) inversion to O(d³)',
          tag: 'Mechanisms & Trade-Offs · Kronecker',
          fragments: 3,
          takeaway:
            'Because vec(g aᵀ) = a ⊗ g, K-FAC approximates layer Fisher blocks as A ⊗ G and applies (A⁻¹ ⊗ G⁻¹) matrix-free as G⁻¹ (∇_W L) A⁻¹ in O(d³) instead of O(d⁶).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <KroneckerVecIdentitySvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Mixed-Product &amp; Inverse
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Kronecker products satisfy <MathFormula tex="(A \otimes B)(C \otimes D) = (AC) \otimes (BD)" />{' '}
                      and <MathFormula tex="(A \otimes B)^T = A^T \otimes B^T" />. Therefore{' '}
                      <MathFormula tex="(A \otimes B)^{-1} = A^{-1} \otimes B^{-1}" />, turning one{' '}
                      <MathFormula tex="O(d^6)" /> inverse into two <MathFormula tex="O(d^3)" /> inverses!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Matrix-Free vec(AXB)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Using column-stack vectorization <MathFormula tex="\operatorname{vec}(AXB) = (B^T \otimes A)\operatorname{vec}(X)" />,
                      we NEVER form <MathFormula tex="A^{-1} \otimes G^{-1}" /> explicitly: for layer{' '}
                      <MathFormula tex="y = Wa" />, multiplying by <MathFormula tex="A^{-1} \otimes G^{-1}" /> is just{' '}
                      <MathFormula tex="G^{-1} (\nabla_W \mathcal{L}) A^{-1}" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. K-FAC Fisher Factoring
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Since <MathFormula tex="\nabla_W \mathcal{L} = g a^T \implies \operatorname{vec}(\nabla_W \mathcal{L}) = a \otimes g" />,
                      assuming statistical independence between activations <MathFormula tex="a" /> and backprop
                      gradients <MathFormula tex="g" /> yields{' '}
                      <MathFormula tex="F \approx \mathbb{E}[aa^T] \otimes \mathbb{E}[gg^T] = A \otimes G" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace both halves of the SVG carefully so the Kronecker order never trips you up in an interview or
                optimizer implementation:
              </p>
              <ul>
                <li>
                  <strong>Left Panel (Block Definition &amp; Inverse):</strong> Replacing each scalar{' '}
                  <MathFormula tex="a_{ij}" /> with the scaled block <MathFormula tex="a_{ij} B" /> preserves matrix
                  products factor-by-factor. That mixed-product rule gives{' '}
                  <MathFormula tex="(A \otimes B)^{-1} = A^{-1} \otimes B^{-1}" />—turning one impossible{' '}
                  <MathFormula tex="O(d^6)" /> inverse into two manageable <MathFormula tex="O(d^3)" /> inverses!
                </li>
                <li>
                  <strong>Right Panel (Why <MathFormula tex="G" /> sits on the left and <MathFormula tex="A" /> on the right):</strong>{' '}
                  For column-vector layer <MathFormula tex="y = Wa" />, gradient <MathFormula tex="\nabla_W \mathcal{L} = g a^T" />{' '}
                  stacks column-wise as <MathFormula tex="\operatorname{vec}(ga^T) = a \otimes g" />. Plugging{' '}
                  <MathFormula tex="M = G^{-1}" /> and <MathFormula tex="N = A^{-1} = (A^{-1})^T" /> into{' '}
                  <MathFormula tex="\operatorname{vec}(MXN) = (N^T \otimes M)\operatorname{vec}(X)" /> produces{' '}
                  <MathFormula tex="G^{-1} (\nabla_W \mathcal{L}) A^{-1}" /> matrix-free!
                </li>
              </ul>
              <Callout kind="invariant" title="Spectral Property of Kronecker Products">
                If <MathFormula tex="A = Q_A \Lambda_A Q_A^T" /> and <MathFormula tex="B = Q_B \Lambda_B Q_B^T" />, then{' '}
                <MathFormula tex="A \otimes B = (Q_A \otimes Q_B)(\Lambda_A \otimes \Lambda_B)(Q_A \otimes Q_B)^T" />.
                Every eigenvalue of <MathFormula tex="A \otimes B" /> is a pairwise product{' '}
                <MathFormula tex="\lambda_i(A)\mu_j(B)" />—and any fractional matrix power{' '}
                <MathFormula tex="(A \otimes B)^{-1/4} = A^{-1/4} \otimes B^{-1/4}" /> factors cleanly too!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Optimizing Neural Networks with Kronecker-Factored Approximate Curvature',
              authors: 'Martens, J., & Grosse, R.',
              venue: 'International Conference on Machine Learning (ICML)',
              year: 2015,
            },
            {
              label: 'Matrix Differential Calculus with Applications in Statistics and Econometrics',
              authors: 'Magnus, J. R., & Neudecker, H.',
              venue: 'Wiley (3rd Edition)',
              year: 2019,
            },
          ],
        },
        {
          id: 'sota-shampoo-soap-preconditioning',
          title: '2024–2026 SOTA: From Diagonal AdamW to Shampoo & SOAP Preconditioning',
          subtitle:
            'Compare Adaptive Moment Estimation with Decoupled Weight Decay (AdamW), K-FAC, Shampoo, and Shampoo with Adam in the Preconditioner’s Eigenbasis (SOAP) on a 4096 × 4096 Large Language Model (LLM) layer',
          tag: '2024–2026 SOTA · Matrix Preconditioners',
          fragments: 0,
          takeaway:
            'Shampoo and 2024–2026 SOAP capture full-matrix Kronecker curvature using only weight gradients (no forward/backward hooks), with SOAP running diagonal AdamW inside Shampoo’s eigenbasis Q_L, Q_R.',
          visual: (
            <StateTrace
              title="Curvature Preconditioners for a 4096 × 4096 LLM Weight Matrix (d = 4096, n = 16.78M)"
              columns={['Design Dimension', 'Active Behavior', 'Architectural Shift']}
              steps={[
                {
                  label: 'AdamW (Diagonal)',
                  summary:
                    'Tracks per-parameter diagonal first & second moments m, v ∈ ℝ^{4096×4096}. Cheap O(d²) per step, but cannot adapt to rotated/correlated curvature axes.',
                  status: 'normal',
                  state: {
                    'Preconditioner Form': 'diag(v_t)^(-1/2) ⊙ m_t',
                    'Curvature State Size': '2 × d² = 33.55M floats (134 MB FP32)',
                    'Per-Step Extra Compute': 'O(d²) elementwise (memory-bound)',
                    'Extra Forward/Bwd Hooks': 'None (uses ∇_W L only)',
                    'Key Limitation': 'Diagonal assumption breaks when features correlate',
                  },
                },
                {
                  label: 'K-FAC (Fisher A ⊗ G)',
                  summary:
                    'Approximates Fisher matrix via activation covariance A = E[aaᵀ] and backprop-gradient covariance G = E[ggᵀ], applying damped G⁻¹(∇_W L)A⁻¹.',
                  status: 'normal',
                  state: {
                    'Preconditioner Form': '(G + λI)⁻¹ (∇_W L) (A + λI)⁻¹',
                    'Curvature State Size': '2 × d² = 33.55M floats (A, G + inverses)',
                    'Per-Step Extra Compute': '2× O(d³) amortized every T steps',
                    'Extra Forward/Bwd Hooks': 'Required (must intercept a and g)',
                    'Key Limitation': 'Hook complexity across Attention/MoE/FSDP layers',
                  },
                },
                {
                  label: 'Shampoo (L⁻¹/⁴ · · R⁻¹/⁴)',
                  summary:
                    'Builds left & right Kronecker accumulators directly from weight gradients: L_t = Σ (∇W)(∇W)ᵀ, R_t = Σ (∇W)ᵀ(∇W), preconditioning via L_t⁻¹/⁴ M_t R_t⁻¹/⁴ (AlgoPerf 2024 winner).',
                  status: 'ok',
                  state: {
                    'Preconditioner Form': 'L_t^(-1/4) M_t R_t^(-1/4)',
                    'Curvature State Size': '2 × d² (L_t, R_t) + momentum M_t',
                    'Per-Step Extra Compute': 'Amortized Schur/Coupled Newton root-inv O(d³)',
                    'Extra Forward/Bwd Hooks': 'None! Pure optimizer-step tensor math',
                    'Key Limitation': '−1/4 matrix roots sensitive to damping & precision',
                  },
                },
                {
                  label: 'SOAP (2024–2026 SOTA)',
                  summary:
                    'Shampoo with Adam in the Preconditioner’s Eigenbasis (Vyas et al. 2024): extracts eigenvectors L = Q_L Λ_L Q_Lᵀ, R = Q_R Λ_R Q_Rᵀ via QR/eigh, rotates grad into Q_Lᵀ (∇W) Q_R, and runs AdamW there!',
                  status: 'ok',
                  state: {
                    'Preconditioner Form': 'Q_L · AdamW(Q_Lᵀ G Q_R) · Q_Rᵀ',
                    'Curvature State Size': 'Q_L, Q_R, L, R (4×d²) + Adam m, v',
                    'Per-Step Extra Compute': '2× matmul Q_Lᵀ G Q_R; QR/eigh every ~100 steps',
                    'Extra Forward/Bwd Hooks': 'None! Works on arbitrary 2D/ND tensors',
                    'Key Limitation': 'Extra eigenbasis rotation overhead vs. AdamW (~10%)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why did <strong>SOAP</strong> (and distributed variants like <strong>Muon</strong> using Newton–Schulz
                orthogonalization) emerge as 2024–2026 SOTA for pre-training Large Language Models (LLMs)?
              </p>
              <ul>
                <li>
                  <strong>Connection to K-FAC &amp; Adagrad:</strong> Vyas et al. (2024) proved that ideal Shampoo with
                  coupled root-inverses is equivalent to running <em>Adagrad in the Kronecker eigenbasis</em>{' '}
                  <MathFormula tex="(Q_L \otimes Q_R)" />—and swapping Adagrad’s unbounded sum for{' '}
                  <strong>AdamW’s exponential moving averages</strong> inside that rotated basis fixes Shampoo’s
                  hyperparameter sensitivity and yields 30–40% fewer tokens/steps to target validation loss!
                </li>
                <li>
                  <strong>Staff Distributed Systems Trick:</strong> Computing eigendecompositions or{' '}
                  Orthogonal–Upper-Triangular (QR) power iterations on <MathFormula tex="4096 \times 4096" /> blocks
                  is amortized every 50–200 steps and sharded across Data-Parallel ranks so each GPU preconditions a
                  subset of layers in parallel.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Shampoo: Preconditioned Stochastic Tensor Optimization',
              authors: 'Gupta, V., Koren, T., & Singer, Y.',
              venue: 'International Conference on Machine Learning (ICML)',
              year: 2018,
            },
            {
              label: 'SOAP: Improving and Stabilizing Shampoo using Adam',
              authors: 'Vyas, N., Morwani, D., Zhao, R., Kwun, M., Shapira, I., Brandfonbrener, D., Janson, L., & Kakade, S.',
              venue: 'International Conference on Learning Representations (ICLR)',
              year: 2025,
            },
          ],
        },
        {
          id: 'check-kronecker-soap',
          title: 'Diagnostic Check: Kronecker vec(AXB) & SOAP Eigenbasis Preconditioning',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.3',
          fragments: 0,
          takeaway:
            'vec(AXB) = (Bᵀ ⊗ A)vec(X) turns O(d⁴)-sized Kronecker linear solves into O(d³) matrix multiplications, which SOAP further improves by running AdamW in the Kronecker eigenbasis (Q_L, Q_R).',
          visual: (
            <CheckQuestion
              scenario="A Transformer linear layer y = W a (W ∈ ℝ^{2048×2048}) has gradient G_W = ∇_W L ∈ ℝ^{2048×2048}. You have precomputed symmetric Kronecker factors A, G ∈ ℝ^{2048×2048} (K-FAC) or their eigenbases Q_A, Q_G (SOAP)."
              prompt="How do you apply (A⁻¹ ⊗ G⁻¹) vec(G_W) without forming a 2048² × 2048² matrix, and how does SOAP improve on raw Shampoo?"
              options={[
                {
                  id: 'a',
                  label: 'Compute A⁻¹ G_W G⁻¹; SOAP runs Newton-CG inside the activation hook buffer',
                  detail: 'Swaps left and right factors and requires forward/backward activation hooks.',
                },
                {
                  id: 'b',
                  label: 'Compute G⁻¹ G_W A⁻¹ via vec(MXN) = (Nᵀ ⊗ M)vec(X); SOAP runs AdamW inside the Kronecker eigenbasis Q_Gᵀ G_W Q_A',
                  detail: 'Never materializes d²×d²; combines Shampoo’s rotated curvature axes with Adam’s EMA coordinate adaptation.',
                },
                {
                  id: 'c',
                  label: 'Compute (A⁻¹ + G⁻¹) ⊙ G_W; SOAP uses diagonal AdamW without any matrix rotations',
                  detail: 'Replaces Kronecker product with elementwise addition and drops orthogonal transforms.',
                },
                {
                  id: 'd',
                  label: 'Materialize (A ⊗ G) in BF16 and invert it with Cholesky every step',
                  detail: '2048² × 2048² in BF16 takes 35 TB of VRAM, which fits on a single H100.',
                },
              ]}
              correctId="b"
              explanation="Because vec(g aᵀ) = a ⊗ g, the K-FAC Fisher block is A ⊗ G, and by vec(M X N) = (Nᵀ ⊗ M)vec(X), (A⁻¹ ⊗ G⁻¹)vec(G_W) = vec(G⁻¹ G_W A⁻¹) — just two 2048×2048 matrix multiplications! SOAP builds on Shampoo by periodically extracting the eigenbases Q_L, Q_R of the gradient outer-product accumulators, rotating the gradient into that eigenbasis (Q_Lᵀ G_W Q_R), running standard AdamW there, and rotating back."
            />
          ),
          notes: (
            <>
              <p>
                Use this quick check to verify both the Kronecker factor placement and SOAP’s eigenbasis insight:
              </p>
              <ul>
                <li>
                  <strong>Option B (correct):</strong> For column-vector <MathFormula tex="y = Wa" />, gradient{' '}
                  <MathFormula tex="G_W = g a^T" /> puts output gradient <MathFormula tex="g" /> on the left and input
                  activation <MathFormula tex="a" /> on the right, so{' '}
                  <MathFormula tex="\operatorname{vec}(G_W) = a \otimes g" />. Applying{' '}
                  <MathFormula tex="(A^{-1} \otimes G^{-1})\operatorname{vec}(G_W) = \operatorname{vec}(G^{-1} G_W A^{-1})" />{' '}
                  takes just two <MathFormula tex="2048\times 2048" /> matrix multiplications instead of a 35 TB matrix!
                </li>
                <li>
                  <strong>How SOAP connects:</strong> Periodically rotating gradients into Shampoo’s Kronecker
                  eigenbasis <MathFormula tex="Q_G^T G_W Q_A" /> lets standard AdamW adapt per-coordinate step sizes
                  along the true curvature axes with no forward/backward hooks.
                </li>
                <li>
                  <strong>Why A, C, D fail:</strong> Option A flips left/right factors; Option C ignores rotated
                  curvature axes; Option D tries to store <MathFormula tex="2048^4 \times 2\text{ B} \approx 35\text{ TB}" />.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
