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
import { SsmMambaRecurrenceLab } from './labs/SsmMambaRecurrenceLab';

const S4_ZOH_DUAL_CODE = `def s4_diagonal_dual(u, lam, b, c, delta):
    # u: (L,) real input; lam, b, c: (N,) complex diagonal SSM poles
    # 1. Exact Zero-Order Hold (ZOH) discretization
    a_bar = np.exp(delta * lam)                  # |a_bar| < 1 iff Re(lam) < 0
    b_bar = ((a_bar - 1.0) / lam) * b            # exact ZOH integral

    # 2. Recurrent Mode (O(L * N) total, O(1) per token at inference)
    L = len(u)
    x = np.zeros_like(lam, dtype=np.complex128)
    y_rec = np.zeros(L)
    for k in range(L):
        x = a_bar * x + b_bar * u[k]             # elementwise! no N x N matmul
        y_rec[k] = np.real(np.sum(c * x))

    # 3. Convolutional Mode (O(L log L) parallel training via FFT)
    powers = a_bar[:, None] ** np.arange(L)[None, :]  # (N, L) Vandermonde
    K_bar = np.real(np.sum((c * b_bar)[:, None] * powers, axis=0))
    y_conv = np.fft.irfft(np.fft.rfft(K_bar, n=2*L) * np.fft.rfft(u, n=2*L))[:L]
    return y_rec, y_conv  # identical to floating-point precision!`;

function SsmDualViewSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Continuous LTI State Space Model discretized into equivalent Recurrent O(1) per-token mode and Convolutional O(L log L) FFT training mode"
    >
      <defs>
        <marker id="dl05-s4-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="dl05-s4-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="dl05-s4-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Top Continuous Box */}
      <rect x="210" y="10" width="400" height="58" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="410" y="31" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Continuous-Time LTI State Space ODE
      </text>
      <text x="410" y="51" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ẋ(t) = A x(t) + B u(t)     |     y(t) = C x(t)
      </text>

      {/* Branch arrows */}
      <line x1="310" y1="68" x2="210" y2="104" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#dl05-s4-ok)" />
      <text x="234" y="88" textAnchor="end" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        ZOH (Δ)
      </text>

      <line x1="510" y1="68" x2="610" y2="104" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#dl05-s4-teal)" />
      <text x="586" y="88" textAnchor="start" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--teal)">
        Unroll LTI
      </text>

      {/* Bottom Left: Recurrent Inference View */}
      <rect x="14" y="108" width="380" height="84" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="30" y="129" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        A. Recurrent View (Autoregressive Inference)
      </text>
      <text x="30" y="149" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x_k = Ā x_(k−1) + B̄ u_k ,   y_k = C x_k
      </text>
      <text x="30" y="171" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        O(1) compute &amp; O(N) memory per generated token!
      </text>

      {/* Equivalence double badge */}
      <line x1="396" y1="150" x2="424" y2="150" stroke="var(--accent)" strokeWidth="2" />
      <text x="410" y="143" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">≡</text>

      {/* Bottom Right: Convolutional Training View */}
      <rect x="426" y="108" width="380" height="84" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="442" y="129" fontSize="9.8" fontWeight="700" fill="var(--teal)">
        B. Convolutional View (Parallel Training)
      </text>
      <text x="442" y="149" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        K̄ = (CB̄, CĀB̄, …, CĀ^(L−1)B̄),   y = K̄ * u
      </text>
      <text x="442" y="171" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        O(L log L) parallel FFT across entire sequence L!
      </text>
    </svg>
  );
}

function S4VsMambaSelectionSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Static LTI S4 parameters compared against Mamba input-dependent selection of Delta_t, B_t, and C_t"
    >
      {/* Left: Static S4 */}
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="30" y="31" fontSize="10" fontWeight="700" fill="var(--text)">
        A. S4 (Time-Invariant LTI: Fixed Δ, B, C)
      </text>

      <rect x="32" y="48" width="350" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="67" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        (Ā, B̄, C) identical for every token x_t
      </text>
      <text x="207" y="83" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Weights depend only on relative lag (t − s), NOT token content
      </text>

      <rect x="32" y="106" width="350" height="70" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="46" y="126" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Fails Selective Copying &amp; Induction Heads:
      </text>
      <text x="46" y="144" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Cannot ignore filler tokens “um… uh…” or gate-reset
      </text>
      <text x="46" y="160" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        state selectively when a key trigger token arrives.
      </text>

      {/* Right: Mamba Selective */}
      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="436" y="31" fontSize="10" fontWeight="700" fill="var(--ok)">
        B. Mamba / Mamba-2 (Input-Dependent Selection)
      </text>

      <rect x="438" y="48" width="350" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="67" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Δ_t = softplus(W_Δ x_t),  B_t = W_B x_t,  C_t = W_C x_t
      </text>
      <text x="613" y="83" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Ā_t = exp(Δ_t A) varies per token (breaks FFT → uses Parallel Scan)
      </text>

      <rect x="438" y="106" width="168" height="70" rx="7" fill="var(--bg-subtle)" stroke="var(--accent-border)" />
      <text x="522" y="126" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Δ_t → ∞ (Select)
      </text>
      <text x="522" y="144" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Ā_t → 0, B̄_t ≈ 1/A·…
      </text>
      <text x="522" y="160" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Resets state &amp; writes x_t
      </text>

      <rect x="620" y="106" width="168" height="70" rx="7" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
      <text x="704" y="126" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Δ_t → 0 (Ignore)
      </text>
      <text x="704" y="144" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Ā_t → I, B̄_t → 0
      </text>
      <text x="704" y="160" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Freezes memory over noise
      </text>
    </svg>
  );
}

function LinearAttentionVsDeltaNetSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Linear Attention additive memory, Mamba-2 scalar decay, and Gated DeltaNet or RWKV-7 rank-1 erasure"
    >
      {/* Card 1: Linear Attention */}
      <rect x="14" y="12" width="252" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="33" fontSize="9.6" fontWeight="700" fill="var(--text)">
        1. Linear Attention (2020)
      </text>
      <rect x="28" y="48" width="224" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="140" y="74" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        S_t = S_(t−1) + v_t k_tᵀ
      </text>
      <text x="28" y="116" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • No decay (α = 1)
      </text>
      <text x="28" y="136" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        • Unbounded collisions when
      </text>
      <text x="28" y="152" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">
          many keys overlap in ℝ^d!
      </text>

      {/* Card 2: Mamba-2 / GLA */}
      <rect x="284" y="12" width="252" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="298" y="33" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        2. Mamba-2 / GLA / RWKV-6
      </text>
      <rect x="298" y="48" width="224" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="410" y="74" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        S_t = α_t S_(t−1) + v_t k_tᵀ
      </text>
      <text x="298" y="116" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Uniform/diag decay α_t ∈ (0,1]
      </text>
      <text x="298" y="136" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--warn)">
        • Forgetting α_t &lt; 1 erases ALL
      </text>
      <text x="298" y="152" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--warn)">
          keys uniformly, not selectively.
      </text>

      {/* Card 3: Gated DeltaNet / RWKV-7 / TTT */}
      <rect x="554" y="12" width="252" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="568" y="33" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        3. Gated DeltaNet / RWKV-7 / TTT
      </text>
      <rect x="568" y="48" width="224" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="680" y="67" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        S_t = α_t S_(t−1)(I − β_t k_t k_tᵀ)
      </text>
      <text x="680" y="83" textAnchor="middle" fontSize="7.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        + β_t v_t k_tᵀ
      </text>
      <text x="568" y="116" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        • Targeted key-specific erasure!
      </text>
      <text x="568" y="136" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        • 1-step online SGD on
      </text>
      <text x="568" y="152" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">
          ½‖S k_t − v_t‖₂² (TTT-Linear)
      </text>
    </svg>
  );
}

