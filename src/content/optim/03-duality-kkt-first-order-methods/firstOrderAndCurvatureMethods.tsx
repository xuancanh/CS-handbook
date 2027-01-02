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
import { KktGradientConvergenceLab } from './labs/KktGradientConvergenceLab';

const GRID_2_STYLE = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '0.75rem',
} as const;

const ADAMW_STEP_CODE = `def adamw_step(theta, grad, m, v, t, lr=3e-4, beta1=0.9, beta2=0.999, eps=1e-8, wd=0.1):
    # 1. Exponential Moving Averages (EMA) of gradient and squared gradient
    m = beta1 * m + (1.0 - beta1) * grad
    v = beta2 * v + (1.0 - beta2) * (grad * grad)

    # 2. Bias correction for cold-start zero initialization at early steps
    m_hat = m / (1.0 - beta1 ** t)
    v_hat = v / (1.0 - beta2 ** t)

    # 3. Decoupled weight decay (NOT divided by sqrt(v_hat) + eps!)
    theta = theta * (1.0 - lr * wd)
    theta = theta - lr * m_hat / (v_hat ** 0.5 + eps)
    return theta, m, v`;

const LBFGS_TWO_LOOP_CODE = `def lbfgs_direction(grad, s_hist, y_hist):
    # s_i = x_{i+1} - x_i,  y_i = grad_{i+1} - grad_i  (last m <= 10 pairs)
    q = grad.copy()
    alphas = []
    for s, y in reversed(list(zip(s_hist, y_hist))):
        rho = 1.0 / dot(y, s)          # Requires curvature condition dot(y, s) > 0
        alpha = rho * dot(s, q)
        alphas.append(alpha)
        q = q - alpha * y
    gamma = dot(s_hist[-1], y_hist[-1]) / dot(y_hist[-1], y_hist[-1])
    r = gamma * q                      # Initial scaled identity H_0 = gamma * I
    for (s, y), alpha in zip(zip(s_hist, y_hist), reversed(alphas)):
        rho = 1.0 / dot(y, s)
        beta = rho * dot(y, r)
        r = r + s * (alpha - beta)
    return -r                          # Quasi-Newton descent direction -H_k * grad`;

function CanyonSkiingSvg() {
  return (
    <svg
      viewBox="0 0 820 204"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Everyday canyon skiing analogy comparing steep-wall zig-zagging without momentum versus smooth gliding straight down the valley floor with momentum"
    >
      <defs>
        <marker id="can-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="can-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: No Momentum */}
      <rect x="14" y="10" width="386" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="34" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        A. Stepping Only by Local Slope (No Memory)
      </text>
      <text x="30" y="50" fontSize="9.6" fill="var(--text-muted)">
        Steep canyon walls yank you side-to-side; you barely reach the cabin!
      </text>

      <rect x="34" y="64" width="346" height="114" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      {/* Canyon walls */}
      <line x1="46" y1="80" x2="368" y2="80" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1="46" y1="162" x2="368" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="4 3" />
      <text x="207" y="76" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Steep north wall (high curvature L)</text>
      <text x="207" y="174" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">Steep south wall (high curvature L)</text>

      {/* Valley floor dashed */}
      <line x1="46" y1="121" x2="352" y2="121" stroke="var(--teal)" strokeWidth="1.4" strokeDasharray="5 4" />
      <circle cx="352" cy="121" r="6" fill="var(--ok)" />
      <text x="352" y="108" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--ok)">Goal</text>

      {/* Zig-zag path */}
      <polyline
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.3"
        points="58,90 80,152 104,92 128,150 152,96 176,144 198,100"
        markerEnd="url(#can-arr-danger)"
      />
      <circle cx="58" cy="90" r="4.5" fill="var(--accent)" />

      {/* Right: Momentum */}
      <rect x="420" y="10" width="386" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="34" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. Adding Momentum (Remembering Past Steps)
      </text>
      <text x="436" y="50" fontSize="9.6" fill="var(--text-muted)">
        Up-and-down bounces cancel out; forward speed adds up smoothly!
      </text>

      <rect x="440" y="64" width="346" height="114" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
      <line x1="452" y1="80" x2="774" y2="80" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1="452" y1="162" x2="774" y2="162" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1="452" y1="121" x2="758" y2="121" stroke="var(--teal)" strokeWidth="1.4" strokeDasharray="5 4" />
      <circle cx="758" cy="121" r="6" fill="var(--ok)" />
      <text x="758" y="108" textAnchor="middle" fontSize="9.0" fontWeight="700" fill="var(--ok)">Goal</text>

      {/* Smooth damped momentum curve */}
      <path
        d="M 464 90 Q 504 148 546 116 Q 596 106 648 122 Q 700 121 748 121"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.8"
        markerEnd="url(#can-arr-ok)"
      />
      <circle cx="464" cy="90" r="4.5" fill="var(--accent)" />
      <text x="613" y="174" textAnchor="middle" fontSize="9.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Side bounces cancel (+/−); valley velocity stacks up!
      </text>
    </svg>
  );
}

function ConditionNumberZigZagSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of isotropic circular contours where gradient descent converges in one step versus ill-conditioned elliptical ravine where gradient descent zig-zags"
    >
      <defs>
        <marker id="gd-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="gd-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left: Isotropic kappa = 1 */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        A. Isotropic Bowl (κ = L/μ = 1): Direct Descent
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Negative gradient −∇f(x) points straight at global minimum x*
      </text>

      <circle cx="207" cy="128" r="64" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
      <circle cx="207" cy="128" r="40" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <circle cx="207" cy="128" r="18" fill="none" stroke="var(--border-strong)" strokeWidth="1.1" />

      <circle cx="268" cy="100" r="4.5" fill="var(--accent)" />
      <text x="276" y="96" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x₀
      </text>
      <line x1="268" y1="100" x2="213" y2="125" stroke="var(--ok)" strokeWidth="2.6" markerEnd="url(#gd-arr-ok)" />
      <circle cx="207" cy="128" r="5" fill="var(--ok)" />
      <text x="192" y="148" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x* (1 step at α=1/L)
      </text>

      {/* Right: Ill-Conditioned Ravine kappa = 25 */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        B. Narrow Ravine (κ = L/μ = 25): Gradient Descent Zig-Zag
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        α &lt; 2/L caps step size to prevent blow-up, starving the flat μ axis
      </text>

      <ellipse cx="613" cy="126" rx="156" ry="44" fill="none" stroke="var(--border-strong)" strokeWidth="1.3" />
      <ellipse cx="613" cy="126" rx="106" ry="28" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <ellipse cx="613" cy="126" rx="54" ry="14" fill="none" stroke="var(--border-strong)" strokeWidth="1.1" />

      {/* Zig-zag polyline */}
      <polyline
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.2"
        points="488,92 508,154 528,98 548,148 568,104 584,142"
        markerEnd="url(#gd-arr-danger)"
      />
      <circle cx="488" cy="92" r="4.5" fill="var(--accent)" />
      <text x="476" y="84" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x₀
      </text>
      <circle cx="613" cy="126" r="5" fill="var(--ok)" />
      <text x="622" y="132" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x*
      </text>
      <text x="613" y="192" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Stiff L-wall oscillates while flat μ-valley crawls at O(1/κ)
      </text>
    </svg>
  );
}

function ThreeOptimizersAnalogySvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side intuitive analogy of AdamW per-knob volume dials, Muon matrix leveler, and L-BFGS curvature memory"
    >
      {/* Card 1: AdamW */}
      <rect x="14" y="10" width="254" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="30" y="34" fontSize="11.4" fontWeight="700" fill="var(--warn)">
        1. AdamW (Per-Knob Dial)
      </text>
      <text x="30" y="51" fontSize="9.4" fill="var(--text-muted)">
        Gives every single parameter its own
      </text>
      <text x="30" y="64" fontSize="9.4" fill="var(--text-muted)">
        speed limit based on past noise
      </text>
      <rect x="30" y="78" width="222" height="58" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="141" y="100" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        State: 2 buffers (m, v)
      </text>
      <text x="141" y="119" textAnchor="middle" fontSize="9.0" fill="var(--text-secondary)">
        + clean decoupled weight shrink
      </text>
      <text x="141" y="162" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--text-secondary)">
        Best for: noisy LLM 1D + embeddings
      </text>

      {/* Card 2: Muon */}
      <rect x="283" y="10" width="254" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="299" y="34" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        2. Muon (Matrix Equalizer)
      </text>
      <text x="299" y="51" fontSize="9.4" fill="var(--text-muted)">
        Balances entire 2D weight layers across
      </text>
      <text x="299" y="64" fontSize="9.4" fill="var(--text-muted)">
        ALL rotated directions at once
      </text>
      <rect x="299" y="78" width="222" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="410" y="100" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        State: 1 buffer (M only!)
      </text>
      <text x="410" y="119" textAnchor="middle" fontSize="9.0" fill="var(--text-secondary)">
        5 fast matrix multiplies (no SVD)
      </text>
      <text x="410" y="162" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--text-secondary)">
        Best for: hidden 2D LLM matrices
      </text>

      {/* Card 3: L-BFGS */}
      <rect x="552" y="10" width="254" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="568" y="34" fontSize="11.4" fontWeight="700" fill="var(--purple)">
        3. L-BFGS (Slope Notebook)
      </text>
      <text x="568" y="51" fontSize="9.4" fill="var(--text-muted)">
        Saves last m ≈ 10 step/slope changes
      </text>
      <text x="568" y="64" fontSize="9.4" fill="var(--text-muted)">
        to sketch the bowl’s curvature cheaply
      </text>
      <rect x="568" y="78" width="222" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
      <text x="679" y="100" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        State: 2m vectors (sᵢ, yᵢ)
      </text>
      <text x="679" y="119" textAnchor="middle" fontSize="9.0" fill="var(--text-secondary)">
        Implicit H⁻¹∇f without d×d matrix
      </text>
      <text x="679" y="162" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--text-secondary)">
        Best for: clean full-batch / science
      </text>
    </svg>
  );
}

function AdamwVsMuonGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of axis-aligned diagonal scaling in AdamW versus basis-invariant polar orthogonalization in Muon"
    >
      {/* Left: AdamW Diagonal Preconditioning */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        A. AdamW: Axis-Aligned Diagonal Scaling (Entry-by-Entry)
      </text>
      <text x="30" y="48" fontSize="9.6" fill="var(--text-muted)">
        Divides each scalar weight by √v̂ᵢⱼ; preserves rotated skew σ₁ ≫ σ₂
      </text>

      {/* Axis-aligned box vs tilted singular ellipse */}
      <line x1="74" y1="126" x2="340" y2="126" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="207" y1="62" x2="207" y2="188" stroke="var(--border-strong)" strokeWidth="1.2" />
      <rect x="142" y="84" width="130" height="84" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="5 3" />
      <ellipse cx="207" cy="126" rx="76" ry="20" transform="rotate(-28 207 126)" fill="none" stroke="var(--accent)" strokeWidth="2.4" />
      <text x="207" y="192" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--warn)">
        Equalizes coordinate axes, NOT rotated singular directions
      </text>

      {/* Right: Muon Orthogonal Polar Factor */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Muon: Orthogonalized Matrix Momentum (M → UVᵀ)
      </text>
      <text x="436" y="48" fontSize="9.6" fill="var(--text-muted)">
        5 quintic Newton–Schulz matrix multiplies map all σᵢ toward constant
      </text>

      <line x1="480" y1="126" x2="746" y2="126" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="613" y1="62" x2="613" y2="188" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* Skewed input ellipse dashed */}
      <ellipse cx="613" cy="126" rx="76" ry="20" transform="rotate(-28 613 126)" fill="none" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="4 3" />
      {/* Isotropic output circle */}
      <circle cx="613" cy="126" r="50" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2.6" />
      <text x="613" y="130" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ‖ΔW‖_* ≈ uniform
      </text>
      <text x="613" y="192" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Basis-invariant steepest descent under spectral norm!
      </text>
    </svg>
  );
}

function MuonMatrix2x2Svg() {
  return (
    <svg
      viewBox="0 0 820 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Concrete 2x2 skewed gradient matrix M transformed by entry-wise sign collapsing to rank 1 versus Muon Newton-Schulz approaching the identity matrix"
    >
      {/* Left: Input Matrix */}
      <rect x="14" y="12" width="236" height="160" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="132" y="34" textAnchor="middle" fontSize="11.0" fontWeight="700" fill="var(--accent)">
        Input M (5:1 Rotated Skew)
      </text>
      <rect x="44" y="48" width="176" height="72" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="132" y="76" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [ 0.6   0.4 ]
      </text>
      <text x="132" y="102" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [ 0.4   0.6 ]
      </text>
      <text x="132" y="142" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        σ₁ = 1.00,  σ₂ = 0.20 (5.0×)
      </text>
      <text x="132" y="159" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        True polar factor UVᵀ = I
      </text>

      {/* Middle: Entry-wise sign / AdamW intuition */}
      <rect x="292" y="12" width="236" height="160" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="410" y="34" textAnchor="middle" fontSize="11.0" fontWeight="700" fill="var(--danger)">
        Entry-Wise Sign (AdamW-like)
      </text>
      <rect x="322" y="48" width="176" height="72" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="410" y="76" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        [ +1    +1 ]
      </text>
      <text x="410" y="102" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        [ +1    +1 ]
      </text>
      <text x="410" y="142" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--danger)">
        σ₁ = 2.00,  σ₂ = 0.00 (RANK 1!)
      </text>
      <text x="410" y="159" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        Crushes rotated direction to 0
      </text>

      {/* Right: Muon 5-step NS */}
      <rect x="570" y="12" width="236" height="160" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="688" y="34" textAnchor="middle" fontSize="11.0" fontWeight="700" fill="var(--ok)">
        Muon 5-Step Newton–Schulz
      </text>
      <rect x="600" y="48" width="176" height="72" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="688" y="76" textAnchor="middle" fontSize="12.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        [ 0.759  −0.037 ]
      </text>
      <text x="688" y="102" textAnchor="middle" fontSize="12.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        [ −0.037  0.759 ]
      </text>
      <text x="688" y="142" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        σ = 0.722, 0.797 (1.10×!)
      </text>
      <text x="688" y="159" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        Nearly pure scalar × Identity!
      </text>

      {/* Connectors */}
      <text x="271" y="96" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--text-muted)">→</text>
      <text x="549" y="96" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--text-muted)">vs</text>
    </svg>
  );
}

