import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function MarkovGraphAndMatrixSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Discrete-Time Markov Chain state diagram with three states Healthy, Degraded, and Failed alongside its row-stochastic transition matrix P where every row sums to 1"
    >
      {/* Left Card: State Transition Graph */}
      <rect x="14" y="10" width="414" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Discrete-Time Markov Chain (DTMC) State Graph
      </text>
      <text x="30" y="48" fontSize="9.5" fill="var(--text-muted)">
        Future X_(t+1) depends ONLY on current state X_t, never earlier history
      </text>

      {/* Self-loop H */}
      <path d="M 74 96 C 46 66, 108 66, 94 96" fill="none" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="78" y="70" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.85
      </text>

      {/* H <-> D edges */}
      <path d="M 116 105 Q 162 84 206 105" fill="none" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="161" y="88" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        0.15
      </text>
      <path d="M 206 125 Q 162 146 116 125" fill="none" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="161" y="148" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.50
      </text>

      {/* D <-> F edges */}
      <path d="M 264 105 Q 308 84 348 105" fill="none" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="306" y="88" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        0.20
      </text>
      <path d="M 348 125 Q 308 146 264 125" fill="none" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="306" y="148" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        0.30
      </text>

      {/* Self-loop F & F -> H recovery */}
      <path d="M 366 96 C 344 66, 404 66, 386 96" fill="none" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="376" y="70" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        0.60
      </text>
      <path d="M 358 140 Q 230 192 98 140" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="230" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        0.10 (reboot → Healthy)
      </text>

      {/* State Nodes */}
      <circle cx="88" cy="115" r="28" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="88" y="113" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Healthy
      </text>
      <text x="88" y="126" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (H)
      </text>

      <circle cx="235" cy="115" r="28" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
      <text x="235" y="113" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        Degraded
      </text>
      <text x="235" y="126" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (D) 0.30↺
      </text>

      <circle cx="376" cy="115" r="28" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="376" y="113" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Failed
      </text>
      <text x="376" y="126" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (F)
      </text>

      <text x="220" y="198" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Outgoing weights from every state sum strictly to 1.00
      </text>

      {/* Right Card: Row-Stochastic Matrix P */}
      <rect x="444" y="10" width="362" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="460" y="32" fontSize="10.8" fontWeight="700" fill="var(--teal)">
        B. Row-Stochastic Matrix P (P_ij = P(j | i))
      </text>
      <text x="460" y="48" fontSize="9.4" fill="var(--text-muted)">
        Row vector μ_t updates by right-multiplication: μ_(t+1) = μ_t · P
      </text>

      {/* Matrix table */}
      <rect x="462" y="64" width="326" height="96" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="536" y="82" textAnchor="start" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        → H      → D      → F      (Σ)
      </text>
      {[
        { row: 'H', vals: '0.85    0.15    0.00   (1.0)', y: 102, color: 'var(--ok)' },
        { row: 'D', vals: '0.50    0.30    0.20   (1.0)', y: 124, color: 'var(--warn)' },
        { row: 'F', vals: '0.10    0.30    0.60   (1.0)', y: 146, color: 'var(--danger)' },
      ].map((r) => (
        <g key={r.row}>
          <text x="480" y={r.y} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={r.color}>
            {r.row}
          </text>
          <text x="506" y={r.y} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
            {r.vals}
          </text>
        </g>
      ))}

      <rect x="462" y="168" width="326" height="30" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="625" y="187" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        n-step transitions: (Pⁿ)_ij = P(X_n = j | X_0 = i)
      </text>
    </svg>
  );
}

function CtmcGeneratorSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Continuous-Time Markov Chain showing exponential holding times Exp(q_i) in state i followed by embedded jump probabilities q_ij / q_i and generator matrix Q whose rows sum to 0"
    >
      {/* Left Card: Exponential Dwell + Jump */}
      <rect x="14" y="10" width="406" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Continuous-Time Markov Chain (CTMC) Clock Race
      </text>
      <text x="30" y="48" fontSize="9.5" fill="var(--text-muted)">
        Continuous time t ∈ [0, ∞) demands memoryless Exponential(q_i) dwell times
      </text>

      <rect x="30" y="66" width="124" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="92" y="88" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        State i
      </text>
      <text x="92" y="104" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Hold ~ Exp(q_i)
      </text>
      <text x="92" y="117" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        q_i = ∑ q_ij
      </text>

      {/* Competing alarm arrows */}
      <line x1="154" y1="84" x2="254" y2="74" stroke="var(--teal)" strokeWidth="2" />
      <text x="204" y="70" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        rate q_ij (prob q_ij/q_i)
      </text>
      <rect x="256" y="58" width="144" height="32" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="328" y="78" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--teal)">
        Jump to j (first ring!)
      </text>

      <line x1="154" y1="106" x2="254" y2="116" stroke="var(--warn)" strokeWidth="2" />
      <text x="204" y="128" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        rate q_ik (prob q_ik/q_i)
      </text>
      <rect x="256" y="102" width="144" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="328" y="122" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Jump to k (alternative)
      </text>

      <rect x="30" y="148" width="370" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="215" y="166" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Minimum of independent Exp(q_ij) clocks = Exp(∑ q_ij)
      </text>
      <text x="215" y="183" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Non-exponential dwells break Markov unless elapsed time is tracked
      </text>

      {/* Right Card: Generator Matrix Q */}
      <rect x="436" y="10" width="370" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="452" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        B. Infinitesimal Generator Q &amp; Stationarity πQ = 0
      </text>
      <text x="452" y="48" fontSize="9.5" fill="var(--text-muted)">
        Rows sum to 0: diagonal q_ii = −∑_(j≠i) q_ij (rate of leaving i)
      </text>

      <rect x="454" y="64" width="334" height="72" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="621" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        P(Δt) = I + Q·Δt + o(Δt)  ⇒  P(t) = exp(tQ)
      </text>
      <text x="621" y="104" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--teal)">
        d/dt μ(t) = μ(t)·Q  (Kolmogorov Forward Eq.)
      </text>
      <text x="621" y="123" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Steady state dμ/dt = 0 gives flow balance πQ = 0!
      </text>

      <rect x="454" y="148" width="334" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="621" y="167" textAnchor="middle" fontSize="9.0" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Out = In: π_i ∑_(j≠i) q_ij = ∑_(k≠i) π_k q_ki
      </text>
      <text x="621" y="184" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Exact foundation of M/M/1, M/M/c, and Erlang-C birth–death queues
      </text>
    </svg>
  );
}

function ErgodicityFailureModesSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three Markov chain convergence archetypes: Reducible disconnected chain with multiple stationary distributions, Periodic chain oscillating forever with eigenvalue -1, and Ergodic irreducible aperiodic chain converging to unique pi"
    >
      {/* Card 1: Reducible */}
      <rect x="12" y="10" width="254" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="11" fontWeight="700" fill="var(--danger)">
        1. Reducible (Disconnected)
      </text>
      <text x="26" y="46" fontSize="9" fill="var(--text-muted)">
        Cannot reach every state from every other
      </text>
      <circle cx="72" cy="98" r="18" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="72" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        A
      </text>
      <path d="M 60 83 C 54 64, 90 64, 84 83" fill="none" stroke="var(--danger)" strokeWidth="1.5" />
      <circle cx="206" cy="98" r="18" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="206" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        B
      </text>
      <path d="M 194 83 C 188 64, 224 64, 218 83" fill="none" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="139" y="102" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">
        ✕ no path
      </text>
      <rect x="26" y="138" width="226" height="48" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="139" y="157" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Infinitely many stationary π!
      </text>
      <text x="139" y="174" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        α·(1,0) + (1−α)·(0,1); depends on X₀
      </text>

      {/* Card 2: Periodic */}
      <rect x="283" y="10" width="254" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="297" y="31" fontSize="11" fontWeight="700" fill="var(--warn)">
        2. Periodic (Period d = 2)
      </text>
      <text x="297" y="46" fontSize="9" fill="var(--text-muted)">
        All return times share GCD d &gt; 1
      </text>
      <circle cx="348" cy="98" r="18" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="348" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        0
      </text>
      <circle cx="472" cy="98" r="18" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="472" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1
      </text>
      <path d="M 366 88 Q 410 68 454 88" fill="none" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="410" y="72" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        p = 1.0
      </text>
      <path d="M 454 108 Q 410 128 366 108" fill="none" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="410" y="131" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        p = 1.0
      </text>
      <rect x="297" y="138" width="226" height="48" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="410" y="157" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">
        Unique π = (0.5, 0.5), NO limit!
      </text>
      <text x="410" y="174" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        (1,0) → (0,1) → (1,0) forever (λ = −1)
      </text>

      {/* Card 3: Ergodic */}
      <rect x="554" y="10" width="254" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="568" y="31" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. Ergodic (Irred. + Aperiodic)
      </text>
      <text x="568" y="46" fontSize="9" fill="var(--text-muted)">
        Self-loop or odd cycle breaks parity (d = 1)
      </text>
      <circle cx="619" cy="98" r="18" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="619" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0
      </text>
      <path d="M 605 84 C 594 64, 636 64, 629 84" fill="none" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="615" y="64" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.5
      </text>
      <circle cx="743" cy="98" r="18" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="743" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1
      </text>
      <path d="M 637 88 Q 681 70 725 88" fill="none" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="681" y="75" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        0.5
      </text>
      <path d="M 725 108 Q 681 126 637 108" fill="none" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="681" y="131" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1.0
      </text>
      <rect x="568" y="138" width="226" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="681" y="157" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Unique π &amp; lim μ₀ Pᵗ = π!
      </text>
      <text x="681" y="174" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Time average (1/T)∑f(X_t) → E_π[f]
      </text>
    </svg>
  );
}

function SpectralGapComparisonSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Eigenvalue spectrum of a stochastic transition matrix showing lambda_1 = 1 stationary mode and Second-Largest Eigenvalue Modulus lambda_* controlling exponential decay rate"
    >
      <rect x="14" y="10" width="792" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Spectrum of Reversible Stochastic Matrix P: Eigenvalues λ_n ≤ … ≤ λ₂ &lt; λ₁ = 1
      </text>
      <text x="30" y="48" fontSize="9.4" fill="var(--text-muted)">
        Total Variation (TV) distance to π shrinks by λ_* = max(|λ₂|, |λ_n|) every step; gap γ = 1 − λ_* sets mixing speed
      </text>

      {/* Number line [-1, 1] */}
      <line x1="70" y1="108" x2="730" y2="108" stroke="var(--border-strong)" strokeWidth="2" />
      <line x1="70" y1="98" x2="70" y2="118" stroke="var(--warn)" strokeWidth="2" />
      <text x="70" y="134" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        −1 (periodic)
      </text>
      <line x1="400" y1="98" x2="400" y2="118" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="400" y="134" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0
      </text>
      <circle cx="730" cy="108" r="7" fill="var(--ok)" />
      <text x="730" y="134" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        λ₁ = +1 (π)
      </text>

      {/* Fast expander lambda_2 = 0.50 */}
      <circle cx="565" cy="108" r="6" fill="var(--teal)" />
      <text x="565" y="92" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Expander λ₂ = 0.50
      </text>

      {/* Barbell lambda_2 = 0.98 */}
      <circle cx="718" cy="108" r="6" fill="var(--danger)" />
      <text x="692" y="74" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Barbell λ₂ = 0.98
      </text>
      <line x1="696" y1="78" x2="715" y2="102" stroke="var(--danger)" strokeWidth="1.3" />

      {/* Spectral gap bracket for expander */}
      <line x1="565" y1="150" x2="730" y2="150" stroke="var(--teal)" strokeWidth="2.4" />
      <text x="647" y="168" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Spectral Gap γ = 1 − λ_* (larger γ ⇒ faster τ_mix!)
      </text>

      <rect x="30" y="146" width="460" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="260" y="165" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Lazy chain P_lazy = ½(I + P) maps λ ↦ (1+λ)/2 ≥ 0, killing negative λ = −1!
      </text>
    </svg>
  );
}

