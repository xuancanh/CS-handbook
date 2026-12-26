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
      <text x="26" y="47" fontSize="9.2" fill="var(--text-muted)">
        ∇f = 0, Hessian ∇²f ≻ 0 (all curvatures +)
      </text>
      <path d="M 48 82 Q 139 182 230 82" fill="none" stroke="var(--ok)" strokeWidth="2.5" />
      <circle cx="139" cy="132" r="5" fill="var(--ok)" />
      <text x="139" y="156" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        True basin — stable
      </text>
      <text x="139" y="182" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        (ε, γ)-SOSP satisfied
      </text>

      {/* 2. Strict Saddle */}
      <rect x="283" y="10" width="254" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="297" y="32" fontSize="11" fontWeight="700" fill="var(--warn)">
        2. Strict Saddle (λ_min ≤ −γ &lt; 0)
      </text>
      <text x="297" y="47" fontSize="9.2" fill="var(--text-muted)">
        ∇f = 0, at least one negative curvature
      </text>
      <path d="M 318 76 Q 410 132 502 76" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="4 3" />
      <path d="M 318 158 Q 410 62 502 158" fill="none" stroke="var(--danger)" strokeWidth="2.5" />
      <circle cx="410" cy="110" r="5.5" fill="var(--warn)" />
      <text x="410" y="142" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Escape ridge! (−γ)
      </text>
      <text x="410" y="182" textAnchor="middle" fontSize="8.8" fill="var(--warn)">
        ε-FOSP traps GD; Perturbed SGD escapes!
      </text>

      {/* 3. Degenerate Flat Plateau */}
      <rect x="554" y="10" width="254" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="568" y="32" fontSize="11" fontWeight="700" fill="var(--danger)">
        3. Flat Degenerate Saddle (λ_min = 0)
      </text>
      <text x="568" y="47" fontSize="9.2" fill="var(--text-muted)">
        ∇f = 0, ∇²f = 0 (e.g., x₁² − x₂³ or x⁴)
      </text>
      <path d="M 590 116 C 640 116, 652 116, 681 116 C 710 116, 728 118, 772 154" fill="none" stroke="var(--danger)" strokeWidth="2.5" />
      <circle cx="681" cy="116" r="5" fill="var(--danger)" />
      <text x="681" y="140" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
        Zero 2nd-order signal
      </text>
      <text x="681" y="182" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Worst-case NP-hard without strict-saddle assumption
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
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Fixed Cosine Decay vs. Warmup–Stable–Decay (WSD)
      </text>
      <text x="30" y="48" fontSize="9.3" fill="var(--text-muted)">
        WSD holds stable plateau LR so any checkpoint can branch into rapid decay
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
      <text x={mapX(0.55)} y={mapY(1) - 8} textAnchor="middle" fontSize="8.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Anytime decay branch
      </text>
      <text x={mapX(0.28)} y={mapY(0.66)} fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Cosine (fixed T_max)
      </text>
      <text x={mapX(0.5)} y="188" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Warmup → Stable Plateau → Rapid Cooldown (MiniCPM / 2024+ LLMs)
      </text>

      {/* Right: Global Gradient Clipping */}
      <rect x="436" y="10" width="370" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="452" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. Global Gradient Norm Clipping (‖g‖₂ ≤ τ)
      </text>
      <text x="452" y="48" fontSize="9.3" fill="var(--text-muted)">
        Preserves exact direction g/‖g‖₂ while bounding spike step length
      </text>

      <circle cx="540" cy="120" r="42" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx="540" cy="120" r="3.5" fill="var(--text)" />
      {/* Spike vector shooting outside radius 42 */}
      <line x1="540" y1="120" x2="640" y2="78" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" />
      <line x1="540" y1="120" x2="579" y2="104" stroke="var(--ok)" strokeWidth="3.2" />
      <text x="646" y="82" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Raw spike g (‖g‖₂ ≫ τ)
      </text>
      <text x="606" y="128" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Clipped g·(τ/‖g‖₂)
      </text>
      <text x="621" y="186" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--teal)">
        Prevents AdamW v_t corruption from bad batch spikes!
      </text>
    </svg>
  );
}