export const firstOrderAndCurvatureMethodsTopic: Topic = {
  id: 'first-order-and-curvature-methods',
  number: '4.2',
  title: 'First-Order Acceleration, Adaptive Preconditioning & Quasi-Newton Curvature',
  summary:
    'Analyze why condition number κ = L/μ governs Gradient Descent zig-zagging, trace a κ = 100 quadratic step by step, derive Nesterov O(√κ) momentum, and dissect AdamW, Muon, and L-BFGS.',
  status: 'ready',
  sections: [
    {
      id: 'condition-number-and-momentum',
      number: '4.2.1',
      title: 'Condition Number κ = L/μ, Zig-Zagging & Momentum Acceleration',
      depth: 'mechanism',
      summary:
        'Start from a narrow canyon skiing analogy, connect L-smoothness and μ-strong convexity to κ = L/μ, hand-trace GD vs. Nesterov on a κ = 100 bowl, and see how mini-batch noise creates an SGD variance floor.',
      prerequisites: ['optim-04-gradients-linesearch', 'optim-01-convexity'],
      terms: [
        'L-Smoothness',
        'μ-Strong Convexity',
        'Condition Number (κ = L/μ)',
        'Gradient Descent (GD)',
        'Nesterov Accelerated Gradient (NAG)',
        'Stochastic Gradient Descent (SGD)',
      ],
      slides: [
        {
          id: 'narrow-canyon-and-momentum-primer',
          title: 'Skiing Down a Narrow Canyon: Condition Number & Momentum Primer',
          subtitle: 'Why naive downhill steps bounce wildly between steep walls—and how remembering velocity fixes it',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'Condition number κ = L/μ measures how stretched a valley is (steepest curvature ÷ flattest curvature). Huge κ causes Gradient Descent to ping-pong side to side; momentum cancels the bounce.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CanyonSkiingSvg />
              <div style={GRID_2_STYLE}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Plain-English Curvature Vocabulary (L, μ, κ)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>Smoothness</strong> <MathFormula tex="L" />: the <em>steepest</em> wall curvature—sets
                        how fast the slope can flip (forces step size <MathFormula tex="\alpha &lt; 2/L" />).
                      </li>
                      <li>
                        <strong>Strong convexity</strong> <MathFormula tex="\mu" />: the <em>flattest</em> floor
                        curvature—measures how strongly the valley bends back toward the bottom.
                      </li>
                      <li>
                        <strong>Condition number</strong> <MathFormula tex="\kappa = L / \mu" />: the stretch ratio
                        of the bowl (<MathFormula tex="\kappa = 1" /> is a round soup bowl;{' '}
                        <MathFormula tex="\kappa = 100" /> is a 10:1 skinny canyon!).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Speed &amp; Momentum Vocabulary (GD, NAG, SGD)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>Gradient Descent (GD):</strong> step straight opposite the current slope (no memory
                        of past steps).
                      </li>
                      <li>
                        <strong>Momentum / Nesterov (NAG):</strong> keep a running velocity vector so opposite bounces
                        cancel while progress down the valley stacks up. NAG <em>peeks ahead</em> before reading the slope!
                      </li>
                      <li>
                        <strong>Hessian eigenvalues:</strong> quick reminder—the Hessian is the matrix of second
                        derivatives; its eigenvalues are simply the bowl’s curvatures along its natural perpendicular axes.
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
                Picture trying to reach a cozy cabin at the far end of a deep, skinny canyon. If you take a step using
                only the steepest tilt right under your boots (vanilla <strong>Gradient Descent</strong>), you immediately
                get thrown toward the opposite canyon wall. Take a slightly bigger step and you shoot up the wall even
                higher! So you are forced to take tiny steps—bouncing north-south over and over while inching east
                toward the cabin at a snail’s pace.
              </p>
              <p>
                <strong>How to read the two panels above:</strong> Panel A shows that exact ping-pong trap. Panel B
                shows what happens when you give your hiker <strong>momentum</strong> (inertia): because north and south
                pushes alternate sign on every bounce, they cancel out in your velocity average, while the gentle
                eastward pull points the same way every single step and accelerates you straight down the valley floor!
              </p>
              <p>
                Keep the ratio <MathFormula tex="\kappa = L / \mu" /> in mind for the rest of the chapter. In plain
                English, <MathFormula tex="\kappa" /> is simply “steepest wall curvature divided by flattest floor
                curvature.” Whenever <MathFormula tex="\kappa" /> is huge, vanilla GD slows to a crawl—and every trick
                from Nesterov momentum to AdamW, Muon, and L-BFGS exists specifically to tame large{' '}
                <MathFormula tex="\kappa" />.
              </p>
            </>
          ),
          terms: [
            'L-Smoothness',
            'μ-Strong Convexity',
            'Condition Number (κ = L/μ)',
            'Nesterov Accelerated Gradient (NAG)',
          ],
        },
        {
          id: 'smoothness-strong-convexity-kappa',
          title: 'Smoothness L, Strong Convexity μ & Condition Number κ = L/μ',
          subtitle: 'How the ratio of steepest-to-flattest curvature forces Gradient Descent (GD) into zig-zag ravines',
          tag: 'Mechanism · Spectral Geometry',
          fragments: 2,
          takeaway:
            'When μI ≼ ∇²f(x) ≼ LI, step sizes larger than 2/L diverge along the stiffest eigenvector—forcing Gradient Descent (GD) to crawl at rate 1 − 1/κ along the flattest direction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ConditionNumberZigZagSvg />
              <div style={GRID_2_STYLE}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Quadratic Sandwich Bounds (L and μ)
                    </div>
                    <MathFormula
                      tex="\frac{\mu}{2}\|y - x\|^2 \le f(y) - f(x) - \nabla f(x)^T(y - x) \le \frac{L}{2}\|y - x\|^2"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      This says the true function sits trapped between a gentle upward parabola (bowl{' '}
                      <MathFormula tex="\mu" />) and a steep upward parabola (bowl <MathFormula tex="L" />). For smooth{' '}
                      <MathFormula tex="C^2" /> functions, every Hessian eigenvalue satisfies{' '}
                      <MathFormula tex="\mu \le \lambda_i \le L" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      2. Stability Ceiling α &lt; 2/L &amp; Condition Number κ
                    </div>
                    <MathFormula
                      tex="\kappa = \frac{L}{\mu} = \frac{\lambda_{\max}(\nabla^2 f)}{\lambda_{\min}(\nabla^2 f)} \ge 1, \qquad x_{k+1} = x_k - \alpha \nabla f(x_k)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      On the stiffest direction (<MathFormula tex="\lambda_{\max} = L" />), error multiplies by{' '}
                      <MathFormula tex="(1 - \alpha L)" />: any <MathFormula tex="\alpha \ge 2/L" /> explodes! That caps{' '}
                      <MathFormula tex="\alpha \approx 1/L" />, leaving the flat direction shrinking by only{' '}
                      <MathFormula tex="(1 - \mu/L) = (1 - 1/\kappa)" /> per step.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read the two panels above:</strong> Panel A shows circular level rings (
                <MathFormula tex="\kappa = 1" />): every direction curves identically, so the negative gradient points
                dead center at <MathFormula tex="x^*" /> and step <MathFormula tex="\alpha = 1/L" /> lands there in{' '}
                <strong>one single move</strong>! Panel B stretches the horizontal axis by 5× in distance (25× in
                curvature, <MathFormula tex="\kappa = 25" />). Notice how the red zig-zag arrow slams back and forth
                nearly perpendicular to the valley while making painfully tiny horizontal progress.
              </p>
              <p>
                This is why <strong>feature scaling / standardization</strong> matters so dramatically in machine
                learning: if one input column is measured in millimeters and another in kilometers, the Hessian
                eigenvalue ratio <MathFormula tex="\kappa = L/\mu" /> explodes by <MathFormula tex="10^{12}" />! Even on
                a perfectly clean quadratic bowl, unpreconditioned <strong>Gradient Descent (GD)</strong> pays linearly
                in <MathFormula tex="\kappa" />.
              </p>
              <Callout kind="invariant" title="Descent Lemma Guarantee for α = 1/L">
                For any <MathFormula tex="L" />-smooth function (even non-convex!), plugging{' '}
                <MathFormula tex="y = x_k - \frac{1}{L}\nabla f(x_k)" /> into the upper quadratic bound gives{' '}
                <MathFormula tex="f(x_{k+1}) \le f(x_k) - \frac{1}{2L}\|\nabla f(x_k)\|_2^2" />—a guaranteed monotone
                decrease at every step!
              </Callout>
            </>
          ),
          terms: ['L-Smoothness', 'μ-Strong Convexity', 'Condition Number (κ = L/μ)', 'Gradient Descent (GD)'],
          references: [
            {
              label: 'Lectures on Convex Optimization (Chapter 2: Smooth Convex Optimization)',
              authors: 'Nesterov, Y.',
              venue: 'Springer Optimization and Its Applications (2nd ed.)',
              year: 2018,
            },
          ],
        },
        {
          id: 'kappa-100-hand-trace-gd-vs-nag',
          title: 'Hand-Traceable Worked Example: f(x₁, x₂) = ½(x₁² + 100x₂²) (κ = 100)',
          subtitle: 'Exact step-by-step arithmetic comparing Vanilla GD (α = 0.019) vs. Nesterov NAG (α = 0.01, β = 9/11)',
          tag: 'Worked Trace · Exact Numbers',
          fragments: 1,
          takeaway:
            'On κ = 100 from x₀ = (10, 1), GD bounces x₂ between +1.00 and −0.59 over 5 steps (f₂₀ = 23.95), while NAG kills x₂ to 0.00 on Step 1 and drops loss to f₂₀ = 6.65!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Setup: μ = 1, L = 100, κ = 100, ∇f(x₁, x₂) = (x₁, 100x₂), Start x₀ = (10, 1), f(x₀) = 100.00
                </div>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  <strong>GD rule</strong> (<MathFormula tex="\alpha = 0.019 &lt; 2/100" />):{' '}
                  <MathFormula tex="x_1 \leftarrow 0.981\,x_1,\; x_2 \leftarrow -0.90\,x_2" />.{' '}
                  <strong>NAG rule</strong> (<MathFormula tex="\alpha = 0.01,\; \beta = \tfrac{10-1}{10+1} = \tfrac{9}{11}" />):
                  peek to <MathFormula tex="y_k" />, then <MathFormula tex="x_1 \leftarrow 0.99\,y_1,\; x_2 \leftarrow 0" />!
                </div>
              </div>
              <Fragment index={1} focusMode="highlight">
                <StateTrace
                  title="Exact Iteration Trace: Vanilla GD vs. Nesterov NAG on κ = 100"
                  columns={['Step k', 'GD vs. NAG Coordinates', 'Loss f(x_k)']}
                  steps={[
                    {
                      label: 'k = 0 (Start)',
                      summary: 'Both start at (10.00, +1.00) with identical initial loss 0.5·(100 + 100) = 100.00.',
                      status: 'ok',
                      state: {
                        'GD x_k': '(10.00, +1.00)',
                        'GD f(x_k)': '100.00',
                        'NAG x_k': '(10.00, +1.00)',
                        'NAG f(x_k)': '100.00',
                      },
                    },
                    {
                      label: 'k = 1',
                      summary: 'GD flips x₂ to −0.90 (barely shrinking!); NAG hits α=1/100 and kills x₂ straight to 0.00.',
                      status: 'ok',
                      state: {
                        'GD x_k': '(9.81, −0.90)',
                        'GD f(x_k)': '88.62',
                        'NAG x_k': '(9.90, 0.00)',
                        'NAG f(x_k)': '49.01',
                      },
                    },
                    {
                      label: 'k = 2',
                      summary: 'GD bounces back to +0.81; NAG builds momentum along x₁ while x₂ stays dead flat at 0.00.',
                      status: 'ok',
                      state: {
                        'GD x_k': '(9.62, +0.81)',
                        'GD f(x_k)': '79.11',
                        'NAG x_k': '(9.72, 0.00)',
                        'NAG f(x_k)': '47.24',
                      },
                    },
                    {
                      label: 'k = 5',
                      summary: 'After 5 steps, GD is still zig-zagging (−0.59 on x₂); NAG already beats GD in x₁ and loss!',
                      status: 'ok',
                      state: {
                        'GD x_k': '(9.09, −0.59)',
                        'GD f(x_k)': '58.71',
                        'NAG x_k': '(8.86, 0.00)',
                        'NAG f(x_k)': '39.23',
                      },
                    },
                    {
                      label: 'k = 20 (Big Gap!)',
                      summary: 'Momentum accelerates NAG down the flat x₁ valley—loss is 3.6× lower than GD already (and widens fast!).',
                      status: 'ok',
                      state: {
                        'GD x_k': '(6.81, +0.12)',
                        'GD f(x_k)': '23.95',
                        'NAG x_k': '(3.65, 0.00)',
                        'NAG f(x_k)': '6.65',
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
                Verify Step 1 by hand—it takes ten seconds and permanently locks in how conditioning works! At{' '}
                <MathFormula tex="x_0 = (10, 1)" />, the gradient is <MathFormula tex="(10, 100)" />. Vanilla GD uses{' '}
                <MathFormula tex="\alpha = 0.019" /> (just barely under the blow-up cliff <MathFormula tex="2/100 = 0.02" />):
                along <MathFormula tex="x_1" />, it moves from <MathFormula tex="10" /> to{' '}
                <MathFormula tex="10 - 0.19 = 9.81" /> (a tiny 1.9% drop!). Along <MathFormula tex="x_2" />, it moves
                from <MathFormula tex="1" /> to <MathFormula tex="1 - 1.9 = -0.90" />—slamming straight across the
                valley to the opposite wall!
              </p>
              <p>
                Now watch <strong>NAG</strong> with <MathFormula tex="\alpha = 1/L = 0.01" /> and{' '}
                <MathFormula tex="\beta = 9/11 \approx 0.818" />. On Step 1, because there is no prior step,{' '}
                <MathFormula tex="y_0 = x_0 = (10, 1)" />. Then <MathFormula tex="x_2" /> jumps to{' '}
                <MathFormula tex="1 - 0.01(100) = 0.00" />! On Step 2, the lookahead peeks back to{' '}
                <MathFormula tex="y_2 = 0 + \tfrac{9}{11}(0 - 1) = -0.818" />, and the steep wall pushes it right back
                to <MathFormula tex="0.00" />. Meanwhile, along the flat <MathFormula tex="x_1" /> valley, momentum
                snowballs: by <MathFormula tex="k = 20" />, GD is stuck at <MathFormula tex="x_1 = 6.81" /> (loss{' '}
                <MathFormula tex="23.95" />) while NAG has already sprinted to <MathFormula tex="x_1 = 3.65" /> (loss{' '}
                <MathFormula tex="6.65" />)!
              </p>
            </>
          ),
          terms: ['Condition Number (κ = L/μ)', 'Gradient Descent (GD)', 'Nesterov Accelerated Gradient (NAG)'],
        },
        {
          id: 'gd-contraction-and-nesterov-acceleration',
          title: 'From O(κ) Gradient Descent to O(√κ) Nesterov Accelerated Gradient (NAG)',
          subtitle: 'How Polyak heavy-ball and Nesterov lookahead momentum break the O(κ) barrier',
          tag: 'Mechanism · Optimal First-Order Rate',
          fragments: 0,
          takeaway:
            'Nesterov Accelerated Gradient (NAG) evaluates the gradient at the extrapolated lookahead point y_k = x_k + β(x_k − x_{k−1}), cutting iteration complexity from O(κ log 1/ε) down to the information-theoretic optimum O(√κ log 1/ε).',
          visual: (
            <Derivation
              title="Exact Contraction Rates: Optimal GD vs. Nesterov Accelerated Gradient (NAG)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Optimal Constant-Step Gradient Descent (GD)',
                  tex: '\\alpha^* = \\frac{2}{L + \\mu} \\implies \\|x_{k+1} - x^*\\|_2 \\le \\left(\\frac{\\kappa - 1}{\\kappa + 1}\\right) \\|x_k - x^*\\|_2 \\implies k = O\\!\\left(\\kappa \\log\\tfrac{1}{\\varepsilon}\\right)',
                  note: 'Balancing |1 − αμ| = |1 − αL| yields α* = 2/(L + μ). Since (κ−1)/(κ+1) ≈ 1 − 2/κ, reducing error by ε requires O(κ log(1/ε)) gradient evaluations.',
                },
                {
                  label: 'Polyak Heavy-Ball Momentum (Quadratic Acceleration)',
                  tex: 'x_{k+1} = x_k - \\alpha \\nabla f(x_k) + \\beta (x_k - x_{k-1}), \\qquad \\beta = \\left(\\frac{\\sqrt{\\kappa} - 1}{\\sqrt{\\kappa} + 1}\\right)^2',
                  note: 'Velocity cancels zig-zagging across the L-direction (opposite signs average out) while summing coherently along the flat μ-valley.',
                },
                {
                  label: 'Nesterov Accelerated Gradient (NAG) Lookahead',
                  tex: 'y_k = x_k + \\frac{\\sqrt{\\kappa} - 1}{\\sqrt{\\kappa} + 1}(x_k - x_{k-1}), \\quad x_{k+1} = y_k - \\frac{1}{L}\\nabla f(y_k) \\implies O\\!\\left(\\sqrt{\\kappa}\\log\\tfrac{1}{\\varepsilon}\\right)',
                  note: 'Evaluating ∇f at the lookahead point y_k applies curvature braking BEFORE overshooting—achieving the Nesterov lower bound O(√κ log(1/ε)) on ALL μ-strongly convex L-smooth functions!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Think of the difference between Polyak’s Heavy-Ball method and{' '}
                <strong>Nesterov Accelerated Gradient (NAG)</strong> like riding a bicycle toward a sharp curve.
                Heavy-Ball checks the slope where your tires are <em>right now</em> (<MathFormula tex="\nabla f(x_k)" />)
                and then blindly coasts forward along its momentum—which works great on smooth symmetric quadratics,
                but can overshoot badly on general curved hills.
              </p>
              <p>
                NAG instead leans ahead along its coasting path to <MathFormula tex="y_k" /> and checks the slope{' '}
                <em>there first</em> (<MathFormula tex="\nabla f(y_k)" />). If momentum is about to carry you up a
                steep wall, the lookahead slope instantly hits the brakes before you ever overshoot! That single tweak
                upgrades the global worst-case guarantee from <MathFormula tex="O(\kappa \log(1/\varepsilon))" /> to{' '}
                <MathFormula tex="O(\sqrt{\kappa}\log(1/\varepsilon))" />—for example, when{' '}
                <MathFormula tex="\kappa = 10{,}000" />, <MathFormula tex="\sqrt{\kappa} = 100" /> is a{' '}
                <strong>100× speedup</strong>!
              </p>
              <Callout kind="research" title="Information-Theoretic Lower Bound (Nesterov 1983)">
                No first-order black-box algorithm whose iterates lie in the span of past gradients can beat{' '}
                <MathFormula tex="\Omega(\sqrt{\kappa}\log(1/\varepsilon))" /> on high-dimensional{' '}
                <MathFormula tex="\mu" />-strongly convex, <MathFormula tex="L" />-smooth objectives. Only
                preconditioning or second-order curvature can break the <MathFormula tex="\sqrt{\kappa}" /> wall!
              </Callout>
            </>
          ),
          terms: ['Nesterov Accelerated Gradient (NAG)', 'Condition Number (κ = L/μ)'],
          references: [
            {
              label: 'Some Methods of Speeding Up the Convergence of Iteration Methods',
              authors: 'Polyak, B. T.',
              venue: 'USSR Computational Mathematics and Mathematical Physics, 4(5), pp. 1–17',
              year: 1964,
            },
            {
              label: 'A Method for Unconstrained Convex Minimization Problem with the Rate of Convergence O(1/k²)',
              authors: 'Nesterov, Y.',
              venue: 'Doklady AN SSSR (Soviet Mathematics Doklady), 269, pp. 543–547',
              year: 1983,
            },
          ],
        },
        {
          id: 'sgd-variance-floor-and-rates',
          title: 'Stochastic Gradient Descent (SGD) Variance Floor & Convergence Comparison',
          subtitle: 'Why mini-batch noise forces decaying learning rates and how κ = 100 separates GD, NAG, and Newton',
          tag: 'Mechanism · Stochastic & Deterministic Scaling',
          fragments: 1,
          takeaway:
            'Constant-step Stochastic Gradient Descent (SGD) converges linearly only down to an O(ασ²/μ) noise ball—requiring step-size decay to reach zero error.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                  Stochastic Gradient Descent (SGD) Constant-Step Noise Floor
                </div>
                <MathFormula
                  tex="\mathbb{E}\big[\|x_k - x^*\|_2^2\big] \le (1 - \alpha\mu)^k \|x_0 - x^*\|_2^2 + \frac{\alpha \sigma^2}{\mu} \qquad \Big(\mathbb{E}[\|g_k - \nabla f(x_k)\|_2^2] \le \sigma^2\Big)"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  With mini-batch gradient variance <MathFormula tex="\sigma^2 &gt; 0" />, a fixed step{' '}
                  <MathFormula tex="\alpha" /> orbits inside a variance ball of radius{' '}
                  <MathFormula tex="O(\alpha\sigma^2/\mu)" />. Shrinking <MathFormula tex="\alpha_k = O(1/(\mu k))" />{' '}
                  or cosine decay collapses the noise floor at <MathFormula tex="O(\sigma^2 / (\mu^2 k))" />.
                </p>
              </div>
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Exact Iterations to Reach ε = 10⁻⁶ on a κ = 100 Convex Quadratic"
                  defaultScale="log"
                  footnote="Evaluated via exact spectral contraction bounds: (1 − 1/κ)^k for GD (1/L), ((κ−1)/(κ+1))^k for optimal GD, ((√κ−1)/(√κ+1))^k for NAG, and 1 step for exact Newton."
                  items={[
                    {
                      label: 'Vanilla GD (α = 1/L)',
                      sublabel: 'Contraction (1 − 1/100) = 0.990',
                      value: 1375,
                      displayValue: '1,375 iters',
                      tone: 'danger',
                    },
                    {
                      label: 'Optimal GD (α = 2/(L+μ))',
                      sublabel: 'Contraction 99/101 ≈ 0.980',
                      value: 691,
                      displayValue: '691 iters',
                      tone: 'warn',
                    },
                    {
                      label: 'Nesterov NAG (β = 9/11)',
                      sublabel: 'Contraction (√κ−1)/(√κ+1) = 9/11',
                      value: 69,
                      displayValue: '69 iters',
                      tone: 'ok',
                    },
                    {
                      label: 'Exact Newton (H⁻¹∇f)',
                      sublabel: 'Rescales κ → 1 directly',
                      value: 1,
                      displayValue: '1 iter',
                      tone: 'accent',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In deep learning, we rarely compute the exact gradient over millions of examples; we sample a noisy
                mini-batch whose error variance is <MathFormula tex="\sigma^2" />. Think of the two terms in the SGD
                bound as a <strong>race to the center</strong> followed by <strong>jitter inside a puddle</strong>: the
                first term <MathFormula tex="(1 - \alpha\mu)^k" /> shrinks rapidly until you arrive near{' '}
                <MathFormula tex="x^*" />, and then the second term <MathFormula tex="\alpha\sigma^2 / \mu" /> keeps
                bouncing you randomly around the bottom forever unless you shrink <MathFormula tex="\alpha" /> (or
                grow the batch size to lower <MathFormula tex="\sigma^2" />).
              </p>
              <p>
                <strong>How to read the bar chart:</strong> Notice the logarithmic scale! On a{' '}
                <MathFormula tex="\kappa = 100" /> quadratic, exact Newton lands at <MathFormula tex="x^*" /> in{' '}
                <strong>1 iteration</strong>, Nesterov NAG takes <strong>69</strong>, optimal GD takes{' '}
                <strong>691</strong>, and vanilla GD takes <strong>1,375</strong>. Newton wins on iteration count, yet
                inverting a <MathFormula tex="d \times d" /> Hessian matrix costs <MathFormula tex="O(d^3)" /> compute
                and <MathFormula tex="O(d^2)" /> memory—impossible when <MathFormula tex="d = 10^9" /> parameters! That
                exact gap motivates Section 4.2.2: cheap preconditioners (AdamW, Muon, and L-BFGS) that approximate
                curvature without paying <MathFormula tex="O(d^2)" /> memory.
              </p>
            </>
          ),
          terms: ['Stochastic Gradient Descent (SGD)', 'Nesterov Accelerated Gradient (NAG)'],
          references: [
            {
              label: 'A Stochastic Approximation Method',
              authors: 'Robbins, H. & Monro, S.',
              venue: 'Annals of Mathematical Statistics, 22(3), pp. 400–407',
              year: 1951,
            },
            {
              label: 'Optimization Methods for Large-Scale Machine Learning',
              authors: 'Bottou, L., Curtis, F. E., & Nocedal, J.',
              venue: 'SIAM Review, 60(2), pp. 223–311',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-condition-number-and-nag',
          title: 'Diagnostic Check: Condition Number κ = L/μ & Nesterov Acceleration',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.1',
          fragments: 0,
          takeaway:
            'Increasing κ by 100× multiplies Gradient Descent steps by 100×, whereas Nesterov Accelerated Gradient only scales by √100 = 10×.',
          visual: (
            <CheckQuestion
              scenario="An engineering team switches from an isotropic loss (L = 4, μ = 1, κ = 4) to an ill-conditioned regression objective (L = 400, μ = 1, κ = 400) while keeping precision target ε = 10⁻⁶ fixed."
              prompt="How does the required iteration count scale when upgrading from optimal constant-step Gradient Descent (GD) to Nesterov Accelerated Gradient (NAG)?"
              options={[
                {
                  id: 'a',
                  label: 'GD jumps ~100× (from κ=4 to κ=400), whereas NAG jumps only ~10× (from √κ=2 to √κ=20)',
                  detail: 'GD scales linearly in κ while NAG scales in √κ, cutting the 400-vs-20 complexity ratio by 20×.',
                },
                {
                  id: 'b',
                  label: 'Both GD and NAG scale linearly in L = 400, so NAG offers zero speedup at large κ',
                  detail: 'Ignores Nesterov’s √κ acceleration bound on strongly convex smooth objectives.',
                },
                {
                  id: 'c',
                  label: 'GD diverges unless α = 2/μ = 2.0, regardless of the smoothness constant L = 400',
                  detail: 'Stability requires α < 2/L = 0.005, not 2/μ; α = 2.0 explodes along the L = 400 direction.',
                },
                {
                  id: 'd',
                  label: 'NAG solves any κ = 400 quadratic in O(1) iterations independent of κ',
                  detail: 'Only exact second-order Newton’s method removes κ dependence completely in 1 quadratic step.',
                },
              ]}
              correctId="a"
              explanation="Optimal Gradient Descent requires O(κ log(1/ε)) steps, so increasing κ from 4 to 400 multiplies GD iterations by ~100×. Nesterov Accelerated Gradient requires O(√κ log(1/ε)) steps, so √κ grows only from 2 to 20 (~10×)—making NAG dramatically faster on poorly conditioned objectives."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why (a) is right:</strong> Going from <MathFormula tex="\kappa = 4" /> to{' '}
                <MathFormula tex="\kappa = 400" /> makes the canyon <strong>100× stretchier</strong>. Optimal GD pays
                linearly in <MathFormula tex="\kappa" />, so its iteration count balloons by roughly 100×. Nesterov
                momentum pays only in <MathFormula tex="\sqrt{\kappa}" />, which climbs from{' '}
                <MathFormula tex="\sqrt{4} = 2" /> to <MathFormula tex="\sqrt{400} = 20" />—just a 10× increase!
              </p>
              <p>
                <strong>Why the distractors fail:</strong> Option <strong>(b)</strong> forgets that Nesterov’s lookahead
                momentum specifically cuts <MathFormula tex="\kappa" /> to <MathFormula tex="\sqrt{\kappa}" />. Option{' '}
                <strong>(c)</strong> flips the stability ceiling: the <em>steepest</em> wall{' '}
                <MathFormula tex="L = 400" /> sets the limit <MathFormula tex="\alpha &lt; 2/L = 0.005" /> (using{' '}
                <MathFormula tex="\alpha = 2.0" /> multiplies error along the steep wall by{' '}
                <MathFormula tex="1 - 2(400) = -799" /> per step—instant explosion!). Option <strong>(d)</strong>{' '}
                confuses a first-order method with exact Newton’s method, which uses the full inverse Hessian{' '}
                <MathFormula tex="H^{-1}" /> to make any quadratic look circular (<MathFormula tex="\kappa = 1" />).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'adamw-muon-and-lbfgs',
      number: '4.2.2',
      title: 'Adaptive Preconditioning (AdamW), Orthogonalized Momentum (Muon) & L-BFGS',
      depth: 'sota',
      summary:
        'Start from a plain-English optimizer map, hand-trace AdamW decoupled weight decay vs. L₂ and a 2×2 Muon matrix orthogonalization, and master L-BFGS two-loop curvature.',
      prerequisites: ['condition-number-and-momentum'],
      terms: [
        'Adaptive Moment Estimation with Decoupled Weight Decay (AdamW)',
        'Exponential Moving Average (EMA)',
        'MomentUm Orthogonalized by Newton–Schulz (Muon)',
        'Singular Value Decomposition (SVD)',
        'Limited-Memory Broyden–Fletcher–Goldfarb–Shanno (L-BFGS)',
      ],
      slides: [
        {
          id: 'modern-optimizers-vocabulary-primer',
          title: 'Three Smart Speed Controls: AdamW, Muon & L-BFGS Primer',
          subtitle: 'How modern optimizers tame stretched valleys and noisy gradients without inverting a giant Hessian matrix',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'AdamW tunes each individual weight dial, Muon balances entire 2D matrices across rotated directions, and L-BFGS replays recent slope changes to mimic Newton cheaply.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ThreeOptimizersAnalogySvg />
              <div style={GRID_2_STYLE}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. Plain-English Terms: EMA, AdamW &amp; Decoupled Decay
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>Exponential Moving Average (EMA):</strong> a fading memory average that weights recent
                        gradients heavily and older ones less (controlled by decay factor <MathFormula tex="\beta" />).
                      </li>
                      <li>
                        <strong>AdamW:</strong> tracks both the average gradient (<MathFormula tex="m" />) and average
                        squared size (<MathFormula tex="v" />) per weight, shrinking weights directly via{' '}
                        <strong>decoupled weight decay</strong> so noisy weights do not dodge regularization.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Plain-English Terms: Muon, Newton–Schulz, SVD &amp; L-BFGS
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>SVD (Singular Value Decomposition):</strong> splits any 2D matrix into perpendicular
                        stretch directions and their stretch amounts (<em>singular values</em> <MathFormula tex="\sigma_i" />).
                      </li>
                      <li>
                        <strong>Muon &amp; Newton–Schulz:</strong> flattens all <MathFormula tex="\sigma_i" /> toward the
                        same size using 5 fast matrix multiplies (<em>Newton–Schulz</em>) instead of slow SVD!
                      </li>
                      <li>
                        <strong>L-BFGS:</strong> keeps the last <MathFormula tex="m \approx 10" /> step/gradient changes
                        to mimic <MathFormula tex="H^{-1}\nabla f" /> in tiny memory.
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
                In a giant neural network with billions of knobs, some knobs receive huge noisy gradients on every batch
                while others barely twitch—and weights inside a 2D matrix layer interact along <em>tilted</em>{' '}
                directions. Standard momentum treats every knob identically, so one learning rate is either way too
                fast for the noisy knobs or painfully slow for the quiet ones.
              </p>
              <p>
                <strong>How to read the three cards above:</strong> Think of the three modern workhorses as answering
                increasingly rich geometry questions. <strong>AdamW</strong> acts like an automatic volume knob on each
                individual weight (dividing by its running noise size <MathFormula tex="\sqrt{\hat{v}}" />).{' '}
                <strong>Muon</strong> zooms out from individual numbers to whole 2D matrices—equalizing stretch across
                all rotated directions at once with half the memory of AdamW. <strong>L-BFGS</strong> acts like a
                scientist keeping a short notebook of the last 10 step-and-slope changes to sketch the bowl’s curvature
                whenever gradients are clean (no mini-batch noise!).
              </p>
            </>
          ),
          terms: [
            'Adaptive Moment Estimation with Decoupled Weight Decay (AdamW)',
            'MomentUm Orthogonalized by Newton–Schulz (Muon)',
            'Limited-Memory Broyden–Fletcher–Goldfarb–Shanno (L-BFGS)',
          ],
        },
        {
          id: 'adamw-diagonal-preconditioning-decoupled-decay',
          title: 'AdamW: Diagonal Preconditioning & Decoupled Weight Decay',
          subtitle: 'Adaptive Moment Estimation with Decoupled Weight Decay (AdamW) via Exponential Moving Averages (EMA)',
          tag: 'Internals · Diagonal Preconditioner',
          fragments: 1,
          takeaway:
            'AdamW preconditions each coordinate independently by 1/√v̂ₜ while applying weight decay directly to weights—fixing the coupled-L₂ bug where large-gradient weights received almost no decay.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Adaptive Moment Estimation with Decoupled Weight Decay (AdamW)"
                filename="adamw_step.py"
                language="python"
                code={ADAMW_STEP_CODE}
                steps={[
                  {
                    title: 'Update first & second Exponential Moving Averages (EMA)',
                    lines: [2, 3, 4],
                    tag: 'Moments (m, v)',
                    explanation:
                      'm tracks the running mean gradient (momentum) while v tracks the uncentered second moment E[g²] coordinate-wise, storing two d-length optimizer states.',
                  },
                  {
                    title: 'Apply cold-start bias correction',
                    lines: [6, 7, 8],
                    tag: 'Bias Correction',
                    explanation:
                      'Because m and v start at 0, dividing by (1 − β^t) removes downward bias during the first ~1/(1 − β₂) steps (critical when β₂ = 0.999!).',
                  },
                  {
                    title: 'Apply decoupled weight decay before adaptive step',
                    lines: [10, 11, 12],
                    tag: 'Decoupled Decay',
                    explanation:
                      'Multiplying theta by (1 − lr*wd) shrinks weights uniformly regardless of √v̂_t. Coupled L₂ regularization erroneously divided wd*theta by √v̂_t, weakening decay on noisy parameters!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                    Why Coupled L₂ ≠ Decoupled Weight Decay in Adaptive Optimizers
                  </div>
                  <MathFormula
                    tex="\text{Adam + } L_2: \;\; \theta_{t+1} = \theta_t - \alpha \frac{\hat{m}_t + \gamma \theta_t}{\sqrt{\hat{v}_t} + \epsilon} \qquad \text{vs.} \qquad \text{AdamW}: \;\; \theta_{t+1} = (1 - \alpha\gamma)\theta_t - \alpha \frac{\hat{m}_t}{\sqrt{\hat{v}_t} + \epsilon}"
                    display
                  />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Under vanilla SGD, adding <MathFormula tex="\frac{\gamma}{2}\|\theta\|_2^2" /> to the loss is
                mathematically identical to weight decay <MathFormula tex="(1 - \alpha\gamma)\theta_t" />. Under{' '}
                <strong>AdamW</strong>, that equivalence breaks because dividing <MathFormula tex="\gamma \theta_t" />{' '}
                by <MathFormula tex="\sqrt{\hat{v}_t}" /> causes parameters with huge gradient magnitudes to get
                decayed far <em>less</em> than quiet parameters! Pulling weight decay outside the division restores
                clean, predictable shrinkage.
              </p>
              <Callout kind="production" title="AdamW Optimizer State Memory Tax">
                Maintaining <MathFormula tex="m_t" /> and <MathFormula tex="v_t" /> in 32-bit floating point alongside a
                master parameter copy adds <MathFormula tex="12\text{ bytes/parameter}" />—the single largest memory
                consumer during distributed Large Language Model (LLM) training!
              </Callout>
            </>
          ),
          terms: [
            'Adaptive Moment Estimation with Decoupled Weight Decay (AdamW)',
            'Exponential Moving Average (EMA)',
          ],
          references: [
            {
              label: 'Adam: A Method for Stochastic Optimization',
              authors: 'Kingma, D. P. & Ba, J.',
              venue: 'International Conference on Learning Representations (ICLR)',
              year: 2015,
            },
            {
              label: 'Decoupled Weight Decay Regularization',
              authors: 'Loshchilov, I. & Hutter, F.',
              venue: 'International Conference on Learning Representations (ICLR)',
              year: 2019,
            },
          ],
        },
        {
          id: 'adamw-2step-hand-trace',
          title: 'Two-Step Hand Trace: Coupled L₂ Adam vs. Decoupled AdamW',
          subtitle: 'Watch a noisy weight (|g| = 10) and a quiet weight (|g| = 0.01) receive wildly unfair decay under Coupled L₂',
          tag: 'Worked Trace · Exact Numbers',
          fragments: 1,
          takeaway:
            'Under Coupled L₂, dividing γθ by √v̂ shrinks the quiet weight ~48× harder than the noisy weight (−0.095 vs −0.002 on Step 1). AdamW shrinks both identically by −0.020 (2.0%)!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                  Setup: θ₀ = 1.0, α = 0.1, wd (γ) = 0.2, β₁ = 0.9, β₂ = 0.999, Zero-Mean Alternating Gradients g₁ = +g, g₂ = −g
                </div>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  Because <MathFormula tex="g_1 = +g" /> and <MathFormula tex="g_2 = -g" /> oscillate around zero, any
                  fair regularizer should shrink Weight A and Weight B at the exact same rate (<MathFormula tex="\alpha \gamma = 0.02" /> per step)!
                </div>
              </div>
              <Fragment index={1} focusMode="highlight">
                <StateTrace
                  title="Exact 2-Step Comparison: Weight A (|g| = 10) vs. Weight B (|g| = 0.01)"
                  columns={['Step & Optimizer', 'Weight A (Noisy |g|=10)', 'Weight B (Quiet |g|=0.01)']}
                  steps={[
                    {
                      label: 't = 1: Coupled L₂ (Adam)',
                      summary: 'Weight A’s huge √v̂ = 10.2 crushes its decay term down to −0.002; Weight B gets slammed by −0.095!',
                      status: 'fault',
                      state: {
                        'A: √v̂ & decay step': '10.200 | −0.00196',
                        'A: θ₁': '0.90000',
                        'B: √v̂ & decay step': '0.210 | −0.09524',
                        'B: θ₁': '0.90000',
                      },
                    },
                    {
                      label: 't = 2: Coupled L₂ (Adam)',
                      summary: 'Now the gap explodes into θ₂: noisy A drifts UP to 0.903 while quiet B plunges to 0.801!',
                      status: 'fault',
                      state: {
                        'A: √v̂ & decay step': '10.012 | −0.00180',
                        'A: θ₂': '0.90336 (barely shrunk!)',
                        'B: √v̂ & decay step': '0.191 | −0.09422',
                        'B: θ₂': '0.80110 (shrunk 10× more!)',
                      },
                    },
                    {
                      label: 't = 1: AdamW (Decoupled)',
                      summary: 'Weight decay multiplies θ directly by (1 − 0.02) = 0.98—identical −0.02000 shrinkage on BOTH!',
                      status: 'ok',
                      state: {
                        'A: decay step': '−0.02000 (exact 2%)',
                        'A: θ₁': '0.88000',
                        'B: decay step': '−0.02000 (exact 2%)',
                        'B: θ₁': '0.88000',
                      },
                    },
                    {
                      label: 't = 2: AdamW (Decoupled)',
                      summary: 'Both weights land at the exact same θ₂ = 0.86766—perfectly fair, scale-invariant regularization!',
                      status: 'ok',
                      state: {
                        'A: decay step': '−0.01760 (exact 2%)',
                        'A: θ₂': '0.86766',
                        'B: decay step': '−0.01760 (exact 2%)',
                        'B: θ₂': '0.86766',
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
                Stare at Step 1 of Coupled L₂ for a second—this single arithmetic check explains why virtually every
                modern Transformer switched from Adam to <strong>AdamW</strong>! When we add{' '}
                <MathFormula tex="\gamma \theta_0 = 0.2" /> directly inside the gradient of Weight A (
                <MathFormula tex="g_1 = 10.0" />), the denominator becomes{' '}
                <MathFormula tex="\sqrt{\hat{v}_1} = 10.2" />, crushing the decay step to{' '}
                <MathFormula tex="-0.1 \times 0.2 / 10.2 = -0.00196" />. On Weight B (<MathFormula tex="g_1 = 0.01" />),
                the denominator is just <MathFormula tex="0.21" />, so the decay step swells to{' '}
                <MathFormula tex="-0.1 \times 0.2 / 0.21 = -0.09524" />—nearly <strong>49× stronger</strong>!
              </p>
              <p>
                By Step 2, the difference hits the weights directly: noisy Weight A actually ticks <em>upward</em> to{' '}
                <MathFormula tex="0.90336" /> while quiet Weight B drops all the way to{' '}
                <MathFormula tex="0.80110" />. Under <strong>AdamW</strong>, weight decay bypasses{' '}
                <MathFormula tex="\sqrt{\hat{v}_t}" /> completely, so both weights shrink by the exact same 2% per
                step (<MathFormula tex="1.0 \to 0.88000 \to 0.86766" />).
              </p>
            </>
          ),
          terms: ['Adaptive Moment Estimation with Decoupled Weight Decay (AdamW)'],
        },
        {
          id: 'muon-orthogonalized-momentum-newton-schulz',
          title: 'Muon: Orthogonalized Matrix Momentum via Newton–Schulz',
          subtitle: 'MomentUm Orthogonalized by Newton–Schulz (Muon) replaces Singular Value Decomposition (SVD) with 5 fast matrix multiplies',
          tag: 'State of the Art · Spectral Preconditioning',
          fragments: 2,
          takeaway:
            'Muon treats 2D weight gradients as matrices rather than flat vectors—using 5 quintic Newton–Schulz iterations to approximate the polar factor UVᵀ without Singular Value Decomposition (SVD).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AdamwVsMuonGeometrySvg />
              <div style={GRID_2_STYLE}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Spectral Steepest Descent (Polar Factor UVᵀ)
                    </div>
                    <MathFormula
                      tex="M_t = \beta M_{t-1} + G_t \in \mathbb{R}^{m \times n}, \qquad \operatorname{Ortho}(M_t) = U V^T \;\;\text{where } M_t = U \Sigma V^T"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Quick SVD reminder: <MathFormula tex="M_t = U \Sigma V^T" /> rotates inputs (<MathFormula tex="V^T" />),
                      stretches by singular values <MathFormula tex="\sigma_i" /> inside <MathFormula tex="\Sigma" />, and
                      rotates outputs (<MathFormula tex="U" />). Replacing every <MathFormula tex="\sigma_i &gt; 0" /> with{' '}
                      <MathFormula tex="1" /> gives <MathFormula tex="U V^T" />—equal speed along <em>every</em> rotated
                      direction!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. 5-Step Quintic Newton–Schulz (Zero SVD!)
                    </div>
                    <MathFormula
                      tex="X_0 = \frac{M_t}{\|M_t\|_F}, \qquad X_{k+1} = a X_k + b (X_k X_k^T) X_k + c (X_k X_k^T)^2 X_k"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Here the Frobenius norm <MathFormula tex="\|M_t\|_F = \sqrt{\sum_{ij} M_{ij}^2}" /> simply scales
                      all <MathFormula tex="\sigma_i \le 1" />. Then 5 GPU-friendly matrix multiplies with{' '}
                      <MathFormula tex="(a, b, c) = (3.4445, -4.7750, 2.0315)" /> flatten the spectrum using only ONE
                      buffer <MathFormula tex="M_t" /> (half AdamW’s state!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read the two panels above:</strong> Panel A shows why AdamW can still struggle on 2D
                weight matrices. The dashed orange rectangle shows that AdamW equalizes the horizontal and vertical
                coordinate axes—but the true steep/flat directions of the blue ellipse are <em>rotated</em> diagonally!
                Panel B shows what <strong>Muon</strong> does: it pushes the stretched blue ellipse straight into a
                balanced green circle, equalizing every rotated singular value regardless of how the matrix is oriented.
              </p>
              <p>
                Why doesn’t Muon call exact SVD? Because SVD is sequential and painfully slow on modern Graphics
                Processing Units (GPUs), whereas matrix multiplication runs at peak tensor-core speed in 16-bit BF16!
                Unlike classic cubic Newton–Schulz (<MathFormula tex="1.5X - 0.5X^3" />), the tuned quintic polynomial
                has steep initial slope <MathFormula tex="a = 3.4445" /> near zero, lifting tiny singular values from{' '}
                <MathFormula tex="0.02" /> to <MathFormula tex="\approx 0.68" /> in just 5 matrix-multiply steps.
              </p>
              <Callout kind="research" title="Hybrid Muon + AdamW in Large Language Models (LLMs)">
                Muon is defined specifically for 2D linear hidden-layer weight matrices (attention projections, MLP
                blocks). In <strong>Large Language Model (LLM)</strong> training, 1D biases, normalization scales, and
                token embeddings/unembeddings still use AdamW alongside Muon for hidden 2D layers!
              </Callout>
            </>
          ),
          terms: [
            'MomentUm Orthogonalized by Newton–Schulz (Muon)',
            'Singular Value Decomposition (SVD)',
          ],
          references: [
            {
              label: 'Muon: An Optimizer for Hidden Layers in Neural Networks',
              authors: 'Jordan, K., Jin, Y., Boza, V., You, J., Cesista, F., Newhouse, L., & Bernstein, J.',
              venue: 'Technical Report / Keller Jordan Blog',
              year: 2024,
            },
            {
              label: 'Old Optimizer, New Norm: An Anthology',
              authors: 'Bernstein, J. & Newhouse, L.',
              venue: 'arXiv:2409.20325',
              year: 2024,
            },
          ],
        },
        {
          id: 'muon-2x2-skewed-hand-trace',
          title: 'Tiny 2×2 Hand Trace: Orthogonalizing a Rotated Skewed Matrix',
          subtitle: 'Why entry-wise scaling collapses M = [[0.6, 0.4], [0.4, 0.6]] to rank 1—while Muon restores both directions!',
          tag: 'Worked Trace · Exact Numbers',
          fragments: 1,
          takeaway:
            'On a 45°-rotated matrix with singular values 1.0 and 0.2 (5:1 skew), entry-wise sign outputs [[+1, +1], [+1, +1]] (rank 1, ratio ∞!), whereas 5 Newton–Schulz steps reach [[0.759, −0.037], [−0.037, 0.759]] (ratio 1.10×!).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MuonMatrix2x2Svg />
              <Fragment index={1} focusMode="highlight">
                <div style={GRID_2_STYLE}>
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      Check Eigenvalues by Mental Math!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="M = \begin{bmatrix}0.6 & 0.4\\0.4 & 0.6\end{bmatrix}" />: along{' '}
                      <MathFormula tex="(1, 1)" /> it stretches by <MathFormula tex="0.6 + 0.4 = 1.0" />; along{' '}
                      <MathFormula tex="(1, -1)" /> it shrinks by <MathFormula tex="0.6 - 0.4 = 0.2" /> (a{' '}
                      <strong>5:1</strong> skew rotated 45°!). Entry-wise sign sees four positive numbers and outputs
                      all <MathFormula tex="+1" />s—giving <MathFormula tex="1 - 1 = 0" /> along{' '}
                      <MathFormula tex="(1, -1)" />!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      Muon Newton–Schulz Trace (k = 0 → 1 → 5)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                      <div>
                        <MathFormula tex="k=0" />: <MathFormula tex="\|M\|_F = \sqrt{1.04} \approx 1.020" />,{' '}
                        <MathFormula tex="\sigma = (0.981, 0.196)" /> (<strong>5.00×</strong>)
                      </div>
                      <div>
                        <MathFormula tex="k=1" />: <MathFormula tex="X_1 = \begin{bmatrix}0.679 & 0.039\\0.039 & 0.679\end{bmatrix}" />,{' '}
                        <MathFormula tex="\sigma = (0.717, 0.640)" /> (<strong>1.12×!</strong>)
                      </div>
                      <div>
                        <MathFormula tex="k=5" />: <MathFormula tex="X_5 = \begin{bmatrix}0.759 & -0.037\\-0.037 & 0.759\end{bmatrix}" />,{' '}
                        <MathFormula tex="\sigma = (0.722, 0.797)" /> (<strong>1.10×!</strong>)
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This tiny <MathFormula tex="2 \times 2" /> matrix is one of the sharpest mental models in modern deep
                learning. Because <MathFormula tex="M = \begin{bmatrix}0.6 & 0.4\\0.4 & 0.6\end{bmatrix}" /> is
                symmetric positive definite, its true polar factor <MathFormula tex="UV^T" /> is literally the identity
                matrix <MathFormula tex="I = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}" />—equal push along both{' '}
                <MathFormula tex="(1, 1)" /> and <MathFormula tex="(1, -1)" />!
              </p>
              <p>
                Look at what happens if you only process entries one scalar at a time (like sign-SGD or steady-state
                diagonal AdamW with equal entry scales): every entry of <MathFormula tex="M" /> is positive, so the
                update turns into <MathFormula tex="\begin{bmatrix}+1 & +1\\+1 & +1\end{bmatrix}" />. Its two rows are
                identical—a rank-1 matrix that completely <strong>deletes</strong> the{' '}
                <MathFormula tex="(1, -1)" /> direction! Now look at Muon: after just <strong>1</strong> quintic
                Newton–Schulz matrix multiply, the off-diagonal entries collapse from <MathFormula tex="0.392" /> down
                to <MathFormula tex="0.039" /> and the singular-value ratio plunges from <MathFormula tex="5.00\times" />{' '}
                to <MathFormula tex="1.12\times" />. By step 5, it is nearly a clean scalar multiple of the identity!
              </p>
            </>
          ),
          terms: [
            'MomentUm Orthogonalized by Newton–Schulz (Muon)',
            'Singular Value Decomposition (SVD)',
          ],
        },
        {
          id: 'lbfgs-two-loop-quasi-newton',
          title: 'L-BFGS: Two-Loop Quasi-Newton Curvature in O(md) Memory',
          subtitle: 'Limited-Memory Broyden–Fletcher–Goldfarb–Shanno (L-BFGS) for deterministic & scientific optimization',
          tag: 'Internals · Quasi-Newton Solver',
          fragments: 1,
          takeaway:
            'L-BFGS reconstructs an implicit inverse-Hessian vector product H_k ∇f_k in O(md) time and memory using only the last m ≈ 10 secant pairs (s_i, y_i)—achieving superlinear convergence without O(d²) matrices.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Limited-Memory BFGS (L-BFGS) Two-Loop Recursion"
                filename="lbfgs_two_loop.py"
                language="python"
                code={LBFGS_TWO_LOOP_CODE}
                steps={[
                  {
                    title: 'Backward pass accumulates secant inner products',
                    lines: [2, 3, 4, 5, 6, 7, 8, 9],
                    tag: 'Loop 1 (Newest → Oldest)',
                    explanation:
                      'Walks backward over the last m step differences s_i = x_{i+1} − x_i and gradient differences y_i = g_{i+1} − g_i, stripping out curvature already captured along recent directions.',
                  },
                  {
                    title: 'Scale seed Hessian H₀ = γI from latest secant',
                    lines: [10, 11],
                    tag: 'Spectral Seed γ',
                    explanation:
                      'γ = (sᵀy)/(yᵀy) estimates the inverse curvature along the newest step, keeping the search direction well-scaled even before line search.',
                  },
                  {
                    title: 'Forward pass injects inverse-Hessian corrections',
                    lines: [12, 13, 14, 15, 16],
                    tag: 'Loop 2 (Oldest → Newest)',
                    explanation:
                      'Computes −H_k ∇f_k strictly via 4m vector dot/axpy operations—never materializing a d × d matrix! Positive definiteness holds as long as dot(y_i, s_i) > 0.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    Optimizer Landscape: Memory, Per-Step Cost &amp; Best Regime
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Optimizer</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Extra State</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Preconditioning Geometry</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Sweet Spot</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>SGD + NAG</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>1d</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Isotropic velocity</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Well-conditioned vision / convex</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>AdamW</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>2d</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Diagonal entry-wise 1/√v̂</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Noisy Large Language Model (LLM) 1D+2D</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>Muon</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>1d</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>2D matrix polar UVᵀ</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Hidden 2D layers in Large Language Models (LLMs)</td>
                        </tr>
                        <tr>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>L-BFGS</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>2md (m≈10)</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Low-rank quasi-Newton H_k⁻¹</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Full-batch convex / physics / reward fitting</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Here is the key intuition behind a <em>secant pair</em> <MathFormula tex="(s_i, y_i)" />: if you take a
                step <MathFormula tex="s_i = x_{i+1} - x_i" /> and observe how much the slope changes (
                <MathFormula tex="y_i = \nabla f_{i+1} - \nabla f_i" />), the ratio of slope change to step length
                estimates the bowl’s curvature along <MathFormula tex="s_i" />—just like estimating a 1D second
                derivative from two slope readings! L-BFGS stores only the last <MathFormula tex="m \approx 10" />{' '}
                pairs and uses two short dot-product loops to compute <MathFormula tex="-H_k \nabla f_k" /> directly,
                never touching a <MathFormula tex="d \times d" /> matrix.
              </p>
              <p>
                Why doesn’t <strong>L-BFGS</strong> replace AdamW on noisy mini-batch training? Because comparing slopes
                across <em>different</em> random mini-batches measures batch sampling noise instead of true bowl
                curvature—frequently violating the positive-curvature check <MathFormula tex="s_i^T y_i &gt; 0" /> and
                breaking the line search. Whenever gradients are clean (full-batch logistic regression, scientific
                inverse problems, physics simulations, and reward-head fitting), L-BFGS remains the gold standard!
              </p>
            </>
          ),
          terms: ['Limited-Memory Broyden–Fletcher–Goldfarb–Shanno (L-BFGS)'],
          references: [
            {
              label: 'On the Limited Memory BFGS Method for Large Scale Optimization',
              authors: 'Liu, D. C. & Nocedal, J.',
              venue: 'Mathematical Programming, 45(1–3), pp. 503–528',
              year: 1989,
            },
            {
              label: 'Numerical Optimization (Chapter 7: Large-Scale Unconstrained Optimization)',
              authors: 'Nocedal, J. & Wright, S. J.',
              venue: 'Springer (2nd ed.)',
              year: 2006,
            },
          ],
        },
        {
          id: 'kkt-gradient-convergence-interactive-lab',
          title: 'Interactive Lab: KKT Duality, Conditioning & Preconditioners',
          subtitle: 'Predict–Observe–Explain (POE) across KKT active sets, duality gaps, κ = 25 zig-zagging, and Muon orthogonalization',
          tag: 'Interactive Lab · Section 4.2.2',
          fragments: 0,
          takeaway:
            'Constrained optimality balances gradients inside the active constraint cone (KKT), while unconstrained convergence speed hinges on shrinking effective condition number κ via momentum or spectral preconditioning.',
          visual: <KktGradientConvergenceLab />,
          notes: (
            <>
              <p>
                Work through all four presets using the Step-0 <strong>Predict–Observe–Explain (POE)</strong> habit:
                pick your guess <em>before</em> clicking <strong>Next</strong>, then compare your intuition against the
                live numbers on canvas:
              </p>
              <ol>
                <li>
                  <strong>KKT Active Set:</strong> Notice the open air gap between <MathFormula tex="x^* = (1, 1)" />{' '}
                  and Fence 2 (<MathFormula tex="g_2 = -0.5 &lt; 0" />), forcing <MathFormula tex="\lambda_2^* = 0" />{' '}
                  while <MathFormula tex="-\nabla f_0(1, 1) = 1.0\,\nabla g_1" />.
                </li>
                <li>
                  <strong>Weak vs. Strong Duality:</strong> Trace the concave dome <MathFormula tex="g(\lambda)" />{' '}
                  peaking at <MathFormula tex="d^* = 0.3 &lt; p^* = 1.0" /> on a discrete binary constraint where no
                  strict convex interior exists.
                </li>
                <li>
                  <strong>Condition κ &amp; Momentum:</strong> Compare 12 steps of zig-zagging GD (
                  <MathFormula tex="x_1 = 0.785, x_2 = +0.081" />) against Nesterov lookahead momentum (
                  <MathFormula tex="x_1 = 0.467, x_2 = 0.000" />).
                </li>
                <li>
                  <strong>Muon vs. AdamW &amp; L-BFGS:</strong> Watch 5 quintic Newton–Schulz iterations compress a{' '}
                  <MathFormula tex="50:1" /> rotated singular spectrum down to <MathFormula tex="1.02:1" />—compare the
                  dashed cubic curve lagging behind at <MathFormula tex="6.6\times" />!
                </li>
              </ol>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Karush–Kuhn–Tucker (KKT) Conditions',
            'MomentUm Orthogonalized by Newton–Schulz (Muon)',
          ],
        },
        {
          id: 'check-adamw-muon-lbfgs',
          title: 'Diagnostic Check: AdamW, Muon & L-BFGS Preconditioning',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.2',
          fragments: 0,
          takeaway:
            'AdamW scales entries diagonally with decoupled weight decay; Muon orthogonalizes 2D momentum matrices via Newton–Schulz; L-BFGS approximates H⁻¹∇f via m secant pairs in deterministic regimes.',
          visual: (
            <CheckQuestion
              scenario="A Machine Learning (ML) systems team is pretraining a 7B-parameter Transformer and wants basis-invariant spectral preconditioning for its 2D hidden-layer weight matrices while keeping optimizer state memory at 1× (rather than AdamW’s 2× m, v buffers)."
              prompt="Which update rule achieves both 1× momentum state and basis-invariant matrix orthogonalization without calling an expensive Singular Value Decomposition (SVD)?"
              options={[
                {
                  id: 'a',
                  label: 'Coupled L₂ Adam, adding γθ inside the gradient before dividing by √v̂_t',
                  detail: 'Still stores 2× state (m, v), uses axis-aligned diagonal scaling, and weakens decay on large gradients.',
                },
                {
                  id: 'b',
                  label: 'Limited-Memory BFGS (L-BFGS) with m = 10 secant pairs on noisy mini-batches',
                  detail: 'Requires 2md extra state (20× for m=10) and breaks when mini-batch noise violates sᵢᵀyᵢ > 0.',
                },
                {
                  id: 'c',
                  label: 'Muon, running 5 quintic Newton–Schulz matrix steps on the single 2D momentum buffer M_t',
                  detail: 'Stores only M_t (1× state) and drives singular values toward uniform scale via UVᵀ approximation.',
                },
                {
                  id: 'd',
                  label: 'AdamW with β₂ = 0.999 and decoupled weight decay (1 − αγ)θ',
                  detail: 'Fixes decoupled decay, but still stores 2× buffers (m, v) and scales strictly entry-by-entry.',
                },
              ]}
              correctId="c"
              explanation="MomentUm Orthogonalized by Newton–Schulz (Muon) stores only a single momentum buffer M_t (1× memory vs. AdamW’s 2× m and v) and applies 5 fast quintic Newton–Schulz matrix multiplies to approximate the orthogonal polar factor UVᵀ—providing basis-invariant spectral preconditioning without SVD."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why (c) is right:</strong> Both requirements in the prompt point straight to{' '}
                <strong>Muon</strong>: it holds just <em>one</em> momentum buffer <MathFormula tex="M_t" /> (1× extra
                memory) and uses 5 GPU-friendly quintic Newton–Schulz matrix multiplies to approximate the polar factor{' '}
                <MathFormula tex="UV^T" />, equalizing rotated singular directions without calling slow SVD!
              </p>
              <p>
                <strong>Why the distractors fail:</strong> Option <strong>(a)</strong> (Coupled L₂ Adam) fails all three
                tests: it uses 2× memory (<MathFormula tex="m, v" />), scales axis-by-axis (missing rotated skew), and
                suffers the unfair weight-decay bug from our 2-step trace. Option <strong>(b)</strong> (L-BFGS) balloons
                memory to <MathFormula tex="2m = 20\times" /> parameters and falls apart when random mini-batch noise
                corrupts the secant curvature pairs <MathFormula tex="(s_i, y_i)" />. Option <strong>(d)</strong>{' '}
                (AdamW) cleanly fixes decoupled weight decay, yet it still pays 2× state memory and only rescales
                individual entries diagonally rather than orthogonalizing the full 2D matrix. In real LLM stacks, teams
                combine them: <strong>Muon</strong> for hidden 2D weight matrices and <strong>AdamW</strong> for 1D
                biases, norms, and embeddings!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