export const ssmsHippoMambaAndLinearSequenceTopic: Topic = {
  id: 'dl-05-ssms-hippo-mamba-linear-seq',
  number: '5.2',
  title: 'State Space Models (HiPPO, S4, Mamba-2) & Linear-Time Sequence Models',
  summary:
    'Continuous-time LTI state spaces, HiPPO polynomial memory projections, S4/S4D diagonalization, Mamba-2 Structured State Space Duality (SSD), and modern associative-update recurrences (RWKV, Gated DeltaNet, TTT).',
  status: 'ready',
  sections: [
    {
      id: 'dl-05-04-hippo-s4-diagonal-lti',
      number: '5.2.1',
      title: 'Continuous LTI State Spaces, HiPPO Polynomial Projection & S4',
      depth: 'mechanism',
      summary:
        'How linear continuous-time ODEs discretized via Zero-Order Hold unlock a recurrent–convolutional duality, why HiPPO Legendre projection cures forgetting, and how S4/S4D diagonalizes A.',
      prerequisites: [
        'Section 5.1.3 (Recurrence–Attention Paradox)',
        'Self-contained warmup on matrix exponentials and complex diagonalization included below',
      ],
      terms: [
        'Linear Time-Invariant (LTI) SSM',
        'Zero-Order Hold (ZOH) Discretization',
        'HiPPO (High-Order Polynomial Projection)',
        'Normal Plus Low-Rank (NPLR)',
        'S4 / S4D Diagonal State Spaces',
      ],
      slides: [
        {
          id: 'lti-ssm-dual-view-intuition',
          title: 'First-Principles Intuition: Continuous State Spaces & the Conv–Recurrent Dual',
          subtitle: 'Stage 1 · One linear dynamical system acting as an O(L log L) convolution at train time and O(1) RNN at inference',
          tag: 'Concept · State Spaces',
          fragments: 2,
          takeaway:
            'Because a Linear Time-Invariant (LTI) SSM removes hidden-state nonlinearities, it unrolls identically into either an O(1)-per-step recurrence or a parallel O(L log L) FFT convolution.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SsmDualViewSvg />
              <div className="panel-box" style={{ borderColor: 'var(--purple-border)', padding: '0.55rem 0.85rem' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                  Self-Contained Warmup: Matrix Exponentials &amp; Complex Diagonalization
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  An <strong>LTI (Linear Time-Invariant)</strong> state space model has <em>no</em> nonlinearity inside
                  the time loop (linear) and uses the <em>same</em> matrices <MathFormula tex="(A, B, C)" /> at every
                  step (time-invariant). The <strong>matrix exponential</strong> is defined by its power series{' '}
                  <MathFormula tex="\exp(M) := \sum_{k=0}^{\infty} M^k / k!" />. When <MathFormula tex="A" /> admits a{' '}
                  <strong>complex diagonalization</strong> <MathFormula tex="A = V \Lambda V^{-1}" /> with{' '}
                  <MathFormula tex="\Lambda = \operatorname{diag}(\lambda_1, \dots, \lambda_N) \in \mathbb{C}^{N \times N}" />,
                  all powers satisfy <MathFormula tex="A^k = V \Lambda^k V^{-1}" />, so{' '}
                  <MathFormula tex="\exp(\Delta A) = V \operatorname{diag}(e^{\Delta \lambda_1}, \dots, e^{\Delta \lambda_N}) V^{-1}" />
                  —and by Euler’s formula,{' '}
                  <MathFormula tex="e^{\Delta(\sigma + i\omega)} = e^{\Delta \sigma}(\cos\Delta\omega + i\sin\Delta\omega)" />.
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Zero-Order Hold (ZOH) Step Discretization
                    </div>
                    <MathFormula
                      tex="\bar{A} = \exp(\Delta A), \qquad \bar{B} = (\Delta A)^{-1}(\exp(\Delta A) - I)\Delta B"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>ZOH</strong> treats the continuous input <MathFormula tex="u(t)" /> as piecewise constant
                      across each step interval <MathFormula tex="[k\Delta, (k+1)\Delta)" /> of width{' '}
                      <MathFormula tex="\Delta > 0" />, letting us integrate the ODE analytically into exact discrete
                      matrices <MathFormula tex="(\bar{A}, \bar{B})" />.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      Hand-Traceable 1D Example (A = −1, B = 1, C = 1, Δ = ln 2)
                    </div>
                    <div className="kv-list mono" style={{ fontSize: '0.77rem' }}>
                      <div className="kv-row">
                        <span>Discrete poles:</span>
                        <span>Ā = e^(−ln 2) = 0.50, B̄ = 0.50</span>
                      </div>
                      <div className="kv-row">
                        <span>Kernel K̄ = (CB̄, CĀB̄, …):</span>
                        <span>[0.50, 0.25, 0.125, …]</span>
                      </div>
                      <div className="kv-row">
                        <span>Input u = [1, 2, 0]:</span>
                        <span>Rec: x=[0.5, 1.25, 0.625] ≡ K̄*u!</span>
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
                Start at the top box of the diagram: the continuous-time ODE{' '}
                <MathFormula tex="\dot{x}(t) = Ax(t) + Bu(t), \; y(t) = Cx(t)" /> has no sigmoid or{' '}
                <MathFormula tex="\tanh" /> inside the time loop (we put nonlinearities <em>between</em> SSM layers
                instead). If matrix exponentials or complex diagonalization feel rusty, read the purple warmup strip
                right below the diagram—it gives the complete definition in three lines: expanding{' '}
                <MathFormula tex="e^M = \sum M^k / k!" /> turns diagonalized matrices into independent scalar
                exponentials <MathFormula tex="e^{\Delta \lambda_n}" />.
              </p>
              <p>
                Now follow both branches leaving the top box. Discretizing with ZOH (holding input constant over each
                step <MathFormula tex="\Delta" />) gives Panel A, the recurrent view used at inference time—just{' '}
                <MathFormula tex="O(1)" /> compute per new token! Unrolling that exact same linear recurrence gives
                Panel B, a fixed causal convolution kernel <MathFormula tex="\bar{K}" /> applied via FFT in{' '}
                <MathFormula tex="O(L \log L)" /> parallel time during training. Verify the green 1D example by hand:{' '}
                <MathFormula tex="0.5\cdot 1 = 0.5" />, <MathFormula tex="0.5\cdot 0.5 + 0.5\cdot 2 = 1.25" />, and{' '}
                <MathFormula tex="0.5\cdot 1.25 = 0.625" />—matching <MathFormula tex="\bar{K} * u" /> identically.
              </p>
            </>
          ),
        },
        {
          id: 'hippo-and-s4-diagonalization',
          title: 'Formal Theory: HiPPO Optimal Polynomial Projection & S4 / S4D Diagonalization',
          subtitle: 'Stage 2 · Why random A forgets, how HiPPO-LegS compresses continuous history, and NPLR → S4D',
          tag: 'Theory · HiPPO & S4',
          fragments: 1,
          takeaway:
            'HiPPO projects the continuous input u(≤ t) onto orthogonal Legendre polynomials, yielding an exact structured matrix A whose Normal-Plus-Low-Rank (or diagonal S4D) form runs in Õ(L + N).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="From HiPPO Function Approximation to S4 & S4D"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Online Polynomial Projection Objective (Gu et al., NeurIPS 2020)',
                    tex: 'c(t) = \\arg\\min_{g \\in \\operatorname{span}\\{P_0,\\dots,P_{N-1}\\}} \\int_0^t \\left(u(s) - g(s)\\right)^2 \\omega(t, s)\\, ds',
                    note: 'Instead of ad-hoc weights, state vector c(t) ∈ ℝ^N stores optimal coefficients approximating the entire history u([0, t]) in a Legendre basis.',
                  },
                  {
                    label: 'Closed-Form HiPPO-LegS ODE (Uniform Measure ω(t,s) = 1/t)',
                    tex: '\\dot{c}(t) = -\\frac{1}{t} A c(t) + \\frac{1}{t} B u(t), \\quad A_{nk} = \\begin{cases} (2n+1)^{1/2}(2k+1)^{1/2} & n > k \\\\ n + 1 & n = k \\\\ 0 & n < k \\end{cases}, \\; B_n = (2n+1)^{1/2}',
                    note: 'A is lower-triangular with negative real parts (−A) once converted to LTI form; it mathematically preserves polynomial moments across 10,000+ steps!',
                  },
                  {
                    label: 'S4 NPLR Decomposition (Gu et al., ICLR 2022)',
                    tex: '-A^{\\text{LegS}} = V \\Lambda V^* - P Q^T \\quad (\\text{Normal Plus Low-Rank, } \\Lambda \\in \\mathbb{C}^{N \\times N})',
                    note: 'Because A is non-normal (high condition number if naively diagonalized), S4 writes it as unitary-diagonal minus rank-1, evaluating the kernel via Woodbury + Cauchy kernel.',
                  },
                  {
                    label: 'S4D / DSS Simplification (Gu et al., NeurIPS 2022)',
                    tex: 'A = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_N), \\qquad \\lambda_n = -\\tfrac{1}{2} + i \\pi n \\quad (\\text{S4D-Lin})',
                    note: 'Dropping the low-rank P Qᵀ term and initializing eigenvalues directly along Re(λ) = −½ matches full S4 with purely elementwise complex arithmetic!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Left Half-Plane Stability Criterion">
                  Under ZOH discretization <MathFormula tex="\bar{a}_n = e^{\Delta \lambda_n}" />, the discrete pole
                  magnitude is <MathFormula tex="|\bar{a}_n| = e^{\Delta \operatorname{Re}(\lambda_n)}" />. Ensuring{' '}
                  <MathFormula tex="\operatorname{Re}(\lambda_n) < 0" /> (via parameterization{' '}
                  <MathFormula tex="\operatorname{Re}(\lambda_n) = -\exp(a_{\text{log}})" />) guarantees{' '}
                  <MathFormula tex="|\bar{a}_n| < 1" /> for all step sizes <MathFormula tex="\Delta > 0" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Work through the four derivation steps to see how random transition matrices were replaced by structured
                math. In Step 1, <strong>HiPPO (High-Order Polynomial Projection Operator)</strong> asks a principled
                question: if a finite vector <MathFormula tex="c(t) \in \mathbb{R}^N" /> must remember a continuous input
                curve <MathFormula tex="u(s)" /> over <MathFormula tex="[0, t]" />, store the coefficients of the
                best-fitting orthogonal <strong>Legendre polynomial</strong> approximation! Step 2 writes the exact
                lower-triangular ODE that keeps those coefficients updated as new inputs arrive.
              </p>
              <p>
                Step 3 introduces <strong>S4 (Structured State Space)</strong>: because the HiPPO matrix is non-normal,
                S4 writes it as <strong>NPLR (Normal Plus Low-Rank)</strong> so kernel computation remains numerically
                stable. Step 4 shows the surprising simplification in <strong>S4D (Diagonal S4)</strong>: dropping the
                low-rank term and spacing complex eigenvalues along <MathFormula tex="\operatorname{Re}(\lambda) = -\tfrac{1}{2}" />{' '}
                matches full S4 with simple elementwise math! Note the green callout: keeping{' '}
                <MathFormula tex="\operatorname{Re}(\lambda_n) < 0" /> via <MathFormula tex="-\exp(a_{\text{log}})" />{' '}
                guarantees every discrete pole sits strictly inside the unit circle (<MathFormula tex="|\bar{a}_n| < 1" />).
              </p>
            </>
          ),
          references: [
            {
              label: 'HiPPO: Recurrent Memory with Optimal Polynomial Projections',
              authors: 'A. Gu, T. Dao, S. Ermon, A. Rudra & C. Ré',
              venue: 'NeurIPS',
              year: 2020,
            },
            {
              label: 'Efficiently Modeling Long Sequences with Structured State Spaces (S4)',
              authors: 'A. Gu, K. Goel & C. Ré',
              venue: 'ICLR',
              year: 2022,
            },
            {
              label: 'On the Parameterization and Initialization of Diagonal State Space Models (S4D)',
              authors: 'A. Gu, K. Goel, A. Gupta & C. Ré',
              venue: 'NeurIPS',
              year: 2022,
            },
          ],
        },
        {
          id: 's4d-code-walkthrough',
          title: 'Core Mechanism: Diagonal S4D Recurrent & FFT Convolutional Dual',
          subtitle: 'Stage 3 · Exact ZOH scalar formulas, Vandermonde kernel, and FFT equivalence',
          tag: 'Internals · S4D Algorithm',
          fragments: 1,
          takeaway:
            'Diagonalizing A collapses the O(N²) state-transition matmul to O(N) elementwise complex products, letting S4D compute L-step convolutions via FFT in O(L log L).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Diagonal S4D: Exact Recurrent vs. FFT Convolutional Equivalence"
                filename="s4d_dual.py"
                language="python"
                code={S4_ZOH_DUAL_CODE}
                steps={[
                  {
                    title: 'Diagonal ZOH Discretization',
                    lines: [4, 5],
                    tag: 'ZOH Poles',
                    explanation:
                      'Since A = diag(lam) is diagonal, exp(delta * A) and (exp(delta*A) - I)/lam reduce to O(N) elementwise complex operations.',
                  },
                  {
                    title: 'O(1)/Token Recurrent Evaluation',
                    lines: [8, 9, 10, 11, 12],
                    tag: 'Inference',
                    explanation:
                      'Maintains state x of shape (N,) complex128. Each token updates x = a_bar * x + b_bar * u[k] and projects to real output Re(sum(c * x)).',
                  },
                  {
                    title: 'Vandermonde Kernel Construction',
                    lines: [15, 16],
                    tag: 'Kernel',
                    explanation:
                      'Powers a_bar^0 … a_bar^(L-1) form an (N, L) Vandermonde matrix (columns of geometric progressions); summing weighted by c * b_bar yields the length-L impulse kernel K_bar.',
                  },
                  {
                    title: 'Zero-Padded Circular FFT Convolution',
                    lines: [17],
                    tag: 'Training',
                    explanation:
                      'FFT (Fast Fourier Transform) converts convolution into frequency-domain pointwise multiplication. Padding to 2*L prevents wrap-around aliasing so linear causal convolution K_bar * u matches y_rec identically.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Multi-Channel Architecture (SISO per Feature Channel)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    In an S4/Mamba layer of width <MathFormula tex="D" />, each of the <MathFormula tex="D" /> channels
                    runs an independent 1D SSM with state size <MathFormula tex="N" /> (total state{' '}
                    <MathFormula tex="D \times N" />), while pointwise <MathFormula tex="1 \times 1" /> linear layers
                    (plus GLU/SwiGLU) mix information across the <MathFormula tex="D" /> channels!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the Python function from top to bottom and verify that both modes compute the exact same output
                vector. Lines 4–5 run ZOH discretization elementwise across the <MathFormula tex="N" /> complex diagonal
                poles <code>lam</code>—no matrix inverse or matrix exponential kernel needed! Lines 8–12 run the
                recurrent inference loop, maintaining a single complex state vector <code>x</code> of length{' '}
                <MathFormula tex="N" /> and taking the real part of the readout <code>c * x</code>.
              </p>
              <p>
                Lines 15–17 run the parallel training dual. First, we form the <MathFormula tex="(N, L)" /> geometric
                progression (Vandermonde matrix) of powers <MathFormula tex="\bar{a}^0, \dots, \bar{a}^{L-1}" /> and
                collapse across the <MathFormula tex="N" /> modes to get the length-<MathFormula tex="L" /> impulse
                kernel <code>K_bar</code>. Notice the crucial detail on line 17: we zero-pad the FFT to length{' '}
                <code>2*L</code>! Without that padding, a discrete Fourier transform wraps around circularly, leaking
                late tokens from <MathFormula tex="t = L-1" /> into <MathFormula tex="t = 0" /> and breaking causality.
              </p>
            </>
          ),
        },
        {
          id: 'lti-expressivity-bottleneck',
          title: 'Deep Trade-Offs: Why LTI Models Fail Content-Based Selection & Copying',
          subtitle: 'Stage 4 · The fundamental ceiling of time-invariant convolutions on language modeling',
          tag: 'Trade-Offs · LTI Bottleneck',
          fragments: 2,
          takeaway:
            'Because an LTI kernel K̄_{t−s} depends only on distance t−s and never on token content x_s, S4 cannot selectively ignore filler tokens or implement induction heads cleanly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <S4VsMambaSelectionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Pathology 1: Selective Copying Task
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Given sparse signal tokens interleaved with random-length gaps of filler noise, an LTI filter
                      only knows fixed positional offsets <MathFormula tex="t - s" />. It cannot tell whether token{' '}
                      <MathFormula tex="s" /> is a key signal or filler, smearing targets once gap lengths vary.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Pathology 2: Induction Heads &amp; In-Context Recall
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In <code className="mono">“... [Harry] [Potter] ... [Harry] → ?”</code>, predicting{' '}
                      <code className="mono">[Potter]</code> requires content-dependent key matching at arbitrary
                      distance—something an LTI matrix <MathFormula tex="(B, C)" /> fixed across all tokens struggles
                      to express without blowing up channel width <MathFormula tex="D" />.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Contrast Panel A (S4) and Panel B (Mamba) in the diagram above. In Panel A, the discrete matrices{' '}
                <MathFormula tex="(\bar{A}, \bar{B}, C)" /> never change from token to token: filler words like
                “um” and rare entity tokens receive the exact same decay and write strength. Look at the two failure
                cards underneath: in <strong>Selective Copying</strong>, variable-length gaps of filler noise smear the
                signal because the filter only knows distance <MathFormula tex="t - s" />; in{' '}
                <strong>Induction Heads</strong>, repeating the value after a repeated trigger token requires
                content-based key matching.
              </p>
              <p>
                Now look at Panel B, which previews our next section (Mamba): making{' '}
                <MathFormula tex="(\Delta_t, B_t, C_t)" /> depend linearly on the current token{' '}
                <MathFormula tex="\mathbf{x}_t" /> breaks the fixed convolution assumption—so we lose FFT—but unlocks
                content-aware gating! Large <MathFormula tex="\Delta_t" /> resets memory to write an important token;
                tiny <MathFormula tex="\Delta_t \to 0" /> freezes the state completely while filler noise passes by.
              </p>
            </>
          ),
        },
        {
          id: 'check-hippo-s4-lti',
          title: 'Diagnostic Check: HiPPO, ZOH Stability & LTI Limitations',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'S4 guarantees discrete pole stability via Re(λ_n) < 0 so |exp(Δλ_n)| < 1, and trains in O(L log L) via FFT—but LTI invariance prevents content-selective gating.',
          visual: (
            <CheckQuestion
              scenario="An engineer builds a diagonal S4D layer with complex pole λ_1 = −0.5 + i·4.0 and ZOH discretization step Δ = 0.6. They try to train it on a Selective Copying benchmark where relevant tokens appear at random offsets."
              prompt="What is the discrete pole magnitude |ā_1|, and why does this S4D layer struggle on variable-gap Selective Copying?"
              options={[
                {
                  id: 'a',
                  label: '|ā_1| = exp(2.4) ≈ 11.0 (unstable); complex diagonalization breaks FFT kernel evaluation.',
                  detail: 'Only the real part −0.5 determines magnitude: |exp(0.6·(−0.5 + 4i))| = exp(−0.3), not exp(0.6·4).',
                },
                {
                  id: 'b',
                  label: '|ā_1| = 0.60 (stable); S4D fails because ZOH discretization is nonlinear in token input u_k.',
                  detail: 'ZOH yields a purely linear recurrence x_k = ā x_{k−1} + b̄ u_k; the bottleneck is time-invariance, not nonlinearity.',
                },
                {
                  id: 'c',
                  label: '|ā_1| = exp(−0.3) ≈ 0.741 (stable); S4D fails because recurrent inference costs O(L²) per step.',
                  detail: 'Recurrent inference in diagonal S4D costs O(N) = O(1) in L per token, not O(L²).',
                },
                {
                  id: 'd',
                  label: '|ā_1| = exp(−0.3) ≈ 0.741 (stable); fixed LTI (Ā, B̄, C) cannot gate out variable filler gaps.',
                  detail: 'Correct: |exp(Δ(σ + iω))| = exp(Δσ) = exp(−0.3) ≈ 0.741 < 1, while fixed LTI parameters treat filler and target tokens identically.',
                },
              ]}
              correctId="d"
              explanation="For complex λ = σ + iω, |exp(Δλ)| = exp(Δ·Re(λ)) = exp(0.6 × (−0.5)) = exp(−0.3) ≈ 0.741 < 1 (strictly stable). However, because S4D is Linear Time-Invariant, its convolution kernel K̄_{t−s} depends only on lag t−s and cannot modulate Δ_t or B_t based on token identity."
            />
          ),
          notes: (
            <>
              <p>
                Use Euler’s formula to separate magnitude from rotation: only the real part{' '}
                <MathFormula tex="\operatorname{Re}(\lambda_1)" /> determines <MathFormula tex="|\bar{a}_1|" />, while
                time-invariance explains what fails on variable-length filler gaps.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-05-05-mamba-ssd',
      number: '5.2.2',
      title: 'Mamba & Mamba-2 (Structured State Space Duality — SSD)',
      depth: 'sota',
      summary:
        'Making (Δ_t, B_t, C_t) input-dependent via selective parallel scans, then proving Mamba-2’s Structured State Space Duality (SSD) theorem linking SSM recurrences to semiseparable masked matrix multiplications.',
      prerequisites: ['Section 5.2.1 (S4 & LTI Limits)'],
      terms: [
        'Selective State Space (Mamba)',
        'Associative Parallel Scan',
        'Structured State Space Duality (SSD)',
        '1-Semiseparable Matrix L',
        'Hybrid Mamba–Transformer',
      ],
      slides: [
        {
          id: 'mamba-selection-mechanism',
          title: 'Core Mechanism: Input-Dependent Selection (Δ_t, B_t, C_t) & Parallel Scan',
          subtitle: 'Stage 1 & 3 · Breaking time-invariance without losing O(T) scan complexity',
          tag: 'Mechanism · Mamba-1',
          fragments: 2,
          takeaway:
            'Mamba makes Δ_t, B_t, C_t linear functions of x_t (with softplus on Δ_t); although FFT no longer applies, linear associativity lets a parallel prefix scan compute all T states in O(log T) span.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Mamba Selective Parameterization (Gu &amp; Dao, 2023)
                    </div>
                    <MathFormula
                      tex="\begin{aligned} B_t &= W_B \mathbf{x}_t \in \mathbb{R}^{N}, \quad C_t = W_C \mathbf{x}_t \in \mathbb{R}^{N} \\ \Delta_t &= \operatorname{softplus}\!\left(W_\Delta^{\text{up}} W_\Delta^{\text{down}} \mathbf{x}_t + \mathbf{b}_\Delta\right) \in \mathbb{R}_{>0}^{D} \\ \bar{A}_t &= \exp(\Delta_t \odot A), \quad \bar{B}_t \approx \Delta_t \odot B_t \end{aligned}"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Here <MathFormula tex="\operatorname{softplus}(z) := \ln(1 + e^z) > 0" /> is a smooth positive
                      activation ensuring <MathFormula tex="\Delta_t > 0" />. Matrix{' '}
                      <MathFormula tex="A \in \mathbb{R}_{<0}^{D \times N}" /> stays input-independent (parameterized as{' '}
                      <MathFormula tex="-\exp(A_{\log})" />), while <MathFormula tex="\Delta_t" /> acts like a continuous
                      learnable forget/write gate across all <MathFormula tex="N" /> modes!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Associative Parallel Prefix Scan
                    </div>
                    <MathFormula
                      tex="(\bar{A}_2, \mathbf{b}_2) \bullet (\bar{A}_1, \mathbf{b}_1) := \left(\bar{A}_2 \bar{A}_1,\; \bar{A}_2 \mathbf{b}_1 + \mathbf{b}_2\right)"
                      display
                    />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="h_t = \bar{A}_t h_{t-1} + \mathbf{b}_t" /> (with{' '}
                      <MathFormula tex="\mathbf{b}_t = \bar{B}_t x_t" />) is <em>linear</em> in{' '}
                      <MathFormula tex="h_{t-1}" />, pair composition <MathFormula tex="\bullet" /> is strictly
                      associative! Blelloch’s parallel scan runs in <MathFormula tex="O(T)" /> work and{' '}
                      <MathFormula tex="O(\log T)" /> parallel span.
                    </div>
                  </div>
                </Fragment>
              </div>
              <Callout kind="invariant" title="Hardware-Friendly Gating Without Materializing 4D Tensor (B, L, D, N)">
                Mamba’s state tensor has total size <MathFormula tex="(B, L, D, N)" /> if materialized naively in{' '}
                <strong>HBM</strong> (large off-chip GPU High-Bandwidth Memory). Keeping{' '}
                <MathFormula tex="(\bar{A}_t, \bar{B}_t)" /> fused inside the associative scan reduces HBM traffic to{' '}
                <MathFormula tex="O(B L D)" /> while holding the <MathFormula tex="N" />-dimensional state inside fast
                on-chip <strong>SRAM</strong>.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the left card first: Mamba-1 projects the token <MathFormula tex="\mathbf{x}_t" /> into three
                input-dependent signals—write map <MathFormula tex="B_t" />, read map <MathFormula tex="C_t" />, and
                positive step size <MathFormula tex="\Delta_t" /> (using <MathFormula tex="\operatorname{softplus}" />{' '}
                so <MathFormula tex="\Delta_t > 0" />). Notice the exact analogy to LSTM/GRU gating: when{' '}
                <MathFormula tex="\Delta_t \to 0" />, <MathFormula tex="\bar{A}_t = e^{\Delta_t A} \to 1" /> (retain)
                and <MathFormula tex="\bar{B}_t \to 0" /> (ignore). When <MathFormula tex="\Delta_t" /> is large, old
                memory decays rapidly and the new token writes strongly.
              </p>
              <p>
                Even though time-varying <MathFormula tex="\bar{A}_t" /> breaks FFT convolution, the right card shows
                how Mamba stays fast during training: composing two affine transitions{' '}
                <MathFormula tex="(\bar{A}_2, \mathbf{b}_2) \bullet (\bar{A}_1, \mathbf{b}_1)" /> is strictly
                associative, so a parallel prefix scan (Blelloch scan) computes all <MathFormula tex="T" /> hidden states
                in <MathFormula tex="O(T)" /> work and <MathFormula tex="O(\log T)" /> parallel depth. Fusing the scan
                in fast on-chip SRAM avoids writing the massive 4D <MathFormula tex="(B, L, D, N)" /> tensor out to HBM.
              </p>
            </>
          ),
          references: [
            {
              label: 'Mamba: Linear-Time Sequence Modeling with Selective State Spaces',
              authors: 'A. Gu & T. Dao',
              venue: 'COLM (arXiv:2312.00752)',
              year: 2024,
            },
          ],
        },
        {
          id: 'mamba2-ssd-duality-derivation',
          title: 'Formal Theory: Mamba-2 & Structured State Space Duality (SSD)',
          subtitle: 'Stage 2 · Dao & Gu (ICML 2024): Proving SSM recurrence ≡ 1-semiseparable masked matmul (L ⊙ CBᵀ)X',
          tag: 'Theory · Mamba-2 SSD',
          fragments: 1,
          takeaway:
            'Restricting A_t to a scalar-times-identity a_t I per head turns Mamba-2 into a 1-semiseparable matrix M = L ⊙ (CBᵀ), uniting SSMs with causal linear attention and Tensor-Core GEMMs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Proof of the Structured State Space Duality (SSD) Theorem"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Scalar-Identity SSM Recurrence (Per Head, State h_t ∈ ℝ^(N×P))',
                    tex: 'h_t = a_t h_{t-1} + B_t x_t^T, \\qquad y_t = C_t^T h_t \\qquad (a_t \\in (0, 1],\\; B_t, C_t \\in \\mathbb{R}^N,\\; x_t \\in \\mathbb{R}^P)',
                    note: 'Mamba-2 simplifies Mamba-1’s D×N distinct decays A to one scalar decay a_t per head, enabling larger state dimension N = 64–256.',
                  },
                  {
                    label: 'Unrolling the Recurrence From t = 0 to j',
                    tex: 'h_j = \\sum_{i=0}^{j} \\left( \\prod_{k=i+1}^{j} a_k \\right) B_i x_i^T \\implies y_j = \\sum_{i=0}^{j} C_j^T \\left( \\prod_{k=i+1}^{j} a_k \\right) B_i x_i^T',
                    note: 'Notice the scalar product ∏_{k=i+1}^j a_k factors completely outside the inner product C_jᵀ B_i!',
                  },
                  {
                    label: 'Dual Semiseparable Matrix Factorization',
                    tex: 'Y = M X = \\left( L \\odot (C B^T) \\right) X, \\qquad L_{ji} = \\begin{cases} \\prod_{k=i+1}^{j} a_k & j > i \\\\ 1 & j = i \\\\ 0 & j < i \\end{cases}',
                    note: 'L is a causal 1-semiseparable matrix—meaning every lower-triangular entry factors as a cumulative scalar product ∏ a_k (so off-diagonal blocks have rank 1!). Setting a_k ≡ 1 recovers Causal Linear Attention (L_causal ⊙ QKᵀ)V with Q=C, K=B, V=X.',
                  },
                  {
                    label: 'Chunked Block-Matrix Algorithm (Tensor-Core Acceleration)',
                    tex: 'Y_{\\text{chunk } c} = \\underbrace{\\left(L_{[c]} \\odot C_{[c]} B_{[c]}^T\\right) X_{[c]}}_{\\text{Intra-chunk dense GEMM}} + \\underbrace{C_{[c]} \\operatorname{diag}(\\mathbf{a}_{[c]}) H_{c-1}}_{\\text{Inter-chunk state readout}}',
                    note: 'Chunking T into blocks of Q = 64–256 runs intra-chunk mixing as pure Tensor-Core matmuls while scanning only T/Q chunk states!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Why Mamba-2 Trains 2–8× Faster Than Mamba-1">
                  Associative scans in Mamba-1 rely on vector-elementwise CUDA/Triton operations and cannot use GPU
                  Tensor Cores. By exposing the block-dual form <MathFormula tex="(L_{[c]} \odot C_{[c]} B_{[c]}^T) X_{[c]}" />,
                  Mamba-2 casts ~90% of its training FLOPs as dense Tensor-Core <code className="mono">matmul</code>s
                  while supporting <MathFormula tex="8\times" /> larger state sizes (<MathFormula tex="N = 128" /> or{' '}
                  <MathFormula tex="256" />)!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through this landmark derivation from Dao &amp; Gu (ICML 2024)—it is one of the cleanest unifying
                results in modern deep learning. Step 1 makes one tiny restriction compared to Mamba-1: instead of a
                different decay rate for every channel–mode pair, each head shares one scalar decay{' '}
                <MathFormula tex="a_t \in (0, 1]" /> times the identity matrix. Step 2 unrolls the recurrence and shows
                why that simplification is magic: the scalar product <MathFormula tex="\prod_{k=i+1}^j a_k" /> pulls
                completely outside the dot product <MathFormula tex="C_j^T B_i" />!
              </p>
              <p>
                Step 3 rewrites the entire sequence output as one masked matrix multiply{' '}
                <MathFormula tex="Y = (L \odot CB^T) X" />, where <MathFormula tex="L" /> is a causal{' '}
                <em>1-semiseparable</em> matrix (every entry below the diagonal is a cumulative product of{' '}
                <MathFormula tex="a_k" />). That looks just like causal attention without softmax, replacing the 0/1
                mask with a smooth decay mask! Step 4 splits long sequences into chunks of 64–256 tokens so ~90% of
                training FLOPs run as blazing-fast Tensor-Core matmuls (2–8× faster than Mamba-1’s elementwise scans).
              </p>
            </>
          ),
          references: [
            {
              label: 'Transformers are SSMs: Generalized Models and Efficient Algorithms Through Structured State Space Duality (Mamba-2)',
              authors: 'T. Dao & A. Gu',
              venue: 'ICML (arXiv:2405.21060)',
              year: 2024,
            },
          ],
        },
        {
          id: 'worked-ssd-matrix-vs-recurrence',
          title: 'Worked Numerical Trace: Verifying Mamba-2 Recurrence ≡ SSD Matrix',
          subtitle: 'Stage 3 · Exact 4-token verification of h_t = a_t h_{t−1} + B_t x_t against (L ⊙ CBᵀ)x',
          tag: 'Internals · SSD Trace',
          fragments: 1,
          takeaway:
            'Evaluating y₃ recursively in O(T) or via row 3 of L ⊙ (CBᵀ) yields the exact same scalar 3.60 to machine precision.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="4-Step Mamba-2 SSD Equivalence (N = 2, P = 1, x = [1, 2, 1, 1]ᵀ)"
                columns={['Step / View', 'Computed Values', 'Check']}
                steps={[
                  {
                    label: '1. Inputs, Gates & Vectors',
                    status: 'normal',
                    summary: 'Scalar decays a = [−, 0.5, 0.5, 0.8]; write vectors B_t and read vectors C_t in ℝ².',
                    state: {
                      'Scalar Inputs x₀…x₃': '[1.0, 2.0, 1.0, 1.0]',
                      'Decay Gates a₁, a₂, a₃': 'a₁ = 0.5, a₂ = 0.5, a₃ = 0.8',
                      'B₀…B₃ (rows in ℝ²)': '[1,0], [0,1], [1,1], [1,0]',
                      'C₀…C₃ (rows in ℝ²)': '[1,0], [0,1], [1,1], [1,1]',
                    },
                  },
                  {
                    label: '2. Recurrent Pass (t = 0 → 3)',
                    status: 'normal',
                    summary: 'Step-by-step state updates h_t = a_t h_{t−1} + B_t x_t.',
                    state: {
                      'h₀ = B₀x₀': '[1.00, 0.00]ᵀ  (y₀ = C₀ᵀh₀ = 1.00)',
                      'h₁ = 0.5 h₀ + B₁x₁': '[0.50, 2.00]ᵀ  (y₁ = C₁ᵀh₁ = 2.00)',
                      'h₂ = 0.5 h₁ + B₂x₂': '[1.25, 2.00]ᵀ  (y₂ = C₂ᵀh₂ = 3.25)',
                      'h₃ = 0.8 h₂ + B₃x₃': '[2.00, 1.60]ᵀ  (y₃ = C₃ᵀh₃ = 3.60)',
                    },
                  },
                  {
                    label: '3. Dual Matrix Row 3 of L ⊙ (CBᵀ)',
                    status: 'ok',
                    summary: 'Row 3 of L: [0.5·0.5·0.8, 0.5·0.8, 0.8, 1.0] = [0.20, 0.40, 0.80, 1.00].',
                    state: {
                      'C₃ᵀ B_i (i = 0…3)': '[1·1+1·0, 1·0+1·1, 1·1+1·1, 1·1+1·0] = [1, 1, 2, 1]',
                      'Row 3 of L': '[0.20, 0.40, 0.80, 1.00]',
                      'Row 3 of M = L ⊙ (CBᵀ)': '[0.20, 0.40, 1.60, 1.00]',
                      'Dual Output y₃ = M₃ · x': '0.20(1) + 0.40(2) + 1.60(1) + 1.00(1) = 3.60!',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Exact Match: Recurrent 3.60 ≡ Dual Matrix 3.60
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Notice that <MathFormula tex="M_{3,0} = 0.20" /> came directly from{' '}
                    <MathFormula tex="a_1 a_2 a_3 \cdot (C_3^T B_0) = (0.5 \cdot 0.5 \cdot 0.8) \cdot 1 = 0.20" />.
                    At inference time we run the <MathFormula tex="O(N)" /> recurrent loop; at training time we run
                    the chunked matrix form on Tensor Cores!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Verify the algebra yourself by stepping through the three rows of the <code>StateTrace</code>. Row 1
                lists four scalar inputs <MathFormula tex="x = [1, 2, 1, 1]" />, three decay gates{' '}
                <MathFormula tex="a_1 = 0.5, a_2 = 0.5, a_3 = 0.8" />, and 2D write/read vectors{' '}
                <MathFormula tex="B_t, C_t" />. Row 2 runs the recurrent loop token by token:{' '}
                <MathFormula tex="h_0 = [1, 0]" />, <MathFormula tex="h_1 = [0.5, 2]" />,{' '}
                <MathFormula tex="h_2 = [1.25, 2]" />, and finally <MathFormula tex="h_3 = [2.0, 1.6]" />, whose inner
                product with <MathFormula tex="C_3 = [1, 1]" /> yields <MathFormula tex="y_3 = 3.60" />.
              </p>
              <p>
                Now jump to Row 3 (the dual SSD matrix view). Row 3 of the decay mask <MathFormula tex="L" /> multiplies
                future decays backward from <MathFormula tex="t = 3" />: <MathFormula tex="0.5\cdot 0.5\cdot 0.8 = 0.20" />,{' '}
                <MathFormula tex="0.5\cdot 0.8 = 0.40" />, <MathFormula tex="0.80" />, and <MathFormula tex="1.00" />.
                Pointwise multiplying by <MathFormula tex="C_3^T B_i = [1, 1, 2, 1]" /> gives{' '}
                <MathFormula tex="M_3 = [0.20, 0.40, 1.60, 1.00]" />, and dotting with <MathFormula tex="x" /> produces
                the exact same <MathFormula tex="3.60" />! In production, chunking into length-64 blocks and summing
                logs in log-space prevents floating-point underflow on long contexts.
              </p>
            </>
          ),
        },
        {
          id: 'mamba-capacity-and-hybrid-frontier',
          title: 'Deep Trade-Offs & 2024–2026 Frontier: State Capacity & Hybrid Mamba–Transformers',
          subtitle: 'Stage 4 & 5 · Fixed-state retrieval limits vs. Jamba / Zamba / Nemotron-H hybrid interleaving',
          tag: 'Frontier · Hybrid Architectures',
          fragments: 2,
          takeaway:
            'Pure fixed-state SSMs compress history into O(N·P) floats and lose exact multi-hop string lookup; production 2024–2026 hybrids interleave ~3–7 Mamba-2 layers per 1 GQA Attention layer.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Information-Theoretic State Capacity Limit
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <div>
                        By the pigeonhole principle, a fixed <MathFormula tex="O(H \cdot N \cdot P)" /> state cannot
                        losslessly copy arbitrary-length random phonebooks or needle-in-haystack hashes once information
                        exceeds state bits (Jelassi et al., ICML 2024).
                      </div>
                      <div>
                        <strong>Failure mode:</strong> Pure Mamba excels at perplexity &amp; throughput, yet lags
                        Transformers on exact multi-shot retrieval and verbatim copying over 64k+ contexts.
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      The Hybrid Ratio Solution (2024–2026 SOTA)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <div>
                        Interleaving mostly linear-time SSM/Mamba-2 layers with a small fraction of{' '}
                        <strong>GQA (Grouped-Query Attention)</strong> softmax layers (sharing fewer K/V heads across
                        multiple query heads, e.g., <strong>Jamba</strong> 7:1, <strong>Bamba</strong> /{' '}
                        <strong>Nemotron-H</strong> / <strong>Zamba</strong>) shrinks KV-cache memory by{' '}
                        <MathFormula tex="4\text{–}8\times" /> while restoring 100% exact associative recall!
                      </div>
                      <div>
                        <strong>Bonus:</strong> Mamba layers supply implicit causal ordering, often reducing or removing
                        explicit positional encodings (NoPE) in the sparse attention layers.
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="Verified 2024–2025 Hybrid Empirical Finding">
                Lieber et al. (2024, Jamba), Waleffe et al. (2024, NVIDIA Mamba-2 Hybrid), and Glorioso et al. (2024,
                Zamba) independently confirmed that replacing ~75–88% of Transformer attention layers with Mamba-2 +
                periodic GQA attention matches or beats pure Transformers on reasoning/recall while cutting long-context
                KV cache proportionally.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause on the left amber panel: even with selective gating and larger states, a pure SSM still compresses
                the entire past into a fixed budget of <MathFormula tex="O(H \cdot N \cdot P)" /> floats. Jelassi et al.
                (ICML 2024) proved that if you ask a model to copy an arbitrary random string verbatim, the SSM needs
                state size proportional to the string length—whereas a Transformer with attention copies exponentially
                long strings using its growing KV cache.
              </p>
              <p>
                The green right panel explains how 2024–2026 frontier teams resolved this trade-off in practice: build a{' '}
                <strong>hybrid stack</strong>! Keep roughly 75–88% of layers as fast, constant-memory Mamba-2 blocks
                and interleave 12–25% GQA softmax attention layers (such as 7:1 in Jamba or 3:1 in other long-context
                hybrids). Those sparse attention layers act as exact lookup bridges whenever verbatim recall is needed,
                while slashing total KV-cache memory by <MathFormula tex="4\text{–}8\times" />—and Mamba’s built-in
                causal ordering often removes the need for explicit positional encodings (NoPE).
              </p>
            </>
          ),
          references: [
            {
              label: 'Repeat After Me: Transformers are Better than State Space Models at Copying',
              authors: 'S. Jelassi, D. Brandfonbrener, S. M. Kakade & E. Malach',
              venue: 'ICML',
              year: 2024,
            },
            {
              label: 'Jamba: A Hybrid Transformer–Mamba Language Model',
              authors: 'O. Lieber, B. Lenz, H. Bata, G. Cohen, J. Osin, I. Dalmedigos, E. Safahi, S. Meirom, Y. Belinkov, S. Shalev-Shwartz, O. Abend, R. Alon, T. Asida, A. Bergman, R. Glozman, M. Gokhman, A. Manevich, N. Ratner, N. Rozen, E. Shwartz, M. Zusman & Y. Shoham',
              venue: 'arXiv:2403.19887',
              year: 2024,
            },
          ],
        },
        {
          id: 'check-mamba-ssd-hybrid',
          title: 'Diagnostic Check: Mamba Selection & Mamba-2 SSD Equivalence',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Mamba-2’s scalar-identity decay a_t I factors the causal decay mask L_{ji} = ∏_{k=i+1}^j a_k out of CBᵀ, enabling Tensor-Core chunked GEMMs during training and O(N·P) recurrent inference.',
          visual: (
            <CheckQuestion
              scenario="You inspect a Mamba-2 head with scalar decay a_t ∈ (0, 1], input x_t ∈ ℝ^P, write projection B_t ∈ ℝ^N, and read projection C_t ∈ ℝ^N."
              prompt="Which algebraic statement accurately characterizes Mamba-2’s Structured State Space Duality (SSD) and why hybrids keep sparse Attention layers?"
              options={[
                {
                  id: 'a',
                  label: 'Mamba-2 applies softmax over (L ⊙ CBᵀ)X, and hybrids add Attention solely to accelerate prefill GEMMs.',
                  detail: 'Mamba-2 SSD has NO softmax normalization; hybrids keep sparse Attention for unbounded exact copying/recall.',
                },
                {
                  id: 'b',
                  label: '(L ⊙ CBᵀ)X equals the scalar-decay SSM for Tensor-Core GEMMs; Attention fixes bounded-state copying.',
                  detail: 'Correct: M = L ⊙ (CBᵀ) with L_{ji} = ∏_{k=i+1}^j a_k (0 for j < i) equals y_t = C_tᵀ h_t, while sparse Attention covers bounded O(N·P) state recall limits.',
                },
                {
                  id: 'c',
                  label: 'Mamba-2 replaces Δ_t with static FFT convolutions so every token shares the exact same decay a_t = a.',
                  detail: 'Mamba-2 keeps input-dependent scalar decay a_t = exp(Δ_t a) per token; FFT cannot be used when a_t varies with t.',
                },
                {
                  id: 'd',
                  label: 'Restricting A_t = a_t I forces Mamba-2’s autoregressive inference state cache to grow linearly as O(T).',
                  detail: 'Inference state remains fixed-size O(N·P) per head regardless of sequence length T.',
                },
              ]}
              correctId="b"
              explanation="In Mamba-2 SSD, scalar decay a_t I lets the cumulative product L_{ji} = ∏_{k=i+1}^j a_k factor cleanly out of C_jᵀ B_i, making y = (L ⊙ CBᵀ)X identical to the recurrent form while turning intra-chunk computation into Tensor-Core GEMMs. Sparse GQA layers in hybrids overcome the fixed-state copying bottleneck."
            />
          ),
          notes: (
            <>
              <p>
                Check two hallmarks of Mamba-2 SSD before choosing: does the matrix formulation include a softmax
                denominator, and does the autoregressive inference cache grow with sequence length <MathFormula tex="T" />?
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dl-05-06-rwkv-deltanet-ttt-lab',
      number: '5.2.3',
      title: 'RWKV, Gated DeltaNet, Test-Time Training (TTT) & Production Lab',
      depth: 'sota',
      summary:
        'Resolving associative key collisions in linear-time sequence models via RWKV, rank-1 Delta-Rule erasure (Gated DeltaNet), and Test-Time Training (TTT) inner optimization, followed by production diagnostics and SsmMambaRecurrenceLab.',
      prerequisites: ['Section 5.2.2 (Mamba-2 SSD)'],
      terms: [
        'Linear Attention',
        'RWKV (WKV / Goose v7)',
        'Gated DeltaNet',
        'Delta Rule / Householder Erasure',
        'Test-Time Training (TTT-Linear / TTT-MLP)',
      ],
      slides: [
        {
          id: 'rwkv-and-linear-attention-evolution',
          title: 'RWKV (v4–v7) & The Evolution Beyond Additive Linear Attention',
          subtitle: 'Stage 2 & 5 · From Katharopoulos (2020) S_t = S_{t−1} + v_t k_tᵀ to RWKV-6/7 and matrix-state erasure',
          tag: 'Frontier · RWKV & Linear Attn',
          fragments: 2,
          takeaway:
            'Pure additive linear attention suffers memory interference when keys collide; modern recurrences (RWKV-7, Gated DeltaNet, TTT) upgrade state updates from passive accumulation to targeted erasure + write.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <LinearAttentionVsDeltaNetSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      RWKV Architecture (Peng et al., 2023–2025)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      <div>
                        <strong>RWKV (Receptance Weighted Key Value) — Token Shift + WKV:</strong> Linearly
                        interpolates <MathFormula tex="\mu x_t + (1-\mu)x_{t-1}" /> into Receptance (<MathFormula tex="R" />,
                        a sigmoid output gate), Key (<MathFormula tex="K" />), Value (<MathFormula tex="V" />), and
                        decay (<MathFormula tex="w_t" />).
                      </div>
                      <div>
                        <strong>RWKV-6 (Finch) → RWKV-7 (Goose, 2025):</strong> Upgraded from fixed/data-dependent
                        diagonal decay <MathFormula tex="S_t = \operatorname{diag}(e^{-w_t}) S_{t-1} + v_t k_t^T" /> to
                        generalized vector-valued delta-rule transitions that erase stale keys!
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Pure Additive Associative Memory Collides
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Suppose a matrix memory <MathFormula tex="S \in \mathbb{R}^{d \times d}" /> stores{' '}
                      <MathFormula tex="M" /> unit-norm key-value pairs via <MathFormula tex="S = \sum_{i=1}^M v_i k_i^T" />.
                      Once <MathFormula tex="M > d" />, keys <em>cannot</em> all be orthogonal, so querying{' '}
                      <MathFormula tex="S k_j = v_j + \sum_{i \neq j} (k_i^T k_j) v_i" /> returns noisy interference—and
                      updating key <MathFormula tex="k_1" /> from <MathFormula tex="v_{\text{old}}" /> to{' '}
                      <MathFormula tex="v_{\text{new}}" /> adds them together instead of overwriting!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three cards in the diagram from left to right as a direct evolutionary progression. Card 1
                (Linear Attention, 2020) stores associations by pure addition,{' '}
                <MathFormula tex="S_t = S_{t-1} + v_t k_t^T" />. Because at most <MathFormula tex="d" /> vectors can be
                mutually orthogonal in <MathFormula tex="\mathbb{R}^d" />, storing more than <MathFormula tex="d" />{' '}
                pairs creates crosstalk and collisions—updating an old key simply adds the new value on top of the stale
                one!
              </p>
              <p>
                Card 2 (Mamba-2 / GLA / RWKV-6) adds a forgetting gate <MathFormula tex="\alpha_t \in (0, 1]" /> to keep
                norms bounded, yet shrinking <MathFormula tex="\alpha_t" /> erases <em>every</em> stored key uniformly,
                not just the stale one. Card 3 (Gated DeltaNet, RWKV-7, TTT-Linear) solves key collisions surgically:
                before writing <MathFormula tex="v_t k_t^T" />, it multiplies by{' '}
                <MathFormula tex="(I - \beta_t k_t k_t^T)" /> to erase only the component aligned with{' '}
                <MathFormula tex="k_t" />—leaving orthogonal keys completely untouched!
              </p>
            </>
          ),
          references: [
            {
              label: 'Transformers are RNNs: Fast Autoregressive Transformers with Linear Attention',
              authors: 'A. Katharopoulos, A. Vyas, N. Pappas & F. Fleuret',
              venue: 'ICML',
              year: 2020,
            },
            {
              label: 'RWKV: Reinventing RNNs for the Transformer Era',
              authors: 'B. Peng, E. Alcaide, Q. Anthony, A. Albalak, S. Arcadinho, S. Biderman, H. Cao, X. Cheng, M. Chung, M. Grella, K. K. GV, X. He, H. Hou, J. Lin, P. Kazienko, J. Kocon, J. Kong, B. Koptyra, H. Lau, K. S. I. Mantri, F. Mom, A. Saito, G. Song, X. Tang, B. Wang, J. S. Wind, S. Wozniak, R. Zhang, Z. Zhang, Q. Zhao, P. Zhou, Q. Zhou, J. Zhu & R.-J. Zhu',
              venue: 'EMNLP Findings',
              year: 2023,
            },
          ],
        },
        {
          id: 'deltanet-and-ttt-derivation',
          title: 'Formal Theory: Gated DeltaNet & Test-Time Training (TTT) Unification',
          subtitle: 'Stage 2 & 3 · Deriving rank-1 Delta-Rule erasure as exact 1-step online SGD on an inner model',
          tag: 'Theory · DeltaNet & TTT',
          fragments: 1,
          takeaway:
            'Gated DeltaNet’s transition S_t = α_t S_{t−1}(I − β_t k_t k_tᵀ) + β_t v_t k_tᵀ is algebraically identical to one gradient-descent step of Test-Time Training (TTT-Linear) with weight decay.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Online Gradient Descent Unifies Gated DeltaNet & TTT"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Self-Supervised Reconstruction Objective at Token t',
                    tex: '\\ell_t(S) = \\frac{1}{2} \\left\\| S \\mathbf{k}_t - \\mathbf{v}_t \\right\\|_2^2, \\qquad \\nabla_S \\ell_t(S) = \\left(S \\mathbf{k}_t - \\mathbf{v}_t\\right) \\mathbf{k}_t^T',
                    note: 'Treat the recurrent matrix state S_t ∈ ℝ^{d_v × d_k} as the weights of a fast linear associative memory mapping key k_t → value v_t.',
                  },
                  {
                    label: 'Delta Rule / TTT-Linear Step (Schlag et al. 2021; Sun et al. 2024)',
                    tex: 'S_t = S_{t-1} - \\beta_t \\nabla_S \\ell_t(S_{t-1}) = S_{t-1}\\left(I - \\beta_t \\mathbf{k}_t \\mathbf{k}_t^T\\right) + \\beta_t \\mathbf{v}_t \\mathbf{k}_t^T',
                    note: 'When ‖k_t‖₂ = 1 and β_t = 1, (I − k_t k_tᵀ) is an orthogonal projector that cleanly ERASES S_{t−1}k_t before writing v_t!',
                  },
                  {
                    label: 'Gated DeltaNet (Yang et al., ICLR 2025): Decay + Targeted Erasure',
                    tex: 'S_t = \\alpha_t S_{t-1}\\left(I - \\beta_t \\mathbf{k}_t \\mathbf{k}_t^T\\right) + \\beta_t \\mathbf{v}_t \\mathbf{k}_t^T, \\qquad \\alpha_t \\in (0, 1],\\; \\beta_t \\in (0, 2)',
                    note: 'Combines Mamba-2’s rapid global memory clearing α_t with DeltaNet’s surgical rank-1 key overwrite—parallelizable via chunkwise WY representation!',
                  },
                  {
                    label: 'TTT-MLP Generalization (Sun et al., 2024 / ICML 2025)',
                    tex: 'W_t = W_{t-1} - \\eta_t \\nabla_W \\ell\\!\\left(f_{\\text{MLP}}(\\theta_K \\mathbf{x}_t; W_{t-1}),\\; \\theta_V \\mathbf{x}_t\\right), \\quad \\mathbf{z}_t = f_{\\text{MLP}}(\\theta_Q \\mathbf{x}_t; W_t)',
                    note: 'Replacing the linear matrix S with a 2-layer MLP inner model increases expressive state capacity via nonlinear test-time gradient updates.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Spectral Stability Bound on Step Size β_t">
                  For L2-normalized keys <MathFormula tex="\|\mathbf{k}_t\|_2 = 1" />, the rank-1 update matrix{' '}
                  <MathFormula tex="(I - \beta_t \mathbf{k}_t \mathbf{k}_t^T)" /> has eigenvalues{' '}
                  <MathFormula tex="1" /> (multiplicity <MathFormula tex="d_k - 1" />) and{' '}
                  <MathFormula tex="1 - \beta_t" /> (along <MathFormula tex="\mathbf{k}_t" />). Keeping{' '}
                  <MathFormula tex="\beta_t \in (0, 2)" /> (e.g., <MathFormula tex="2\sigma(\cdot)" />) guarantees{' '}
                  <MathFormula tex="|1 - \beta_t| < 1" /> so the state norm never diverges!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the four derivation steps to see how three seemingly separate research lines collapse into one
                equation. Step 1 frames the hidden matrix <MathFormula tex="S" /> itself as a tiny linear model being
                trained online to map key <MathFormula tex="\mathbf{k}_t" /> to value <MathFormula tex="\mathbf{v}_t" />{' '}
                under squared error <MathFormula tex="\tfrac{1}{2}\|S\mathbf{k}_t - \mathbf{v}_t\|_2^2" />. Step 2
                takes one step of online gradient descent with learning rate <MathFormula tex="\beta_t" />—recovering
                both the classic <strong>Delta Rule</strong> and <strong>TTT-Linear (Test-Time Training)</strong>!
                Check what happens when <MathFormula tex="\|\mathbf{k}_t\|_2 = 1" /> and <MathFormula tex="\beta_t = 1" />:
                the rank-1 operator <MathFormula tex="(I - \mathbf{k}_t \mathbf{k}_t^T)" /> wipes out the old prediction
                for <MathFormula tex="\mathbf{k}_t" /> completely before writing <MathFormula tex="\mathbf{v}_t" />.
              </p>
              <p>
                Step 3 multiplies in Mamba-2’s global decay <MathFormula tex="\alpha_t" /> to yield{' '}
                <strong>Gated DeltaNet</strong> (trained fast on GPUs using the classic <strong>WY representation</strong>,
                which packs a chunk of rank-1 Householder-like updates into a tiny triangular solve plus Tensor-Core
                matmuls). Step 4 replaces the linear matrix with a 2-layer MLP inner model (<strong>TTT-MLP</strong>).
                Notice the green stability callout: normalized keys and <MathFormula tex="\beta_t \in (0, 2)" /> keep
                every eigenvalue bounded by 1 so memory never diverges.
              </p>
            </>
          ),
          references: [
            {
              label: 'Gated Delta Networks: Improving Mamba2 with Delta Rule',
              authors: 'S. Yang, J. Kautz & A. Hatamizadeh',
              venue: 'ICLR (arXiv:2412.06464)',
              year: 2025,
            },
            {
              label: 'Learning to (Learn at Test Time): RNNs with Expressive Hidden States (TTT)',
              authors: 'Y. Sun, X. Li, K. Dalal, J. Xu, A. Vikram, G. Zhang, Y. Dubois, X. Chen, X. Wang, S. Koyejo, T. Hashimoto & C. Guestrin',
              venue: 'ICML (arXiv:2407.04620)',
              year: 2025,
            },
          ],
        },
        {
          id: 'linear-seq-state-memory-comparison',
          title: '2024–2026 Frontier Landscape: Exact State-Memory & Complexity Comparison',
          subtitle: 'Stage 5 · Quantitative memory footprint per layer at d = 4096, context T = 128K (BF16)',
          tag: 'Frontier · Complexity Scaling',
          fragments: 1,
          takeaway:
            'At T = 128K tokens, Full MHA needs 2,048 MB of KV cache per layer, whereas Mamba-2 (2.0 MB) and Gated DeltaNet (1.0 MB) hold constant O(1) state memory.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Exact Per-Layer Inference State Memory at T = 131,072 (128K) Tokens, d = 4096, BF16"
                defaultScale="log"
                items={[
                  {
                    label: 'Full MHA Transformer',
                    sublabel: '2 · T · d · 2B (grows linearly O(T))',
                    value: 2048,
                    displayValue: '2,048 MB',
                    tone: 'danger',
                  },
                  {
                    label: 'GQA-8 Transformer',
                    sublabel: '8 KV heads × 128 (grows O(T))',
                    value: 512,
                    displayValue: '512 MB',
                    tone: 'warn',
                  },
                  {
                    label: 'Mamba-2 (SSD)',
                    sublabel: 'D_ssm=8192 × N=128 (constant O(1))',
                    value: 2.0,
                    displayValue: '2.0 MB',
                    tone: 'accent',
                  },
                  {
                    label: 'Gated DeltaNet / RWKV-7',
                    sublabel: '32 heads × 128 × 128 (constant O(1))',
                    value: 1.0,
                    displayValue: '1.0 MB',
                    tone: 'ok',
                  },
                  {
                    label: 'LSTM / Vanilla RNN',
                    sublabel: 'Vector d=4096 (constant O(1), weak recall)',
                    value: 0.008,
                    displayValue: '0.008 MB',
                    tone: 'purple',
                  },
                ]}
                footnote="Exact byte arithmetic at B=1, 1 layer, BF16 (2 bytes/elem): Hybrid 3:1 Gated DeltaNet/Mamba-2 + GQA-8 cuts 32-layer KV cache at 128K from 16.4 GB down to ~4.1 GB."
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Why 2025–2026 Frontier LLMs Converged on Hybrid Linear–Attention Stacks
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    By replacing 75% of attention layers with <strong>Gated DeltaNet</strong> (or{' '}
                    <strong>Mamba-2</strong>) and retaining 25% <strong>GQA Attention</strong> layers (e.g., 3:1
                    recurrent-to-attention hybrid ratios in 2025 large-scale releases), systems retain exact retrieval
                    while slashing decoding memory bandwidth and KV-cache footprint by <MathFormula tex="4\times" />.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look down the log-scale bars of the <code>MetricChart</code> to understand the exact hardware economics
                of long-context LLM serving at <MathFormula tex="T = 128\text{K}" /> tokens (single layer, batch size
                1, <strong>BF16</strong> = 2 bytes per element). At the top, Full Multi-Head Attention demands{' '}
                <strong>2,048 MB per layer</strong>—just one sequence consumes over 65 GB across 32 layers! GQA-8 cuts
                that by 4× to <strong>512 MB/layer</strong>, but still grows linearly with context length{' '}
                <MathFormula tex="T" />.
              </p>
              <p>
                Now compare the bottom three bars, all <em>constant</em> <MathFormula tex="O(1)" /> in sequence length.
                A classic LSTM vector is tiny (<strong>0.008 MB = 8 KB</strong>) but holds too little associative
                detail. Matrix-state linear models—Mamba-2 (<strong>2.0 MB</strong>) and Gated DeltaNet / RWKV-7 (
                <strong>1.0 MB</strong>)—sit in the sweet spot: 125–250× richer memory than an LSTM, yet 256–1000×
                smaller than a 128K KV cache! Read the teal panel underneath to see why modern 3:1 hybrid stacks pair
                these layers with periodic GQA attention.
              </p>
            </>
          ),
        },
        {
          id: 'production-ssm-linear-seq-diagnostics',
          title: 'Staff / Principal Production Engineering: Diagnostics & Architecture Selection',
          subtitle: 'Stage 6 · State-norm forensics, Δ_t / β_t collapse checks, and choosing Pure GQA vs. Hybrid vs. Pure SSM',
          tag: 'Production · Staff Engineering',
          fragments: 2,
          takeaway:
            'Monitor recurrent state norms ‖S_t‖_F across length extrapolation, enforce L2-normalization on keys in DeltaNet with β_t ∈ (0, 2), and deploy Hybrid 3:1/7:1 stacks for long-context reasoning.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Recurrent / SSM Forensics &amp; Stability Checks
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <li>
                        <strong>Length-Extrapolation State Drift:</strong> Log{' '}
                        <MathFormula tex="\|h_t\|_2" /> or <MathFormula tex="\|S_t\|_F" /> at{' '}
                        <MathFormula tex="T = 4 \cdot L_{\text{train}}" />. Unbounded drift signals{' '}
                        <MathFormula tex="\alpha_t \to 1" /> without sufficient decay or unnormalized keys.
                      </li>
                      <li>
                        <strong>DeltaNet Key Normalization &amp; <MathFormula tex="\beta_t" /> Bound:</strong> Always
                        L2-normalize <MathFormula tex="\mathbf{k}_t" /> (or <MathFormula tex="\mathbf{k}_t / \|\mathbf{k}_t\|_2" />)
                        before <MathFormula tex="(I - \beta_t \mathbf{k}_t \mathbf{k}_t^T)" />; unnormalized keys violate
                        the <MathFormula tex="\beta_t \in (0, 2)" /> spectral radius bound!
                      </li>
                      <li>
                        <strong>FP32 State Accumulation:</strong> Keep the recurrent state tensor{' '}
                        <MathFormula tex="h_t / S_t" /> in FP32 even when projections run in BF16/FP8 to avoid
                        catastrophic rounding under repeated decay <MathFormula tex="0.999 \times h_{t-1}" />.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Production Architecture Decision Matrix
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <li>
                        <strong>Short Context + Max Exact Retrieval (&lt;32K):</strong> Standard{' '}
                        <strong>GQA Transformer</strong> (RoPE + SwiGLU); KV cache fits easily and recall is exact.
                      </li>
                      <li>
                        <strong>Long-Context Frontier LLMs (128K–1M+):</strong>{' '}
                        <strong>Hybrid 3:1 or 7:1 (Mamba-2 / Gated DeltaNet + GQA)</strong> cuts KV cache{' '}
                        <MathFormula tex="4\text{–}8\times" /> with near-zero recall loss.
                      </li>
                      <li>
                        <strong>Ultra-Low-RAM Edge / Streaming Audio / Telemetry:</strong>{' '}
                        <strong>Pure SSM / RWKV / S4D</strong> guarantees strict <MathFormula tex="O(1)" /> memory and
                        constant latency for infinite-horizon streams.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="BF16 State Stalling Bug in Recurrent Serving">
                In BF16 (7 mantissa bits, <MathFormula tex="\epsilon_{\text{mach}} \approx 2^{-7} \approx 0.0078" />),
                adding small updates <MathFormula tex="\Delta_t B_t x_t \approx 0.003" /> onto an accumulated state{' '}
                <MathFormula tex="h_{t-1} = 1.0" /> rounds straight back to <MathFormula tex="1.0" />! Always accumulate
                SSM/DeltaNet hidden states in FP32.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Treat these two panels as your production deployment checklist for recurrent and hybrid sequence models.
                In Panel 1 (diagnostics), watch three failure modes: first, track state norm{' '}
                <MathFormula tex="\|S_t\|_F" /> at 4× training context length to catch length-extrapolation drift early.
                Second, always L2-normalize keys <MathFormula tex="\mathbf{k}_t" /> in Gated DeltaNet before applying{' '}
                <MathFormula tex="(I - \beta_t \mathbf{k}_t \mathbf{k}_t^T)" /> so the spectral bound{' '}
                <MathFormula tex="\beta_t \in (0, 2)" /> actually holds. Third—as highlighted in the red pitfall
                callout—never accumulate states in <strong>BF16 (Brain Float 16)</strong>: with only 7 mantissa bits,
                tiny updates vanish against a state of magnitude 1.0! Run projections in BF16/FP8 for speed, but keep the
                small 1–2 MB state tensor in FP32.
              </p>
              <p>
                Use Panel 2 to choose architectures cleanly by workload: pure GQA Transformers under 32K contexts,
                3:1/7:1 hybrids (Mamba-2 or Gated DeltaNet + GQA) at 128K–1M+, and pure SSM/RWKV stacks on
                memory-constrained edge or infinite-stream telemetry devices.
              </p>
            </>
          ),
        },
        {
          id: 'ssm-mamba-recurrence-interactive-lab',
          title: 'Interactive Lab: BPTT Eigenvalues, ZOH Poles, Mamba Selection & SSD/DeltaNet',
          subtitle: 'Predict–Observe–Explain (POE) + live parameter sliders across all Chapter 5 architectures',
          tag: 'Interactive Lab · Section 5.2.3',
          fragments: 0,
          takeaway:
            'Explore live how Vanilla RNNs vanish/explode vs. LSTM CEC, how Re(λ)<0 maps inside |ā|<1, how Δ_t selection skips filler tokens, and how Gated DeltaNet erases key collisions.',
          visual: <SsmMambaRecurrenceLab />,
          notes: (
            <>
              <p>
                Spend a few minutes actively experimenting with all four presets inside{' '}
                <code>SsmMambaRecurrenceLab</code>—make your prediction before clicking Step 1 on each preset!
              </p>
              <ol>
                <li>
                  <strong>BPTT Eigenvalues vs. LSTM CEC:</strong> Drag <MathFormula tex="\rho(W_{hh})" /> from{' '}
                  <MathFormula tex="0.75" /> across <MathFormula tex="1.0" /> to <MathFormula tex="1.15" /> to watch
                  the exponential cliff compared to the steady green LSTM forget-gate curve.
                </li>
                <li>
                  <strong>S4 ZOH Discretization &amp; Stability:</strong> Drag <MathFormula tex="\operatorname{Re}(\lambda)" />{' '}
                  past <MathFormula tex="0" /> to watch the pole cross outside the dashed unit circle and the impulse
                  bars blow up; then sweep <MathFormula tex="\operatorname{Im}(\lambda)" /> to verify it only rotates
                  oscillation frequency.
                </li>
                <li>
                  <strong>Mamba Selection vs. LTI S4:</strong> Toggle between fixed <MathFormula tex="\Delta" /> and
                  selective <MathFormula tex="\Delta_t" /> to see why freezing at <MathFormula tex="\Delta_t = 0.02" />{' '}
                  preserves signal A across filler tokens.
                </li>
                <li>
                  <strong>Mamba-2 SSD &amp; Gated DeltaNet:</strong> Vary <MathFormula tex="\alpha_t" /> and{' '}
                  <MathFormula tex="\beta_t" /> to watch the causal decay mask <MathFormula tex="L" /> and verify that{' '}
                  <MathFormula tex="\beta_t = 1.0" /> zeroes the overwrite error on key <MathFormula tex="k_1" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-deltanet-ttt-production',
          title: 'Diagnostic Check: Gated DeltaNet, TTT-Linear & State Precision',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.3',
          fragments: 0,
          takeaway:
            'Gated DeltaNet applies α_t decay plus targeted rank-1 erasure (I − β_t k_t k_tᵀ) stable for L2-normalized keys when β_t ∈ (0, 2), matching 1-step TTT-Linear SGD and requiring FP32 state accumulation.',
          visual: (
            <CheckQuestion
              scenario="A team trains a Gated DeltaNet model with L2-normalized keys ‖k_t‖₂ = 1 and state S_t = α_t S_{t−1}(I − β_t k_t k_tᵀ) + β_t v_t k_tᵀ. At step t, S_{t−1} currently maps k_1 → v_old, and a new token updates k_1 → v_new with α_t = 1.0."
              prompt="What value of β_t executes an exact overwrite (erasing v_old completely before storing v_new), what range of β_t keeps the transition matrix spectrally bounded (≤ 1), and why should S_t be stored in FP32?"
              options={[
                {
                  id: 'a',
                  label: 'β_t = 0.0 erases v_old; any β_t > 0 diverges; BF16 state matches FP32 precision with zero rounding loss.',
                  detail: 'At β_t = 0.0, S_t = S_{t−1} so nothing is erased or written at all!',
                },
                {
                  id: 'b',
                  label: 'β_t = 2.0 erases v_old; stability requires β_t ∈ (−1, 1); BF16 state prevents small-update underflow.',
                  detail: 'At β_t = 2.0, the eigenvalue along k_1 is 1 − 2 = −1 (reflection, flipping v_old to −v_old instead of erasing it).',
                },
                {
                  id: 'c',
                  label: 'β_t = 1.0 projects out v_old; β_t ∈ (0, 2) keeps |1 − β_t| < 1; FP32 prevents BF16 rounding stalls.',
                  detail: 'Correct: S_{t−1}(I − k_1 k_1ᵀ)k_1 = 0 wipes v_old cleanly via orthogonal projection, β_t ∈ (0, 2) keeps spectral radius ≤ 1, and FP32 avoids 7-bit BF16 mantissa stalls.',
                },
                {
                  id: 'd',
                  label: 'β_t = 1.0 erases v_old; β_t ∈ (0, 2) is stable, yet online SGD forces O(T²) per-token inference cost.',
                  detail: 'Per-token inference is O(d_k d_v) = O(1) in sequence length T, identical in asymptotic order to an RNN matrix update.',
                },
              ]}
              correctId="c"
              explanation="When α_t = 1 and β_t = 1 with ‖k_1‖₂ = 1, (I − k_1 k_1ᵀ)k_1 = k_1 − k_1(1) = 0, annihilating the stale projection S_{t−1}k_1 before adding v_new k_1ᵀ. More generally, (I − β_t k_t k_tᵀ) has eigenvalue 1 − β_t along k_t, which stays bounded by 1 iff β_t ∈ [0, 2]. Keeping S_t in FP32 prevents small incremental updates from rounding away under BF16’s 7-bit mantissa."
            />
          ),
          notes: (
            <>
              <p>
                Test the matrix action <MathFormula tex="(I - \beta_t \mathbf{k}_1 \mathbf{k}_1^T)\mathbf{k}_1" /> for
                unit-norm <MathFormula tex="\mathbf{k}_1" /> at <MathFormula tex="\beta_t = 0, 1, 2" />—remembering that{' '}
                <MathFormula tex="\beta_t = 2" /> reflects rather than erases!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
