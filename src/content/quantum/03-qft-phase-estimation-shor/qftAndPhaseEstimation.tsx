import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function QftVsDftSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Classical Discrete Fourier Transform via FFT requiring O(n 2^n) operations over explicit memory versus Quantum Fourier Transform operating on 2^n amplitudes in O(n^2) gates"
    >
      {/* Left: Classical DFT / FFT */}
      <rect x="14" y="10" width="384" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Classical Discrete Fourier Transform (DFT / FFT)
      </text>
      <text x="30" y="51" fontSize="10.2" fill="var(--text-muted)">
        Transforms N = 2ⁿ explicit RAM entries in O(N log N) = O(n · 2ⁿ) flops
      </text>

      <rect x="30" y="68" width="142" height="62" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="101" y="90" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x[0 … N−1]
      </text>
      <text x="101" y="110" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        2ⁿ numbers in memory
      </text>

      <text x="205" y="95" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        FFT →
      </text>
      <text x="205" y="111" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        O(n · 2ⁿ)
      </text>

      <rect x="238" y="68" width="144" height="62" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="310" y="90" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        X[0 … N−1]
      </text>
      <text x="310" y="110" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        All 2ⁿ coeffs readable
      </text>

      <rect x="30" y="146" width="352" height="56" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="206" y="168" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Full Spectrum Access, Exponential Work
      </text>
      <text x="206" y="186" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        You pay O(2ⁿ) time &amp; space, and you can inspect every frequency X_k
      </text>

      {/* Right: Quantum Fourier Transform */}
      <rect x="422" y="10" width="384" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="438" y="34" fontSize="12" fontWeight="700" fill="var(--purple)">
        B. Quantum Fourier Transform (QFT) on n Qubits
      </text>
      <text x="438" y="51" fontSize="10.2" fill="var(--text-muted)">
        Rotates 2ⁿ complex amplitudes using only O(n²) unitary gates
      </text>

      <rect x="438" y="68" width="142" height="62" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="509" y="90" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Σ a_j |j⟩ (n qubits)
      </text>
      <text x="509" y="110" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        2ⁿ hidden amplitudes
      </text>

      <text x="613" y="95" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        QFT →
      </text>
      <text x="613" y="111" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        O(n²) gates
      </text>

      <rect x="646" y="68" width="144" height="62" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="718" y="90" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Σ b_k |k⟩ → Measure
      </text>
      <text x="718" y="110" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        1 sample k with P=|b_k|²
      </text>

      <rect x="438" y="146" width="352" height="56" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="614" y="168" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Catch: Born Rule Yields Only ONE Sample k
      </text>
      <text x="614" y="186" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        QFT wins only when constructive interference concentrates |b_k|² at peaks!
      </text>
    </svg>
  );
}

