import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function BitVsQubitSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a classical deterministic bit, a classical probabilistic bit, and a quantum bit (qubit) with complex probability amplitudes"
    >
      {/* Card A: Deterministic Classical Bit */}
      <rect x="14" y="10" width="252" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="140" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        A. Classical Bit
      </text>
      <text x="140" y="51" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Discrete state ∈ {'{0, 1}'}
      </text>

      <rect x="52" y="70" width="70" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="87" y="96" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0
      </text>
      <text x="140" y="95" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-faint)">
        OR
      </text>
      <rect x="158" y="70" width="70" height="42" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="193" y="96" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1
      </text>

      <rect x="30" y="132" width="220" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="140" y="153" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text-secondary)">
        1 bit = 1 definite boolean value
      </text>
      <text x="140" y="171" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        No superposition; cloning is trivial
      </text>

      {/* Card B: Probabilistic Bit */}
      <rect x="284" y="10" width="252" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="410" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        B. Probabilistic Bit (p-bit)
      </text>
      <text x="410" y="51" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Real weights p₀, p₁ ≥ 0 (L₁ norm = 1)
      </text>

      <rect x="306" y="72" width="208" height="38" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="410" y="95" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        state = p₀·[0] + p₁·[1]
      </text>

      <rect x="300" y="132" width="220" height="58" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="410" y="153" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Probabilities NEVER cancel (p ≥ 0)
      </text>
      <text x="410" y="171" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        p₀ + p₁ = 1 (classical ignorance only)
      </text>

      {/* Card C: Qubit */}
      <rect x="554" y="10" width="252" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="680" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        C. Quantum Bit (Qubit)
      </text>
      <text x="680" y="51" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Complex amplitudes α, β ∈ ℂ (L₂ norm = 1)
      </text>

      <rect x="572" y="72" width="216" height="38" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="680" y="95" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |ψ⟩ = α|0⟩ + β|1⟩
      </text>

      <rect x="570" y="132" width="220" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="680" y="153" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Amplitudes CAN cancel (+α + (−α) = 0)
      </text>
      <text x="680" y="171" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        |α|² + |β|² = 1 → destructive interference!
      </text>
    </svg>
  );
}

function DiracBraKetSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Dirac notation connecting Ket column vectors, Bra conjugate-transpose row vectors, Inner Product scalars, and Outer Product projection matrices"
    >
      {/* Panel 1: Ket */}
      <rect x="14" y="12" width="244" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="136" y="35" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        1. Ket |ψ⟩ (Column Vector)
      </text>
      <rect x="44" y="50" width="184" height="66" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="136" y="76" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |ψ⟩ = [ α , β ]ᵀ
      </text>
      <text x="136" y="99" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        |0⟩=[1,0]ᵀ , |1⟩=[0,1]ᵀ
      </text>
      <text x="136" y="140" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Lives in 2-dimensional Hilbert space ℂ²
      </text>
      <text x="136" y="158" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Unit norm: ⟨ψ|ψ⟩ = |α|² + |β|² = 1
      </text>

      {/* Panel 2: Bra + Inner Product */}
      <rect x="276" y="12" width="268" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="410" y="35" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">
        2. Bra ⟨φ| &amp; Bracket ⟨φ|ψ⟩
      </text>
      <rect x="294" y="50" width="232" height="66" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="410" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ⟨φ| = (|φ⟩)† = [ γ* , δ* ]
      </text>
      <text x="410" y="99" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        ⟨φ|ψ⟩ = γ*α + δ*β ∈ ℂ
      </text>
      <text x="410" y="140" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Conjugate transpose (†) flips signs of i
      </text>
      <text x="410" y="158" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Orthogonal iff ⟨φ|ψ⟩ = 0 (e.g. ⟨0|1⟩ = 0)
      </text>

      {/* Panel 3: Outer Product */}
      <rect x="562" y="12" width="244" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="684" y="35" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        3. Outer Product |ψ⟩⟨φ|
      </text>
      <rect x="580" y="50" width="208" height="66" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="684" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |0⟩⟨0| = [[1,0],[0,0]]
      </text>
      <text x="684" y="99" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        |0⟩⟨0| + |1⟩⟨1| = I₂
      </text>
      <text x="684" y="140" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Builds 2×2 operators &amp; projectors
      </text>
      <text x="684" y="158" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Completeness relation for any basis
      </text>
    </svg>
  );
}

function GlobalVsRelativePhaseSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison showing global phase leaves all measurement probabilities unchanged while relative phase changes interference in the Hadamard basis"
    >
      {/* Left: Global Phase */}
      <rect x="14" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        A. Global Phase e^(iγ)|ψ⟩ — Physically Unobservable
      </text>
      <text x="32" y="51" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Compare |+⟩ vs. e^(iπ/3)|+⟩ = e^(iπ/3)(|0⟩ + |1⟩)/√2
      </text>

      <rect x="32" y="66" width="350" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="86" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |⟨b | e^(iγ)ψ⟩|² = |e^(iγ)|² · |⟨b | ψ⟩|² = 1 · |⟨b | ψ⟩|²
      </text>
      <text x="207" y="103" textAnchor="middle" fontSize="9.6" fill="var(--text-muted)">
        Common factor cancels in EVERY measurement basis {'{|b⟩}'}
      </text>

      <rect x="32" y="124" width="350" height="56" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="207" y="146" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Equivalence Class in Projective Space (ℂP¹)
      </text>
      <text x="207" y="164" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        |ψ⟩ and -|ψ⟩ (or i|ψ⟩) map to the EXACT same Bloch point!
      </text>

      {/* Right: Relative Phase */}
      <rect x="420" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="438" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
        B. Relative Phase |0⟩ + e^(iφ)|1⟩ — Drives Interference!
      </text>
      <text x="438" y="51" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Compare |+⟩ (φ = 0) vs. |−⟩ (φ = π) vs. |+i⟩ (φ = π/2)
      </text>

      <rect x="438" y="66" width="166" height="54" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="521" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Z-Basis {'{|0⟩, |1⟩}'}
      </text>
      <text x="521" y="104" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        All three give 50% / 50%
      </text>

      <rect x="622" y="66" width="166" height="54" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="705" y="86" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        X-Basis {'{|+⟩, |−⟩}'}
      </text>
      <text x="705" y="104" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        |+⟩→100% + | |−⟩→100% −
      </text>

      <rect x="438" y="132" width="350" height="48" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="613" y="152" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        Relative phase φ sets longitude around the Bloch equator
      </text>
      <text x="613" y="168" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Measuring only in Z hides φ; Hadamard (H) converts phase into amplitude!
      </text>
    </svg>
  );
}

function BlochSphereMapSvg() {
  return (
    <svg
      viewBox="0 0 820 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Bloch Sphere showing the six cardinal basis states along X, Y, Z axes and the half-angle polar mapping theta over 2"
    >
      <defs>
        <marker id="bloch-map-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left panel: Bloch diagram */}
      <rect x="14" y="10" width="340" height="222" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <circle cx="184" cy="124" r="76" fill="var(--bg-subtle)" fillOpacity="0.45" stroke="var(--border-strong)" strokeWidth="1.5" />
      <ellipse cx="184" cy="124" rx="76" ry="22" fill="none" stroke="var(--text-faint)" strokeWidth="1.2" strokeDasharray="3 3" />

      {/* Z axis */}
      <line x1="184" y1="48" x2="184" y2="200" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* X axis (front-left to back-right) */}
      <line x1="142" y1="141" x2="226" y2="107" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* Y axis (left to right) */}
      <line x1="108" y1="124" x2="260" y2="124" stroke="var(--border-strong)" strokeWidth="1.2" />

      {/* State vector |psi> */}
      <line x1="184" y1="124" x2="224" y2="74" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#bloch-map-arr)" />
      <circle cx="184" cy="124" r="3" fill="var(--text)" />
      {/* Polar arc theta */}
      <path d="M 184 96 A 28 28 0 0 1 203 102" fill="none" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="197" y="92" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        θ
      </text>
      <text x="234" y="70" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        |ψ(θ,φ)⟩
      </text>

      {/* Pole labels well clear of circle */}
      <text x="184" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |0⟩ (+Z)
      </text>
      <text x="184" y="218" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |1⟩ (-Z)
      </text>
      <text x="132" y="157" textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        |+⟩ (+X)
      </text>
      <text x="234" y="106" textAnchor="start" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        |−⟩ (-X)
      </text>
      <text x="268" y="128" textAnchor="start" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        |+i⟩ (+Y)
      </text>
      <text x="100" y="128" textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        |−i⟩ (-Y)
      </text>

      {/* Right panel: Coordinate & Geometry Table */}
      <rect x="372" y="10" width="434" height="222" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="392" y="35" fontSize="12" fontWeight="700" fill="var(--accent)">
        Bloch Vector Coordinates r = (⟨X⟩, ⟨Y⟩, ⟨Z⟩)
      </text>

      <rect x="390" y="48" width="398" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="589" y="67" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩
      </text>
      <text x="589" y="83" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        r = (sin θ cos φ, sin θ sin φ, cos θ) · ||r|| = 1 for pure states
      </text>

      <rect x="390" y="104" width="192" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="486" y="123" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        Why Half-Angle θ/2?
      </text>
      <text x="486" y="139" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Orthogonal states (⟨0|1⟩ = 0)
      </text>
      <text x="486" y="153" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        sit θ = 180° apart (antipodal)!
      </text>

      <rect x="596" y="104" width="192" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="692" y="123" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Geometric Born Rule
      </text>
      <text x="692" y="139" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        P(0) = cos²(θ/2) = (1+z)/2
      </text>
      <text x="692" y="153" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        P(1) = sin²(θ/2) = (1−z)/2
      </text>

      <rect x="390" y="172" width="398" height="46" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="589" y="191" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Pure States Live on Surface (||r|| = 1); Mixed States Inside (||r|| &lt; 1)
      </text>
      <text x="589" y="207" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Maximally mixed state I/2 sits at origin r = (0,0,0) (Ch 7 decoherence)
      </text>
    </svg>
  );
}

