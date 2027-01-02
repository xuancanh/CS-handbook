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
import { SvrgMirrorAndNonConvexLab } from './labs/SvrgMirrorAndNonConvexLab';

const LION_AND_MUON_CODE = `def lion_step(theta, grad, m, lr=1e-4, beta1=0.9, beta2=0.99, wd=0.1):
    # Lion (1x state m): sign of interpolated momentum -> uniform +/-lr step per coord
    update = beta1 * m + (1.0 - beta1) * grad
    theta = theta * (1.0 - lr * wd) - lr * sign(update)
    m = beta2 * m + (1.0 - beta2) * grad
    return theta, m

def muon_2d_step(W, grad_W, M, lr=0.02, beta=0.95, wd=0.01):
    # Muon (1x state M): 5-step quintic Newton-Schulz orthogonalization -> polar UV^T
    M = beta * M + grad_W
    X = M / (frobenius_norm(M) + 1e-7)
    for _ in range(5):
        A = X @ X.T
        X = 3.4445 * X + (-4.7750) * (A @ X) + 2.0315 * (A @ (A @ X))
    W = W * (1.0 - lr * wd) - lr * X
    return W, M`;

function CriticalPointsSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three critical point geometries where gradient is zero: local minimum bowl, strict saddle with negative curvature escape ridge, and degenerate flat plateau"
    >
      {/* 1. Local Minimum */}
      <rect x="12" y="10" width="254" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--ok)">
        1. Local Minimum (λ_min &gt; 0)
      </text>
      <text x="26" y="47" fontSize="9.1" fill="var(--text-muted)">
        ∇f = 0, Hessian ∇²f ≻ 0 (all curvatures +)
      </text>
      <path d="M 48 82 Q 139 182 230 82" fill="none" stroke="var(--ok)" strokeWidth="2.5" />
      <circle cx="139" cy="132" r="5" fill="var(--ok)" />
      <text x="139" y="156" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        True basin — stable
      </text>
      <text x="139" y="182" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        (ε, γ)-SOSP satisfied
      </text>

      {/* 2. Strict Saddle */}
      <rect x="283" y="10" width="254" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="297" y="32" fontSize="11" fontWeight="700" fill="var(--warn)">
        2. Strict Saddle (λ_min ≤ −γ &lt; 0)
      </text>
      <text x="297" y="47" fontSize="9.1" fill="var(--text-muted)">
        ∇f = 0, at least one negative curvature
      </text>
      <path d="M 318 76 Q 410 132 502 76" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="4 3" />
      <path d="M 318 158 Q 410 62 502 158" fill="none" stroke="var(--danger)" strokeWidth="2.5" />
      <circle cx="410" cy="110" r="5.5" fill="var(--warn)" />
      <text x="410" y="142" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Escape ridge! (−γ)
      </text>
      <text x="410" y="182" textAnchor="middle" fontSize="8.6" fill="var(--warn)">
        GD stalls; Perturbed SGD escapes!
      </text>

      {/* 3. Degenerate Flat Plateau */}
      <rect x="554" y="10" width="254" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="568" y="32" fontSize="11" fontWeight="700" fill="var(--danger)">
        3. Degenerate Saddle (λ_min = 0)
      </text>
      <text x="568" y="47" fontSize="9.1" fill="var(--text-muted)">
        ∇f = 0, ∇²f = 0 (e.g., x₁² − x₂³ or x⁴)
      </text>
      <path d="M 590 116 C 640 116, 652 116, 681 116 C 710 116, 728 118, 772 154" fill="none" stroke="var(--danger)" strokeWidth="2.5" />
      <circle cx="681" cy="116" r="5" fill="var(--danger)" />
      <text x="681" y="140" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        Zero 2nd-order signal
      </text>
      <text x="681" y="182" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        NP-hard without strict-saddle condition
      </text>
    </svg>
  );
}

function SaddleEscapeHandTraceSvg() {
  const mapX = (x: number) => 90 + x * 135;
  const mapY = (y: number) => 162 - y * 195;
  const gdPts = [
    [2.0, 0],
    [1.0, 0],
    [0.5, 0],
    [0.25, 0],
    [0.125, 0],
    [0.0625, 0],
  ]
    .map(([x, y]) => `${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`)
    .join(' ');
  const psgdPts = [
    [0.5, 0.1],
    [0.25, 0.15],
    [0.125, 0.225],
    [0.0625, 0.3375],
    [0.03125, 0.5063],
  ]
    .map(([x, y]) => `${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`)
    .join(' ');

  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Hand-traceable trajectory on f(x,y) = x^2 - y^2: deterministic GD stays trapped on the x-axis ridge y=0 while an isotropic kick of y=0.1 amplifies by 1.5x every step"
    >
      <rect x="14" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Trajectory on f(x, y) = x² − y² (η = 0.25)
      </text>
      {/* Axes */}
      <line x1="48" y1={mapY(0)} x2="380" y2={mapY(0)} stroke="var(--danger-border)" strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1={mapX(0)} y1="48" x2={mapX(0)} y2="174" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="376" y={mapY(0) + 14} textAnchor="end" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        Ridge y = 0 (GD trap)
      </text>
      <text x={mapX(0) + 6} y="56" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Drop axis (y ↑)
      </text>

      {/* GD path */}
      <polyline fill="none" stroke="var(--danger)" strokeWidth="2.3" points={gdPts} />
      {[
        [2.0, 0],
        [1.0, 0],
        [0.5, 0],
        [0.25, 0],
      ].map(([x, y], i) => (
        <circle key={`gd-${i}`} cx={mapX(x)} cy={mapY(y)} r="3.6" fill="var(--danger)" />
      ))}
      <text x={mapX(2.0)} y={mapY(0) - 9} textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        (2, 0)
      </text>
      <circle cx={mapX(0)} cy={mapY(0)} r="5" fill="var(--warn)" />
      <text x={mapX(0) - 6} y={mapY(0) + 14} textAnchor="end" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Saddle
      </text>

      {/* PSGD path after kick at (0.5, 0) */}
      <line
        x1={mapX(0.5)}
        y1={mapY(0)}
        x2={mapX(0.5)}
        y2={mapY(0.1)}
        stroke="var(--purple)"
        strokeWidth="2"
        strokeDasharray="3 2"
      />
      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.6" points={psgdPts} />
      {[
        [0.5, 0.1],
        [0.25, 0.15],
        [0.125, 0.225],
        [0.0625, 0.3375],
        [0.03125, 0.5063],
      ].map(([x, y], i) => (
        <circle key={`ps-${i}`} cx={mapX(x)} cy={mapY(y)} r="3.8" fill="var(--ok)" />
      ))}
      <text x={mapX(0.5) + 8} y={mapY(0.1) + 4} fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        +ξ = (0, 0.1)
      </text>
      <text x={mapX(0.03125) + 10} y={mapY(0.5063) + 4} fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        (0.031, 0.506)
      </text>

      {/* Right panel: Multiplier summary */}
      <rect x="420" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Why a Tiny Kick Escapes Exponentially Fast
      </text>
      <text x="436" y="54" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ∇f(x, y) = (2x, −2y),   η = 0.25
      </text>

      <rect x="436" y="68" width="354" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="448" y="86" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Along x (positive curvature +2):
      </text>
      <text x="448" y="102" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        x_next = x − 0.25(2x) = 0.5 × x   (halves!)
      </text>

      <rect x="436" y="122" width="354" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="448" y="140" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Along y (negative curvature −2):
      </text>
      <text x="448" y="157" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        y_next = y − 0.25(−2y) = 1.5 × y   (grows 1.5×!)
      </text>
    </svg>
  );
}

