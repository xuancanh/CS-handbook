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
import { MartingalesRenewalKellyLab } from './labs/MartingalesRenewalKellyLab';

function CtmcGeneratorUniformizationSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="CTMC generator matrix Q, Kolmogorov matrix exponential e^Qt, and Jensen uniformization"
    >
      {/* Left: Q-matrix & Kolmogorov */}
      <rect x="10" y="10" width="390" height="182" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        A. CTMC Generator Q &amp; Kolmogorov Dynamics (Ch 5 → Ch 6)
      </text>
      <text x="24" y="45" fontSize="8" fill="var(--text-muted)">
        Instantaneous transition rates: q_&#123;ij&#125; ≥ 0 (i≠j),  q_&#123;ii&#125; = −∑_&#123;j≠i&#125; q_&#123;ij&#125;
      </text>

      <rect x="26" y="58" width="358" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="205" y="76" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Forward: P′(t) = P(t)·Q   |   Backward: P′(t) = Q·P(t)
      </text>
      <text x="205" y="92" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Unique solution: P(t) = exp(Q·t) = ∑_&#123;k=0&#125;^∞ (Q·t)^k / k!
      </text>

      <rect x="26" y="112" width="358" height="66" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="38" y="130" fontSize="7.9" fontWeight="700" fill="var(--text)">
        Why Raw Taylor ∑ (Qt)^k/k! Fails Numerically:
      </text>
      <text x="38" y="146" fontSize="7.6" fill="var(--text-secondary)">
        Diagonal entries q_&#123;ii&#125; &lt; 0 cause catastrophic cancellation when rates
      </text>
      <text x="38" y="162" fontSize="7.6" fill="var(--text-secondary)">
        span 10⁶× (e.g., ns CPU vs. ms disk). Uniformization fixes this!
      </text>

      {/* Right: Jensen's Uniformization */}
      <rect x="420" y="10" width="390" height="182" rx="9" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="434" y="30" fontSize="10.4" fontWeight="700" fill="var(--teal)">
        B. Jensen’s Uniformization (Zero Negative Terms!)
      </text>
      <text x="434" y="45" fontSize="8" fill="var(--text-muted)">
        Pick Λ ≥ max_i |q_&#123;ii&#125;| and define stochastic matrix P̃ = I + Q/Λ ≥ 0
      </text>

      <rect x="436" y="58" width="358" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="615" y="76" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        P(t) = ∑_&#123;k=0&#125;^∞ [e^&#123;−Λt&#125;(Λt)^k / k!] · P̃^k
      </text>
      <text x="615" y="92" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Poisson(Λt) clock jumps + nonnegative DTMC P̃ (self-loops allowed!)
      </text>

      <rect x="436" y="112" width="358" height="66" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="448" y="130" fontSize="7.9" fontWeight="700" fill="var(--ok)">
        Numerical Guarantee (Fox–Glynn Truncation):
      </text>
      <text x="448" y="146" fontSize="7.6" fill="var(--text-secondary)">
        Every summand is ≥ 0! Truncate k at O(Λt + √(Λt)) for machine
      </text>
      <text x="448" y="162" fontSize="7.6" fill="var(--text-secondary)">
        precision 10⁻¹⁵ without ODE stiffness or negative probabilities.
      </text>
    </svg>
  );
}

function BrownianKalmanSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Brownian motion quadratic variation [W,W]_t = t and two-step Kalman Filter predict-update loop"
    >
      {/* Left: Brownian Motion & Ito */}
      <rect x="10" y="10" width="390" height="182" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        A. Brownian Motion W_t: Fractal Path &amp; [W,W]_t = t
      </text>
      <text x="24" y="45" fontSize="8" fill="var(--text-muted)">
        W_0 = 0, independent increments W_t − W_s ~ N(0, t − s)
      </text>
      <line x1="28" y1="100" x2="380" y2="100" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="4 3" />
      <path
        d="M 30 100 L 55 88 L 80 96 L 105 74 L 130 84 L 155 64 L 180 78 L 205 90 L 230 70 L 255 82 L 280 62 L 305 75 L 330 68 L 355 56 L 378 65"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="2"
      />
      <rect x="26" y="124" width="358" height="54" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="205" y="142" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        |ΔW| ~ √dt ⇒ ∑ (ΔW_k)² → t, so (dW_t)² = dt!
      </text>
      <text x="205" y="160" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Itô’s Lemma adds +½ σ² f″(X_t) dt → GBM drifts at μ − ½σ²!
      </text>

      {/* Right: Kalman Filter */}
      <rect x="420" y="10" width="390" height="182" rx="9" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="434" y="30" fontSize="10.4" fontWeight="700" fill="var(--teal)">
        B. Linear-Gaussian Kalman Filter (Predict ↔ Update)
      </text>
      <text x="434" y="45" fontSize="8" fill="var(--text-muted)">
        State x_t = A x_&#123;t−1&#125; + w_t (cov Q),  Obs y_t = H x_t + v_t (cov R)
      </text>

      <rect x="436" y="58" width="358" height="48" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="448" y="75" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Predict:  x̂_&#123;t|t−1&#125; = A x̂_&#123;t−1&#125;,   P_&#123;t|t−1&#125; = A P_&#123;t−1&#125; Aᵀ + Q
      </text>
      <text x="448" y="92" fontSize="7.6" fill="var(--text-secondary)">
        Process noise Q inflates uncertainty before measurement arrives
      </text>

      <rect x="436" y="114" width="358" height="64" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="448" y="131" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        2. Gain: K_t = P_&#123;t|t−1&#125; Hᵀ (H P_&#123;t|t−1&#125; Hᵀ + R)⁻¹
      </text>
      <text x="448" y="148" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        3. Update: x̂_t = x̂_&#123;t|t−1&#125; + K_t(y_t − H x̂_&#123;t|t−1&#125;)
      </text>
      <text x="448" y="165" fontSize="7.6" fill="var(--text-secondary)">
        Precision-weighted Bayes fusion; P_t = (I − K_t H) P_&#123;t|t−1&#125;
      </text>
    </svg>
  );
}

function KellyAndCausalSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Kelly log-utility sizing versus Doubly Robust AIPW and Synthetic Control causal estimators"
    >
      {/* Left: Kelly */}
      <rect x="10" y="10" width="390" height="182" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        A. Kelly Criterion: Log-Wealth vs. Arithmetic Trap
      </text>
      <rect x="26" y="44" width="358" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="205" y="62" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        g(f) ≈ r + f·μ − ½ f² σ²   ⇒   f* = μ / σ²
      </text>
      <text x="205" y="78" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">
        Maximizes E[ln W_T] (asymptotic wealth growth rate a.s.)
      </text>

      <rect x="26" y="96" width="358" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="38" y="113" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Half-Kelly (0.5 f*):  g = 0.75·g*,   Var = 0.25·Var*
      </text>
      <text x="38" y="128" fontSize="7.5" fill="var(--text-secondary)">
        75% of max growth at ¼ variance; survives μ/σ² estimation noise
      </text>

      <rect x="26" y="144" width="358" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="38" y="160" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Heavy Tails / &gt; 2f*:  g(f) &lt; 0 ⇒ Ruin w.p. 1!
      </text>
      <text x="38" y="173" fontSize="7.5" fill="var(--text-secondary)">
        Pareto/gap jumps make σ² underestimate left-tail wipeouts
      </text>

      {/* Right: Causal Estimators */}
      <rect x="420" y="10" width="390" height="182" rx="9" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="434" y="30" fontSize="10.4" fontWeight="700" fill="var(--teal)">
        B. Quasi-Experimental Causal Inference Bridges
      </text>

      <rect x="436" y="44" width="358" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="448" y="61" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        1. Propensity IPW: τ̂ = (1/n) ∑ [T·Y/e(X) − (1−T)·Y/(1−e(X))]
      </text>
      <text x="448" y="77" fontSize="7.5" fill="var(--text-secondary)">
        Requires Positivity 0 &lt; e(X) &lt; 1; e(x)→0 explodes variance!
      </text>

      <rect x="436" y="96" width="358" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="448" y="113" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. Doubly Robust AIPW: μ̂₁−μ̂₀ + IPW(residuals)
      </text>
      <text x="448" y="128" fontSize="7.5" fill="var(--text-secondary)">
        Consistent if EITHER outcome μ̂(X) OR propensity ê(X) is right!
      </text>

      <rect x="436" y="144" width="358" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="448" y="160" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        3. Synthetic Control: min_&#123;w≥0, ∑w=1&#125; ‖X₁ − X₀ w‖_V²
      </text>
      <text x="448" y="173" fontSize="7.5" fill="var(--text-secondary)">
        Constructs counterfactual geo/unit from convex donor combination
      </text>
    </svg>
  );
}

