import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { QuantumCompilerZxLab } from './labs/QuantumCompilerZxLab';

function ZxCalculusRulesSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="ZX-Calculus four core rewrite rules: Spider Fusion, pi-Copy, Color Change via Hadamard, and Bialgebra K2,2 law"
    >
      {/* Box 1: Spider Fusion */}
      <rect x="14" y="10" width="386" height="100" rx="9" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="28" y="29" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        1. Spider Fusion (Same Color Merges Phases)
      </text>
      <line x1="34" y1="68" x2="210" y2="68" stroke="var(--border-strong)" strokeWidth="1.7" />
      <circle cx="84" cy="68" r="14" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="84" y="71.5" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        α
      </text>
      <circle cx="152" cy="68" r="14" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="152" y="71.5" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        β
      </text>
      <text x="234" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        =
      </text>
      <line x1="258" y1="68" x2="380" y2="68" stroke="var(--border-strong)" strokeWidth="1.7" />
      <circle cx="319" cy="68" r="16" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="319" y="71.5" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        α+β
      </text>

      {/* Box 2: Color Change */}
      <rect x="420" y="10" width="386" height="100" rx="9" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="434" y="29" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        2. Hadamard Color-Change (Z ↔ X)
      </text>
      <line x1="440" y1="68" x2="606" y2="68" stroke="var(--border-strong)" strokeWidth="1.7" />
      <rect x="466" y="56" width="22" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="477" y="71.5" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        H
      </text>
      <circle cx="523" cy="68" r="14" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="523" y="71.5" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        α
      </text>
      <rect x="558" y="56" width="22" height="24" rx="4" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="569" y="71.5" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        H
      </text>
      <text x="630" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        =
      </text>
      <line x1="654" y1="68" x2="786" y2="68" stroke="var(--border-strong)" strokeWidth="1.7" />
      <circle cx="720" cy="68" r="15" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="720" y="71.5" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        α
      </text>

      {/* Box 3: pi-Copy */}
      <rect x="14" y="120" width="386" height="98" rx="9" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="28" y="139" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        3. π-Copy (Pauli Commutation Flips Sign −α)
      </text>
      <line x1="34" y1="176" x2="178" y2="176" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="138" y1="176" x2="178" y2="198" stroke="var(--border-strong)" strokeWidth="1.7" />
      <circle cx="76" cy="176" r="13" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="76" y="179.5" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        π
      </text>
      <circle cx="138" cy="176" r="13" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="138" y="179.5" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        α
      </text>
      <text x="206" y="180" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        =
      </text>
      <line x1="230" y1="176" x2="378" y2="176" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="276" y1="176" x2="378" y2="198" stroke="var(--border-strong)" strokeWidth="1.7" />
      <circle cx="276" cy="176" r="13" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="276" y="179.5" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        −α
      </text>
      <circle cx="336" cy="172" r="11" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="336" y="175" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        π
      </text>
      <circle cx="336" cy="196" r="11" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.7" />
      <text x="336" y="199" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        π
      </text>

      {/* Box 4: Bialgebra */}
      <rect x="420" y="120" width="386" height="98" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="434" y="139" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        4. Bialgebra Law (CNOT Parity Network Rewrite)
      </text>
      <line x1="444" y1="162" x2="480" y2="162" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="444" y1="196" x2="480" y2="196" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="480" y1="162" x2="556" y2="162" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="480" y1="162" x2="556" y2="196" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="480" y1="196" x2="556" y2="162" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="480" y1="196" x2="556" y2="196" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="556" y1="162" x2="592" y2="162" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="556" y1="196" x2="592" y2="196" stroke="var(--border-strong)" strokeWidth="1.6" />
      <circle cx="480" cy="162" r="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <circle cx="480" cy="196" r="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <circle cx="556" cy="162" r="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <circle cx="556" cy="196" r="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />

      <text x="616" y="182" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        =
      </text>

      <line x1="642" y1="162" x2="676" y2="179" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="642" y1="196" x2="676" y2="179" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="676" y1="179" x2="736" y2="179" stroke="var(--border-strong)" strokeWidth="1.8" />
      <line x1="736" y1="179" x2="774" y2="162" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="736" y1="179" x2="774" y2="196" stroke="var(--border-strong)" strokeWidth="1.6" />
      <circle cx="676" cy="179" r="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <circle cx="736" cy="179" r="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
    </svg>
  );
}

function LatticeSurgeryPbcSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Litinski Pauli-Based Computation lattice surgery floorplan with logical data patches, routing bus, and 15-to-1 T-gate distillation factories"
    >
      <rect x="14" y="10" width="792" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="410" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Fault-Tolerant Lattice-Surgery Floorplan (Litinski PBC: Commuted Cliffords → M_PP Corridors)
      </text>

      {/* Left: Logical Data Patches */}
      <text x="150" y="54" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--text)">
        Logical Data Patches (d × d)
      </text>
      {[0, 1, 2].map((c) => (
        <g key={c}>
          <rect x={44 + c * 74} y="66" width="60" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x={74 + c * 74} y="91" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Q{c}
          </text>
        </g>
      ))}

      {/* Routing Bus */}
      <rect x="44" y="122" width="466" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="5 3" />
      <text x="277" y="141" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ancilla Routing Bus: Multi-Qubit Pauli Measurement M_(Z₀ ⊗ X₂ ⊗ Z_T) (1 QEC cycle · 0 SWAPs!)
      </text>

      {/* Bottom Data Patches */}
      {[3, 4, 5].map((c) => (
        <g key={c}>
          <rect x={44 + (c - 3) * 74} y="164" width="60" height="26" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
          <text x={74 + (c - 3) * 74} y="180" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Q{c}
          </text>
        </g>
      ))}

      {/* Right: T-Factories */}
      <rect x="536" y="54" width="248" height="136" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="660" y="74" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        15-to-1 Magic-State Factories
      </text>
      <rect x="554" y="86" width="100" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="604" y="106" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Factory #1
      </text>
      <text x="604" y="120" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        |T⟩ every ~6d
      </text>
      <rect x="666" y="86" width="100" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="716" y="106" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Factory #2
      </text>
      <text x="716" y="120" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        |T⟩ buffered
      </text>
      <text x="660" y="154" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Joint M_ZZ consumes |T⟩ + feeds
      </text>
      <text x="660" y="168" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        classical S-correction if outcome = -1
      </text>
    </svg>
  );
}

const QAOA_TOFFOLI_COMPILE_PYTHON = `from qiskit import QuantumCircuit, transpile
from qiskit.transpiler import CouplingMap
import pyzx as zx

# 1. Build 4-qubit QAOA (ZZ gadgets) + Toffoli circuit
qc = QuantumCircuit(4)
for u, v in [(0, 1), (1, 2), (2, 3), (0, 3)]:
    qc.rzz(0.42, u, v)        # phase gadget exp(-i 0.21 Z_u Z_v)
qc.ccx(0, 1, 3)               # Toffoli: 6 CNOTs + 7 T/Tdg

# 2. ZX-Calculus phase-gadget & Clifford reduction via PyZX
g = zx.Circuit.from_qasm(qc.qasm()).to_graph()
zx.full_reduce(g)             # spider fusion, pi-copy, gadget merge
qc_zx = zx.extract_circuit(g.copy())  # gflow-preserving extraction

# 3. Compile onto planar heavy-hex/grid native {rz, sx, x, cz}
cmap = CouplingMap.from_line(4)
isa_qc = transpile(
    qc, coupling_map=cmap, basis_gates=["rz", "sx", "x", "cz"],
    optimization_level=3, layout_method="sabre", routing_method="sabre"
)`;

