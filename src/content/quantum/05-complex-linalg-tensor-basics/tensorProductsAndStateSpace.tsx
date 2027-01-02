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
import { ComplexAmplitudeTensorLab } from './labs/ComplexAmplitudeTensorLab';

function KroneckerBlockSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Kronecker Tensor Product building 4-dimensional state vector |0⟩ ⊗ |1⟩ and 4x4 operator matrix H ⊗ I from 2x2 blocks"
    >
      {/* Left panel: Ket Kronecker */}
      <rect x="14" y="10" width="386" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Vector Kronecker Product: |0⟩ ⊗ |1⟩ ∈ ℂ⁴
      </text>
      <text x="32" y="51" fontSize="10.2" fill="var(--text-muted)">
        Each entry of the left ket scales a full copy of the right ket
      </text>

      <rect x="30" y="66" width="96" height="72" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="78" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        |0⟩ = [1, 0]ᵀ
      </text>
      <text x="78" y="108" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        α = 1
      </text>
      <text x="78" y="124" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        β = 0
      </text>

      <text x="140" y="106" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--text)">
        ⊗
      </text>

      <rect x="154" y="66" width="96" height="72" rx="7" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="202" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        |1⟩ = [0, 1]ᵀ
      </text>
      <text x="202" y="108" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        γ = 0
      </text>
      <text x="202" y="124" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        δ = 1
      </text>

      <text x="264" y="106" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--text)">
        =
      </text>

      <rect x="278" y="60" width="106" height="92" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="286" y="79" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1·[0,1]ᵀ → |00⟩: 0
      </text>
      <text x="331" y="96" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        |01⟩: 1
      </text>
      <text x="286" y="116" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        0·[0,1]ᵀ → |10⟩: 0
      </text>
      <text x="331" y="133" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |11⟩: 0
      </text>

      <rect x="30" y="168" width="354" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="207" y="190" textAnchor="middle" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        |01⟩ = [0, 1, 0, 0]ᵀ (dim = 2 × 2 = 4, NOT 2 + 2!)
      </text>

      {/* Right panel: Matrix Kronecker */}
      <rect x="420" y="10" width="386" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="438" y="34" fontSize="12" fontWeight="700" fill="var(--purple)">
        B. Operator Block Expansion: H ⊗ I ∈ ℂ⁴ˣ⁴
      </text>
      <text x="438" y="51" fontSize="10.2" fill="var(--text-muted)">
        Each entry Hⱼₖ multiplies the entire 2×2 identity block I₂
      </text>

      {/* 2x2 Block Diagram */}
      <rect x="440" y="64" width="166" height="90" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="523" y="86" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        (1/√2) · [ +I₂  +I₂ ]
      </text>
      <text x="551" y="106" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        [ +I₂  −I₂ ]
      </text>
      <text x="523" y="136" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        H on Qubit 0, I₂ on Qubit 1
      </text>

      <rect x="618" y="64" width="172" height="90" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="628" y="83" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1/√2 · [[ 1, 0,  1, 0],
      </text>
      <text x="670" y="100" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [ 0, 1,  0, 1],
      </text>
      <text x="670" y="117" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [ 1, 0, −1, 0],
      </text>
      <text x="670" y="134" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        [ 0, 1,  0,−1]]
      </text>

      <rect x="438" y="168" width="352" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="614" y="190" textAnchor="middle" fontSize="10" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--purple)">
        Mixed-Product Law: (A ⊗ B)(|ψ⟩ ⊗ |φ⟩) = (A|ψ⟩) ⊗ (B|φ⟩)
      </text>
    </svg>
  );
}

function DenseVsMpsVsQpuSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Dense 2^n State-Vector simulation hitting 16 TiB at 40 qubits versus Matrix Product State Tensor Networks scaling with bond dimension chi versus physical Quantum Processing Units"
    >
      {/* Column 1: Dense State-Vector */}
      <rect x="14" y="10" width="252" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="140" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        1. Dense State-Vector (SV)
      </text>
      <text x="140" y="51" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Flat array of 2ⁿ complex128 numbers
      </text>

      <rect x="34" y="68" width="212" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="140" y="87" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        RAM = 2ⁿ × 16 bytes
      </text>
      <text x="140" y="103" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        40 qubits = 16 TiB (cluster wall!)
      </text>

      <rect x="34" y="126" width="212" height="66" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="140" y="146" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text-secondary)">
        Exact for arbitrary entanglement
      </text>
      <text x="140" y="164" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Used by cuStateVec / Qiskit Aer SV
      </text>
      <text x="140" y="180" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Hard ceiling ~34–46 qubits on clusters
      </text>

      {/* Column 2: Matrix Product State (MPS) */}
      <rect x="284" y="10" width="252" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="410" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        2. Matrix Product State (MPS)
      </text>
      <text x="410" y="51" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Factorized 1D chain of n rank-3 tensors
      </text>

      {/* Mini tensor chain diagram */}
      <line x1="336" y1="88" x2="484" y2="88" stroke="var(--accent)" strokeWidth="2.2" />
      <rect x="316" y="72" width="36" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="334" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        T₀
      </text>
      <rect x="392" y="72" width="36" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="410" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        T₁
      </text>
      <rect x="468" y="72" width="36" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="486" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Tₙ
      </text>
      <text x="372" y="81" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        χ
      </text>
      <text x="448" y="81" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        χ
      </text>

      <rect x="304" y="126" width="212" height="66" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="410" y="146" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        RAM = O(n · 2χ² · 16 B)
      </text>
      <text x="410" y="164" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        100+ qubits on 1 Graphics Processing Unit (GPU)
      </text>
      <text x="410" y="180" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Deep entanglement forces χ → 2^(n/2)
      </text>

      {/* Column 3: Real QPU */}
      <rect x="554" y="10" width="252" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="680" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. Quantum Processing Unit (QPU)
      </text>
      <text x="680" y="51" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        Nature stores 2ⁿ amplitudes in n qubits
      </text>

      <rect x="574" y="68" width="212" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="680" y="87" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Physical footprint = O(n) qubits
      </text>
      <text x="680" y="103" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        No exponential RAM needed!
      </text>

      <rect x="574" y="126" width="212" height="66" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="680" y="146" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text-secondary)">
        Readout capped at n bits per shot
      </text>
      <text x="680" y="164" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Limited by decoherence &amp; gate noise
      </text>
      <text x="680" y="180" textAnchor="middle" fontSize="9.3" fill="var(--text-muted)">
        Needs Quantum Error Correction (QEC)
      </text>
    </svg>
  );
}

