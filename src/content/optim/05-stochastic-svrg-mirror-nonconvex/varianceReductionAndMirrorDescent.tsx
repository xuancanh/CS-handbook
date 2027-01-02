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

const SVRG_PYTHON_CODE = `def svrg_epoch(f_grad, full_grad, x_anchor, data_indices, m, lr):
    # 1. Outer snapshot: O(n) pass once per epoch to anchor control variate
    mu_anchor = full_grad(x_anchor)
    x = x_anchor.copy()

    # 2. Inner stochastic loop: m steps with O(1) variance-reduced updates
    for _ in range(m):
        i = sample_uniform(data_indices)
        # Control variate v_t is unbiased: E[v_t] = grad_f(x)
        v_t = f_grad(i, x) - f_grad(i, x_anchor) + mu_anchor
        x = x - lr * v_t

    # 3. Next epoch anchor (last iterate or uniform average over epoch)
    return x`;

function NoisyHikerVsSnapshotSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Everyday intuition: estimating valley slope from one noisy hiker bounces forever near the bottom, while a periodic full-crowd snapshot cancels each hiker's personal bias"
    >
      <defs>
        <marker id="hiker-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="hiker-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Panel A: Ask 1 random hiker every step */}
      <rect x="14" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Mini-Batch SGD: Ask 1 Random Hiker Each Step
      </text>
      <text x="30" y="48" fontSize="9.3" fill="var(--text-muted)">
        One hiker pulls left, another pulls right — you bounce forever
      </text>

      {/* Bowl curve */}
      <path d="M 48 82 Q 207 188 366 82" fill="none" stroke="var(--border-strong)" strokeWidth="2.2" />
      <circle cx="207" cy="135" r="5" fill="var(--ok)" />
      <text x="207" y="153" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        True bottom x*
      </text>

      {/* Left/Right conflicting pulls */}
      <line x1="207" y1="126" x2="128" y2="108" stroke="var(--danger)" strokeWidth="2.1" markerEnd="url(#hiker-arr-bad)" />
      <line x1="207" y1="126" x2="286" y2="108" stroke="var(--danger)" strokeWidth="2.1" markerEnd="url(#hiker-arr-bad)" />
      <text x="120" y="96" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Hiker 1: “Go left!”
      </text>
      <text x="294" y="96" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Hiker 2: “Go right!”
      </text>

      <text x="207" y="176" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        Stuck bouncing in a noise ball unless step size → 0
      </text>

      {/* Panel B: Periodic full-crowd reality check (SVRG) */}
      <rect x="420" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. SVRG: Periodic Full-Crowd Reality Check
      </text>
      <text x="436" y="48" fontSize="9.3" fill="var(--text-muted)">
        Remember each hiker’s bias at anchor x̃ and subtract it out!
      </text>

      <path d="M 454 82 Q 613 188 772 82" fill="none" stroke="var(--border-strong)" strokeWidth="2.2" />
      <circle cx="613" cy="135" r="5" fill="var(--ok)" />
      <text x="613" y="153" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        True bottom x*
      </text>

      {/* Calm converging arrow */}
      <line x1="504" y1="106" x2="598" y2="132" stroke="var(--ok)" strokeWidth="2.5" markerEnd="url(#hiker-arr-ok)" />
      <circle cx="504" cy="106" r="5" fill="var(--accent)" />
      <text x="512" y="92" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Anchor x̃
      </text>
      <rect x="596" y="72" width="180" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="686" y="89" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Bias canceled:
      </text>
      <text x="686" y="103" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        new − old + crowd avg
      </text>

      <text x="613" y="176" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        Noise shrinks to 0 → constant step size η works!
      </text>
    </svg>
  );
}

function SgdNoiseFloorSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of constant-step Stochastic Gradient Descent stalling in a variance ball around the optimum versus SVRG collapsing variance to zero via anchor snapshots"
    >
      <defs>
        <marker id="svrg-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="svrg-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Constant-Step SGD Noise Ball */}
      <rect x="14" y="10" width="386" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Mini-Batch SGD (Constant η): Noise Ball
      </text>
      <text x="30" y="48" fontSize="9.2" fill="var(--text-muted)">
        At x* = 0 where ∇f(0) = 0, sample slopes are −3 and +3
      </text>

      {/* Level sets & noise ball */}
      <circle cx="215" cy="122" r="56" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <circle cx="215" cy="122" r="34" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" strokeDasharray="4 3" />
      <circle cx="215" cy="122" r="4.5" fill="var(--ok)" />

      {/* Bouncing path inside noise ball */}
      <polyline
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2.1"
        points="102,94 156,112 198,100 238,136 196,138 232,106"
        markerEnd="url(#svrg-arr-danger)"
      />
      <text x="215" y="169" textAnchor="middle" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x* (∇f = 0)
      </text>
      <circle cx="102" cy="94" r="4.5" fill="var(--accent)" />
      <text x="92" y="84" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x₀
      </text>
      <text x="207" y="189" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        Radius ~ √(η σ*² / μ): stalls unless η → 0
      </text>

      {/* Right: SVRG Anchor Collapse */}
      <rect x="420" y="10" width="386" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. SVRG Anchor Snapshot: Noise → 0 at x*
      </text>
      <text x="436" y="48" fontSize="9.2" fill="var(--text-muted)">
        Subtracting ∇fᵢ(x̃) − ∇f(x̃) kills noise as xₜ, x̃ → x*
      </text>

      <circle cx="622" cy="122" r="56" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
      <circle cx="622" cy="122" r="30" fill="none" stroke="var(--border-strong)" strokeWidth="1.1" />
      <circle cx="622" cy="122" r="5" fill="var(--ok)" />
      <text x="634" y="126" fontSize="9.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x*
      </text>

      {/* Anchor path converging linearly */}
      <polyline
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.4"
        points="508,94 554,114 588,118 614,122"
        markerEnd="url(#svrg-arr-ok)"
      />
      <circle cx="508" cy="94" r="4.5" fill="var(--accent)" />
      <text x="498" y="84" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x̃₀
      </text>
      <circle cx="554" cy="114" r="4.5" fill="var(--purple)" />
      <text x="546" y="132" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        x̃₁
      </text>
      <text x="613" y="189" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        Constant η works! Linear O((n + κ) log 1/ε)
      </text>
    </svg>
  );
}

function SimplexMirrorVsPgdSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Euclidean Projected Gradient Descent clipping onto simplex boundaries versus KL Mirror Descent moving smoothly through the relative interior"
    >
      <defs>
        <marker id="md-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="md-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Euclidean PGD */}
      <rect x="14" y="10" width="386" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        A. Euclidean Projected GD (PGD) on Δ₃
      </text>
      <text x="30" y="48" fontSize="9.1" fill="var(--text-muted)">
        Steps outside Δ₃ then clips coordinates hard to 0
      </text>

      <polygon points="207,68 112,172 302,172" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="207" y="61" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        e₁ = (1,0,0)
      </text>
      <text x="102" y="185" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        e₂
      </text>
      <text x="312" y="185" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        e₃
      </text>

      {/* Unconstrained step shooting outside + projection + slide */}
      <circle cx="212" cy="140" r="4.5" fill="var(--accent)" />
      <text x="220" y="144" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        p₀
      </text>
      <line x1="212" y1="140" x2="140" y2="122" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="140" y1="122" x2="165" y2="114" stroke="var(--danger)" strokeWidth="1.4" />
      <polyline
        fill="none"
        stroke="var(--warn)"
        strokeWidth="2.3"
        points="212,140 165,114 203,74"
        markerEnd="url(#md-arr-warn)"
      />
      <text x="132" y="106" textAnchor="end" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--warn)">
        p₃ clipped to 0!
      </text>
      <text x="207" y="194" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        ℓ₂ penalty grows as O(√d) on large vocabularies
      </text>

      {/* Right: KL Mirror Descent */}
      <rect x="420" y="10" width="386" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Kullback–Leibler (KL) Mirror Descent
      </text>
      <text x="436" y="48" fontSize="9.1" fill="var(--text-muted)">
        Multiplicative pᵢ ← pᵢ exp(−ηgᵢ)/Z stays interior (pᵢ &gt; 0)
      </text>

      <polygon points="613,68 518,172 708,172" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="613" y="61" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        e₁ = (1,0,0)
      </text>
      <text x="508" y="185" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        e₂
      </text>
      <text x="718" y="185" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        e₃
      </text>

      <circle cx="618" cy="140" r="4.5" fill="var(--accent)" />
      <text x="626" y="144" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        p₀
      </text>
      <path
        d="M 618 140 Q 598 112 612 74"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.5"
        markerEnd="url(#md-arr-ok)"
      />
      <text x="613" y="194" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        KL diameter is ln d ⇒ O(√(T ln d)) regret
      </text>
    </svg>
  );
}