export const zxCalculusTableausAndFtqcCompilersTopic: Topic = {
  id: 'quantum-zx-tableaus-ftqc-compilers',
  number: '6.2',
  title: 'ZX-Calculus, Clifford Tableaus & Fault-Tolerant Compilers',
  summary:
    'ZX-Calculus spiders and rewrite rules, phase-gadget simplification and #P-hard extraction cliffs, O(n^2) Clifford tableaus in CHP/Stim, Lattice-Surgery T-factory compilation, 2024–2026 software stacks (Qiskit, TKET, PyZX, Stim), and QAOA/Toffoli production compilation.',
  status: 'ready',
  sections: [
    {
      id: 'zx-calculus-tableaus-extraction',
      number: '6.2.1',
      title: 'ZX-Calculus Diagrammatics, Clifford Tableaus & Extraction Cliffs',
      depth: 'internals',
      summary:
        'Z/X spiders, Spider Fusion, π-Copy, Bialgebra, phase gadgets, gflow-preserving extraction vs. #P-hardness, and O(n^2) Aaronson–Gottesman / Stim Clifford tableaus.',
      prerequisites: [
        'Chapter 2 (quantum-01-qubits): Gottesman–Knill theorem & Clifford + T gates',
        'Section 6.1.2 (Gate Commutation & Peephole Optimization)',
      ],
      terms: [
        'ZX-Calculus (Z/X Spiders)',
        'Phase Gadgets',
        'Generalized Flow (gflow)',
        'Clifford Tableau (CHP / Stim)',
      ],
      slides: [
        {
          id: 'zx-spiders-fusion-pi-copy-bialgebra',
          title: 'ZX-Calculus: Z/X Spiders, Spider Fusion, π-Copy & Bialgebra',
          subtitle: 'Coecke–Duncan (2008/2011) graphical tensor language breaking rigid gate-time-slice boundaries',
          tag: 'Internals · Diagrammatic Algebra',
          fragments: 1,
          takeaway:
            'ZX-Calculus represents any linear map as green Z-spiders and red X-spiders where only topology matters—turning gate commutation, CNOT parity cancellation, and phase merging into local graph rewrites.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ZxCalculusRulesSvg />
              <Fragment index={1} focusMode="highlight">
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Formal Z- &amp; X-Spider Definitions</div>
                    <MathFormula
                      tex="Z_\alpha^{(n,m)} = |0\rangle^{\otimes m}\langle 0|^{\otimes n} + e^{i\alpha}|1\rangle^{\otimes m}\langle 1|^{\otimes n}"
                      display
                    />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Red <MathFormula tex="X_\alpha^{(n,m)}" /> replaces <MathFormula tex="|0\rangle,|1\rangle" /> with{' '}
                      <MathFormula tex="|+\rangle,|-\rangle" />. A single CNOT is simply one 3-legged green Z(0) spider
                      wired to one 3-legged red X(0) spider!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why ZX Beats Gate-by-Gate Peepholes</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      In a gate circuit, a Hadamard wall blocks <MathFormula tex="R_z" /> rotations from merging across
                      distant CNOT ladders. In ZX-Calculus, <strong>Only Connectivity Matters</strong>: local
                      complementation and pivoting delete internal Clifford spiders altogether and expose non-Clifford{' '}
                      <MathFormula tex="T" />/phase nodes directly to each other!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the <strong>Bialgebra Law</strong> works: when CNOT parity networks cross, four
                3-legged spiders forming a <MathFormula tex="K_{2,2}" /> complete bipartite graph collapse into two
                connected 3-legged spiders—instantly exposing CNOT cancellations invisible to local 2-qubit peepholes.
              </p>
            </>
          ),
          terms: ['ZX-Calculus (Z/X Spiders)'],
        },
        {
          id: 'phase-gadgets-gflow-and-sharp-p-cliff',
          title: 'Phase Gadgets, gflow Circuit Extraction & the #P-Hard Extraction Cliff',
          subtitle: 'How PyZX collapses Pauli exponentials via phase-gadget fusion—and why arbitrary ZX diagrams are #P-hard to extract',
          tag: 'Deep Trade-Off · Extraction Cliff',
          fragments: 1,
          takeaway:
            'Colliding phase gadgets with matching parity legs merge into a single phase (cutting CNOT ladders and T-count), but arbitrary non-gflow ZX rewrites hit a #P-hard circuit extraction wall.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Phase Gadgets (QAOA &amp; Chemistry)</div>
                  <MathFormula
                    tex="\exp\!\left(-i\frac{\theta}{2} Z_{i_1} \otimes \dots \otimes Z_{i_k}\right)"
                    display
                  />
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    In ZX, a multi-qubit Pauli exponential becomes a <strong>phase gadget</strong>: one green spider per
                    qubit leg wired to a central red spider holding a dangling green leaf <MathFormula tex="\theta" />.
                    Two gadgets with identical qubit legs merge <MathFormula tex="\theta_1 + \theta_2" />—even when
                    separated by dozens of Clifford gates! If <MathFormula tex="\theta_1+\theta_2 \in \frac{\pi}{2}\mathbb{Z}" />,
                    a non-Clifford <MathFormula tex="T" /> gate vanishes completely!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">gflow &amp; Gaussian Elimination Extraction</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    After <code>full_reduce</code>, how does <code>PyZX</code> convert the optimized graph back into
                    unitary gates? It peels frontier spiders backward using <strong>Gaussian elimination over{' '}
                    <MathFormula tex="\mathbb{F}_2" /></strong> on the biadjacency matrix—guaranteed to terminate in
                    polynomial time <em>if and only if</em> the diagram maintains{' '}
                    <strong>generalized flow (<code>gflow</code>)</strong>!
                  </p>
                </div>
              </div>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Algorithmic Cliff: #P-Hardness of Arbitrary ZX Circuit Extraction">
                  De Beaudrap, Kissinger &amp; van de Wetering (2022) proved that deciding whether an arbitrary
                  post-selected / non-<code>gflow</code> ZX diagram corresponds to an extractable unitary circuit (and
                  extracting it) is <strong>#P-hard</strong>! Production compilers like <code>PyZX</code> therefore
                  restrict graph rewrites strictly to <code>gflow</code>-preserving local complementations and pivots,
                  guaranteeing <MathFormula tex="O(n^3)" /> deterministic extraction.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This is one of the sharpest cliffs in quantum compiler engineering: unrestricted ZX rules are complete
                (can prove any two equivalent circuits equal), yet stepping outside <code>gflow</code> breaks polynomial-time
                circuit extraction! Even inside <code>gflow</code>, extracting a heavily reduced graph can occasionally
                increase 2Q CNOT count while shrinking <strong>T-count</strong>—which is a huge win for FTQC, though
                NISQ pipelines must verify CNOT count did not regress.
              </p>
            </>
          ),
          terms: ['Phase Gadgets', 'Generalized Flow (gflow)'],
          references: [
            {
              label: 'Circuit Extraction for ZX-Diagrams Can Be #P-Hard',
              authors: 'de Beaudrap, N., Kissinger, A., & van de Wetering, J.',
              venue: 'ICALP 2022 (LIPIcs)',
              year: 2022,
            },
          ],
        },
        {
          id: 'clifford-tableau-chp-stim-stabilizer-sim',
          title: 'Clifford Tableau (CHP / Stim): O(n²) Stabilizer Simulation & Verification',
          subtitle: 'Tracking 2n Pauli generators in a binary symplectic matrix instead of 2ⁿ statevector amplitudes',
          tag: 'Internals · Stabilizer Compilers',
          fragments: 2,
          takeaway:
            'A stabilizer is a Pauli operator P fixing |ψ⟩ (P|ψ⟩ = +|ψ⟩); Aaronson–Gottesman (CHP) and Stim pack 2n Pauli generators into a 2n × (2n+1) binary tableau [X | Z | r] to simulate 1,000+ QEC qubits in milliseconds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.55rem 0.85rem', borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    On-Canvas Primer (Ahead of Ch 7 QEC): Stabilizers, Syndromes &amp; Pauli Frame
                  </div>
                  <div style={{ fontSize: '0.81rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                    <strong>Stabilizer:</strong> A Pauli operator <MathFormula tex="P \in \{I,X,Y,Z\}^{\otimes n}" /> that
                    leaves a state unchanged (<MathFormula tex="P|\psi\rangle = +|\psi\rangle" />). For example, Bell
                    state <MathFormula tex="|\Phi^+\rangle" /> is uniquely pinned down by{' '}
                    <MathFormula tex="+X_0X_1" /> and <MathFormula tex="+Z_0Z_1" />!{' '}
                    <strong>Syndrome measurement:</strong> Measuring a stabilizer parity check via an ancilla qubit to
                    detect <MathFormula tex="\pm 1" /> bit/phase errors <em>without</em> collapsing the data state.{' '}
                    <strong>Pauli frame:</strong> Tracking known <MathFormula tex="X/Z" /> flips in classical software
                    rather than firing extra physical correction gates.
                  </div>
                </div>
              </Fragment>
              <StateTrace
                title="2-Qubit Stabilizer Tableau [X₀ X₁ | Z₀ Z₁ | r] Trace: Preparing Bell State |Φ⁺⟩"
                columns={['Generator Row', 'Binary Symplectic [X|Z|r]', 'Tableau Update']}
                steps={[
                  {
                    label: 'Init |00⟩',
                    status: 'normal',
                    summary: 'Initial computational basis |00⟩ has destabilizers X₀, X₁ and stabilizers Z₀, Z₁.',
                    state: {
                      'Destab D₀': '[1 0 | 0 0 | 0]  (X₀)',
                      'Destab D₁': '[0 1 | 0 0 | 0]  (X₁)',
                      'Stab S₀': '[0 0 | 1 0 | 0]  (+Z₀)',
                      'Stab S₁': '[0 0 | 0 1 | 0]  (+Z₁)',
                    },
                  },
                  {
                    label: 'Apply H(0)',
                    status: 'normal',
                    summary: 'Hadamard swaps X₀ ↔ Z₀ columns and updates phase r ^= x₀·z₀ (O(n) column XOR).',
                    state: {
                      'Destab D₀': '[0 0 | 1 0 | 0]  (Z₀)',
                      'Destab D₁': '[0 1 | 0 0 | 0]  (X₁)',
                      'Stab S₀': '[1 0 | 0 0 | 0]  (+X₀)',
                      'Stab S₁': '[0 0 | 0 1 | 0]  (+Z₁)',
                    },
                  },
                  {
                    label: 'Apply CX(0, 1)',
                    status: 'ok',
                    summary: 'CNOT maps X₀ → X₀X₁ and Z₁ → Z₀Z₁ via bitwise XOR across all 2n rows—producing Bell state stabilizers +X₀X₁ and +Z₀Z₁!',
                    state: {
                      'Destab D₀': '[0 0 | 1 0 | 0]  (Z₀)',
                      'Destab D₁': '[0 1 | 0 0 | 0]  (X₁)',
                      'Stab S₀': '[1 1 | 0 0 | 0]  (+X₀X₁)',
                      'Stab S₁': '[0 0 | 1 1 | 0]  (+Z₀Z₁)',
                    },
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Why Stim Powers QEC & Compiler Verification">
                  Each gate (<code>H</code>, <code>S</code>, <code>CX</code>) updates only 2 columns across{' '}
                  <MathFormula tex="2n" /> rows in <MathFormula tex="O(n)" /> time; projective Z-measurement takes{' '}
                  <MathFormula tex="O(n^2)" /> worst case (or <MathFormula tex="O(n)" /> if deterministic).{' '}
                  <strong>Stim</strong> packs 256 bits per AVX2 SIMD register and tracks Pauli frames across shots—achieving
                  &gt;10⁶ Clifford gates/sec and validating Surface Code QEC syndrome circuits with thousands of qubits!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Without <strong>Clifford Tableaus</strong>, compiling and testing a distance-<MathFormula tex="d=15" />{' '}
                surface code circuit (requiring ~450 physical qubits) would be classically impossible because{' '}
                <MathFormula tex="2^{450}" /> amplitudes exceed the atoms in the observable universe. Because QEC
                syndrome circuits use strictly Clifford gates plus Pauli noise, <code>Stim</code> compiles and samples
                millions of error shots in seconds!
              </p>
            </>
          ),
          terms: ['Clifford Tableau (CHP / Stim)'],
          references: [
            {
              label: 'Stim: a fast stabilizer circuit simulator',
              authors: 'Gidney, C.',
              venue: 'Quantum, 5, 497',
              year: 2021,
            },
          ],
        },
        {
          id: 'check-zx-extraction-and-tableau',
          title: 'Diagnostic Check: ZX Extraction Cliff & Clifford Tableaus',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 6.2.1',
          fragments: 0,
          takeaway:
            'Maintaining gflow keeps ZX extraction polynomial (avoiding the #P-hard arbitrary extraction cliff), while O(n²) binary stabilizer tableaus bypass the 2ⁿ statevector wall.',
          visual: (
            <CheckQuestion
              scenario="A quantum compiler engineer attempts two tasks: (1) extracting a gate circuit from an arbitrary non-gflow ZX diagram obtained after unconstrained rewrite heuristics, and (2) verifying a 600-qubit Clifford syndrome circuit."
              prompt="Which complexity pair accurately describes the difficulty of Task (1) and Task (2)?"
              options={[
                {
                  id: 'a',
                  label: 'Task (1) arbitrary ZX extraction is #P-hard without gflow; Task (2) Clifford verification runs in O(n²) per measurement via CHP/Stim tableaus',
                  detail: 'Correct: dropping gflow hits the #P-hard extraction cliff, whereas Clifford circuits stay polynomial O(n²) in Stim.',
                },
                {
                  id: 'b',
                  label: 'Both Task (1) and Task (2) require O(2ⁿ) statevector memory',
                  detail: 'Clifford circuits are efficiently simulable in O(n²) via Gottesman–Knill / Stim.',
                },
                {
                  id: 'c',
                  label: 'Task (1) runs in O(n) for every ZX diagram, while Task (2) is NP-hard',
                  detail: 'Reversed: arbitrary ZX extraction is #P-hard without gflow, while Clifford verification is polynomial.',
                },
                {
                  id: 'd',
                  label: 'Phase-gadget fusion requires O(2ⁿ) ancillas to preserve unitarity',
                  detail: 'Phase-gadget fusion merges parity exponents directly on existing wires with zero extra ancillas.',
                },
              ]}
              correctId="a"
              explanation="De Beaudrap, Kissinger & van de Wetering proved general ZX circuit extraction is #P-hard unless a flow invariant like gflow is preserved. Meanwhile, Clifford tableaus (CHP/Stim) track 2n Pauli generators in O(n²) bits, making 600-qubit stabilizer simulation effortless."
            />
          ),
          notes: (
            <>
              <p>
                Notice the stark complexity contrast between Tasks (1) and (2): unrestricted ZX graph rewrites can
                silently break <code>gflow</code>, turning circuit extraction into a <strong>#P-hard</strong> problem.
                Keeping rewrites strictly <code>gflow</code>-preserving guarantees polynomial <MathFormula tex="O(n^3)" />{' '}
                extraction via <MathFormula tex="\mathbb{F}_2" /> Gaussian elimination.
              </p>
              <p>
                Meanwhile, Clifford circuits update a compact <MathFormula tex="2n \times (2n+1)" /> binary stabilizer
                tableau in <MathFormula tex="O(n^2)" /> worst-case bit-ops per measurement, making 600-qubit syndrome
                verification effortless in <code>Stim</code>. Section 6.2.2 now combines both into Lattice-Surgery{' '}
                <MathFormula tex="T" />-factory compilation, 2024–2026 SOTA stacks, and an interactive lab.
              </p>
            </>
          ),
          terms: ['Generalized Flow (gflow)', 'Clifford Tableau (CHP / Stim)'],
        },
      ],
    },
    {
      id: 'lattice-surgery-sota-and-production-stack',
      number: '6.2.2',
      title: 'Lattice-Surgery T-Factories, 2024–2026 SOTA & Production Workflows',
      depth: 'sota',
      summary:
        'Pauli-Based Computation (Litinski) lattice-surgery compilation, 2024–2026 Qiskit 1.x/2.x, Quantinuum TKET, PyZX, Stim & QEC-aware compilers, plus multi-qubit QAOA/Toffoli compilation and QuantumCompilerZxLab.',
      prerequisites: [
        'Section 6.2.1 (ZX-Calculus, Phase Gadgets & Clifford Tableaus)',
        'Chapter 5 (quantum-07-ftqc-qsvt): FTQC Magic-State T-Factory Budgets',
      ],
      terms: [
        'Pauli-Based Computation (PBC)',
        'Qiskit Transpiler (1.x/2.x)',
        'Quantinuum TKET',
        'PyZX / Stim',
      ],
      slides: [
        {
          id: 'lattice-surgery-t-factory-compilation',
          title: 'Lattice-Surgery T-Factory Compilation (Litinski Pauli-Based Computation)',
          subtitle: 'Eliminating logical CNOTs and SWAPs by commuting all Cliffords into a tableau frame and routing M_PP measurements',
          tag: 'Internals · FTQC Compilation',
          fragments: 2,
          takeaway:
            'Lattice surgery merges and splits 2D error-corrected qubit patches along shared boundaries to perform multi-qubit Pauli parity measurements M_PP—executing non-Clifford T gates via 15-to-1 factories with zero logical SWAPs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.55rem 0.85rem', borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    On-Canvas Primer (Ahead of Ch 7): What Is Surface-Code Lattice Surgery?
                  </div>
                  <div style={{ fontSize: '0.81rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                    In a 2D error-corrected processor (Chapter 7), each <em>logical qubit</em> lives on a square{' '}
                    <MathFormula tex="d \times d" /> patch of physical qubits. <strong>Lattice surgery</strong> connects
                    two or more logical patches temporarily via an ancilla routing bus between them, measures a joint
                    Pauli parity (like <MathFormula tex="M_{Z_0 \otimes X_2}" />), and splits the patches back apart—replacing
                    costly logical SWAPs with single-step boundary merges!
                  </div>
                </div>
              </Fragment>
              <LatticeSurgeryPbcSvg />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="How Litinski Compilation Transforms CNOT + T into PBC">
                  <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', lineHeight: 1.55 }}>
                    <li>
                      <strong>Rewrite every <MathFormula tex="T" /> gate</strong> as a <MathFormula tex="\pi/8" />{' '}
                      rotation <MathFormula tex="\exp(-i\frac{\pi}{8} Z)" />, and{' '}
                      <strong>commute all Clifford gates</strong> (<MathFormula tex="H, S, \mathrm{CX}" />) to the end
                      of the circuit, conjugating single-qubit <MathFormula tex="Z" /> into multi-qubit Pauli strings{' '}
                      <MathFormula tex="P_k \in \{I,X,Y,Z\}^{\otimes n}" />.
                    </li>
                    <li>
                      <strong>Drop the trailing Clifford frame</strong> into classical measurement-basis tracking (just
                      like a Clifford tableau!).
                    </li>
                    <li>
                      <strong>Execute each <MathFormula tex="\exp(-i\frac{\pi}{8} P_k)" /></strong> via one joint
                      lattice-surgery measurement <MathFormula tex="M_{P_k \otimes Z_T}" /> linking logical data
                      patches along a 2D ancilla bus to a distilled <MathFormula tex="|T\rangle" /> magic state—paying{' '}
                      <strong>0 logical CNOTs and 0 SWAPs</strong>, gated only by routing-bus congestion and classical{' '}
                      <MathFormula tex="S" />-gate feed-forward reaction time!
                    </li>
                  </ol>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Chapters 5, 6, and 7 interlock here: <strong>Chapter 5</strong> generates algorithms with{' '}
                <MathFormula tex="N_T" /> non-Clifford gates; <strong>Chapter 6 (here)</strong> commutes Cliffords out
                and schedules <MathFormula tex="M_{PP}" /> lattice-surgery paths onto 2D surface-code patches; and{' '}
                <strong>Chapter 7</strong> builds the surface codes, MWPM decoders, and 15-to-1 magic-state factories
                that execute those patches fault-tolerantly!
              </p>
            </>
          ),
          terms: ['Pauli-Based Computation (PBC)'],
          references: [
            {
              label: 'A Game of Surface Codes: Large-Scale Quantum Computing with Lattice Surgery',
              authors: 'Litinski, D.',
              venue: 'Quantum, 3, 128',
              year: 2019,
            },
          ],
        },
        {
          id: 'sota-2024-2026-quantum-software-stacks',
          title: '2024–2026 SOTA: Qiskit 1.x/2.x, TKET, PyZX, Stim & Lattice-Surgery Compilers',
          subtitle: 'Verified production open-source quantum compilation and verification ecosystem',
          tag: '2024–2026 SOTA · Software Stacks',
          fragments: 1,
          takeaway:
            'Modern 2024–2026 quantum stacks pair Rust-core transpilers (Qiskit 1.x/2.x), ZX/phase-gadget optimizers (TKET, PyZX), bit-packed stabilizer engines (Stim), and QEC-aware lattice-surgery compilers (TQEC/LaSsynth).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.7rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">1. Qiskit 1.x / 2.x Transpiler (IBM)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Rust-accelerated <code>PassManager</code> with multi-seed <code>SabreLayout</code> /{' '}
                    <code>SabreSwap</code>, <code>BasisTranslator</code>, <code>CommutativeCancellation</code>, and{' '}
                    <code>ElidePermutations</code>. Qiskit 2.x (2025) moves core circuit/DAG IR and transpiler passes
                    into Rust/C-API for 10×–100× faster compilation at 100–1,000+ qubit scale.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2. Quantinuum TKET (pytket)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Retargetable C++ compiler featuring <code>FullPeepholeOptimise</code> (2Q KAK),{' '}
                    <code>CliffordSimp</code>, and <code>PauliSimp</code> (phase-gadget synthesis for VQE/QAOA), plus
                    trapped-ion QCCD zone-shuttling schedulers and heavy-hex routing passes.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">3. PyZX &amp; Stim (ZX + QEC Verification)</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    <strong>PyZX</strong> executes <code>full_reduce</code> (Clifford pivoting + phase-gadget merging +{' '}
                    <code>gflow</code> extraction) to slash <MathFormula tex="T" />-count on FTQC benchmarks.{' '}
                    <strong>Stim</strong> (paired with <code>PyMatching</code> / <code>BP+OSD</code>) compiles QEC
                    detectors &amp; observables and samples millions of syndrome shots per second.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">4. QEC-Aware Lattice-Surgery Compilers</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                    Tools such as <strong>TQEC</strong> (open-source ZX/block-based surface-code compiler emitting{' '}
                    <code>Stim</code> circuits), <strong>LaSsynth</strong> (SAT-based optimal 3D spacetime lattice-surgery
                    synthesis), and <strong>MLIR / QIR / Catalyst</strong> bridges lower hybrid programs straight into
                    FTQC patch schedules.
                  </p>
                </div>
              </div>
              <Fragment index={1} focusMode="highlight">
                <Callout kind="research" title="2024–2026 Industry Convergence: Hybrid IR + QEC-Aware Passes">
                  Compilation is no longer a single monolithic transpiler: staff teams chain <strong>PyZX / TKET</strong>{' '}
                  at the logical phase-gadget layer (cutting <MathFormula tex="T" />-count and CNOTs),{' '}
                  <strong>Qiskit Rust SABRE</strong> for NISQ physical routing, or <strong>TQEC / Litinski PBC + Stim</strong>{' '}
                  for fault-tolerant surface-code spacetime verification!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>OpenQASM 3</code> and <code>QIR</code> (LLVM-based Quantum Intermediate Representation)
                matter in 2024–2026: dynamic mid-circuit measurements and classical feed-forward (required for QEC syndrome
                decoding, magic-state <MathFormula tex="S" />-corrections, and teleportation) cannot be expressed in
                static unitary gate lists—compilers must represent real-time classical control flow alongside quantum wires!
              </p>
            </>
          ),
          terms: ['Qiskit Transpiler (1.x/2.x)', 'Quantinuum TKET', 'PyZX / Stim'],
        },
        {
          id: 'staff-qaoa-toffoli-production-compilation',
          title: 'Staff Production Workflow: Compiling QAOA & Toffoli via ZX + SABRE',
          subtitle: 'End-to-end compilation of QAOA phase gadgets and Toffoli circuits into native CZ + SWAP schedules',
          tag: 'Staff App · Compiler Pipeline',
          fragments: 1,
          takeaway:
            'Combining ZX phase-gadget fusion (PyZX / TKET PauliSimp) before topology-aware SABRE routing slashes both logical CNOT/T-count and downstream SWAP amplification.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Production Pipeline: PyZX Phase-Gadget Reduction → Qiskit Native CZ + SABRE"
                filename="compile_qaoa_toffoli.py"
                language="python"
                code={QAOA_TOFFOLI_COMPILE_PYTHON}
                steps={[
                  {
                    title: '1. Construct Logical QAOA Ring + Toffoli Block',
                    lines: [5, 6, 7, 8, 9],
                    tag: 'Logical IR',
                    explanation:
                      'Four-qubit QAOA ZZ interactions plus a Toffoli gate create colliding parity networks and non-adjacent edges.',
                  },
                  {
                    title: '2. Simplify Phase Gadgets via PyZX full_reduce',
                    lines: [11, 12, 13, 14],
                    tag: 'ZX Optimization',
                    explanation:
                      'full_reduce applies spider fusion, pi-copy, and pivoting to merge overlapping phase gadgets and strip redundant Cliffords before gflow extraction.',
                  },
                  {
                    title: '3. Route & Translate to Native {rz, sx, x, cz}',
                    lines: [16, 17, 18, 19, 20, 21],
                    tag: 'Physical ISA',
                    explanation:
                      'Qiskit transpile(optimization_level=3) runs Rust SABRE layout + routing on a linear coupling map and decomposes SWAPs into native CZ + SX/RZ.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="8-Qubit Max-Cut QAOA (p=3) + 2 Toffolis on Heavy-Hex: Compiler Pass Impact"
                  defaultScale="linear"
                  items={[
                    {
                      label: 'Unoptimized Naive Routing',
                      sublabel: 'Direct decomposition + greedy SWAP',
                      value: 148,
                      displayValue: '148 native CZs',
                      tone: 'danger',
                    },
                    {
                      label: 'Qiskit O3 (KAK + Rust SABRE)',
                      sublabel: '2Q peephole resynthesis + bidirectional SABRE',
                      value: 84,
                      displayValue: '84 native CZs (-43%)',
                      tone: 'warn',
                    },
                    {
                      label: 'PyZX / TKET PauliSimp + SABRE',
                      sublabel: 'Phase-gadget merge before topology routing',
                      value: 58,
                      displayValue: '58 native CZs (-61%)',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Reducing logical 2Q count via phase-gadget fusion BEFORE SABRE routing prevents SWAP amplification on sparse coupling graphs."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the compounding return of running <strong>ZX / phase-gadget optimization before routing</strong>:
                comparing the three bars in the chart above, naive decomposition leaves <code>148</code> native CZ
                gates; Qiskit O3 peephole + Rust SABRE cuts that by <code>43%</code> to <code>84</code> CZs; and running
                PyZX / TKET phase-gadget fusion <em>first</em> shrinks it <code>61%</code> down to <code>58</code> CZs.
              </p>
              <p>
                Every logical CNOT eliminated before routing is one fewer two-qubit dependency that SABRE would
                otherwise expand into 3-CNOT SWAP chains on a sparse heavy-hex chip—cutting both gate infidelity and
                circuit depth simultaneously.
              </p>
            </>
          ),
          terms: ['Qiskit Transpiler (1.x/2.x)', 'Quantinuum TKET', 'PyZX / Stim'],
        },
        {
          id: 'quantum-compiler-zx-interactive-lab',
          title: 'Interactive Lab: SABRE Routing, ZX Phase Gadgets, KAK/RS & Stim PBC',
          subtitle: 'Predict–Observe–Explain (POE) Lab for physical coupling routing, ZX rewrites, synthesis scaling & stabilizer tableaus',
          tag: 'Interactive Lab · Chapter 6',
          fragments: 0,
          takeaway:
            'SABRE lookahead cuts SWAP fidelity decay, ZX spider fusion collapses phase gadgets, Ross–Selinger hits ~3 log₂(1/ε) T gates, and Stim tracks n-qubit Cliffords in O(n²) bits.',
          visual: <QuantumCompilerZxLab />,
          notes: (
            <>
              <p>
                Step through all four interactive presets to tie Chapter 6 together:
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (SABRE Routing):</strong> Compare 1D Line, Heavy-Hex, and 2×3 Grid coupling maps to
                  see how vertex degree directly controls SWAP amplification.
                </li>
                <li>
                  <strong>Preset 2 (ZX Spider Fusion):</strong> Watch same-color spiders merge angles and opposite-color
                  Hadamards swap Z ↔ X rules across rigid gate slices.
                </li>
                <li>
                  <strong>Preset 3 (KAK vs. Ross–Selinger):</strong> Compare generic Solovay–Kitaev against optimal{' '}
                  <MathFormula tex="3\log_2(1/\epsilon)" /> synthesis down to <MathFormula tex="\epsilon = 10^{-8}" />.
                </li>
                <li>
                  <strong>Preset 4 (Stim Tableau RAM):</strong> Contrast polynomial <MathFormula tex="O(n^2)" /> binary
                  stabilizer memory against the exponential <MathFormula tex="2^n" /> dense statevector wall.
                </li>
              </ul>
            </>
          ),
          terms: ['SABRE Routing', 'ZX-Calculus (Z/X Spiders)', 'Ross–Selinger (gridsynth)', 'Clifford Tableau (CHP / Stim)'],
        },
        {
          id: 'check-staff-compiler-pipeline',
          title: 'Diagnostic Check: End-to-End Compiler & FTQC Scheduling',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 6.2.2',
          fragments: 0,
          takeaway:
            'Phase-gadget fusion (PyZX/TKET) shrinks both NISQ 2Q depth and FTQC T-count, while Litinski PBC commutes Cliffords out to eliminate logical CNOTs on surface-code architectures.',
          visual: (
            <CheckQuestion
              scenario="A staff quantum compiler team is optimizing a 24-qubit QAOA + QSVT benchmark that will run first on a NISQ heavy-hex chip (native CZ) and later on a Fault-Tolerant surface-code processor (15-to-1 T-factories)."
              prompt="Which compiler strategy improves BOTH the NISQ CZ+SWAP budget AND the FTQC T-factory spacetime volume?"
              options={[
                {
                  id: 'a',
                  label: 'Insert extra SWAP gates before ZX reduction so SABRE explores more edges',
                  detail: 'Adding SWAPs increases 2Q gate count and fidelity decay.',
                },
                {
                  id: 'b',
                  label: 'Replace Ross–Selinger with Solovay–Kitaev and disable gflow checks',
                  detail: 'Solovay–Kitaev inflates T-count and dropping gflow hits the #P-hard extraction wall.',
                },
                {
                  id: 'c',
                  label: 'Run phase-gadget fusion / Clifford simplification (PyZX or TKET PauliSimp) first—then branch to Rust SABRE (NISQ) or Ross–Selinger + Litinski PBC (FTQC)',
                  detail: 'Correct: logical phase-gadget & Clifford reduction cuts both NISQ CNOT/SWAP load and FTQC T-count before backend lowering.',
                },
                {
                  id: 'd',
                  label: 'Simulate the full 24-qubit non-Clifford circuit inside Stim to optimize gate angles',
                  detail: 'Stim simulates Clifford + Pauli noise circuits, not arbitrary non-Clifford variational rotations.',
                },
              ]}
              correctId="c"
              explanation="Logical simplification via ZX/phase-gadget fusion and Clifford commutation reduces redundant CNOT ladders and merges overlapping rotations (cutting T-count when angles sum to Clifford multiples) before target-specific lowering: Rust SABRE + crosstalk scheduling for NISQ heavy-hex, or Ross–Selinger + Litinski PBC lattice surgery for FTQC."
            />
          ),
          notes: (
            <>
              <p>
                This diagnostic highlights the core Staff compiler principle: <strong>optimize at the highest
                hardware-independent representation first</strong>. Running ZX / phase-gadget fusion and Clifford
                simplification shrinks logical CNOT parity ladders (lowering NISQ SWAP inflation) <em>and</em> merges
                adjacent rotations into Clifford multiples (lowering FTQC <MathFormula tex="T" />-count).
              </p>
              <p>
                Only after logical reduction should the pipeline fork toward its physical backend: Rust SABRE +
                crosstalk-aware scheduling for NISQ heavy-hex hardware, or Ross–Selinger + Litinski PBC lattice surgery
                for fault-tolerant surface codes. Chapter 7 now dives directly into the physical noise, stabilizer
                error correction, Surface Codes, qLDPC, and Magic-State Distillation layers underneath!
              </p>
            </>
          ),
          terms: ['Pauli-Based Computation (PBC)', 'PyZX / Stim', 'Quantinuum TKET'],
        },
      ],
    },
  ],
};