export const tensorProductsAndStateSpaceTopic: Topic = {
  id: 'tensor-products-and-state-space',
  number: '1.2',
  title: 'Tensor Products (⊗), Exponential State Space & Reversible Computing',
  summary:
    'Compute Kronecker products (|0⟩⊗|1⟩, H⊗I), prove entanglement via non-factorizability, bridge classical NOT-AND (NAND) Landauer erasure to reversible Unitary gates, and analyze the 2ⁿ memory wall with 2024–2026 Tensor Network simulators and ComplexAmplitudeTensorLab.',
  status: 'ready',
  sections: [
    {
      id: 'kronecker-tensor-and-reversibility',
      number: '1.2.1',
      title: 'Kronecker Tensor Products (⊗), Entanglement & Reversible Logic',
      depth: 'internals',
      summary:
        'Master step-by-step Kronecker products for composite states and multi-qubit operators, prove why entangled states cannot factor, and contrast irreversible classical NOT-AND (NAND) heat dissipation (Landauer’s limit) against reversible Unitary logic.',
      prerequisites: ['Topic 1.1 (Complex Amplitudes & Unitary Operators)'],
      terms: [
        'Kronecker Tensor Product',
        'Separable Product State',
        'Entangled State',
        'Landauer Limit',
        'Reversible Computing',
        'Toffoli Gate',
      ],
      slides: [
        {
          id: 'kronecker-product-definition',
          title: 'Composite Systems: The Kronecker Tensor Product (⊗)',
          subtitle:
            'Why n qubits occupy a 2ⁿ-dimensional Hilbert space ℂ^(2ⁿ) rather than a 2n-dimensional sum',
          tag: 'Mechanism · Tensor Algebra',
          fragments: 2,
          takeaway:
            'Combining two quantum registers via tensor product ⊗ multiplies their dimensions (2 × 2 = 4) and enables states that cannot be factored back into separate single-qubit kets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <KroneckerBlockSvg />

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">Why Multiply Instead of Add?</div>
                    <div style={{ fontSize: '0.84rem', lineHeight: 1.5 }}>
                      Two classical bits have <MathFormula tex="2 \times 2 = 4" /> joint configurations:{' '}
                      <code>00, 01, 10, 11</code>. Because quantum mechanics assigns an independent complex amplitude to{' '}
                      <em>every</em> classical configuration, a 2-qubit state needs{' '}
                      <MathFormula tex="2^2 = 4" /> complex amplitudes in <MathFormula tex="\mathbb{C}^2 \otimes \mathbb{C}^2 \cong \mathbb{C}^4" />—not{' '}
                      <MathFormula tex="2 + 2 = 4" /> by coincidence, because for <MathFormula tex="n = 10" /> qubits,{' '}
                      <MathFormula tex="2^{10} = 1024 \gg 2 \times 10 = 20" />!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                    <div className="panel-box-title">Mixed-Product &amp; Identity Rules</div>
                    <MathFormula tex="(A \otimes B)(|\psi\rangle \otimes |\phi\rangle) = (A|\psi\rangle) \otimes (B|\phi\rangle)" display />
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Applying gate <MathFormula tex="H" /> only to Qubit 0 in a 2-qubit circuit means applying the{' '}
                      <MathFormula tex="4 \times 4" /> Unitary <MathFormula tex="H \otimes I_2" /> across the full joint space.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Tensor Product Preserves Unitarity">
                  If <MathFormula tex="U" /> and <MathFormula tex="V" /> are Unitary, their Kronecker product{' '}
                  <MathFormula tex="U \otimes V" /> is automatically Unitary because{' '}
                  <MathFormula tex="(U \otimes V)^\dagger (U \otimes V) = (U^\dagger U) \otimes (V^\dagger V) = I \otimes I = I" />.
                  Independent local gates therefore never break global Born probability conservation.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In programming terms, if a 1-qubit state is a <code>complex128[2]</code> array, a 2-qubit state is a{' '}
                <code>complex128[4]</code> array (indexed by <code>00, 01, 10, 11</code>), and an <MathFormula tex="n" />
                -qubit state is a <code>complex128[1 &lt;&lt; n]</code> array.
              </p>
              <p>
                Notice that the Kronecker product <MathFormula tex="A \otimes B" /> is <strong>not</strong> commutative
                (<MathFormula tex="|0\rangle \otimes |1\rangle = |01\rangle \neq |10\rangle = |1\rangle \otimes |0\rangle" />),
                so qubit ordering conventions (big-endian Qiskit vs. little-endian textbook) must always be checked!
              </p>
            </>
          ),
        },
        {
          id: 'worked-kronecker-derivation',
          title: 'Worked Derivation: Kronecker Computations & Entanglement Proof',
          subtitle:
            'Hand-trace |0⟩ ⊗ |1⟩, (H ⊗ I)|00⟩, and prove why Bell state (|00⟩ + |11⟩)/√2 cannot factor',
          tag: 'Formal Theory · Separability',
          fragments: 0,
          takeaway:
            'A 2-qubit ket c₀₀|00⟩ + c₀₁|01⟩ + c₁₀|10⟩ + c₁₁|11⟩ is separable iff c₀₀c₁₁ − c₀₁c₁₀ = 0; Bell states violate this determinant test and are entangled.',
          visual: (
            <Derivation
              title="From Kronecker Products to Non-Factorizable Entanglement"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Compute Product Ket |0⟩ ⊗ |1⟩ → [0, 1, 0, 0]ᵀ',
                  tex: '|0\\rangle \\otimes |1\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix} \\otimes \\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 1 \\cdot \\begin{pmatrix}0\\\\1\\end{pmatrix} \\\\ 0 \\cdot \\begin{pmatrix}0\\\\1\\end{pmatrix} \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix} = |01\\rangle',
                  note: 'Index 1 (binary 01) gets amplitude 1 while indices 00, 10, 11 get 0.',
                },
                {
                  label: 'Apply Single-Qubit Operator H ⊗ I to |00⟩',
                  tex: '(H \\otimes I)(|0\\rangle \\otimes |0\\rangle) = (H|0\\rangle) \\otimes (I|0\\rangle) = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix} \\otimes \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\\\ 0 \\end{pmatrix} = |+\\rangle \\otimes |0\\rangle',
                  note: 'Even though H creates superposition on Qubit 0, the joint state still factors cleanly as |+⟩ ⊗ |0⟩ (zero entanglement).',
                },
                {
                  label: 'Attempt to Factor Bell State |Φ⁺⟩ = (|00⟩ + |11⟩)/√2',
                  tex: '(a|0\\rangle + b|1\\rangle) \\otimes (c|0\\rangle + d|1\\rangle) = ac|00\\rangle + ad|01\\rangle + bc|10\\rangle + bd|11\\rangle \\stackrel{?}{=} \\frac{1}{\\sqrt{2}}|00\\rangle + \\frac{1}{\\sqrt{2}}|11\\rangle',
                  note: 'Matching coefficients requires ac = 1/√2, bd = 1/√2 (so a,b,c,d ≠ 0), yet simultaneously ad = 0 and bc = 0 — algebraic contradiction!',
                },
                {
                  label: 'State the Exact 2-Qubit Separability Determinant Criterion',
                  tex: '\\Delta(\\psi) = c_{00}c_{11} - c_{01}c_{10} = \\left(\\frac{1}{\\sqrt{2}}\\right)\\left(\\frac{1}{\\sqrt{2}}\\right) - (0)(0) = \\frac{1}{2} \\neq 0 \\implies \\text{Entangled!}',
                  note: 'In a product state, c₀₀c₁₁ − c₀₁c₁₀ = (ac)(bd) − (ad)(bc) = 0 identically. Any Δ ≠ 0 proves entanglement!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Most states in <MathFormula tex="\mathbb{C}^4" /> are <em>not</em> tensor products! A general 2-qubit
                state has 3 complex degrees of freedom (4 amplitudes minus 1 global norm/phase), whereas a factorized pair{' '}
                <MathFormula tex="|\psi\rangle \otimes |\phi\rangle" /> only has <MathFormula tex="1 + 1 = 2" /> degrees
                of freedom. That missing degree of freedom is precisely <strong>quantum entanglement</strong>.
              </p>
              <p>
                Creating entanglement requires an entangling 2-qubit gate such as Controlled-NOT (<code>CNOT</code>)
                that cannot be written as <MathFormula tex="U \otimes V" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Quantum Computation and Quantum Information (Ch. 2.1.7 & 2.4: Tensor Products & Density Operators)',
              authors: 'Nielsen, M. A., & Chuang, I. L.',
              venue: 'Cambridge University Press',
              year: 2010,
            },
          ],
        },
        {
          id: 'landauer-reversible-computing',
          title: 'Irreversible Classical NOT-AND (NAND) vs. Reversible Quantum Gates',
          subtitle:
            'Why 2 → 1 bit erasure dissipates k_B·T·ln(2) Landauer heat—and why Unitary quantum gates are strictly bijective',
          tag: 'Internals · Thermodynamics & Logic',
          fragments: 2,
          takeaway:
            'Classical NOT-AND (NAND) erases 1 bit of history per gate (dissipating ≥ k_B·T·ln 2 heat), whereas every quantum Unitary gate U is strictly reversible with inverse U†.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Comparing Irreversible Classical NOT-AND (NAND) vs. Reversible 3-Wire Toffoli (CCNOT)"
                columns={['Gate / Mapping', 'Input → Output', 'Information & Entropy Status']}
                steps={[
                  {
                    label: 'Classical NAND (2 → 1 bits)',
                    summary:
                      'Classical Complementary Metal-Oxide-Semiconductor (CMOS) NOT-AND (NAND) maps 4 possible 2-bit inputs into just 2 output values (0 or 1).',
                    status: 'fault',
                    state: {
                      'NAND(0, 0) → 1': 'Many-to-one collapse (cannot tell (0,0), (0,1), or (1,0) apart!)',
                      'NAND(0, 1) → 1': '1 bit of input history destroyed into thermal lattice phonons',
                      'NAND(1, 0) → 1': 'Landauer bound: Q ≥ k_B · T · ln(2) ≈ 2.87×10⁻²¹ J at 300 K',
                      'NAND(1, 1) → 0': 'Irreversible: no inverse gate U⁻¹ exists',
                    },
                  },
                  {
                    label: 'Reversible Controlled-Controlled-NOT (CCNOT / Toffoli, 3 → 3)',
                    summary:
                      'Bennett (1973) & Quantum logic embed NAND into a 3-wire Controlled-Controlled-NOT (CCNOT / Toffoli) bijection: (a, b, c) → (a, b, c ⊕ (a·b)).',
                    status: 'ok',
                    state: {
                      'Toffoli(0, 0, 1) → (0, 0, 1)': 'With ancilla c = 1, target wire computes NAND(a,b)!',
                      'Toffoli(0, 1, 1) → (0, 1, 1)': 'Control wires (a, b) preserved — 1-to-1 bijection',
                      'Toffoli(1, 0, 1) → (1, 0, 1)': '8×8 permutation matrix: U† = U (self-inverse!)',
                      'Toffoli(1, 1, 1) → (1, 1, 0)': 'Zero logical bit erasure → Unitary quantum-compatible',
                    },
                  },
                ]}
              />

              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
                  <div className="panel-box-title">Why Unitary Evolution Forbids Classical Erasure</div>
                  <div style={{ fontSize: '0.85rem', lineHeight: 1.55 }}>
                    Every valid quantum gate <MathFormula tex="U" /> must satisfy <MathFormula tex="U^\dagger U = I" />,
                    meaning <MathFormula tex="U" /> is invertible (<MathFormula tex="\det U \neq 0" />) and maps distinct
                    orthogonal states <MathFormula tex="|x\rangle \neq |y\rangle" /> to distinct orthogonal outputs{' '}
                    <MathFormula tex="\langle U x | U y \rangle = \langle x | y \rangle = 0" />. You cannot build a
                    2-to-1 gate like <code>RESET(|0⟩ or |1⟩ → |0⟩)</code> using pure Unitary gates—resetting a qubit
                    requires an open measurement or coupling to a cold dissipative environment (ancilla dump).
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="research" title="Thermodynamics of Quantum Computing & Garbage Uncomputation">
                  Because quantum oracles must be Unitary, computing <MathFormula tex="f(x)" /> reversibly leaves
                  intermediate scratch ("garbage") ancilla qubits entangled with <MathFormula tex="|x\rangle" />, which
                  destroys interference! Quantum compilers must therefore run Bennett’s{' '}
                  <strong>compute → copy-out → uncompute</strong> (<MathFormula tex="U_f^\dagger" />) pattern to clean
                  ancillas back to <MathFormula tex="|0\rangle" /> before interference can succeed.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Rolf Landauer proved in 1961 that computation itself does not require energy—<em>erasure</em> does.
                Modern CMOS silicon chips dissipate roughly <MathFormula tex="10^4\times" /> to{' '}
                <MathFormula tex="10^6\times" /> more energy per switching event than Landauer’s theoretical floor{' '}
                <MathFormula tex="k_B T \ln 2" />.
              </p>
              <p>
                For quantum computers, reversibility is not just an energy optimization—it is a hard algebraic
                requirement of Schrödinger’s Unitary time evolution. Even classical subroutines like modular addition
                inside Shor’s algorithm must be compiled into reversible Toffoli + Controlled-NOT (<code>CNOT</code>)
                circuits plus uncomputation!
              </p>
            </>
          ),
          references: [
            {
              label: 'Irreversibility and Heat Generation in the Computing Process',
              authors: 'Landauer, R.',
              venue: 'IBM Journal of Research and Development, 5(3), pp. 183–191',
              year: 1961,
            },
            {
              label: 'Logical Reversibility of Computation',
              authors: 'Bennett, C. H.',
              venue: 'IBM Journal of Research and Development, 17(6), pp. 525–532',
              year: 1973,
            },
          ],
        },
        {
          id: 'check-tensor-landauer',
          title: 'Diagnostic Check: Separable Product States vs. Entanglement',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Check · Tensor Separability',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="Consider the 2-qubit state |ψ⟩ = (1/2)|00⟩ + (1/2)|01⟩ + (1/2)|10⟩ + (1/2)|11⟩ and the singlet state |Ψ⁻⟩ = (1/√2)|01⟩ − (1/√2)|10⟩."
              prompt="Which statement accurately classifies |ψ⟩ and |Ψ⁻⟩ using the Kronecker separability determinant Δ = c₀₀c₁₁ − c₀₁c₁₀?"
              options={[
                {
                  id: 'a',
                  label: 'Both |ψ⟩ and |Ψ⁻⟩ are entangled because both have multiple nonzero basis terms',
                  detail: 'Equal superposition across all 4 basis states does not automatically imply entanglement',
                },
                {
                  id: 'b',
                  label: 'Both |ψ⟩ and |Ψ⁻⟩ factor into single-qubit Kronecker products',
                  detail: '|Ψ⁻⟩ has Δ = 0 − (1/√2)(−1/√2) = +1/2 ≠ 0, so it cannot factor',
                },
                {
                  id: 'c',
                  label: '|ψ⟩ is separable (|+⟩ ⊗ |+⟩, Δ = 0), whereas |Ψ⁻⟩ is entangled (Δ = 1/2 ≠ 0)',
                  detail: 'For |ψ⟩: (1/2)(1/2) − (1/2)(1/2) = 0; for |Ψ⁻⟩: (0)(0) − (1/√2)(−1/√2) = +1/2 ≠ 0',
                },
                {
                  id: 'd',
                  label: '|ψ⟩ is entangled because it spans ℂ⁴, while |Ψ⁻⟩ is separable',
                  detail: 'Every 2-qubit state lives in ℂ⁴ regardless of whether it is separable or entangled',
                },
              ]}
              correctId="c"
              explanation="Expanding |+⟩ ⊗ |+⟩ = (|0⟩+|1⟩)/√2 ⊗ (|0⟩+|1⟩)/√2 yields (1/2)(|00⟩+|01⟩+|10⟩+|11⟩) = |ψ⟩, with Δ = (1/2)(1/2) − (1/2)(1/2) = 0 (zero entanglement). By contrast, singlet |Ψ⁻⟩ has c₀₀ = c₁₁ = 0 and c₀₁ = −c₁₀ = 1/√2, giving Δ = +1/2 ≠ 0 — proving it is maximally entangled."
            />
          ),
          notes: (
            <p>
              Always remember: <strong>superposition is not entanglement</strong>! State <MathFormula tex="|+\rangle \otimes |+\rangle" />{' '}
              is an equal superposition over all four bitstrings yet carries zero entanglement because measuring Qubit 0
              leaves Qubit 1 completely unchanged in <MathFormula tex="|+\rangle" />.
            </p>
          ),
        },
      ],
    },
    {
      id: 'exponential-state-space-sota-and-lab',
      number: '1.2.2',
      title: 'The 2ⁿ State-Vector Memory Wall, 2024–2026 SOTA & Lab',
      depth: 'sota',
      summary:
        'Quantify the exponential 2ⁿ state-vector Random-Access Memory (RAM) wall (40 qubits = 16 TiB), analyze 2024–2026 State of the Art (SOTA) Matrix Product State (MPS) tensor-network simulators (NVIDIA cuQuantum) and Staff-level hardware-vs-simulator trade-offs, run ComplexAmplitudeTensorLab, and complete the chapter CheckQuestion.',
      prerequisites: ['Section 1.2.1 (Kronecker Tensor Products & Entanglement)'],
      terms: [
        'State-Vector Memory Wall',
        'Matrix Product State (MPS)',
        'Tensor Network',
        'Bond Dimension',
        'Singular Value Decomposition (SVD)',
        'cuQuantum',
      ],
      slides: [
        {
          id: 'exponential-memory-wall-chart',
          title: 'The Exponential 2ⁿ Memory Wall: From Laptop RAM to Supercomputers',
          subtitle:
            'Storing 2ⁿ 64-bit Double-Precision Floating Point (FP64) complex128 amplitudes (16 bytes each) hits 16 tebibytes (TiB) at 40 qubits',
          tag: 'Cost Model · Scaling Wall',
          fragments: 1,
          takeaway:
            'Every +10 qubits multiplies dense state-vector Random-Access Memory (RAM) by 2¹⁰ = 1,024×: 30 qubits fits in 16 GiB laptop RAM, while 40 qubits demands 16 TiB.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Dense State-Vector RAM Footprint (2ⁿ × 16 Bytes, complex128)"
                defaultScale="log"
                items={[
                  {
                    label: '20 Qubits (2²⁰)',
                    sublabel: 'Fits inside Central Processing Unit (CPU) L3 Cache',
                    value: 16,
                    displayValue: '16 MiB (mebibytes)',
                    tone: 'ok',
                  },
                  {
                    label: '26 Qubits (2²⁶)',
                    sublabel: 'Single Workstation / Browser',
                    value: 1024,
                    displayValue: '1 GiB (gibibyte)',
                    tone: 'teal',
                  },
                  {
                    label: '30 Qubits (2³⁰)',
                    sublabel: 'Developer Laptop Random-Access Memory (RAM)',
                    value: 16384,
                    displayValue: '16 GiB',
                    tone: 'accent',
                  },
                  {
                    label: '34 Qubits (2³⁴)',
                    sublabel: 'Multi-Graphics Processing Unit (GPU) High Bandwidth Memory (HBM)',
                    value: 262144,
                    displayValue: '256 GiB',
                    tone: 'purple',
                  },
                  {
                    label: '40 Qubits (2⁴⁰)',
                    sublabel: 'Multi-Node Cluster (cuStateVec)',
                    value: 16777216,
                    displayValue: '16 TiB',
                    tone: 'warn',
                  },
                  {
                    label: '46 Qubits (2⁴⁶)',
                    sublabel: 'Leadership Supercomputer Limit',
                    value: 1073741824,
                    displayValue: '1 PiB (pebibyte)',
                    tone: 'danger',
                  },
                ]}
                footnote="Note: Switching from FP64 (complex128, 16 B) to 32-bit Single-Precision Floating Point (FP32 complex64, 8 B) only buys +1 extra qubit before hitting the same RAM wall."
              />

              <Fragment index={1}>
                <Callout kind="invariant" title="Feynman’s Original Quantum Simulation Insight (1982)">
                  Richard Feynman observed that simulating a generic <MathFormula tex="n" />-spin quantum system on a
                  classical computer requires tracking <MathFormula tex="2^n" /> complex amplitudes in RAM and updating
                  pairs of amplitudes across <MathFormula tex="2^{n-1}" /> memory strides per gate—making exact
                  brute-force state-vector simulation intractable past roughly <MathFormula tex="45\text{–}50" /> highly
                  entangled qubits on even the largest supercomputers on Earth.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why precision tricks barely dent the exponential wall: halving precision from 16-byte{' '}
                <code>complex128</code> to 8-byte <code>complex64</code> only saves a factor of <MathFormula tex="2\times" />{' '}
                — which buys literally <strong>1 single qubit</strong>!
              </p>
              <p>
                Memory bandwidth also dominates runtime: every 1-qubit or 2-qubit gate touches every amplitude in the
                state vector (<MathFormula tex="O(2^n)" /> memory traffic with very low arithmetic intensity), which is
                why modern state-vector engines run on Graphics Processing Units (GPUs) with multi-terabyte-per-second
                High Bandwidth Memory (HBM) and fuse adjacent gates into single memory passes.
              </p>
            </>
          ),
          references: [
            {
              label: 'Simulating physics with computers',
              authors: 'Feynman, R. P.',
              venue: 'International Journal of Theoretical Physics, 21(6–7), pp. 467–488',
              year: 1982,
            },
            {
              label: 'cuQuantum SDK: A High-Performance Library for Accelerating Quantum Science',
              authors: 'Bayraktar, H., Charara, A., Clark, D., et al.',
              venue: 'IEEE International Conference on Quantum Computing and Engineering (QCE)',
              year: 2023,
            },
          ],
        },
        {
          id: 'sota-tensor-networks-cuquantum',
          title: '2024–2026 State of the Art (SOTA): Breaking the Wall With Tensor Networks',
          subtitle:
            'How Matrix Product State (MPS) factorization, Singular Value Decomposition (SVD) truncation & NVIDIA cuQuantum simulate 100+ qubit circuits classically',
          tag: '2024–2026 SOTA · Staff Applications',
          fragments: 2,
          takeaway:
            'Tensor-network simulators (MPS / cuTensorNet) compress 2ⁿ states into O(n·2χ²) tensors using Singular Value Decomposition (SVD), turning high-qubit/low-entanglement circuits from TiB into MiB.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DenseVsMpsVsQpuSvg />

              <Fragment index={1}>
                <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                  <div className="panel-box-title">How 2024–2026 Tensor Network Simulators Bypass 2ⁿ RAM</div>
                  <div style={{ fontSize: '0.85rem', lineHeight: 1.55 }}>
                    Instead of flattening <MathFormula tex="|\psi\rangle" /> into a monolithic <MathFormula tex="2^n" />{' '}
                    vector, a <strong>Matrix Product State (MPS)</strong> decomposes the amplitude tensor into a chain of{' '}
                    <MathFormula tex="n" /> local tensors of shape <MathFormula tex="2 \times \chi \times \chi" />. When
                    a 2-qubit gate acts across adjacent sites, <strong>Singular Value Decomposition (SVD)</strong>{' '}
                    truncates negligible singular values below a cutoff, capping the <strong>bond dimension</strong>{' '}
                    <MathFormula tex="\chi" />. Memory drops from <MathFormula tex="O(2^n)" /> to{' '}
                    <MathFormula tex="O(n \cdot 2\chi^2)" /> — enabling <MathFormula tex="100+" /> qubit shallow circuits
                    on a single GPU in <code>NVIDIA cuTensorNet</code> or <code>Qiskit Aer MPS</code>!
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Staff / Principal Engineering Architecture Rule">
                  When evaluating whether a workload truly needs a physical Quantum Processing Unit (QPU) or can be
                  solved (or verified!) classically, never judge by qubit count <MathFormula tex="n" /> alone—measure{' '}
                  <strong>entanglement bond dimension <MathFormula tex="\chi" /></strong> and{' '}
                  <strong>how many non-Clifford rotation gates (like <MathFormula tex="T" />) appear</strong>:
                  <ul style={{ margin: '0.35rem 0 0 1.1rem', padding: 0 }}>
                    <li>
                      Low entanglement (1D shallow circuits, early variational ansatzes): classical{' '}
                      <code>MPS</code> / Tensor Network (<code>TN</code>) slicing outperforms noisy hardware.
                    </li>
                    <li>
                      Error-correction circuits built from a restricted gate family (<strong>Clifford gates</strong>,
                      introduced in Chapter 2): tracking Pauli parity checks (<strong>stabilizers</strong>) and their
                      ancilla error readouts (<strong>syndromes</strong>) lets fast simulators like <code>Stim</code>{' '}
                      handle <MathFormula tex="10{,}000+" /> qubits in polynomial time (covered in Chapters 6–7).
                    </li>
                    <li>
                      High-entanglement, deep non-Clifford circuits (e.g., Shor factoring, 2D quantum chemistry):{' '}
                      <MathFormula tex="\chi \to 2^{n/2}" />, hitting the true exponential wall where fault-tolerant
                      quantum hardware becomes irreplaceable.
                    </li>
                  </ul>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                From 2022–2026, classical tensor-network contraction frameworks (such as NVIDIA <code>cuQuantum</code>{' '}
                / <code>cuTensorNet</code>, Pan &amp; Zhang’s path-slicing contractors, and belief-propagation tensor
                decoders) dramatically pushed back the boundary of "quantum advantage" experiments by exploiting finite
                gate depth and hardware noise that limit effective entanglement <MathFormula tex="\chi" />.
              </p>
              <p>
                In production quantum software engineering, teams maintain a tiered simulator router: small exact tests (
                <MathFormula tex="n \le 32" />) run on GPU state-vector engines (<code>cuStateVec</code>), QEC syndrome
                benchmarks run on stabilizer backends (Stim), and 50–100+ qubit circuit verification runs on{' '}
                <code>MPS</code> / Tensor Network contractors.
              </p>
            </>
          ),
          references: [
            {
              label: 'Efficient Classical Simulation of Slightly Entangled Quantum Computations',
              authors: 'Vidal, G.',
              venue: 'Physical Review Letters, 91(14), 147902',
              year: 2003,
            },
            {
              label: 'cuQuantum SDK: A High-Performance Library for Accelerating Quantum Science',
              authors: 'Bayraktar, H., Charara, A., Clark, D., et al.',
              venue: 'IEEE International Conference on Quantum Computing and Engineering (QCE)',
              year: 2023,
            },
          ],
        },
        {
          id: 'complex-amplitude-tensor-lab',
          title: 'Interactive Lab: Complex Phase, Unitaries, Kronecker & 2ⁿ Scaling',
          subtitle:
            'Predict at Step 0, then compute Argand interference, verify U†U = I, expand Kronecker products, and explore MPS vs. 2ⁿ RAM',
          tag: 'Interactive Lab · POE',
          fragments: 0,
          takeaway:
            'Relative phase drives interference, Unitary adjoints preserve Born norm = 1, Kronecker determinants detect entanglement, and MPS compression tames low-entanglement 2ⁿ scaling.',
          visual: <ComplexAmplitudeTensorLab />,
          notes: (
            <>
              <p>
                Walk through all four Predict–Observe–Explain (POE) scenarios in order before experimenting with the
                interactive controls:
              </p>
              <ol>
                <li>
                  <strong>Phase Interference:</strong> Predict at <MathFormula tex="\theta = 180^\circ" />, then drag the
                  phase slider across <MathFormula tex="[0^\circ, 360^\circ]" /> to watch <MathFormula tex="P(0)" />{' '}
                  oscillate smoothly as <MathFormula tex="\cos^2(\theta/2)" />.
                </li>
                <li>
                  <strong>Unitary Norm Check:</strong> Contrast Hadamard <MathFormula tex="H" /> and Phase{' '}
                  <MathFormula tex="S" /> (<MathFormula tex="U^\dagger U = I_2" />) against singular reset{' '}
                  <MathFormula tex="M" /> (<MathFormula tex="\|M|+\rangle\|^2 = 2 \neq 1" />).
                </li>
                <li>
                  <strong>Kronecker Tensor (⊗):</strong> Inspect block multiplication for separable{' '}
                  <MathFormula tex="|+\rangle \otimes |1\rangle" /> vs. entangled Bell{' '}
                  <MathFormula tex="|\Phi^+\rangle" /> (<MathFormula tex="\Delta = 0.50 \neq 0" />).
                </li>
                <li>
                  <strong>2ⁿ State-Vector RAM:</strong> Verify the <MathFormula tex="1{,}024\times" /> jump from 30 to 40
                  qubits (<MathFormula tex="16\text{ GiB} \to 16\text{ TiB}" />) and compare against MPS bond dimension{' '}
                  <MathFormula tex="\chi" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-ram-scaling-mps',
          title: 'Diagnostic Check: 2ⁿ State-Vector Scaling & MPS Trade-Offs',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Check · State-Vector & SOTA',
          fragments: 0,
          visual: (
            <CheckQuestion
              scenario="A team wants to simulate a 42-qubit circuit with FP64 complex128 precision (16 bytes per amplitude) on a single workstation equipped with 128 GiB of RAM."
              prompt="Why does dense state-vector simulation fail on this workstation—and when can a Matrix Product State (MPS) simulator still succeed?"
              options={[
                {
                  id: 'a',
                  label: 'Dense simulation fails because 42 × 16 bytes exceeds 128 GiB; MPS succeeds for any deep circuit',
                  detail: 'State-vector memory scales as 2ⁿ × 16 B, not n × 16 B, and MPS fails when entanglement grows maximal',
                },
                {
                  id: 'b',
                  label: 'Dense simulation needs 64 GiB (fits easily), and MPS is only for 1-qubit circuits',
                  detail: '2⁴² × 16 B = 2⁴⁶ B = 64 TiB (not 64 GiB!), and MPS handles 50–100+ multi-qubit chains',
                },
                {
                  id: 'c',
                  label: 'Switching from FP64 to FP32 drops RAM from 64 TiB down to 64 GiB so dense simulation fits',
                  detail: 'Halving precision from 16 B to 8 B only cuts RAM by 2× (64 TiB → 32 TiB), still 256× too large',
                },
                {
                  id: 'd',
                  label: 'Dense simulation requires 64 TiB (2⁴² × 16 B); MPS succeeds in O(n·2χ²) RAM if entanglement bond dimension χ stays bounded',
                  detail: 'At 42 qubits, 2⁴² × 16 B = 64 TiB (512× over 128 GiB), whereas low-entanglement MPS uses megabytes',
                },
              ]}
              correctId="d"
              explanation="At n = 42 qubits, a dense FP64 complex128 state vector holds 2⁴² ≈ 4.40 × 10¹² amplitudes × 16 bytes = 2⁴⁶ bytes = 64 TiB—impossible on a 128 GiB workstation (even FP32 takes 32 TiB). A Matrix Product State (MPS) simulator factorizes the state into 42 rank-3 tensors in O(n · 2χ² · 16 B) RAM, fitting comfortably inside 128 GiB whenever circuit entanglement keeps the bond dimension χ bounded."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the numbers slowly to verify Option D: each FP64 <code>complex128</code> amplitude takes{' '}
                <MathFormula tex="16" /> bytes (<MathFormula tex="2^4" /> bytes), so{' '}
                <MathFormula tex="n = 42" /> qubits require{' '}
                <MathFormula tex="2^{42} \times 2^4 = 2^{46}\text{ B} = 64\text{ TiB}" /> — overflowing a 128 GiB
                workstation by <MathFormula tex="512\times" />. Even halving precision to FP32 <code>complex64</code>{' '}
                only drops RAM by <MathFormula tex="2\times" /> to <MathFormula tex="32\text{ TiB}" />.
              </p>
              <p>
                Quick mental math shortcut for Principal/Staff architecture reviews: memorize{' '}
                <MathFormula tex="n = 30 \implies 16\text{ GiB}" /> (in <code>complex128</code>), then every{' '}
                <MathFormula tex="+1" /> qubit doubles memory and every <MathFormula tex="+10" /> qubits multiplies by{' '}
                <MathFormula tex="1{,}024\times" /> (<MathFormula tex="\text{GiB} \to \text{TiB} \to \text{PiB}" />).
                So <MathFormula tex="42 = 30 + 10 + 2 \implies 16\text{ GiB} \times 1{,}024 \times 4 = 64\text{ TiB}" />.
                A Matrix Product State (MPS) avoids that blowup in <MathFormula tex="O(n \cdot 2\chi^2)" /> memory
                whenever circuit entanglement keeps the bond dimension <MathFormula tex="\chi" /> small.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
