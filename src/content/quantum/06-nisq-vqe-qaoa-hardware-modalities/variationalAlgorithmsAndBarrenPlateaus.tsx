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

function NisqHybridLoopSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Hybrid Quantum-Classical Variational Loop between a shallow Quantum Processing Unit circuit and a classical Central Processing Unit optimizer"
    >
      <defs>
        <marker id="nisq-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="nisq-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Box: QPU */}
      <rect x="20" y="20" width="340" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="190" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Quantum Processing Unit (QPU) — Shallow Ansatz
      </text>
      <text x="190" y="59" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Noisy Intermediate-Scale Quantum (NISQ): 50–1,000+ physical qubits
      </text>

      <rect x="40" y="74" width="110" height="50" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="95" y="95" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        U(θ)|0⟩⊗n
      </text>
      <text x="95" y="112" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Depth L &lt; T₂/t_gate
      </text>

      <line x1="150" y1="99" x2="188" y2="99" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#nisq-arr-acc)" />

      <rect x="194" y="74" width="146" height="50" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="267" y="95" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Measure S Shots
      </text>
      <text x="267" y="112" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Estimate ⟨H⟩_θ = Σ c_k ⟨P_k⟩
      </text>

      <rect x="40" y="138" width="300" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="190" y="156" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Examples: Variational Quantum Eigensolver (VQE)
      </text>
      <text x="190" y="171" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        &amp; Quantum Approximate Optimization Algorithm (QAOA)
      </text>

      {/* Feedback Arrows */}
      <path
        d="M 362 84 C 394 84, 412 84, 448 84"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.2"
        markerEnd="url(#nisq-arr-ok)"
      />
      <text x="405" y="75" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        ⟨H⟩_θ bitstrings
      </text>

      <path
        d="M 454 134 C 416 134, 396 134, 366 134"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.2"
        markerEnd="url(#nisq-arr-acc)"
      />
      <text x="410" y="151" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Updated θ_{'{k+1}'}
      </text>

      {/* Right Box: Classical CPU/GPU */}
      <rect x="456" y="20" width="344" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="628" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Classical Central / Graphics Processing Unit (CPU/GPU)
      </text>
      <text x="628" y="59" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Outer-loop non-convex optimizer (noise-aware updates)
      </text>

      <rect x="476" y="74" width="304" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="628" y="95" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        θ_{'{k+1}'} = θ_k − η · ∇_θ ⟨H⟩_θ
      </text>
      <text x="628" y="112" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Parameter-Shift Gradient, SPSA, or COBYLA step
      </text>

      <rect x="476" y="138" width="304" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="628" y="156" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        Replaces Deep QPE Coherence With Classical Iterations
      </text>
      <text x="628" y="171" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Quantum circuit resets each shot before T₁/T₂ decay destroys state
      </text>
    </svg>
  );
}

function QaoaP3MaxCutSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Hand-traceable 3-node path graph P3 Max-Cut instance mapped to a p=1 Quantum Approximate Optimization Algorithm circuit"
    >
      {/* Left: P3 Graph */}
      <rect x="16" y="12" width="276" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="154" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        3-Node Path P₃ Max-Cut (OPT = 2)
      </text>

      {/* Cut dashed line */}
      <line x1="112" y1="62" x2="112" y2="146" stroke="var(--ok)" strokeWidth="2.2" strokeDasharray="5 3" />
      <line x1="196" y1="62" x2="196" y2="146" stroke="var(--ok)" strokeWidth="2.2" strokeDasharray="5 3" />

      {/* Edges */}
      <line x1="68" y1="104" x2="154" y2="104" stroke="var(--text)" strokeWidth="2.5" />
      <line x1="154" y1="104" x2="240" y2="104" stroke="var(--text)" strokeWidth="2.5" />

      {/* Nodes */}
      <circle cx="68" cy="104" r="18" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="68" y="108" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0 (A)
      </text>

      <circle cx="154" cy="104" r="18" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="154" y="108" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1 (B)
      </text>

      <circle cx="240" cy="104" r="18" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="240" y="108" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2 (A)
      </text>

      <rect x="34" y="148" width="240" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="154" y="167" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Optimal Bitstrings: |010⟩ or |101⟩
      </text>

      {/* Right: QAOA p=1 Circuit */}
      <rect x="310" y="12" width="494" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="557" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        QAOA Depth p = 1 Ansatz: U_B(β) U_C(γ) |+⟩⊗³
      </text>

      {[0, 1, 2].map((q) => {
        const y = 66 + q * 38;
        return (
          <g key={q}>
            <text x="330" y={y + 4} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              |0⟩ q{q}
            </text>
            <line x1="370" y1={y} x2="778" y2={y} stroke="var(--border-strong)" strokeWidth="1.6" />
            <rect x="384" y={y - 12} width="26" height="24" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
            <text x="397" y={y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              H
            </text>
            {/* Mixer RX(2 beta) */}
            <rect x="652" y={y - 12} width="58" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
            <text x="681" y={y + 4} textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              R_X(2β)
            </text>
            {/* Measurement */}
            <rect x="730" y={y - 12} width="32" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x="746" y={y + 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              M_Z
            </text>
          </g>
        );
      })}

      {/* Cost operator R_ZZ(gamma) on (0,1) and (1,2) */}
      <rect x="440" y="54" width="76" height="62" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="478" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        R_ZZ(γ)
      </text>
      <text x="478" y="97" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        edge (0,1)
      </text>

      <rect x="540" y="92" width="76" height="62" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="578" y="120" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        R_ZZ(γ)
      </text>
      <text x="578" y="135" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        edge (1,2)
      </text>
    </svg>
  );
}

function BarrenPlateauLandscapeSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between a trainable shallow variational landscape with clear gradients and an exponentially flat barren plateau submerged below shot noise"
    >
      {/* Left: Trainable */}
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="32" y="33" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        A. Trainable Shallow / Structured Ansatz
      </text>
      <text x="32" y="49" fontSize="9.4" fill="var(--text-muted)">
        Var[∂_θ ⟨H⟩] ≥ 1 / poly(n) — signal towers over shot noise
      </text>
      <rect x="34" y="64" width="346" height="112" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <path d="M 46 84 Q 130 74, 176 140 T 250 162 T 368 88" fill="none" stroke="var(--ok)" strokeWidth="2.8" />
      <circle cx="242" cy="160" r="5" fill="var(--accent)" />
      <text x="242" y="146" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Clear Global Minimum
      </text>

      {/* Right: Barren Plateau */}
      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="438" y="33" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        B. Deep Random Ansatz → Barren Plateau
      </text>
      <text x="438" y="49" fontSize="9.4" fill="var(--text-muted)">
        Var[∂_θ ⟨H⟩] ∈ O(2⁻ⁿ) — flat everywhere except an exp-narrow gorge
      </text>
      <rect x="440" y="64" width="346" height="112" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      {/* Shot noise band */}
      <rect x="440" y="96" width="346" height="22" fill="var(--danger-soft)" />
      <text x="774" y="90" textAnchor="end" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Shot-Noise Floor ±1/√S
      </text>
      {/* Flat curve with tiny narrow gorge */}
      <path d="M 452 107 L 604 107 L 614 166 L 624 107 L 774 107" fill="none" stroke="var(--warn)" strokeWidth="2.5" />
      <text x="614" y="172" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Exp-Narrow Gorge (~2⁻ⁿ)
      </text>
    </svg>
  );
}

function QemZneVsPecSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Quantum Error Mitigation workflows comparing Zero-Noise Extrapolation unitary folding and Probabilistic Error Cancellation quasi-probability inversion"
    >
      {/* Left: ZNE */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="32" y="33" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        1. Zero-Noise Extrapolation (ZNE)
      </text>
      <text x="32" y="49" fontSize="9.4" fill="var(--text-muted)">
        Intentionally amplify gate noise (λ = 1, 3, 5) &amp; extrapolate to λ → 0
      </text>

      <rect x="32" y="64" width="350" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="207" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Unitary Gate Folding: G → G · (G† G)ᵏ
      </text>
      <text x="207" y="102" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Same ideal unitary (G†G = I), but 3× or 5× physical noise duration
      </text>

      <rect x="32" y="130" width="350" height="50" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="150" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Low Overhead · Heuristic Model (Exp / Richardson Fit)
      </text>
      <text x="207" y="166" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        No noise tomography required, but bias persists if decay model mismatches
      </text>

      {/* Right: PEC */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="438" y="33" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        2. Probabilistic Error Cancellation (PEC)
      </text>
      <text x="438" y="49" fontSize="9.4" fill="var(--text-muted)">
        Invert calibrated noise channel Λ⁻¹ via quasi-probability sampling
      </text>

      <rect x="438" y="64" width="350" height="54" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="613" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        U_ideal = Σᵢ ηᵢ Bᵢ ,  γ_PEC = Σᵢ |ηᵢ| ≥ 1
      </text>
      <text x="613" y="102" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Sample noisy basis gates Bᵢ with sign(ηᵢ) weighting in post-processing
      </text>

      <rect x="438" y="130" width="350" height="50" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="613" y="150" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        Unbiased Estimator, Exponential Shot Tax O(γ²ᴳ)
      </text>
      <text x="613" y="166" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Requires sparse Pauli noise learning + breaks down above ~100–200 layers
      </text>
    </svg>
  );
}

const QAOA_PYTHON_CODE = `import numpy as np

def maxcut_p3_expectation(bitstrings: list[str]) -> float:
    """Compute <H_C> = sum_{(u,v)} 0.5*(1 - Z_u*Z_v) for 3-node path (0-1-2)."""
    total = 0.0
    for bits in bitstrings:
        z = [1 if b == "0" else -1 for b in bits]
        cut = 0.5 * (1 - z[0] * z[1]) + 0.5 * (1 - z[1] * z[2])
        total += cut
    return total / len(bitstrings)

def qaoa_step(qpu, gamma: float, beta: float, shots: int = 4096) -> tuple[float, float]:
    """Hybrid loop: estimate objective + exact parameter-shift gradient."""
    samples = qpu.run_p1_circuit(gamma, beta, shots=shots)
    obj = maxcut_p3_expectation(samples)
    # Parameter-shift for R_X(2*beta): exact derivative from +/- pi/4 shifts
    plus = maxcut_p3_expectation(qpu.run_p1_circuit(gamma, beta + np.pi / 4, shots))
    minus = maxcut_p3_expectation(qpu.run_p1_circuit(gamma, beta - np.pi / 4, shots))
    grad_beta = (plus - minus)
    return obj, grad_beta`;