function QftThreeQubitCircuitSvg() {
  const wireYs = [62, 118, 174];
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="3-qubit Quantum Fourier Transform circuit using Hadamard gates, controlled phase rotations R2 and R3, and a final bit-reversal SWAP gate"
    >
      {/* Background container */}
      <rect x="14" y="10" width="792" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        3-Qubit Exact QFT Circuit: Hadamard (H) + Controlled Phase Rotations (CR_k) + Bit-Reversal SWAP
      </text>

      {/* Horizontal wires */}
      {wireYs.map((y, idx) => (
        <g key={`wire-${idx}`}>
          <line x1="88" y1={y} x2="636" y2={y} stroke="var(--border-strong)" strokeWidth="2" />
          <rect x="28" y={y - 16} width="58" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
          <text x="57" y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            |j{idx + 1}⟩
          </text>
        </g>
      ))}

      {/* Qubit 1 stage: H, CR2 (ctrl q2), CR3 (ctrl q3) */}
      <rect x="112" y={wireYs[0] - 18} width="38" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="131" y={wireYs[0] + 5} textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        H
      </text>

      {/* CR2: control q2 (wire 1), target q1 (wire 0) */}
      <line x1="196" y1={wireYs[0]} x2="196" y2={wireYs[1]} stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx="196" cy={wireYs[1]} r="5" fill="var(--accent)" />
      <rect x="176" y={wireYs[0] - 18} width="40" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="196" y={wireYs[0] + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        R₂
      </text>

      {/* CR3: control q3 (wire 2), target q1 (wire 0) */}
      <line x1="264" y1={wireYs[0]} x2="264" y2={wireYs[2]} stroke="var(--teal)" strokeWidth="1.8" />
      <circle cx="264" cy={wireYs[2]} r="5" fill="var(--teal)" />
      <rect x="244" y={wireYs[0] - 18} width="40" height="36" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="264" y={wireYs[0] + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        R₃
      </text>

      {/* Qubit 2 stage: H, CR2 (ctrl q3) */}
      <rect x="332" y={wireYs[1] - 18} width="38" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="351" y={wireYs[1] + 5} textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        H
      </text>

      <line x1="416" y1={wireYs[1]} x2="416" y2={wireYs[2]} stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx="416" cy={wireYs[2]} r="5" fill="var(--accent)" />
      <rect x="396" y={wireYs[1] - 18} width="40" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="416" y={wireYs[1] + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        R₂
      </text>

      {/* Qubit 3 stage: H */}
      <rect x="484" y={wireYs[2] - 18} width="38" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="503" y={wireYs[2] + 5} textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        H
      </text>

      {/* Bit-reversal SWAP between q1 and q3 */}
      <line x1="582" y1={wireYs[0]} x2="582" y2={wireYs[2]} stroke="var(--warn)" strokeWidth="2.2" />
      {[wireYs[0], wireYs[2]].map((sy, sIdx) => (
        <g key={`swap-${sIdx}`}>
          <line x1="574" y1={sy - 8} x2="590" y2={sy + 8} stroke="var(--warn)" strokeWidth="2.4" />
          <line x1="590" y1={sy - 8} x2="574" y2={sy + 8} stroke="var(--warn)" strokeWidth="2.4" />
        </g>
      ))}
      <rect x="546" y="198" width="72" height="18" rx="4" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="582" y="210" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        SWAP(1,3)
      </text>

      {/* Output state labels */}
      {[
        { y: wireYs[0], label: '(|0⟩ + e^(2πi·0.j₁j₂j₃)|1⟩)/√2' },
        { y: wireYs[1], label: '(|0⟩ + e^(2πi·0.j₂j₃)|1⟩)/√2' },
        { y: wireYs[2], label: '(|0⟩ + e^(2πi·0.j₃)|1⟩)/√2' },
      ].map((out, idx) => (
        <g key={`out-${idx}`}>
          <rect x="638" y={out.y - 16} width="158" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
          <text x="717" y={out.y + 3.5} textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            {out.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function QpeArchitectureSvg() {
  const wires = [82, 122, 162];
  const targetY = 208;
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Quantum Phase Estimation circuit showing t counting qubits prepared via Hadamard, controlled U^(2^j) powers acting on eigenstate |ψ⟩, followed by Inverse QFT and Z-basis measurement"
    >
      <defs>
        <marker id="qpe-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="230" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Quantum Phase Estimation (QPE): Phase Kickback + Inverse QFT (QFT†) Eigenvalue Readout
      </text>

      {/* Kickback badge clear of title and wires */}
      <rect x="166" y="40" width="340" height="21" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="336" y="54" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        U|ψ⟩ = e^(2πiφ)|ψ⟩ ⇒ |ψ⟩ stays untouched; phases kick onto c₀..c₂
      </text>

      {/* Counting register wires */}
      {wires.map((y, idx) => (
        <g key={`cw-${idx}`}>
          <line x1="92" y1={y} x2="520" y2={y} stroke="var(--border-strong)" strokeWidth="1.8" />
          <line x1="636" y1={y} x2="682" y2={y} stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#qpe-arr)" />
          <rect x="28" y={y - 14} width="62" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
          <text x="59" y={y + 4} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            c{idx}: |0⟩
          </text>
          {/* H gate */}
          <rect x="114" y={y - 14} width="32" height="28" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
          <text x="130" y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
            H
          </text>
        </g>
      ))}

      {/* Eigenstate target wire */}
      <line x1="92" y1={targetY} x2="782" y2={targetY} stroke="var(--teal)" strokeWidth="2.2" />
      <rect x="28" y={targetY - 15} width="62" height="30" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="59" y={targetY + 4} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        |ψ⟩
      </text>

      {/* Controlled-U^(2^j) gates */}
      {[
        { wireIdx: 2, x: 208, label: 'U^(2⁰)' },
        { wireIdx: 1, x: 312, label: 'U^(2¹)' },
        { wireIdx: 0, x: 416, label: 'U^(2²)' },
      ].map((g) => (
        <g key={g.label}>
          <line x1={g.x} y1={wires[g.wireIdx]} x2={g.x} y2={targetY - 17} stroke="var(--accent)" strokeWidth="1.8" />
          <circle cx={g.x} cy={wires[g.wireIdx]} r="5" fill="var(--accent)" />
          <rect x={g.x - 34} y={targetY - 17} width="68" height="34" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x={g.x} y={targetY + 4} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            {g.label}
          </text>
        </g>
      ))}

      {/* QFT† block */}
      <rect x="520" y="68" width="116" height="110" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="578" y="114" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        QFT†
      </text>
      <text x="578" y="134" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Inverse Fourier
      </text>
      <text x="578" y="148" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        (t-qubit readout)
      </text>

      {/* Measurement readout box */}
      <rect x="688" y="68" width="102" height="110" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="739" y="100" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Measure Z
      </text>
      <text x="739" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        |φ₁φ₂…φ_t⟩
      </text>
      <text x="739" y="142" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        φ̂ = y / 2^t
      </text>
      <text x="739" y="158" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        (≈ φ ± 2⁻ᵐ)
      </text>

      {/* Output eigenstate */}
      <rect x="688" y={targetY - 15} width="102" height="30" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="739" y={targetY + 4} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        |ψ⟩ Preserved
      </text>
    </svg>
  );
}

export const qftAndPhaseEstimationTopic: Topic = {
  id: 'qft-phase-estimation',
  number: '4.1',
  title: 'Quantum Fourier Transform (QFT) & Quantum Phase Estimation (QPE)',
  summary:
    'Map periodicities into amplitude phases via the Quantum Fourier Transform (QFT) in O(n²) gates, then invert it in Quantum Phase Estimation (QPE) to read unitary eigenvalues to m-bit precision.',
  status: 'ready',
  sections: [
    {
      id: 'qft-roots-of-unity',
      number: '4.1.1',
      title: 'Quantum Fourier Transform: Roots of Unity in Amplitude Space',
      depth: 'concept',
      summary:
        'Understand how the Quantum Fourier Transform (QFT) translates the Discrete Fourier Transform (DFT) into a unitary basis change on n qubits, factorizes into unentangled single-qubit rotations, and why measurement restricts classical readout.',
      prerequisites: ['Chapter 2 (Hadamard & Phase Gates)', 'Chapter 3 (Tensor Products)'],
      terms: [
        'Quantum Fourier Transform (QFT)',
        'Discrete Fourier Transform (DFT)',
        'Roots of Unity',
        'Binary Fractional Phase',
      ],
      slides: [
        {
          id: 'qft-amplitude-basis',
          title: 'Quantum Fourier Transform (QFT): Periodicity via Roots of Unity',
          subtitle:
            'Unitary analogue of the Discrete Fourier Transform (DFT) acting over N = 2ⁿ amplitudes in O(n²) gates',
          tag: 'Concept · Fourier Basis',
          fragments: 2,
          takeaway:
            'QFT performs the exact 2ⁿ-point DFT matrix on state amplitudes using O(n²) gates—but Born-rule measurement yields only one random sample, not the full spectrum.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <QftVsDftSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Unitary Roots-of-Unity Map</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      On computational basis state <MathFormula tex="|j\rangle" /> (<MathFormula tex="0 \le j &lt; 2^n" />
                      ), QFT maps amplitudes using <MathFormula tex="\omega_N = e^{2\pi i / N}" />:{' '}
                      <MathFormula tex="\text{QFT}_N|j\rangle = \frac{1}{\sqrt{N}} \sum_{k=0}^{N-1} e^{2\pi i jk / N} |k\rangle" />
                      .
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why QFT Does Not Replace Classical FFT
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Classical Fast Fourier Transform (FFT) outputs all <MathFormula tex="2^n" /> numbers in{' '}
                      <MathFormula tex="O(n 2^n)" /> time. QFT stores them in superposition—one measurement gives a single
                      index <MathFormula tex="k" />, so QFT excels specifically when periodicity concentrates{' '}
                      <MathFormula tex="|b_k|^2" /> on sharp peaks.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that for <MathFormula tex="n = 1" /> (<MathFormula tex="N = 2" />),{' '}
                <MathFormula tex="\omega_2 = e^{\pi i} = -1" />, so <MathFormula tex="\text{QFT}_2" /> is literally the
                single-qubit <strong>Hadamard gate</strong> <MathFormula tex="H" />:
              </p>
              <MathFormula
                tex="\text{QFT}_2 = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = H"
                display
              />
              <Callout kind="pitfall" title="Avoid the 'Exponentially Faster FFT' Myth">
                You cannot load an arbitrary <MathFormula tex="N" />-element classical audio signal into{' '}
                <MathFormula tex="n = \log_2 N" /> qubits and read out all <MathFormula tex="N" /> Fourier coefficients
                in <MathFormula tex="O(\log^2 N)" /> time. State preparation itself takes <MathFormula tex="\Omega(N)" />{' '}
                in general, and tomography of <MathFormula tex="N" /> amplitudes takes <MathFormula tex="\Omega(N)" />{' '}
                measurements. QFT is a <em>subroutine</em> for hidden-period and phase problems.
              </Callout>
            </>
          ),
          terms: ['Quantum Fourier Transform (QFT)', 'Discrete Fourier Transform (DFT)', 'Fast Fourier Transform (FFT)'],
          references: [
            {
              label: 'An Algorithm for the Machine Calculation of Complex Fourier Series',
              authors: 'Cooley, J. W., & Tukey, J. W.',
              venue: 'Mathematics of Computation, 19(90), pp. 297–301',
              year: 1965,
            },
            {
              label: 'Quantum Computation and Quantum Information (Ch. 5: Quantum Fourier Transform)',
              authors: 'Nielsen, M. A., & Chuang, I. L.',
              venue: 'Cambridge University Press (10th Anniversary Ed.)',
              year: 2010,
            },
          ],
        },
        {
          id: 'qft-product-factorization',
          title: 'Product Factorization: Turning Sums into Tensor Products',
          subtitle:
            'Why QFT|j⟩ requires zero entanglement on basis inputs and exposes binary fractional phases 0.j₁j₂…jₙ',
          tag: 'Concept · Algebraic Factorization',
          fragments: 0,
          takeaway:
            'Expanding k in binary splits the 2ⁿ-term Fourier sum into an n-qubit tensor product where qubit l carries binary fractional phase 0.j_{n-l+1}…j_n.',
          visual: (
            <Derivation
              title="Deriving the QFT Product State Representation"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Start from the N = 2ⁿ Discrete Fourier Transform sum',
                  tex: '\\text{QFT}|j\\rangle = \\frac{1}{2^{n/2}} \\sum_{k=0}^{2^n - 1} e^{2\\pi i j k / 2^n} |k\\rangle',
                  note: 'Here j and k are n-bit integers written in binary as j = j₁j₂…jₙ and k = k₁k₂…kₙ.',
                },
                {
                  label: 'Rewrite k/2ⁿ in binary fractional expansion',
                  tex: '\\frac{k}{2^n} = \\sum_{l=1}^{n} k_l \\, 2^{-l}, \\qquad |k\\rangle = |k_1\\rangle \\otimes |k_2\\rangle \\otimes \\cdots \\otimes |k_n\\rangle',
                  note: 'Because exp(a + b) = exp(a)·exp(b), the exponential over a sum factors into a product over bits k_l ∈ {0, 1}.',
                },
                {
                  label: 'Distribute sum and product across the n qubit registers',
                  tex: '\\text{QFT}|j\\rangle = \\frac{1}{2^{n/2}} \\bigotimes_{l=1}^{n} \\left( \\sum_{k_l \\in \\{0,1\\}} e^{2\\pi i j k_l 2^{-l}} |k_l\\rangle \\right) = \\bigotimes_{l=1}^{n} \\frac{|0\\rangle + e^{2\\pi i j 2^{-l}}|1\\rangle}{\\sqrt{2}}',
                  note: 'Each qubit l depends only on the fractional part of j·2⁻ˡ because integer multiples of 2π vanish: e^(2πi·m) = 1.',
                },
                {
                  label: 'Express j·2⁻ˡ mod 1 as binary fraction 0.j_{n-l+1}…j_n',
                  tex: '\\text{QFT}|j_1\\dots j_n\\rangle = \\frac{(|0\\rangle + e^{2\\pi i \\, 0.j_n}|1\\rangle)}{\\sqrt{2}} \\otimes \\frac{(|0\\rangle + e^{2\\pi i \\, 0.j_{n-1}j_n}|1\\rangle)}{\\sqrt{2}} \\otimes \\cdots \\otimes \\frac{(|0\\rangle + e^{2\\pi i \\, 0.j_1 j_2 \\dots j_n}|1\\rangle)}{\\sqrt{2}}',
                  note: '0.j₁…jₙ denotes j₁/2 + j₂/4 + … + jₙ/2ⁿ. Every basis input maps to an unentangled product state!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                This product factorization is the blueprint for the QFT circuit: each output qubit sits on the equator of
                the Bloch sphere (<MathFormula tex="(|0\rangle + e^{i\phi}|1\rangle)/\sqrt{2}" />) at an angle fixed by
                successively finer binary bits of <MathFormula tex="j" />.
              </p>
              <Callout kind="invariant" title="Notice the Reversed Bit Ordering">
                Output qubit <MathFormula tex="1" /> carries the coarsest phase <MathFormula tex="0.j_n" /> (controlled
                only by the least significant input bit <MathFormula tex="j_n" />), while output qubit{' '}
                <MathFormula tex="n" /> carries the finest phase <MathFormula tex="0.j_1 j_2 \dots j_n" />. That is why
                the standard circuit appends <MathFormula tex="\lfloor n/2 \rfloor" /> <code>SWAP</code> gates at the end
                to restore big-endian bit order!
              </Callout>
            </>
          ),
          terms: ['Binary Fractional Phase', 'Product State'],
          references: [
            {
              label: 'Quantum Computation and Quantum Information (Eqs. 5.4–5.10)',
              authors: 'Nielsen, M. A., & Chuang, I. L.',
              venue: 'Cambridge University Press',
              year: 2010,
            },
          ],
        },
        {
          id: 'check-qft-basis-readout',
          title: 'Diagnostic Check: QFT Basis States & Readout Constraints',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'QFT maps computational basis states to unentangled equatorial product states, and Born-rule measurement restricts readout to one frequency sample per shot.',
          visual: (
            <CheckQuestion
              scenario="An engineer proposes replacing a classical 2⁴⁰-point Fast Fourier Transform (FFT) used for audio spectrum analysis with a 40-qubit QFT circuit, claiming 'O(n²) = 1,600 gates gives all 2⁴⁰ frequency bins exponentially faster than O(n·2ⁿ).'"
              prompt="Which flaw fundamentally invalidates this proposal?"
              options={[
                {
                  id: 'a',
                  label: 'QFT becomes non-unitary beyond n > 20 qubits and drops high-frequency bins during norm scaling',
                  detail: 'Only real-valued Hadamard transforms preserve norm at scale.',
                },
                {
                  id: 'b',
                  label: 'QFT entangles every basis state |j⟩ into a maximally entangled Greenberger–Horne–Zeilinger (GHZ) state',
                  detail: 'Entanglement prevents classical bit-by-bit phase extraction.',
                },
                {
                  id: 'c',
                  label: 'QFT requires 2⁴⁰ physical qubits rather than n = 40 qubits to encode an N = 2⁴⁰-point audio signal',
                  detail: 'Each frequency bin requires its own dedicated physical wire.',
                },
                {
                  id: 'd',
                  label: 'QFT stores amplitudes in superposition; one measurement yields only a single random bin k, not all 2⁴⁰',
                  detail: 'Extracting the full spectrum still requires Ω(2⁴⁰) measurements (plus state-prep cost).',
                },
              ]}
              correctId="d"
              explanation="While QFT uses only O(n²) gates to transform 2ⁿ amplitudes in Hilbert space, Born-rule measurement collapses the register to a single classical index k with probability |b_k|². Recovering a dense spectrum requires exponential shots—QFT only helps when interference concentrates probability onto period peaks or eigenphases."
            />
          ),
          notes: (
            <p>
              In quantum algorithms, you never read out the full Fourier vector—you design an upstream oracle or phase
              kickback step so the target peak(s) hold <MathFormula tex="\Omega(1)" /> or{' '}
              <MathFormula tex="\Omega(1/\log N)" /> probability mass.
            </p>
          ),
        },
      ],
    },
    {
      id: 'qft-circuit-and-qpe',
      number: '4.1.2',
      title: 'O(n²) QFT Circuit & Quantum Phase Estimation (QPE)',
      depth: 'mechanism',
      summary:
        'Construct the O(n²) QFT gate network from Hadamard and Controlled Phase Rotation (CR_k) gates, prune tiny angles via Coppersmith’s Approximate QFT, and invert QFT in Quantum Phase Estimation (QPE) to extract unitary eigenphases.',
      prerequisites: ['Section 4.1.1 (QFT Product Factorization)', 'Chapter 3 (Phase Kickback)'],
      terms: [
        'Controlled Phase Rotation (CR_k)',
        'Approximate QFT',
        'Quantum Phase Estimation (QPE)',
        'Inverse Quantum Fourier Transform (QFT†)',
      ],
      slides: [
        {
          id: 'qft-circuit-rk-gates',
          title: 'The O(n²) QFT Circuit: Hadamard + Controlled-Rₖ Gates',
          subtitle:
            'Synthesizing binary fractional phases 0.j₁…jₙ with Controlled Phase Rotation (CR_k) and Bit-Reversal SWAP gates',
          tag: 'Mechanism · Circuit Synthesis',
          fragments: 2,
          takeaway:
            'Exact n-qubit QFT uses n(n+1)/2 Hadamard + CR_k gates plus ⌊n/2⌋ SWAPs—and Coppersmith’s Approximate QFT cuts this to O(n log(n/ε)) by dropping exponentially tiny rotations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <QftThreeQubitCircuitSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Exact O(n²) Gate Budget</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Define <MathFormula tex="R_k = \begin{pmatrix} 1 & 0 \\ 0 & e^{2\pi i / 2^k} \end{pmatrix}" /> (so{' '}
                      <MathFormula tex="R_2 = S" />, <MathFormula tex="R_3 = T" />). Wire <MathFormula tex="i" /> takes{' '}
                      <MathFormula tex="1" /> Hadamard (<MathFormula tex="e^{2\pi i \cdot 0.j_i}" />) plus{' '}
                      <MathFormula tex="n - i" /> controlled <MathFormula tex="R_k" /> gates, totaling{' '}
                      <MathFormula tex="\frac{n(n+1)}{2}" /> gates plus <MathFormula tex="\lfloor n/2 \rfloor" /> SWAPs.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Coppersmith Approximate QFT: O(n log n)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="n = 2048" />, <MathFormula tex="R_{2048}" /> rotates by{' '}
                      <MathFormula tex="2\pi / 2^{2048}" />—far below hardware noise! Dropping all{' '}
                      <MathFormula tex="R_k" /> with <MathFormula tex="k &gt; \lceil \log_2(n/\epsilon) \rceil" /> bounds
                      fidelity error to <MathFormula tex="\epsilon" /> with only{' '}
                      <MathFormula tex="O(n \log(n/\epsilon))" /> gates.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <MathFormula tex="H|j_1\rangle" /> produces{' '}
                <MathFormula tex="(|0\rangle + (-1)^{j_1}|1\rangle)/\sqrt{2} = (|0\rangle + e^{2\pi i \cdot 0.j_1}|1\rangle)/\sqrt{2}" />
                : the Hadamard gate itself supplies the leading <MathFormula tex="0.j_1" /> phase bit! Each subsequent{' '}
                <MathFormula tex="\text{CR}_k" /> controlled by <MathFormula tex="j_k" /> adds{' '}
                <MathFormula tex="2\pi j_k / 2^k" />, building <MathFormula tex="0.j_1 j_2 \dots j_n" /> bit by bit.
              </p>
              <Callout kind="production" title="Semi-Classical QFT (Griffiths–Niu Trick)">
                When QFT sits at the <em>end</em> of a circuit right before measurement (as in QPE and Shor’s algorithm!),
                you can replace all two-qubit <MathFormula tex="\text{CR}_k" /> gates with{' '}
                <strong>single-qubit classical feedback rotations</strong>: measure the least significant qubit first,
                then classically condition the <MathFormula tex="R_k" /> angle on the measured bit—eliminating every
                entangling gate in the QFT block!
              </Callout>
            </>
          ),
          terms: ['Controlled Phase Rotation (CR_k)', 'Approximate QFT', 'Bit-Reversal SWAP'],
          references: [
            {
              label: 'An Approximate Fourier Transform Useful in Quantum Factoring',
              authors: 'Coppersmith, D.',
              venue: 'IBM Research Report RC 19642 (quant-ph/0201067)',
              year: 1994,
            },
          ],
        },
        {
          id: 'qpe-eigenvalue-kickback',
          title: 'Quantum Phase Estimation (QPE): Eigenvalue Readout via Inverse QFT',
          subtitle:
            'Use controlled-U^(2^j) powers to kick eigenphase φ into the QFT product state, then apply QFT† to recover φ',
          tag: 'Mechanism · Eigenvalue Estimation',
          fragments: 2,
          takeaway:
            'Controlled-U^(2^j) powers prepare the exact QFT of |2^t φ⟩ via phase kickback, so Inverse QFT (QFT†) directly outputs binary phase bits |φ₁φ₂…φ_t⟩.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <QpeArchitectureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Repeated Squaring Kickback</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Given <MathFormula tex="U|\psi\rangle = e^{2\pi i \varphi}|\psi\rangle" /> (
                      <MathFormula tex="0 \le \varphi &lt; 1" />), applying controlled-<MathFormula tex="U^{2^j}" /> kicks
                      phase <MathFormula tex="e^{2\pi i (2^j \varphi)}" /> onto counting qubit <MathFormula tex="j" />—left-shifting{' '}
                      <MathFormula tex="\varphi" /> by <MathFormula tex="j" /> binary digits!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Inverse QFT (QFT†) Decodes |φ₁…φ_t⟩
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      After all <MathFormula tex="t" /> controlled powers, the counting register holds{' '}
                      <MathFormula tex="\frac{1}{2^{t/2}}\sum_{x=0}^{2^t-1} e^{2\pi i \varphi x}|x\rangle = \text{QFT}_{2^t}|2^t\varphi\rangle" />
                      . Applying <MathFormula tex="\text{QFT}^\dagger" /> inverts the transform back to{' '}
                      <MathFormula tex="|2^t \varphi\rangle" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that <MathFormula tex="|\psi\rangle" /> never gets measured or destroyed during QPE—it stays intact
                as a catalyst because it is an eigenstate of <MathFormula tex="U" />. Even better: if the target register
                starts in an arbitrary superposition <MathFormula tex="\sum_m c_m |\psi_m\rangle" /> of eigenstates, QPE
                creates <MathFormula tex="\sum_m c_m |\tilde{\varphi}_m\rangle|\psi_m\rangle" />, sampling{' '}
                <MathFormula tex="\tilde{\varphi}_m" /> with probability <MathFormula tex="|c_m|^2" /> and projecting the
                target onto <MathFormula tex="|\psi_m\rangle" />!
              </p>
              <Callout kind="research" title="Critical Efficiency Requirement: Fast-Forwarding U^(2^j)">
                QPE only runs efficiently when <MathFormula tex="U^{2^j}" /> can be compiled in polynomial time in{' '}
                <MathFormula tex="j" /> (rather than repeating <MathFormula tex="U" /> <MathFormula tex="2^j" /> times).
                Modular exponentiation <MathFormula tex="a^{2^j} \bmod N" /> achieves this via classical repeated squaring!
              </Callout>
            </>
          ),
          terms: ['Quantum Phase Estimation (QPE)', 'Inverse Quantum Fourier Transform (QFT†)', 'Eigenphase'],
          references: [
            {
              label: 'Quantum Measurements and the Abelian Stabilizer Problem',
              authors: 'Kitaev, A. Y.',
              venue: 'arXiv:quant-ph/9511026',
              year: 1995,
            },
            {
              label: 'Quantum Algorithms Revisited',
              authors: 'Cleve, R., Ekert, A., Macchiavello, C., & Mosca, M.',
              venue: 'Proceedings of the Royal Society of London A, 454(1969), pp. 339–354',
              year: 1998,
            },
          ],
        },
        {
          id: 'qpe-precision-statetrace',
          title: 'Tracing 3-Qubit QPE (φ = 5/8) & Non-Dyadic Precision Bounds',
          subtitle:
            'Step through exact dyadic phase recovery vs. sinc² spectral leakage for irrational or non-dyadic phases',
          tag: 'Mechanism · State Trace & Bounds',
          fragments: 0,
          takeaway:
            'Exact m-bit phases resolve with 100% probability; general phases require t = m + ⌈log₂(2 + 1/(2ε))⌉ counting qubits to succeed with probability ≥ 1 − ε.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="State Trace: 3-Qubit QPE on Eigenphase φ = 5/8 (0.101₂)"
                steps={[
                  {
                    label: '1. Initialize Registers',
                    summary: 'Prepare t = 3 counting qubits in |000⟩ alongside eigenstate |ψ⟩ with eigenvalue exp(2πi · 5/8).',
                    status: 'normal',
                    state: {
                      'Counting Register': '|000⟩',
                      'Target Register': '|ψ⟩ (U|ψ⟩ = e^(2πi·5/8)|ψ⟩)',
                      'Phase Binary (φ)': '5/8 = 0.101₂',
                    },
                  },
                  {
                    label: '2. Hadamard Layer H⊗³',
                    summary: 'Put all 3 counting qubits into uniform superposition (1/√8) Σ |x⟩ before phase kickback.',
                    status: 'normal',
                    state: {
                      'Counting Register': '[(|0⟩+|1⟩)/√2]⊗³',
                      'Target Register': '|ψ⟩ (unchanged)',
                      'Phase Binary (φ)': '5/8 = 0.101₂',
                    },
                  },
                  {
                    label: '3. Controlled-U^(2^j) Kickback',
                    summary: 'Controlled powers U⁴, U², U¹ kick binary shifts 4φ ≡ 0.1₂, 2φ ≡ 0.01₂, φ = 0.101₂ onto counting wires—matching QFT₈|101⟩!',
                    status: 'normal',
                    state: {
                      'Counting Register': '(|0⟩+e^{2πi·0.1}|1⟩)⊗(|0⟩+e^{2πi·0.01}|1⟩)⊗(|0⟩+e^{2πi·0.101}|1⟩)/√8',
                      'Target Register': '|ψ⟩ (still unentangled)',
                      'Phase Binary (φ)': 'QFT₈|101⟩ state formed',
                    },
                  },
                  {
                    label: '4. Apply QFT₈† & Measure',
                    summary: 'Inverse QFT maps QFT₈|101⟩ deterministically back to |101⟩; Z-basis readout recovers y = 5 ⇒ φ̂ = 5/8.',
                    status: 'ok',
                    state: {
                      'Counting Register': '|101⟩ (P = 100.0%)',
                      'Target Register': '|ψ⟩ (preserved)',
                      'Phase Binary (φ)': 'φ̂ = 5/8 = 0.625 exact',
                    },
                  },
                ]}
              />
              <MetricChart
                title="QPE Success Probability vs. Extra Guard Qubits (p = t − m) for Worst-Case Non-Dyadic φ"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'p = 0 guard qubits (t = m)',
                    sublabel: '4/(π²) worst-case half-bin offset',
                    value: 40.5,
                    displayValue: '40.5%',
                    tone: 'warn',
                  },
                  {
                    label: 'p = 1 guard qubit (t = m + 1)',
                    sublabel: '8/(π²) inside ±2⁻ᵐ',
                    value: 81.1,
                    displayValue: '81.1%',
                    tone: 'accent',
                  },
                  {
                    label: 'p = 3 guard qubits (t = m + 3)',
                    sublabel: 'Bound ≥ 91.7% (actual 96.4%)',
                    value: 96.4,
                    displayValue: '96.4%',
                    tone: 'teal',
                  },
                  {
                    label: 'p = 5 guard qubits (t = m + 5)',
                    sublabel: 'Bound ≥ 98.4% (actual 99.1%)',
                    value: 99.1,
                    displayValue: '99.1%',
                    tone: 'ok',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                When <MathFormula tex="\varphi" /> is <em>not</em> an exact <MathFormula tex="t" />-bit binary fraction
                (such as <MathFormula tex="\varphi = 1/3" />), <MathFormula tex="\text{QFT}^\dagger" /> yields amplitude{' '}
                <MathFormula tex="\alpha_y = \frac{1}{2^t} \sum_{x=0}^{2^t-1} e^{2\pi i (\varphi - y/2^t) x}" />, whose
                squared magnitude follows a peaked <MathFormula tex="\text{sinc}^2" /> envelope centered at{' '}
                <MathFormula tex="2^t \varphi" />.
              </p>
              <Callout kind="invariant" title="Nielsen & Chuang Precision Guarantee">
                To estimate <MathFormula tex="\varphi" /> accurately to <MathFormula tex="m" /> bits (error{' '}
                <MathFormula tex="\le 2^{-m}" />) with failure probability at most <MathFormula tex="\epsilon" />,
                choose{' '}
                <MathFormula tex="t = m + \left\lceil \log_2 \left( 2 + \frac{1}{2\epsilon} \right) \right\rceil" />{' '}
                counting qubits—only logarithmic overhead in <MathFormula tex="1/\epsilon" />!
              </Callout>
            </>
          ),
          terms: ['Non-Dyadic Phase', 'Sinc² Spectral Leakage', 'Guard Qubits'],
          references: [
            {
              label: 'Quantum Computation and Quantum Information (Theorem 5.2, Section 5.2.1)',
              authors: 'Nielsen, M. A., & Chuang, I. L.',
              venue: 'Cambridge University Press',
              year: 2010,
            },
          ],
        },
        {
          id: 'check-qpe-circuit-precision',
          title: 'Diagnostic Check: Controlled-U^(2^j) & Non-Dyadic Precision',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'QPE uses O(log(1/ε)) extra guard qubits to concentrate sinc² leakage within 2⁻ᵐ, and relies on fast-forwardable U^(2^j) operators.',
          visual: (
            <CheckQuestion
              scenario="You configure Quantum Phase Estimation (QPE) with t = 8 counting qubits to estimate an eigenvalue φ = 1/3 of a unitary operator U. Since 1/3 = 0.01010101…₂ is non-terminating in binary, it never equals k/256 exactly."
              prompt="What does the Inverse QFT (QFT†) output upon Z-basis measurement, and how do you guarantee 8-bit accuracy (error ≤ 2⁻⁸) with ≥ 99% confidence?"
              options={[
                {
                  id: 'a',
                  label: 'It collapses to |00000000⟩ with 100% probability because non-dyadic phases destructively cancel across all bins',
                  detail: 'Only rational numbers with power-of-2 denominators produce non-zero amplitudes.',
                },
                {
                  id: 'b',
                  label: 'Amplitudes follow a sinc² peak near ⌊256/3⌋ = 85; adding p = ⌈log₂(2 + 1/(2·0.01))⌉ = 6 guard qubits (t = 14 total) guarantees 8-bit precision ≥ 99%',
                  detail: 'Logarithmic guard qubits suppress sinc² tails below ε = 0.01.',
                },
                {
                  id: 'c',
                  label: 'You must apply U sequentially 2⁸ = 256 times on a single ancilla without Hadamard gates',
                  detail: 'Controlled-U^(2^j) cannot operate in parallel on non-dyadic eigenvalues.',
                },
                {
                  id: 'd',
                  label: 'You replace QFT† with a Grover diffuser so the non-dyadic phase amplifies at O(√256) = 16 steps',
                  detail: 'Grover amplification converts irrational fractions into exact integers.',
                },
              ]}
              correctId="b"
              explanation="For any non-dyadic phase φ, QFT† produces a Dirichlet (sinc²) distribution sharply peaked around the nearest integer to 2^t φ (here 85 and 86 for t = 8). Adding p = ⌈log₂(2 + 1/(2ε))⌉ = 6 guard qubits ensures the rounded m = 8 most significant bits are within 2⁻⁸ of φ with probability ≥ 1 − ε = 99%."
            />
          ),
          notes: (
            <>
              <p>
                Even with zero extra guard qubits (<MathFormula tex="t = m" />), the Dirichlet (<MathFormula tex="\text{sinc}^2" />)
                interference peak guarantees at least <MathFormula tex="8/\pi^2 \approx 81.1\%" /> probability of landing
                on one of the two integer bins bracketing <MathFormula tex="2^t\varphi" />.
              </p>
              <p>
                When a single high-confidence shot matters (as in Shor’s algorithm or quantum chemistry energy
                estimation), adding <MathFormula tex="p = \lceil \log_2(2 + 1/(2\epsilon)) \rceil" /> guard qubits
                suppresses the <MathFormula tex="\text{sinc}^2" /> tails exponentially at only logarithmic circuit cost
                (<MathFormula tex="p = 6" /> qubits raises confidence to <MathFormula tex="\ge 99\%" /> for{' '}
                <MathFormula tex="m = 8" /> bits!). Alternatively, teams can run smaller <MathFormula tex="t" /> circuits
                repeatedly and take the statistical median.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