export const qubitsAndBlochSphereTopic: Topic = {
  id: 'qubits-and-bloch-sphere',
  number: '2.1',
  title: 'Qubits, Dirac Notation, Born Rule & the Bloch Sphere',
  summary:
    'Build the mathematical foundation of single-qubit state spaces: complex probability amplitudes in Dirac bra-ket notation, Born measurement collapse, global vs. relative phase invariance, and the Bloch Sphere parameterization.',
  status: 'ready',
  sections: [
    {
      id: 'dirac-notation-and-born-rule',
      number: '2.1.1',
      title: 'Complex Amplitudes, Dirac Notation & Born Measurement Collapse',
      depth: 'concept',
      summary:
        'Contrast classical probabilistic bits with 2-dimensional complex Hilbert space qubits, master ket/bra inner and outer products, and derive Born-rule measurement collapse across bases.',
      prerequisites: ['Chapter 1 (quantum-05-complex-tensors): Complex amplitudes, Dirac inner products & unitary operators'],
      terms: [
        'Qubit',
        'Hilbert Space (ℂ²)',
        'Dirac Ket & Bra',
        'Probability Amplitude',
        'Born Rule',
        'State Collapse',
      ],
      slides: [
        {
          id: 'classical-bit-vs-qubit',
          title: 'From Classical Bits to Quantum Bits (Qubits)',
          subtitle: 'Why replacing non-negative probabilities with complex amplitudes unlocks destructive interference',
          tag: 'Concept · State Space',
          fragments: 2,
          takeaway:
            'A qubit lives in 2-dimensional complex Hilbert space ℂ² as |ψ⟩ = α|0⟩ + β|1⟩ with |α|² + |β|² = 1; complex amplitudes can cancel out, unlike classical probabilities.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BitVsQubitSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Superposition Is Linear Combination in ℂ²</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A qubit is not "simultaneously 0 and 1 in secret"—it is a unit vector{' '}
                      <MathFormula tex="|\psi\rangle = \alpha|0\rangle + \beta|1\rangle" /> in a 2-dimensional complex
                      vector space (<strong>Hilbert space</strong> <MathFormula tex="\mathbb{C}^2" />), where{' '}
                      <MathFormula tex="\alpha, \beta \in \mathbb{C}" /> satisfy{' '}
                      <MathFormula tex="|\alpha|^2 + |\beta|^2 = 1" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Complex Amplitudes Beat Classical Coin Flips
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In a classical probabilistic computer, path weights <MathFormula tex="p_i \ge 0" /> only add up. In
                      a <strong>Quantum Processing Unit (QPU)</strong>, amplitudes can carry opposite signs or complex
                      phases (<MathFormula tex="+1/\sqrt{2}" /> vs. <MathFormula tex="-1/\sqrt{2}" />), allowing wrong
                      computational paths to interfere destructively to zero!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every classical logic gate acts on discrete bitstrings{' '}
                <MathFormula tex="\{0,1\}^n" />. Even randomized classical algorithms—whose state at any step is a
                probability vector <MathFormula tex="(p_0, p_1)" /> with <MathFormula tex="p_0 + p_1 = 1" />—are
                restricted to non-negative real entries (<MathFormula tex="L_1" /> normalization). No linear transition
                matrix with non-negative entries can take two positive paths to the same output and make them sum to zero.
              </p>
              <p>
                A quantum bit (<strong>qubit</strong>) replaces <MathFormula tex="L_1" /> probability vectors with{' '}
                <MathFormula tex="L_2" />-normalized complex vectors: <MathFormula tex="|\alpha|^2 + |\beta|^2 = 1" />.
                Because <MathFormula tex="\alpha" /> and <MathFormula tex="\beta" /> can be negative or imaginary,
                multi-step quantum algorithms orchestrate phase cancellation so undesired answers cancel to{' '}
                <MathFormula tex="0" /> amplitude while the target answer amplifies.
              </p>
              <Callout kind="pitfall" title="Avoid the 'Both 0 and 1 at Once' Myth">
                Saying a qubit "is both 0 and 1 simultaneously" makes interference mysterious. Treat{' '}
                <MathFormula tex="|\psi\rangle" /> simply as a unit vector in <MathFormula tex="\mathbb{C}^2" /> pointed
                at an angle between the basis axes <MathFormula tex="|0\rangle" /> and <MathFormula tex="|1\rangle" />—just
                like a diagonal vector <MathFormula tex="(\cos 45^\circ, \sin 45^\circ)" /> in{' '}
                <MathFormula tex="\mathbb{R}^2" /> is neither purely North nor purely East.
              </Callout>
            </>
          ),
          terms: ['Qubit', 'Hilbert Space (ℂ²)', 'Probability Amplitude'],
        },
        {
          id: 'dirac-notation-bra-ket-operators',
          title: 'Dirac Notation: Kets, Bras, Inner Products & Orthonormal Bases',
          subtitle: 'Paul Dirac’s compact linear-algebra syntax for vectors, duals, overlaps, and projectors',
          tag: 'Concept · Mathematical Syntax',
          fragments: 3,
          takeaway:
            'Kets |ψ⟩ are column vectors, bras ⟨φ| are conjugate-transpose row vectors, ⟨φ|ψ⟩ measures complex overlap, and |bₖ⟩⟨bₖ| projects onto a basis state.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DiracBraKetSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Computational Z-Basis</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Standard orthonormal basis: <MathFormula tex="|0\rangle = \begin{pmatrix}1\\0\end{pmatrix}" /> and{' '}
                      <MathFormula tex="|1\rangle = \begin{pmatrix}0\\1\end{pmatrix}" />, satisfying{' '}
                      <MathFormula tex="\langle 0|0\rangle = \langle 1|1\rangle = 1" /> and{' '}
                      <MathFormula tex="\langle 0|1\rangle = 0" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Hadamard X-Basis {'{|+⟩, |−⟩}'}</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Equal superpositions rotated by <MathFormula tex="45^\circ" />:{' '}
                      <MathFormula tex="|\pm\rangle = \frac{1}{\sqrt{2}}(|0\rangle \pm |1\rangle)" />. Notice{' '}
                      <MathFormula tex="\langle +|-\rangle = \frac{1}{2}(1 - 1) = 0" />: still orthonormal!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Circular Y-Basis {'{|+i⟩, |−i⟩}'}
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Complex relative phases: <MathFormula tex="|\pm i\rangle = \frac{1}{\sqrt{2}}(|0\rangle \pm i|1\rangle)" />.
                      Check conjugation carefully:{' '}
                      <MathFormula tex="\langle +i| = \frac{1}{\sqrt{2}}(\langle 0| - i\langle 1|)" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Introduced by Paul Dirac in 1939, <strong>bra-ket</strong> notation splits the inner product{' '}
                <em>bracket</em> <MathFormula tex="\langle\phi|\psi\rangle" /> into two halves:
              </p>
              <ul>
                <li>
                  <strong>Ket <MathFormula tex="|\psi\rangle" />:</strong> A column vector in <MathFormula tex="\mathbb{C}^2" />.
                </li>
                <li>
                  <strong>Bra <MathFormula tex="\langle\phi| = (|\phi\rangle)^\dagger" />:</strong> Its conjugate transpose
                  (row vector with every <MathFormula tex="i \mapsto -i" />). Conjugation is mandatory so that{' '}
                  <MathFormula tex="\langle\psi|\psi\rangle = \alpha^*\alpha + \beta^*\beta = |\alpha|^2 + |\beta|^2 \ge 0" />{' '}
                  is always a real non-negative squared length!
                </li>
                <li>
                  <strong>Outer Product <MathFormula tex="|b_k\rangle\langle b_k|" />:</strong> A{' '}
                  <MathFormula tex="2\times 2" /> rank-1 projection matrix. For any orthonormal basis{' '}
                  <MathFormula tex="\{|b_0\rangle, |b_1\rangle\}" />, the completeness identity{' '}
                  <MathFormula tex="|b_0\rangle\langle b_0| + |b_1\rangle\langle b_1| = I_2" /> lets you rewrite any state{' '}
                  <MathFormula tex="|\psi\rangle" /> in the new basis instantly by multiplying by <MathFormula tex="I_2" />:{' '}
                  <MathFormula tex="|\psi\rangle = \langle b_0|\psi\rangle|b_0\rangle + \langle b_1|\psi\rangle|b_1\rangle" />.
                </li>
              </ul>
            </>
          ),
          terms: ['Dirac Ket & Bra', 'Hilbert Space (ℂ²)'],
          references: [
            {
              label: 'A new notation for quantum mechanics',
              authors: 'Dirac, P. A. M.',
              venue: 'Mathematical Proceedings of the Cambridge Philosophical Society, 35(3), pp. 416–418',
              year: 1939,
            },
          ],
        },
        {
          id: 'born-rule-measurement-collapse',
          title: 'Born Rule Measurement & Projective State Collapse',
          subtitle: 'How reading a qubit converts continuous complex amplitudes into one irreversible classical bit',
          tag: 'Concept · Measurement Postulate',
          fragments: 2,
          takeaway:
            'Measuring |ψ⟩ in orthonormal basis {|b₀⟩, |b₁⟩} returns outcome k with Born probability P(k) = |⟨bₖ|ψ⟩|² and collapses the qubit to |bₖ⟩.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Deriving Basis-Dependent Born Probabilities: Measuring |ψ⟩ = α|0⟩ + β|1⟩ in the X-Basis {|+⟩, |−⟩}"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Project |ψ⟩ onto the |+⟩ basis vector',
                    tex: '\\langle + | \\psi \\rangle = \\frac{1}{\\sqrt{2}}(\\langle 0| + \\langle 1|)(\\alpha|0\\rangle + \\beta|1\\rangle) = \\frac{\\alpha + \\beta}{\\sqrt{2}}',
                    note: 'By linearity and orthonormality (⟨0|0⟩ = ⟨1|1⟩ = 1, ⟨0|1⟩ = 0), amplitudes interfere by addition.',
                  },
                  {
                    label: 'Project |ψ⟩ onto the |−⟩ basis vector',
                    tex: '\\langle - | \\psi \\rangle = \\frac{1}{\\sqrt{2}}(\\langle 0| - \\langle 1|)(\\alpha|0\\rangle + \\beta|1\\rangle) = \\frac{\\alpha - \\beta}{\\sqrt{2}}',
                    note: 'Notice the minus sign causes destructive cancellation when α = β (e.g., for |ψ⟩ = |+⟩, ⟨−|+⟩ = 0).',
                  },
                  {
                    label: 'Apply the Born Rule P(k) = |⟨bₖ|ψ⟩|²',
                    tex: 'P(+) = \\frac{|\\alpha + \\beta|^2}{2}, \\quad P(-) = \\frac{|\\alpha - \\beta|^2}{2}, \\quad P(+) + P(-) = |\\alpha|^2 + |\\beta|^2 = 1',
                    note: 'After observing outcome "+", the qubit irreversibly collapses to |+⟩—its original amplitudes α, β are erased!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Deterministic vs. Random Depends on Basis</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Measuring <MathFormula tex="|+\rangle" /> in the Z-basis <MathFormula tex="\{|0\rangle, |1\rangle\}" />{' '}
                      gives <MathFormula tex="50\%" /> <MathFormula tex="|0\rangle" /> and <MathFormula tex="50\%" />{' '}
                      <MathFormula tex="|1\rangle" />. Measuring the <em>exact same state</em>{' '}
                      <MathFormula tex="|+\rangle" /> in the X-basis <MathFormula tex="\{|+\rangle, |-\rangle\}" /> gives{' '}
                      <MathFormula tex="100\%" /> <MathFormula tex="|+\rangle" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Single-Shot Readout Only Extracts 1 Classical Bit
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Even though <MathFormula tex="\alpha, \beta \in \mathbb{C}" /> store continuous angles, a single
                      measurement projects onto one basis state <MathFormula tex="|b_k\rangle" /> and destroys the
                      pre-measurement superposition. Estimating <MathFormula tex="|\alpha|^2" /> requires preparing and
                      measuring <MathFormula tex="N" /> fresh identical copies ("shots").
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Max Born proposed the squared-modulus rule in 1926 (earning the 1954 Nobel Prize in Physics): the
                probability of observing basis state <MathFormula tex="|b_k\rangle" /> equals{' '}
                <MathFormula tex="P(k) = |\langle b_k|\psi\rangle|^2 = \langle\psi|P_k|\psi\rangle" />, where{' '}
                <MathFormula tex="P_k = |b_k\rangle\langle b_k|" /> is the orthogonal projector onto{' '}
                <MathFormula tex="|b_k\rangle" />.
              </p>
              <p>
                Notice the operational bottleneck this creates for quantum hardware: you can never inspect{' '}
                <MathFormula tex="\alpha" /> and <MathFormula tex="\beta" /> directly with a debugger without collapsing
                the state. To reconstruct an unknown qubit state (<strong>quantum state tomography</strong>), a lab
                must run thousands of repeated circuit shots across three independent bases (<MathFormula tex="X, Y, Z" />)
                to estimate <MathFormula tex="(\langle X\rangle, \langle Y\rangle, \langle Z\rangle)" />.
              </p>
              <Callout kind="invariant" title="Holevo's Bound Preview">
                One qubit carries continuous complex parameters internally during unitary evolution, yet Holevo’s theorem
                guarantees that a single qubit can transmit at most <strong>1 classical bit</strong> of accessible
                information upon measurement.
              </Callout>
            </>
          ),
          terms: ['Born Rule', 'State Collapse'],
          references: [
            {
              label: 'Zur Quantenmechanik der Stoßvorgänge',
              authors: 'Born, M.',
              venue: 'Zeitschrift für Physik, 37(12), pp. 863–867',
              year: 1926,
            },
            {
              label: 'Quantum Computation and Quantum Information (Ch. 2: Introduction to Quantum Mechanics)',
              authors: 'Nielsen, M. A. & Chuang, I. L.',
              venue: 'Cambridge University Press (10th Anniversary ed.)',
              year: 2010,
            },
          ],
        },
        {
          id: 'check-dirac-born-rule',
          title: 'Diagnostic Check: Complex Interference & Born Measurement',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 2.1.1',
          takeaway:
            'Relative minus signs in complex amplitudes produce destructive interference when projected onto an orthogonal basis.',
          visual: (
            <CheckQuestion
              scenario="A qubit is prepared in the state |ψ⟩ = (√3 / 2)|0⟩ − (1 / 2)|1⟩, and then measured in the X-basis {|+⟩, |−⟩}, where |±⟩ = (|0⟩ ± |1⟩)/√2."
              prompt="What is the Born probability P(−) of obtaining outcome |−⟩, and what state remains immediately after that outcome?"
              options={[
                {
                  id: 'a',
                  label: 'P(−) = 1/4, collapsing the qubit to |1⟩',
                  detail: 'Squares the coefficient of |1⟩ directly in the Z-basis.',
                },
                {
                  id: 'b',
                  label: 'P(−) = (2 + √3)/4 ≈ 93.3%, collapsing the qubit to |−⟩',
                  detail: 'Uses ⟨−|ψ⟩ = (√3 + 1)/(2√2) so destructive signs align constructively on |−⟩.',
                },
                {
                  id: 'c',
                  label: 'P(−) = 1/2, leaving the qubit in (√3/2)|0⟩ − (1/2)|1⟩',
                  detail: 'X-basis measurement leaves Z-basis amplitudes intact.',
                },
                {
                  id: 'd',
                  label: 'P(−) = (2 − √3)/4 ≈ 6.7%, collapsing the qubit to |−⟩',
                  detail: 'Subtracts the two amplitudes when projecting onto |−⟩.',
                },
              ]}
              correctId="b"
              explanation="Compute the inner product ⟨−|ψ⟩ = (1/√2)(⟨0| − ⟨1|)((√3/2)|0⟩ − (1/2)|1⟩) = (√3 + 1)/(2√2). Squaring the modulus gives P(−) = (3 + 2√3 + 1)/8 = (2 + √3)/4 ≈ 93.3%, and by the projective collapse postulate the post-measurement state is |−⟩."
            />
          ),
          notes: (
            <>
              <p>
                Notice the sign double-negative trap: <MathFormula tex="\langle -|" /> has a minus sign on{' '}
                <MathFormula tex="\langle 1|" />, and <MathFormula tex="|\psi\rangle" /> also has a minus sign on{' '}
                <MathFormula tex="|1\rangle" />. Their product <MathFormula tex="(-1)(-1/2) = +1/2" /> adds
                constructively on <MathFormula tex="|-\rangle" />!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'global-vs-relative-phase-bloch-sphere',
      number: '2.1.2',
      title: 'Global vs. Relative Phase & the Bloch Sphere Geometry',
      depth: 'mechanism',
      summary:
        'Prove why global phase factors cancel in every measurement basis while relative phase drives interference, derive the 2-angle Bloch Sphere parameterization (θ, φ), and map basis axes.',
      prerequisites: ['Section 2.1.1 (Dirac Notation & Born Rule)'],
      terms: ['Global Phase', 'Relative Phase', 'Bloch Sphere', 'Bloch Vector'],
      slides: [
        {
          id: 'global-vs-relative-phase',
          title: 'Global Phase Is Unobservable; Relative Phase Drives Interference',
          subtitle: 'Why e^(iγ)|ψ⟩ is physically identical to |ψ⟩, while |0⟩ + e^(iφ)|1⟩ sweeps distinct quantum states',
          tag: 'Mechanism · Phase Structure',
          fragments: 2,
          takeaway:
            'A common factor e^(iγ) cancels in every Born probability |⟨b|e^(iγ)ψ⟩|², whereas the relative phase φ between |0⟩ and |1⟩ rotates the state around the Bloch equator.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <GlobalVsRelativePhaseSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Global Phase Equivalence</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For any real angle <MathFormula tex="\gamma" />, multiplying the entire ket by{' '}
                      <MathFormula tex="e^{i\gamma}" /> yields <MathFormula tex="|e^{i\gamma}|^2 = 1" /> in every inner
                      product <MathFormula tex="|\langle b | e^{i\gamma}\psi\rangle|^2" />. Hence{' '}
                      <MathFormula tex="|0\rangle" />, <MathFormula tex="-|0\rangle" />, and{' '}
                      <MathFormula tex="i|0\rangle" /> represent the <strong>exact same physical state</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Relative Phase Is Everything in Algorithms
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="\frac{1}{\sqrt{2}}(|0\rangle + e^{i\phi}|1\rangle)" />, changing{' '}
                      <MathFormula tex="\phi = 0 \to \pi" /> turns <MathFormula tex="|+\rangle" /> into orthogonal{' '}
                      <MathFormula tex="|-\rangle" />. Computational Z-basis readout cannot see <MathFormula tex="\phi" />{' '}
                      directly, so algorithms apply a Hadamard gate before measuring to convert phase into Z-basis
                      probabilities!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A subtle caveat comes up in <strong>controlled gates</strong> (Chapter 3): a <em>global</em> phase on a
                standalone 1-qubit gate <MathFormula tex="U" /> vs. <MathFormula tex="e^{i\gamma}U" /> is unobservable,
                yet when you promote <MathFormula tex="U" /> to a 2-qubit controlled-<MathFormula tex="U" /> gate, that
                overall phase becomes a <strong>relative phase</strong> on the control qubit! That phenomenon (called{' '}
                <em>phase kickback</em>) powers Quantum Phase Estimation and Shor’s algorithm in Chapter 4.
              </p>
              <Callout kind="invariant" title="Projective Hilbert Space Ray">
                Mathematically, a pure single-qubit physical state is not a single vector in{' '}
                <MathFormula tex="\mathbb{C}^2" />, but an equivalence class (a ray) modulo global phase:{' '}
                <MathFormula tex="\mathbb{C}P^1 \cong S^2" /> (the 2-sphere).
              </Callout>
            </>
          ),
          terms: ['Global Phase', 'Relative Phase'],
        },
        {
          id: 'deriving-bloch-sphere-angles',
          title: 'Deriving the Bloch Sphere Parameterization (θ, φ)',
          subtitle: 'Reducing four real degrees of freedom in (α, β) ∈ ℂ² down to two angles on the unit sphere S²',
          tag: 'Mechanism · Geometric Derivation',
          fragments: 2,
          takeaway:
            'Normalization removes 1 degree of freedom and global-phase invariance removes 1 more, yielding |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩ with θ ∈ [0, π], φ ∈ [0, 2π).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="From Complex Pair (α, β) ∈ ℂ² to Bloch Sphere Angles (θ, φ)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Write α and β in polar form (4 real numbers)',
                    tex: '|\\psi\\rangle = r_0 e^{i\\gamma_0}|0\\rangle + r_1 e^{i\\gamma_1}|1\\rangle, \\quad r_0, r_1 \\ge 0',
                    note: 'Two complex amplitudes carry 4 real numbers: magnitudes r₀, r₁ and phases γ₀, γ₁.',
                  },
                  {
                    label: 'Factor out the unobservable global phase e^(iγ₀)',
                    tex: '|\\psi\\rangle = e^{i\\gamma_0}\\Big(r_0|0\\rangle + r_1 e^{i(\\gamma_1 - \\gamma_0)}|1\\rangle\\Big) \\equiv r_0|0\\rangle + r_1 e^{i\\phi}|1\\rangle',
                    note: 'Dropping e^(iγ₀) makes the |0⟩ coefficient real and non-negative, leaving relative phase φ = γ₁ − γ₀ ∈ [0, 2π).',
                  },
                  {
                    label: 'Enforce normalization r₀² + r₁² = 1 with half-angle θ/2',
                    tex: 'r_0 = \\cos(\\theta/2), \\quad r_1 = \\sin(\\theta/2) \\implies |\\psi(\\theta,\\phi)\\rangle = \\cos\\!\\left(\\frac{\\theta}{2}\\right)|0\\rangle + e^{i\\phi}\\sin\\!\\left(\\frac{\\theta}{2}\\right)|1\\rangle',
                    note: 'Since r₀, r₁ ≥ 0, θ/2 ranges over [0, π/2], so θ ∈ [0, π] covers the entire unit sphere from North Pole (0) to South Pole (π).',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Check θ = 0 and θ = π</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      At <MathFormula tex="\theta = 0" />, <MathFormula tex="\cos(0)=1, \sin(0)=0" /> gives{' '}
                      <MathFormula tex="|0\rangle" /> (North Pole). At <MathFormula tex="\theta = \pi" />,{' '}
                      <MathFormula tex="\cos(\pi/2)=0, \sin(\pi/2)=1" /> gives <MathFormula tex="e^{i\phi}|1\rangle \equiv |1\rangle" />{' '}
                      (South Pole, where longitude <MathFormula tex="\phi" /> collapses to a global phase!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Why the Half-Angle θ/2 Appears
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In Hilbert space <MathFormula tex="\mathbb{C}^2" />, orthogonal states <MathFormula tex="|0\rangle" />{' '}
                      and <MathFormula tex="|1\rangle" /> sit <MathFormula tex="90^\circ" /> apart. Because the Bloch
                      Sphere doubles angles (<MathFormula tex="\theta/2 \mapsto \theta" />), every pair of orthogonal
                      quantum states sits <MathFormula tex="180^\circ" /> apart at opposite poles!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Felix Bloch introduced this spherical representation in 1946 to describe nuclear magnetic resonance (NMR)
                spin-1/2 precession in a magnetic field. Every spin-1/2 particle (and every two-level superconducting
                transmon, trapped ion, or neutral-atom qubit) has the exact same <MathFormula tex="S^2" /> state
                geometry.
              </p>
              <p>
                Why does the half-angle <MathFormula tex="\theta/2" /> matter physically? Rotating a spin-1/2 qubit by{' '}
                <MathFormula tex="360^\circ" /> in 3D space (<MathFormula tex="\theta \mapsto \theta + 2\pi" />) flips{' '}
                <MathFormula tex="\cos((\theta + 2\pi)/2) = -\cos(\theta/2)" />, picking up a global minus sign{' '}
                <MathFormula tex="-1" />! You must rotate by <MathFormula tex="720^\circ" /> to return the raw ket{' '}
                <MathFormula tex="|\psi\rangle" /> to itself—reflecting the double cover{' '}
                <MathFormula tex="\mathrm{SU}(2) \to \mathrm{SO}(3)" />.
              </p>
            </>
          ),
          terms: ['Bloch Sphere'],
          references: [
            {
              label: 'Nuclear Induction',
              authors: 'Bloch, F.',
              venue: 'Physical Review, 70(7–8), pp. 460–474',
              year: 1946,
            },
          ],
        },
        {
          id: 'bloch-vector-and-basis-axes',
          title: 'Mapping Basis States & Expectation Values on the Bloch Sphere',
          subtitle: 'Reading Pauli expectation values (⟨X⟩, ⟨Y⟩, ⟨Z⟩) and Born probabilities directly from 3D geometry',
          tag: 'Mechanism · Geometric Readout',
          fragments: 2,
          takeaway:
            'Every pure qubit maps to a unit Bloch vector r = (⟨X⟩, ⟨Y⟩, ⟨Z⟩) = (sin θ cos φ, sin θ sin φ, cos θ), and its Born probability onto any axis n̂ is (1 + r·n̂)/2.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BlochSphereMapSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The 6 Cardinal Poles = 3 Mutually Unbiased Bases</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\pm Z \leftrightarrow \{|0\rangle, |1\rangle\}" />,{' '}
                      <MathFormula tex="\pm X \leftrightarrow \{|+\rangle, |-\rangle\}" />, and{' '}
                      <MathFormula tex="\pm Y \leftrightarrow \{|+i\rangle, |-i\rangle\}" />. Because the three axes are
                      mutually perpendicular (<MathFormula tex="\vec{r}_i \cdot \vec{r}_j = 0" />), measuring an eigenstate
                      of one axis in either of the other two gives exact <MathFormula tex="50\% / 50\%" /> randomness!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Universal Geometric Born Formula
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For any pure state with Bloch vector <MathFormula tex="\vec{r}" /> and any measurement basis state
                      at Bloch unit vector <MathFormula tex="\hat{n}" />, their Born overlap obeys{' '}
                      <MathFormula tex="|\langle \hat{n} | \psi \rangle|^2 = \frac{1 + \vec{r}\cdot\hat{n}}{2} = \cos^2\!\left(\frac{\Delta\theta}{2}\right)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the Bloch Sphere diagram above together with the algebraic formulas below. Notice how
                cleanly the Bloch vector <MathFormula tex="\vec{r} = (x, y, z)" /> connects a complex ket{' '}
                <MathFormula tex="|\psi\rangle = \alpha|0\rangle + \beta|1\rangle" /> directly to 3D geometry without
                requiring any inverse trigonometry:
              </p>
              <ul>
                <li>
                  <MathFormula tex="x = \langle\psi|X|\psi\rangle = 2\,\mathrm{Re}(\alpha^*\beta)" /> (horizontal front–back axis linking <MathFormula tex="|+\rangle" /> and <MathFormula tex="|-\rangle" />)
                </li>
                <li>
                  <MathFormula tex="y = \langle\psi|Y|\psi\rangle = 2\,\mathrm{Im}(\alpha^*\beta)" /> (left–right axis linking <MathFormula tex="|+i\rangle" /> and <MathFormula tex="|-i\rangle" />)
                </li>
                <li>
                  <MathFormula tex="z = \langle\psi|Z|\psi\rangle = |\alpha|^2 - |\beta|^2" /> (vertical axis from North Pole <MathFormula tex="|0\rangle" /> to South Pole <MathFormula tex="|1\rangle" />)
                </li>
              </ul>
              <p>
                The single-qubit density matrix <MathFormula tex="\rho = |\psi\rangle\langle\psi|" /> (which generalizes
                to noisy mixed states strictly inside the sphere in Chapter 7) is simply{' '}
                <MathFormula tex="\rho = \frac{1}{2}(I + xX + yY + zZ)" />.
              </p>
            </>
          ),
          terms: ['Bloch Vector', 'Bloch Sphere'],
        },
        {
          id: 'check-bloch-sphere-phase',
          title: 'Diagnostic Check: Global vs. Relative Phase & Bloch Geometry',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 2.1.2',
          takeaway:
            'Global phase factors leave the Bloch vector unchanged; relative phase φ = π/2 places an equal superposition on the +Y axis (|+i⟩).',
          visual: (
            <CheckQuestion
              scenario="Consider two single-qubit kets: |ψ₁⟩ = (i/√2)|0⟩ − (1/√2)|1⟩ and |ψ₂⟩ = (1/√2)|0⟩ + (i/√2)|1⟩."
              prompt="Where do |ψ₁⟩ and |ψ₂⟩ sit on the Bloch Sphere?"
              options={[
                {
                  id: 'a',
                  label: 'Both map to the +Y pole |+i⟩ (differing only by global phase i)',
                  detail: 'Factoring i out of |ψ₁⟩ yields i · (|0⟩ + i|1⟩)/√2 = i|+i⟩.',
                },
                {
                  id: 'b',
                  label: '|ψ₁⟩ maps to −X (|−⟩) while |ψ₂⟩ maps to +Y (|+i⟩) on the equator',
                  detail: 'The minus sign in |ψ₁⟩ puts it on the negative X axis.',
                },
                {
                  id: 'c',
                  label: '|ψ₁⟩ maps to −Y (|−i⟩) and |ψ₂⟩ maps to +Y (|+i⟩) as antipodal poles',
                  detail: 'They are antipodal states on opposite sides of the Y axis.',
                },
                {
                  id: 'd',
                  label: 'Both map to +Z (|0⟩) since |α|² = |β|² = 1/2 fixes the polar angle',
                  detail: 'Equal probabilities always project onto the Z axis.',
                },
              ]}
              correctId="a"
              explanation="Factor i out of |ψ₁⟩: since 1/i = -i and i · i = -1, we have i(|0⟩ + i|1⟩)/√2 = (i|0⟩ − |1⟩)/√2 = |ψ₁⟩. Thus |ψ₁⟩ = i|ψ₂⟩ = i|+i⟩! Because i = e^(iπ/2) is a global phase, both kets map to the exact same Bloch vector (0, +1, 0) at the +Y pole."
            />
          ),
          notes: (
            <>
              <p>
                To check where any ket sits on the Bloch Sphere without guessing, always normalize the phase of the{' '}
                <MathFormula tex="|0\rangle" /> coefficient to be real and positive first. For{' '}
                <MathFormula tex="|\psi_1\rangle = (i/\sqrt{2})|0\rangle - (1/\sqrt{2})|1\rangle" />, factoring out
                global phase <MathFormula tex="i" /> rewrites the minus sign as <MathFormula tex="-1/i = +i" />, turning{' '}
                <MathFormula tex="|\psi_1\rangle" /> into <MathFormula tex="i \cdot (|0\rangle + i|1\rangle)/\sqrt{2} = i|\psi_2\rangle" />.
              </p>
              <p>
                Because global phase <MathFormula tex="e^{i\pi/2} = i" /> cancels in every Born inner product, both
                kets map to the exact same <MathFormula tex="+Y" /> pole <MathFormula tex="|+i\rangle" /> with Bloch
                coordinates <MathFormula tex="(0, +1, 0)" />. Reading the sign of <MathFormula tex="|1\rangle" /> before
                factoring out <MathFormula tex="i" /> is the single most common phase-reading mistake.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