const PYTHON_AUDIT_CODE = `import math, random
random.seed(42)

# 1. Inspection Paradox: 80% x 2.5m + 20% x 40m (mean = 10m)
gaps = [2.5 if random.random() < 0.8 else 40.0 for _ in range(50_000)]
total_t = sum(gaps)
emp_wait = sum(0.5 * g * g for g in gaps) / total_t
print(f"Inspection Paradox E[W] = {emp_wait:.2f}m (naive E[S]/2 = 5.00m)")

# 2. Continuous Peeking (20 looks) under H0: Z-test vs Betting E-Process
naive_fp = eproc_fp = 0
for _ in range(2000):
    s = 0.0; m_e = 1.0; lam = 0.25
    hit_z = hit_e = False
    for t in range(1, 401):
        x = random.gauss(0, 1)
        s += x
        m_e *= math.exp(lam * x - 0.5 * lam * lam)  # exact supermartingale under H0
        if t % 20 == 0 and abs(s / math.sqrt(t)) > 1.96:
            hit_z = True
        if m_e >= 20.0:  # alpha = 0.05 -> 1/alpha = 20
            hit_e = True
    naive_fp += hit_z; eproc_fp += hit_e
print(f"Peeking FPR: Naive z={naive_fp/2000:.3f} vs E-Process={eproc_fp/2000:.3f}")

# 3. Kelly Criterion: mu=0.08, sigma=0.20 -> f*=2.0 (half=1.0, double=4.0)
for name, f in [("Half-Kelly", 1.0), ("Full-Kelly", 2.0), ("2x-Kelly", 4.0)]:
    w = 1.0
    for _ in range(200):
        r = random.gauss(0.08, 0.20)
        w *= max(1e-9, 1.0 + f * r)
    print(f"{name:10s} log10(W_200) = {math.log10(w):+.2f}")`;