export const nonConvexSaddlesAndLlmOptimizersTopic: Topic = {
  id: 'nonconvex-saddles-and-llm-optimizers',
  number: '5.2',
  title: 'Non-Convex Saddle Geometry & 2024–2026 Foundation-Model Optimizers',
  summary:
    'From ε-First-Order Stationary Points (FOSP) and polynomial-time strict-saddle escape via Perturbed SGD to the 2024–2026 Large Language Model (LLM) optimization stack: Warmup–Stable–Decay (WSD) schedules, global gradient clipping, AdamW vs. Lion vs. Muon, Zero Redundancy Optimizer Stage 1 (ZeRO-1) capacity sizing, and the interactive SvrgMirrorAndNonConvexLab.',
  status: 'ready',
  sections: [
    {
      id: 'nonconvex-fosp-sosp-strict-saddles',
      number: '5.2.1',
      title: 'Non-Convex Stationarity, Strict Saddles & Perturbed SGD',
      depth: 'internals',
      summary:
        'Distinguishing ε-First-Order Stationary Points (FOSP) from (ε, γ)-Second-Order Stationary Points (SOSP), proving why deterministic GD stalls at strict saddles while Perturbed SGD escapes in polylogarithmic dimension time, and analyzing mini-batch noise scale.',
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
          id: 'nonconvex-critical-points-basics',
          title: 'Non-Convex Landscapes: Local Minima, Strict Saddles & Plateaus',
          subtitle:
            'In non-convex optimization, ∇f(x) = 0 only gives a First-Order Stationary Point (FOSP), not a Second-Order Stationary Point (SOSP) — trapping deterministic Gradient Descent (GD) while Perturbed Stochastic Gradient Descent (SGD) escapes',
          tag: 'Basics · Non-Convex Geometry',
          fragments: 2,
          takeaway:
            'In d dimensions, a critical point has d Hessian eigenvalues; mixed signs create strict saddles that vastly outnumber local minima unless second-order curvature is checked.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CriticalPointsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Hand-Traceable 2D Strict Saddle
                    </div>
                    <MathFormula
                      tex="f(x_1, x_2) = \tfrac{1}{2}x_1^2 - \tfrac{1}{2}x_2^2 + \tfrac{1}{4}x_2^4 \implies \nabla f(0,0) = (0,0), \quad \nabla^2 f(0,0) = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      At <MathFormula tex="(0, 0)" />, <MathFormula tex="f = 0" /> is a{' '}
                      <strong>First-Order Stationary Point (FOSP)</strong>, yet moving slightly along{' '}
                      <MathFormula tex="x_2" /> drops energy down to the true global minima{' '}
                      <MathFormula tex="(0, \pm 1)" /> with <MathFormula tex="f = -0.25" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why High Dimensions Are Dominated by Saddles
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="\mathbb{R}^d" />, if each Hessian eigenvalue at a critical point is positive
                      with probability <MathFormula tex="1/2" />, only <MathFormula tex="2^{-d}" /> critical points are
                      local minima—while <MathFormula tex="1 - 2^{-d}" /> are saddle points. A{' '}
                      <strong>Second-Order Stationary Point (SOSP)</strong> rules out negative-curvature escape ridges!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why deep neural network loss landscapes (like matrix factorization, tensor decomposition, and
                overparameterized layers) care far more about escaping <em>saddle points</em> than dodging bad local
                minima: empirical and theoretical work shows high-loss critical points in wide networks are almost always
                saddles with negative Hessian directions rather than isolated poor local minima.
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
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    ε-First-Order Stationary Point (ε-FOSP)
                  </div>
                  <MathFormula tex="\|\nabla f(x)\|_2 \le \epsilon" display />
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Achieved by deterministic Gradient Descent (GD) in <MathFormula tex="O(L\Delta_f / \epsilon^2)" />{' '}
                    steps and by <strong>SGD</strong> in <MathFormula tex="O(L\Delta_f \sigma^2 / \epsilon^4)" />{' '}
                    queries (where <MathFormula tex="\Delta_f = f(x_0) - f^*" />). Says <em>nothing</em> about saddles!
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    (ε, γ)-Second-Order Stationary Point (SOSP)
                  </div>
                  <MathFormula
                    tex="\|\nabla f(x)\|_2 \le \epsilon \quad \text{AND} \quad \lambda_{\min}\big(\nabla^2 f(x)\big) \ge -\gamma"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Requires no significant negative curvature. When every saddle obeys the{' '}
                    <strong>Strict-Saddle Property</strong> (<MathFormula tex="\lambda_{\min}(\nabla^2 f) \le -\gamma" />),
                    every <MathFormula tex="(\epsilon, \gamma)" />-SOSP must be near a local minimum!
                  </p>
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. Hessian Lipschitzness Requirement
                    </div>
                    <MathFormula
                      tex="\|\nabla^2 f(x) - \nabla^2 f(y)\|_2 \le \rho \|x - y\|_2"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Smoothness of the Hessian (<MathFormula tex="\rho" />-Lipschitz) ensures the negative curvature{' '}
                      <MathFormula tex="-\gamma" /> persists across a wide enough neighborhood for gradient steps to
                      roll off the ridge before curvature flips.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Degenerate Plateaus Are Excluded
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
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
                Notice the <MathFormula tex="O(\epsilon^{-4})" /> complexity of SGD for an <MathFormula tex="\epsilon" />
                -FOSP vs. <MathFormula tex="O(\epsilon^{-2})" /> for full-batch GD: variance <MathFormula tex="\sigma^2" />{' '}
                forces smaller step sizes <MathFormula tex="\eta \propto \epsilon^2 / (L \sigma^2)" /> across{' '}
                <MathFormula tex="T \propto \epsilon^{-4}" /> steps (matching the classic Ghadimi &amp; Lan 2013
                non-convex SGD bound).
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
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Why Mini-Batch SGD Often Escapes Saddles Automatically
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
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
                Notice the extraordinary implication of Jin et al. (2017): you do <strong>not</strong> need Newton’s
                method or expensive Hessian eigensolvers to escape strict saddles in <MathFormula tex="d = 10^9" />{' '}
                dimensions! Simple first-order gradient steps plus tiny isotropic noise match second-order{' '}
                <MathFormula tex="(\epsilon, \gamma)" />-SOSP guarantees with only a <MathFormula tex="\operatorname{polylog}(d)" />{' '}
                dimension overhead.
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
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Gradient Noise Scale &amp; Critical Batch Size (McCandlish et al., 2018)
                </div>
                <MathFormula
                  tex="B_{\text{noise}} \;=\; \frac{\operatorname{tr}(\Sigma)}{\|\nabla f(x)\|_2^2}, \qquad \frac{S}{S_{\min}} \;=\; 1 + \frac{B_{\text{noise}}}{B}, \qquad \frac{E}{E_{\min}} \;=\; 1 + \frac{B}{B_{\text{noise}}}"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Here <MathFormula tex="S" /> is optimizer steps and <MathFormula tex="E = B \cdot S" /> is total
                  training examples processed. When <MathFormula tex="B \ll B_{\text{noise}}" />, mini-batches are
                  noise-limited and scaling <MathFormula tex="B" /> cuts wall-clock steps <MathFormula tex="S" /> linearly
                  at zero extra compute <MathFormula tex="E" />; above <MathFormula tex="B \gg B_{\text{noise}}" />,
                  extra batch compute buys almost no step reduction!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. SGD Noise Temperature (η / B) &amp; Flat Basins
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Continuous-time Stochastic Differential Equation (SDE) approximations show SGD diffuses with
                      effective temperature <MathFormula tex="T_{\text{eff}} \propto \frac{\eta}{B}" />: high noise
                      scale helps trajectories bounce out of sharp, brittle minima into wide, flat generalization basins.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why B_noise Grows During Training
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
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
                Notice how the Noise Scale equation connects directly to hardware cluster design: if a pretraining run has{' '}
                <MathFormula tex="B_{\text{noise}} = 2\text{M}" /> tokens and you train with batch size{' '}
                <MathFormula tex="B = 16\text{M}" /> tokens to fill 4,096 GPUs, you pay an{' '}
                <MathFormula tex="8\times" /> token-efficiency penalty unless you deploy spectral preconditioners (like
                Muon) that increase <MathFormula tex="B_{\text{crit}}" />!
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
          tag: 'Retrieval Check · Section 5.2.1',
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
                Keep the distinction sharp: <MathFormula tex="\epsilon" />-FOSP checks only{' '}
                <MathFormula tex="\|\nabla f\| \le \epsilon" />; <MathFormula tex="(\epsilon, \gamma)" />-SOSP adds{' '}
                <MathFormula tex="\lambda_{\min}(\nabla^2 f) \ge -\gamma" />, which Perturbed SGD attains using only
                first-order gradients plus tiny isotropic noise.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'frontier-llm-optimizers-zero1-lab',
      number: '5.2.2',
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
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Linear Warmup &amp; Warmup–Stable–Decay (WSD)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Early Transformer attention/LayerNorm steps suffer high curvature spikes and cold{' '}
                      <MathFormula tex="v_t" /> estimates—so linear learning rate (LR) warmup prevents initial divergence. Then{' '}
                      <strong>Warmup–Stable–Decay (WSD)</strong> holds constant <MathFormula tex="\eta_{\max}" /> so
                      teams can branch a fast cooldown (e.g., <MathFormula tex="10\%" /> steps) from <em>any</em>{' '}
                      checkpoint!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Global Gradient Norm Clipping (‖g‖₂ ≤ τ = 1.0)
                    </div>
                    <MathFormula
                      tex="g_{\text{clipped}} \;=\; \min\!\left(1,\, \frac{\tau}{\|g\|_2}\right) g"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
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
              <Callout kind="research" title="Why Cosine Decay Broke Continual Pretraining">
                In a fixed Cosine schedule, you must commit to <MathFormula tex="T_{\max}" /> (say 2T tokens) before
                step 1. If a stronger data mix arrives at 1.8T tokens when <MathFormula tex="\eta_t \approx 0" />,
                training stalls unless you re-warm the LR (often causing catastrophic forgetting).{' '}
                <strong>WSD</strong> keeps the main trunk in the Stable plateau and saves cooldown checkpoints cleanly!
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
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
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
                Notice the geometric unity: <strong>AdamW</strong> preconditions coordinate-by-coordinate;{' '}
                <strong>Lion</strong> is exact steepest descent under the <MathFormula tex="\ell_\infty" /> norm (with
                momentum); and <strong>Muon</strong> is exact steepest descent under the matrix spectral norm{' '}
                <MathFormula tex="\|\Delta W\|_2" /> for 2D Transformer weight matrices! In 2025–2026 large-scale runs,
                Muon is applied to 2D hidden layers while AdamW still handles embeddings, heads, and 1D normalization
                parameters.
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
            'Sizing 16-bit Brain Floating-Point (BF16) + 32-bit Single-Precision Floating-Point (FP32) memory for a 7B Large Language Model under Distributed Data Parallel (DDP) vs. Zero Redundancy Optimizer Stage 1 (ZeRO-1)',
          tag: 'Staff App · Cluster Memory Sizing',
          fragments: 1,
          takeaway:
            'Mixed-precision AdamW consumes 16Ψ bytes (12Ψ in FP32 master/m/v); ZeRO-1 shards those 12Ψ across N_DP GPUs without extra weight AllGathers, and Lion/Muon cut momentum state by 2×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Exact Mixed-Precision Byte Budget for Ψ = 7 × 10⁹ Parameters (8× 80 GB H100)
                </div>
                <MathFormula
                  tex="\text{AdamW}_{\text{DDP}} = \underbrace{2\Psi}_{\text{BF16 } W} + \underbrace{2\Psi}_{\text{BF16 } G} + \underbrace{4\Psi}_{\text{FP32 } W_{\text{master}}} + \underbrace{4\Psi + 4\Psi}_{\text{FP32 } m,\, v} = 16\Psi = 112\text{ GB (OOM!)}"
                  display
                />
                <MathFormula
                  tex="\text{ZeRO-1}_{\text{AdamW}} = 4\Psi + \frac{12\Psi}{N_{\text{DP}} = 8} = 28 + 10.5 = 38.5\text{ GB/GPU}, \qquad \text{ZeRO-1}_{\text{Lion/Muon}} = 4\Psi + \frac{8\Psi}{8} = 35.0\text{ GB/GPU}"
                  display
                />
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
              <Callout kind="production" title="Why Staff Engineers Prefer ZeRO-1 First">
                Unlike ZeRO-2 (shards gradients) and ZeRO-3 / Fully Sharded Data Parallel (FSDP, shards weights on every
                forward/backward layer), <strong>Zero Redundancy Optimizer Stage 1 (ZeRO-1)</strong> has the{' '}
                <em>same</em> collective communication volume as standard Distributed Data Parallel (DDP): replace gradient{' '}
                <code>AllReduce</code> with <code>ReduceScatter</code> of gradients + <code>AllGather</code> of updated
                BF16 weights! You get almost the entire optimizer-state savings for zero extra bandwidth.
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
          tag: 'Interactive Lab · Section 5.2.2',
          fragments: 0,
          takeaway:
            'SVRG anchors kill ERM variance, KL Mirror Descent preserves interior simplex scaling √(ln d), Perturbed SGD escapes strict saddles in polylog(d), and ZeRO-1 + 1× optimizers halve state.',
          visual: <SvrgMirrorAndNonConvexLab />,
          notes: (
            <>
              <p>
                Explore all four scenarios using the Step-0{' '}
                <strong>Predict–Observe–Explain (POE)</strong> workflow before attempting the final retrieval check:
              </p>
              <ol>
                <li>
                  <strong>SVRG vs. SGD Noise Floor:</strong> Watch constant-step SGD stall near{' '}
                  <MathFormula tex="|x| \approx 0.6" /> while SVRG’s anchor snapshots drive variance to zero.
                </li>
                <li>
                  <strong>Mirror Descent (KL) vs. PGD:</strong> Contrast Euclidean boundary clipping on{' '}
                  <MathFormula tex="\Delta_3" /> against smooth interior multiplicative updates.
                </li>
                <li>
                  <strong>Strict-Saddle Escape:</strong> See deterministic GD trapped at <MathFormula tex="(0, 0)" />{' '}
                  while a single isotropic kick triggers exponential roll-off to <MathFormula tex="(0, 1)" />.
                </li>
                <li>
                  <strong>WSD, Lion/Muon &amp; ZeRO-1:</strong> Verify the <MathFormula tex="112 \to 38.5 \to 35.0" /> GB/GPU
                  sizing arithmetic for a 7B model on 8× 80 GB H100s.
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
          tag: 'Retrieval Check · Section 5.2.2',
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
                Every layer of the modern stack—from variance control and non-Euclidean Mirror Descent to strict-saddle
                escape, WSD annealing, Newton–Schulz spectral preconditioning, and ZeRO-1 memory sharding—rests on the
                same first-principles geometry and variance laws!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
