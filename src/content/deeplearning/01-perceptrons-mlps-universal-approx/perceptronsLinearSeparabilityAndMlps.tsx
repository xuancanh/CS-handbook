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

const MLP_AUTODIFF_CODE = `def mlp_forward_backward(x, y_true, W1, b1, W2, b2):
    # Shapes: x (2,), W1 (2, 2), b1 (2,), W2 (1, 2), b2 (1,)
    # 1. Forward pass: affine -> ReLU -> affine -> MSE loss
    z1 = W1 @ x + b1                 # pre-activation: [2.0, -2.0]
    h1 = np.maximum(0.0, z1)         # ReLU mask:      [2.0,  0.0]
    y_hat = (W2 @ h1 + b2)[0]        # scalar output:   0.5
    loss = 0.5 * (y_hat - y_true) ** 2

    # 2. Backward pass (reverse-mode chain rule)
    d_yhat = y_hat - y_true          # -0.5
    d_W2 = d_yhat * h1[None, :]      # [-1.0, 0.0]
    d_b2 = np.array([d_yhat])        # [-0.5]

    # 3. Backpropagate through ReLU gate 1{z1 > 0}
    d_h1 = W2[0] * d_yhat            # [-0.25, -0.75]
    d_z1 = d_h1 * (z1 > 0).astype(float)  # [-0.25, 0.0] (unit 2 gated!)
    d_W1 = np.outer(d_z1, x)         # [[-0.25, 0.25], [0.0, 0.0]]
    d_b1 = d_z1                      # [-0.25, 0.0]
    return loss, d_W1, d_b1, d_W2, d_b2`;

function PerceptronHyperplaneSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Linear perceptron hyperplane separating positive and negative half-spaces with normal weight vector w and margin gamma"
    >
      <defs>
        <marker id="dl01-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dl01-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Half-space geometry */}
      <rect x="14" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Separating Hyperplane: wᵀx + b = 0
      </text>

      {/* Shaded positive half-space */}
      <polygon points="150,42 384,42 384,174 282,174" fill="var(--ok-soft)" opacity="0.65" />
      <polygon points="32,42 150,42 282,174 32,174" fill="var(--danger-soft)" opacity="0.45" />

      {/* Hyperplane line */}
      <line x1="150" y1="42" x2="282" y2="174" stroke="var(--text)" strokeWidth="2.2" />

      {/* Normal vector w perpendicular to hyperplane */}
      <line x1="216" y1="108" x2="274" y2="50" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#dl01-arr-acc)" />
      <text x="282" y="54" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Normal w
      </text>

      {/* Sample points */}
      <circle cx="318" cy="74" r="5.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.4" />
      <text x="328" y="78" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        +1 (wᵀx+b &gt; 0)
      </text>
      <circle cx="340" cy="126" r="5.5" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.4" />

      <circle cx="106" cy="96" r="5.5" fill="var(--danger)" stroke="var(--bg-elevated)" strokeWidth="1.4" />
      <text x="42" y="84" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        −1 (wᵀx+b &lt; 0)
      </text>
      <circle cx="146" cy="146" r="5.5" fill="var(--danger)" stroke="var(--bg-elevated)" strokeWidth="1.4" />

      {/* Margin annotation */}
      <line x1="216" y1="108" x2="246" y2="138" stroke="var(--text-muted)" strokeWidth="1" strokeDasharray="3 2" />
      <text x="208" y="182" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Signed distance from hyperplane = (wᵀx + b) / ‖w‖₂
      </text>

      {/* Right: Logical AND Gate Worked Example */}
      <rect x="418" y="10" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="31" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. Hand-Traceable AND Gate (w = [1, 1]ᵀ, b = −1.5)
      </text>

      {/* Grid for (0,0), (0,1), (1,0), (1,1) */}
      <line x1="478" y1="158" x2="624" y2="158" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="494" y1="54" x2="494" y2="172" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="630" y="162" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₁</text>
      <text x="484" y="54" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">x₂</text>

      {/* Line x1 + x2 = 1.5 -> (0.5, 1) to (1, 0.5) extended: (0.2, 1.3) to (1.3, 0.2) */}
      <line x1="510" y1="52" x2="610" y2="152" stroke="var(--accent)" strokeWidth="2.1" strokeDasharray="5 3" />

      {/* Points: (0,0) at (494,158), (1,0) at (584,158), (0,1) at (494,68), (1,1) at (584,68) */}
      <circle cx="494" cy="158" r="5" fill="var(--danger)" />
      <text x="460" y="152" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">(0,0):0</text>

      <circle cx="584" cy="158" r="5" fill="var(--danger)" />
      <text x="584" y="175" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">(1,0):0</text>

      <circle cx="494" cy="68" r="5" fill="var(--danger)" />
      <text x="454" y="72" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">(0,1):0</text>

      <circle cx="584" cy="68" r="6" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.4" />
      <text x="596" y="71" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">(1,1):1</text>

      {/* Summary box */}
      <rect x="648" y="50" width="144" height="122" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="660" y="70" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        z = x₁ + x₂ − 1.5
      </text>
      <text x="660" y="90" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--danger)">
        (0,0) → z = −1.5 (0)
      </text>
      <text x="660" y="108" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--danger)">
        (0,1) → z = −0.5 (0)
      </text>
      <text x="660" y="126" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--danger)">
        (1,0) → z = −0.5 (0)
      </text>
      <text x="660" y="144" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        (1,1) → z = +0.5 (1)
      </text>
      <text x="660" y="162" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        γ = 0.5 / √2 ≈ 0.354
      </text>
    </svg>
  );
}

function XorConvexHullSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="XOR convex hulls intersecting at (0.5, 0.5) showing linear inseparability vs 2-layer ReLU MLP feature folding"
    >
      {/* Left: Convex Hull Intersection */}
      <rect x="14" y="10" width="388" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="11" fontWeight="700" fill="var(--danger)">
        A. XOR Convex Hulls Intersect at (0.5, 0.5)
      </text>

      {/* Axes */}
      <line x1="88" y1="154" x2="258" y2="154" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="104" y1="48" x2="104" y2="168" stroke="var(--border-strong)" strokeWidth="1.2" />

      {/* Diagonals = 1D convex hulls of class 0 and class 1 */}
      <line x1="104" y1="154" x2="214" y2="54" stroke="var(--danger)" strokeWidth="2.4" />
      <line x1="104" y1="54" x2="214" y2="154" stroke="var(--ok)" strokeWidth="2.4" />

      {/* Intersection point */}
      <circle cx="159" cy="104" r="6" fill="var(--warn)" stroke="var(--bg-elevated)" strokeWidth="1.5" />
      <text x="234" y="96" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Conv(C₀) ∩ Conv(C₁)
      </text>
      <text x="234" y="112" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        = &#123;(0.5, 0.5)&#125; ≠ ∅
      </text>
      <text x="234" y="130" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        No hyperplane separates!
      </text>

      {/* 4 corners */}
      <circle cx="104" cy="154" r="5" fill="var(--danger)" />
      <circle cx="214" cy="54" r="5" fill="var(--danger)" />
      <circle cx="104" cy="54" r="5" fill="var(--ok)" />
      <circle cx="214" cy="154" r="5" fill="var(--ok)" />

      <text x="86" y="166" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--danger)">(0,0):0</text>
      <text x="220" y="56" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--danger)">(1,1):0</text>
      <text x="86" y="50" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">(0,1):1</text>
      <text x="220" y="164" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">(1,0):1</text>

      {/* Right: 2-Layer ReLU Fold */}
      <rect x="418" y="10" width="388" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="31" fontSize="11" fontWeight="700" fill="var(--ok)">
        B. 2-Layer ReLU Feature Map (h₁, h₂) Separates XOR
      </text>

      <line x1="464" y1="148" x2="646" y2="148" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="480" y1="48" x2="480" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="652" y="151" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">h₁</text>
      <text x="470" y="54" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">h₂</text>

      {/* Mapped points: (0,0)->(480,148), (1,0)->(550,148), (2,1)->(620,78) */}
      <line x1="482" y1="158" x2="638" y2="96" stroke="var(--ok)" strokeWidth="2" strokeDasharray="5 3" />

      <circle cx="480" cy="148" r="5.5" fill="var(--danger)" />
      <text x="480" y="172" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">(0,0)→(0,0)</text>

      <circle cx="550" cy="148" r="6" fill="var(--ok)" stroke="var(--bg-elevated)" strokeWidth="1.4" />
      <text x="556" y="136" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">(0,1),(1,0)→(1,0)</text>

      <circle cx="620" cy="78" r="5.5" fill="var(--danger)" />
      <text x="620" y="66" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">(1,1)→(2,1)</text>

      <rect x="664" y="48" width="128" height="122" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="676" y="68" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        h₁ = ReLU(x₁+x₂)
      </text>
      <text x="676" y="86" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        h₂ = ReLU(x₁+x₂−1)
      </text>
      <text x="676" y="108" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ŷ = h₁ − 2h₂
      </text>
      <text x="676" y="128" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        (0,0) ⇒ 0 − 0 = 0
      </text>
      <text x="676" y="144" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        (0,1) ⇒ 1 − 0 = 1
      </text>
      <text x="676" y="160" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        (1,1) ⇒ 2 − 2 = 0
      </text>
    </svg>
  );
}