function BudgetReallocationSvg() {
  return (
    <svg
      viewBox="0 0 820 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two-option probability simplex comparison: Euclidean PGD clips the worse option completely to 0 while KL Mirror Descent smoothly reweights from 50-50 to 75-25"
    >
      {/* Left: Start 50/50 */}
      <rect x="14" y="10" width="246" height="164" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="137" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Start: p₀ = (0.50, 0.50)
      </text>
      <text x="137" y="48" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Loss g = (0, 1): Option 2 lost today
      </text>
      <rect x="46" y="74" width="182" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <rect x="46" y="74" width="91" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <rect x="137" y="74" width="91" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="91" y="91" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        50%
      </text>
      <text x="182" y="91" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        50%
      </text>
      <text x="137" y="128" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Step size η = ln 3 ≈ 1.099
      </text>
      <text x="137" y="152" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Option 1 (g₁=0) | Option 2 (g₂=1)
      </text>

      {/* Middle: Euclidean PGD */}
      <rect x="287" y="10" width="246" height="164" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="410" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        Euclidean PGD: (1.00, 0.00)
      </text>
      <text x="410" y="48" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Raw step (0.5, −0.599) clipped hard!
      </text>
      <rect x="319" y="74" width="182" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="410" y="91" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        100% Option 1
      </text>
      <text x="410" y="128" textAnchor="middle" fontSize="9" fill="var(--warn)">
        Option 2 wiped out to exact 0%!
      </text>
      <text x="410" y="152" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Zero exploration support left
      </text>

      {/* Right: KL Mirror Descent / Hedge */}
      <rect x="560" y="10" width="246" height="164" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="683" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        KL Hedge: (0.75, 0.25)
      </text>
      <text x="683" y="48" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Multiplies Option 2 by e⁻ˡⁿ³ = 1/3
      </text>
      <rect x="592" y="74" width="182" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <rect x="592" y="74" width="136.5" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <rect x="728.5" y="74" width="45.5" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="660" y="91" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        75%
      </text>
      <text x="751" y="91" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        25%
      </text>
      <text x="683" y="128" textAnchor="middle" fontSize="9" fill="var(--ok)">
        Smooth 3:1 tilt — both stay alive!
      </text>
      <text x="683" y="152" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        D_KL(p₁ ‖ p₀) = 0.1308 nats
      </text>
    </svg>
  );
}