export const variationalAlgorithmsAndBarrenPlateausTopic: Topic = {
  id: 'variational-algorithms-barren-plateaus',
  number: '9.1',
  title: 'Variational Quantum Algorithms (VQE, QAOA) & Barren Plateaus',
  summary:
    'Bridge from fault-tolerant Shor/QPE resource bottlenecks to hybrid quantum-classical NISQ loops: derive VQE Rayleigh–Ritz ground-state bounds and QAOA Max-Cut circuits, analyze exponential Barren Plateaus and O(1/ε²) shot noise, and evaluate modern Quantum Error Mitigation (ZNE & PEC).',
  status: 'ready',
  sections: [
    {
      id: 'nisq-hybrid-loops-vqe-qaoa',
      number: '9.1.1',
      title: 'The NISQ Bridge: Hybrid Quantum–Classical Loops, VQE & QAOA',
      depth: 'concept',
      summary:
        'Understand why full Shor/QPE requires millions of physical qubits, how shallow variational circuits exploit CPU–QPU feedback loops, and trace VQE molecular chemistry alongside QAOA Max-Cut optimization.',
      prerequisites: ['quantum-02-entanglement', 'quantum-04-qec'],
      terms: [
        'Noisy Intermediate-Scale Quantum (NISQ)',
        'Variational Quantum Eigensolver (VQE)',
        'Quantum Approximate Optimization Algorithm (QAOA)',
        'Rayleigh–Ritz Variational Principle',
        'Unitary Coupled Cluster Singles and Doubles (UCCSD)',
      ],
      slides: [
        {
          id: 'nisq-bridge-hybrid-loop',
          title: 'The Noisy Intermediate-Scale Quantum (NISQ) Bridge: Hybrid Loops',
          subtitle:
            'Why Quantum Phase Estimation (QPE) & Shor await millions of qubits — and how Quantum Processing Unit (QPU) + Central Processing Unit (CPU) loops fill the gap',
          tag: 'Concept · NISQ Architecture',
          fragments: 2,
          takeaway:
            'NISQ processors trade deep coherent quantum circuits for shallow parameterized Quantum Processing Unit (QPU) runs steered by a classical Central/Graphics Processing Unit (CPU/GPU) optimizer.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <NisqHybridLoopSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Shor &amp; QPE Must Wait for Fault Tolerance</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Factoring 2048-bit RSA with Shor’s algorithm or running deep{' '}
                      <strong>Quantum Phase Estimation (QPE)</strong> requires <MathFormula tex="10^8\text{–}10^{10}" />{' '}
                      gates and millions of physical qubits under Surface Code error correction (Chapter 7). On today’s{' '}
                      <MathFormula tex="50\text{–}1{,}000+" /> qubit <strong>NISQ</strong> devices (John Preskill, 2018),
                      two-qubit error rates (<MathFormula tex="p \sim 10^{-3}\text{–}10^{-2}" />) cap reliable circuit
                      depth to a few dozen entangling layers before decoherence erases interference.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Offloading Depth to Classical Iteration
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Instead of one monolithic coherent circuit, a <strong>variational algorithm</strong> resets the
                      QPU every shot, runs a shallow ansatz <MathFormula tex="U(\vec{\theta})|0\rangle^{\otimes n}" />,
                      estimates an observable <MathFormula tex="\langle H \rangle_{\vec{\theta}}" />, and lets a
                      classical optimizer—such as{' '}
                      <strong>Simultaneous Perturbation Stochastic Approximation (SPSA)</strong> or{' '}
                      <strong>Constrained Optimization By Linear Approximation (COBYLA)</strong>—update{' '}
                      <MathFormula tex="\vec{\theta}" /> across thousands of outer iterations.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Coined by John Preskill in 2018, the term <strong>NISQ</strong> characterizes hardware that is too large
                to brute-force simulate on classical supercomputers in full generality (<MathFormula tex="2^n" /> state
                vectors for <MathFormula tex="n &gt; 50" />), yet too noisy for full{' '}
                <strong>Fault-Tolerant Quantum Computing (FTQC)</strong>.
              </p>
              <Callout kind="invariant" title="Coherence Budget Invariant">
                Every NISQ circuit must satisfy <MathFormula tex="L_{\text{circuit}} \cdot t_{\text{2Q}} \ll T_2" /> and
                total two-qubit gate count <MathFormula tex="N_{\text{2Q}} \cdot p_{\text{2Q}} \lesssim O(1)" />;
                otherwise output bitstrings converge exponentially toward the maximally mixed uniform distribution.
              </Callout>
            </>
          ),
          terms: [
            'Noisy Intermediate-Scale Quantum (NISQ)',
            'Variational Quantum Eigensolver (VQE)',
            'Quantum Approximate Optimization Algorithm (QAOA)',
          ],
          references: [
            {
              label: 'Quantum Computing in the NISQ era and beyond',
              authors: 'Preskill, J.',
              venue: 'Quantum, 2, 79',
              year: 2018,
            },
          ],
        },
        {
          id: 'vqe-rayleigh-ritz-chemistry',
          title: 'Variational Quantum Eigensolver (VQE): Rayleigh–Ritz & Molecular Chemistry',
          subtitle:
            'Decomposing electronic Hamiltonians into Pauli strings and bounding ground-state energy with Unitary Coupled Cluster Singles and Doubles (UCCSD)',
          tag: 'Formal Theory · VQE Chemistry',
          fragments: 1,
          takeaway:
            'By the Rayleigh–Ritz theorem, any trial state |ψ(θ)⟩ upper-bounds the true ground-state energy E₀; decomposing H = Σ c_k P_k reduces electronic structure to parallel Pauli measurements.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Deriving VQE Ground-State Estimation for a 2-Qubit H₂ Molecule"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Rayleigh–Ritz Variational Upper Bound',
                    tex: 'E(\\vec{\\theta}) = \\langle \\psi(\\vec{\\theta}) | \\hat{H} | \\psi(\\vec{\\theta}) \\rangle = \\sum_{i} |\\alpha_i(\\vec{\\theta})|^2 E_i \\ge E_0',
                    note: 'Expanding |ψ(θ)⟩ in the eigenbasis {|φᵢ⟩} of Hermitian Hamiltonian Ĥ proves no ansatz can ever dip below true ground-state energy E₀.',
                  },
                  {
                    label: 'Fermion-to-Qubit Mapping (Jordan–Wigner / Bravyi–Kitaev)',
                    tex: '\\hat{H}_{\\text{H}_2} = g_0 I + g_1 Z_0 + g_2 Z_1 + g_3 Z_0 Z_1 + g_4 X_0 X_1 + g_5 Y_0 Y_1',
                    note: 'Electronic creation/annihilation operators map to linear combinations of O(N⁴) tensor-product Pauli strings P_k ∈ {I, X, Y, Z}⊗n.',
                  },
                  {
                    label: 'Hand-Traceable H₂ Trial State (UCCSD / Ry-CNOT Ansatz)',
                    tex: '|\\psi(\\theta)\\rangle = \\cos\\frac{\\theta}{2}|01\\rangle - \\sin\\frac{\\theta}{2}|10\\rangle \\implies \\langle X_0 X_1 \\rangle = -\\sin\\theta,\\; \\langle Z_0 Z_1 \\rangle = -1',
                    note: 'A single parameter θ mixes Hartree–Fock |01⟩ with double excitation |10⟩. Measuring Z-basis and rotated X/Y-basis circuits yields E(θ) for bond length R.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Physically Motivated: UCCSD Ansatz</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Unitary Coupled Cluster Singles and Doubles (UCCSD)</strong> preserves electron particle
                      number and spin symmetries via <MathFormula tex="e^{\hat{T}(\theta) - \hat{T}^\dagger(\theta)}" />,
                      achieving high chemical accuracy but compiling into deep CNOT ladders after Trotterization.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Hardware-Efficient Ansatz (HEA)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Layers native single-qubit rotations <MathFormula tex="R_Y(\theta), R_Z(\phi)" /> with native
                      nearest-neighbor entanglers (<MathFormula tex="\text{CZ}" /> or <MathFormula tex="\text{ECR}" />).
                      Much shallower on real chips, yet prone to Barren Plateaus as depth grows!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Introduced by Peruzzo et al. (2014), <strong>VQE</strong> turns quantum chemistry into a hybrid linear
                combination of expectations: because <MathFormula tex="\hat{H} = \sum_k c_k P_k" />, linearity of
                expectation lets the QPU measure each commuting Pauli group separately using basis-change rotations (e.g.,{' '}
                <MathFormula tex="H" /> before <MathFormula tex="Z" />-measurement to measure <MathFormula tex="X" />).
              </p>
              <Callout kind="production" title="Chemical Accuracy Target (1.6 mHa)">
                Drug-discovery and catalysis reaction rates depend exponentially on energy barriers (<MathFormula tex="e^{-\Delta E / k_B T}" />),
                demanding <strong>chemical accuracy</strong> within <MathFormula tex="1.6\text{ mHa}" /> (~1 kcal/mol).
              </Callout>
            </>
          ),
          terms: [
            'Variational Quantum Eigensolver (VQE)',
            'Rayleigh–Ritz Variational Principle',
            'Unitary Coupled Cluster Singles and Doubles (UCCSD)',
          ],
          references: [
            {
              label: 'A variational eigenvalue solver on a photonic quantum processor',
              authors: 'Peruzzo, A. et al.',
              venue: 'Nature Communications, 5, 4213',
              year: 2014,
            },
          ],
        },
        {
          id: 'qaoa-max-cut-combinatorial-routing',
          title: 'Quantum Approximate Optimization Algorithm (QAOA): Max-Cut Routing',
          subtitle:
            'Alternating cost and mixer unitaries on a 3-node hand-traceable graph, plus Python hybrid loop with Simultaneous Perturbation Stochastic Approximation (SPSA)',
          tag: 'Mechanism · Combinatorial QAOA',
          fragments: 1,
          takeaway:
            'QAOA alternates p layers of problem-specific phase separation U_C(γ) = e^(−iγH_C) and transverse-field mixing U_B(β) = e^(−iβΣXᵢ), concentrating probability onto high-cut bitstrings.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <QaoaP3MaxCutSvg />
              <Fragment index={1} focusMode="highlight">
                <CodeWalkthrough
                  title="Hybrid QAOA Expectation & Exact Parameter-Shift Gradient Loop"
                  filename="qaoa_maxcut_loop.py"
                  language="python"
                  code={QAOA_PYTHON_CODE}
                  steps={[
                    {
                      title: 'Evaluate Cut Value per Bitstring Sample',
                      lines: [3, 4, 5, 6, 7, 8, 9, 10],
                      tag: 'Diagonal Cost H_C',
                      explanation:
                        'Every edge (u, v) contributes 0.5*(1 - Z_u Z_v) ∈ {0, 1}: 1 when endpoints lie in opposite partitions (+1 and -1), 0 when equal. For P₃ (0-1-2), |010⟩ and |101⟩ achieve OPT = 2.',
                    },
                    {
                      title: 'Run Shallow p=1 QAOA Circuit on QPU',
                      lines: [12, 13, 14, 15],
                      tag: 'QPU Sampling',
                      explanation:
                        'Prepare |+⟩⊗³, apply R_ZZ(γ) along graph edges to encode phase shifts proportional to cut size, then apply transverse mixer R_X(2β) to interfere cut amplitudes constructively.',
                    },
                    {
                      title: 'Compute Analytic Parameter-Shift Gradient',
                      lines: [16, 17, 18, 19, 20],
                      tag: 'Exact Derivative',
                      explanation:
                        'Using finite differences with tiny step δ fails under 1/√S shot noise. Shifting β by ±π/4 gives the exact analytic derivative ∂⟨H_C⟩/∂β without needing noisy infinitesimal steps.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Proposed by Farhi, Goldstone &amp; Gutmann (2014), <strong>QAOA</strong> discretizes adiabatic quantum
                evolution (Trotterized annealing) into <MathFormula tex="2p" /> variational angles{' '}
                <MathFormula tex="(\vec{\gamma}, \vec{\beta})" />. On 3-node path <MathFormula tex="P_3" />, analytic
                expansion of <MathFormula tex="p=1" /> gives{' '}
                <MathFormula tex="\langle H_C \rangle = 1 + \sin(2\beta)\sin(\gamma)\cos(\gamma)" />, which reaches{' '}
                <MathFormula tex="1.5" /> at <MathFormula tex="\gamma=\pi/4, \beta=\pi/8" /> (and converges to{' '}
                <MathFormula tex="\text{OPT}=2" /> as <MathFormula tex="p" /> grows).
              </p>
              <p>
                For routing and scheduling graphs with 100+ variables, practitioners pair low-depth QAOA with warm
                starts from classical Goemans–Williamson semidefinite relaxations or <strong>SPSA</strong> (which
                estimates gradients in only 2 circuit evaluations per step regardless of parameter count).
              </p>
            </>
          ),
          terms: [
            'Quantum Approximate Optimization Algorithm (QAOA)',
            'Simultaneous Perturbation Stochastic Approximation (SPSA)',
          ],
          references: [
            {
              label: 'A Quantum Approximate Optimization Algorithm',
              authors: 'Farhi, E., Goldstone, J., & Gutmann, S.',
              venue: 'MIT Center for Theoretical Physics Preprint (MIT-CTP/4610)',
              year: 2014,
            },
          ],
        },
        {
          id: 'check-vqe-qaoa-fundamentals',
          title: 'Diagnostic Check: VQE Energy Bounds & QAOA Operators',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 9.1.1',
          fragments: 0,
          takeaway:
            'VQE relies on Rayleigh–Ritz energy upper-bounding via Pauli decomposition, while QAOA alternates diagonal cost phase-separation with non-commuting transverse-field mixing.',
          visual: (
            <CheckQuestion
              scenario="A quantum algorithms engineer runs a p = 1 QAOA Max-Cut circuit on a 4-node graph, but accidentally omits the transverse-field mixer unitary U_B(β) = exp(−iβ Σ Xᵢ) and only applies U_C(γ) = exp(−iγ H_C) to |+⟩⊗⁴."
              prompt="What happens to the Z-basis measurement probabilities and expected cut value as γ varies?"
              options={[
                {
                  id: 'a',
                  label: 'The cut probability concentrates sharply onto the optimal Max-Cut bitstring at γ = π/4',
                  detail: 'Only happens when U_B(β) converts relative phases into Z-basis amplitude interference.',
                },
                {
                  id: 'b',
                  label: 'Measurement probabilities stay strictly uniform (1/16 each) for all γ because U_C(γ) is diagonal in the Z-basis',
                  detail: 'Correct: U_C(γ) only alters relative phases on |+⟩⊗⁴; without the non-commuting mixer U_B(β), |⟨z|U_C(γ)|+⟩⊗⁴|² = 1/2⁴ stays constant.',
                },
                {
                  id: 'c',
                  label: 'The Rayleigh–Ritz bound is violated, yielding an expected cut strictly larger than OPT',
                  detail: 'Expectation over valid probability distributions can never exceed the maximum eigenvalue OPT.',
                },
                {
                  id: 'd',
                  label: 'Depolarizing noise reverses sign and turns U_C(γ) into an exact Grover diffusion operator',
                  detail: 'Depolarizing noise shrinks expectation values toward the uniform maximally mixed state, never acting as Grover diffusion.',
                },
              ]}
              correctId="b"
              explanation="Because H_C is a sum of diagonal Z_u Z_v operators, U_C(γ) = exp(−iγ H_C) only multiplies each computational basis state |z⟩ in |+⟩⊗ⁿ by a complex phase e^(−iγ C(z)), leaving all Z-basis measurement probabilities |⟨z|ψ⟩|² = 1/2ⁿ unchanged. The non-commuting X-mixer U_B(β) is essential to interfere those phase-marked amplitudes into higher-cut probabilities."
            />
          ),
          notes: (
            <>
              <p>
                Notice the exact parallel between QAOA and Grover’s algorithm (Chapter 3): applying a diagonal cost
                unitary <MathFormula tex="U_C(\gamma) = e^{-i\gamma H_C}" /> only tags each computational basis state{' '}
                <MathFormula tex="|z\rangle" /> with a relative phase <MathFormula tex="e^{-i\gamma C(z)}" />. Measuring
                immediately in the <MathFormula tex="Z" />-basis ignores those phases completely and yields uniform
                random bitstrings (<MathFormula tex="1/2^n" /> each) for every angle <MathFormula tex="\gamma" />!
              </p>
              <p>
                Only the non-commuting transverse-field mixer <MathFormula tex="U_B(\beta) = e^{-i\beta\sum X_i}" />{' '}
                mixes amplitudes across bitstrings so constructive interference concentrates probability onto high-cut
                solutions. That phase-marking followed by non-diagonal mixing is the universal heartbeat of quantum
                algorithms.
              </p>
            </>
          ),
          terms: ['Quantum Approximate Optimization Algorithm (QAOA)', 'Rayleigh–Ritz Variational Principle'],
        },
      ],
    },
    {
      id: 'barren-plateaus-shot-noise-qem',
      number: '9.1.2',
      title: 'Barren Plateaus, Shot-Noise Overhead & Quantum Error Mitigation',
      depth: 'sota',
      summary:
        'Prove why deep random ansatzes suffer exponentially vanishing gradients (Barren Plateaus), quantify the O(1/ε²) shot-noise barrier, and apply Zero-Noise Extrapolation (ZNE) and Probabilistic Error Cancellation (PEC).',
      prerequisites: ['nisq-hybrid-loops-vqe-qaoa'],
      terms: [
        'Barren Plateau',
        'Parameter-Shift Rule',
        'Shot-Noise Overhead O(1/ε²)',
        'Quantum Error Mitigation (QEM)',
        'Zero-Noise Extrapolation (ZNE)',
        'Probabilistic Error Cancellation (PEC)',
      ],
      slides: [
        {
          id: 'barren-plateaus-vanishing-gradients',
          title: 'Barren Plateaus: Exponentially Vanishing Gradients in Deep Ansatzes',
          subtitle:
            'McClean et al. (2018) 2-design variance decay and noise-induced landscape flattening in Hardware-Efficient Ansatzes (HEA)',
          tag: 'Formal Theory · Trainability Limit',
          fragments: 1,
          takeaway:
            'When a deep Hardware-Efficient Ansatz (HEA) approaches a unitary 2-design over SU(2ⁿ), gradient variance decays as O(2⁻ⁿ), submerging optimization signals beneath finite shot noise.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BarrenPlateauLandscapeSvg />
              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="McClean et al. (Nature Comm. 2018) Barren Plateau Variance Bound"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Exact Expectation Gradient via Unitary Partition',
                      tex: '\\partial_k E(\\vec{\\theta}) = i \\langle 0 | U_-^\\dagger [V_k, U_+^\\dagger H U_+] U_- | 0 \\rangle',
                      note: 'Split the parameterized circuit at gate k into U₋(θ) before gate k and U₊(θ) after gate k, with Pauli generator V_k.',
                    },
                    {
                      label: 'Haar / Unitary 2-Design Averaging Over Parameter Space',
                      tex: '\\mathbb{E}_{\\vec{\\theta}}[\\partial_k E] = 0, \\qquad \\mathrm{Var}_{\\vec{\\theta}}[\\partial_k E] \\le \\frac{\\mathrm{Tr}(H^2)}{2^{2n} - 1} \\in \\mathcal{O}\\!\\left(2^{-bn}\\right)',
                      note: 'Concentration of measure in high-dimensional SU(2ⁿ) forces gradients to concentrate exponentially tightly around zero as qubit count n grows.',
                    },
                    {
                      label: 'Noise-Induced Barren Plateaus (Wang et al. 2021)',
                      tex: '\\text{Depolarizing rate } q \\text{ over depth } L \\implies |\\partial_k E_{\\text{noisy}}| \\le \\mathcal{O}\\!\\left((1-q)^L\\right)',
                      note: 'Even structured ansatzes flatten exponentially with circuit depth L under local hardware noise—linking trainability directly to gate fidelity!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                McClean et al. (2018) proved that deep, randomly initialized{' '}
                <strong>Hardware-Efficient Ansatzes (HEA)</strong> behave like Haar-random 2-designs: as{' '}
                <MathFormula tex="n" /> grows beyond ~15–20 qubits, almost the entire parameter space is an exponentially
                flat <strong>Barren Plateau</strong>.
              </p>
              <Callout kind="research" title="Unified Lie-Algebraic Theory (2024)">
                Recent 2024 theory (Fontana et al.; Ragone et al.) unifies all noise-free barren plateaus via the
                dimension of the circuit’s Dynamical Lie Algebra (DLA):{' '}
                <MathFormula tex="\mathrm{Var}[\partial_\theta E] \propto 1/\dim(\mathfrak{g})" />. Polynomial-sized
                DLAs (e.g., matchgates or symmetric spin chains) avoid barren plateaus—but are also often classically
                simulable!
              </Callout>
            </>
          ),
          terms: ['Barren Plateau', 'Hardware-Efficient Ansatz (HEA)'],
          references: [
            {
              label: 'Barren plateaus in quantum neural network training landscapes',
              authors: 'McClean, J. R., Boixo, S., Smelyanskiy, V. N., Babbush, R., & Neven, H.',
              venue: 'Nature Communications, 9, 4812',
              year: 2018,
            },
            {
              label: 'Noise-induced barren plateaus in variational quantum algorithms',
              authors: 'Wang, S. et al.',
              venue: 'Nature Communications, 12, 6961',
              year: 2021,
            },
          ],
        },
        {
          id: 'shot-noise-overhead-parameter-shift',
          title: 'Shot-Noise Measurement Overhead O(1/ε²) & Parameter-Shift Gradients',
          subtitle:
            'Why sampling Pauli expectations to chemical accuracy requires millions of shots, and how Parameter-Shift avoids finite-difference amplification',
          tag: 'Advanced Trade-Off · Measurement Tax',
          fragments: 1,
          takeaway:
            'Estimating H = Σ c_k P_k to additive precision ε demands S ≥ (Σ|c_k|)² / ε² total shots; commuting Pauli grouping and Parameter-Shift gradients keep noisy optimization viable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Deriving the O(1/ε²) Shot-Noise Sampling Cost & Parameter-Shift Rule"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Variance of an Individual Pauli Estimator',
                    tex: '\\mathrm{Var}(\\hat{P}_k) = 1 - \\langle P_k \\rangle^2 \\le 1 \\implies \\mathrm{Var}\\!\\left(\\sum_k c_k \\hat{P}_k\\right) = \\sum_k \\frac{c_k^2 \\mathrm{Var}(P_k)}{S_k}',
                    note: 'Each measurement shot collapses a Pauli P_k onto ±1 (Bernoulli variance ≤ 1).',
                  },
                  {
                    label: 'Optimal Shot Allocation (Cauchy–Schwarz / Lagrange)',
                    tex: 'S_k \\propto |c_k| \\implies S_{\\text{total}} = \\sum_k S_k \\ge \\frac{\\left(\\sum_k |c_k|\\right)^2}{\\epsilon^2} = \\mathcal{O}\\!\\left(\\frac{\\|c\\|_1^2}{\\epsilon^2}\\right)',
                    note: 'Improving energy precision by 10× (e.g., 16 mHa → 1.6 mHa) multiplies required QPU shots by 100×!',
                  },
                  {
                    label: 'Exact Parameter-Shift Rule for Pauli Rotations R_P(θ)',
                    tex: '\\frac{\\partial f(\\theta)}{\\partial \\theta} = \\frac{1}{2}\\left[f\\!\\left(\\theta + \\frac{\\pi}{2}\\right) - f\\!\\left(\\theta - \\frac{\\pi}{2}\\right)\\right]',
                    note: 'Because f(θ) = a + b·cos(θ) + c·sin(θ) for single-qubit Pauli generators, ±π/2 macro-shifts yield exact derivatives without 1/δ² finite-difference noise blow-up.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Shots S Required per Energy Evaluation (||c||₁ = 10 Ha) vs. Target Precision ε"
                  defaultScale="log"
                  items={[
                    {
                      label: 'ε = 100 mHa (Qualitative)',
                      sublabel: 'Rough landscape topology check',
                      value: 10000,
                      displayValue: '1.0 × 10⁴ shots',
                      tone: 'ok',
                    },
                    {
                      label: 'ε = 10 mHa (Moderate)',
                      sublabel: '10× tighter tolerance → 100× shots',
                      value: 1000000,
                      displayValue: '1.0 × 10⁶ shots',
                      tone: 'accent',
                    },
                    {
                      label: 'ε = 1.6 mHa (Chemical Accuracy)',
                      sublabel: 'Standard VQE chemistry target (1 kcal/mol)',
                      value: 39062500,
                      displayValue: '3.9 × 10⁷ shots',
                      tone: 'warn',
                    },
                    {
                      label: 'ε = 0.5 mHa (High-Precision)',
                      sublabel: 'Exceeds practical single-step NISQ budget',
                      value: 400000000,
                      displayValue: '4.0 × 10⁸ shots',
                      tone: 'danger',
                    },
                  ]}
                  footnote="Log₁₀ scale. Qubit-wise commuting (QWC) Pauli grouping or classical shadows compress the number of distinct measurement bases, lowering the effective ||c||₁² prefactor."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why classical-vs-quantum hardware clock speed matters here: at 1 kHz shot rate (typical on slow
                trapped-ion systems), <MathFormula tex="3.9 \times 10^7" /> shots for a single energy evaluation would
                take over <strong>10 hours</strong>—just for one optimizer step! On superconducting transmons running at
                100 kHz, that same step takes ~6.5 minutes, which is still substantial across 500 gradient iterations.
              </p>
              <Callout kind="pitfall" title="Avoid Naive Finite Differences on QPUs">
                Classical finite differences <MathFormula tex="[f(\theta+\delta) - f(\theta)]/\delta" /> amplify shot
                noise by <MathFormula tex="1/\delta" />. Always use the <strong>Parameter-Shift Rule</strong> (macro-shift{' '}
                <MathFormula tex="\pm \pi/2" />) or noise-robust <strong>SPSA</strong>.
              </Callout>
            </>
          ),
          terms: ['Shot-Noise Overhead O(1/ε²)', 'Parameter-Shift Rule'],
        },
        {
          id: 'quantum-error-mitigation-zne-pec',
          title: 'Quantum Error Mitigation (QEM): Zero-Noise Extrapolation (ZNE) & Probabilistic Error Cancellation (PEC)',
          subtitle:
            'Trading classical sampling overhead for lower bias without full Quantum Error Correction (QEC) ancillas',
          tag: '2024–2026 SOTA · Error Mitigation',
          fragments: 2,
          takeaway:
            'QEM mitigates expectation-value bias via classical post-processing (ZNE noise scaling or PEC quasi-probability inversion), but incurs an exponential sampling tax that limits scaling without QEC.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <QemZneVsPecSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Zero-Noise Extrapolation (ZNE) Mechanics</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      First proposed by Temme et al. (2017) alongside pulse stretching, digital{' '}
                      <strong>Zero-Noise Extrapolation (ZNE)</strong> inserts identity pairs{' '}
                      <MathFormula tex="G^\dagger G" /> to run circuits at noise factors{' '}
                      <MathFormula tex="\lambda \in \{1, 3, 5\}" />, then extrapolates{' '}
                      <MathFormula tex="\langle O \rangle(\lambda)" /> back to <MathFormula tex="\lambda \to 0" />.
                      Paired with <strong>Pauli Twirling</strong> (converting coherent errors into stochastic Pauli
                      channels), ZNE enabled IBM’s 127-qubit kicked-Ising utility experiment (Kim et al., <em>Nature</em>{' '}
                      2023).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why QEM Cannot Replace QEC at Scale
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Probabilistic Error Cancellation (PEC)</strong> cancels noise without bias, but its
                      sampling variance scales as <MathFormula tex="\gamma^{2G}" /> in total gate count{' '}
                      <MathFormula tex="G" /> (e.g., <MathFormula tex="\gamma \approx 1.005" /> over{' '}
                      <MathFormula tex="G = 2{,}000" /> gates demands <MathFormula tex="\approx 5 \times 10^8\times" />{' '}
                      more shots!). Unlike <strong>Quantum Error Correction (QEC)</strong>, QEM cannot fix single-shot
                      bitstrings—only expectation averages.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In 2024–2026 production quantum pipelines, <strong>Quantum Error Mitigation (QEM)</strong> and early{' '}
                <strong>Quantum Error Correction (QEC)</strong> are increasingly stacked together rather than treated as
                opposites: teams run Zero-Noise Extrapolation (ZNE) or symmetry post-selection on top of small
                distance-3 or iceberg-code logical patches to shave off residual bias before full fault tolerance scales.
              </p>
              <p>
                Always remember the hard ceiling shown in the right card above: QEM repairs expectation averages{' '}
                <MathFormula tex="\langle O \rangle" /> at exponential shot-overhead cost (<MathFormula tex="\gamma^{2G}" />{' '}
                for PEC), whereas full QEC repairs individual single-shot outputs deterministically in polynomial time
                below threshold.
              </p>
            </>
          ),
          terms: [
            'Quantum Error Mitigation (QEM)',
            'Zero-Noise Extrapolation (ZNE)',
            'Probabilistic Error Cancellation (PEC)',
          ],
          references: [
            {
              label: 'Error Mitigation for Short-Depth Quantum Circuits',
              authors: 'Temme, K., Bravyi, S., & Gambetta, J. M.',
              venue: 'Physical Review Letters, 119, 180509',
              year: 2017,
            },
            {
              label: 'Evidence for the utility of quantum computing before fault tolerance',
              authors: 'Kim, Y. et al.',
              venue: 'Nature, 618, pp. 500–505',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-barren-plateaus-qem',
          title: 'Diagnostic Check: Barren Plateaus, Shot Noise & QEM Limits',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 9.1.2',
          fragments: 0,
          takeaway:
            'QEM trades higher classical shot variance for lower expectation bias, whereas Barren Plateaus shrink gradients exponentially in n—so QEM cannot rescue an exponentially flat ansatz.',
          visual: (
            <CheckQuestion
              scenario="A research team builds a 30-qubit deep unstructured Hardware-Efficient Ansatz (HEA) for VQE. They notice all parameter gradients are indistinguishable from zero at S = 10⁵ shots, so a colleague suggests enabling Probabilistic Error Cancellation (PEC) to recover the true gradient."
              prompt="Why does enabling PEC fail to solve this training bottleneck?"
              options={[
                {
                  id: 'a',
                  label: 'PEC only works for QAOA circuits and cannot mitigate molecular Pauli Hamiltonians',
                  detail: 'Incorrect: PEC mitigates gate noise for any observable expectation, including molecular Pauli strings.',
                },
                {
                  id: 'b',
                  label: 'PEC reduces the number of required measurement shots by γ⁻²ᴳ, masking the true minimum',
                  detail: 'Inverted: PEC increases required measurement shots exponentially by γ²ᴳ.',
                },
                {
                  id: 'c',
                  label: 'PEC amplifies shot-noise variance by γ²ᴳ and does not cure the intrinsic O(2⁻ⁿ) unitary 2-design Barren Plateau of a deep unstructured ansatz',
                  detail: 'Correct: even on a noiseless QPU, a 30-qubit 2-design has Var[∂E] ~ 2⁻³⁰; PEC further inflates shot-noise variance rather than restoring gradient magnitude.',
                },
                {
                  id: 'd',
                  label: 'Switching from finite differences to the Parameter-Shift Rule eliminates the O(2⁻ⁿ) variance decay',
                  detail: 'Parameter-shift gives unbiased gradient estimates, but the true gradient itself still has O(2⁻ⁿ) variance.',
                },
              ]}
              correctId="c"
              explanation="There are two distinct barriers here: (1) a deep unstructured 30-qubit HEA forms an approximate unitary 2-design whose ideal noiseless gradient variance vanishes as O(2⁻³⁰), far below any feasible shot budget; (2) Probabilistic Error Cancellation (PEC) removes gate-noise bias at the cost of multiplying shot variance by γ²ᴳ, making the signal-to-noise ratio even worse."
            />
          ),
          notes: (
            <>
              <p>
                Treat this as a permanent diagnostic checklist when reviewing any variational quantum workload:
                <strong>always verify ideal noiseless trainability first</strong> before spending scarce QPU time on
                error mitigation.
              </p>
              <p>
                A deep unstructured 30-qubit Hardware-Efficient Ansatz forms an approximate unitary 2-design whose
                ideal gradient variance already vanishes as <MathFormula tex="O(2^{-30})" />—drowned out by{' '}
                <MathFormula tex="1/\sqrt{S}" /> shot noise even on a zero-noise simulator. Enabling Probabilistic Error
                Cancellation (PEC) removes bias only by multiplying shot variance by <MathFormula tex="\gamma^{2G}" />,
                making the signal-to-noise ratio exponentially worse rather than better!
              </p>
            </>
          ),
          terms: ['Barren Plateau', 'Probabilistic Error Cancellation (PEC)', 'Shot-Noise Overhead O(1/ε²)'],
        },
      ],
    },
  ],
};