function ActivationCurvesAndPolytopeSvg() {
  // Draw ReLU, GELU, SiLU on [-3, 3] and 3-hyperplane Zaslavsky arrangement
  const mapZ = (z: number) => 200 + (z / 3) * 145;
  const mapV = (v: number) => 152 - (v / 2.6) * 98;

  const reluPts: string[] = [];
  const geluPts: string[] = [];
  const siluPts: string[] = [];
  const c = Math.sqrt(2 / Math.PI);

  for (let z = -3; z <= 3.01; z += 0.1) {
    const relu = z > 0 ? z : 0;
    const silu = z / (1 + Math.exp(-z));
    const gelu = 0.5 * z * (1 + Math.tanh(c * (z + 0.044715 * z * z * z)));
    reluPts.push(`${mapZ(z).toFixed(1)},${mapV(relu).toFixed(1)}`);
    geluPts.push(`${mapZ(z).toFixed(1)},${mapV(gelu).toFixed(1)}`);
    siluPts.push(`${mapZ(z).toFixed(1)},${mapV(silu).toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 820 200"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of ReLU, GELU, and SiLU activations on left and 3-hyperplane Zaslavsky 7-region convex partition in 2D on right"
    >
      {/* Left: Activation Curves */}
      <rect x="14" y="10" width="388" height="180" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Activation Curves: ReLU vs. GELU vs. SiLU
      </text>

      <line x1="48" y1="152" x2="364" y2="152" stroke="var(--border-strong)" strokeWidth="1.1" />
      <line x1="200" y1="44" x2="200" y2="174" stroke="var(--border-strong)" strokeWidth="1.1" />

      <polyline fill="none" stroke="var(--danger)" strokeWidth="2" points={reluPts.join(' ')} />
      <polyline fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 2" points={geluPts.join(' ')} />
      <polyline fill="none" stroke="var(--ok)" strokeWidth="2" points={siluPts.join(' ')} />

      <text x="50" y="60" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        — ReLU: max(0, z)
      </text>
      <text x="50" y="76" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        --- GELU: z·Φ(z)
      </text>
      <text x="50" y="92" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        — SiLU: z·σ(z)
      </text>

      <text x="200" y="182" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        GELU/SiLU dip slightly below 0 on (−∞, 0), preserving smooth C^∞ gradients
      </text>

      {/* Right: Zaslavsky 7-Region Convex Polytope Partition */}
      <rect x="418" y="10" width="388" height="180" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="434" y="31" fontSize="11" fontWeight="700" fill="var(--purple)">
        B. Zaslavsky Arrangement: m = 3 Lines in ℝ² → 7 Regions
      </text>

      {/* Bounded triangle in center + 3 intersecting lines */}
      <polygon points="560,72 624,142 496,142" fill="var(--purple-soft)" stroke="none" />
      <line x1="452" y1="142" x2="668" y2="142" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="472" y1="168" x2="582" y2="48" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="648" y1="168" x2="538" y2="48" stroke="var(--danger)" strokeWidth="1.8" />

      {/* 7 region labels */}
      <text x="560" y="122" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">R₁(+++)</text>
      <text x="560" y="58" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">R₂(+−−)</text>
      <text x="478" y="96" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">R₃(++−)</text>
      <text x="642" y="96" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">R₄(+−+)</text>
      <text x="458" y="160" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">R₅(−+−)</text>
      <text x="560" y="164" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">R₆(−++)</text>
      <text x="662" y="160" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">R₇(−−+)</text>

      <rect x="684" y="52" width="108" height="118" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="696" y="72" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Max Regions:
      </text>
      <text x="696" y="90" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--purple)">
        C(3,0) = 1
      </text>
      <text x="696" y="106" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--purple)">
        + C(3,1) = 3
      </text>
      <text x="696" y="122" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--purple)">
        + C(3,2) = 3
      </text>
      <text x="696" y="142" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Total = 7 &lt; 2³
      </text>
      <text x="696" y="158" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (−−−) unreachable
      </text>
    </svg>
  );
}

export const perceptronsAndMlpArchitecturesTopic: Topic = {
  id: 'perceptrons-linear-separability-and-mlp-architectures',
  number: '1.1',
  title: 'Perceptrons, Linear Separability, Nonlinear Activations & MLP Mechanics',
  summary:
    'Derive hyperplane geometry, the XOR linear-separability impossibility proof, Rosenblatt’s convergence theorem, piecewise-linear ReLU polytopes, GELU/SiLU/SwiGLU nonlinearities, and exact forward/backward MLP autodiff.',
  status: 'ready',
  sections: [
    {
      id: 'perceptrons-xor-and-rosenblatt-convergence',
      number: '1.1.1',
      title: 'Perceptrons, Linear Separability, XOR Failure & Convergence Theorem',
      depth: 'concept',
      summary:
        'Build single-neuron half-space geometry from dot products, prove why XOR cannot be solved by a single hyperplane, prove Novikoff’s Perceptron Convergence Theorem, and rescue XOR with a 2-layer ReLU MLP.',
      terms: [
        'Perceptron',
        'Separating Hyperplane',
        'Geometric Margin',
        'Linear Separability',
        'Convex Hull',
        'Rosenblatt–Novikoff Convergence Theorem',
        'Multi-Layer Perceptron (MLP)',
      ],
      slides: [
        {
          id: 'perceptron-hyperplane-anatomy',
          title: 'First Principles: The Perceptron as a Half-Space Classifier',
          subtitle: 'Stage 1 · Dot products, bias shifts, geometric margin, and hand-traceable logic gates',
          tag: 'Concept · First Principles',
          fragments: 2,
          takeaway:
            'A single perceptron computes 1{wᵀx + b ≥ 0}, partitioning ℝᵈ along the hyperplane wᵀx + b = 0 whose orientation is set by w and offset by b.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PerceptronHyperplaneSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Dot Product &amp; Signed Distance
                    </div>
                    <MathFormula
                      tex="\hat{y}(\mathbf{x}) = \mathbf{1}\{\mathbf{w}^T \mathbf{x} + b \ge 0\}, \quad \text{dist}(\mathbf{x}, \mathcal{H}) = \frac{|\mathbf{w}^T \mathbf{x} + b|}{\|\mathbf{w}\|_2}"
                      display
                    />
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The weight vector <MathFormula tex="\mathbf{w} \in \mathbb{R}^d" /> is orthogonal to the
                      decision hyperplane <MathFormula tex="\mathcal{H} = \{\mathbf{x} : \mathbf{w}^T\mathbf{x} + b = 0\}" />,
                      while scalar bias <MathFormula tex="b \in \mathbb{R}" /> translates <MathFormula tex="\mathcal{H}" />{' '}
                      by <MathFormula tex="-b / \|\mathbf{w}\|_2" /> along <MathFormula tex="\mathbf{w}" />.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Linearly Separable Logic Gates (AND &amp; OR)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <div>
                        <strong>AND gate:</strong> <MathFormula tex="\mathbf{w} = [1, 1]^T,\ b = -1.5" /> gives{' '}
                        <MathFormula tex="z \in \{-1.5, -0.5, -0.5, +0.5\}" />, separating <MathFormula tex="(1,1)" /> cleanly.
                      </div>
                      <div>
                        <strong>OR gate:</strong> <MathFormula tex="\mathbf{w} = [1, 1]^T,\ b = -0.5" /> gives{' '}
                        <MathFormula tex="z \in \{-0.5, +0.5, +0.5, +1.5\}" />, separating <MathFormula tex="(0,0)" /> from the rest.
                      </div>
                      <div>
                        <strong>Geometric Margin <MathFormula tex="\gamma" />:</strong>{' '}
                        <MathFormula tex="\gamma = \min_i \frac{y_i (\mathbf{w}^T \mathbf{x}_i + b)}{\|\mathbf{w}\|_2}" />{' '}
                        for labels <MathFormula tex="y_i \in \{-1, +1\}" />.
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Introduced by Frank Rosenblatt (1958) as a computational model of a biological neuron, the{' '}
                <strong>Perceptron</strong> is the fundamental linear threshold unit. Before any hidden layers or
                smooth activations enter the picture, every dense neural network layer is just a bank of dot
                products <MathFormula tex="\mathbf{w}_j^T \mathbf{x} + b_j" /> measuring how strongly an input vector{' '}
                <MathFormula tex="\mathbf{x}" /> aligns with each neuron&apos;s normal vector <MathFormula tex="\mathbf{w}_j" />.
              </p>
              <p>
                Notice the scale invariance of the decision boundary: multiplying <MathFormula tex="(\mathbf{w}, b)" /> by
                any positive constant <MathFormula tex="c > 0" /> leaves the hyperplane{' '}
                <MathFormula tex="\mathbf{w}^T\mathbf{x} + b = 0" /> unchanged. That is why the true geometric margin{' '}
                <MathFormula tex="\gamma" /> always normalizes by <MathFormula tex="\|\mathbf{w}\|_2" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain',
              authors: 'F. Rosenblatt',
              venue: 'Psychological Review 65(6)',
              year: 1958,
            },
          ],
        },
        {
          id: 'xor-impossibility-proof',
          title: 'Formal Impossibility: Why Single Perceptrons Fail XOR',
          subtitle: 'Stage 2 · Algebraic contradiction & Convex Hull Disjointness Theorem (Minsky & Papert, 1969)',
          tag: 'Theory · Impossibility Proof',
          fragments: 1,
          takeaway:
            'Two finite point sets in ℝᵈ are linearly separable if and only if their convex hulls are disjoint; XOR fails because Conv({(0,0),(1,1)}) intersects Conv({(0,1),(1,0)}) at (0.5, 0.5).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <XorConvexHullSvg />
              <Fragment index={1}>
                <Derivation
                  title="Algebraic & Convex-Hull Proof of XOR Inseparability"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Assume a separating hyperplane exists',
                      tex: 'w_1 x_1 + w_2 x_2 + b < 0 \\text{ on } (0,0),(1,1), \\quad w_1 x_1 + w_2 x_2 + b > 0 \\text{ on } (0,1),(1,0)',
                      note: 'Any single perceptron separating XOR must satisfy these four strict linear inequalities simultaneously.',
                    },
                    {
                      label: 'Evaluate the four corners',
                      tex: '\\text{(i) } b < 0, \\quad \\text{(ii) } w_1 + w_2 + b < 0, \\quad \\text{(iii) } w_2 + b > 0, \\quad \\text{(iv) } w_1 + b > 0',
                      note: 'Plug in (0,0), (1,1) for class 0 and (0,1), (1,0) for class 1.',
                    },
                    {
                      label: 'Add opposite diagonal pairs',
                      tex: '\\text{(i)+(ii)}: w_1 + w_2 + 2b < 0 \\quad \\text{vs.} \\quad \\text{(iii)+(iv)}: w_1 + w_2 + 2b > 0',
                      note: 'Contradiction! The exact same quantity w₁ + w₂ + 2b cannot be both strictly negative and strictly positive.',
                    },
                    {
                      label: 'Geometric Convex-Hull Equivalence',
                      tex: '\\tfrac{1}{2}(0,0) + \\tfrac{1}{2}(1,1) = (0.5, 0.5) = \\tfrac{1}{2}(0,1) + \\tfrac{1}{2}(1,0) \\in \\mathrm{Conv}(C_0) \\cap \\mathrm{Conv}(C_1)',
                      note: 'By the Separating Hyperplane Theorem, disjointness of convex hulls is necessary and sufficient for linear separability.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Marvin Minsky and Seymour Papert&apos;s 1969 monograph <em>Perceptrons</em> proved rigorously that
                single-layer threshold units cannot compute non-linearly-separable predicates such as parity (`XOR`) or
                topological connectedness.
              </p>
              <p>
                The deeper geometric reason is the <strong>Hyperplane Separation Theorem</strong>: for any linear
                functional <MathFormula tex="f(\mathbf{x}) = \mathbf{w}^T\mathbf{x} + b" />, if{' '}
                <MathFormula tex="f(\mathbf{a}) < 0" /> and <MathFormula tex="f(\mathbf{b}) < 0" />, then by affinity{' '}
                <MathFormula tex="f(\lambda\mathbf{a} + (1-\lambda)\mathbf{b}) < 0" /> for all{' '}
                <MathFormula tex="\lambda \in [0, 1]" />. Hence each half-space contains the entire convex hull of its
                class—making overlap at <MathFormula tex="(0.5, 0.5)" /> fatal for a 1-layer classifier.
              </p>
            </>
          ),
          references: [
            {
              label: 'Perceptrons: An Introduction to Computational Geometry',
              authors: 'M. Minsky & S. Papert',
              venue: 'MIT Press',
              year: 1969,
            },
          ],
        },
        {
          id: 'rosenblatt-convergence-theorem',
          title: 'Rosenblatt–Novikoff Perceptron Convergence Theorem',
          subtitle: 'Stage 2 & 3 · Exact mistake-bound proof k ≤ (R/γ)² for linearly separable data',
          tag: 'Theory · Convergence Proof',
          fragments: 2,
          takeaway:
            'If data within radius R is separable by unit vector w* with margin γ > 0, Rosenblatt’s mistake-driven update w ← w + yᵢxᵢ terminates in at most (R/γ)² mistakes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Novikoff (1962) Mistake-Bound Proof (Homogeneous Case b = 0, w₀ = 0)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Assumptions & Update Rule',
                    tex: '\\|\mathbf{x}_i\\|_2 \\le R, \\quad \\|\\mathbf{w}^*\\|_2 = 1, \\quad y_i(\\mathbf{w}^{*T}\\mathbf{x}_i) \\ge \\gamma > 0; \\qquad \\text{On mistake } y_i(\\mathbf{w}_k^T\\mathbf{x}_i) \\le 0:\\ \\mathbf{w}_{k+1} = \\mathbf{w}_k + y_i\\mathbf{x}_i',
                    note: 'Note: bias b can be absorbed by appending 1 to x (raising radius to √(R² + 1)).',
                  },
                  {
                    label: 'Lower bound on alignment with w*',
                    tex: '\\mathbf{w}_{k+1}^T \\mathbf{w}^* = \\mathbf{w}_k^T \\mathbf{w}^* + y_i(\\mathbf{w}^{*T}\\mathbf{x}_i) \\ge \\mathbf{w}_k^T \\mathbf{w}^* + \\gamma \\implies \\mathbf{w}_k^T \\mathbf{w}^* \\ge k\\gamma',
                    note: 'Every mistake strictly pushes w_k forward along the oracle separator w* by at least γ.',
                  },
                  {
                    label: 'Upper bound on squared weight norm',
                    tex: '\\|\\mathbf{w}_{k+1}\\|_2^2 = \\|\\mathbf{w}_k\\|_2^2 + 2 y_i(\\mathbf{w}_k^T\\mathbf{x}_i) + \\|\\mathbf{x}_i\\|_2^2 \\le \\|\\mathbf{w}_k\\|_2^2 + R^2 \\implies \\|\\mathbf{w}_k\\|_2^2 \\le k R^2',
                    note: 'The cross term 2yᵢ(w_kᵀxᵢ) ≤ 0 precisely because a mistake occurred!',
                  },
                  {
                    label: 'Combine via Cauchy–Schwarz',
                    tex: 'k\\gamma \\le \\mathbf{w}_k^T \\mathbf{w}^* \\le \\|\\mathbf{w}_k\\|_2 \\|\\mathbf{w}^*\\|_2 \\le \\sqrt{k}\\,R \\implies k \\le \\left(\\frac{R}{\\gamma}\\right)^2',
                    note: 'Mistake count is independent of ambient dimension d and depends only on the radius-to-margin ratio R/γ!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Worked Mistake Trace (R² = 2, γ = 1/√2)
                    </div>
                    <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Start: w₀ = [0, 0]ᵀ<br />
                      Sample (+1): x = [1, 1]ᵀ → w₀ᵀx = 0 ≤ 0 (mistake #1)<br />
                      Update: w₁ = [0,0] + (+1)[1,1] = [1, 1]ᵀ<br />
                      Sample (−1): x = [−1, 0]ᵀ → (−1)([1,1]ᵀ[−1,0]) = +1 &gt; 0 (OK!)
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="pitfall" title="When γ → 0 or Data Is Not Separable">
                    If data is non-separable (e.g., XOR or label noise), <MathFormula tex="\gamma" /> does not exist
                    and Rosenblatt&apos;s algorithm cycles indefinitely—motivating smooth differentiable losses (hinge /
                    cross-entropy) and multi-layer architectures.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Novikoff&apos;s 1962 theorem is one of the cleanest proofs in statistical learning theory. Remarkable
                property: the bound <MathFormula tex="k \le (R/\gamma)^2" /> has <strong>no explicit dependence on dimension</strong>{' '}
                <MathFormula tex="d" />. Even in infinite-dimensional Hilbert spaces (the foundation of kernel methods),
                a large margin guarantees fast finite termination.
              </p>
            </>
          ),
          references: [
            {
              label: 'On Convergence Proofs on Perceptrons',
              authors: 'A. B. J. Novikoff',
              venue: 'Symposium on the Mathematical Theory of Automata, Polytechnic Institute of Brooklyn',
              year: 1962,
            },
          ],
        },
        {
          id: 'hidden-layer-xor-rescue',
          title: 'Rescuing XOR: Feature-Space Folding with a 2-Layer ReLU MLP',
          subtitle: 'Stage 1 & 3 · Exact integer-weight 2-unit ReLU network mapping (0,0),(1,1) vs. (0,1),(1,0)',
          tag: 'Mechanism · Feature Folding',
          fragments: 2,
          takeaway:
            'A hidden layer applies a nonlinear coordinate fold: h₁ = ReLU(x₁+x₂) and h₂ = ReLU(x₁+x₂−1) map the 4 XOR corners onto non-collinear points separable by ŷ = h₁ − 2h₂.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Exact 2-Layer ReLU Forward Trace on All Four XOR Corners"
                columns={['Variable / Tensor', 'Numeric Value', 'Role']}
                steps={[
                  {
                    label: 'Input (0, 0) → y=0',
                    status: 'normal',
                    summary: 'Neither hidden unit fires: z₁ = [0, −1]ᵀ ⇒ h = [0, 0]ᵀ ⇒ ŷ = 0.',
                    state: {
                      'x = [x₁, x₂]ᵀ': '[0, 0]ᵀ',
                      'z⁽¹⁾ = W⁽¹⁾x + b⁽¹⁾': '[0, −1]ᵀ',
                      'h⁽¹⁾ = ReLU(z⁽¹⁾)': '[0, 0]ᵀ',
                      'ŷ = h₁ − 2h₂': '0 − 2(0) = 0',
                    },
                  },
                  {
                    label: 'Input (0, 1) → y=1',
                    status: 'ok',
                    summary: 'Unit 1 turns ON (h₁ = 1) while Unit 2 stays OFF (h₂ = 0), yielding ŷ = 1.',
                    state: {
                      'x = [x₁, x₂]ᵀ': '[0, 1]ᵀ',
                      'z⁽¹⁾ = W⁽¹⁾x + b⁽¹⁾': '[1, 0]ᵀ',
                      'h⁽¹⁾ = ReLU(z⁽¹⁾)': '[1, 0]ᵀ',
                      'ŷ = h₁ − 2h₂': '1 − 2(0) = 1',
                    },
                  },
                  {
                    label: 'Input (1, 0) → y=1',
                    status: 'ok',
                    summary: 'Symmetrically merges onto the exact same hidden point h = [1, 0]ᵀ ⇒ ŷ = 1.',
                    state: {
                      'x = [x₁, x₂]ᵀ': '[1, 0]ᵀ',
                      'z⁽¹⁾ = W⁽¹⁾x + b⁽¹⁾': '[1, 0]ᵀ',
                      'h⁽¹⁾ = ReLU(z⁽¹⁾)': '[1, 0]ᵀ',
                      'ŷ = h₁ − 2h₂': '1 − 2(0) = 1',
                    },
                  },
                  {
                    label: 'Input (1, 1) → y=0',
                    status: 'ok',
                    summary: 'Unit 2 activates (h₂ = 1) and subtracts 2·h₂ = 2 from h₁ = 2, folding output back to 0!',
                    state: {
                      'x = [x₁, x₂]ᵀ': '[1, 1]ᵀ',
                      'z⁽¹⁾ = W⁽¹⁾x + b⁽¹⁾': '[2, 1]ᵀ',
                      'h⁽¹⁾ = ReLU(z⁽¹⁾)': '[2, 1]ᵀ',
                      'ŷ = h₁ − 2h₂': '2 − 2(1) = 0',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Exact Matrices (Zero Bias on Readout)
                    </div>
                    <MathFormula
                      tex="W^{(1)} = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix},\ \mathbf{b}^{(1)} = \begin{bmatrix} 0 \\ -1 \end{bmatrix},\ W^{(2)} = \begin{bmatrix} 1 & -2 \end{bmatrix}"
                      display
                    />
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="invariant" title="Topological Meaning of Hidden Layers">
                    Without ReLU, <MathFormula tex="W^{(2)}W^{(1)}\mathbf{x}" /> collapses back to a single line.
                    With ReLU, <MathFormula tex="h_2 = 0" /> on <MathFormula tex="x_1+x_2 \le 1" /> bends the plane at
                    the crease <MathFormula tex="x_1 + x_2 = 1" />, folding <MathFormula tex="(1,1)" /> back alongside{' '}
                    <MathFormula tex="(0,0)" />!
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how the two symmetric positive points <MathFormula tex="(0,1)" /> and <MathFormula tex="(1,0)" />{' '}
                both map to the exact same hidden representation <MathFormula tex="\mathbf{h}^{(1)} = [1, 0]^T" />.
                Meanwhile <MathFormula tex="(0,0) \mapsto [0,0]^T" /> and <MathFormula tex="(1,1) \mapsto [2,1]^T" />.
                In <MathFormula tex="(h_1, h_2)" /> coordinates, <MathFormula tex="[1,0]^T" /> is no longer inside the
                convex hull of <MathFormula tex="[0,0]^T" /> and <MathFormula tex="[2,1]^T" /> (which is the segment{' '}
                <MathFormula tex="h_2 = \tfrac{1}{2}h_1" />)!
              </p>
            </>
          ),
        },
        {
          id: 'check-perceptron-novikoff-xor',
          title: 'Diagnostic Check: Margin Bounds & Linear Separability',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.1',
          fragments: 0,
          takeaway:
            'Novikoff’s mistake bound scales as (R/γ)² (dimension-free), whereas overlapping convex hulls make linear separability impossible regardless of learning rate.',
          visual: (
            <CheckQuestion
              scenario="A dataset in ℝ¹⁰⁰⁰ lies inside a ball of radius R = 10 and is linearly separable by a unit hyperplane with geometric margin γ = 0.5. A colleague suggests training a 1-layer Perceptron with Rosenblatt updates, while also asking whether a 1-layer Perceptron can fit XOR if we run 100,000 epochs."
              prompt="What does theory guarantee for (1) the separable ℝ¹⁰⁰⁰ dataset and (2) the XOR task?"
              options={[
                {
                  id: 'a',
                  label: 'Perceptron needs at least 1,000·(R/γ)² = 400,000 updates in ℝ¹⁰⁰⁰ and converges on XOR after enough epochs',
                  detail: 'Novikoff’s bound has no d factor, and XOR convex hulls intersect so 1-layer Perceptron cycles forever.',
                },
                {
                  id: 'b',
                  label: 'Perceptron stops in ≤ (10/0.5)² = 400 mistakes in ℝ¹⁰⁰⁰ (dimension-free), while XOR never converges',
                  detail: 'Correct: Novikoff gives (R/γ)² = 20² = 400 independent of d=1000, whereas XOR has Conv(C₀) ∩ Conv(C₁) = {(0.5, 0.5)} ≠ ∅.',
                },
                {
                  id: 'c',
                  label: 'Perceptron stops in ≤ R/γ = 20 mistakes in ℝ¹⁰⁰⁰ and solves XOR once bias b is trained alongside weights',
                  detail: 'The bound is quadratic (R/γ)², not linear, and trainable bias is already included in the XOR contradiction.',
                },
                {
                  id: 'd',
                  label: 'Perceptron diverges in ℝ¹⁰⁰⁰ unless L₂ regularization is added, while XOR converges with small step size',
                  detail: 'No regularization is required for finite termination under γ > 0; XOR cannot be solved by any step size.',
                },
              ]}
              correctId="b"
              explanation="By Novikoff’s Convergence Theorem (1962), the maximum number of mistakes is (R/γ)² = (10 / 0.5)² = 400, completely independent of the ambient dimension d = 1000. On XOR, however, the convex hulls of the two classes intersect at (0.5, 0.5), so no separating hyperplane exists and Rosenblatt’s update rule cycles endlessly."
            />
          ),
          notes: (
            <>
              <p>
                Always separate <strong>optimization</strong> questions (&ldquo;how many steps to find an existing
                hyperplane?&rdquo;) from <strong>expressivity</strong> questions (&ldquo;does a separating hyperplane
                exist at all?&rdquo;). Novikoff answers the first; Minsky–Papert&apos;s convex-hull criterion answers
                the second.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'nonlinearities-polytopes-and-mlp-autodiff',
      number: '1.1.2',
      title: 'Nonlinearities (ReLU, GELU, SiLU, SwiGLU), Convex Polytopes & Worked MLP Autodiff',
      depth: 'mechanism',
      summary:
        'Prove linear composition collapse, analyze ReLU/GELU/SiLU/SwiGLU, count piecewise-linear polytopes via Zaslavsky’s Theorem, and trace exact forward/backward MLP gradients.',
      prerequisites: ['perceptrons-xor-and-rosenblatt-convergence'],
      terms: [
        'Rectified Linear Unit (ReLU)',
        'Gaussian Error Linear Unit (GELU)',
        'Sigmoid Linear Unit (SiLU)',
        'Swish-Gated Linear Unit (SwiGLU)',
        'Continuous Piecewise-Linear (CPWL)',
        'Zaslavsky Hyperplane Arrangement',
        'Reverse-Mode Automatic Differentiation',
      ],
      slides: [
        {
          id: 'linear-collapse-and-modern-activations',
          title: 'Why Nonlinearities Are Mandatory: Linear Collapse & Modern Activations',
          subtitle: 'Stage 2 & 3 · ReLU, GELU, SiLU, and gated SwiGLU formulas and gradient properties',
          tag: 'Mechanism · Activations',
          fragments: 2,
          takeaway:
            'Deep linear stacks W_L⋯W_1 x collapse into a single matrix W_eff x of rank ≤ min_l d_l; smooth non-monotonic gates (GELU, SiLU) avoid zero-gradient dead zones.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ActivationCurvesAndPolytopeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Linear Composition Collapse &amp; ReLU
                    </div>
                    <MathFormula
                      tex="W^{(L)} \cdots W^{(1)} \mathbf{x} = W_{\text{eff}} \mathbf{x}, \quad \operatorname{rank}(W_{\text{eff}}) \le \min_l d_l"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Stacking 100 linear layers still expresses only an affine map!{' '}
                      <strong>Rectified Linear Unit (ReLU)</strong> <MathFormula tex="\max(0, z)" /> breaks linearity
                      with unit slope on <MathFormula tex="z > 0" /> (no saturation), at the cost of zero gradient on{' '}
                      <MathFormula tex="z \le 0" />.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Smooth Gates: GELU, SiLU &amp; SwiGLU
                    </div>
                    <MathFormula
                      tex="\mathrm{GELU}(z) = z\,\Phi(z), \quad \mathrm{SiLU}(z) = z\,\sigma(z), \quad \mathrm{SwiGLU}(\mathbf{x}) = (\mathrm{SiLU}(\mathbf{x}W_{\text{gate}}) \odot \mathbf{x}W_{\text{up}})W_{\text{down}}"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\Phi(z)" /> is the standard Gaussian CDF and <MathFormula tex="\sigma(z) = (1+e^{-z})^{-1}" />.
                      Both <strong>GELU</strong> (BERT, GPT-2/3) and <strong>SiLU</strong> (used inside{' '}
                      <strong>SwiGLU</strong> for LLaMA, Qwen, DeepSeek) are <MathFormula tex="C^\infty" /> smooth and
                      non-monotonic near <MathFormula tex="z \approx -0.75 \text{ to } -1.28" />.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the algebraic beauty of <strong>SiLU</strong> (also called Swish-1, discovered via neural
                architecture search by Ramachandran et al., 2017, and analyzed earlier by Elfwing et al., 2018): its
                derivative has a closed form{' '}
                <MathFormula tex="\mathrm{SiLU}'(z) = \sigma(z) + z\,\sigma(z)(1 - \sigma(z)) = \sigma(z) + \mathrm{SiLU}(z)(1 - \sigma(z))" />.
                For <MathFormula tex="z \in (-1.28, 0)" />, <MathFormula tex="\mathrm{SiLU}'(z) < 0" />, creating a
                smooth negative bump that acts like an implicit soft-gating filter and prevents hard zero-gradient
                dead zones.
              </p>
            </>
          ),
          references: [
            {
              label: 'Gaussian Error Linear Units (GELUs)',
              authors: 'D. Hendrycks & K. Gimpel',
              venue: 'arXiv:1606.08415',
              year: 2016,
            },
            {
              label: 'Searching for Activation Functions (Swish / SiLU)',
              authors: 'P. Ramachandran, B. Zoph & Q. V. Le',
              venue: 'ICLR Workshop',
              year: 2018,
            },
            {
              label: 'GLU Variants Improve Transformer (SwiGLU)',
              authors: 'N. Shazeer',
              venue: 'arXiv:2002.05202',
              year: 2020,
            },
          ],
        },
        {
          id: 'piecewise-linear-polytope-partitions',
          title: 'ReLU Networks as Piecewise-Linear Convex Polytope Partitions',
          subtitle: 'Stage 2 · Activation patterns σ ∈ {0,1}ᵐ, local affine maps A_σ x + c_σ, and Zaslavsky’s Theorem',
          tag: 'Theory · Polytope Geometry',
          fragments: 2,
          takeaway:
            'Every ReLU MLP is a Continuous Piecewise-Linear (CPWL) map: each binary activation pattern σ defines a convex polytope on which the network reduces to an exact affine function A_σ x + c_σ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Exact Affine Decomposition & Zaslavsky Region Bound"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Diagonal ReLU gating matrix',
                    tex: 'h^{(l)}(\\mathbf{x}) = D_{\\sigma^{(l)}}(\\mathbf{x})\\,\\big(W^{(l)} h^{(l-1)}(\\mathbf{x}) + \\mathbf{b}^{(l)}\\big), \\quad (D_{\\sigma^{(l)}})_{jj} = \\mathbf{1}\\{z_j^{(l)} > 0\\}',
                    note: 'Fixing the binary mask vector σ ∈ {0,1}ᵐ turns ReLU into a fixed diagonal 0/1 matrix D_σ.',
                  },
                  {
                    label: 'Convex polytope region P_σ',
                    tex: 'P_{\\sigma} = \\bigcap_{l, j} \\big\\{\\mathbf{x} \\in \\mathbb{R}^{d} : (2\\sigma_j^{(l)} - 1)\\big(\\mathbf{w}_j^{(l)T} h^{(l-1)}(\\mathbf{x}) + b_j^{(l)}\\big) \\ge 0\\big\\}',
                    note: 'Within a single-layer ReLU (L=2), each constraint is linear in x, so P_σ is an intersection of m half-spaces — a convex polytope!',
                  },
                  {
                    label: 'Local exact Jacobian inside P_σ',
                    tex: 'f(\\mathbf{x})|_{P_{\\sigma}} = A_{\\sigma}\\mathbf{x} + \\mathbf{c}_{\\sigma}, \\quad A_{\\sigma} = W^{(L)}\\prod_{l=L-1}^{1} D_{\\sigma^{(l)}} W^{(l)}',
                    note: 'Inside the interior of any region P_σ, the deep ReLU network behaves identically to a single linear model with Jacobian A_σ.',
                  },
                  {
                    label: 'Zaslavsky (1975) Hyperplane Arrangement Bound (1 hidden layer)',
                    tex: 'N_{\\text{regions}}(d, m) \\le \\sum_{k=0}^{d} \\binom{m}{k} = \\begin{cases} 2^m & m \\le d \\\\ \\Theta(m^d) & m > d \\end{cases}',
                    note: 'For d=2 and m=3: C(3,0)+C(3,1)+C(3,2) = 1+3+3 = 7 < 8. For d=768 and m=3072, only a tiny fraction of 2³⁰⁷² orthants are nonempty!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Callout kind="invariant" title="Continuity Across Facet Boundaries">
                    When <MathFormula tex="\mathbf{x}" /> crosses hyperplane <MathFormula tex="j" />,{' '}
                    <MathFormula tex="z_j = 0" /> so <MathFormula tex="A_{\sigma}" /> jumps discontinuously, yet{' '}
                    <MathFormula tex="f(\mathbf{x})" /> remains continuous (<MathFormula tex="C^0" />) because the
                    switching neuron contributes <MathFormula tex="0" /> on the boundary.
                  </Callout>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Callout kind="research" title="Spline Geometry of Deep Learning (Balestriero & Baraniuk, 2018)">
                    Deep ReLU MLPs are mathematically identical to <strong>Max-Affine Spline Operators (MASOs)</strong>,
                    partitioning input space into a piecewise-convex Voronoi/power diagram where each cell carries its
                    own local linear template.
                  </Callout>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why can 3 lines in <MathFormula tex="\mathbb{R}^2" /> only create 7 regions rather than{' '}
                <MathFormula tex="2^3 = 8" />? Because 3 lines enclosing a triangle leave the side opposite all three
                inward normals empty! Zaslavsky&apos;s formula <MathFormula tex="\sum_{k=0}^d \binom{m}{k}" /> is exact
                for any hyperplane arrangement in general position (no parallel hyperplanes, no triple intersections).
              </p>
            </>
          ),
          references: [
            {
              label: 'Facing Up to Arrangements: Face-Count Formulas for Partitions of Space by Hyperplanes',
              authors: 'T. Zaslavsky',
              venue: 'Memoirs of the AMS 154',
              year: 1975,
            },
            {
              label: 'A Spline Theory of Deep Learning',
              authors: 'R. Balestriero & R. Baraniuk',
              venue: 'ICML',
              year: 2018,
            },
          ],
        },
        {
          id: 'mlp-tensor-shapes-and-worked-forward',
          title: 'MLP Tensor Shapes & Worked Numerical Forward Pass',
          subtitle: 'Stage 3 · Exact matrix dimensions (B, d_in) → (B, d_h) → (B, d_out) and concrete float trace',
          tag: 'Internals · Forward Pass',
          fragments: 1,
          takeaway:
            'In batched matrix form H⁽¹⁾ = φ(X W⁽¹⁾ᵀ + 1 b⁽¹⁾ᵀ), tracking shapes (B, d_in) · (d_in, d_h) prevents subtle transpose bugs and reveals where ReLU gates zero out units.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Worked Numerical Forward Pass: x = [1.0, −1.0]ᵀ, Target y = 1.0"
                columns={['Layer / Op', 'Exact Value & Shape', 'Trace Note']}
                steps={[
                  {
                    label: '1. Parameters & Input',
                    status: 'normal',
                    summary: '2-input, 2-hidden, 1-output ReLU MLP; batch size B=1 shown as column vector.',
                    state: {
                      'x (shape 2×1)': '[1.0, −1.0]ᵀ',
                      'W⁽¹⁾ (shape 2×2), b⁽¹⁾': '[[1, −1], [−1, 2]], [0, 1]ᵀ',
                      'W⁽²⁾ (shape 1×2), b⁽²⁾': '[0.5, 1.5], −0.5',
                      'Target y_true': '1.0',
                    },
                  },
                  {
                    label: '2. Hidden Pre-activation z⁽¹⁾',
                    status: 'normal',
                    summary: 'Unit 1 computes 1(1) + (−1)(−1) + 0 = +2.0; Unit 2 computes −1(1) + 2(−1) + 1 = −2.0.',
                    state: {
                      'x (shape 2×1)': '[1.0, −1.0]ᵀ',
                      'z⁽¹⁾ = W⁽¹⁾x + b⁽¹⁾': '[+2.0, −2.0]ᵀ',
                      'h⁽¹⁾ = ReLU(z⁽¹⁾)': 'pending',
                      'Loss L = ½(ŷ − y)²': 'pending',
                    },
                  },
                  {
                    label: '3. ReLU Gate h⁽¹⁾',
                    status: 'fault',
                    summary: 'Unit 1 passes (+2.0 > 0), while Unit 2 is gated OFF (z₂ = −2.0 ≤ 0 ⇒ h₂ = 0.0).',
                    state: {
                      'x (shape 2×1)': '[1.0, −1.0]ᵀ',
                      'z⁽¹⁾ = W⁽¹⁾x + b⁽¹⁾': '[+2.0, −2.0]ᵀ',
                      'h⁽¹⁾ = ReLU(z⁽¹⁾)': '[+2.0, 0.0]ᵀ',
                      'Loss L = ½(ŷ − y)²': 'pending',
                    },
                  },
                  {
                    label: '4. Output ŷ & MSE Loss',
                    status: 'ok',
                    summary: 'ŷ = 0.5(2.0) + 1.5(0.0) − 0.5 = 0.5; squared error L = ½(0.5 − 1.0)² = 0.125.',
                    state: {
                      'x (shape 2×1)': '[1.0, −1.0]ᵀ',
                      'z⁽¹⁾ = W⁽¹⁾x + b⁽¹⁾': '[+2.0, −2.0]ᵀ',
                      'h⁽¹⁾ = ReLU(z⁽¹⁾)': '[+2.0, 0.0]ᵀ',
                      'Loss L = ½(ŷ − y)²': '0.125 (ŷ = 0.5)',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Production Batch Convention (PyTorch / JAX Row-Major)
                  </div>
                  <MathFormula
                    tex="X \in \mathbb{R}^{B \times d_{\text{in}}} \xrightarrow{X W^{(1)T} + \mathbf{b}^{(1)}} Z^{(1)} \in \mathbb{R}^{B \times d_h} \xrightarrow{\phi(\cdot)} H^{(1)} \in \mathbb{R}^{B \times d_h} \xrightarrow{H^{(1)} W^{(2)T} + \mathbf{b}^{(2)}} \hat{Y} \in \mathbb{R}^{B \times d_{\text{out}}}"
                    display
                  />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the distinction between textbook column-vector notation (<MathFormula tex="W\mathbf{x}" />, shape{' '}
                <MathFormula tex="(d_{\text{out}}, d_{\text{in}}) \cdot (d_{\text{in}}, 1)" />) and framework row-batch
                notation (<code className="mono">nn.Linear</code> stores <MathFormula tex="W" /> of shape{' '}
                <code className="mono">(d_out, d_in)</code> and computes <code className="mono">x @ W.T + b</code> on{' '}
                <code className="mono">(B, d_in)</code>). Remembering that <code className="mono">W.shape == (out, in)</code>{' '}
                matches row-per-neuron geometry directly!
              </p>
            </>
          ),
        },
        {
          id: 'worked-backward-chain-rule-trace',
          title: 'Worked Backward Pass: Reverse-Mode Autodiff & ReLU Masking',
          subtitle: 'Stage 3 · Exact gradient numbers from L = 0.125 back to W⁽¹⁾ and PyTorch/NumPy step walkthrough',
          tag: 'Internals · Backpropagation',
          fragments: 1,
          takeaway:
            'Reverse-mode autodiff caches pre-activation masks 1{z > 0} during forward pass; any unit gated OFF (h₂ = 0) receives zero upstream gradient δ₂ = 0, freezing its incoming row of W⁽¹⁾ on this sample.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Worked 2-Layer ReLU Forward + Reverse-Mode Backward Pass"
                filename="mlp_trace.py"
                language="python"
                code={MLP_AUTODIFF_CODE}
                steps={[
                  {
                    title: 'Forward Pass & Activation Cache',
                    lines: [4, 5, 6, 7],
                    tag: 'Forward',
                    explanation:
                      'Computes z1 = [2.0, -2.0], caches ReLU output h1 = [2.0, 0.0], predicts y_hat = 0.5, and evaluates loss = 0.125.',
                  },
                  {
                    title: 'Output Layer Gradients (d_W2, d_b2)',
                    lines: [10, 11, 12],
                    tag: 'Readout Grad',
                    explanation:
                      'd_yhat = y_hat - y_true = -0.5. By chain rule, d_W2 = d_yhat * h1ᵀ = [-1.0, 0.0] and d_b2 = -0.5. Notice W2[1] gets zero gradient because h1[1] = 0!',
                  },
                  {
                    title: 'Backprop Through Linear Readout W2',
                    lines: [15],
                    tag: 'Pullback',
                    explanation:
                      'Pulling sensitivity back through W2 yields d_h1 = W2ᵀ * d_yhat = [0.5, 1.5] * (-0.5) = [-0.25, -0.75]. Note d_h1[1] is non-zero before ReLU gating.',
                  },
                  {
                    title: 'ReLU Gate Mask & Input Layer Gradients',
                    lines: [16, 17, 18],
                    tag: 'Masking',
                    explanation:
                      'Multiplying by (z1 > 0) = [1, 0] zeros out d_z1[1] = 0.0! Outer product d_W1 = outer(d_z1, x) = [[-0.25, 0.25], [0.0, 0.0]]: row 2 of W1 receives zero update.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Why Forward Activations Dominate Training Memory">
                  Reverse-mode autodiff cannot compute <MathFormula tex="\nabla_{W^{(l)}}\mathcal{L} = \delta^{(l)} (\mathbf{h}^{(l-1)})^T" />{' '}
                  or the nonlinear mask <MathFormula tex="\phi'(z^{(l)})" /> without storing <MathFormula tex="\mathbf{h}^{(l-1)}" />{' '}
                  and <MathFormula tex="z^{(l)}" /> from the forward pass—driving activation checkpointing in deep MLPs/LLMs.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify the outer-product gradient shape: <MathFormula tex="\delta^{(1)} \in \mathbb{R}^{d_h}" /> and{' '}
                <MathFormula tex="\mathbf{x} \in \mathbb{R}^{d_{\text{in}}}" />, so{' '}
                <MathFormula tex="\nabla_{W^{(1)}}\mathcal{L} = \delta^{(1)}\mathbf{x}^T \in \mathbb{R}^{d_h \times d_{\text{in}}}" />{' '}
                matches <MathFormula tex="W^{(1)}" /> identically. For a mini-batch of size <MathFormula tex="B" />,
                this generalizes to the matrix multiplication <MathFormula tex="(\Delta^{(1)})^T X" />.
              </p>
            </>
          ),
        },
        {
          id: 'check-piecewise-regions-and-backprop',
          title: 'Diagnostic Check: Zaslavsky Regions & ReLU Backpropagation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.1.2',
          fragments: 0,
          takeaway:
            'A 1-hidden-layer ReLU network in ℝᵈ with m units has at most Σₖ₌₀ᵈ C(m, k) convex linear regions, and backprop masks gradients strictly by 1{z > 0}.',
          visual: (
            <CheckQuestion
              scenario="Consider a 2-input (d = 2) ReLU MLP with m = 4 hidden neurons in general position. On a training sample x = [2.0, −1.0]ᵀ, hidden unit j = 3 has pre-activation z₃ = −0.4, readout weight W₂[3] = 2.0, and output gradient ∂L/∂ŷ = −1.0."
              prompt="What is (1) the maximum number of convex linear regions in ℝ², and (2) the gradient ∂L/∂b₃ for unit 3 on this sample?"
              options={[
                {
                  id: 'a',
                  label: '16 regions (all 2⁴ sign patterns) and ∂L/∂b₃ = −2.0',
                  detail: 'Only m ≤ d allows 2ᵐ regions; when m=4 > d=2, not all 16 sign patterns are feasible in ℝ².',
                },
                {
                  id: 'b',
                  label: '4 regions (one per hidden neuron) and ∂L/∂b₃ = +0.8',
                  detail: 'Hyperplanes intersect pairwise in 2D to form many more than m regions, and ReLU′(−0.4) = 0.',
                },
                {
                  id: 'c',
                  label: '11 regions (2D hyperplane ceiling) and ∂L/∂b₃ = 0.0',
                  detail: 'Correct: Zaslavsky gives C(4,0)+C(4,1)+C(4,2) = 1+4+6 = 11 max regions in ℝ², and z₃ = −0.4 < 0 sets ReLU′(z₃) = 0 so ∂L/∂b₃ = 0.0!',
                },
                {
                  id: 'd',
                  label: '11 regions and ∂L/∂b₃ = −2.0 (bias skips ReLU mask)',
                  detail: 'Bias b₃ sits inside z₃ = w₃ᵀx + b₃ BEFORE ReLU, so ∂L/∂b₃ = δ₃ = (∂L/∂h₃)·ReLU′(z₃) = 0.0.',
                },
              ]}
              correctId="c"
              explanation="By Zaslavsky’s Theorem, m = 4 lines in general position in ℝ² partition the plane into C(4,0) + C(4,1) + C(4,2) = 1 + 4 + 6 = 11 convex polytopes (far below 2⁴ = 16). Because z₃ = −0.4 ≤ 0, ReLU(z₃) = 0 and ReLU′(z₃) = 0, so δ₃ = (−1.0)(2.0)(0) = 0.0 and ∂L/∂b₃ = 0.0."
            />
          ),
          notes: (
            <>
              <p>
                Notice why high-dimensional inputs behave differently from 2D: when <MathFormula tex="d = 1024" /> and{' '}
                <MathFormula tex="m = 512 \le d" />, <MathFormula tex="\sum_{k=0}^{d} \binom{m}{k} = 2^{512}" />! Once
                width <MathFormula tex="m" /> exceeds input dimension <MathFormula tex="d" />, growth shifts from
                exponential <MathFormula tex="2^m" /> to polynomial <MathFormula tex="O(m^d)" />—which sets the stage
                for depth vs. width in Topic 1.2.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