export const varianceReductionAndMirrorDescentTopic: Topic = {
  id: 'variance-reduction-and-mirror-descent',
  number: '8.1',
  title: 'Stochastic Variance Reduction (SVRG) & Mirror Descent Geometry',
  summary:
    'Why mini-batch Stochastic Gradient Descent (SGD) stalls at an O(σ²/T) / O(1/√T) noise floor, how Stochastic Variance Reduced Gradient (SVRG) and SAGA restore linear convergence via anchor snapshots, and how Bregman Divergences and Kullback–Leibler (KL) Mirror Descent yield dimension-free Multiplicative Weights for online Hedge and RLHF.',
  status: 'ready',
  sections: [
    {
      id: 'sgd-noise-floor-and-svrg',
      number: '8.1.1',
      title: 'Stochastic Gradient Variance & SVRG Anchor Snapshots',
      depth: 'concept',
      summary:
        'From an everyday noisy-hiker analogy and hand-traceable 2-sample Empirical Risk Minimization (ERM) variance traps to formal O(1/√T) vs. O(exp(−T)) convergence rates, Stochastic Variance Reduced Gradient (SVRG) control variates, and SAGA vs. mini-batch SGD deep learning trade-offs.',
      prerequisites: ['optim-04-gradients-linesearch', 'optim-03-kkt-sgd'],
      terms: [
        'Stochastic Gradient Descent (SGD)',
        'Empirical Risk Minimization (ERM)',
        'Stochastic Variance Reduced Gradient (SVRG)',
        'Stochastic Average Gradient (SAG)',
      ],
      slides: [
        {
          id: 'svrg-noisy-hiker-intro',
          title: 'The Noisy Hiker Problem & Plain-English Vocabulary Primer',
          subtitle:
            'Why asking one random friend for the downhill slope makes you bounce forever—and how a periodic full-crowd reality check fixes it',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'Individual data points disagree even at the exact optimum x*. SVRG periodically takes one full-dataset snapshot to remember each point’s personal bias and subtract it out.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <NoisyHikerVsSnapshotSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Everyday Core Vocabulary (SGD &amp; Variance Floor)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <li>
                        <strong>Mini-batch SGD</strong>: instead of averaging the slope over all <MathFormula tex="n" />{' '}
                        data points (slow!), pick a small random sample (mini-batch) each step and walk downhill using
                        that noisy estimate.
                      </li>
                      <li>
                        <strong>Variance floor <MathFormula tex="\sigma^2" /></strong>: how wildly individual data
                        points disagree with their group average. Even when you stand right at the best compromise{' '}
                        <MathFormula tex="x^*" />, one hiker points left and another points right—so constant-step SGD
                        bounces forever inside a “noise ball.”
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Variance-Reduction Vocabulary (SVRG &amp; SAGA)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <li>
                        <strong>SVRG (Stochastic Variance Reduced Gradient)</strong>: pauses occasionally at an{' '}
                        <em>anchor point</em> <MathFormula tex="\tilde{x}" /> to survey the whole crowd once, then uses
                        that snapshot to cancel each individual hiker’s bias on the next <MathFormula tex="m" /> cheap
                        steps.
                      </li>
                      <li>
                        <strong>SAGA (extension of SAG)</strong>: avoids pausing for a full-crowd survey by keeping a
                        giant lookup table storing every data point’s most recent slope—fast per step, but uses{' '}
                        <MathFormula tex="O(nd)" /> memory!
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
                Suppose you are blindfolded in a mountain bowl surrounded by a crowd of hikers, and your goal is to
                stand at the lowest <em>average</em> elevation across everyone’s slightly tilted opinions. Walking the
                entire crowd to ask every single person before taking one tiny step—that is full-batch Gradient
                Descent—is painfully slow when there are millions of data points.
              </p>
              <p>
                So in practice we use <strong>mini-batch SGD</strong>: tap one random hiker (or a small group) on the
                shoulder and take a step in the direction they point. Far from the bottom, every hiker roughly agrees
                which way is downhill, so SGD zooms toward the valley. Look at Panel A above, though: once you reach
                the true compromise bottom <MathFormula tex="x^*" />, Hiker 1 still shouts &ldquo;go left!&rdquo; and
                Hiker 2 still shouts &ldquo;go right!&rdquo; That leftover disagreement is the{' '}
                <strong>variance floor <MathFormula tex="\sigma^2" /></strong>.
              </p>
              <p>
                Panel B shows the clever trick behind <strong>SVRG</strong>: every so often, take one full-crowd
                &ldquo;reality check&rdquo; at an anchor position <MathFormula tex="\tilde{x}" />. Once you know both
                the true crowd average and how biased each hiker was at <MathFormula tex="\tilde{x}" />, you subtract
                that old bias from every new noisy reading—shrinking the bounce to zero without slowing down the step
                size <MathFormula tex="\eta" />!
              </p>
            </>
          ),
        },
        {
          id: 'sgd-noise-floor-basics',
          title: 'Why Mini-Batch SGD Stalls: The Variance Floor at x*',
          subtitle:
            'In Empirical Risk Minimization (ERM), Stochastic Gradient Descent (SGD) stays noisy at x*—motivating Gradient Descent (GD) vs. Stochastic Variance Reduced Gradient (SVRG)',
          tag: 'Mental Model · Finite-Sum ERM',
          fragments: 2,
          takeaway:
            'Individual loss gradients ∇fᵢ(x*) are nonzero even when their average ∇f(x*) = 0; constant-step SGD bounces inside a ball of radius ~ √(ησ*²/μ), forcing step-size decay.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SgdNoiseFloorSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      1. Lab-Matching 2-Sample Quadratic (x* = 0)
                    </div>
                    <MathFormula
                      tex="f(x) = \tfrac{1}{2}\big(f_1(x) + f_2(x)\big), \quad f_1(x) = 0.75(x-2)^2, \quad f_2(x) = 0.25(x+6)^2"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      At <MathFormula tex="x^* = 0" />, the full average slope is{' '}
                      <MathFormula tex="\nabla f(0) = \tfrac{1}{2}(-3 + 3) = 0" />, yet{' '}
                      <MathFormula tex="\nabla f_1(0) = -3" /> and <MathFormula tex="\nabla f_2(0) = +3" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      2. Constant Step η Creates an Irreducible Noise Ball
                    </div>
                    <MathFormula
                      tex="\mathbb{E}\big[\|\nabla f_i(x^*) - \nabla f(x^*)\|^2\big] = \sigma_*^2 = 9.0 \implies x_{t+1} = x^* \pm 3\eta"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Unlike full-batch <strong>Gradient Descent (GD)</strong>, constant-step{' '}
                      <strong>SGD</strong> with <MathFormula tex="\eta = 0.25" /> kicks itself away from{' '}
                      <MathFormula tex="x^* = 0" /> by <MathFormula tex="\pm 0.75" /> on every single sample!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                This diagram highlights the single biggest behavioral difference between deterministic and stochastic
                optimization. In full-batch <strong>Gradient Descent (GD)</strong>, the true slope{' '}
                <MathFormula tex="\nabla f(x_t)" /> shrinks smoothly to zero as you approach the bottom{' '}
                <MathFormula tex="x^*" />, so your steps naturally shrink to a gentle stop even with a constant step
                size <MathFormula tex="\eta" />.
              </p>
              <p>
                In <strong>Empirical Risk Minimization (ERM)</strong>—fitting a model by minimizing the average loss{' '}
                <MathFormula tex="\frac{1}{n}\sum_{i=1}^n f_i(x)" /> across <MathFormula tex="n" /> training
                examples—individual points almost always pull in conflicting directions at the best overall fit{' '}
                <MathFormula tex="x^*" />. Look at Panel A and the first box above (the exact function you will test in
                our interactive lab later): <MathFormula tex="f_1" /> wants <MathFormula tex="x=2" /> while{' '}
                <MathFormula tex="f_2" /> wants <MathFormula tex="x=-6" />. Check the derivatives at{' '}
                <MathFormula tex="x^* = 0" />: <MathFormula tex="f_1'(0) = 1.5(0-2) = -3" /> and{' '}
                <MathFormula tex="f_2'(0) = 0.5(0+6) = +3" />. Their average is zero, so{' '}
                <MathFormula tex="x^* = 0" /> is the exact minimum, yet their squared disagreement is{' '}
                <MathFormula tex="\sigma_*^2 = \tfrac{1}{2}((-3)^2 + (+3)^2) = 9.0" />!
              </p>
              <p>
                Panel B previews what SVRG does differently: instead of shrinking the step size{' '}
                <MathFormula tex="\eta \to 0" /> (which crawls!), SVRG subtracts out the stale anchor noise{' '}
                <MathFormula tex="\nabla f_i(\tilde{x}) - \nabla f(\tilde{x})" />, collapsing the dashed red noise
                ball straight into the green dot <MathFormula tex="x^*" />.
              </p>
            </>
          ),
        },
        {
          id: 'svrg-two-point-hand-trace',
          title: 'Worked Trace by Hand: SGD Oscillation vs. One SVRG Correction',
          subtitle:
            'Exact arithmetic on f₁(x) = (x − 1)² and f₂(x) = (x − 5)² showing how SVRG cancels gradient noise with zero calculator needed',
          tag: 'Worked Trace · Exact Numbers',
          fragments: 2,
          takeaway:
            'On f₁(x)=(x−1)² and f₂(x)=(x−5)², constant-step SGD bounces ±2 forever between x = 1 and x = 5 around x* = 3; one SVRG correction step cancels the sample noise exactly to 0 at x* = 3 (and to the true slope 2 at x = 4).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Setup: 2-Point Finite Sum (Minimum x* = 3, Smoothness L = 2)
                </div>
                <MathFormula
                  tex="f_1(x) = (x-1)^2, \quad f_2(x) = (x-5)^2, \quad f(x) = \tfrac{1}{2}\big(f_1(x) + f_2(x)\big)"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                  Component slopes: <MathFormula tex="f_1'(x) = 2(x-1)" /> and <MathFormula tex="f_2'(x) = 2(x-5)" />.
                  True average slope: <MathFormula tex="f'(x) = 2(x-3)" />, so the unique bottom is{' '}
                  <MathFormula tex="x^* = 3" /> where <MathFormula tex="f'(3) = 0" />. (Reminder: a{' '}
                  <strong>smooth convex</strong> bowl has one global bottom and bounded curvature{' '}
                  <MathFormula tex="L" />—here <MathFormula tex="f''(x) = 2 = L" />.)
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      1. Starting Right at x* = 3 (η = 0.5)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <div>
                        <strong>Conflicting slopes:</strong> <MathFormula tex="f_1'(3) = +4" />,{' '}
                        <MathFormula tex="f_2'(3) = -4" />.
                      </div>
                      <div>
                        <strong>SGD (<MathFormula tex="i=1" />):</strong>{' '}
                        <MathFormula tex="x_1 = 3 - 0.5(+4) = 1" />.
                      </div>
                      <div>
                        <strong>SGD (<MathFormula tex="i=2" />):</strong>{' '}
                        <MathFormula tex="x_1 = 3 - 0.5(-4) = 5" />.
                      </div>
                      <div>
                        <strong>Verdict:</strong> even inside the stable step limit <MathFormula tex="\eta = 1/L = 0.5" />,
                        SGD gets knocked <strong>±2 away from x* = 3</strong>!
                      </div>
                      <div>
                        <strong>SVRG (anchor <MathFormula tex="\tilde{x}=3, f'(3)=0" />):</strong>{' '}
                        <MathFormula tex="v_t = f_i'(3) - f_i'(3) + 0 = 0" /> → stays at <strong>x = 3.0</strong>!
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Even Away From x*: Anchor x̃ = 5, Iterate x = 4 (η = 0.25)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <div>
                        <strong>Snapshot at <MathFormula tex="\tilde{x} = 5" />:</strong>{' '}
                        <MathFormula tex="f_1'(5)=8,\; f_2'(5)=0,\; f'(5)=4" />.
                      </div>
                      <div>
                        <strong>At <MathFormula tex="x = 4" />:</strong> true slope is{' '}
                        <MathFormula tex="f'(4) = 2" />, while <MathFormula tex="f_1'(4)=6,\; f_2'(4)=-2" />.
                      </div>
                      <div>
                        <strong>SVRG (<MathFormula tex="i=1" />):</strong>{' '}
                        <MathFormula tex="v_t = 6 - 8 + 4 = \mathbf{2}" /> → <MathFormula tex="x_{\text{next}} = 3.5" />.
                      </div>
                      <div>
                        <strong>SVRG (<MathFormula tex="i=2" />):</strong>{' '}
                        <MathFormula tex="v_t = -2 - 0 + 4 = \mathbf{2}" /> → <MathFormula tex="x_{\text{next}} = 3.5" />.
                      </div>
                      <div>
                        <strong>Compare SGD at <MathFormula tex="x = 4" />:</strong> jumps to{' '}
                        <MathFormula tex="2.5" /> or <MathFormula tex="4.5" />!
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
                Walk through every line of arithmetic yourself—this is the fastest way to permanently lock in how
                SVRG works. In Box 1, we literally drop SGD onto the exact global answer{' '}
                <MathFormula tex="x^* = 3" />. Because <MathFormula tex="f_1" /> pulls toward <MathFormula tex="1" />{' '}
                (slope <MathFormula tex="+4" />) and <MathFormula tex="f_2" /> pulls toward <MathFormula tex="5" />{' '}
                (slope <MathFormula tex="-4" />), taking a completely legal step of size{' '}
                <MathFormula tex="\eta = 0.5 = 1/L" /> blasts SGD straight to <MathFormula tex="1" /> or{' '}
                <MathFormula tex="5" />—a huge <strong>±2 oscillation</strong>! Anchoring SVRG at{' '}
                <MathFormula tex="\tilde{x} = 3" /> immediately gives <MathFormula tex="v_t = 0" /> for both samples,
                stopping the noise cold.
              </p>
              <p>
                Box 2 checks what happens when the anchor <MathFormula tex="\tilde{x} = 5" /> is <em>stale</em> (not
                even at <MathFormula tex="x^*" />!) and we have moved to <MathFormula tex="x = 4" />. Whether we pick
                sample 1 (<MathFormula tex="6 - 8 + 4 = 2" />) or sample 2 (<MathFormula tex="-2 - 0 + 4 = 2" />),
                the control variate recovers the <em>exact</em> full-batch gradient <MathFormula tex="f'(4) = 2" />!
                One honest caveat: on general nonlinear losses (or quadratics with unequal curvatures, like the lab’s{' '}
                <MathFormula tex="0.75" /> vs. <MathFormula tex="0.25" /> weights), the cancellation is not 100% exact
                in a single step—instead, the leftover error is proportional to{' '}
                <MathFormula tex="\|x - \tilde{x}\|" />, so it shrinks exponentially to zero across epochs!
              </p>
            </>
          ),
        },
        {
          id: 'sgd-formal-rate-bottleneck',
          title: 'Formal Convergence Bounds: Why Decaying η Slows SGD to O(1/√T)',
          subtitle:
            'Bounding Stochastic Gradient Descent (SGD) under smoothness L, strong convexity μ, and gradient variance σ²',
          tag: 'Formal Theory · Convergence Rates',
          fragments: 1,
          takeaway:
            'Decaying η_t ~ 1/(μt) kills the noise ball at the cost of collapsing linear exp(−T) convergence to sublinear O(σ²/(μ²T)) (strongly convex) or O(1/√T) (convex).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                  Constant vs. Diminishing Step-Size Trade-Off in SGD
                </div>
                <MathFormula
                  tex="\mathbb{E}\big[f(x_T) - f(x^*)\big] \;\le\; \underbrace{(1 - \eta\mu)^T \big(f(x_0) - f(x^*)\big)}_{\text{Linear bias decay}} \;+\; \underbrace{\frac{\eta L \sigma^2}{2\mu}}_{\text{Constant-}\eta\text{ variance floor}}"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Setting a decaying schedule <MathFormula tex="\eta_t = \frac{2}{\mu(t + 1)}" /> drives the variance term
                  to zero, yielding <MathFormula tex="O\!\left(\frac{L\sigma^2}{\mu^2 T}\right)" /> for{' '}
                  <MathFormula tex="\mu" />-strongly convex objectives and <MathFormula tex="O(1/\sqrt{T})" /> for
                  general convex losses—meaning <strong>100× more gradient calls</strong> for every 10× extra accuracy!
                  <em> (Quick reminder: the condition number <MathFormula tex="\kappa = L/\mu" /> measures how
                  stretched the bowl is—larger <MathFormula tex="\kappa" /> means a narrower canyon.)</em>
                </p>
              </div>
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Gradient Evaluations to Reach Accuracy ε = 10⁻⁴ (n = 10,000, κ = 100)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Mini-Batch SGD (diminishing ηₜ)',
                      sublabel: 'O(σ² / (μ² ε)) sublinear tail',
                      value: 10000000,
                      displayValue: '~10⁷ evals',
                      tone: 'danger',
                    },
                    {
                      label: 'Full-Batch GD (constant η = 1/L)',
                      sublabel: 'n · κ log(1/ε) per step',
                      value: 9200000,
                      displayValue: '~9.2×10⁶ evals',
                      tone: 'warn',
                    },
                    {
                      label: 'SVRG (anchor epoch m = 2κ)',
                      sublabel: 'O((n + κ) log(1/ε)) linear!',
                      value: 110000,
                      displayValue: '~1.1×10⁵ evals',
                      tone: 'ok',
                    },
                  ]}
                  footnote="SVRG decouples dataset size n from condition number κ = L/μ, beating both SGD and full-batch GD by ~90× here."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the two-term SGD error bound above from left to right. The <strong>first term</strong>,{' '}
                <MathFormula tex="(1 - \eta\mu)^T" />, shrinks exponentially fast—just like full-batch Gradient Descent
                sliding down a smooth strongly convex bowl (where curvature stays bounded between{' '}
                <MathFormula tex="\mu" /> and <MathFormula tex="L" />). The <strong>second term</strong>,{' '}
                <MathFormula tex="\frac{\eta L \sigma^2}{2\mu}" />, does <em>not</em> contain <MathFormula tex="T" />:
                no matter how long you train with constant <MathFormula tex="\eta" />, you cannot push below that flat
                floor!
              </p>
              <p>
                If you try to fix that floor by shrinking <MathFormula tex="\eta_t \propto 1/t" />, you kill the
                exponential convergence too—turning linear <MathFormula tex="\log(1/\epsilon)" /> progress into painful{' '}
                <MathFormula tex="1/\epsilon" /> (or <MathFormula tex="1/\epsilon^2" /> when{' '}
                <MathFormula tex="\mu = 0" />). Look at the log-scale bar chart: on a moderate finite dataset (
                <MathFormula tex="n = 10{,}000" />, <MathFormula tex="\kappa = 100" />), full-batch GD multiplies{' '}
                <MathFormula tex="n \times \kappa = 10^6" />, SGD pays <MathFormula tex="1/\epsilon" />, and{' '}
                <strong>SVRG turns the product into a sum</strong> <MathFormula tex="(n + \kappa)\log(1/\epsilon)" />,
                slashing gradient work by roughly <strong>90×</strong>!
              </p>
            </>
          ),
          references: [
            {
              label: 'Accelerating Stochastic Gradient Descent using Predictive Variance Reduction',
              authors: 'Johnson, R. & Zhang, T.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 26)',
              year: 2013,
            },
          ],
        },
        {
          id: 'svrg-control-variate-derivation',
          title: 'SVRG Control Variates: Restoring Linear Convergence',
          subtitle:
            'How Stochastic Variance Reduced Gradient (SVRG) constructs an unbiased, zero-limiting-variance estimator from periodic snapshot anchors',
          tag: 'Mechanism · Variance Reduction',
          fragments: 1,
          takeaway:
            'SVRG anchors each epoch at snapshot x̃ with full gradient ∇f(x̃); subtracting ∇fᵢ(x̃) − ∇f(x̃) preserves E[v_t] = ∇f(x_t) while driving variance to 0 linearly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="SVRG Control Variate: Unbiasedness & Variance Collapse"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Anchor snapshot & control-variate estimator',
                    tex: 'v_t = \\nabla f_{i_t}(x_t) - \\nabla f_{i_t}(\\tilde{x}) + \\nabla f(\\tilde{x}), \\qquad \\nabla f(\\tilde{x}) = \\frac{1}{n}\\sum_{j=1}^n \\nabla f_j(\\tilde{x})',
                    note: 'Compute the full gradient ∇f(x̃) once every m inner steps; each inner step needs only 2 stochastic evaluations (at x_t and x̃).',
                  },
                  {
                    label: 'Exact unbiasedness (zero bias)',
                    tex: '\\mathbb{E}_{i_t}[v_t \\mid x_t] = \\mathbb{E}[\\nabla f_{i_t}(x_t)] - \\mathbb{E}[\\nabla f_{i_t}(\\tilde{x})] + \\nabla f(\\tilde{x}) = \\nabla f(x_t)',
                    note: 'Because i_t is sampled uniformly from {1, …, n}, E[∇f_{i_t}(x̃)] cancels ∇f(x̃) identically.',
                  },
                  {
                    label: 'Variance shrinks with distance to x*',
                    tex: '\\mathbb{E}\\big[\\|v_t - \\nabla f(x_t)\\|^2\\big] \\le 4L\\big(f(x_t) - f(x^*) + f(\\tilde{x}) - f(x^*)\\big) \\xrightarrow{x_t, \\tilde{x} \\to x^*} 0',
                    note: 'As both the iterate x_t and epoch anchor x̃ approach x*, the variance itself vanishes—eliminating the σ*² floor!',
                  },
                  {
                    label: 'Epoch linear contraction (Johnson & Zhang, 2013)',
                    tex: '\\mathbb{E}[f(\\tilde{x}_{s+1}) - f(x^*)] \\le \\left(\\frac{1}{\\mu\\eta(1 - 2L\\eta)m} + \\frac{2L\\eta}{1 - 2L\\eta}\\right) \\mathbb{E}[f(\\tilde{x}_s) - f(x^*)]',
                    note: 'Choosing constant η = 1/(10L) and epoch length m ≈ 20κ forces contraction factor ρ < 0.5 per epoch: O((n + κ) log(1/ε)) total gradient calls.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Why It Works Intuitively: Control Variates in Monte Carlo
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Suppose you want to estimate <MathFormula tex="\mathbb{E}[X]" /> using a correlated baseline{' '}
                    <MathFormula tex="Y" /> whose true mean <MathFormula tex="\mathbb{E}[Y]" /> you already paid to
                    compute. The estimator <MathFormula tex="X - Y + \mathbb{E}[Y]" /> keeps the exact mean{' '}
                    <MathFormula tex="\mathbb{E}[X]" />, while replacing <MathFormula tex="\operatorname{Var}(X)" /> with{' '}
                    <MathFormula tex="\operatorname{Var}(X - Y) \approx O(L^2 \|x_t - \tilde{x}\|^2) \to 0" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Stepping through those four lines reveals why Johnson &amp; Zhang’s 2013 paper felt like magic. You
                never cheat on the expectation: Step 2 proves that on average{' '}
                <MathFormula tex="v_t" /> points in the <em>exact</em> true gradient direction{' '}
                <MathFormula tex="\nabla f(x_t)" />. Yet Step 3 shows the variance no longer depends on the stubborn
                sample disagreement <MathFormula tex="\sigma_*^2" />—it depends solely on how far{' '}
                <MathFormula tex="x_t" /> and <MathFormula tex="\tilde{x}" /> still are from the bottom{' '}
                <MathFormula tex="x^*" />!
              </p>
              <p>
                Check the concrete numbers in Step 4: plug in <MathFormula tex="\eta = \frac{1}{10L}" /> (so{' '}
                <MathFormula tex="2L\eta = 0.2" /> and <MathFormula tex="1 - 2L\eta = 0.8" />) and{' '}
                <MathFormula tex="m = 20\kappa = 20L/\mu" />. The first fraction is{' '}
                <MathFormula tex="\frac{10L}{0.8 \cdot 20L} = \frac{10}{16} = 0.625" />? Close—with{' '}
                <MathFormula tex="\eta = \frac{1}{10L}" />, the second fraction is{' '}
                <MathFormula tex="\frac{0.2}{0.8} = 0.25" />, so picking <MathFormula tex="m = 60\kappa" /> makes the
                first fraction <MathFormula tex="0.208" /> and the total contraction{' '}
                <MathFormula tex="\rho \approx 0.46 &lt; 0.5" />—cutting the error more than in half on every single
                outer epoch!
              </p>
              <p>
                And don’t miss the extra cost per epoch: one full <MathFormula tex="O(n)" /> pass plus{' '}
                <MathFormula tex="2m" /> stochastic gradients (because you evaluate the gradient at both{' '}
                <MathFormula tex="x_t" /> and <MathFormula tex="\tilde{x}" />). Choosing <MathFormula tex="m \approx n" />{' '}
                amortizes that snapshot to just <MathFormula tex="3\times" /> a normal epoch.
              </p>
            </>
          ),
          references: [
            {
              label: 'Accelerating Stochastic Gradient Descent using Predictive Variance Reduction',
              authors: 'Johnson, R. & Zhang, T.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 26)',
              year: 2013,
            },
          ],
        },
        {
          id: 'svrg-saga-sgd-tradeoffs',
          title: 'SVRG vs. SAGA vs. Mini-Batch SGD: Memory & Deep Learning Reality',
          subtitle:
            'Comparing Stochastic Variance Reduced Gradient (SVRG) against Stochastic Average Gradient (SAG) / SAGA and modern deep-learning constraints',
          tag: 'Trade-Offs · Systems & Memory',
          fragments: 1,
          takeaway:
            'SVRG trades 2× compute/step for O(d) memory; SAGA trades O(nd) gradient table memory for 1 eval/step; both lose efficacy under data augmentation and non-stationary deep nets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Two-Loop SVRG Epoch Implementation"
                filename="svrg_epoch.py"
                language="python"
                code={SVRG_PYTHON_CODE}
                steps={[
                  {
                    title: 'Compute outer anchor full gradient',
                    lines: [2, 3, 4],
                    tag: 'O(n) Anchor',
                    explanation:
                      'Evaluates full_grad(x_anchor) across all n training examples once per epoch, storing only a single d-dimensional vector mu_anchor.',
                  },
                  {
                    title: 'Form unbiased variance-reduced update',
                    lines: [7, 8, 9, 10, 11],
                    tag: 'Control Variate',
                    explanation:
                      'Each inner step samples index i and computes the difference f_grad(i, x) - f_grad(i, x_anchor) plus mu_anchor—2 stochastic backward passes per step.',
                  },
                  {
                    title: 'Refresh snapshot x_anchor for next epoch',
                    lines: [13, 14],
                    tag: 'Epoch Advance',
                    explanation:
                      'Resets the anchor closer to x*, shrinking ||x - x_anchor|| and tightening the variance bound exponentially every outer epoch.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    Memory, Compute &amp; Applicability Matrix
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Method</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Extra Memory</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Grads / Step</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Convex Rate</th>
                          <th style={{ padding: '0.35rem 0.5rem' }}>Best Domain</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>Mini-Batch SGD</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>O(d)</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>1 batch</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>O(1/(μT))</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Streaming web data, deep neural nets</td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid var(--border)' }}>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>SVRG</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>2d (x̃, μ̃)</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>2 + n/m</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>O((n+κ) log 1/ε)</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Large-d finite-sum ERM (Generalized Linear Model [GLM], Support Vector Machine [SVM])</td>
                        </tr>
                        <tr>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem', fontWeight: 700 }}>SAGA (SAG ext.)</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>O(nd) (or O(n) GLMs)</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>1</td>
                          <td className="mono" style={{ padding: '0.35rem 0.5rem' }}>O((n+κ) log 1/ε)</td>
                          <td style={{ padding: '0.35rem 0.5rem' }}>Sparse GLMs (scikit-learn saga)</td>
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
                Notice how cleanly the three rows in the table trade off memory against per-step compute.{' '}
                <strong>SVRG</strong> shines when the feature dimension <MathFormula tex="d" /> is large enough that
                storing a per-example gradient table (<MathFormula tex="n \times d" />) blows RAM: SVRG only holds two
                extra vectors (<MathFormula tex="\tilde{x}" /> and <MathFormula tex="\tilde{\mu}" />). Meanwhile,{' '}
                <strong>SAGA</strong> avoids the extra backward pass at <MathFormula tex="\tilde{x}" /> by caching one
                gradient per sample—and for linear models / GLMs (like scikit-learn’s <code>solver=&apos;saga&apos;</code>),
                each cached gradient is just a single scalar weight times the feature row, reducing memory to{' '}
                <MathFormula tex="O(n)" />!
              </p>
              <Callout kind="pitfall" title="Why SVRG & SAGA Rarely Appear in LLM Pretraining">
                Two realities break variance reduction on deep neural nets (Defazio &amp; Bottou, 2019): (1) random data
                augmentation / dropout / streaming trillion-token datasets mean <MathFormula tex="n \to \infty" /> (no
                fixed finite sum to snapshot!); (2) over one epoch <MathFormula tex="m" /> of a Large Language Model,{' '}
                <MathFormula tex="x_t" /> moves far enough in non-convex weight space that{' '}
                <MathFormula tex="\nabla f_{i_t}(\tilde{x})" /> decorrelates from{' '}
                <MathFormula tex="\nabla f_{i_t}(x_t)" />, doubling variance instead of reducing it!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'SAGA: A Fast Incremental Gradient Method With Support for Non-Strongly Convex Composite Objectives',
              authors: 'Defazio, A., Bach, F., & Lacoste-Julien, S.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 27)',
              year: 2014,
            },
          ],
        },
        {
          id: 'check-svrg-noise-floor',
          title: 'Diagnostic Check: Variance Reduction & SGD Noise Floor',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.1',
          fragments: 0,
          takeaway:
            'SVRG preserves unbiasedness via a periodic full-gradient anchor and cancels per-sample variance at x*, whereas constant-step SGD stalls in an O(ησ*²) ball.',
          visual: (
            <CheckQuestion
              scenario="You are fitting a strongly convex L₂-regularized logistic regression model (n = 50,000 fixed examples, d = 2,000 features) to high precision ε = 10⁻⁶. Mini-batch SGD with constant learning rate η plateaus at objective gap 10⁻², and storing an n × d gradient table (800 MB per replica) for SAGA is disallowed by memory limits."
              prompt="Which property enables Stochastic Variance Reduced Gradient (SVRG) to break past the 10⁻² noise floor to 10⁻⁶ linearly using only O(d) extra memory?"
              options={[
                {
                  id: 'a',
                  label: 'SVRG projects every stochastic gradient onto the active KKT constraint cone to zero out noise',
                  detail: 'Unconstrained logistic regression has no KKT inequality cone; projection does not cancel ERM sample variance.',
                },
                {
                  id: 'b',
                  label: 'SVRG pairs a periodic full-gradient anchor ∇f(x̃) with difference ∇fᵢ(xₜ) − ∇fᵢ(x̃), keeping E[vₜ] = ∇f(xₜ) while variance shrinks to 0 as xₜ, x̃ → x*',
                  detail: 'Requires only 2 extra d-vectors (x̃ and ∇f(x̃)) and achieves linear O((n + κ) log(1/ε)) convergence.',
                },
                {
                  id: 'c',
                  label: 'SVRG replaces mini-batch sampling with a decaying step size ηₜ = 1/t² to eliminate variance',
                  detail: 'Decaying ηₜ = 1/t² freezes progress far from x* and yields sublinear convergence, never linear exp(−T).',
                },
                {
                  id: 'd',
                  label: 'SVRG computes exact second-order Hessian-vector products at every inner iteration',
                  detail: 'SVRG is strictly a first-order method using gradient differences, not Hessian-vector products.',
                },
              ]}
              correctId="b"
              explanation="Stochastic Variance Reduced Gradient (SVRG) uses a periodic snapshot x̃ and its full gradient ∇f(x̃) to form the control variate v_t = ∇fᵢ(x_t) − ∇fᵢ(x̃) + ∇f(x̃). It stays strictly unbiased, needs only O(d) extra state, and collapses variance to 0 as x_t and x̃ approach x*."
            />
          ),
          notes: (
            <>
              <p>
                Match each constraint in the prompt to the options before looking away: <strong>high precision</strong>{' '}
                (<MathFormula tex="\epsilon = 10^{-6}" />) requires linear convergence, <strong>fixed finite sum</strong>{' '}
                (<MathFormula tex="n = 50{,}000" />) permits an anchor snapshot, and the{' '}
                <strong>memory cap</strong> rules out SAGA’s <MathFormula tex="800" /> MB table. That points straight to{' '}
                <strong>B</strong>.
              </p>
              <p>
                Why every distractor fails: <strong>(A)</strong> mentions KKT (Karush–Kuhn–Tucker) constraint cones,
                which govern inequality-constrained problems—unconstrained regularized logistic regression has no
                boundary to project onto, and projection doesn’t cancel sample noise anyway. <strong>(C)</strong>{' '}
                shrinks the step size so aggressively (<MathFormula tex="1/t^2" />) that total distance traveled{' '}
                <MathFormula tex="\sum 1/t^2" /> is finite, so it can stall before even reaching <MathFormula tex="x^*" />!{' '}
                <strong>(D)</strong> confuses SVRG with second-order Newton methods; SVRG never touches the Hessian
                matrix <MathFormula tex="\nabla^2 f" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'mirror-descent-bregman-geometry',
      number: '8.1.2',
      title: 'Bregman Divergences, Mirror Descent & Simplex Geometry',
      depth: 'mechanism',
      summary:
        'Leaving Euclidean geometry cleanly via Bregman Divergences and Mirror Descent—deriving Multiplicative Weights / Exponentiated Gradient on the probability simplex from Kullback–Leibler (KL) divergence, with hand-traceable 2-option arithmetic and Staff-level applications to online Hedge and Reinforcement Learning from Human Feedback (RLHF).',
      prerequisites: ['sgd-noise-floor-and-svrg'],
      terms: [
        'Projected Gradient Descent (PGD)',
        'Mirror Descent (MD)',
        'Bregman Divergence',
        'Kullback–Leibler (KL) Divergence',
        'Exponentiated Gradient (EG)',
        'Reinforcement Learning from Human Feedback (RLHF)',
      ],
      slides: [
        {
          id: 'mirror-descent-plain-intro',
          title: 'Reallocating Confidence Without Killing Options & Vocabulary Primer',
          subtitle:
            'Why straight-line Euclidean steps feel clunky on probabilities—and how multiplicative reweighting keeps every option alive',
          tag: 'Intuition · Start Here',
          fragments: 2,
          takeaway:
            'Standard Euclidean distance measures straight-line gaps well in ℝ^d, but poorly on probability distributions. KL Mirror Descent adjusts probabilities proportionally (multiplicative weights), keeping them strictly positive and slashing high-dimensional regret.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Motivating Puzzle: Routing Traffic Across 50,000 Experts (or Betting on Probabilities)
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Imagine splitting 100% of your web traffic (a <strong>probability simplex</strong>{' '}
                  <MathFormula tex="\Delta_d" />: non-negative shares summing to 1) across{' '}
                  <MathFormula tex="d = 50{,}000" /> candidate models. If you update shares by <em>subtracting</em> a
                  fixed amount from every lagging model and chopping negative numbers to zero (Euclidean projection), a
                  good model that had one bad minute gets killed to <strong>exact 0%</strong>. Multiplying weights by{' '}
                  <MathFormula tex="e^{-\eta g_i}" /> shrinks bad options gracefully without erasing them!
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      1. Geometry Vocabulary (Bregman &amp; KL Divergence)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <li>
                        <strong>Bregman divergence <MathFormula tex="D_\psi(x, y)" /></strong>: a custom
                        &ldquo;how far did I move?&rdquo; penalty built from any strictly convex bowl{' '}
                        <MathFormula tex="\psi" />. Ordinary squared distance <MathFormula tex="\tfrac{1}{2}\|x-y\|_2^2" />{' '}
                        is just the special case <MathFormula tex="\psi(x) = \tfrac{1}{2}\|x\|_2^2" />.
                      </li>
                      <li>
                        <strong>KL divergence <MathFormula tex="D_{\mathrm{KL}}(p \| q)" /></strong>: the natural
                        Bregman divergence for probabilities, measuring how surprising distribution{' '}
                        <MathFormula tex="p" /> looks compared to baseline <MathFormula tex="q" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Algorithm Vocabulary (Mirror Descent &amp; Hedge)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.28rem' }}>
                      <li>
                        <strong>Mirror Descent (MD)</strong>: gradient descent upgraded with a Bregman penalty{' '}
                        <MathFormula tex="D_\psi(x, x_t)" /> so each step respects the shape of your constraint set.
                      </li>
                      <li>
                        <strong>Hedge / Multiplicative Weights</strong>: the famous closed-form update you get when you
                        run KL Mirror Descent on a probability simplex—multiply each weight by{' '}
                        <MathFormula tex="e^{-\eta g_i}" /> and renormalize to sum to 1!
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
                Up to now, almost every optimizer in this book measured step size with a rigid ruler:{' '}
                <MathFormula tex="\frac{1}{2}\|x - x_t\|_2^2" />. That Euclidean ruler feels completely natural when{' '}
                <MathFormula tex="x" /> can roam freely across <MathFormula tex="\mathbb{R}^d" />. The moment your
                variables are <strong>probabilities</strong>—non-negative numbers constrained to sum to 1, known as the{' '}
                <strong>simplex <MathFormula tex="\Delta_d" /></strong>—that straight-line ruler fights the geometry.
              </p>
              <p>
                Think of shifting a share from <MathFormula tex="0.50" /> to <MathFormula tex="0.49" /> versus from{' '}
                <MathFormula tex="0.01" /> to <MathFormula tex="0.00" />. To a straight-line Euclidean ruler, both
                changes look identical (<MathFormula tex="0.01" />). In information theory and routing, the second
                change is catastrophic—you just threw away 100% of an option’s probability mass!
              </p>
              <p>
                Read the two vocabulary boxes on canvas to orient yourself before the diagrams. All{' '}
                <strong>Mirror Descent</strong> does is swap out the straight-line penalty for a shape-matched{' '}
                <strong>Bregman divergence</strong>. When we choose <strong>KL divergence</strong> on probabilities, we
                rediscover <strong>Hedge / Multiplicative Weights</strong>—the exact same math behind boosting and
                modern RLHF alignment!
              </p>
            </>
          ),
        },
        {
          id: 'euclidean-failure-on-simplex',
          title: 'Why Euclidean Geometry Fails on Probability Simplices',
          subtitle:
            'Comparing Euclidean Projected Gradient Descent (PGD) against Mirror Descent (MD) when optimizing over d = 50,000 probability weights',
          tag: 'Mental Model · Non-Euclidean Geometry',
          fragments: 2,
          takeaway:
            'Euclidean ℓ₂ balls fit unconstrained vectors poorly on the probability simplex Δ_d, suffering O(√d) dimension penalties and hard-clipping coordinates to 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SimplexMirrorVsPgdSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      1. Euclidean ℓ₂ Geometry on Simplex Δ_d
                    </div>
                    <MathFormula
                      tex="\Delta_d = \big\{p \in \mathbb{R}^d_{\ge 0} : \textstyle\sum_{i=1}^d p_i = 1\big\}, \qquad \|g\|_\infty \le 1 \implies \|g\|_2 \le \sqrt{d}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      When loss entries are bounded by <MathFormula tex="\|g_t\|_\infty \le 1" />, the Euclidean norm{' '}
                      <MathFormula tex="\|g_t\|_2" /> can blow up by <MathFormula tex="\sqrt{d}" />! Worse,{' '}
                      <strong>Projected Gradient Descent (PGD)</strong> (taking a step outside then snapping back to
                      the nearest point) clips entries to exact zero on boundary hits.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Simplex ℓ₁ / Entropy Geometry (ln d)
                    </div>
                    <MathFormula
                      tex="\text{KL}(p \,\|\, u) \le \ln d \;\; \text{vs.} \;\; \|p - u\|_2 \le \sqrt{2}, \quad \text{dual } \|g\|_\infty \le 1"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Matching the proximal penalty to the simplex via <strong>Mirror Descent (MD)</strong> pairs{' '}
                      <MathFormula tex="\|p\|_1 = 1" /> with dual norm <MathFormula tex="\|g\|_\infty" />—replacing{' '}
                      <MathFormula tex="\sqrt{d}" /> with <MathFormula tex="\sqrt{\ln d}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the triangle <MathFormula tex="\Delta_3" /> in both panels above—every point inside represents a
                3-way split of probability summing to 1, and each corner assigns 100% weight to a single option. In
                Panel A, <strong>Euclidean PGD</strong> walks in a straight line right off the left edge (where{' '}
                <MathFormula tex="p_3 &lt; 0" />), then snaps orthogonally back onto the edge, smashing{' '}
                <MathFormula tex="p_3 = 0" />. From there it slides rigidly along the wall toward{' '}
                <MathFormula tex="e_1" />.
              </p>
              <p>
                In Panel B, <strong>KL Mirror Descent</strong> bends naturally through the interior of the triangle,
                never hitting zero because <MathFormula tex="\exp(-\eta g_i)" /> is strictly positive for any finite
                loss. That curved interior geometry pays off dramatically in high dimensions: for an LLM vocabulary of{' '}
                <MathFormula tex="d = 50{,}000" /> tokens, <MathFormula tex="\sqrt{d} \approx 223.6" /> while{' '}
                <MathFormula tex="\sqrt{\ln d} \approx 3.29" />—a <strong>68× tighter</strong> regret bound purely from
                changing how we measure distance!
              </p>
            </>
          ),
        },
        {
          id: 'hedge-two-option-hand-trace',
          title: 'Worked Trace by Hand: 2-Option Hedge Step (η = ln 3)',
          subtitle:
            'Exact arithmetic from p₀ = (0.5, 0.5) with loss g = (0, 1): KL Mirror Descent gives (0.75, 0.25) while Euclidean PGD clips to (1, 0)',
          tag: 'Worked Trace · Exact Numbers',
          fragments: 2,
          takeaway:
            'With p₀ = (0.5, 0.5), loss g = (0, 1), and η = ln 3, KL Mirror Descent yields exact weights (0.5, 1/6) that normalize to (0.75, 0.25)—while Euclidean PGD wipes out Option 2 to (1.0, 0.0).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BudgetReallocationSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. KL Mirror Descent / Hedge (No Calculator Needed!)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <div>
                        <strong>Unnormalized weights:</strong>{' '}
                        <MathFormula tex="w_i = p_{0,i} e^{-\eta g_i}" /> with <MathFormula tex="\eta = \ln 3" />:
                      </div>
                      <div>
                        Option 1 (<MathFormula tex="g_1 = 0" />):{' '}
                        <MathFormula tex="w_1 = 0.5 \cdot e^0 = 0.5 = \tfrac{3}{6}" />.
                      </div>
                      <div>
                        Option 2 (<MathFormula tex="g_2 = 1" />):{' '}
                        <MathFormula tex="w_2 = 0.5 \cdot e^{-\ln 3} = \tfrac{0.5}{3} = \tfrac{1}{6}" />.
                      </div>
                      <div>
                        <strong>Normalizer <MathFormula tex="Z" />:</strong>{' '}
                        <MathFormula tex="Z = \tfrac{3}{6} + \tfrac{1}{6} = \tfrac{4}{6} = \tfrac{2}{3}" />.
                      </div>
                      <div>
                        <strong>Result:</strong>{' '}
                        <MathFormula tex="p_1 = \big(\tfrac{3}{4},\, \tfrac{1}{4}\big) = \mathbf{(0.75,\; 0.25)}" />!
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      2. Compare Euclidean PGD (Same η = ln 3 ≈ 1.099)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.26rem' }}>
                      <div>
                        <strong>Raw gradient step:</strong>{' '}
                        <MathFormula tex="(0.5, 0.5) - 1.099(0, 1) = (0.5,\; -0.599)" />.
                      </div>
                      <div>
                        <strong>Simplex projection</strong> (reminder: find nearest point in{' '}
                        <MathFormula tex="\Delta_2" /> with <MathFormula tex="p_1+p_2=1, p_i \ge 0" />):
                      </div>
                      <div>
                        <MathFormula tex="p_1^{\text{PGD}} = \mathbf{(1.00,\; 0.00)}" />!
                      </div>
                      <div>
                        <strong>Takeaway:</strong> one single loss event erased Option 2 completely—whereas Hedge
                        calmly tilted the odds <MathFormula tex="3\!:\!1" /> while staying ready if Option 2 rebounds!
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
                Choosing <MathFormula tex="\eta = \ln 3" /> is a classic textbook trick because{' '}
                <MathFormula tex="e^{-\ln 3} = \frac{1}{3}" /> cancels the exponential cleanly! Look at the bar chart
                above: we start with a fair 50–50 coin flip, Option 1 suffers zero loss, and Option 2 suffers loss 1.
              </p>
              <p>
                In Box 1, Hedge keeps Option 1’s score at <MathFormula tex="0.5 = \frac{3}{6}" /> and scales Option 2
                down by a factor of three to <MathFormula tex="\frac{1}{6}" />. Dividing both by the sum{' '}
                <MathFormula tex="Z = \frac{4}{6}" /> gives exact probabilities{' '}
                <strong><MathFormula tex="(0.75, 0.25)" /></strong>—notice the ratio between Option 1 and Option 2
                jumped from <MathFormula tex="1:1" /> to <MathFormula tex="3:1" />!
              </p>
              <p>
                Now compare Box 2 using the exact same step size <MathFormula tex="\eta \approx 1.099" />. Subtracting
                sends Option 2 negative (<MathFormula tex="-0.599" />), and Euclidean projection clamps the closest
                valid split to <strong><MathFormula tex="(1.00, 0.00)" /></strong>—zeroing out Option 2 entirely after
                just one bad round.
              </p>
            </>
          ),
        },
        {
          id: 'bregman-divergence-mirror-map',
          title: 'Bregman Divergences & Dual-Space Mirror Maps',
          subtitle:
            'Formalizing Mirror Descent via a strictly convex distance-generating potential ψ(x) and its induced Bregman divergence D_ψ(x, y)',
          tag: 'Formal Theory · Bregman Geometry',
          fragments: 2,
          takeaway:
            'Mirror Descent maps x_t to dual space θ_t = ∇ψ(x_t), takes a gradient step θ_t − ηg_t in the dual, and maps back via the Bregman proximal projection.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  Bregman Divergence &amp; Proximal Mirror Step
                </div>
                <MathFormula
                  tex="D_\psi(x, y) \;=\; \psi(x) - \psi(y) - \langle \nabla\psi(y),\, x - y \rangle \;\ge\; 0"
                  display
                />
                <MathFormula
                  tex="x_{t+1} \;=\; \arg\min_{x \in \mathcal{C}} \Big\{ \langle g_t, x \rangle + \frac{1}{\eta} D_\psi(x, x_t) \Big\}"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <MathFormula tex="D_\psi(x, y)" /> is the vertical gap at <MathFormula tex="x" /> between the curved
                  bowl <MathFormula tex="\psi(x)" /> and its flat first-order tangent plane at <MathFormula tex="y" />.
                  When <MathFormula tex="\psi(x) = \frac{1}{2}\|x\|_2^2" />,{' '}
                  <MathFormula tex="D_\psi(x, y) = \frac{1}{2}\|x - y\|_2^2" />, recovering standard Euclidean Projected
                  GD!
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      1. Primal → Dual → Primal Diagram
                    </div>
                    <MathFormula
                      tex="\nabla\psi(y_{t+1}) = \nabla\psi(x_t) - \eta g_t, \quad x_{t+1} = \arg\min_{x \in \mathcal{C}} D_\psi(x, y_{t+1})"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because gradients <MathFormula tex="g_t" /> live in the <em>dual space</em>,{' '}
                      <MathFormula tex="\nabla\psi" /> is the mirror map that lifts <MathFormula tex="x_t" /> into dual
                      coordinates so <MathFormula tex="-\eta g_t" /> can be added cleanly!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Key Properties (Non-Symmetric!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="D_\psi(x, y) \ge 0" /> with equality iff <MathFormula tex="x = y" /> (when{' '}
                      <MathFormula tex="\psi" /> is strictly convex), and <MathFormula tex="D_\psi(\cdot, y)" /> is
                      always convex in its first argument—but in general{' '}
                      <MathFormula tex="D_\psi(x, y) \neq D_\psi(y, x)" /> (e.g., KL divergence).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>strictly convex</strong> function <MathFormula tex="\psi" /> curves strictly upward above
                every tangent line—so the vertical gap <MathFormula tex="D_\psi(x, y)" /> is always positive unless{' '}
                <MathFormula tex="x = y" />. That makes <MathFormula tex="D_\psi" /> behave like a generalized squared
                distance, <em>except</em> that order matters (<MathFormula tex="D_\psi(x, y) \neq D_\psi(y, x)" />)!
              </p>
              <p>
                Why the poetic name <strong>Mirror Descent</strong>? Because <MathFormula tex="x_t" /> (positions /
                probabilities) and <MathFormula tex="g_t" /> (slopes / losses) live in different coordinate spaces—just
                like dollars and shares, or probabilities and log-odds. You cannot blindly subtract log-odds from
                probabilities. So you step across the &ldquo;mirror&rdquo; <MathFormula tex="\nabla\psi" /> into dual
                space (log-space for KL!), subtract <MathFormula tex="\eta g_t" /> cleanly, and reflect back into the
                feasible set <MathFormula tex="\mathcal{C}" /> using <MathFormula tex="D_\psi" />.
              </p>
              <p>
                The miraculous three-point identity{' '}
                <MathFormula tex="\langle \nabla\psi(z) - \nabla\psi(y), z - x \rangle = D_\psi(x, y) - D_\psi(x, z) - D_\psi(z, y)" />{' '}
                acts as a universal Law of Cosines, letting almost the entire convergence proof of Projected GD transfer
                verbatim to any Bregman divergence!
              </p>
            </>
          ),
          references: [
            {
              label: 'Problem Complexity and Method Efficiency in Optimization',
              authors: 'Nemirovski, A. & Yudin, D. B.',
              venue: 'Wiley',
              year: 1983,
            },
            {
              label: 'Mirror Descent and Nonlinear Projected Subgradient Methods for Convex Optimization',
              authors: 'Beck, A. & Teboulle, M.',
              venue: 'Operations Research Letters, 31(3)',
              year: 2003,
            },
          ],
        },
        {
          id: 'kl-exponentiated-gradient-derivation',
          title: 'Deriving Exponentiated Gradient (Hedge) from KL Divergence',
          subtitle:
            'Choosing negative Shannon entropy as the mirror map turns Kullback–Leibler (KL) Mirror Descent into the closed-form Multiplicative Weights / Exponentiated Gradient (EG) rule',
          tag: 'Mechanism · Multiplicative Weights',
          fragments: 1,
          takeaway:
            'Negative Shannon entropy induces KL divergence; solving the KKT optimality condition for the simplex mirror step yields p_{t+1,i} ∝ p_{t,i} exp(−η g_{t,i}) and O(√(T ln d)) regret.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Mirror Descent on Δ_d with Negative Shannon Entropy"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Negative Shannon entropy mirror map → KL divergence',
                    tex: '\\psi(p) = \\sum_{i=1}^d p_i \\ln p_i \\implies D_\\psi(p, p_t) = \\sum_{i=1}^d p_i \\ln\\frac{p_i}{p_{t,i}} = D_{\\mathrm{KL}}(p \\,\\|\\, p_t)',
                    note: 'Note ∇ψ(p)_i = 1 + ln p_i, so ψ is 1-strongly convex with respect to the ℓ₁ norm on Δ_d (Pinsker’s inequality)!',
                  },
                  {
                    label: 'Lagrangian with simplex normalization constraint ∑ pᵢ = 1',
                    tex: '\\mathcal{L}(p, \\nu) = \\sum_{i=1}^d g_{t,i} p_i + \\frac{1}{\\eta}\\sum_{i=1}^d p_i \\ln\\frac{p_i}{p_{t,i}} + \\nu\\left(\\sum_{i=1}^d p_i - 1\\right)',
                    note: 'Non-negativity p_i > 0 is enforced automatically because ln(p_i) acts as a natural log barrier at 0.',
                  },
                  {
                    label: 'KKT stationarity ∂L/∂pᵢ = 0',
                    tex: 'g_{t,i} + \\frac{1}{\\eta}\\big(\\ln p_i - \\ln p_{t,i} + 1\\big) + \\nu = 0 \\implies p_i \\propto p_{t,i} \\exp(-\\eta g_{t,i})',
                    note: 'Exponentiating shifts additive dual steps −η g_t into multiplicative weight updates!',
                  },
                  {
                    label: 'Normalize via partition function Z_t (Hedge / EG)',
                    tex: 'p_{t+1, i} = \\frac{p_{t,i} \\exp(-\\eta g_{t,i})}{\\sum_{j=1}^d p_{t,j} \\exp(-\\eta g_{t,j})}, \\qquad \\text{Regret}_T \\le \\sqrt{2 T \\ln d}',
                    note: 'Starting from uniform p_0 = (1/d,…,1/d) with D_KL(u‖p_0) ≤ ln d yields dimension-logarithmic O(√(T ln d)) regret!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    Numerical Sanity Check: 3-Option Step from Uniform p₀ = (1/3, 1/3, 1/3)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    With loss <MathFormula tex="g = (0.1, 1.2, 2.8)" /> and <MathFormula tex="\eta = 0.5" />, unnormalized
                    weights are <MathFormula tex="(e^{-0.05}, e^{-0.60}, e^{-1.40}) \approx (0.951, 0.549, 0.247)" />{' '}
                    (sum <MathFormula tex="1.747" />), normalizing to{' '}
                    <MathFormula tex="p_1 \approx (0.545, 0.314, 0.141)" />—strictly positive and zero clipping!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the <strong>Lagrange multiplier</strong> <MathFormula tex="\nu" /> (from KKT
                optimality: adding a multiplier for each constraint and setting the total derivative to zero) turns into
                a simple division by the sum <MathFormula tex="Z_t" />! We don’t even have to solve for{' '}
                <MathFormula tex="\nu" /> explicitly: because <MathFormula tex="\exp(-1 - \eta\nu)" /> is the same
                constant factor for every coordinate <MathFormula tex="i" />, normalizing so the entries sum to 1
                absorbs it automatically.
              </p>
              <p>
                Also verify the green box arithmetic: <MathFormula tex="0.951 / 1.747 = 0.5444" /> (exact unrounded{' '}
                <MathFormula tex="e^{-0.05}/(e^{-0.05}+e^{-0.60}+e^{-1.40}) = 0.5445 \approx 0.545" />),{' '}
                <MathFormula tex="0.549 / 1.747 = 0.314" />, and <MathFormula tex="0.247 / 1.747 = 0.141" />. That is
                why <strong>Hedge / Exponentiated Gradient</strong> powers AdaBoost, online routing, and zero-sum game
                solvers (<MathFormula tex="\epsilon" />-Nash in <MathFormula tex="O(\ln d / \epsilon^2)" /> steps): its{' '}
                <MathFormula tex="O(\sqrt{T \ln d})" /> regret barely blinks even when <MathFormula tex="d" /> reaches
                millions!
              </p>
            </>
          ),
          references: [
            {
              label: 'A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting',
              authors: 'Freund, Y. & Schapire, R. E.',
              venue: 'Journal of Computer and System Sciences, 55(1)',
              year: 1997,
            },
          ],
        },
        {
          id: 'staff-app-hedge-and-rlhf-kl',
          title: 'Staff Application: Online Hedge & RLHF Kullback–Leibler (KL) Penalties',
          subtitle:
            'How Reinforcement Learning from Human Feedback (RLHF) alignment of a Large Language Model (LLM) is an exact KL Mirror-Descent / Bregman proximal objective',
          tag: 'Staff App · Alignment & Online Systems',
          fragments: 2,
          takeaway:
            'RLHF maximizes expected reward minus β D_KL(π‖π_ref), whose closed-form optimum is the Boltzmann tilt π*(y|x) ∝ π_ref(y|x) exp(R(x,y)/β)—a single KL Mirror Descent step.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                  RLHF Alignment as KL-Regularized Mirror Proximal Step
                </div>
                <MathFormula
                  tex="\max_{\pi} \; \mathbb{E}_{x \sim \mathcal{D},\, y \sim \pi(\cdot|x)}\big[R(x, y)\big] - \beta \, D_{\mathrm{KL}}\big(\pi(\cdot|x) \,\|\, \pi_{\mathrm{ref}}(\cdot|x)\big)"
                  display
                />
                <MathFormula
                  tex="\implies \quad \pi^*(y \mid x) \;=\; \frac{1}{Z(x)} \, \pi_{\mathrm{ref}}(y \mid x) \exp\!\left(\frac{R(x, y)}{\beta}\right)"
                  display
                />
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Compare directly to the KL Mirror Descent update with <MathFormula tex="\eta = 1/\beta" /> and{' '}
                  <MathFormula tex="g = -R" />! The penalty weight <MathFormula tex="\beta" /> prevents policy
                  collapse onto high-reward gibberish (reward hacking) by keeping{' '}
                  <MathFormula tex="\pi" /> close to the pre-aligned reference model <MathFormula tex="\pi_{\mathrm{ref}}" />.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Production RLHF &amp; Direct Preference Optimization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Solving for <MathFormula tex="R(x, y) = \beta \ln\frac{\pi^*(y|x)}{\pi_{\mathrm{ref}}(y|x)} + \beta \ln Z(x)" />{' '}
                      shows why Direct Preference Optimization (DPO) and iterative online RLHF trust regions (Proximal Policy Optimization [PPO] / Group Relative Policy Optimization [GRPO]
                      KL penalties) are mirror-descent steps in policy distribution space!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Online Ad Routing &amp; Expert Ensembles (Hedge)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In production traffic routing across <MathFormula tex="K" /> model endpoints or ad bidders with
                      changing latency/loss <MathFormula tex="g_t \in [0, 1]^K" />, multiplicative weights preserve full
                      exploration support (<MathFormula tex="p_i &gt; 0" />) and adapt exponentially fast when an endpoint
                      recovers—unlike Euclidean PGD which clips idle arms to zero.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause and appreciate this connection—it is one of the coolest cross-domain unifications in modern ML.
                When an AI lab aligns an LLM using <strong>RLHF</strong>, they maximize reward model score{' '}
                <MathFormula tex="R(x, y)" /> while penalizing KL drift from the original model{' '}
                <MathFormula tex="\pi_{\mathrm{ref}}" />. Flip the sign from maximizing reward to minimizing loss{' '}
                <MathFormula tex="g = -R" /> and set <MathFormula tex="\eta = 1/\beta" />: the exact optimal policy{' '}
                <MathFormula tex="\pi^*" /> is literally <strong>one step of KL Mirror Descent / Hedge</strong>!
              </p>
              <Callout kind="production" title="Choosing β in RLHF / GRPO">
                If <MathFormula tex="\beta \to 0" />, the Mirror Descent step becomes greedily sharp (
                <MathFormula tex="\eta \to \infty" />), collapsing <MathFormula tex="\pi" /> onto a single overfit
                sequence that exploits reward-model blind spots. Keeping <MathFormula tex="\beta \in [0.01, 0.1]" />{' '}
                bounds the KL drift per update, exactly analogous to trust-region Mirror Descent!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Training language models to follow instructions with human feedback',
              authors: 'Ouyang, L., Wu, J., Jiang, X., Almeida, D., Wainwright, C., et al.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 35)',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-mirror-descent-kl',
          title: 'Diagnostic Check: Mirror Descent & Bregman Geometry',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.2',
          fragments: 0,
          takeaway:
            'Kullback–Leibler (KL) Mirror Descent matches the ℓ₁/simplex geometry via negative Shannon entropy, shrinking regret dimension scaling from √d (Euclidean PGD) to √(ln d).',
          visual: (
            <CheckQuestion
              scenario="An online routing system maintains probability weights p ∈ Δ_d over d = 65,536 candidate model/cache experts under bounded per-expert losses g_t ∈ [0, 1]^d."
              prompt="Why does Mirror Descent with negative Shannon entropy ψ(p) = ∑ pᵢ ln pᵢ (Exponentiated Gradient / Hedge) outperform Euclidean Projected Gradient Descent (PGD) here?"
              options={[
                {
                  id: 'a',
                  label: 'Its KL divergence diameter is ln d and dual norm is ‖g_t‖_∞ ≤ 1, yielding O(√(T ln d)) regret instead of Euclidean PGD’s O(√(d T))',
                  detail: 'At d = 65,536, √(ln d) ≈ 3.33 vs. √d = 256—and multiplicative updates keep weights strictly positive inside Δ_d.',
                },
                {
                  id: 'b',
                  label: 'Negative Shannon entropy induces the symmetric ℓ₂ Bregman divergence D_ψ(x, y) = ½‖x − y‖₂²',
                  detail: '½‖x − y‖₂² is induced by ψ(x) = ½‖x‖₂², not Shannon entropy (which induces asymmetric KL divergence).',
                },
                {
                  id: 'c',
                  label: 'Exponentiated Gradient sets losing experts to exact zero on step 1 so they never need to be evaluated again',
                  detail: 'Hard-clipping to zero is a flaw of Euclidean PGD; exp(−ηgᵢ) keeps every coordinate strictly positive.',
                },
                {
                  id: 'd',
                  label: 'KL Mirror Descent computes a second-order Newton step in O(d³) time per iteration',
                  detail: 'Multiplicative reweighting + sum normalization takes O(d) time per step, not O(d³).',
                },
              ]}
              correctId="a"
              explanation="Using negative Shannon entropy ψ(p) = ∑ pᵢ ln pᵢ induces the Kullback–Leibler (KL) Bregman divergence, which is 1-strongly convex w.r.t. ‖·‖₁. Pairing primal ‖p‖₁ = 1 with dual ‖g_t‖_∞ ≤ 1 yields O(√(T ln d)) regret—exponentially better in d than Euclidean PGD’s O(√(dT))."
            />
          ),
          notes: (
            <>
              <p>
                Notice the huge numerical gap for <MathFormula tex="d = 65{,}536 = 2^{16}" />:{' '}
                <MathFormula tex="\sqrt{d} = 256" />, whereas <MathFormula tex="\sqrt{\ln d} \approx 3.33" />—nearly{' '}
                <strong>77× better</strong> purely by pairing the <MathFormula tex="\ell_1" /> simplex with the KL
                Bregman divergence. Option <strong>(A)</strong> captures both the diameter (<MathFormula tex="\ln d" />)
                and the dual norm (<MathFormula tex="\|g_t\|_\infty \le 1" />).
              </p>
              <p>
                Why each distractor fails: <strong>(B)</strong> mixes up the potential—squared distance comes from{' '}
                <MathFormula tex="\tfrac{1}{2}\|x\|_2^2" />, and KL divergence is notably <em>asymmetric</em>!{' '}
                <strong>(C)</strong> describes Euclidean PGD’s boundary clipping bug, the exact opposite of{' '}
                <MathFormula tex="\exp(-\eta g_i) &gt; 0" />. <strong>(D)</strong> invents an{' '}
                <MathFormula tex="O(d^3)" /> matrix inversion—Hedge only multiplies each coordinate and divides by one
                scalar sum, running in fast <MathFormula tex="O(d)" /> linear time!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