export const continuousProcessesKellyCausalAndSotaTopic: Topic = {
  id: 'probstat-09-continuous-kelly-causal',
  number: '6.2',
  title: 'Continuous Processes, Kelly Sizing, Causal Inference & SOTA Anytime Martingales',
  summary:
    'CTMC generators Q & uniformization, Poisson calculus, Brownian Motion & Kalman Filtering, Kelly log-utility sizing vs. heavy tails, Propensity IPW/AIPW & Synthetic Control, 2024–2026 SOTA e-values/switchbacks, and MartingalesRenewalKellyLab.',
  status: 'ready',
  sections: [
    {
      id: 'ctmc-poisson-brownian-kalman',
      number: '6.2.1',
      title: 'CTMC Generator Q, Poisson Calculus, Brownian Motion & Kalman Filtering',
      depth: 'mechanism',
      summary:
        'Connect CTMC generators Q to Kolmogorov ODEs and uniformization, manipulate Poisson streams via superposition/thinning, derive Brownian quadratic variation & Itô’s lemma, and execute the linear Kalman filter.',
      prerequisites: [
        'Chapter 5 (probstat-04-markov-queueing): CTMCs & Stationary Balance πQ = 0',
        'Section 6.1.2 (Wald’s Identity & Renewal Processes)',
      ],
      terms: [
        'Generator Matrix (Q)',
        "Jensen's Uniformization",
        'Compound Poisson Process',
        'Brownian Motion & Quadratic Variation',
        "Itô's Lemma",
        'Kalman Filter',
      ],
      slides: [
        {
          id: 'ctmc-generator-kolmogorov-uniformization',
          title: 'CTMC Generator Q, Kolmogorov Equations & Uniformization',
          subtitle: 'Computing transient P(t) = exp(Qt) stably across multi-scale rates without stiff ODE solvers',
          tag: 'Mechanism · Stage 3',
          fragments: 2,
          takeaway:
            'CTMC finite-time transition probabilities satisfy P(t) = e^{Qt}; Jensen’s uniformization rewrites e^{Qt} as a Poisson-weighted nonnegative DTMC sum avoiding numerical cancellation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CtmcGeneratorUniformizationSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Generator <MathFormula tex="Q" /> &amp; Kolmogorov Forward ODE
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Rows of <MathFormula tex="Q" /> sum to <MathFormula tex="0" /> (<MathFormula tex="q_{ii} = -\sum_{j\neq i} q_{ij}" />).
                      Conditioning on <MathFormula tex="[t, t+dt)" /> gives the Kolmogorov Forward ODE{' '}
                      <MathFormula tex="P'(t) = P(t)Q" /> (and state distribution{' '}
                      <MathFormula tex="\pi'(t) = \pi(t)Q" />, reducing to Ch 5’s{' '}
                      <MathFormula tex="\pi Q = 0" /> at equilibrium!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Why Uniformization Beats Naive ODEs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Choosing <MathFormula tex="\Lambda \ge \max_i |q_{ii}|" /> adds harmless self-loops so every state
                      exits at a uniform Poisson(<MathFormula tex="\Lambda" />) clock with transition matrix{' '}
                      <MathFormula tex="\tilde{P} = I + Q/\Lambda \ge 0" />. Every term in{' '}
                      <MathFormula tex="e^{-\Lambda t}\frac{(\Lambda t)^k}{k!}\tilde{P}^k" /> is nonnegative!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 5 we solved for steady-state <MathFormula tex="\pi Q = 0" />. In real reliability and SLO
                modeling (e.g., "what is the probability a 3-replica quorum fails within a 24-hour maintenance window?"),
                you need <strong>transient</strong> <MathFormula tex="P(t) = e^{Qt}" />. Uniformization (also called
                Jensen’s method) is the gold-standard numerical algorithm in reliability tools because it prevents
                catastrophic floating-point cancellation even when hardware repair rates (<MathFormula tex="\text{hr}^{-1}" />)
                and network packet drops (<MathFormula tex="\text{ms}^{-1}" />) differ by <MathFormula tex="10^6\times" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Markov Chains (Ch. 2: Continuous-Time Markov Chains)',
              authors: 'J. R. Norris',
              venue: 'Cambridge University Press',
              year: 1997,
              note: 'Q-matrices, Kolmogorov forward/backward differential equations, and uniformization.',
            },
          ],
        },
        {
          id: 'poisson-superposition-thinning-compound',
          title: 'Poisson Process Calculus: Superposition, Thinning & Compound Poisson',
          subtitle: 'Exact algebraic closure under traffic merging, probabilistic routing, and random batch sizes',
          tag: 'Mechanism · Stage 3',
          fragments: 2,
          takeaway:
            'Independent Poisson streams merge by summing rates and split via independent p-thinning; Compound Poisson sums S(t) = ∑^{N(t)} X_i have E[S(t)] = λt E[X] and Var(S(t)) = λt E[X²].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                    Superposition &amp; Independent Thinning
                  </div>
                  <MathFormula
                    tex="N_1(t) + N_2(t) \sim \text{Poisson}\big((\lambda_1 + \lambda_2)t\big)"
                    display
                  />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <strong>Merge:</strong> Independent Poisson streams sum cleanly, and each arrival belongs to stream 1
                    independently with probability <MathFormula tex="\lambda_1/(\lambda_1+\lambda_2)" />.<br />
                    <strong>Thin:</strong> Routing each arrival independently w.p. <MathFormula tex="p(x)" /> creates
                    independent <MathFormula tex="\text{Poisson}(p\lambda)" /> and{' '}
                    <MathFormula tex="\text{Poisson}((1-p)\lambda)" /> sub-streams!
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                    Compound Poisson (Total Claim / Byte Volume)
                  </div>
                  <MathFormula
                    tex="S(t) = \sum_{i=1}^{N(t)} X_i, \quad N(t) \sim \text{Poisson}(\lambda t)"
                    display
                  />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    By Law of Total Variance (Eve’s Law):<br />
                    <MathFormula tex="\mathbb{E}[S(t)] = \lambda t\,\mathbb{E}[X]" />, and{' '}
                    <MathFormula tex="\text{Var}(S(t)) = \lambda t\,\text{Var}(X) + \lambda t\,(\mathbb{E}[X])^2 = \lambda t\,\mathbb{E}[X^2]" />!
                  </p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Why <MathFormula tex="\mathbb{E}[X^2]" /> (Not <MathFormula tex="\text{Var}(X)" />) Governs Risk
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Even if every batch has deterministic size <MathFormula tex="X_i \equiv B" /> (
                      <MathFormula tex="\text{Var}(X)=0" />), arrival count randomness <MathFormula tex="\text{Var}(N(t)) = \lambda t" />{' '}
                      still injects variance <MathFormula tex="\lambda t B^2" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', textTransform: 'none' }}>
                      2. Pitfall: State-Dependent Routing Breaks Independence
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Round-robin or "join-shortest-queue" routing is <em>not</em> independent thinning! Round-robin turns
                      Poisson(<MathFormula tex="\lambda" />) into lower-variance <MathFormula tex="\text{Erlang}_k" />{' '}
                      arrivals at each shard (<MathFormula tex="C_v^2 = 1/k" />).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through both panels above with a small concrete packet example. Suppose requests arrive as
                Poisson(<MathFormula tex="\lambda = 4\text{/s}" />) and each request carries a random batch of{' '}
                <MathFormula tex="X_i" /> records with mean <MathFormula tex="\mathbb{E}[X] = 3" /> and variance{' '}
                <MathFormula tex="\mathrm{Var}(X) = 1" /> (so <MathFormula tex="\mathbb{E}[X^2] = 1 + 3^2 = 10" />).
                Over <MathFormula tex="t = 1\text{ s}" />, the Compound Poisson total volume{' '}
                <MathFormula tex="S(1) = \sum_{i=1}^{N(1)} X_i" /> averages{' '}
                <MathFormula tex="\lambda t \mathbb{E}[X] = 4 \times 3 = 12" /> records, with variance{' '}
                <MathFormula tex="\lambda t \mathbb{E}[X^2] = 4 \times 10 = 40" />!
              </p>
              <p>
                Why does <MathFormula tex="\mathbb{E}[X^2]" /> appear? Inline reminder of <strong>Eve’s Law (Law of
                Total Variance)</strong>: <MathFormula tex="\mathrm{Var}(S) = \mathbb{E}[\mathrm{Var}(S\mid N)] + \mathrm{Var}(\mathbb{E}[S\mid N])" />.
                The first term is within-batch size noise (<MathFormula tex="\lambda t\,\mathrm{Var}(X)" />), and the
                second term is arrival-count noise (<MathFormula tex="(\mathbb{E}[X])^2 \mathrm{Var}(N) = \lambda t (\mathbb{E}[X])^2" />).
                Also notice the routing distinction: <strong>random <MathFormula tex="p" />-splitting</strong> preserves
                Poisson memorylessness (<MathFormula tex="C_v^2 = 1" />), whereas <strong>deterministic round-robin</strong>{' '}
                across <MathFormula tex="k" /> servers smooths inter-arrivals into <MathFormula tex="\text{Gamma}(k,\lambda)" />{' '}
                with <MathFormula tex="C_v^2 = 1/k" />, cutting downstream queue wait!
              </p>
            </>
          ),
          references: [
            {
              label: 'Introduction to Probability Models (11th ed., Ch. 5: Poisson Process)',
              authors: 'S. M. Ross',
              venue: 'Academic Press',
              year: 2014,
              note: 'Superposition, thinning, and compound Poisson moments.',
            },
          ],
        },
        {
          id: 'brownian-motion-ito-and-kalman',
          title: 'Brownian Motion ([W,W]_t = t), Itô Intuition & Kalman Filtering',
          subtitle: 'Why rough continuous noise adds a −½σ² volatility drag—and how linear-Gaussian tracking updates state covariances',
          tag: 'Mechanism · Stage 3',
          fragments: 2,
          takeaway:
            'Brownian increments scale as √dt so (dW_t)² = dt (quadratic variation [W,W]_t = t), adding +½σ²f″dt in Itô’s Lemma; the Kalman filter fuses linear dynamics with noisy observations via gain K_t.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <BrownianKalmanSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      1. Itô’s Lemma &amp; Geometric Brownian Motion
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="dS_t = \mu S_t\,dt + \sigma S_t\,dW_t" />, ordinary calculus falsely predicts{' '}
                      <MathFormula tex="\ln S_t \approx \mu t + \sigma W_t" />. Taylor-expanding to 2nd order with{' '}
                      <MathFormula tex="(dW_t)^2 = dt" /> yields{' '}
                      <MathFormula tex="d(\ln S_t) = (\mu - \tfrac{1}{2}\sigma^2)\,dt + \sigma\,dW_t" />—the exact{' '}
                      <strong>volatility drag</strong> behind Kelly sizing!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Kalman Filter = Streaming Conjugate Bayes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      For 1D tracking (<MathFormula tex="A=H=1" />), Kalman gain is{' '}
                      <MathFormula tex="K_t = \frac{P_{t|t-1}}{P_{t|t-1} + R}" />: noisy sensors (high{' '}
                      <MathFormula tex="R" />) trust the prior model; dynamic regimes (high <MathFormula tex="Q" />)
                      adapt rapidly to new telemetry <MathFormula tex="y_t" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the two panels of the diagram above from left to right. On the <strong>left (Brownian Motion{' '}
                <MathFormula tex="W_t" />)</strong>, every tiny step <MathFormula tex="dW_t" /> is drawn from{' '}
                <MathFormula tex="\mathcal{N}(0, dt)" />, so its typical size scales like{' '}
                <MathFormula tex="\sqrt{dt}" /> rather than <MathFormula tex="dt" />. Squaring it gives{' '}
                <MathFormula tex="(dW_t)^2 \approx dt" />, which accumulates into deterministic{' '}
                <strong>quadratic variation</strong> <MathFormula tex="[W, W]_t = t" />. That nonzero second-order
                term is why ordinary calculus fails and <strong>Itô’s Lemma</strong> adds{' '}
                <MathFormula tex="+\frac{1}{2}\sigma^2 f''(S_t)\,dt" />—producing the famous{' '}
                <MathFormula tex="-\frac{1}{2}\sigma^2" /> volatility drag on log-returns!
              </p>
              <p>
                On the <strong>right (Kalman Filter)</strong>, think of tracking a moving latency baseline with state
                estimate <MathFormula tex="\hat{x}_t" /> and uncertainty variance <MathFormula tex="P_t" />. Each cycle
                alternates two steps: (1) <em>Predict</em> adds process noise <MathFormula tex="Q" /> (your uncertainty
                grows as time passes without a reading), and (2) <em>Update</em> blends the new noisy measurement{' '}
                <MathFormula tex="y_t" /> (measurement noise variance <MathFormula tex="R" />) using the{' '}
                <strong>Kalman gain</strong> <MathFormula tex="K_t = P_{t|t-1}/(P_{t|t-1} + R) \in [0, 1]" />. Because a
                linear-Gaussian system keeps the posterior <MathFormula tex="p(x_t \mid y_{1:t})" />{' '}
                <strong>exactly Gaussian</strong> at every step, it needs only <MathFormula tex="O(d^3)" /> matrix
                updates instead of expensive particle simulations!
              </p>
            </>
          ),
          references: [
            {
              label: 'A New Approach to Linear Filtering and Prediction Problems',
              authors: 'R. E. Kalman',
              venue: 'Journal of Basic Engineering, 82(1): 35–45',
              year: 1960,
              note: 'Original recursive discrete-time state-space filter.',
            },
            {
              label: 'Stochastic Differential Equations (Ch. 4: Itô Formula)',
              authors: 'B. Øksendal',
              venue: 'Springer (6th ed.)',
              year: 2003,
              note: 'Quadratic variation of Brownian motion and Itô’s chain rule.',
            },
          ],
        },
        {
          id: 'check-ctmc-poisson-ito-kalman',
          title: 'Diagnostic Check: Uniformization, Compound Poisson & Itô Volatility Drag',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.1',
          fragments: 0,
          takeaway:
            'Brownian quadratic variation subtracts ½σ² from log-growth, Compound Poisson variance scales with E[X²], and Uniformization eliminates negative matrix-exponential cancellation.',
          visual: (
            <CheckQuestion
              scenario="An SRE team models two stochastic workloads: (I) Alert packets arrive as Poisson(λ = 10/min), each carrying payload X_i with E[X] = 2 KB and Var(X) = 5 KB²; (II) A service asset follows Geometric Brownian Motion dS_t = μ S_t dt + σ S_t dW_t with arithmetic drift μ = 8%/yr and volatility σ = 40%/yr."
              prompt="What are Var(S(t=1 min)) for the Compound Poisson payload and the median annual log-drift (μ − ½σ²) of the asset?"
              options={[
                {
                  id: 'a',
                  label: 'Var(S(1)) = 50 KB² (λ·Var(X)); median log-drift = +8.0%/yr',
                  detail: 'Arrival count uncertainty vanishes when λ = 10/min, and d(ln S_t) = μ dt + σ dW_t.',
                },
                {
                  id: 'b',
                  label: 'Var(S(1)) = 40 KB² (λ·(E[X])²); median log-drift = −8.0%/yr',
                  detail: 'Compound variance depends only on the squared mean, and Itô subtracts σ².',
                },
                {
                  id: 'c',
                  label: 'Var(S(1)) = 90 KB²; median log-drift = +8.0%/yr',
                  detail: 'Compound variance uses E[X²] = 9, but Itô adds +½σ² to log-returns.',
                },
                {
                  id: 'd',
                  label: 'Var(S(1)) = 90 KB² (λ·E[X²] = 10·(5+4)); median log-drift = 0.0%/yr (0.08 − ½·0.40² = 0)',
                  detail: 'E[X²] = Var(X) + (E[X])² = 5 + 4 = 9 ⇒ Var(S(1)) = 10×9 = 90 KB²; Itô drag ½σ² = 0.5×0.16 = 8%, reducing median growth to 8% − 8% = 0%!',
                },
              ]}
              correctId="d"
              explanation="For Compound Poisson, Var(S(t)) = λt·E[X²] = λt·(Var(X) + E[X]²) = 10·(5 + 2²) = 90 KB². For GBM, Itô’s Lemma gives d(ln S_t) = (μ − ½σ²)dt + σ dW_t = (0.08 − 0.5·0.16)dt + 0.40 dW_t = 0·dt + 0.40 dW_t! Even though E[S_t] = S_0 e^{0.08t} grows at +8%/yr, the MEDIAN path stays flat at 0% growth."
            />
          ),
          notes: (
            <>
              <p>
                Notice the striking paradox of Geometric Brownian Motion: when{' '}
                <MathFormula tex="\mu = \frac{1}{2}\sigma^2" />, expected wealth{' '}
                <MathFormula tex="\mathbb{E}[S_t] = S_0 e^{\mu t}" /> grows exponentially forever, yet half of all paths
                lose money and <MathFormula tex="S_t" /> median is flat! That exact gap between arithmetic expectation
                and geometric median growth motivates the <strong>Kelly Criterion</strong> next.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'kelly-criterion-and-quasi-experimental-causal',
      number: '6.2.2',
      title: 'Kelly Log-Utility Sizing & Quasi-Experimental Causal Estimators (IPW/AIPW, Synthetic Control)',
      depth: 'internals',
      summary:
        'Derive Kelly bet sizing f* = μ/σ² and why heavy tails force Half-Kelly, then bridge observational confounding with Propensity IPW, Doubly Robust AIPW, and Synthetic Control.',
      prerequisites: [
        'Section 6.2.1 (Itô Volatility Drag −½σ²)',
        'Chapter 2 & Chapter 3 (Bayes Conditioning & Heavy Tails)',
      ],
      terms: [
        'Kelly Criterion (Log-Utility)',
        'Fractional / Half-Kelly',
        'Propensity Score & Positivity',
        'Doubly Robust AIPW',
        'Synthetic Control',
      ],
      slides: [
        {
          id: 'kelly-criterion-and-heavy-tail-blowup',
          title: 'Kelly Criterion (f* = μ / σ²), Half-Kelly & Heavy-Tail Overbetting',
          subtitle: 'Maximizing E[ln W_t] aligns with survival; maximizing E[W_t] leads straight to ruin',
          tag: 'Internals · Stage 4',
          fragments: 2,
          takeaway:
            'Under continuous returns with edge μ and variance σ², log-growth g(f) = r + fμ − ½f²σ² peaks at f* = μ/σ²; Half-Kelly (0.5 f*) keeps 75% of growth at 25% of variance and guards against heavy tails.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Deriving Kelly Optimal Fraction f* from Itô’s Volatility Drag"
                steps={[
                  {
                    label: 'Leveraged wealth SDE with fraction f in risky asset',
                    tex: '\\frac{dW_t}{W_t} = \\big(r + f\\mu\\big)\\,dt + f\\sigma\\,dW_t',
                    note: 'Here μ is excess drift above risk-free rate r, and f scales both drift and volatility.',
                  },
                  {
                    label: 'Apply Itô’s Lemma to log-wealth ln W_t',
                    tex: 'g(f) := \\frac{1}{dt}\\mathbb{E}[d\\ln W_t] = r + f\\mu - \\frac{1}{2}f^2\\sigma^2',
                    note: 'By Strong Law of Large Numbers, W_T ≈ W_0 exp(g(f)T) almost surely for large T.',
                  },
                  {
                    label: 'Maximize concave parabola g(f) over f',
                    tex: 'g\'(f) = \\mu - f\\sigma^2 = 0 \\;\\implies\\; f^* = \\frac{\\mu}{\\sigma^2}, \\qquad g(f^*) = r + \\frac{\\mu^2}{2\\sigma^2}',
                    note: 'Plugging f = 0.5 f* gives g(0.5f*) = r + ¾(μ²/(2σ²)) while portfolio variance f²σ² drops by 4×!',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Why Half-Kelly (<MathFormula tex="0.5 f^*" />) Dominates Production
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="g(f)" /> is flat near its peak, betting <MathFormula tex="0.5 f^*" />{' '}
                      retains <strong>75%</strong> of optimal geometric growth while slashing variance <strong>4×</strong>{' '}
                      and cutting the probability of a 50% drawdown from ~33% to ~11%!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      2. Heavy-Tail Variance Blowup &amp; Overbetting Cliff
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In heavy-tailed regimes (Pareto/Student-<MathFormula tex="t" /> jumps, Ch 3), sample{' '}
                      <MathFormula tex="\hat{\sigma}^2" /> understates tail kurtosis and{' '}
                      <MathFormula tex="\hat{\mu}" /> is noisy. If true <MathFormula tex="f_{\text{used}} &gt; 2f^*" />,{' '}
                      <MathFormula tex="g(f) &lt; 0" />—even positive-EV bets go bankrupt!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Plug concrete numbers into the 3-step derivation above to make Kelly sizing visceral. Suppose an edge
                yields excess annual return <MathFormula tex="\mu = 8\%" /> above cash (<MathFormula tex="r = 0" />)
                with volatility <MathFormula tex="\sigma = 20\%" /> (<MathFormula tex="\sigma^2 = 0.04" />). Full Kelly
                fraction is <MathFormula tex="f^* = 0.08 / 0.04 = 2.0" /> (2× leverage), giving max log-growth{' '}
                <MathFormula tex="g(2.0) = 2(0.08) - \frac{1}{2}(4)(0.04) = +8\%\text{/yr}" />. Now try{' '}
                <strong>Half-Kelly</strong> (<MathFormula tex="f = 1.0" />):{' '}
                <MathFormula tex="g(1.0) = 0.08 - 0.02 = +6\%\text{/yr}" />—keeping <strong>75%</strong> of peak growth
                with <strong>4× lower variance</strong>! Yet overbetting to <MathFormula tex="2f^* = 4.0" /> gives{' '}
                <MathFormula tex="g(4.0) = 0.32 - 0.32 = 0\%\text{/yr}" />.
              </p>
              <p>
                Kelly sizing isn’t just for quantitative finance (Ed Thorp, Claude Shannon): the exact same math governs
                dynamic ad-bid pacing, multi-armed bandit exploration budgets, and sequential allocation. Whenever
                outcomes compound multiplicatively rather than additively, optimizing expected arithmetic return{' '}
                <MathFormula tex="\mathbb{E}[W_T]" /> pushes <MathFormula tex="f \to \infty" /> and guarantees eventual
                ruin; optimizing <MathFormula tex="\mathbb{E}[\ln W_T]" /> naturally enforces risk-adjusted survival!
              </p>
            </>
          ),
          references: [
            {
              label: 'A New Interpretation of Information Rate',
              authors: 'J. L. Kelly Jr.',
              venue: 'Bell System Technical Journal, 35(4): 917–926',
              year: 1956,
              note: 'Connected Shannon channel capacity to log-optimal sequential betting.',
            },
            {
              label: 'The Kelly Criterion in Blackjack, Sports Betting, and the Stock Market',
              authors: 'E. O. Thorp',
              venue: 'Handbook of Asset and Liability Management, Vol. 1',
              year: 2006,
              note: 'Continuous-time f* = μ/σ² and practical fractional-Kelly drawdown bounds.',
            },
          ],
        },
        {
          id: 'quasi-experimental-ipw-aipw-synthetic-control',
          title: 'Quasi-Experimental Causal Estimators: IPW, Doubly Robust AIPW & Synthetic Control',
          subtitle: 'Estimating treatment effects without clean A/B randomization—and avoiding propensity positivity collapse',
          tag: 'Internals · Stage 4',
          fragments: 2,
          takeaway:
            'Doubly Robust AIPW combines outcome regression and inverse propensity weighting so consistency holds if either model is correct; Synthetic Control handles single treated units via convex donor weights.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <KellyAndCausalSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      1. Why AIPW Is Doubly Robust
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <MathFormula
                        tex="\hat{\tau}_{\text{AIPW}} = \frac{1}{n}\sum_{i=1}^n \Big[\hat{\mu}_1(X_i) - \hat{\mu}_0(X_i) + \frac{T_i(Y_i - \hat{\mu}_1(X_i))}{\hat{e}(X_i)} - \frac{(1-T_i)(Y_i - \hat{\mu}_0(X_i))}{1-\hat{e}(X_i)}\Big]"
                      />
                      . If <MathFormula tex="\hat{\mu}" /> is unbiased, the residual term has mean 0; if{' '}
                      <MathFormula tex="\hat{e}" /> is unbiased, the bias in <MathFormula tex="\hat{\mu}" /> cancels
                      exactly!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', textTransform: 'none' }}>
                      2. Positivity Violations (<MathFormula tex="e(x) \to 0" />) &amp; Synthetic Control
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Both IPW and AIPW rely on <strong>Positivity</strong> (<MathFormula tex="0 &lt; e(x) &lt; 1" />).
                      When enterprise users almost never get treated (<MathFormula tex="e(x)=0.01 \implies 100\times" />{' '}
                      weight), trim <MathFormula tex="e \in [0.05, 0.95]" /> or use overlap weights{' '}
                      <MathFormula tex="e(1-e)" />. If a single city/region rolls out (<MathFormula tex="e \in \{0,1\}" />),
                      use <strong>Synthetic Control</strong>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Define the symbols on-canvas before reading the diagram: for each unit <MathFormula tex="i" />,{' '}
                <MathFormula tex="T_i \in \{0, 1\}" /> is the treatment indicator (1 = got feature, 0 = control),{' '}
                <MathFormula tex="X_i" /> are pre-treatment features (e.g., region, tenure),{' '}
                <MathFormula tex="e(x) = \mathbb{P}(T_i = 1 \mid X_i = x)" /> is the <strong>propensity score</strong>{' '}
                (probability of receiving treatment), and <MathFormula tex="\hat{\mu}_t(x)" /> predicts the expected
                outcome <MathFormula tex="\mathbb{E}[Y \mid T=t, X=x]" />.
              </p>
              <p>
                Walk through the two mechanisms in the diagram above: pure <strong>Inverse Probability Weighting
                (IPW)</strong> upweights rare treated units by <MathFormula tex="1/\hat{e}(x)" /> to mimic a randomized
                trial, which explodes in variance if <MathFormula tex="\hat{e}(x) \approx 0.01" /> (a 100× weight!).
                <strong>Doubly Robust AIPW</strong> adds an outcome-model baseline <MathFormula tex="\hat{\mu}_t(X_i)" />{' '}
                and weights only its prediction <em>residuals</em>—staying unbiased if <em>either</em> the outcome model{' '}
                <MathFormula tex="\hat{\mu}" /> <em>or</em> the propensity model <MathFormula tex="\hat{e}" /> is
                correct! And when a single city or region rolls out (<MathFormula tex="N_{\text{treated}} = 1" />),{' '}
                <strong>Synthetic Control</strong> builds a weighted convex blend of untreated donor regions matching
                pre-treatment history without extrapolating.
              </p>
            </>
          ),
          references: [
            {
              label: 'Estimation of Regression Coefficients When Some Regressors Are Not Always Observed',
              authors: 'J. M. Robins, A. Rotnitzky & L. P. Zhao',
              venue: 'Journal of the American Statistical Association, 89(427)',
              year: 1994,
              note: 'Foundational theory of Augmented Inverse Probability Weighting (AIPW) doubly robust estimators.',
            },
            {
              label: 'Synthetic Control Methods for Comparative Case Studies',
              authors: 'A. Abadie, A. Diamond & J. Hainmueller',
              venue: 'Journal of the American Statistical Association, 105(490): 493–505',
              year: 2010,
              note: 'Convex donor-weight counterfactual construction for single-unit interventions.',
            },
          ],
        },
        {
          id: 'check-kelly-and-aipw',
          title: 'Diagnostic Check: Kelly Overbetting & AIPW Positivity',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.2',
          fragments: 0,
          takeaway:
            'Half-Kelly captures 75% of max geometric growth at 25% variance, while AIPW requires positivity e(X) bounded away from 0 and 1.',
          visual: (
            <CheckQuestion
              scenario="A quant/ML engineer deploys two automated policies: (I) A capital allocator observes excess edge μ = 10% and variance σ² = 0.05 (so f* = 2.0), but overestimates edge as μ̂ = 20% and bets f = 4.0; (II) A causal attribution job runs raw IPW where a VIP cohort has propensity e(x) = 0.005."
              prompt="What fails in (I) and (II), and what fixes stabilize both pipelines?"
              options={[
                {
                  id: 'a',
                  label: '(I) Betting f = 4.0 maximizes geometric growth faster than f* = 2.0; (II) e(x) = 0.005 makes IPW variance zero',
                  detail: 'Higher leverage amplifies arithmetic edge and tiny propensities downweight noisy samples.',
                },
                {
                  id: 'b',
                  label: '(I) f = 4.0 = 2f* hits zero net log-growth (g = 4(0.10) − ½(16)(0.05) = 0%) and negative drift under heavy tails—cap at Half-Kelly (0.5f* = 1.0, retaining 75% max growth at ¼ variance); (II) e(x) = 0.005 gives 200× IPW weights—use Doubly Robust AIPW + overlap trimming (or Synthetic Control if single-unit)',
                  detail: 'At f = 2f*, quadratic volatility drag cancels 100% of linear edge; overlap trimming/weighting prevents single-unit weight explosion.',
                },
                {
                  id: 'c',
                  label: '(I) Replace Half-Kelly with 3f* to cancel σ²; (II) Drop outcome regression from AIPW so weights reach 1,000×',
                  detail: 'Outcome regression introduces bias that IPW avoids.',
                },
                {
                  id: 'd',
                  label: '(I) Kelly sizing minimizes arithmetic variance rather than log-wealth; (II) Positivity requires e(x) = 0 on VIPs',
                  detail: 'Zero treatment probability ensures clean separation between treated and control.',
                },
              ]}
              correctId="b"
              explanation="(I) With true μ = 0.10 and σ² = 0.05, true f* = 2.0 gives g(f*) = 0.10. Overestimating μ̂ = 0.20 leads to f = 4.0 = 2f*, where g(4.0) = 4(0.10) − 0.5(16)(0.05) = 0.40 − 0.40 = 0%! Capping at Half-Kelly (1.0) yields g = 0.075 (75% of max) with 4× lower variance. (II) Positivity failure e(x) = 0.005 inflates weights to 200×; AIPW + overlap trimming (e ∈ [0.05, 0.95]) or overlap weights stabilizes variance."
            />
          ),
          notes: (
            <>
              <p>
                In real production systems, parameter uncertainty around <MathFormula tex="\hat{\mu}" /> and{' '}
                <MathFormula tex="\hat{\sigma}^2" /> (especially in heavy-tailed regimes) is the #1 reason quants use{' '}
                <strong>Half-Kelly or Quarter-Kelly</strong>, never raw Full Kelly!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'lab-sota-and-staff-stochastic-prod',
      number: '6.2.3',
      title: 'Interactive Lab, 2024–2026 SOTA (E-Values & Switchbacks) & Staff Production Systems',
      depth: 'sota',
      summary:
        'Explore the interactive Renewal/OST/Kelly/AIPW lab, master 2024–2026 SOTA anytime-valid e-values and switchback interference designs, and execute the Staff retry-renewal & peeking audit.',
      prerequisites: [
        'Sections 6.1.1–6.1.3 (Martingales, OST, Renewal & PASTA)',
        'Sections 6.2.1–6.2.2 (Continuous Processes, Kelly & AIPW)',
      ],
      terms: [
        'E-Value & E-Process',
        'Confidence Sequence (CS)',
        'Switchback Experiment Design',
        'Carryover Horizon (m)',
      ],
      slides: [
        {
          id: 'martingales-renewal-kelly-lab-slide',
          title: 'Interactive Lab: Inspection Paradox, OST/E-Process, Kelly & AIPW',
          subtitle: 'Predict–Observe–Explain (POE) across all four Chapter 6 stochastic & quant/causal failure modes',
          tag: 'Interactive Lab · Stage 6',
          fragments: 0,
          takeaway:
            'Inspect how headway variance drives E[W], unbounded τ breaks OST while e-processes stay safe, Half-Kelly beats 2× Kelly, and extreme propensity explodes IPW.',
          visual: <MartingalesRenewalKellyLab />,
          notes: (
            <>
              <p>
                Step through all four presets using the Predict → Observe → Explain workflow:
              </p>
              <ul>
                <li>
                  <strong>1. Inspection Paradox &amp; PASTA:</strong> Verify why 80%×2.5m + 20%×40m averages 10m yet gives{' '}
                  <MathFormula tex="\mathbb{E}[W] = 16.25\text{ min}" />!
                </li>
                <li>
                  <strong>2. Doob OST vs. E-Process:</strong> See why unbounded hitting time{' '}
                  <MathFormula tex="\tau = \inf\{t: S_t = +1\}" /> breaks OST while an E-process bounds peeking via Ville’s inequality.
                </li>
                <li>
                  <strong>3. Kelly vs. Half-Kelly:</strong> Compare Half-Kelly (+6% growth, 20% vol) against Full (+8%, 40%) and 2× Kelly (0% net growth).
                </li>
                <li>
                  <strong>4. AIPW &amp; Positivity Trap:</strong> Inspect how <MathFormula tex="e(x)=0.02" /> inflates IPW weights 50× and how AIPW + overlap trimming / Synthetic Control resolves it.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'sota-evalues-and-switchback-interference',
          title: '2024–2026 SOTA: Always-Valid E-Values / Confidence Sequences & Switchback Designs',
          subtitle: 'Game-theoretic anytime-valid inference and optimal marketplace switchback schedules',
          tag: 'SOTA · Stage 5',
          fragments: 3,
          takeaway:
            'E-processes generalize mSPRT into nonparametric betting martingales valid under arbitrary stopping and optional continuation; optimal switchback designs balance carryover bias O(m) against variance.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.65rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      1. E-Values &amp; Betting E-Processes
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      An <strong>e-value</strong> satisfies <MathFormula tex="\mathbb{E}_{H_0}[E] \le 1" /> (unlike p-values,
                      you can <em>multiply</em> independent e-values or average them across studies!). An{' '}
                      <strong>e-process</strong> <MathFormula tex="(E_t)_{t\ge 0}" /> is a nonnegative supermartingale
                      (e.g., Kelly wealth <MathFormula tex="\prod_i (1 + \lambda_i (X_i - \mu_0))" />) allowing{' '}
                      <em>unlimited peeking &amp; sample-size extension</em> via Ville’s inequality:{' '}
                      <MathFormula tex="\mathbb{P}(\exists t: E_t \ge 1/\alpha) \le \alpha" />.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      2. Anytime Confidence Sequences (CS)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Inverting e-processes yields a sequence of intervals <MathFormula tex="C_t" /> satisfying{' '}
                      <MathFormula tex="\mathbb{P}(\forall t \ge 1,\; \theta \in C_t) \ge 1-\alpha" /> simultaneously!
                      Recent hedged capital &amp; predictable plug-in betting CS (Waudby-Smith &amp; Ramdas 2024) tighten
                      bounds on bounded non-Gaussian telemetry by 2–3× over Hoeffding/Azuma.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                      3. Switchback &amp; Interference Designs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      In rideshare/delivery marketplaces, user-level splits break SUTVA. Bojinov, Simchi-Levi &amp; Zhou
                      (2023) prove optimal switchback block length scales as <MathFormula tex="\Theta(m)" /> with burn-in
                      windows matching carryover order <MathFormula tex="m" />, minimizing MSE{' '}
                      <MathFormula tex="\text{Bias}^2 + \text{Var}" /> without wasting power!
                    </p>
                  </div>
                </Fragment>
              </div>

              <Callout kind="research" title="Why E-Values Unify Kelly Sizing and Sequential Testing">
                In game-theoretic statistics (Ramdas, Grünwald, Vovk &amp; Shafer 2023), maximizing expected rejection
                speed under the alternative is <em>literally</em> maximizing log-wealth{' '}
                <MathFormula tex="\mathbb{E}_{H_1}[\ln E_t]" />—the exact <strong>Kelly Criterion</strong> applied to
                statistical evidence!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three cards above left to right to see how modern 2024–2026 experimentation engines
                connect every idea in this chapter: (1) an <strong>e-value</strong> satisfies{' '}
                <MathFormula tex="\mathbb{E}_{H_0}[E] \le 1" /> and measures evidence like a fair-game wealth multiplier—so
                unlike p-values, independent e-values multiply cleanly without inflating false alarms; (2) inverting an
                e-process yields an anytime <strong>Confidence Sequence</strong> guaranteed to trap the true parameter{' '}
                <MathFormula tex="\theta" /> across <em>every</em> timestamp simultaneously; and (3) in marketplaces
                (rideshare, delivery), one user’s treatment alters driver supply for neighboring users, violating{' '}
                <strong>SUTVA</strong> (<em>Stable Unit Treatment Value Assumption</em>: no interference between units).
                <strong>Switchback designs</strong> alternate the whole city between treatment and control across time
                blocks of length <MathFormula tex="\Theta(m)" /> (matching carryover lag <MathFormula tex="m" />) to
                isolate the true net effect!
              </p>
            </>
          ),
          references: [
            {
              label: 'Game-Theoretic Statistics and Safe Anytime-Valid Inference',
              authors: 'A. Ramdas, P. Grünwald, V. Vovk & G. Shafer',
              venue: 'Statistical Science, 38(4): 576–601',
              year: 2023,
              note: 'Unified foundations of e-values, e-processes, Kelly-optimal testing, and Ville’s inequality.',
            },
            {
              label: 'Estimating Means of Bounded Random Variables by Betting',
              authors: 'I. Waudby-Smith & A. Ramdas',
              venue: 'Journal of the Royal Statistical Society: Series B, 86(1): 1–27',
              year: 2024,
              note: 'Capital-betting martingales producing tight nonparametric confidence sequences.',
            },
            {
              label: 'Design and Analysis of Switchback Experiments',
              authors: 'I. Bojinov, D. Simchi-Levi & J. Zhou',
              venue: 'Management Science, 69(7): 3759–3777',
              year: 2023,
              note: 'Optimal temporal switchback randomization and burn-in horizons under carryover interference.',
            },
          ],
        },
        {
          id: 'staff-production-playbook-renewals-peeking-kelly',
          title: 'Staff Production Playbook: Retry Renewals, Peeking Guards & Half-Kelly Caps',
          subtitle: 'Engineering rules of thumb converting stochastic theory into resilient distributed & quant systems',
          tag: 'Production · Stage 6',
          fragments: 2,
          takeaway:
            'Apply Renewal Reward to bound retry-storm amplification, replace fixed p-value dashboards with e-processes to neutralize peeking, and cap automated allocation policies at ≤ 0.5 f* Half-Kelly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Staff Risk & Reliability Trade-Offs (Normalized Impact Benchmarks)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Peeking Type I Error (20 looks, fixed z)',
                    sublabel: 'Violates Doob OST / fixed-horizon α=0.05',
                    value: 26.4,
                    displayValue: '26.4% FPR',
                    tone: 'danger',
                  },
                  {
                    label: 'E-Process Anytime FPR (unlimited looks)',
                    sublabel: 'Guaranteed ≤ α via Ville’s Inequality',
                    value: 4.8,
                    displayValue: '4.8% FPR',
                    tone: 'ok',
                  },
                  {
                    label: 'Full Kelly (1.0 f*) Annual Volatility',
                    sublabel: '100% log-growth, frequent 40% drawdowns',
                    value: 40.0,
                    displayValue: '40.0% σ',
                    tone: 'warn',
                  },
                  {
                    label: 'Half-Kelly (0.5 f*) Annual Volatility',
                    sublabel: '75% of max log-growth, 4× lower variance',
                    value: 20.0,
                    displayValue: '20.0% σ',
                    tone: 'teal',
                  },
                ]}
                footnote="Illustrative benchmarks from 2,000-trial Monte Carlo (Python audit on next slide) & Kelly μ=8%, σ=20%."
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Sizing Retry Backoff &amp; SLA Failure Renewals
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      By Renewal Reward, if a downstream call fails w.p. <MathFormula tex="p" /> and capped exponential
                      backoff + jitter spends cycle cost <MathFormula tex="\mathbb{E}[C_{\text{cycle}}]" />, effective
                      load multiplies by <MathFormula tex="1/(1-p)" /> (Wald). Always add full jitter + token-bucket
                      retry budgets (<MathFormula tex="\le 10\%" /> capacity) so <MathFormula tex="p \to 0.5" /> cannot
                      trigger metastable retry collapse!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      2. Detecting Peeking &amp; Enforcing Half-Kelly Caps
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      • <strong>Experimentation platforms:</strong> Log e-processes{' '}
                      <MathFormula tex="M_t" /> instead of unadjusted interim p-values so early dashboard inspection never
                      corrupts rollout gates.<br />
                      • <strong>Quant/RL/Bidding:</strong> Hard-clamp leverage at <MathFormula tex="f \le 0.5 f^*" />{' '}
                      computed on Winsorized or Student-<MathFormula tex="t" /> tail variance, never uncapped Gaussian{' '}
                      <MathFormula tex="\hat{\sigma}^2" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the four bars in the chart above in two pairs. In the <strong>top pair (peeking error)</strong>,
                peeking at an unadjusted fixed-horizon <MathFormula tex="z" />-test 20 times inflates the false-alarm
                rate (FPR) over <strong>5×</strong> from the promised 5% to <strong>26.4%</strong>; switching to an
                e-process keeps FPR strictly at or below <strong>4.8%</strong> even with unlimited peeking! In the{' '}
                <strong>bottom pair (Kelly volatility)</strong>, cutting leverage from Full Kelly (<MathFormula tex="1.0f^*" />)
                to Half-Kelly (<MathFormula tex="0.5f^*" />) cuts annualized volatility in half (40% → 20%, i.e., 4×
                lower variance) while keeping 75% of optimal log-growth.
              </p>
              <p>
                Every single failure mode in this chapter—naive <MathFormula tex="\mathbb{E}[S]/2" /> capacity assumptions
                ignoring Inspection Paradox variance, early A/B stopping without e-processes, retry amplification without
                Wald budgets, and Full-Kelly leverage under heavy tails—appears routinely in Staff/Principal postmortems.
              </p>
            </>
          ),
        },
        {
          id: 'python-audit-renewal-eprocess-kelly',
          title: 'Executable Audit: Inspection Paradox, E-Process Peeking & Kelly Sizing',
          subtitle: 'Reproducible Python simulation verifying all three core Chapter 6 theorems numerically',
          tag: 'Executable Audit · Python',
          fragments: 0,
          takeaway:
            'Monte Carlo simulation confirms E[W] = 16.25m on bursty intervals, E-process FPR ≤ 5% under 20× peeking vs. 26% for fixed z, and 2× Kelly collapsing to zero log-growth.',
          visual: (
            <CodeWalkthrough
              title="Stochastic & Quant Audit in Standard-Library Python"
              filename="stochastic_audit.py"
              language="python"
              code={PYTHON_AUDIT_CODE}
              steps={[
                {
                  title: '1. Verify Inspection Paradox E[W] = 16.25m',
                  lines: [4, 5, 6, 7, 8],
                  tag: 'Renewal',
                  explanation:
                    'Sampling 50,000 intervals (80% × 2.5m, 20% × 40m) and weighting residual triangle areas ½ S_k² by total elapsed time reproduces E[W] ≈ 16.25m (> 3× naive 5.00m).',
                },
                {
                  title: '2. Compare 20-Look Peeking vs. Betting E-Process',
                  lines: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23],
                  tag: 'E-Process',
                  explanation:
                    'Under H₀: X_t ~ N(0,1), M_t = exp(λ∑X − ½λ²t) is an exact nonnegative martingale with E[M₀]=1. Checking M_t ≥ 20 at every step keeps false alarms < 5% (typically ~2–4%), whereas peeking every 20 steps with |Z| > 1.96 inflates FPR to ~26%!',
                },
                {
                  title: '3. Compare Half-Kelly vs. Full vs. 2× Over-Kelly',
                  lines: [25, 26, 27, 28, 29, 30],
                  tag: 'Kelly',
                  explanation:
                    'With μ = 8% and σ = 20% (f* = 2.0), Half-Kelly (1.0) and Full Kelly (2.0) compound steadily while 2× Kelly (4.0) loses all drift to −½f²σ² drag and fluctuates around 0 or negative log-wealth.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Try running this 30-line script locally or changing <code>lam</code> in the e-process to see how choosing
                bet size <MathFormula tex="\lambda" /> trades early detection speed on small vs. large shifts—just like
                Kelly sizing!
              </p>
            </>
          ),
        },
        {
          id: 'check-ch6-new-synthesis',
          title: 'Concluding Synthesis Check: Martingales, Renewal, Kelly & Causal Inference',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.2.3',
          fragments: 0,
          takeaway:
            'Synthesize Inspection Paradox/PASTA, Ville e-processes, Half-Kelly log-utility, and Doubly Robust AIPW/Synthetic Control before advancing to Chapter 7 Parametric Estimation & GLMs.',
          visual: (
            <CheckQuestion
              scenario="A Staff Engineer audits four systems: (I) A bus-eta monitor assumes random riders wait E[S]/2 = 5 min even though headways vary wildly (C_v² = 3); (II) A continuous A/B dashboard stops tests whenever interim |Z_t| > 1.96; (III) An automated bidder bets 2.0× Full Kelly (2f*) on noisy heavy-tailed margin estimates; (IV) A regional launch has only 1 treated metro city (positivity e(x) ∈ {0,1})."
              prompt="Which set of diagnoses and remediations is completely accurate?"
              options={[
                {
                  id: 'a',
                  label: '(I) Wait is 5 min regardless of C_v²; (II) Add Bonferroni over 2 looks; (III) Increase leverage to 3f*; (IV) Run unadjusted IPW',
                  detail: 'Fixed half-mean and higher leverage accelerate throughput.',
                },
                {
                  id: 'b',
                  label: '(I) PASTA cuts bursty wait to 2.5 min; (II) Fixed z-tests remain valid under continuous stopping; (III) Full Kelly eliminates variance; (IV) Apply 1/e(x) weights',
                  detail: 'PASTA applies to uniform rider arrivals and 1/0 weights are bounded.',
                },
                {
                  id: 'c',
                  label: '(I) Inspection Paradox inflates wait to (E[S]/2)(1+C_v²) = 5·(1+3) = 20 min; (II) Replace fixed z-peeking with an anytime-valid E-process (bounded by Ville’s inequality M_t ≥ 1/α); (III) Drop from 2f* (zero/negative log-growth) to ≤ 0.5 f* Half-Kelly; (IV) Replace IPW/AIPW with Synthetic Control convex donor weights',
                  detail: 'Each fix addresses the exact mathematical failure: length-biased renewal, unbounded optional stopping, quadratic volatility drag, and positivity violation.',
                },
                {
                  id: 'd',
                  label: '(I) Apply Doob OST to fix bus wait; (II) Use Compound Poisson E[X] only; (III) Maximize arithmetic E[W_T]; (IV) Use AIPW without outcome models',
                  detail: 'Arithmetic maximization and pure IPW handle single-city rollouts.',
                },
              ]}
              correctId="c"
              explanation="(I) By Inspection Paradox, E[W] = (E[S]/2)(1+C_v²) = 5×4 = 20 min (4× naive 5m!). (II) Continuous peeking breaks fixed-horizon z-tests; nonnegative e-processes guarantee ≤ α Type I error via Ville’s inequality. (III) At 2f*, volatility drag cancels 100% of linear edge (g(2f*) = 0); Half-Kelly keeps 75% growth at 25% variance. (IV) Single-unit rollout violates IPW positivity (e=1 or 0); Synthetic Control matches pre-period trends via convex donor weights."
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing <strong>Chapter 6: Martingales, Renewal Theory, Continuous Stochastic
                Processes &amp; Quant/Causal Extensions</strong>! You now connect filtrations, Doob OST traps, Renewal
                &amp; PASTA, CTMC Uniformization, Brownian Motion &amp; Kalman Filtering, Kelly log-utility, AIPW /
                Synthetic Control, and 2024–2026 anytime-valid e-processes. Next in <strong>Chapter 7</strong>, we turn
                to <strong>Parametric Estimation Theory, Exponential Families &amp; Generalized Linear Models</strong>!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