function CosineVsWsdSvg() {
  const mapX = (s: number) => 56 + s * 330;
  const mapY = (lr: number) => 172 - lr * 102;
  const cosPts = Array.from({ length: 21 }, (_, i) => {
    const s = i / 20;
    const lr = s < 0.1 ? s / 0.1 : 0.5 * (1 + Math.cos((Math.PI * (s - 0.1)) / 0.9));
    return `${mapX(s).toFixed(1)},${mapY(lr).toFixed(1)}`;
  }).join(' ');
  const wsdPts = `${mapX(0)},${mapY(0)} ${mapX(0.1)},${mapY(1)} ${mapX(0.8)},${mapY(1)} ${mapX(1)},${mapY(0.05)}`;
  const branchPts = `${mapX(0.55)},${mapY(1)} ${mapX(0.75)},${mapY(0.05)}`;

  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of fixed-horizon Cosine learning rate decay versus Warmup-Stable-Decay WSD schedule and global gradient norm clipping"
    >
      {/* Left: Cosine vs WSD */}
      <rect x="14" y="10" width="406" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Fixed Cosine Decay vs. WSD Schedule
      </text>
      <text x="30" y="48" fontSize="9.1" fill="var(--text-muted)">
        WSD holds stable LR so any checkpoint can branch to decay
      </text>

      <line x1="50" y1="172" x2="394" y2="172" stroke="var(--border-strong)" strokeWidth="1.2" />
      <line x1="56" y1="62" x2="56" y2="178" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="48" y={mapY(1) + 4} textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        η_max
      </text>

      <polyline fill="none" stroke="var(--warn)" strokeWidth="2.1" strokeDasharray="5 3" points={cosPts} />
      <polyline fill="none" stroke="var(--ok)" strokeWidth="2.6" points={wsdPts} />
      <polyline fill="none" stroke="var(--purple)" strokeWidth="2" strokeDasharray="4 2" points={branchPts} />
      <circle cx={mapX(0.55)} cy={mapY(1)} r="4" fill="var(--purple)" />
      <text x={mapX(0.55)} y={mapY(1) - 8} textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Anytime decay branch
      </text>
      <text x={mapX(0.28)} y={mapY(0.66)} fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        Cosine (fixed T_max)
      </text>
      <text x={mapX(0.5)} y="188" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Warmup → Stable Plateau → Rapid Cooldown (WSD)
      </text>

      {/* Right: Global Gradient Clipping */}
      <rect x="436" y="10" width="370" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="452" y="32" fontSize="11.2" fontWeight="700" fill="var(--teal)">
        B. Global Gradient Norm Clipping (‖g‖₂ ≤ τ)
      </text>
      <text x="452" y="48" fontSize="9.1" fill="var(--text-muted)">
        Preserves direction g/‖g‖₂ while capping spike length
      </text>

      <circle cx="540" cy="120" r="42" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx="540" cy="120" r="3.5" fill="var(--text)" />
      {/* Spike vector shooting outside radius 42 */}
      <line x1="540" y1="120" x2="640" y2="78" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" />
      <line x1="540" y1="120" x2="579" y2="104" stroke="var(--ok)" strokeWidth="3.2" />
      <text x="646" y="82" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Raw spike g (‖g‖₂ ≫ τ)
      </text>
      <text x="602" y="128" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Clipped g·(τ/‖g‖₂)
      </text>
      <text x="621" y="186" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        Protects AdamW v_t from bad-batch spikes!
      </text>
    </svg>
  );
}