export const markovChainsAndSpectralMixingTopic: Topic = {
  id: 'probstat-04-markov-spectral',
  number: '5.1',
  title: 'Markov Chains, Stationarity & Spectral Mixing Times',
  summary:
    'Model memoryless state transitions in discrete and continuous time (DTMC & CTMC), compute stationary distributions via global and detailed balance (πP = π, πQ = 0), and bound convergence speed using the spectral gap (1 − λ₂).',
  status: 'ready',
  sections: [
    {
      id: 'dtmc-ctmc-stationary',
      number: '5.1.1',
      title: 'Discrete & Continuous-Time Markov Chains and Stationary Balance',
      depth: 'concept',
      summary:
        'Capture memoryless sequential evolution with transition matrices P and generator matrices Q, then solve for equilibrium π via global and detailed balance.',
      prerequisites: [
        'Chapter 2 (probstat-01-bayes): Conditional Probability & Law of Total Probability',
        'Chapter 3 (probstat-02-distributions): Exponential Memorylessness & Poisson Processes',
      ],
      terms: [
        'Discrete-Time Markov Chain (DTMC)',
        'Continuous-Time Markov Chain (CTMC)',
        'Stationary Distribution (πP = π)',
        'Detailed Balance (Time Reversibility)',
      ],
      slides: [
        {
          id: 'markov-property-transition-matrix',
          title: 'The Markov Property & Row-Stochastic Transition Matrices',
          subtitle: 'Discrete-Time Markov Chain (DTMC) dynamics depend only on the present state, never the path taken',
          tag: 'Concept · Memoryless State',
          fragments: 2,
          takeaway:
            'In a Discrete-Time Markov Chain (DTMC), P(X_{t+1} = j | X_0, …, X_t) = P(X_{t+1} = j | X_t) = P_{X_t, j}, turning multi-step prediction into matrix powers P^n.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MarkovGraphAndMatrixSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. State Summarizes All Relevant Past</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Conditioned on <MathFormula tex="X_t" />, future <MathFormula tex="X_{t+1}" /> and past{' '}
                      <MathFormula tex="(X_0,\dots,X_{t-1})" /> are <strong>conditionally independent</strong>. If a
                      system needs 2 steps of history (e.g., retry count), expand the state space to{' '}
                      <MathFormula tex="(S_t, \text{retries}_t)" /> to restore the Markov property!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Chapman–Kolmogorov: Multi-Step Matrix Powers
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      By the Law of Total Probability,{' '}
                      <MathFormula tex="P^{(m+n)}_{ij} = \sum_k P^{(m)}_{ik} P^{(n)}_{kj}" />, which is literally matrix
                      multiplication <MathFormula tex="P^{(n)} = P^n" />. Starting from row distribution{' '}
                      <MathFormula tex="\mu_0" />, the distribution at step <MathFormula tex="t" /> is{' '}
                      <MathFormula tex="\mu_t = \mu_0 P^t" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>Discrete-Time Markov Chain (DTMC)</strong> over a countable state space{' '}
                <MathFormula tex="\mathcal{S}" /> is completely specified by an initial distribution{' '}
                <MathFormula tex="\mu_0" /> and a <strong>row-stochastic transition matrix</strong>{' '}
                <MathFormula tex="P" /> where <MathFormula tex="P_{ij} \ge 0" /> and{' '}
                <MathFormula tex="\sum_{j \in \mathcal{S}} P_{ij} = 1" /> for every row <MathFormula tex="i" />.
              </p>
              <Callout kind="production" title="Systems Modeling Trick: Augmenting State">
                Real distributed protocols often look non-Markovian (e.g., exponential backoff after 3 timeouts, or
                Least Recently Used cache eviction). You make them exact DTMCs by embedding the counter or order into the
                state label—trading a larger state space <MathFormula tex="\mathcal{S}" /> for exact matrix algebra.
              </Callout>
            </>
          ),
          terms: ['Discrete-Time Markov Chain (DTMC)'],
          references: [
            {
              label: 'Markov Chains',
              authors: 'J. R. Norris',
              venue: 'Cambridge University Press, Ch. 1',
              year: 1997,
              note: 'Rigorous foundations of Discrete-Time Markov Chains and Chapman–Kolmogorov equations.',
            },
            {
              label: 'Introduction to Probability Models (11th ed.)',
              authors: 'S. M. Ross',
              venue: 'Academic Press, Ch. 4',
              year: 2014,
              note: 'Chapman–Kolmogorov equations and state-space classification.',
            },
          ],
        },
        {
          id: 'stationary-distributions-detailed-balance',
          title: 'Stationary Distributions (πP = π) & Detailed Balance',
          subtitle: 'Global conservation of probability flow versus time-reversible pairwise edge balance',
          tag: 'Concept · Equilibrium Flow',
          fragments: 2,
          takeaway:
            'A stationary distribution π satisfies πP = π (left eigenvector with eigenvalue 1); when detailed balance π_i P_ij = π_j P_ji holds, π is guaranteed stationary and often solves in closed form.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="From Global Balance (πP = π) to Detailed Balance (π_i P_ij = π_j P_ji)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Global Balance: Inflow equals Total Mass at Every State j',
                    tex: '\\pi = \\pi P \\;\\iff\\; \\pi_j = \\sum_{i \\in \\mathcal{S}} \\pi_i P_{ij} \\quad \\text{with } \\sum_{j} \\pi_j = 1,\\; \\pi_j \\ge 0',
                    note: 'Interpretation: if X_t ~ π, then X_(t+1) ~ π too—the distribution is invariant under one transition step.',
                  },
                  {
                    label: 'Rewrite as Net Flow Conservation (Rate In = Rate Out)',
                    tex: '\\pi_j (1 - P_{jj}) = \\sum_{i \\neq j} \\pi_i P_{ij} \\;\\iff\\; \\sum_{i \\neq j} \\pi_j P_{ji} = \\sum_{i \\neq j} \\pi_i P_{ij}',
                    note: 'Because ∑_i P_{ji} = 1, leaving probability 1 − P_{jj} equals the sum of transitions out of j.',
                  },
                  {
                    label: 'Detailed Balance (Stronger Sufficient Condition): Edge-by-Edge Equality',
                    tex: '\\pi_i P_{ij} = \\pi_j P_{ji} \\;\\forall i,j \\quad\\implies\\quad \\sum_i \\pi_i P_{ij} = \\sum_i \\pi_j P_{ji} = \\pi_j \\sum_i P_{ji} = \\pi_j',
                    note: 'Summing detailed balance over i immediately proves πP = π! Chains satisfying this are time-reversible.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Solving πP = π on the H/D/F Cluster
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For the 3-state server chain (<MathFormula tex="H,D,F" />), solving{' '}
                      <MathFormula tex="\pi(P - I) = 0" /> with <MathFormula tex="\pi_H+\pi_D+\pi_F=1" /> yields{' '}
                      <MathFormula tex="\pi = (0.692,\, 0.205,\, 0.103)" />—roughly 10.3% long-run downtime, even though{' '}
                      <MathFormula tex="H \to F" /> has zero direct edge!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Why Markov Chain Monte Carlo (MCMC) Needs Detailed Balance
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Metropolis–Hastings samples an intractable target <MathFormula tex="\pi(x)" /> by choosing
                      acceptance <MathFormula tex="\alpha(x\to y) = \min\!\big(1, \frac{\pi(y)q(y\mid x)}{\pi(x)q(x\mid y)}\big)" />{' '}
                      precisely so <MathFormula tex="\pi(x)P(x,y) = \pi(y)P(y,x)" /> holds without computing the
                      normalizing constant!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the direction of implication: <strong>Detailed Balance implies Global Balance</strong>, not the
                other way around! A deterministic 3-cycle <MathFormula tex="A \to B \to C \to A" /> has uniform stationary
                distribution <MathFormula tex="\pi = (1/3, 1/3, 1/3)" />, yet zero reverse flow—so detailed balance fails
                even though global balance holds.
              </p>
              <Callout kind="invariant" title="Linear Algebra View of π">
                Because rows of <MathFormula tex="P" /> sum to 1, the all-ones column vector{' '}
                <MathFormula tex="\mathbf{1}" /> is always a right eigenvector with eigenvalue <MathFormula tex="1" />{' '}
                (<MathFormula tex="P\mathbf{1} = \mathbf{1}" />). Therefore <MathFormula tex="1" /> is also an eigenvalue
                of <MathFormula tex="P^T" />, guaranteeing at least one non-negative left eigenvector{' '}
                <MathFormula tex="\pi P = \pi" /> on any finite state space!
              </Callout>
            </>
          ),
          terms: ['Stationary Distribution (πP = π)', 'Detailed Balance (Time Reversibility)'],
          references: [
            {
              label: 'Markov Chains and Mixing Times (2nd ed.)',
              authors: 'D. A. Levin, Y. Peres & E. L. Wilmer',
              venue: 'American Mathematical Society, Ch. 1',
              year: 2017,
              note: 'Reversibility, detailed balance equations, and Metropolis–Hastings construction.',
            },
          ],
        },
        {
          id: 'continuous-time-markov-chains',
          title: 'Continuous-Time Markov Chains (CTMCs) & Generator Matrices',
          subtitle: 'Why continuous time forces Exponential holding times and generator balance πQ = 0',
          tag: 'Mechanism · Continuous Time',
          fragments: 2,
          takeaway:
            'In a Continuous-Time Markov Chain (CTMC), holding times in state i must be Exponential(q_i) to stay memoryless, and equilibrium πQ = 0 equates outgoing and incoming probability rates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CtmcGeneratorSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. Embedded Jump Chain vs. Time-Average π
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Watch out! The embedded DTMC jump probabilities <MathFormula tex="P_{ij} = q_{ij}/q_i" /> track the
                      fraction of <em>transitions</em> into state <MathFormula tex="i" />, NOT the fraction of{' '}
                      <em>continuous time</em> spent there (<MathFormula tex="\pi_i \propto \pi^{\text{jump}}_i / q_i" />
                      ). Fast-leaving states hold less time-average mass!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Birth–Death CTMCs Power Queueing Theory
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When arrivals occur as a Poisson(<MathFormula tex="\lambda" />) process and service finishes at
                      Exponential rate <MathFormula tex="\mu" />, the queue length <MathFormula tex="N(t) \in \{0,1,2,\dots\}" />{' '}
                      is a CTMC where detailed balance <MathFormula tex="\pi_k \lambda = \pi_{k+1}\mu" /> solves{' '}
                      <MathFormula tex="M/M/1" /> in two lines!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why can’t a Continuous-Time Markov Chain (CTMC) use deterministic 10 ms or Gaussian dwell times? Because in
                continuous time, knowing the process has already stayed in state <MathFormula tex="i" /> for 8 ms cannot
                change the remaining dwell-time distribution—and the <strong>Exponential distribution</strong> is the
                unique continuous memoryless distribution!
              </p>
              <Callout kind="pitfall" title="Embedded Jump Chain Trap">
                Suppose state <MathFormula tex="A" /> transitions to <MathFormula tex="B" /> at rate{' '}
                <MathFormula tex="100\,\text{s}^{-1}" /> and <MathFormula tex="B" /> transitions back to{' '}
                <MathFormula tex="A" /> at rate <MathFormula tex="1\,\text{s}^{-1}" />. The embedded DTMC visits{' '}
                <MathFormula tex="A" /> and <MathFormula tex="B" /> equally often (50%/50%), yet continuous-time
                stationarity <MathFormula tex="\pi Q = 0" /> gives <MathFormula tex="100\pi_A = 1\pi_B" />, so the system
                spends <MathFormula tex="99.01\%" /> of wall-clock time in <MathFormula tex="B" />!
              </Callout>
            </>
          ),
          terms: ['Continuous-Time Markov Chain (CTMC)'],
          references: [
            {
              label: 'Markov Chains',
              authors: 'J. R. Norris',
              venue: 'Cambridge University Press, Ch. 2 & Ch. 3',
              year: 1997,
              note: 'Q-matrices, exponential holding times, and Kolmogorov forward/backward equations.',
            },
            {
              label: 'Performance Modeling and Design of Computer Systems',
              authors: 'M. Harchol-Balter',
              venue: 'Cambridge University Press, Ch. 11',
              year: 2013,
              note: 'CTMC equilibrium equations πQ = 0 applied to server capacity and birth–death queues.',
            },
          ],
        },
      ],
    },
    {
      id: 'ergodicity-and-spectral-mixing',
      number: '5.1.2',
      title: 'Ergodicity, Spectral Gap (1 − λ₂) & Mixing Time',
      depth: 'mechanism',
      summary:
        'Determine when a Markov chain converges to a unique stationary distribution regardless of initial state, and measure how fast it mixes via the Second-Largest Eigenvalue Modulus (SLEM).',
      prerequisites: ['Section 5.1.1 (DTMCs, CTMCs & Stationary Balance)'],
      terms: [
        'Irreducibility',
        'Aperiodicity',
        'Ergodic Theorem',
        'Spectral Gap (1 − λ₂)',
        'Total Variation (TV) Distance',
        'Mixing Time (τ_mix)',
      ],
      slides: [
        {
          id: 'ergodicity-irreducibility-aperiodicity',
          title: 'Irreducibility, Aperiodicity & the Ergodic Theorem',
          subtitle: 'The three conditions separating unique global convergence from multiple equilibria or infinite oscillation',
          tag: 'Mechanism · Convergence',
          fragments: 3,
          takeaway:
            'An irreducible, aperiodic, positive-recurrent Markov chain is ergodic: it has a unique stationary distribution π, lim_{t→∞} μ₀P^t = π from any start, and time averages match E_π[f].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ErgodicityFailureModesSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Irreducibility (Uniqueness)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Every state <MathFormula tex="j" /> is reachable from every state <MathFormula tex="i" /> in some
                      finite steps (<MathFormula tex="\exists n \ge 0: P^n_{ij} &gt; 0" />). Single strongly connected
                      component rules out trapped basins and guarantees at most one <MathFormula tex="\pi" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Aperiodicity (Pointwise Limit)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      The Greatest Common Divisor (GCD) of all return-time lengths{' '}
                      <MathFormula tex="\{n \ge 1 : P^n_{ii} &gt; 0\}" /> must equal <MathFormula tex="1" />. A single
                      self-loop (<MathFormula tex="P_{ii} &gt; 0" />) or lazy wrapper <MathFormula tex="\frac{1}{2}(I+P)" />{' '}
                      kills periodicity immediately!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Positive Recurrence (Finite Return)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Expected return time <MathFormula tex="E[T_i^+] &lt; \infty" /> (automatic on any finite irreducible
                      chain, but fails for unstable queues <MathFormula tex="\rho \ge 1" />!). Then{' '}
                      <MathFormula tex="\pi_i = 1 / E[T_i^+]" /> and <MathFormula tex="\frac{1}{T}\sum_{t=0}^{T-1} f(X_t) \to \mathbb{E}_\pi[f]" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In infinite-state systems (like a network queue <MathFormula tex="N(t) \in \{0,1,2,\dots\}" />),
                irreducibility and aperiodicity are not enough! At <MathFormula tex="\rho = \lambda/\mu = 1" />, a
                symmetric random walk on <MathFormula tex="\mathbb{N}" /> is irreducible and aperiodic yet{' '}
                <strong>null recurrent</strong> (<MathFormula tex="E[T_0^+] = \infty" />), and for{' '}
                <MathFormula tex="\rho &gt; 1" /> it is <strong>transient</strong>—meaning no stationary distribution{' '}
                <MathFormula tex="\pi" /> exists and the backlog grows without bound!
              </p>
            </>
          ),
          terms: ['Irreducibility', 'Aperiodicity', 'Ergodic Theorem'],
          references: [
            {
              label: 'Probability and Computing (2nd ed.)',
              authors: 'M. Mitzenmacher & E. Upfal',
              venue: 'Cambridge University Press, Ch. 7',
              year: 2017,
              note: 'Ergodicity, irreducibility, periodicity, and finite vs. infinite Markov chain recurrence.',
            },
          ],
        },
        {
          id: 'spectral-gap-mixing-time',
          title: 'Spectral Gap (1 − λ₂) & Mixing Time Bounds',
          subtitle: 'Second-Largest Eigenvalue Modulus (SLEM) dictates how fast Total Variation (TV) distance decays',
          tag: 'Mechanism · Mixing Rate',
          fragments: 2,
          takeaway:
            'For a reversible ergodic chain, distance to π decays exponentially as λ_*^t where λ_* = max(|λ₂|, |λ_n|) is the Second-Largest Eigenvalue Modulus (SLEM), yielding mixing time τ_mix(ε) = O(ln(1/(ε·π_min)) / (1 − λ_*)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SpectralGapComparisonSvg />
              <Derivation
                title="Deriving Exponential Convergence & Mixing Time from the Spectral Gap γ = 1 − λ_*"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Define Total Variation (TV) Distance Between μ_t and π',
                    tex: 'd_{\\text{TV}}(\\mu_t, \\pi) := \\frac{1}{2}\\sum_{x \\in \\mathcal{S}} |\\mu_t(x) - \\pi(x)| = \\max_{A \\subseteq \\mathcal{S}} |\\mu_t(A) - \\pi(A)|',
                    note: 'TV distance ∈ [0, 1] is the worst-case probability discrepancy across all measurable events A.',
                  },
                  {
                    label: 'Expand Reversible P in Real Eigenvalues 1 = λ₁ > λ₂ ≥ … ≥ λ_n > −1',
                    tex: '\\mu_t - \\pi = \\mu_0 P^t - \\pi = \\sum_{k=2}^{n} c_k \\lambda_k^t v_k \\quad\\implies\\quad \\|\\mu_t - \\pi\\|_{2,\\pi} \\le \\lambda_*^t \\|\\mu_0 - \\pi\\|_{2,\\pi}',
                    note: 'Reversibility (π_i P_ij = π_j P_ji) guarantees real eigenvalues and orthogonal eigenvectors in L²(π)!',
                  },
                  {
                    label: 'Bound Mixing Time τ_mix(ε) := min{t : max_x d_TV(P^t(x,·), π) ≤ ε}',
                    tex: 'd_{\\text{TV}}(\\mu_t, \\pi) \\le \\frac{1}{2}\\sqrt{\\frac{1 - \\pi_{\\min}}{\\pi_{\\min}}}\\,\\lambda_*^t \\;\\implies\\; \\tau_{\\text{mix}}(\\varepsilon) \\le \\frac{\\ln(1 / (2\\varepsilon\\sqrt{\\pi_{\\min}}))}{1 - \\lambda_*}',
                    note: 'Using λ_* ≤ e^(-(1 − λ_*)): halving the spectral gap γ = 1 − λ_* doubles the mixing time!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Conductance Bottlenecks (Cheeger Inequality)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If a graph has a sparse cut <MathFormula tex="\Phi" /> (like our Barbell’s 1% bridge), Cheeger’s
                      inequality binds <MathFormula tex="\frac{\Phi^2}{2} \le 1 - \lambda_2 \le 2\Phi" />. Narrow cuts
                      pin <MathFormula tex="\lambda_2 \approx 1" /> and trap random walks for{' '}
                      <MathFormula tex="\Omega(1/\Phi)" /> steps!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Lazy Chains &amp; Expanders Matter
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Near-bipartite graphs can have <MathFormula tex="\lambda_n \approx -1" /> even when{' '}
                      <MathFormula tex="1-\lambda_2" /> is large. Setting{' '}
                      <MathFormula tex="P_{\text{lazy}} = \frac{1}{2}(I+P)" /> forces all eigenvalues into{' '}
                      <MathFormula tex="[0, 1]" />, making <MathFormula tex="\lambda_* = \lambda_2" />. Meanwhile,
                      constant-degree expanders mix in <MathFormula tex="O(\log N)" /> steps!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the sharp contrast between <strong>existence</strong> (ergodicity) and{' '}
                <strong>practical speed</strong> (spectral gap). Both a complete graph and a barbell graph with a{' '}
                <MathFormula tex="10^{-6}" /> bridge are ergodic with identical uniform <MathFormula tex="\pi" />—yet one
                mixes in 3 steps while the other takes millions!
              </p>
              <Callout kind="research" title="Continuous-Time Spectral Gap">
                For a reversible CTMC with generator <MathFormula tex="Q" />, eigenvalues satisfy{' '}
                <MathFormula tex="0 = \nu_1 &gt; \nu_2 \ge \dots \ge \nu_n" />, and convergence scales as{' '}
                <MathFormula tex="e^{\nu_2 t} = e^{-|\nu_2| t}" />—no negative-eigenvalue oscillation is possible in
                continuous time!
              </Callout>
            </>
          ),
          terms: ['Spectral Gap (1 − λ₂)', 'Total Variation (TV) Distance', 'Mixing Time (τ_mix)'],
          references: [
            {
              label: 'Markov Chains and Mixing Times (2nd ed.)',
              authors: 'D. A. Levin, Y. Peres & E. L. Wilmer',
              venue: 'American Mathematical Society, Ch. 4 & Ch. 12',
              year: 2017,
              note: 'Total variation distance, spectral gap relaxation time, and Cheeger bottleneck bounds.',
            },
            {
              label: 'Geometric Bounds for Eigenvalues of Markov Chains',
              authors: 'P. Diaconis & D. Stroock',
              venue: 'Annals of Applied Probability, 1(1): 36–61',
              year: 1991,
              note: 'Poincaré and Cheeger bounds linking graph bottlenecks to λ₂.',
            },
          ],
        },
        {
          id: 'python-power-iteration-mixing',
          title: 'Executable Audit: Power Iteration & Spectral Mixing in Python',
          subtitle: 'Measure Total Variation (TV) decay empirically for Fast Expander vs. Barbell Bottleneck chains',
          tag: 'Internals · Executable Code',
          fragments: 0,
          takeaway:
            'Power iteration μ_{t+1} = μ_t P directly exposes the (λ₂)^t convergence bottleneck: a 1% bridge makes Barbell 21× slower to hit 1% TV error than an Expander with identical stationary π.',
          visual: (
            <CodeWalkthrough
              title="Simulating Power Iteration & Total Variation Distance to π"
              filename="spectral_mixing_audit.py"
              language="python"
              code={`def mat_vec(mu: list[float], P: list[list[float]]) -> list[float]:
    n = len(mu)
    return [sum(mu[i] * P[i][j] for i in range(n)) for j in range(n)]

def tv_distance(mu: list[float], pi: list[float]) -> float:
    return 0.5 * sum(abs(a - b) for a, b in zip(mu, pi))

def steps_to_mix(P: list[list[float]], pi: list[float], eps: float = 0.01) -> int:
    mu = [1.0] + [0.0] * (len(pi) - 1)
    for t in range(1, 5000):
        mu = mat_vec(mu, P)
        if tv_distance(mu, pi) <= eps:
            return t
    return -1

pi = [0.25, 0.25, 0.25, 0.25]
P_expander = [[0.25, 0.50, 0.25, 0.00], [0.50, 0.25, 0.00, 0.25],
              [0.25, 0.00, 0.25, 0.50], [0.00, 0.25, 0.50, 0.25]]
P_barbell  = [[0.49, 0.50, 0.01, 0.00], [0.50, 0.49, 0.00, 0.01],
              [0.01, 0.00, 0.49, 0.50], [0.00, 0.01, 0.50, 0.49]]

print("Expander tau_mix(0.01):", steps_to_mix(P_expander, pi))  # -> 6
print("Barbell  tau_mix(0.01):", steps_to_mix(P_barbell, pi))   # -> 194`}
              steps={[
                {
                  title: '1. Exact Distribution Evolution μ_{t+1} = μ_t P',
                  lines: [1, 2, 3],
                  tag: 'Power Iteration',
                  explanation:
                    'Right-multiplies the row probability vector μ_t by row-stochastic matrix P without Monte Carlo sampling noise.',
                },
                {
                  title: '2. Compute Total Variation Distance d_TV(μ_t, π)',
                  lines: [5, 6],
                  tag: 'TV Metric',
                  explanation:
                    'Calculates 0.5 * Σ |μ_t(i) − π(i)|, the exact worst-case probability error across all subsets of states.',
                },
                {
                  title: '3. Measure Mixing Time τ_mix(ε = 0.01)',
                  lines: [8, 9, 10, 11, 12, 13, 14],
                  tag: 'Mixing Horizon',
                  explanation:
                    'Starts at deterministic state μ₀ = (1, 0, 0, 0) (worst-case corner) and counts steps until d_TV ≤ 1%.',
                },
                {
                  title: '4. Expander (λ₂ = 0.50) vs. Barbell (λ₂ = 0.98)',
                  lines: [16, 17, 18, 19, 20, 22, 23],
                  tag: 'Spectral Gap Contrast',
                  explanation:
                    'Both symmetric matrices share π = (0.25, 0.25, 0.25, 0.25), yet Expander hits 1% TV in 6 steps while Barbell needs 194 steps (scaled by 1 / (1 − λ₂) = 50 vs. 2)!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why Barbell takes 194 steps while Expander takes 6 steps from <MathFormula tex="\mu_0 = (1,0,0,0)" />:
                in Expander, <MathFormula tex="0.5 \cdot (0.50)^6 = 0.0078 \le 0.01" />, whereas in Barbell,{' '}
                <MathFormula tex="0.5 \cdot (0.98)^{194} = 0.0099 \le 0.01" />. Both numbers come directly from the exact
                spectral gap <MathFormula tex="1 - \lambda_2" />!
              </p>
            </>
          ),
        },
        {
          id: 'check-markov-spectral-mixing',
          title: 'Diagnostic Check: Ergodicity & Spectral Mixing Bottlenecks',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'A tiny spectral gap (1 − λ₂ ≪ 1) causes severe metastability: short-run MCMC traces appear converged within one cluster while grossly misrepresenting the global stationary π.',
          visual: (
            <CheckQuestion
              scenario="You run a Bayesian Markov Chain Monte Carlo (MCMC) sampler on a bimodal posterior whose two modes A and B each hold 50% stationary mass (π(A) = π(B) = 0.50), separated by a low-probability valley yielding λ₂ = 0.9995 (spectral gap 1 − λ₂ = 0.0005). You initialize a chain inside mode A and burn in 500 steps."
              prompt="What happens to your empirical estimate of π(A) over the next 500 samples?"
              options={[
                {
                  id: 'a',
                  label: 'It concentrates tightly around π(A) ≈ 0.50 because 500 burn-in steps exceed typical graph diameter',
                  detail: 'Once a chain is irreducible and aperiodic, any 500 steps are enough for the Ergodic Theorem.',
                },
                {
                  id: 'b',
                  label: 'It stays trapped near ~1.0 inside mode A because mixing time scales as 1/(1 − λ₂) = 2,000+ steps',
                  detail: 'With λ₂ = 0.9995, (0.9995)¹⁰⁰⁰ ≈ 0.606 — local cluster mixing tricks diagnostics while global TV remains huge.',
                },
                {
                  id: 'c',
                  label: 'It oscillates deterministically between 0 and 1 due to parity periodicity (λ = −1)',
                  detail: 'Bimodal valleys always create period d = 2 chains unless self-loops are removed.',
                },
                {
                  id: 'd',
                  label: 'It violates detailed balance π_i P_ij = π_j P_ji, causing π to diverge to infinity',
                  detail: 'Small spectral gaps break reversibility in Metropolis–Hastings transitions.',
                },
              ]}
              correctId="b"
              explanation="Even though the chain is irreducible, aperiodic, and reversible, its tiny spectral gap γ = 1 − λ₂ = 0.0005 sets the relaxation time τ_rel = 1/(1 − λ₂) = 2,000 steps. Over 500–1,000 steps, (0.9995)^1000 ≈ 0.61 of mass initialized in A has not crossed the valley—producing deceptive local stability inside A while missing mode B completely!"
            />
          ),
          notes: (
            <>
              <p>
                This phenomenon—called <strong>metastability</strong>—is the #1 silent failure mode in MCMC diagnostics.
                Running multiple chains from dispersed starting points (Gelman–Rubin <MathFormula tex="\hat{R}" />{' '}
                diagnostic) catches cross-mode trapping that single-chain trace plots miss.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
