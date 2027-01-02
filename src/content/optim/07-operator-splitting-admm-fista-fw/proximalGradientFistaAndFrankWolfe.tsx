import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

const FISTA_RESTART_CODE = `def fista_adaptive_restart(grad_f, prox_g, x0, L, max_iters=200):
    x = x_prev = y = x0.copy()
    t = 1.0
    eta = 1.0 / L

    for _ in range(max_iters):
        # 1. Forward-backward split: O(d) gradient + cheap single-block proximal
        x_next = prox_g(y - eta * grad_f(y), eta)

        # 2. O'Donoghue-Candes gradient-momentum adaptive restart test
        if dot(y - x_next, x_next - x) > 0.0:
            t_next = 1.0          # Kill stale inertia when gradient opposes step!
            y_next = x_next.copy()
        else:
            t_next = 0.5 * (1.0 + sqrt(1.0 + 4.0 * t * t))
            beta = (t - 1.0) / t_next
            y_next = x_next + beta * (x_next - x)

        x_prev, x, y, t = x, x_next, y_next, t_next
    return x`;

function ForwardBackwardSplitSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of monolithic KKT Hessian factorization costing O(d^3) versus forward-backward proximal splitting costing O(d) per step"
    >
      <defs>
        <marker id="fb-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="34" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Monolithic KKT / Interior-Point Solve
      </text>
      <text x="30" y="51" fontSize="9.2" fill="var(--text-muted)">
        Couples f(x) + g(x) inside one giant linear system per step
      </text>
      <rect x="44" y="68" width="326" height="60" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="207" y="93" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Factor Dense / Coupled KKT Matrix
      </text>
      <text x="207" y="113" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        O(d³) FLOPs, O(d²) RAM — stalls at d = 10⁵!
      </text>
      <text x="207" y="156" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Struggles with sharp nonsmooth corners like ‖x‖₁ or ‖X‖_*
      </text>
      <text x="207" y="176" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        100×–10,000× slower per step on sparse ML
      </text>

      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="34" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Operator Splitting: Forward ∇f + Backward prox_g
      </text>
      <text x="436" y="51" fontSize="9.2" fill="var(--text-muted)">
        Divide-and-conquer: cheap matvec + elementwise shrink
      </text>
      <rect x="440" y="70" width="152" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="516" y="95" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Forward ∇f
      </text>
      <text x="516" y="114" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        y − η∇f(y) : O(nnz)
      </text>

      <line x1="592" y1="99" x2="624" y2="99" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fb-arr)" />

      <rect x="628" y="70" width="160" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="708" y="95" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. Backward prox_g
      </text>
      <text x="708" y="114" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (I + η∂g)⁻¹ : O(d)
      </text>

      <text x="613" y="156" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Zero matrix inversions; produces exact 0 sparsity!
      </text>
      <text x="613" y="176" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        FISTA reaches O(1/k²) rate with 1 momentum vector!
      </text>
    </svg>
  );
}

function Lasso1dTraceSvg() {
  // Number line from -1 to 3.5 -> x in [70, 750]
  const mapX = (val: number) => 70 + ((val + 1) / 4.5) * 680;
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="1D number line trace of two ISTA soft-thresholding steps on f(x) = 0.5(x - 3)^2 + |x| starting from x0 = 0 with eta = 0.5"
    >
      <defs>
        <marker id="lasso-fwd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="lasso-shr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--text)">
        1D ISTA Hand Trace: min ½(x − 3)² + |x|   (x₀ = 0, η = 0.5, threshold τ = η·1 = 0.5, x* = 2.0)
      </text>

      {/* Dead zone [-0.5, 0.5] */}
      <rect
        x={mapX(-0.5)}
        y="96"
        width={mapX(0.5) - mapX(-0.5)}
        height="34"
        rx="6"
        fill="var(--warn-soft)"
        stroke="var(--warn)"
        strokeWidth="1.3"
        strokeDasharray="4 3"
      />
      <text x={mapX(0)} y="148" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--warn)">
        Dead Zone [−0.5, +0.5] → shrinks to EXACT 0
      </text>

      {/* Main axis */}
      <line x1="56" y1="113" x2="770" y2="113" stroke="var(--border-strong)" strokeWidth="1.8" />
      {[-0.5, 0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0].map((v) => (
        <g key={v}>
          <line x1={mapX(v)} y1="107" x2={mapX(v)} y2="119" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x={mapX(v)} y="131" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {v.toFixed(1)}
          </text>
        </g>
      ))}

      {/* Optimum marker */}
      <circle cx={mapX(2.0)} cy="113" r="6" fill="var(--purple)" />
      <text x={mapX(2.0)} y="172" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        x* = 2.0 (true optimum)
      </text>
      <circle cx={mapX(3.0)} cy="113" r="4.5" fill="var(--text-muted)" />
      <text x={mapX(3.0)} y="172" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        unreg. min = 3.0
      </text>

      {/* Step 1: x0=0 -> v1=1.5 -> x1=1.0 */}
      <circle cx={mapX(0)} cy="113" r="5" fill="var(--accent)" />
      <path
        d={`M ${mapX(0)} 104 Q ${(mapX(0) + mapX(1.5)) / 2} 50 ${mapX(1.5) - 4} 102`}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        markerEnd="url(#lasso-fwd)"
      />
      <text x={mapX(0.72)} y="66" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1a. forward: 0 − 0.5(−3) = 1.5
      </text>
      <path
        d={`M ${mapX(1.5)} 104 Q ${(mapX(1.5) + mapX(1.0)) / 2} 78 ${mapX(1.0) + 4} 102`}
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2"
        markerEnd="url(#lasso-shr)"
      />
      <text x={mapX(1.25)} y="84" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1b. shrink −0.5
      </text>
      <circle cx={mapX(1.0)} cy="113" r="5.2" fill="var(--ok)" />

      {/* Step 2: x1=1.0 -> v2=2.0 -> x2=1.5 */}
      <path
        d={`M ${mapX(1.0)} 122 Q ${(mapX(1.0) + mapX(2.0)) / 2} 166 ${mapX(2.0) - 4} 122`}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.9"
        strokeDasharray="4 2"
        markerEnd="url(#lasso-fwd)"
      />
      <text x={mapX(1.46)} y="156" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        2a. v₂ = 2.0
      </text>
      <path
        d={`M ${mapX(2.0)} 104 Q ${(mapX(2.0) + mapX(1.5)) / 2} 72 ${mapX(1.5) + 4} 102`}
        fill="none"
        stroke="var(--ok)"
        strokeWidth="1.9"
        strokeDasharray="4 2"
        markerEnd="url(#lasso-shr)"
      />
      <text x={mapX(1.79)} y="79" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2b. x₂ = 1.5
      </text>
      <circle cx={mapX(1.5)} cy="113" r="5.2" fill="var(--teal)" />

      {/* Legend tag */}
      <rect x="546" y="46" width="240" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="560" y="65" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        x₀=0.0 → x₁=1.0 → x₂=1.5 → … → 2.0
      </text>
      <text x="560" y="81" fontSize="8.1" fill="var(--text-muted)">
        Gap to x* halves each step (2 → 1 → 0.5)!
      </text>
    </svg>
  );
}

function FrankWolfeVsPgdSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Projected Gradient Descent stepping outside and projecting via O(n^3) SVD versus Frank-Wolfe stepping strictly inside toward Linear Minimization Oracle atom vertices"
    >
      <defs>
        <marker id="fw-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="fw-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="30" y="34" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        A. Projected GD: Step Out → Expensive Projection Π_C
      </text>
      <text x="30" y="51" fontSize="9.2" fill="var(--text-muted)">
        Requires full O(n³) SVD on nuclear-norm balls every step
      </text>
      <polygon points="207,70 122,122 207,170 292,122" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <circle cx="170" cy="134" r="4.5" fill="var(--accent)" />
      <line x1="170" y1="134" x2="112" y2="80" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 2" />
      <line x1="112" y1="80" x2="152" y2="104" stroke="var(--warn)" strokeWidth="2.2" markerEnd="url(#fw-arr-warn)" />
      <text x="108" y="72" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">x_k − η∇f (outside!)</text>
      <text x="207" y="188" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Π_C bottleneck: full SVD or quadratic program
      </text>

      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="34" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Frank–Wolfe: Projection-Free LMO s_k ∈ argmin ⟨∇f, s⟩
      </text>
      <text x="436" y="51" fontSize="9.2" fill="var(--text-muted)">
        Convex combinations (1−γ)x_k + γs_k stay feasible automatically
      </text>
      <polygon points="613,70 528,122 613,170 698,122" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <circle cx="576" cy="134" r="4.5" fill="var(--accent)" />
      <circle cx="613" cy="70" r="5" fill="var(--purple)" />
      <line x1="576" y1="134" x2="613" y2="70" stroke="var(--purple)" strokeWidth="1.4" strokeDasharray="4 2" />
      <line x1="576" y1="134" x2="594" y2="103" stroke="var(--ok)" strokeWidth="2.6" markerEnd="url(#fw-arr-ok)" />
      <text x="625" y="74" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">s_k (LMO vertex)</text>
      <text x="613" y="188" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Rank-1 top SVD only + free duality gap g_FW!
      </text>
    </svg>
  );
}

function Simplex2dFwSvg() {
  // x1 in [0,1] -> [100, 340], x2 in [0,1] -> [176, 52]
  const mapX = (x1: number) => 100 + x1 * 210;
  const mapY = (x2: number) => 176 - x2 * 116;
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="2D simplex triangle showing Frank-Wolfe stepping from x0 = (0,0) toward LMO vertex s0 = (0,1) to land strictly inside at x1 = (0, 0.5), then turning toward s1 = (1,0) to land at x2 = (0.5, 0.25), contrasted with an unconstrained step outside the triangle"
    >
      <defs>
        <marker id="simp-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="simp-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
        <marker id="simp-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="420" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="10.8" fontWeight="700" fill="var(--text)">
        2D Simplex Δ = {'{'}x₁ ≥ 0, x₂ ≥ 0, x₁ + x₂ ≤ 1{'}'}
      </text>

      {/* Simplex triangle */}
      <polygon
        points={`${mapX(0)},${mapY(0)} ${mapX(1)},${mapY(0)} ${mapX(0)},${mapY(1)}`}
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="2"
      />

      {/* Target outside */}
      <circle cx={mapX(0.5)} cy={mapY(0.9)} r="4.5" fill="var(--danger)" />
      <text x={mapX(0.5) + 10} y={mapY(0.9) + 3} fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        target (0.5, 0.9)
      </text>

      {/* Unconstrained step outside */}
      <line
        x1={mapX(0)}
        y1={mapY(0)}
        x2={mapX(0.45)}
        y2={mapY(0.81)}
        stroke="var(--danger)"
        strokeWidth="1.6"
        strokeDasharray="4 3"
        markerEnd="url(#simp-red)"
      />
      <text x={mapX(0.54)} y={mapY(0.72)} fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        GD step exits!
      </text>

      {/* Optimal point on edge */}
      <circle cx={mapX(0.3)} cy={mapY(0.7)} r="5" fill="var(--purple)" />
      <text x={mapX(0.3) - 10} y={mapY(0.7) - 7} textAnchor="end" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        x*=(0.3,0.7)
      </text>

      {/* Vertices */}
      <circle cx={mapX(0)} cy={mapY(0)} r="4.8" fill="var(--accent)" />
      <text x={mapX(0) - 8} y={mapY(0) + 14} textAnchor="end" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--accent)">
        x₀=(0,0)
      </text>
      <circle cx={mapX(0)} cy={mapY(1)} r="4.8" fill="var(--purple)" />
      <text x={mapX(0) - 8} y={mapY(1) + 4} textAnchor="end" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        s₀=(0,1)
      </text>
      <circle cx={mapX(1)} cy={mapY(0)} r="4.8" fill="var(--teal)" />
      <text x={mapX(1) + 8} y={mapY(0) + 12} fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        s₁=(1,0)
      </text>

      {/* FW step 1: x0 -> x1=(0,0.5) */}
      <line x1={mapX(0)} y1={mapY(0)} x2={mapX(0)} y2={mapY(0.5) + 4} stroke="var(--ok)" strokeWidth="2.8" markerEnd="url(#simp-ok)" />
      <circle cx={mapX(0)} cy={mapY(0.5)} r="4.8" fill="var(--ok)" />
      <text x={mapX(0) - 8} y={mapY(0.5) + 3} textAnchor="end" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x₁=(0,0.5)
      </text>

      {/* FW step 2: x1 -> x2=(0.5, 0.25) */}
      <line x1={mapX(0)} y1={mapY(0.5)} x2={mapX(1)} y2={mapY(0)} stroke="var(--teal)" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1={mapX(0)} y1={mapY(0.5)} x2={mapX(0.5) - 5} y2={mapY(0.25) - 2} stroke="var(--teal)" strokeWidth="2.5" markerEnd="url(#simp-teal)" />
      <circle cx={mapX(0.5)} cy={mapY(0.25)} r="4.8" fill="var(--teal)" />
      <text x={mapX(0.5)} y={mapY(0.25) + 15} textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        x₂=(0.5,0.25)
      </text>

      {/* Right panel summary */}
      <rect x="448" y="10" width="358" height="192" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="466" y="34" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Step-by-Step Corner Scoring (min ⟨∇f, s⟩)
      </text>

      <rect x="464" y="48" width="326" height="66" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="478" y="67" fontSize="8.9" fontWeight="700" fill="var(--ok)">Step 0: x₀ = (0, 0),  ∇f₀ = (−0.5, −0.9)</text>
      <text x="478" y="85" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (0,0)→0.0  |  (1,0)→−0.5  |  (0,1)→−0.9 ★
      </text>
      <text x="478" y="102" fontSize="8.2" fill="var(--text-muted)">
        γ=0.5 → x₁=(0, 0.5) inside! Gap g_FW = 0.90
      </text>

      <rect x="464" y="124" width="326" height="66" rx="7" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="478" y="143" fontSize="8.9" fontWeight="700" fill="var(--teal)">Step 1: x₁ = (0, 0.5),  ∇f₁ = (−0.5, −0.4)</text>
      <text x="478" y="161" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (0,0)→0.0  |  (1,0)→−0.5 ★  |  (0,1)→−0.4
      </text>
      <text x="478" y="178" fontSize="8.2" fill="var(--text-muted)">
        γ=0.5 → x₂=(0.5, 0.25) inside! Gap g_FW = 0.30
      </text>
    </svg>
  );
}