export const nonConvexSaddlesAndLlmOptimizersTopic: Topic = {
  id: 'nonconvex-saddles-and-llm-optimizers',
  number: '8.2',
  title: 'Non-Convex Saddle Geometry & 2024–2026 Foundation-Model Optimizers',
  summary:
    'From ε-First-Order Stationary Points (FOSP) and polynomial-time strict-saddle escape via Perturbed SGD to the 2024–2026 Large Language Model (LLM) optimization stack: Warmup–Stable–Decay (WSD) schedules, global gradient clipping, AdamW vs. Lion vs. Muon, Zero Redundancy Optimizer Stage 1 (ZeRO-1) capacity sizing, and the interactive SvrgMirrorAndNonConvexLab.',
  status: 'ready',
  sections: [
    {
      id: 'nonconvex-fosp-sosp-strict-saddles',
      number: '8.2.1',
      title: 'Non-Convex Stationarity, Strict Saddles & Perturbed SGD',
      depth: 'internals',
      summary:
        'From an everyday mountain-pass saddle intuition and hand-traceable 2D quadratic escape to distinguishing ε-First-Order Stationary Points (FOSP) from (ε, γ)-Second-Order Stationary Points (SOSP), Perturbed SGD guarantees, and mini-batch noise scale.',
      prerequisites: ['mirror-descent-bregman-geometry'],
      terms: [
        'First-Order Stationary Point (FOSP)',
        'Second-Order Stationary Point (SOSP)',
        'Strict-Saddle Property',
        'Perturbed Stochastic Gradient Descent (Perturbed SGD)',
        'Critical Batch Size',
      ],
      slides: [
        {
          id: 'nonconvex-pringle-saddle-intro',
          title: 'Balanced on a Mountain Pass & Non-Convex Vocabulary Primer',
          subtitle:
            'Why feeling flat ground under your boots (∇f = 0) does not mean you reached a valley—and how a tiny random nudge rescues you',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'In non-convex loss landscapes, flat spots (∇f = 0) are overwhelmingly saddle points shaped like a Pringle chip. Second-order curvature checks—or tiny isotropic noise kicks—let first-order methods roll off saddles into true valleys.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Motivating Puzzle: The Marble on a Pringle Chip (or Mountain Pass)
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  In a <strong>convex bowl</strong> (remember: one smooth cup with no false dips), flat slope{' '}
                  <MathFormula tex="\nabla f = 0" /> always means you won. Now picture a <strong>Pringle chip</strong>:
                  the dead center is flat too, curving <em>up</em> left-to-right and <em>down</em> front-to-back! If you
                  roll a marble straight down the spine toward the center, it balances helplessly on the ridge until a
                  tiny breeze nudges it sideways—sending it tumbling downhill.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. Stationarity Vocabulary (ε-FOSP &amp; (ε, γ)-SOSP)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <li>
                        <strong>ε-FOSP (First-Order Stationary Point)</strong>: any spot where the slope is nearly flat,{' '}
                        <MathFormula tex="\|\nabla f(x)\|_2 \le \epsilon" />. Could be a valley, a peak, or a saddle!
                      </li>
                      <li>
                        <strong>(ε, γ)-SOSP (Second-Order Stationary Point)</strong>: flat slope <em>plus</em> no
                        steep downward curvature—every <strong>Hessian eigenvalue</strong> (a number measuring how the
                        surface bends along each principal axis) obeys <MathFormula tex="\lambda_{\min} \ge -\gamma" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Escape Vocabulary (Strict Saddle &amp; Perturbed SGD)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <li>
                        <strong>Strict saddle</strong>: a saddle guaranteed to curve noticeably <em>downward</em> along
                        at least one direction (<MathFormula tex="\lambda_{\min} \le -\gamma &lt; 0" />)—not a totally
                        flat plateau!
                      </li>
                      <li>
                        <strong>Perturbed SGD</strong>: ordinary gradient descent that adds a tiny random nudge inside
                        a small ball whenever the gradient gets flat, knocking trajectories off the ridge without ever
                        computing a giant Hessian matrix!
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
                Neural network training is wildly non-convex—there are billions of weights twisting the loss surface
                into mountains, canyons, and passes. That forces us to lower our theoretical goal from &ldquo;find the
                one global bottom&rdquo; to &ldquo;don’t get stuck on a flat mountain pass.&rdquo;
              </p>
              <p>
                Here is a quick inline reminder on <strong>Hessian eigenvalues</strong>: the Hessian{' '}
                <MathFormula tex="\nabla^2 f(x)" /> is the square table of second derivatives telling you how the slope
                curves underfoot in every direction. Its eigenvalues <MathFormula tex="\lambda_i" /> give the pure
                curvature along perpendicular axes: positive (<MathFormula tex="\lambda_i &gt; 0" />) means curving{' '}
                <em>up</em> like a bowl; negative (<MathFormula tex="\lambda_i &lt; 0" />) means curving{' '}
                <em>down</em> like a hill you can slide off!
              </p>
              <p>
                Read the two vocabulary boxes on canvas before moving on: an <strong>ε-FOSP</strong> only checks the
                slope (<MathFormula tex="\nabla f" />), while an <strong>(ε, γ)-SOSP</strong> also checks the worst
                downward curve (<MathFormula tex="\lambda_{\min}" />). Remarkably, <strong>Perturbed SGD</strong>{' '}
                delivers the stronger second-order guarantee using only first-order slopes plus a tiny random nudge!
              </p>
            </>
          ),
        },
        {
          id: 'nonconvex-critical-points-basics',
          title: 'Non-Convex Landscapes: Local Minima, Strict Saddles & Plateaus',
          subtitle:
            'In non-convex optimization, ∇f(x) = 0 only gives a First-Order Stationary Point (FOSP), not a Second-Order Stationary Point (SOSP) — trapping deterministic Gradient Descent (GD) while Perturbed Stochastic Gradient Descent (SGD) escapes',
          tag: 'Mental Model · Non-Convex Geometry',
          fragments: 2,
          takeaway:
            'In d dimensions, a critical point has d Hessian eigenvalues; mixed signs create strict saddles that vastly outnumber local minima unless second-order curvature is checked.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CriticalPointsSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. Lab-Matching 2D Strict Saddle
                    </div>
                    <MathFormula
                      tex="f(x_1, x_2) = \tfrac{1}{2}x_1^2 - \tfrac{1}{2}x_2^2 + \tfrac{1}{4}x_2^4 \implies \nabla f(0,0) = (0,0), \quad \nabla^2 f(0,0) = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      At <MathFormula tex="(0, 0)" />, <MathFormula tex="f = 0" /> is a{' '}
                      <strong>First-Order Stationary Point (FOSP)</strong>, yet moving slightly along{' '}
                      <MathFormula tex="x_2" /> drops energy down to the true global minima{' '}
                      <MathFormula tex="(0, \pm 1)" /> with <MathFormula tex="f = -0.25" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      2. Why High Dimensions Are Dominated by Saddles
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="\mathbb{R}^d" />, if each Hessian eigenvalue at a critical point is positive
                      with probability <MathFormula tex="1/2" />, only <MathFormula tex="2^{-d}" /> critical points are
                      local minima—while almost all (<MathFormula tex="1 - 2^{-d}" />) are saddle points!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three panels across the top row. In <strong>Panel 1 (local minimum)</strong>, every
                direction curves upward (<MathFormula tex="\lambda_{\min} &gt; 0" />), so any bump sends you rolling
                right back to the bottom. In <strong>Panel 2 (strict saddle)</strong>, the dashed blue direction curves
                up while the solid red direction curves sharply <em>down</em> (<MathFormula tex="\lambda_{\min} \le -\gamma" />):
                you can slide right off to lower loss! In <strong>Panel 3 (degenerate saddle)</strong>, both slope and
                curvature vanish—giving neither first- nor second-order optimizers an immediate clue where to go.
              </p>
              <p>
                The coin-flip calculation in Box 2 explains why deep learning researchers obsess over saddles rather
                than bad local minima: even in a modest <MathFormula tex="d = 100" />-dimensional space, the odds that
                every single eigenvalue happens to point upward simultaneously are{' '}
                <MathFormula tex="2^{-100} \approx 10^{-30}" />! Almost every flat spot high up on the loss surface is
                a strict saddle waiting for a tiny nudge off the ridge.
              </p>
            </>
          ),
        },
        {
          id: 'saddle-escape-hand-trace',
          title: 'Worked Trace by Hand: Escaping f(x, y) = x² − y² With One Kick',
          subtitle:
            'Exact arithmetic comparing deterministic GD trapped along y = 0 against a single isotropic noise kick +ξ = (0, 0.1)',
          tag: 'Worked Trace · Exact Numbers',
          fragments: 2,
          takeaway:
            'On f(x, y) = x² − y² with η = 0.25, GD multiplies x by 0.5 and y by 1.5 each step. Starting on y = 0 traps GD forever; one kick to y = 0.1 grows 1.5× per step to y = 0.506 in 4 steps!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SaddleEscapeHandTraceSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      1. Deterministic GD From (2, 0) — Trapped Forever!
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.24rem' }}>
                      <div>
                        Step 1: <MathFormula tex="(2,\; 0) \to (1,\; 0)" /> (<MathFormula tex="f = 1.00" />)
                      </div>
                      <div>
                        Step 2: <MathFormula tex="(1,\; 0) \to (0.5,\; 0)" /> (<MathFormula tex="f = 0.25" />)
                      </div>
                      <div>
                        Step 3: <MathFormula tex="(0.5,\; 0) \to (0.25,\; 0)" /> (<MathFormula tex="f = 0.0625" />)
                      </div>
                      <div>
                        Step 6: <MathFormula tex="(0.03125,\; 0)" /> (<MathFormula tex="f \approx 0.001" />) —{' '}
                        <strong>never leaves y = 0!</strong>
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Isotropic Kick +ξ = (0, 0.1) at (0.5, 0)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.24rem' }}>
                      <div>
                        Kick: <MathFormula tex="(0.5,\; 0.1)" /> (<MathFormula tex="f = 0.240" />)
                      </div>
                      <div>
                        +1 step: <MathFormula tex="(0.25,\; 0.15)" /> (<MathFormula tex="f = 0.040" />)
                      </div>
                      <div>
                        +2 steps: <MathFormula tex="(0.125,\; 0.225)" /> (<MathFormula tex="f = -0.035" />)
                      </div>
                      <div>
                        +4 steps: <MathFormula tex="(0.03125,\; 0.5063)" /> (<MathFormula tex="f = -0.255" />) —{' '}
                        <strong>escaped!</strong>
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
                Work through the algebra of <MathFormula tex="f(x, y) = x^2 - y^2" /> right here—it takes ten seconds
                and explains every saddle-escape theorem in the literature. The gradient is{' '}
                <MathFormula tex="\nabla f(x, y) = (2x, -2y)" />. With step size <MathFormula tex="\eta = 0.25" />,
                the update rule separates completely into two tiny multiplications:{' '}
                <MathFormula tex="x_{\text{next}} = x - 0.5x = 0.5x" /> and{' '}
                <MathFormula tex="y_{\text{next}} = y + 0.5y = 1.5y" />!
              </p>
              <p>
                Look at Box 1: because <MathFormula tex="1.5 \times 0 = 0" />, deterministic Gradient Descent starting
                on the ridge <MathFormula tex="y = 0" /> keeps <MathFormula tex="y = 0" /> forever while halving{' '}
                <MathFormula tex="x" /> straight into the saddle <MathFormula tex="(0, 0)" />. Now look at Box 2: the
                instant we inject a tiny random kick of <MathFormula tex="0.1" /> along <MathFormula tex="y" />, the
                negative curvature amplifies it by <MathFormula tex="1.5^k" />: after just 4 steps,{' '}
                <MathFormula tex="0.1 \times 1.5^4 = 0.50625" /> and the loss plunges negative to{' '}
                <MathFormula tex="-0.255" />! (On the lab’s bounded surface{' '}
                <MathFormula tex="\frac{1}{2}x_1^2 - \frac{1}{2}x_2^2 + \frac{1}{4}x_2^4" />, the extra{' '}
                <MathFormula tex="\frac{1}{4}x_2^4" /> bends the drop back up to form clean bottoms at{' '}
                <MathFormula tex="(0, \pm 1)" />.)
              </p>
            </>
          ),
        },
        {
          id: 'fosp-vs-sosp-formal-bounds',
          title: 'Formal Definitions: ε-FOSP vs. (ε, γ)-SOSP',
          subtitle:
            'Moving from gradient-norm guarantees in smooth non-convex optimization to Hessian-eigenvalue guarantees under the Strict-Saddle Property',
          tag: 'Formal Theory · Complexity Bounds',
          fragments: 2,
          takeaway:
            'Standard SGD guarantees an ε-FOSP in O(ε⁻⁴) gradient queries; under Hessian Lipschitzness, Perturbed SGD upgrades that guarantee to an (ε, γ)-SOSP in polynomial time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    ε-First-Order Stationary Point (ε-FOSP)
                  </div>
                  <MathFormula tex="\|\nabla f(x)\|_2 \le \epsilon" display />
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Achieved by deterministic Gradient Descent (GD) in <MathFormula tex="O(L\Delta_f / \epsilon^2)" />{' '}
                    steps and by <strong>SGD</strong> in <MathFormula tex="O(L\Delta_f \sigma^2 / \epsilon^4)" />{' '}
                    queries (where <MathFormula tex="\Delta_f = f(x_0) - f^*" />). Says <em>nothing</em> about saddles!
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    (ε, γ)-Second-Order Stationary Point (SOSP)
                  </div>
                  <MathFormula
                    tex="\|\nabla f(x)\|_2 \le \epsilon \quad \text{AND} \quad \lambda_{\min}\big(\nabla^2 f(x)\big) \ge -\gamma"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Requires no significant negative curvature. When every saddle obeys the{' '}
                    <strong>Strict-Saddle Property</strong> (<MathFormula tex="\lambda_{\min}(\nabla^2 f) \le -\gamma" />),
                    every <MathFormula tex="(\epsilon, \gamma)" />-SOSP must be near a local minimum!
                  </p>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      1. Hessian Lipschitzness Requirement
                    </div>
                    <MathFormula
                      tex="\|\nabla^2 f(x) - \nabla^2 f(y)\|_2 \le \rho \|x - y\|_2"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Smoothness of the Hessian (<MathFormula tex="\rho" />-Lipschitz) ensures the negative curvature{' '}
                      <MathFormula tex="-\gamma" /> persists across a wide enough neighborhood for gradient steps to
                      roll off the ridge before curvature flips.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      2. Why Degenerate Plateaus Are Excluded
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If a saddle is completely flat (<MathFormula tex="\lambda_{\min} = 0" />, e.g.{' '}
                      <MathFormula tex="x_1^2 - x_2^4" /> or higher-order monkey saddles), testing whether a critical
                      point is a local minimum is NP-hard in general. Strict saddles guarantee a first-order escape path!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why non-convex SGD pays <MathFormula tex="O(\epsilon^{-4})" /> gradient queries to reach an{' '}
                <MathFormula tex="\epsilon" />-FOSP, compared to <MathFormula tex="O(\epsilon^{-2})" /> for full-batch
                GD: stochastic variance <MathFormula tex="\sigma^2" /> forces a smaller step size{' '}
                <MathFormula tex="\eta \propto \epsilon^2 / (L\sigma^2)" /> across{' '}
                <MathFormula tex="T \propto \epsilon^{-4}" /> steps (the classic Ghadimi &amp; Lan 2013 bound). In
                plain numbers, cutting your target gradient norm by <MathFormula tex="10\times" /> costs{' '}
                <MathFormula tex="100\times" /> more full-batch steps—or <MathFormula tex="10{,}000\times" /> more
                unreduced SGD steps!
              </p>
              <p>
                Then look at the bottom row to understand the two assumptions needed to upgrade from{' '}
                <MathFormula tex="\epsilon" />-FOSP to <MathFormula tex="(\epsilon, \gamma)" />-SOSP. First,{' '}
                <strong><MathFormula tex="\rho" />-Hessian Lipschitzness</strong> simply prevents the bowl’s curvature
                from flipping unpredictably the instant you take a step off the ridge. Second, excluding{' '}
                <strong>degenerate flat plateaus</strong> avoids pathological NP-hard counterexamples where second
                derivatives vanish identically.
              </p>
            </>
          ),
          references: [
            {
              label: 'Escaping From Saddle Points — Online Stochastic Gradient for Tensor Decomposition',
              authors: 'Ge, R., Huang, F., Jin, C., & Yuan, Y.',
              venue: 'Conference on Learning Theory (COLT)',
              year: 2015,
            },
            {
              label: 'How to Escape Saddle Points Efficiently',
              authors: 'Jin, C., Ge, R., Netrapalli, P., Kakade, S. M., & Jordan, M. I.',
              venue: 'International Conference on Machine Learning (ICML)',
              year: 2017,
            },
          ],
        },
        {
          id: 'perturbed-sgd-saddle-escape-derivation',
          title: 'Perturbed SGD: Escaping Exponential Saddle Traps in Polynomial Time',
          subtitle:
            'Why deterministic Gradient Descent can stall for Ω(exp(d)) steps near saddles, and how isotropic perturbation breaks the stuck region',
          tag: 'Mechanism · Saddle Escape',
          fragments: 1,
          takeaway:
            'Deterministic GD trapped near the stable manifold takes exponential time to escape; adding small isotropic ball noise ξ triggers (1 + ηγ)^k growth along λ_min ≤ −γ, escaping in O(polylog(d)) steps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="How Perturbed GD / SGD Escapes a Strict Saddle"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Deterministic trap on the stable manifold',
                    tex: 'x_{t+1} = x_t - \\eta \\nabla f(x_t) \\implies (x_{t+1})_2 = (1 + \\eta\\gamma)(x_t)_2 \\quad\\text{near } (0,0)',
                    note: 'If (x_0)_2 = 0 exactly, (x_t)_2 stays 0 forever! Even with tiny |(x_0)_2| = δ, Du et al. (2017) proved GD takes Ω(exp(d)) steps across chained saddles.',
                  },
                  {
                    label: 'Isotropic ball perturbation trigger when gradient is small',
                    tex: '\\text{If } \\|\\nabla f(x_t)\\|_2 \\le g_{\\text{thresh}}: \\quad x_t \\leftarrow x_t + \\xi_t, \\quad \\xi_t \\sim \\mathrm{Unif}\\big(\\mathbb{B}_0(r)\\big)',
                    note: 'Perturbed GD (Jin et al., 2017) or mini-batch Perturbed SGD injects isotropic noise of tiny radius r so trajectories cannot hug the thin stuck pancake.',
                  },
                  {
                    label: 'Thin-pancake volume argument (Measure of Stuck Set)',
                    tex: '\\text{Width along } v_{\\min} \\le \\delta_{\\text{stuck}} \\implies \\frac{\\mathrm{Vol}(\\mathcal{X}_{\\text{stuck}})}{\\mathrm{Vol}(\\mathbb{B}_0(r))} \\le O\\!\\left(\\frac{\\delta_{\\text{stuck}}\\sqrt{d}}{r}\\right) \\ll 1',
                    note: 'Inside the d-dimensional perturbation ball, points that stay trapped form a razor-thin pancake perpendicular to the negative eigenvector v_min!',
                  },
                  {
                    label: 'Exponential roll-off & polylog(d) escape time',
                    tex: 't_{\\text{escape}} \\le \\frac{\\log(r\\sqrt{d}/\\delta)}{\\eta\\gamma} = O\\!\\left(\\frac{\\log d}{\\eta\\gamma}\\right), \\qquad \\Delta f \\le -\\Omega\\!\\left(\\frac{\\gamma^3}{\\rho^2}\\right)',
                    note: 'Once outside the thin pancake, negative curvature amplifies growth by (1 + ηγ)^t, guaranteeing a macroscopic drop in f within O(polylog(d)/ε²) steps!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Why Mini-Batch SGD Often Escapes Saddles Automatically
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    As long as stochastic gradient noise has nonzero variance along the negative eigenvector{' '}
                    <MathFormula tex="v_{\min}" /> (or explicit isotropic perturbation is added when{' '}
                    <MathFormula tex="\|\nabla f\|" /> drops), SGD escapes every strict saddle without ever computing a{' '}
                    <MathFormula tex="d \times d" /> Hessian!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The visual heart of Jin et al. (2017) is Step 3’s <strong>thin-pancake volume argument</strong>. When
                you add a random nudge uniformly inside a tiny <MathFormula tex="d" />-dimensional ball around a strict
                saddle, which starting points remain trapped? Only points whose slice along the single escape direction{' '}
                <MathFormula tex="v_{\min}" /> is ultra-thin—like a microscopic pancake floating inside a sphere!
              </p>
              <p>
                Even in <MathFormula tex="d = 10^9" /> dimensions, almost the entire volume of the ball sits safely
                outside that razor-thin pancake. Step 4 then applies the exact same <MathFormula tex="(1 + \eta\gamma)^t" />{' '}
                exponential growth you just traced by hand (<MathFormula tex="1.5^t" /> on{' '}
                <MathFormula tex="x^2 - y^2" />!), guaranteeing a macroscopic loss drop with only{' '}
                <MathFormula tex="O(\operatorname{polylog}(d))" /> dimension overhead—no Hessian matrix or Newton
                inversion required!
              </p>
            </>
          ),
          references: [
            {
              label: 'How to Escape Saddle Points Efficiently',
              authors: 'Jin, C., Ge, R., Netrapalli, P., Kakade, S. M., & Jordan, M. I.',
              venue: 'International Conference on Machine Learning (ICML)',
              year: 2017,
            },
          ],
        },
        {
          id: 'noise-scale-critical-batch-size',
          title: 'Trade-Offs: Gradient Noise Scale, Critical Batch Size & Flat Minima',
          subtitle:
            'Balancing hardware parallelism (large batch B) against stochastic optimization efficiency and generalization sharpness',
          tag: 'Trade-Offs · Scaling Laws',
          fragments: 2,
          takeaway:
            'Below the Critical Batch Size B_crit, doubling batch size halves steps linearly; above B_crit, gradient noise vanishes and extra batch tokens yield diminishing optimization returns.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Gradient Noise Scale &amp; Critical Batch Size (McCandlish et al., 2018)
                </div>
                <MathFormula
                  tex="B_{\text{noise}} \;=\; \frac{\operatorname{tr}(\Sigma)}{\|\nabla f(x)\|_2^2}, \qquad \frac{S}{S_{\min}} \;=\; 1 + \frac{B_{\text{noise}}}{B}, \qquad \frac{E}{E_{\min}} \;=\; 1 + \frac{B}{B_{\text{noise}}}"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  Here <MathFormula tex="S" /> is optimizer steps, <MathFormula tex="E = B \cdot S" /> is total
                  training examples processed, and <MathFormula tex="\operatorname{tr}(\Sigma)" /> is total per-example
                  gradient variance. When <MathFormula tex="B \ll B_{\text{noise}}" />, mini-batches are noise-limited
                  and scaling <MathFormula tex="B" /> cuts wall-clock steps <MathFormula tex="S" /> linearly at almost
                  zero extra compute <MathFormula tex="E" />; above <MathFormula tex="B \gg B_{\text{noise}}" />,
                  extra batch tokens buy almost no step reduction!
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. SGD Noise Temperature (η / B) &amp; Flat Basins
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Continuous-time Stochastic Differential Equation (SDE) approximations show SGD diffuses with
                      effective temperature <MathFormula tex="T_{\text{eff}} \propto \frac{\eta}{B}" />: high noise
                      scale helps trajectories bounce out of sharp, brittle minima into wide, flat generalization basins.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      2. Why B_noise Grows During Training
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Early in training, true gradient norm <MathFormula tex="\|\nabla f\|_2" /> is large so{' '}
                      <MathFormula tex="B_{\text{noise}}" /> is small; late in training as <MathFormula tex="\|\nabla f\| \to 0" />,
                      <MathFormula tex="B_{\text{noise}}" /> grows—justifying <strong>batch-size warmup</strong> in
                      cluster training!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Plug concrete numbers into the OpenAI Noise Scale formula to feel how practical it is. Suppose a
                pretraining phase has <MathFormula tex="B_{\text{noise}} = 2\text{M}" /> tokens. If you train at{' '}
                <MathFormula tex="B = 2\text{M}" /> tokens, <MathFormula tex="E/E_{\min} = 1 + 1 = 2" /> (the classic
                sweet spot balancing wall-clock speed and token efficiency). If you crank the batch up to{' '}
                <MathFormula tex="B = 16\text{M}" /> tokens just to keep 4,096 GPUs busy, then{' '}
                <MathFormula tex="E/E_{\min} = 1 + 8 = 9" /> vs. <MathFormula tex="2" />—you burn roughly{' '}
                <strong>4.5× more tokens</strong> to hit the same loss!
              </p>
              <p>
                That also explains <strong>batch-size warmup</strong>: at step 1 every example points roughly downhill
                (big <MathFormula tex="\|\nabla f\|_2" />, small <MathFormula tex="B_{\text{noise}}" />), so tiny
                batches are fastest. Later near the valley bottom, examples disagree more relative to the tiny average
                slope (huge <MathFormula tex="B_{\text{noise}}" />), so huge batches become token-efficient right when
                you need parallelism most!
              </p>
            </>
          ),
          references: [
            {
              label: 'An Empirical Model of Large-Batch Training',
              authors: 'McCandlish, S., Kaplan, J., Amodei, D., & OpenAI Dota Team',
              venue: 'Technical Report / OpenAI',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-nonconvex-strict-saddles',
          title: 'Diagnostic Check: Non-Convex Stationarity & Strict Saddles',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.1',
          fragments: 0,
          takeaway:
            'Under Hessian Lipschitzness and the Strict-Saddle Property, Perturbed SGD escapes negative-curvature saddle ridges in O(polylog(d)) steps to reach an (ε, γ)-SOSP without computing Hessians.',
          visual: (
            <CheckQuestion
              scenario="A high-dimensional (d = 10⁸) non-convex objective satisfies L-smoothness, ρ-Lipschitz Hessians, and the Strict-Saddle Property (every critical point with λ_min(∇²f) > −γ is a local minimum). Deterministic Gradient Descent stalls at x_t where ‖∇f(x_t)‖₂ = 10⁻⁶, yet f(x_t) is far above the global minimum."
              prompt="Which conclusion and algorithmic fix are mathematically sound?"
              options={[
                {
                  id: 'a',
                  label: 'Deterministic GD is stuck at an isolated global minimum; only increasing L can lower f(x_t)',
                  detail: 'A small gradient norm only guarantees an ε-FOSP, not a local minimum, when negative curvature exists.',
                },
                {
                  id: 'b',
                  label: 'You must explicitly form the 10⁸ × 10⁸ Hessian matrix ∇²f(x_t) and invert it to leave a strict saddle',
                  detail: 'A 10⁸ × 10⁸ dense Hessian requires ~10¹⁶ entries—completely infeasible in memory or compute.',
                },
                {
                  id: 'c',
                  label: 'Decaying step size η_t → 0 faster forces deterministic GD off the stable manifold of the saddle',
                  detail: 'Shrinking η_t → 0 slows movement along the ridge even further rather than perturbing off the stable manifold.',
                },
                {
                  id: 'd',
                  label: 'x_t is an ε-FOSP near a strict saddle (λ_min ≤ −γ); injecting small isotropic ball noise (Perturbed SGD) escapes in O(polylog(d)) steps to an (ε, γ)-SOSP',
                  detail: 'Points trapped near the stable manifold form a razor-thin pancake; isotropic noise triggers exponential roll-off along v_min.',
                },
              ]}
              correctId="d"
              explanation="An ε-First-Order Stationary Point (‖∇f‖ ≤ ε) does not prevent saddle traps. Under the Strict-Saddle Property, Perturbed SGD injects tiny isotropic perturbations when gradients are small, escaping the thin stuck region in O(polylog(d)) iterations via negative curvature λ_min ≤ −γ to guarantee an (ε, γ)-SOSP."
            />
          ),
          notes: (
            <>
              <p>
                Match the clues step by step: <MathFormula tex="\|\nabla f(x_t)\|_2 = 10^{-6}" /> proves{' '}
                <MathFormula tex="x_t" /> is an <MathFormula tex="\epsilon" />-FOSP, and high loss under the
                Strict-Saddle Property signals negative curvature (<MathFormula tex="\lambda_{\min} \le -\gamma" />).
                Option <strong>(D)</strong> names the exact first-order fix: Perturbed SGD breaks the thin stuck
                pancake in <MathFormula tex="O(\operatorname{polylog}(d))" /> steps without ever building a Hessian.
              </p>
              <p>
                Why each distractor fails: <strong>(A)</strong> mistakes a flat slope for a global minimum (and{' '}
                <MathFormula tex="L" /> is a fixed property of the objective, not a knob you turn up!).{' '}
                <strong>(B)</strong> asks for a dense <MathFormula tex="10^8 \times 10^8" /> matrix—that is{' '}
                <MathFormula tex="10^{16}" /> numbers (tens of petabytes of RAM!). <strong>(C)</strong> shrinks the step
                size on the exact zero-gradient manifold, freezing you even tighter onto the saddle ridge.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'frontier-llm-optimizers-zero1-lab',
      number: '8.2.2',
      title: '2024–2026 LLM Optimizers, WSD Schedules, ZeRO-1 & Interactive Lab',
      depth: 'sota',
      summary:
        'Frontier Large Language Model (LLM) training systems: Warmup–Stable–Decay (WSD) schedules, global gradient norm clipping, AdamW vs. Lion vs. Muon matrix orthogonalization, ZeRO-1 mixed-precision capacity sizing, and the Step-0 POE SvrgMirrorAndNonConvexLab.',
      prerequisites: ['nonconvex-fosp-sosp-strict-saddles'],
      terms: [
        'Warmup–Stable–Decay (WSD)',
        'Large Language Model (LLM)',
        'Adaptive Moment Estimation with Decoupled Weight Decay (AdamW)',
        'Evolved Sign Momentum (Lion)',
        'MomentUm Orthogonalized by Newton–Schulz (Muon)',
        'Zero Redundancy Optimizer Stage 1 (ZeRO-1)',
      ],
      slides: [
        {
          id: 'llm-optimizers-primer-intro',
          title: 'Why Training a 7B+ LLM Breaks Textbook Optimizers & Primer',
          subtitle:
            'Streaming trillion-token corpora, corrupted batch spikes, and GPU memory walls—introducing the 2024–2026 optimization stack in plain English',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'Modern LLM training combines WSD schedules (flexible cooldown branching), global gradient clipping (spike protection), memory-lean/spectral optimizers (AdamW, Lion, Muon), and ZeRO-1 sharding.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Three Real-World Obstacles at Frontier Scale (7B–700B Parameters)
                </div>
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  (1) <strong>Unknown stop time:</strong> you keep feeding new web data and want to evaluate cleanly at
                  1T, 2T, or 5T tokens without restarting. (2) <strong>Bad-batch explosions:</strong> one corrupted
                  document can spike the gradient 100× and wreck training. (3) <strong>GPU memory wall:</strong> storing
                  extra optimizer buffers per parameter easily overflows an 80 GB H100!
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      1. Stability &amp; System Vocabulary (WSD, Clipping, ZeRO-1)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.77rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>WSD schedule (Warmup–Stable–Decay)</strong>: ramp the learning rate up, hold it steady
                        indefinitely, then branch off a fast cooldown whenever you want a finished checkpoint.
                      </li>
                      <li>
                        <strong>Gradient clipping</strong>: if the combined gradient arrow is longer than threshold{' '}
                        <MathFormula tex="\tau" />, shrink its length down to <MathFormula tex="\tau" /> without
                        changing its direction.
                      </li>
                      <li>
                        <strong>ZeRO-1</strong>: splits optimizer memory across GPUs in a data-parallel group so each
                        GPU stores only <MathFormula tex="1/N_{\text{DP}}" /> of the heavy FP32 optimizer state!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      2. Optimizer Vocabulary (AdamW, Lion, Muon)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.77rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <li>
                        <strong>AdamW</strong>: tracks smoothed gradient <em>mean</em> (<MathFormula tex="m" />) and{' '}
                        <em>squared scale</em> (<MathFormula tex="v" />) per parameter (2× state), adapting step sizes
                        coordinate-by-coordinate.
                      </li>
                      <li>
                        <strong>Lion</strong>: drops <MathFormula tex="v" /> (1× state!) and steps by{' '}
                        <MathFormula tex="\pm \eta" /> using only the <em>sign</em> of smoothed momentum.
                      </li>
                      <li>
                        <strong>Muon</strong>: treats 2D weight layers as <em>matrices</em>, using 5 fast matrix
                        multiplies (Newton–Schulz) to balance singular values—a GPU-friendly substitute for SVD!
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
                Everything you learned earlier—variance, step sizes, non-Euclidean geometry, and saddle escape—now
                comes together in the actual software running on modern H100/B200 clusters. Notice why textbook
                variance-reduction methods like SVRG rarely appear here: web-scale pretraining streams trillions of
                tokens with no fixed finite sum to snapshot.
              </p>
              <p>
                Instead, engineers solve the three practical bottlenecks listed in the top card using the six tools
                defined on canvas. Quick inline reminders before the deep dives: <strong>momentum</strong> is simply a
                running average of past gradients (smoothing out noisy zigzags), and <strong>SVD</strong> (Singular
                Value Decomposition) factors any 2D matrix <MathFormula tex="M = U\Sigma V^T" /> so dropping{' '}
                <MathFormula tex="\Sigma" /> leaves the pure orthogonal rotation <MathFormula tex="UV^T" />—giving every
                direction equal step strength!
              </p>
            </>
          ),
        },
        {
          id: 'wsd-schedules-and-grad-clipping',
          title: '2024–2026 Schedules & Stability: Cosine vs. WSD & Gradient Clipping',
          subtitle:
            'Why frontier Large Language Model (LLM) runs adopt Warmup–Stable–Decay (WSD) over fixed Cosine schedules and enforce global gradient norm clipping',
          tag: '2024–2026 SOTA · Training Schedules',
          fragments: 2,
          takeaway:
            'WSD replaces fixed-horizon Cosine decay with an indefinite high-LR plateau plus short rapid annealing—enabling continual pretraining and cheap checkpoint evaluations without re-running from step 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CosineVsWsdSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Linear Warmup &amp; Warmup–Stable–Decay (WSD)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Early Transformer attention/LayerNorm steps suffer high curvature spikes and cold{' '}
                      <MathFormula tex="v_t" /> estimates—so linear learning rate (LR) warmup prevents initial divergence. Then{' '}
                      <strong>Warmup–Stable–Decay (WSD)</strong> holds constant <MathFormula tex="\eta_{\max}" /> so
                      teams can branch a fast cooldown (e.g., <MathFormula tex="10\%" /> steps) from <em>any</em>{' '}
                      checkpoint!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Global Gradient Norm Clipping (‖g‖₂ ≤ τ = 1.0)
                    </div>
                    <MathFormula
                      tex="g_{\text{clipped}} \;=\; \min\!\left(1,\, \frac{\tau}{\|g\|_2}\right) g"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Corrupted web documents or long-context outliers trigger huge gradient norms. Global clipping
                      rescales the full parameter vector uniformly—preserving descent direction while protecting AdamW’s{' '}
                      <MathFormula tex="v_t" /> Exponential Moving Average (EMA) from lingering spike contamination!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two curves in Panel A above. Under a classic <strong>Cosine schedule</strong>, you have to
                guess your total token budget <MathFormula tex="T_{\max}" /> on day one. If a team wants to evaluate a
                model halfway through or extend training with fresh data, Cosine fights you: halfway through, the LR is
                still awkwardly mid-slope, and at the end it has already collapsed near zero. <strong>WSD</strong>{' '}
                keeps the main trunk running smoothly at <MathFormula tex="\eta_{\max}" /> (like staying on the highway)
                and branches off a quick cooldown exit ramp whenever you want to measure or ship a checkpoint!
              </p>
              <p>
                In Panel B, global norm clipping acts like a surge protector: if <MathFormula tex="\|g\|_2 = 50" /> and{' '}
                <MathFormula tex="\tau = 1.0" />, it multiplies every gradient entry by <MathFormula tex="1/50" />,
                keeping the exact direction while preventing a single bad batch from inflating AdamW’s running squared
                average <MathFormula tex="v_t" /> for the next hundreds of steps.
              </p>
              <Callout kind="research" title="Why Cosine Decay Broke Continual Pretraining">
                In a fixed Cosine schedule, if a stronger data mix arrives at 1.8T tokens of a 2T run when{' '}
                <MathFormula tex="\eta_t \approx 0" />, training stalls unless you re-warm the LR (often causing
                catastrophic forgetting). <strong>WSD</strong> keeps the main trunk in the Stable plateau and saves
                cooldown checkpoints cleanly!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'MiniCPM: Unveiling the Potential of Small Language Models with Scalable Training Strategies',
              authors: 'Hu, S., Tu, Y., Han, X., He, C., Cui, G., Long, X., et al.',
              venue: 'COLM / Technical Report',
              year: 2024,
            },
          ],
        },
        {
          id: 'adamw-vs-lion-vs-muon-2026',
          title: '2024–2026 LLM Optimizers: AdamW vs. Lion vs. Muon',
          subtitle:
            'Comparing Adaptive Moment Estimation with Decoupled Weight Decay (AdamW), Evolved Sign Momentum (Lion), and MomentUm Orthogonalized by Newton–Schulz (Muon)',
          tag: '2024–2026 SOTA · Optimizer Geometry',
          fragments: 1,
          takeaway:
            'AdamW adapts entries diagonally using 2× state (m, v); Lion cuts state to 1× via sign(·) updates; Muon runs 5-step BF16 Newton–Schulz on 2D matrices for basis-invariant polar updates in 1× state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="1×-State Frontier Optimizers: Lion vs. Muon (Newton–Schulz)"
                filename="lion_and_muon.py"
                language="python"
                code={LION_AND_MUON_CODE}
                steps={[
                  {
                    title: 'Lion: Sign of interpolated momentum (1× state m)',
                    lines: [1, 2, 3, 4, 5, 6],
                    tag: 'ℓ_∞ Steepest Descent',
                    explanation:
                      'Discovered via program search (Chen et al., 2023), Lion takes sign(β₁m + (1−β₁)g) so every parameter moves by exactly ±lr—tracking only m (half AdamW memory) with 3–10× smaller lr and larger weight decay.',
                  },
                  {
                    title: 'Muon: 5-step quintic Newton–Schulz on 2D matrices',
                    lines: [8, 9, 10, 11, 12, 13, 14, 15, 16],
                    tag: 'Spectral Norm Polar UVᵀ',
                    explanation:
                      'Instead of Singular Value Decomposition (SVD) on a Graphics Processing Unit (GPU), Muon runs 5 fast 16-bit Brain Floating-Point (BF16) matrix multiplies on momentum M_t to approximate UVᵀ—orthogonalizing rotated weight spectra!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    Side-by-Side Comparison: Geometry, State Memory &amp; Production Hybrid
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Optimizer</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>State / Param</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Norm / Preconditioning</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>2025–2026 Production Role</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>AdamW</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>2× (m, v)</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Diagonal entry-wise 1/√v̂</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Default baseline; 1D norms &amp; embeddings</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>Lion</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>1× (m)</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>ℓ_∞ sign momentum (±1)</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Memory-tight vision/diffusion &amp; large-batch</td>
                        </tr>
                        <tr>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>Muon</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>1× (M)</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>2D spectral polar UVᵀ (NS-5)</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>2D hidden attention / Multi-Layer Perceptron (MLP) blocks (paired w/ AdamW)</td>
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
                Notice how cleanly the Mirror Descent theme reappears inside modern LLM optimizers! Every optimizer
                here is steepest descent under a different way of measuring step size: <strong>AdamW</strong> scales
                every parameter diagonally using its own running variance; <strong>Lion</strong> moves every parameter
                by the exact same magnitude (<MathFormula tex="\ell_\infty" /> norm, using <code>sign</code>); and{' '}
                <strong>Muon</strong> operates on entire 2D weight matrices at once under the matrix spectral norm{' '}
                <MathFormula tex="\|\Delta W\|_2" />!
              </p>
              <p>
                Walk through the 5-line Newton–Schulz loop in <code>lion_and_muon.py</code>: dividing by{' '}
                <code>frobenius_norm(M)</code> puts all singular values inside <MathFormula tex="[0, 1]" />, and
                repeating the quintic polynomial <MathFormula tex="3.4445 x - 4.7750 x^3 + 2.0315 x^5" /> pushes small
                and large singular values smoothly toward <MathFormula tex="1" />—approximating the orthogonal polar
                factor <MathFormula tex="UV^T" /> using pure BF16 matrix multiplies that fly on GPU Tensor Cores! In
                2025–2026 production runs, Muon drives the 2D hidden layers while AdamW still handles embeddings,
                output heads, and 1D normalization vectors.
              </p>
            </>
          ),
          references: [
            {
              label: 'Decoupled Weight Decay Regularization',
              authors: 'Loshchilov, I. & Hutter, F.',
              venue: 'International Conference on Learning Representations (ICLR)',
              year: 2019,
            },
            {
              label: 'Symbolic Discovery of Optimization Algorithms',
              authors: 'Chen, X., Liang, C., Huang, D., Real, E., Wang, K., et al.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS)',
              year: 2023,
            },
            {
              label: 'Muon: An Optimizer for Hidden Layers in Neural Networks',
              authors: 'Jordan, K., Jin, Y., Boza, V., You, J., Cesista, F., Newhouse, L., & Bernstein, J.',
              venue: 'Technical Report',
              year: 2024,
            },
          ],
        },
        {
          id: 'zero1-optimizer-memory-sizing',
          title: 'Staff Capacity Sizing: ZeRO-1 Optimizer State & Mixed Precision',
          subtitle:
            'Hand-traceable BF16 + FP32 VRAM math for a 7B Large Language Model across 8× 80 GB H100 GPUs (DDP vs. ZeRO-1)',
          tag: 'Staff App · Cluster Memory Sizing',
          fragments: 1,
          takeaway:
            'Mixed-precision AdamW consumes 16Ψ bytes (12Ψ in FP32 master/m/v); ZeRO-1 shards those 12Ψ across N_DP GPUs (112 → 38.5 GB/GPU) without extra weight AllGathers, and Lion/Muon cut momentum state by 2× (→ 35.0 GB/GPU).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Exact Mixed-Precision Byte Budget for Ψ = 7 × 10⁹ Parameters (8× 80 GB H100)
                </div>
                <div style={{ overflowX: 'auto', marginBottom: '0.45rem' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.77rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                        <th style={{ padding: '0.28rem 0.45rem' }}>Buffer (Ψ = 7B params)</th>
                        <th style={{ padding: '0.28rem 0.45rem' }}>Bytes / Param</th>
                        <th style={{ padding: '0.28rem 0.45rem' }}>Total Cluster</th>
                        <th style={{ padding: '0.28rem 0.45rem' }}>ZeRO-1 (÷8?)</th>
                        <th style={{ padding: '0.28rem 0.45rem' }}>AdamW / GPU</th>
                        <th style={{ padding: '0.28rem 0.45rem' }}>Lion/Muon / GPU</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.28rem 0.45rem' }}>BF16 Weights + BF16 Grads</td>
                        <td className="mono" style={{ padding: '0.28rem 0.45rem' }}>2 + 2 = 4Ψ</td>
                        <td className="mono" style={{ padding: '0.28rem 0.45rem' }}>14 + 14 = 28 GB</td>
                        <td style={{ padding: '0.28rem 0.45rem' }}>Replicated</td>
                        <td className="mono" style={{ padding: '0.28rem 0.45rem' }}>28.0 GB</td>
                        <td className="mono" style={{ padding: '0.28rem 0.45rem' }}>28.0 GB</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.28rem 0.45rem' }}>FP32 Master Weights</td>
                        <td className="mono" style={{ padding: '0.28rem 0.45rem' }}>4Ψ</td>
                        <td className="mono" style={{ padding: '0.28rem 0.45rem' }}>28 GB</td>
                        <td style={{ padding: '0.28rem 0.45rem' }}>Sharded ÷8</td>
                        <td className="mono" style={{ padding: '0.28rem 0.45rem' }}>3.5 GB</td>
                        <td className="mono" style={{ padding: '0.28rem 0.45rem' }}>3.5 GB</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.28rem 0.45rem' }}>FP32 Momentum (m)</td>
                        <td className="mono" style={{ padding: '0.28rem 0.45rem' }}>4Ψ</td>
                        <td className="mono" style={{ padding: '0.28rem 0.45rem' }}>28 GB</td>
                        <td style={{ padding: '0.28rem 0.45rem' }}>Sharded ÷8</td>
                        <td className="mono" style={{ padding: '0.28rem 0.45rem' }}>3.5 GB</td>
                        <td className="mono" style={{ padding: '0.28rem 0.45rem' }}>3.5 GB</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.28rem 0.45rem' }}>FP32 Variance (v)</td>
                        <td className="mono" style={{ padding: '0.28rem 0.45rem' }}>4Ψ</td>
                        <td className="mono" style={{ padding: '0.28rem 0.45rem' }}>28 GB</td>
                        <td style={{ padding: '0.28rem 0.45rem' }}>Sharded ÷8</td>
                        <td className="mono" style={{ padding: '0.28rem 0.45rem' }}>3.5 GB</td>
                        <td className="mono" style={{ padding: '0.28rem 0.45rem', color: 'var(--ok)', fontWeight: 700 }}>0.0 GB</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.3rem 0.45rem', fontWeight: 700 }}>Total Static / GPU</td>
                        <td className="mono" style={{ padding: '0.3rem 0.45rem', fontWeight: 700 }}>16Ψ / 12Ψ</td>
                        <td className="mono" style={{ padding: '0.3rem 0.45rem', fontWeight: 700 }}>112 / 84 GB</td>
                        <td style={{ padding: '0.3rem 0.45rem' }}>—</td>
                        <td className="mono" style={{ padding: '0.3rem 0.45rem', fontWeight: 700 }}>38.5 GB</td>
                        <td className="mono" style={{ padding: '0.3rem 0.45rem', fontWeight: 700, color: 'var(--ok)' }}>35.0 GB</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  Check the totals: <MathFormula tex="14+14+28+28+28 = 112" /> GB (OOM on 80 GB H100!). ZeRO-1 divides the{' '}
                  <MathFormula tex="84" /> GB FP32 state by <MathFormula tex="8" /> → <MathFormula tex="28 + 10.5 = 38.5" />{' '}
                  GB/GPU (AdamW), or <MathFormula tex="28 + 56/8 = 35.0" /> GB/GPU (Lion/Muon).
                </p>
              </div>
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Per-GPU Static Memory (7B LLM, 8× 80 GB H100) — Before Activations"
                  defaultScale="linear"
                  items={[
                    {
                      label: 'Standard DDP + AdamW',
                      sublabel: 'Replicates all 16Ψ (exceeds 80 GB High-Bandwidth Memory [HBM] — OOM!)',
                      value: 112.0,
                      displayValue: '112.0 GB (OOM)',
                      tone: 'danger',
                    },
                    {
                      label: 'ZeRO-1 + AdamW (N_DP = 8)',
                      sublabel: 'Shards 12Ψ FP32 state via ReduceScatter + AllGather',
                      value: 38.5,
                      displayValue: '38.5 GB / GPU',
                      tone: 'accent',
                    },
                    {
                      label: 'ZeRO-1 + Lion / Muon (1× m)',
                      sublabel: 'Halves FP32 momentum state (28 GB vs 56 GB cluster)',
                      value: 35.0,
                      displayValue: '35.0 GB / GPU',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Cluster-wide optimizer state (excl. master weights) drops from 56 GB (AdamW) to 28 GB (Lion/Muon)—halving checkpoint storage and PCIe/NVLink sync bytes!"
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk down the table row by row—this single calculation shows up constantly in Staff ML Systems
                interviews! A <strong>7B</strong> model (<MathFormula tex="\Psi = 7 \times 10^9" />) sounds small until
                you multiply by <strong>16 bytes per parameter</strong> in BF16 mixed precision: 2 bytes for the BF16
                forward weight, 2 bytes for the BF16 gradient, plus <em>three</em> 4-byte FP32 copies (master weight to
                avoid rounding small updates to zero, plus AdamW’s <MathFormula tex="m" /> and <MathFormula tex="v" />).
                That sums to <MathFormula tex="112" /> GB—crashing an 80 GB H100 before you even feed a single batch of
                activations!
              </p>
              <Callout kind="production" title="Why Staff Engineers Prefer ZeRO-1 First">
                Unlike ZeRO-2 (shards gradients) and ZeRO-3 / Fully Sharded Data Parallel (FSDP, shards weights on every
                forward/backward layer), <strong>Zero Redundancy Optimizer Stage 1 (ZeRO-1)</strong> has the{' '}
                <em>same</em> collective communication volume as standard Distributed Data Parallel (DDP): replace gradient{' '}
                <code>AllReduce</code> with <code>ReduceScatter</code> of gradients + <code>AllGather</code> of updated
                BF16 weights! You get almost the entire optimizer-state savings for zero extra bandwidth, leaving{' '}
                <MathFormula tex="41.5\text{–}45" /> GB per H100 free for activations and KV cache.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'ZeRO: Memory Optimizations Toward Training Trillion Parameter Models',
              authors: 'Rajbhandari, S., Rasley, J., Ruwase, O., & He, Y.',
              venue: 'SC20: International Conference for High Performance Computing, Networking, Storage and Analysis',
              year: 2020,
            },
          ],
        },
        {
          id: 'svrg-mirror-nonconvex-interactive-lab',
          title: 'Interactive Lab: SVRG, Mirror Descent, Strict Saddles & LLM Frontier',
          subtitle:
            'Predict–Observe–Explain (POE) across SVRG noise-floor collapse, KL simplex vs. PGD, strict-saddle escape, and WSD + ZeRO-1 sizing',
          tag: 'Interactive Lab · Section 8.2.2',
          fragments: 0,
          takeaway:
            'SVRG anchors kill ERM variance, KL Mirror Descent preserves interior simplex scaling √(ln d), Perturbed SGD escapes strict saddles in polylog(d), and ZeRO-1 + 1× optimizers halve state.',
          visual: <SvrgMirrorAndNonConvexLab />,
          notes: (
            <>
              <p>
                Explore all four scenarios using the Step-0 <strong>Predict–Observe–Explain (POE)</strong> workflow—pick
                a prediction <em>first</em> so your brain commits before clicking Next!
              </p>
              <ol>
                <li>
                  <strong>SVRG vs. SGD Noise Floor:</strong> Watch constant-step SGD bounce across zero (ending at{' '}
                  <MathFormula tex="x_{12} = +0.302" /> after swinging to <MathFormula tex="-0.717" /> at{' '}
                  <MathFormula tex="t=11" />) while SVRG’s anchor snapshots shrink error smoothly down to{' '}
                  <MathFormula tex="0.072" />!
                </li>
                <li>
                  <strong>Mirror Descent (KL) vs. PGD:</strong> Notice Euclidean PGD shifts to{' '}
                  <MathFormula tex="(0.490, 0.375, 0.135)" /> on step 1 and clips <MathFormula tex="p_3 = 0" /> on step
                  2, whereas KL Mirror Descent curves smoothly inside the triangle to{' '}
                  <MathFormula tex="(0.958, 0.041, 0.00034)" />.
                </li>
                <li>
                  <strong>Strict-Saddle Escape:</strong> See deterministic GD trapped at <MathFormula tex="(0.003, 0)" />{' '}
                  (<MathFormula tex="f = 0.000" />) while a single kick at <MathFormula tex="t=10" /> sends Perturbed
                  SGD plunging to <MathFormula tex="(0.003, 0.956)" /> (<MathFormula tex="f = -0.248" />).
                </li>
                <li>
                  <strong>WSD, Lion/Muon &amp; ZeRO-1:</strong> Verify the <MathFormula tex="112 \to 38.5 \to 35.0" />{' '}
                  GB/GPU sizing arithmetic for a 7B model on 8× 80 GB H100s.
                </li>
              </ol>
            </>
          ),
          terms: [
            'Predict–Observe–Explain (POE)',
            'Stochastic Variance Reduced Gradient (SVRG)',
            'Mirror Descent (MD)',
            'Zero Redundancy Optimizer Stage 1 (ZeRO-1)',
          ],
        },
        {
          id: 'check-frontier-llm-optimizers',
          title: 'Diagnostic Check: 2024–2026 LLM Optimizers, WSD & ZeRO-1',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.2',
          fragments: 0,
          takeaway:
            'WSD decouples plateau training from decay horizon, global gradient clipping protects v_t against spikes, and ZeRO-1 + 1×-state optimizers (Lion/Muon) cut memory and checkpoint I/O.',
          visual: (
            <CheckQuestion
              scenario="A Staff ML Systems engineer is planning a continual-pretraining run for a 7B-parameter Transformer (Ψ = 7×10⁹) in BF16 mixed precision across 8× 80 GB H100 GPUs. The team wants to branch evaluation checkpoints at arbitrary token counts without restarting a Cosine schedule, fit static state comfortably below 40 GB/GPU, and cut optimizer checkpoint bytes in half."
              prompt="Which combination of schedule, distributed sharding, and optimizer geometry meets every constraint?"
              options={[
                {
                  id: 'a',
                  label: 'Fixed Cosine decay + standard DDP + AdamW (m, v)',
                  detail: 'DDP AdamW requires 16Ψ = 112 GB per GPU (OOM on 80 GB H100) and locks horizon T_max upfront.',
                },
                {
                  id: 'b',
                  label: 'Constant high LR with no cooldown + ZeRO-1 + SAGA gradient table',
                  detail: 'SAGA requires O(n·d) memory for every training document, which is impossible on trillion-token streaming corpora.',
                },
                {
                  id: 'c',
                  label: 'Warmup–Stable–Decay (WSD) schedule + ZeRO-1 sharding + 1×-state optimizer (Muon on 2D matrices / Lion)',
                  detail: 'WSD allows anytime decay branching; ZeRO-1 shards FP32 optimizer state to ~35 GB/GPU; 1× state halves optimizer bytes (28 GB vs 56 GB).',
                },
                {
                  id: 'd',
                  label: 'SVRG full-corpus anchor every epoch + Euclidean Projected GD on token logits',
                  detail: 'Full-corpus anchors on trillion-token streaming data cannot compute exact ∇f(x̃) in one pass, and Euclidean PGD scales as √d.',
                },
              ]}
              correctId="c"
              explanation="Warmup–Stable–Decay (WSD) holds a constant plateau LR so cooldown evaluations can branch from any checkpoint; ZeRO-1 shards the FP32 master/optimizer state across all 8 GPUs (down from 112 GB OOM to ~35 GB/GPU); and 1×-state optimizers like Muon (for 2D weights) or Lion halve optimizer checkpoint size relative to AdamW’s 2× (m, v)."
            />
          ),
          notes: (
            <>
              <p>
                Match all three engineering requirements to Option <strong>(C)</strong>: (1) anytime checkpoint branching
                → <strong>WSD schedule</strong>; (2) static VRAM below <MathFormula tex="40" /> GB/GPU →{' '}
                <strong>ZeRO-1</strong> (<MathFormula tex="35.0" /> GB/GPU); (3) half the optimizer checkpoint bytes →{' '}
                <strong>1×-state Muon / Lion</strong> (<MathFormula tex="28" /> GB vs. AdamW’s <MathFormula tex="56" />{' '}
                GB).
              </p>
              <p>
                Why each distractor fails: <strong>(A)</strong> crashes every H100 at <MathFormula tex="112" /> GB and
                locks the Cosine horizon upfront. <strong>(B)</strong> skips cooldown (leaving noisy plateau weights)
                and asks for an impossible <MathFormula tex="O(nd)" /> SAGA table over streaming web documents.{' '}
                <strong>(D)</strong> tries to run full-corpus SVRG snapshots over trillions of tokens and pairs it with
                Euclidean PGD, which suffers the brutal <MathFormula tex="\sqrt{d}" /> dimension penalty on large token
                vocabularies!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