export const proximalGradientFistaAndFrankWolfeTopic: Topic = {
  id: 'proximal-gradient-fista-and-frank-wolfe',
  number: '6.1',
  title: 'Composite Splitting, Proximal Gradient (ISTA/FISTA) & Frank–Wolfe',
  summary:
    'Splitting nonsmooth composite objectives f(x) + g(x) when single-block proximals or linear minimization oracles are 100×–10,000× cheaper than full KKT factorizations: maximal monotone operators and resolvents J_{λA} = (I + λA)⁻¹, ISTA vs. Beck–Teboulle FISTA O(1/k²) and O’Donoghue–Candès adaptive restarts, Frank–Wolfe conditional gradient, Away-Step linear convergence, and rank-1 SVD matrix completion.',
  status: 'ready',
  sections: [
    {
      id: 'monotone-operators-resolvents-fista',
      number: '6.1.1',
      title: 'Monotone Operators, Resolvents & Proximal Gradient (ISTA / FISTA)',
      depth: 'concept',
      summary:
        'Why composite splitting avoids O(d³) KKT solves, a 1D hand-traceable LASSO example, formalizing maximal monotone operators and firmly non-expansive resolvents, and contrasting ISTA against Beck–Teboulle FISTA O(1/k²) and adaptive-restart oscillations.',
      prerequisites: ['optim-01-convexity', 'optim-03-kkt-sgd'],
      terms: [
        'Composite Optimization',
        'Maximal Monotone Operator',
        'Resolvent Operator',
        'Iterative Shrinkage-Thresholding Algorithm (ISTA)',
        'Fast ISTA (FISTA)',
        'Adaptive Restart',
      ],
      slides: [
        {
          id: 'why-split-composite-objectives',
          title: 'Why Split f(x) + g(x)? Escaping Full KKT Factorizations',
          subtitle:
            'Think of divide-and-conquer carpentry: cut with a fast saw (∇f), then sand the corners smooth (prox_g) instead of building one giant machine',
          tag: 'Intuition & Primer · Start Here',
          fragments: 2,
          takeaway:
            'Evaluating ∇f(x) and a single-block proximal operator prox_{ηg} avoids O(d³) KKT Hessian factorizations while handling nonsmooth regularizers like ‖x‖₁ exactly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ForwardBackwardSplitSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Plain-English Vocabulary Primer (Composite &amp; Proximal)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.24rem' }}>
                      <li>
                        <strong>Composite objective</strong> <MathFormula tex="f(x) + g(x)" />: a sum of a smooth
                        data-fit term <MathFormula tex="f" /> (easy slope) plus a sharp corner term{' '}
                        <MathFormula tex="g" /> (like <MathFormula tex="\lambda\|x\|_1" /> for sparsity).
                      </li>
                      <li>
                        <strong>Proximal operator</strong> <MathFormula tex="\mathrm{prox}_{\eta g}(v)" />: a tiny
                        cleanup step that stays close to <MathFormula tex="v" /> while keeping{' '}
                        <MathFormula tex="g(x)" /> small—turning <MathFormula tex="|x|" /> into exact zeroing!
                      </li>
                      <li>
                        <strong>Monotone operator &amp; resolvent</strong> <MathFormula tex="J_{\lambda A}" />: the
                        general math lens that treats slopes and corners as set-valued maps so{' '}
                        <MathFormula tex="\mathrm{prox}_{\lambda g} = (I + \lambda \partial g)^{-1}" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Algorithm Names You Will Master Here
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.24rem' }}>
                      <li>
                        <strong>ISTA</strong> (Iterative Shrinkage-Thresholding): alternate one gradient step on{' '}
                        <MathFormula tex="f" /> and one shrink step on <MathFormula tex="g" />. Simple, safe,{' '}
                        <MathFormula tex="O(1/k)" /> speed.
                      </li>
                      <li>
                        <strong>FISTA</strong> (Fast ISTA): adds one vector of momentum lookahead to jump to{' '}
                        <MathFormula tex="O(1/k^2)" /> speed—no extra matrix math!
                      </li>
                      <li>
                        <strong>Adaptive restart</strong>: resets momentum to zero the moment it overshoots the valley
                        floor, stopping bouncy ripples automatically.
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
                Suppose you want to fit a sparse linear model to <MathFormula tex="d = 1{,}000{,}000" /> features—say,
                genes predicting a disease. You minimize <MathFormula tex="\tfrac{1}{2}\|Ax - b\|_2^2 + \lambda\|x\|_1" />.
                Notice the headache: the first term is smooth like a bowl, while the second term{' '}
                <MathFormula tex="|x_j|" /> has a sharp V-shaped crease at zero where no ordinary derivative exists.
              </p>
              <p>
                <strong>How to read the diagram above:</strong> Panel A shows the brute-force way—stuffing both terms
                into one giant coupled system of equations (a KKT matrix) and factoring it at{' '}
                <MathFormula tex="O(d^3)" /> cost. At <MathFormula tex="d = 10^5" /> or <MathFormula tex="10^6" />,
                that runs out of RAM and stalls for minutes. Panel B shows the divide-and-conquer breakthrough:{' '}
                <strong>operator splitting</strong>. Take one cheap forward gradient step on the smooth bowl{' '}
                <MathFormula tex="f" /> (just sparse matrix-vector multiplies!), then pass the result through a tiny
                elementwise backward shrink step (<MathFormula tex="\mathrm{prox}_{\eta g}" />) that handles the sharp
                corners of <MathFormula tex="g" /> in <MathFormula tex="O(d)" /> time.
              </p>
              <p>
                <em>Quick inline reminder:</em> A <strong>subgradient</strong> generalizes the slope to sharp corners
                like <MathFormula tex="|x|" /> at <MathFormula tex="0" /> by allowing any slope between{' '}
                <MathFormula tex="-1" /> and <MathFormula tex="+1" />. And <strong>soft-thresholding</strong>{' '}
                <MathFormula tex="\mathcal{S}_\tau(v) = \mathrm{sign}(v)\max(|v| - \tau, 0)" /> pulls numbers toward
                zero by <MathFormula tex="\tau" />, snapping small ones straight to exact <MathFormula tex="0" />. Next,
                let&rsquo;s trace two concrete steps by hand!
              </p>
            </>
          ),
          references: [
            {
              label: 'Proximal Algorithms',
              authors: 'Parikh, N. & Boyd, S.',
              venue: 'Foundations and Trends in Optimization, 1(3)',
              year: 2014,
            },
          ],
        },
        {
          id: 'lasso-1d-ista-hand-trace',
          title: 'Worked Hand Trace: Two Steps of 1D Lasso via ISTA Soft-Thresholding',
          subtitle: 'Watch forward gradient + backward shrink march cleanly toward x* = 2.0—and snap tiny entries to exact 0',
          tag: 'Worked Trace · First Numbers',
          fragments: 2,
          takeaway:
            'On f(x) = ½(x − 3)² and g(x) = |x| with x₀ = 0 and η = 0.5, each ISTA step takes one downhill move then shrinks toward 0 by τ = 0.5, cutting the distance to x* = 2.0 in half every step.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Lasso1dTraceSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Exact Arithmetic (f(x)=½(x−3)², g(x)=|x|, η=0.5, τ=0.5)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      <div>
                        <strong>Step 1 (from <MathFormula tex="x_0 = 0.0" />):</strong> slope{' '}
                        <MathFormula tex="\nabla f(0) = 0 - 3 = -3" />. Forward:{' '}
                        <MathFormula tex="v_1 = 0 - 0.5(-3) = 1.5" />. Shrink:{' '}
                        <MathFormula tex="x_1 = \mathcal{S}_{0.5}(1.5) = 1.5 - 0.5 = 1.0" />.
                      </div>
                      <div>
                        <strong>Step 2 (from <MathFormula tex="x_1 = 1.0" />):</strong> slope{' '}
                        <MathFormula tex="\nabla f(1) = 1 - 3 = -2" />. Forward:{' '}
                        <MathFormula tex="v_2 = 1.0 - 0.5(-2) = 2.0" />. Shrink:{' '}
                        <MathFormula tex="x_2 = \mathcal{S}_{0.5}(2.0) = 2.0 - 0.5 = 1.5" />.
                      </div>
                      <div>
                        <strong>Fixed point check at <MathFormula tex="x^* = 2.0" />:</strong>{' '}
                        <MathFormula tex="v = 2.0 - 0.5(2 - 3) = 2.5 \implies \mathcal{S}_{0.5}(2.5) = 2.0" />!
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Why Exact Sparsity Happens (The Dead Zone)
                    </div>
                    <MathFormula
                      tex="\mathcal{S}_{\tau}(v) = \mathrm{sign}(v)\max(|v| - \tau,\; 0)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Suppose a noisy feature lands at <MathFormula tex="v = 0.4" /> inside the dashed amber zone{' '}
                      <MathFormula tex="[-0.5, +0.5]" />. Plain subgradient descent oscillates around{' '}
                      <MathFormula tex="0.002, -0.001, \dots" /> and never hits exact zero! Soft-thresholding checks{' '}
                      <MathFormula tex="|0.4| \le 0.5" /> and outputs <strong>exact 0</strong> in one operation.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Seeing real numbers move on a line makes operator splitting click permanently. Without the{' '}
                <MathFormula tex="|x|" /> penalty, minimizing <MathFormula tex="\tfrac{1}{2}(x - 3)^2" /> would stop at{' '}
                <MathFormula tex="x = 3.0" />. Adding <MathFormula tex="|x|" /> pulls the solution one unit left toward
                zero, so the true optimum is <MathFormula tex="x^* = 2.0" />.
              </p>
              <p>
                <strong>How to read the diagram above:</strong> Start at the blue dot{' '}
                <MathFormula tex="x_0 = 0.0" />. The solid blue arc (<code>1a</code>) is the forward gradient step:
                ignoring the corner <MathFormula tex="|x|" />, we slide halfway toward <MathFormula tex="3.0" /> and
                land at <MathFormula tex="v_1 = 1.5" />. Then the solid green arc (<code>1b</code>) applies the backward
                shrink: since <MathFormula tex="\eta \lambda = 0.5 \times 1 = 0.5" />, it pulls <MathFormula tex="1.5" />{' '}
                back toward zero by <MathFormula tex="0.5" />, landing at <MathFormula tex="x_1 = 1.0" />. The dashed
                arcs repeat the exact same two-step rhythm from <MathFormula tex="1.0" />, hitting{' '}
                <MathFormula tex="v_2 = 2.0" /> and shrinking to <MathFormula tex="x_2 = 1.5" />.
              </p>
              <p>
                Notice what happens to the error <MathFormula tex="|x_k - x^*|" />: it drops from{' '}
                <MathFormula tex="2.0 \to 1.0 \to 0.5 \to 0.25" />, halving every single step! And if you ever wonder
                why the formula is called <em>forward–backward</em>, the gradient step is called an explicit (forward)
                Euler step, while <MathFormula tex="\mathrm{prox}_{\eta g}" /> is an implicit (backward) Euler step
                that evaluates the subgradient at the <em>new</em> point <MathFormula tex="x_{k+1}" />.
              </p>
            </>
          ),
        },
        {
          id: 'monotone-operators-and-resolvents',
          title: 'Maximal Monotone Operators & Resolvents J_{λA} = (I + λA)⁻¹',
          subtitle:
            'Unifying subdifferentials, KKT saddle points, and proximal mappings as fixed points of firmly non-expansive operators',
          tag: 'Formal Theory · Monotone Operators',
          fragments: 1,
          takeaway:
            'Every convex subdifferential ∂g and convex-concave KKT saddle map is maximally monotone; its resolvent J_{λA} = (I + λA)⁻¹ is always single-valued, firmly non-expansive, and equals prox_{λg} when A = ∂g.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="From Maximal Monotonicity to the Proximal Resolvent Identity"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Define Monotone & Maximal Monotone Set-Valued Operators',
                    tex: '\\langle u - v,\\, x - y \\rangle \\ge 0 \\quad \\forall u \\in A(x),\\; v \\in A(y)',
                    note: 'Generalizes scalar nondecreasing functions! Both ∂g(x) (convex subdifferential) and KKT saddle operator (∂f, −∂g*) + skew [0, Aᵀ; −A, 0] satisfy this!',
                  },
                  {
                    label: 'Minty’s Theorem & Firmly Non-Expansive Resolvent',
                    tex: 'J_{\\lambda A}(v) = (I + \\lambda A)^{-1}(v) \\quad \\Longrightarrow \\quad \\|J_{\\lambda A}(u) - J_{\\lambda A}(v)\\|_2^2 \\le \\langle u - v,\\, J_{\\lambda A}(u) - J_{\\lambda A}(v) \\rangle',
                    note: 'Maximal monotonicity guarantees (I + λA)⁻¹ is uniquely defined everywhere on ℝⁿ and strictly kills rotational cycles!',
                  },
                  {
                    label: 'Specialize A = ∂g → Exact Proximal Operator',
                    tex: 'x = (I + \\lambda \\partial g)^{-1}(v) \\iff v - x \\in \\lambda \\partial g(x) \\iff x = \\arg\\min_z \\Big\\{ g(z) + \\frac{1}{2\\lambda}\\|z - v\\|_2^2 \\Big\\} = \\mathrm{prox}_{\\lambda g}(v)',
                    note: 'And solving 0 ∈ A(x*) + B(x*) turns into fixed-point iteration x* = J_{λB}(x* − λ A(x*)) (Forward–Backward)!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    Plain-English Intuition: Why Firm Non-Expansiveness Kills Cycles
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    A plain <strong>non-expansive</strong> map (<MathFormula tex="\|Tu - Tv\| \le \|u - v\|" />) can
                    orbit forever—like a <MathFormula tex="90^\circ" /> rotation on a circle! A{' '}
                    <strong>firmly non-expansive</strong> resolvent <MathFormula tex="J_{\lambda A}" /> satisfies{' '}
                    <MathFormula tex="\|Ju - Jv\|^2 + \|(I-J)u - (I-J)v\|^2 \le \|u - v\|^2" />: every time it moves a
                    point, it strictly shrinks its distance to the solution, guaranteeing Picard convergence!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why bother with the intimidating phrase <em>maximal monotone operator</em>? Think of a 1D curve that
                never goes downhill—every step right goes up or stays flat (like the slope of a convex bowl!). A{' '}
                <strong>monotone operator</strong> is just the multi-dimensional version of that nondecreasing rule,
                where the &ldquo;curve&rdquo; is allowed to have vertical jumps—like the subdifferential{' '}
                <MathFormula tex="\partial |x|" /> jumping vertically from <MathFormula tex="-1" /> to{' '}
                <MathFormula tex="+1" /> right at <MathFormula tex="x = 0" />. &ldquo;Maximal&rdquo; simply means there
                are no missing gaps in the vertical jump.
              </p>
              <p>
                <strong>How to read the three derivation steps:</strong> Step 1 states the nondecreasing inner-product
                rule. Step 2 forms the <strong>resolvent</strong> <MathFormula tex="J_{\lambda A} = (I + \lambda A)^{-1}" />
                : even if <MathFormula tex="A" /> has vertical jumps, adding the diagonal line <MathFormula tex="I" />{' '}
                makes <MathFormula tex="I + \lambda A" /> strictly increasing, so its inverse is guaranteed to return
                one unique output everywhere! Step 3 plugs in <MathFormula tex="A = \partial g" /> and reveals that
                the resolvent is literally the <MathFormula tex="\mathrm{prox}_{\lambda g}" /> operator you just traced
                by hand on the 1D Lasso!
              </p>
              <p>
                This single idea unifies all of Chapter 6: <strong>ISTA</strong> is forward–backward splitting{' '}
                <MathFormula tex="J_{\eta \partial g}(I - \eta \nabla f)" />; <strong>ADMM</strong> is Douglas–Rachford
                splitting on the dual monotone operator; and <strong>Chambolle–Pock PDHG</strong> is proximal-point
                iteration on the primal–dual KKT saddle operator.
              </p>
            </>
          ),
          references: [
            {
              label: 'A Primer on Monotone Operator Methods',
              authors: 'Ryu, E. K. & Boyd, S.',
              venue: 'Applied and Computational Mathematics, 15(1)',
              year: 2016,
            },
          ],
        },
        {
          id: 'ista-fista-and-adaptive-restart',
          title: 'ISTA (O(1/k)) vs. Beck–Teboulle FISTA (O(1/k²)) & Adaptive Restart',
          subtitle:
            'Accelerating proximal gradient from O(1/k) to O(1/k²) via Nesterov extrapolation—and fixing momentum ripples with gradient restart',
          tag: 'Mechanism · FISTA & Restarts',
          fragments: 1,
          takeaway:
            'FISTA cuts composite error to O(L/k²) using inertial extrapolation y_k, but stale inertia causes oscillatory overshoot; O’Donoghue–Candès gradient restart resets t = 1 whenever ⟨y_k − x_{k+1}, x_{k+1} − x_k⟩ > 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Beck–Teboulle FISTA with O’Donoghue–Candès Adaptive Restart"
                filename="fista_restart.py"
                language="python"
                code={FISTA_RESTART_CODE}
                steps={[
                  {
                    title: '1. Forward–Backward step at extrapolated point y_k',
                    lines: [6, 7],
                    tag: 'Proximal Update',
                    explanation:
                      'Instead of evaluating ∇f at x_k (plain ISTA, O(1/k)), FISTA evaluates the gradient and proximal map at the momentum-extrapolated lookahead point y_k, achieving optimal O(L/k²) worst-case objective error.',
                  },
                  {
                    title: '2. Adaptive restart check kills oscillatory ripples',
                    lines: [9, 10, 11, 12, 13, 14, 15, 16],
                    tag: 'O’Donoghue–Candès (2015)',
                    explanation:
                      'Because t_k → k/2 grows indefinitely, β_k → 1 causes momentum overshoot ripples around strongly convex minima! Testing ⟨y_k − x_{k+1}, x_{k+1} − x_k⟩ > 0 detects misalignment with the composite gradient and resets t = 1, restoring linear-like monotonic decay without knowing μ!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Rate Comparison (L-Smooth f + Convex Nonsmooth g)
                  </div>
                  <MathFormula
                    tex="\text{ISTA: } F(x_k) - F^* \le \frac{L \|x_0 - x^*\|^2}{2k} \qquad \text{vs.} \qquad \text{FISTA: } F(x_k) - F^* \le \frac{2L \|x_0 - x^*\|^2}{(k + 1)^2}"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    To hit <MathFormula tex="\epsilon = 10^{-4}" />, ISTA needs <MathFormula tex="\sim 10^4" /> steps
                    while FISTA needs only <MathFormula tex="\sim 140" /> steps—and with adaptive restart on strongly
                    convex objectives, it drops to <MathFormula tex="O(\sqrt{\kappa}\log(1/\epsilon))" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to read the Python loop above:</strong> Picture rolling a heavy marble down a smooth valley.
                Plain <strong>ISTA</strong> wipes out all velocity after every step—safe, never overshoots, yet painfully
                slow (<MathFormula tex="O(1/k)" />) in long narrow canyons. <strong>FISTA</strong> keeps a running
                fraction <MathFormula tex="\beta_k = (t_k - 1)/t_{k+1}" /> of the previous step, peeking forward at{' '}
                <MathFormula tex="y_k = x_k + \beta_k(x_k - x_{k-1})" /> before computing the gradient and soft-threshold.
                Because it builds speed down the valley, worst-case error shrinks at the optimal{' '}
                <MathFormula tex="O(L/k^2)" /> rate!
              </p>
              <p>
                The catch? As <MathFormula tex="k" /> grows, <MathFormula tex="t_k \approx k/2" /> makes{' '}
                <MathFormula tex="\beta_k \to 1" />—like removing all friction from the marble. It rockets right past the
                bottom and starts rolling <em>uphill</em> on the opposite wall, creating classic underdamped spring
                ripples. Notice the clever <strong>one-line fix</strong> on line 10: since{' '}
                <MathFormula tex="x_{k+1} = y_k - \eta G_\eta(y_k)" />, the vector{' '}
                <MathFormula tex="y_k - x_{k+1}" /> points in the <em>uphill</em> generalized-gradient direction,
                while <MathFormula tex="x_{k+1} - x_k" /> is the momentum step direction. When their dot product is
                positive, momentum is actively fighting the slope—so resetting <MathFormula tex="t = 1" /> slams the
                brakes cleanly at zero extra cost!
              </p>
              <Callout kind="pitfall" title="FISTA Is Not a Descent Method">
                Notice a famous surprise in production logs: unlike ISTA, vanilla <strong>FISTA</strong> is{' '}
                <em>not monotonically decreasing</em>—objective values <MathFormula tex="F(x_k)" /> routinely bounce upward
                during oscillatory ripples! Never abort FISTA on the first step where{' '}
                <MathFormula tex="F(x_{k+1}) &gt; F(x_k)" />; instead, trigger <strong>Adaptive Restart</strong>!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Fast Iterative Shrinkage-Thresholding Algorithm for Linear Inverse Problems (FISTA)',
              authors: 'Beck, A. & Teboulle, M.',
              venue: 'SIAM Journal on Imaging Sciences, 2(1)',
              year: 2009,
            },
            {
              label: 'Adaptive Restart for Accelerated Gradient Schemes',
              authors: 'O’Donoghue, B. & Candès, E.',
              venue: 'Foundations of Computational Mathematics, 15(3)',
              year: 2015,
            },
          ],
        },
        {
          id: 'check-fista-monotone',
          title: 'Diagnostic Check: Resolvents, FISTA & Adaptive Restart',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'Resolvents J_{λ∂g} = prox_{λg} are firmly non-expansive, FISTA accelerates composite splitting to O(1/k²), and adaptive gradient restart eliminates overshoot oscillations.',
          visual: (
            <CheckQuestion
              scenario="You run Beck–Teboulle FISTA on a large-scale Lasso regression problem ½‖Ax − b‖₂² + λ‖x‖₁. For the first 40 iterations objective drops rapidly, but from iterations 45 to 120 the error norm ripples up and down around the minimum instead of decaying smoothly."
              prompt="What causes these FISTA ripples, and what fix restores rapid monotonic convergence without knowing the strong-convexity constant μ?"
              options={[
                {
                  id: 'a',
                  label: 'Soft-thresholding breaks monotonicity of ∂‖x‖₁, so you must switch back to subgradient descent with η_k = 1/√k',
                  detail: '∂‖x‖₁ is maximally monotone and prox_{η‖·‖₁} is firmly non-expansive; subgradient descent at 1/√k is orders of magnitude slower.',
                },
                {
                  id: 'b',
                  label: 'The step size η = 1/L is too small and must be raised above 2/L to stabilize Nesterov momentum',
                  detail: 'Raising η above 2/L violates Lipschitz stability and causes immediate exponential divergence.',
                },
                {
                  id: 'c',
                  label: 'Growing inertia β_k → 1 causes momentum overshoot; checking ⟨y_k − x_{k+1}, x_{k+1} − x_k⟩ > 0 and restarting t_{k+1} = 1 clears stale momentum',
                  detail: 'O’Donoghue–Candès gradient restart resets inertia whenever the composite step turns uphill against momentum, giving linear-like decay.',
                },
                {
                  id: 'd',
                  label: 'FISTA requires solving a dense O(d³) KKT system every 10 steps to re-center the iterates',
                  detail: 'FISTA is completely Hessian-free and never requires KKT matrix factorizations.',
                },
              ]}
              correctId="c"
              explanation="In FISTA, β_k = (t_k − 1)/t_{k+1} approaches 1, creating an underdamped spring oscillation around the minimum. Triggering Adaptive Restart (resetting t = 1 whenever ⟨y_k − x_{k+1}, x_{k+1} − x_k⟩ > 0) critically damps the oscillation without estimating μ."
            />
          ),
          notes: (
            <>
              <p>
                Notice why every distractor fails cleanly: <strong>(a)</strong> blames the proximal map, even though
                soft-thresholding is the resolvent <MathFormula tex="J_{\eta \partial \|\cdot\|_1}" /> and is always
                firmly non-expansive; <strong>(b)</strong> breaks the Lipschitz step-size limit{' '}
                <MathFormula tex="\eta \le 1/L" /> and blows up exponentially; and <strong>(d)</strong> defeats the
                entire point of Hessian-free splitting.
              </p>
              <p>
                In contrast, <strong>(c)</strong> directly diagnoses the physics: unbounded inertia{' '}
                <MathFormula tex="\beta_k \to 1" /> acts like a frictionless spring carrying stale velocity past the
                minimum. Checking <MathFormula tex="\langle y_k - x_{k+1}, x_{k+1} - x_k \rangle &gt; 0" /> costs just a
                single <MathFormula tex="O(d)" /> dot product—no extra gradient or objective evaluations, and no need to
                estimate the unknown strong-convexity constant <MathFormula tex="\mu" />!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'frank-wolfe-and-matrix-completion',
      number: '6.1.2',
      title: 'Frank–Wolfe (Conditional Gradient), Away-Steps & Low-Rank SVDs',
      depth: 'mechanism',
      summary:
        'Projection-free optimization via Linear Minimization Oracles (LMOs), a 2D simplex hand-trace, automatic Frank–Wolfe duality gap certificates, why vanilla FW zig-zags at O(1/k) on polytope faces while Away-Step FW recovers linear convergence, and Staff-level Matrix Completion via rank-1 SVD updates.',
      prerequisites: ['monotone-operators-resolvents-fista'],
      terms: [
        'Frank–Wolfe (Conditional Gradient)',
        'Linear Minimization Oracle (LMO)',
        'Frank–Wolfe Gap',
        'Away-Step Frank–Wolfe (AFW)',
      ],
      slides: [
        {
          id: 'frank-wolfe-lmo-and-duality-gap',
          title: 'Frank–Wolfe (Conditional Gradient): Projection-Free LMO',
          subtitle:
            'Stay strictly inside the fence by walking toward the best corner instead of stepping out and paying for a painful projection',
          tag: 'Intuition & Primer · Frank–Wolfe',
          fragments: 2,
          takeaway:
            'Frank–Wolfe steps toward an extreme atom s_k = argmin_{s ∈ C} ⟨∇f(x_k), s⟩ via convex combination, staying strictly feasible while computing a free primal-dual gap g_FW(x_k) ≥ f(x_k) − f*.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FrankWolfeVsPgdSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Plain-English Vocabulary &amp; FW Update
                    </div>
                    <MathFormula
                      tex="s_k \in \arg\min_{s \in \mathcal{C}} \langle \nabla f(x_k), s \rangle, \qquad x_{k+1} = (1 - \gamma_k) x_k + \gamma_k s_k \;\; \left(\gamma_k = \frac{2}{k+2}\right)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>LMO (Linear Minimization Oracle)</strong>: finds the feasible corner{' '}
                      <MathFormula tex="s_k" /> most aligned with downhill slope <MathFormula tex="-\nabla f" />.{' '}
                      <strong>Convex combination</strong>: blending two feasible points stays inside{' '}
                      <MathFormula tex="\mathcal{C}" /> forever—zero projection! Error decays as{' '}
                      <MathFormula tex="\frac{2LD^2}{k+2}" /> (<MathFormula tex="D" /> = set diameter).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Free Primal–Dual Certificate: The FW Gap (g_FW)
                    </div>
                    <MathFormula
                      tex="g_{\mathrm{FW}}(x_k) = \langle \nabla f(x_k),\, x_k - s_k \rangle = \max_{s \in \mathcal{C}} \langle \nabla f(x_k),\, x_k - s \rangle \ge f(x_k) - f^*"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      By convexity <MathFormula tex="f(x^*) \ge f(x_k) + \langle \nabla f(x_k), x^* - x_k \rangle" />,
                      the LMO dot product gives a <strong>rigorous stopping bound</strong> on suboptimality at zero
                      extra cost!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Imagine standing inside a fenced polygonal park trying to walk to the lowest spot. <strong>Projected
                Gradient Descent</strong> (Panel A) walks straight downhill right <em>through</em> the fence, then
                stops and solves a hard geometry problem (<MathFormula tex="\Pi_{\mathcal{C}}" />) to snap back to the
                nearest point on the fence. When that &ldquo;fence&rdquo; is a nuclear-norm ball of matrices or a
                doubly-stochastic Birkhoff polytope, projecting back costs an <MathFormula tex="O(n^3)" /> full SVD or
                quadratic program every single iteration!
              </p>
              <p>
                <strong>How to read Panel B:</strong> <strong>Frank–Wolfe</strong> (also called Conditional Gradient)
                asks a much simpler question via its <strong>Linear Minimization Oracle (LMO)</strong>: &ldquo;Which
                corner <MathFormula tex="s_k" /> of the park gives the steepest drop along our current slope?&rdquo; Once
                it finds that corner, it simply walks part of the way toward <MathFormula tex="s_k" /> using a{' '}
                <strong>convex combination</strong> <MathFormula tex="(1-\gamma_k)x_k + \gamma_k s_k" />. Because every
                convex set contains the straight segment between any two points inside it, you never step outside the
                fence!
              </p>
              <p>
                <em>Quick inline reminder:</em> A <strong>simplex</strong> is the flat set of nonnegative weights that
                sum to 1 (like probability vectors). On the Birkhoff polytope, the LMO is just Hungarian bipartite
                matching; on the nuclear-norm ball, it is just the single top singular pair—orders of magnitude cheaper
                than full projection!
              </p>
            </>
          ),
          references: [
            {
              label: 'Revisiting Frank–Wolfe: Projection-Free Sparse Convex Optimization',
              authors: 'Jaggi, M.',
              venue: 'International Conference on Machine Learning (ICML 30)',
              year: 2013,
            },
          ],
        },
        {
          id: 'simplex-2d-frank-wolfe-hand-trace',
          title: 'Worked Hand Trace: 2D Simplex Vertex Step (x₀ → s₀ → x₁) vs. Projection',
          subtitle: 'Watch Frank–Wolfe pick winning corners with simple dot products—never stepping outside the triangle',
          tag: 'Worked Trace · 2D Simplex',
          fragments: 2,
          takeaway:
            'On the 2D simplex x₁, x₂ ≥ 0, x₁ + x₂ ≤ 1, Frank–Wolfe evaluates just 3 corner dot products to pick s_k and blends strictly inside, whereas a gradient step exits immediately.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Simplex2dFwSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Objective: min ½[(x₁ − 0.5)² + (x₂ − 0.9)²] on Δ
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Gradient is simply <MathFormula tex="\nabla f(x) = (x_1 - 0.5,\; x_2 - 0.9)" />. The unconstrained
                      target <MathFormula tex="(0.5, 0.9)" /> lies <em>outside</em> the triangle (
                      <MathFormula tex="0.5 + 0.9 = 1.4 &gt; 1" />), so the true constrained optimum sits on the slanted
                      edge at <MathFormula tex="x^* = (0.3, 0.7)" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      2. Notice What Happens Next (Preview of Zig-Zagging!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      At <MathFormula tex="x_0" />, FW aims at <MathFormula tex="s_0 = (0, 1)" />. At{' '}
                      <MathFormula tex="x_1 = (0, 0.5)" />, it flips and aims at <MathFormula tex="s_1 = (1, 0)" />!
                      With exact line search (<MathFormula tex="\gamma_0 = 0.9 \to (0, 0.9)" />), it keeps bouncing
                      between top corner <MathFormula tex="(0,1)" /> and right corner <MathFormula tex="(1,0)" /> while
                      holding leftover weight on <MathFormula tex="(0,0)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Let&rsquo;s trace the exact arithmetic so you feel how effortless a Frank–Wolfe step is. We want the
                point inside the green triangle <MathFormula tex="x_1 \ge 0,\; x_2 \ge 0,\; x_1 + x_2 \le 1" /> closest
                to the red target <MathFormula tex="(0.5, 0.9)" />.
              </p>
              <p>
                <strong>Step 0 (green arrow):</strong> Start at the origin <MathFormula tex="x_0 = (0, 0)" />. The
                gradient is <MathFormula tex="\nabla f_0 = (-0.5, -0.9)" />. If we took a naive Projected GD step with
                say <MathFormula tex="\eta = 0.9" />, the dashed red arrow shoots straight to{' '}
                <MathFormula tex="(0.45, 0.81)" />—<em>outside</em> the fence (<MathFormula tex="0.45+0.81=1.26&gt;1" />
                )! Frank–Wolfe instead scores the three corners with a tiny dot product: <MathFormula tex="(0,0)" />{' '}
                gives <MathFormula tex="0" />, <MathFormula tex="(1,0)" /> gives <MathFormula tex="-0.5" />, and{' '}
                <MathFormula tex="(0,1)" /> wins with <MathFormula tex="-0.9" />! Walking halfway toward{' '}
                <MathFormula tex="s_0 = (0, 1)" /> lands at <MathFormula tex="x_1 = (0, 0.5)" />, strictly inside!
              </p>
              <p>
                <strong>Step 1 (teal arrow):</strong> Now at <MathFormula tex="x_1 = (0, 0.5)" />, the gradient updates
                to <MathFormula tex="(-0.5, -0.4)" />. Scoring the three corners again, <MathFormula tex="(1,0)" /> wins
                with <MathFormula tex="-0.5" /> (beating <MathFormula tex="-0.4" />). Blending halfway lands at{' '}
                <MathFormula tex="x_2 = (0.5, 0.25)" />—still feasible (<MathFormula tex="0.5+0.25=0.75\le 1" />), with
                duality gap shrinking from <MathFormula tex="0.90" /> to <MathFormula tex="0.30" />! And notice the
                seed of zig-zagging: it is already bouncing between opposite corners <MathFormula tex="(0,1)" /> and{' '}
                <MathFormula tex="(1,0)" />—exactly what Away-Step FW fixes next!
              </p>
            </>
          ),
        },
        {
          id: 'away-step-frank-wolfe-linear-rate',
          title: 'The Zig-Zagging Wall & Away-Step Frank–Wolfe Linear Convergence',
          subtitle:
            'Why vanilla Frank–Wolfe slows to Ω(1/k) on boundary facets—and how active-atom away steps recover O(exp(−k)) linear speed',
          tag: 'Deep Trade-Off · Away-Step FW',
          fragments: 2,
          takeaway:
            'Vanilla FW can only step toward extreme vertices, causing O(1/k) zig-zagging when x* sits on a face; Away-Step FW moves away from the worst active vertex in S_k to drop stale atoms and achieve global linear convergence on polytopes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                  Why Vanilla FW Zig-Zags on Polytope Facets (Canon &amp; Cullum Ω(1/k) Lower Bound)
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  When the true optimum <MathFormula tex="x^*" /> lies in the relative interior of a face (not at a sharp
                  vertex!), every LMO extreme vertex <MathFormula tex="s_k" /> becomes nearly perpendicular to{' '}
                  <MathFormula tex="-\nabla f(x_k)" />—forcing iterates to bounce across the face while shrinking step
                  fractions <MathFormula tex="\gamma_k \to 0" />. Even if <MathFormula tex="f" /> is strongly convex,
                  vanilla FW is trapped at <MathFormula tex="\Omega(1/k)" />!
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Away-Step Frank–Wolfe (AFW) Rule
                    </div>
                    <MathFormula
                      tex="a_k \in \arg\max_{v \in \mathcal{S}_k} \langle \nabla f(x_k), v \rangle, \quad d_{\mathrm{AFW}} = x_k - a_k"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Maintain active convex weights <MathFormula tex="x_k = \sum_{v \in \mathcal{S}_k} \alpha_v v" />.
                      Compare FW direction <MathFormula tex="d_{\mathrm{FW}} = s_k - x_k" /> vs. away direction{' '}
                      <MathFormula tex="d_{\mathrm{AFW}} = x_k - a_k" />: if away aligns better with{' '}
                      <MathFormula tex="-\nabla f" />, step away from <MathFormula tex="a_k" /> up to{' '}
                      <MathFormula tex="\gamma_{\max} = \frac{\alpha_{a_k}}{1 - \alpha_{a_k}}" />—dropping{' '}
                      <MathFormula tex="a_k" /> completely!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. Global Linear Convergence &amp; Sparsity Bonus
                    </div>
                    <MathFormula
                      tex="f(x_{k+1}) - f^* \le (1 - \rho_{\mathrm{py}})^k \big(f(x_0) - f^*\big), \qquad \rho_{\mathrm{py}} \propto \frac{\mu}{L}\left(\frac{\delta_{\mathrm{py}}}{D}\right)^2"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Where <MathFormula tex="\delta_{\mathrm{py}}" /> is the <strong>pyramidal width</strong> of the
                      polytope <MathFormula tex="\mathcal{C}" />! Bonus: dropping stale vertices keeps{' '}
                      <MathFormula tex="|\mathcal{S}_k|" /> ultra-sparse (ideal for sparse feature selection).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think back to the 2D triangle we just traced: <MathFormula tex="x^* = (0.3, 0.7)" /> sits on the edge
                connecting <MathFormula tex="(0,1)" /> and <MathFormula tex="(1,0)" />, so it needs{' '}
                <strong>zero</strong> weight on the origin <MathFormula tex="(0,0)" />. Yet vanilla Frank–Wolfe can
                only <em>pull toward</em> corners; it multiplies the stale weight on <MathFormula tex="(0,0)" /> by{' '}
                <MathFormula tex="(1-\gamma_k)" />, shrinking it slowly forever without ever zeroing it out!
              </p>
              <p>
                <strong>Away-Step Frank–Wolfe (AFW)</strong> adds the obvious counterpart: keep a tiny list{' '}
                <MathFormula tex="\mathcal{S}_k" /> of which corners currently make up <MathFormula tex="x_k" /> and
                their weights <MathFormula tex="\alpha_v" />. Each step, ask which <em>active</em> corner{' '}
                <MathFormula tex="a_k" /> is hurting us the most (largest <MathFormula tex="\langle \nabla f, v \rangle" />
                ). If pushing <em>away</em> from <MathFormula tex="a_k" /> drops the objective faster than pulling toward{' '}
                <MathFormula tex="s_k" />, shift weight off <MathFormula tex="a_k" />—up to{' '}
                <MathFormula tex="\gamma_{\max} = \alpha_{a_k}/(1 - \alpha_{a_k})" /> so all weights remain nonnegative
                and still sum to 1!
              </p>
              <p>
                Once <MathFormula tex="\alpha_{a_k}" /> hits exact zero, that stale corner is kicked out of{' '}
                <MathFormula tex="\mathcal{S}_k" /> permanently (a &ldquo;drop step&rdquo;). The trade-off is extra
                memory to cache active atoms <MathFormula tex="\mathcal{S}_k" />—easy on polytopes and sparse vectors,
                trickier on curved sets like nuclear-norm balls where Blended or Pairwise variants are used in practice.
              </p>
            </>
          ),
          references: [
            {
              label: 'On the Global Linear Convergence of Frank–Wolfe Optimization Variants',
              authors: 'Lacoste-Julien, S. & Jaggi, M.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 28)',
              year: 2015,
            },
          ],
        },
        {
          id: 'staff-app-matrix-completion-rank1-fw',
          title: 'Staff Application: Matrix Completion via Rank-1 Frank–Wolfe SVDs',
          subtitle:
            'Scaling nuclear-norm collaborative filtering to million-entry matrices using O(|Ω|) power iterations instead of O(n³) SVDs',
          tag: 'Staff App · Large-Scale Matrix Completion',
          fragments: 2,
          takeaway:
            'For nuclear-norm ball constraints ‖X‖_* ≤ τ, Frank–Wolfe’s LMO needs only the leading singular pair (u₁, v₁) via Lanczos/power iteration in O(|Ω|), adding one rank-1 factor per step.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Nuclear-Norm Ball Matrix Completion LMO = Rank-1 Top Singular Vector Pair
                </div>
                <MathFormula
                  tex="\min_{\|X\|_* \le \tau} \; \frac{1}{2}\big\|\mathcal{P}_\Omega(X - Y)\big\|_F^2 \quad \Longrightarrow \quad G_k = \nabla f(X_k) = \mathcal{P}_\Omega(X_k - Y)"
                  display
                />
                <MathFormula
                  tex="S_k = \arg\min_{\|S\|_* \le \tau} \langle G_k, S \rangle = -\tau \, u_1 v_1^T \quad \text{where } (u_1, v_1) = \text{top singular pair of } G_k!"
                  display
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      1. Why Proximal Gradient / SDP Fails at Scale
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Proximal gradient on <MathFormula tex="\|X\|_*" /> requires <em>singular value thresholding</em>{' '}
                      (computing all singular values <MathFormula tex="\sigma_k &gt; \eta\lambda" /> via full{' '}
                      <MathFormula tex="O(mn\min(m,n))" /> SVD!) and storing dense <MathFormula tex="m \times n" />{' '}
                      iterates—totally infeasible for <MathFormula tex="10^5 \times 10^5" /> user-item matrices!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Why Frank–Wolfe Scales as O(|Ω| + k(m + n))
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="G_k = \mathcal{P}_\Omega(X_k - Y)" /> is <strong>sparse</strong> (nonzero
                      only on observed entries <MathFormula tex="\Omega" />!), power iteration or Lanczos finds{' '}
                      <MathFormula tex="(u_1, v_1)" /> in <MathFormula tex="O(|\Omega|)" /> time, and{' '}
                      <MathFormula tex="X_k" /> stays factorized as a sum of <MathFormula tex="\le k" /> rank-1 outer
                      products!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <em>Quick inline reminder:</em> The <strong>Singular Value Decomposition (SVD)</strong> writes any
                matrix as a sum of rank-1 layers <MathFormula tex="\sum_i \sigma_i u_i v_i^T" /> sorted from largest
                singular value <MathFormula tex="\sigma_1" /> down. The <strong>nuclear norm</strong>{' '}
                <MathFormula tex="\|X\|_* = \sum_i \sigma_i" /> acts just like the <MathFormula tex="\ell_1" /> norm on
                singular values—encouraging a low-rank matrix (like explaining 100,000 moviegoers with 20 taste
                factors).
              </p>
              <p>
                Why does Frank–Wolfe shine so dramatically here? Every matrix <MathFormula tex="S" /> with{' '}
                <MathFormula tex="\|S\|_* \le \tau" /> is a convex combination of rank-1 atoms{' '}
                <MathFormula tex="\tau u v^T" />. To minimize <MathFormula tex="\langle G_k, S \rangle" />, you just
                pick the single direction <MathFormula tex="(u_1, v_1)" /> where <MathFormula tex="G_k" /> stretches
                vectors the most—its <strong>top singular pair</strong>! And finding just the #1 singular pair via
                power iteration (repeatedly multiplying <MathFormula tex="v \leftarrow G_k^T u" />,{' '}
                <MathFormula tex="u \leftarrow G_k v" />) only touches the <em>observed</em> ratings{' '}
                <MathFormula tex="\Omega" />, never forming a dense matrix!
              </p>
              <Callout kind="production" title="Low-Rank Memory Footprint">
                In a recommender with <MathFormula tex="m = 100{,}000" /> users, <MathFormula tex="n = 100{,}000" />{' '}
                items, and <MathFormula tex="|\Omega| = 5 \times 10^6" /> ratings, storing dense <MathFormula tex="X" />{' '}
                takes <strong>80 GB</strong> (FP64). Running 50 Frank–Wolfe steps produces a rank-50 factorized matrix{' '}
                <MathFormula tex="U V^T" /> taking only <strong>80 MB</strong>—1,000× smaller!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-frank-wolfe-away',
          title: 'Diagnostic Check: Frank–Wolfe LMO, Away-Steps & Rank-1 SVD',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'Frank–Wolfe avoids projections via a cheap Linear Minimization Oracle (such as rank-1 SVD on nuclear-norm balls) and achieves linear convergence on polytopes via Away-Step FW.',
          visual: (
            <CheckQuestion
              scenario="An ML platform team is solving large-scale nuclear-norm constrained matrix completion (min ½‖P_Ω(X − Y)‖_F² s.t. ‖X‖_* ≤ τ) for a 50,000 × 50,000 sparse rating matrix with |Ω| = 2×10⁶ observations."
              prompt="Why does Frank–Wolfe beat Projected Gradient Descent here, and what limits vanilla Frank–Wolfe if applied to a strongly convex polytope problem instead?"
              options={[
                {
                  id: 'a',
                  label: 'Frank–Wolfe’s LMO needs only a sparse O(|Ω|) rank-1 top singular pair (−τ u₁ v₁ᵀ) instead of a full O(n³) SVD; on polytopes, vanilla FW zig-zags at O(1/k) on boundary faces unless Away-Step FW drops stale active vertices',
                  detail: 'LMO reduces SVD to Lanczos power iteration on sparse P_Ω(X_k − Y), while Away-Step FW cures facet zig-zagging for linear convergence on polytopes.',
                },
                {
                  id: 'b',
                  label: 'Frank–Wolfe uses a Cholesky factorization of the 2.5×10⁹-variable matrix every iteration and never requires singular vectors',
                  detail: 'A 50,000×50,000 dense factorization is completely impossible; Frank–Wolfe specifically relies on rank-1 top singular pairs.',
                },
                {
                  id: 'c',
                  label: 'Frank–Wolfe computes the exact Euclidean projection onto the nuclear-norm ball in O(1) time without changing rank',
                  detail: 'Frank–Wolfe is projection-free—it never computes Euclidean projections onto ‖X‖_* ≤ τ.',
                },
                {
                  id: 'd',
                  label: 'Vanilla Frank–Wolfe always converges quadratically in 5 steps on every polytope regardless of where x* lies',
                  detail: 'Vanilla FW suffers an Ω(1/k) lower bound when x* lies in the interior of a polytope face.',
                },
              ]}
              correctId="a"
              explanation="Over ‖X‖_* ≤ τ, the Frank–Wolfe LMO reduces to finding the single top singular pair (u₁, v₁) of the sparse gradient P_Ω(X_k − Y) via power/Lanczos iteration—avoiding full O(n³) SVDs. When solving over polytopes where x* lies on a face, Away-Step Frank–Wolfe is needed to avoid O(1/k) zig-zagging."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the wrong options test the core invariants: <strong>(b)</strong> confuses
                projection-free splitting with dense second-order Cholesky solves; <strong>(c)</strong> forgets that
                Frank–Wolfe never projects at all (and actually increases rank by at most 1 per step); and{' '}
                <strong>(d)</strong> ignores Canon &amp; Cullum&rsquo;s <MathFormula tex="\Omega(1/k)" /> zig-zagging
                lower bound on polytope faces.
              </p>
              <p>
                And don&rsquo;t forget the free stopping bonus of <strong>(a)</strong>: every time you compute{' '}
                <MathFormula tex="S_k = -\tau u_1 v_1^T" />, the duality gap{' '}
                <MathFormula tex="g_{\mathrm{FW}}(X_k) = \langle G_k, X_k - S_k \rangle" /> immediately tells you how
                close your compact low-rank iterate is to the exact global optimum—zero extra work required!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
