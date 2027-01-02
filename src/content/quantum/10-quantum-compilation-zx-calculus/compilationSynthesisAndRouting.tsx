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

function TopologyAndBasisGapSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Ideal all-to-all logical circuit with Toffoli and CX gates versus planar heavy-hex coupling graph requiring SWAP decomposition and native SX RZ CZ basis translation"
    >
      <defs>
        <marker id="comp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Left: Ideal Logical Circuit */}
      <rect x="14" y="10" width="320" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="174" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        1. Ideal Logical Circuit (All-to-All)
      </text>
      <text x="174" y="48" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Arbitrary SU(4), Toffoli (CCX), non-adjacent CX
      </text>

      {[80, 120, 160].map((y, idx) => (
        <g key={y}>
          <text x="32" y={y + 4} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            q{idx}
          </text>
          <line x1="56" y1={y} x2="314" y2={y} stroke="var(--border-strong)" strokeWidth="1.7" />
        </g>
      ))}
      {/* Toffoli q0, q1 -> q2 */}
      <line x1="108" y1="80" x2="108" y2="160" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="108" cy="80" r="5" fill="var(--accent)" />
      <circle cx="108" cy="120" r="5" fill="var(--accent)" />
      <circle cx="108" cy="160" r="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <line x1="101" y1="160" x2="115" y2="160" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="108" y1="153" x2="108" y2="167" stroke="var(--accent)" strokeWidth="1.8" />

      {/* Direct CX q0 -> q2 (missing coupler on line!) */}
      <line x1="210" y1="80" x2="210" y2="160" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 2" />
      <circle cx="210" cy="80" r="5" fill="var(--danger)" />
      <circle cx="210" cy="160" r="9" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="2" />
      <text x="262" y="106" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">
        No q0–q2
      </text>
      <text x="262" y="118" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">
        coupler!
      </text>

      <rect x="32" y="176" width="284" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="174" y="190" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 Toffoli = 6 CNOTs + 7 T · 1 SWAP = 3 CNOTs
      </text>

      {/* Arrow */}
      <line x1="342" y1="109" x2="392" y2="109" stroke="var(--accent)" strokeWidth="2.2" markerEnd="url(#comp-arr)" />
      <text x="367" y="96" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent)">
        Compile
      </text>

      {/* Right: Physical Hardware */}
      <rect x="402" y="10" width="404" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="604" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        2. Physical QPU Topology &amp; Native Basis
      </text>
      <text x="604" y="48" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Planar nearest-neighbor couplers + calibrated pulse basis
      </text>

      {/* Coupling chain */}
      <line x1="464" y1="88" x2="564" y2="88" stroke="var(--border-strong)" strokeWidth="2.5" />
      <line x1="564" y1="88" x2="664" y2="88" stroke="var(--border-strong)" strokeWidth="2.5" />
      <line x1="564" y1="88" x2="564" y2="132" stroke="var(--border-strong)" strokeWidth="2.5" />
      {[
        { x: 464, y: 88, lbl: 'p0' },
        { x: 564, y: 88, lbl: 'p1' },
        { x: 664, y: 88, lbl: 'p2' },
        { x: 564, y: 132, lbl: 'p3' },
      ].map((n) => (
        <g key={n.lbl}>
          <circle cx={n.x} cy={n.y} r="14" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
          <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}
      <text x="734" y="84" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text)">
        Heavy-Hex /
      </text>
      <text x="734" y="96" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--text)">
        Planar Grid
      </text>

      <rect x="422" y="152" width="364" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="604" y="170" textAnchor="middle" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Superconducting: {'{RZ(θ) [virtual], √X, X, CZ / ECR}'}
      </text>
      <text x="604" y="186" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Trapped-Ion QCCD: {'{GPi, GPi2, MS / ZZ} + Zone Shuttling'}
      </text>
    </svg>
  );
}

function KakWeylChamberSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Solovay-Kitaev vs Ross-Selinger 1-qubit Clifford+T scaling and Cartan KAK SU(4) Weyl chamber showing 3-CNOT universality ceiling"
    >
      {/* Left: 1Q Clifford+T */}
      <rect x="14" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="207" y="32" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--purple)">
        A. 1Q Universal Synthesis: Clifford + T
      </text>
      <rect x="32" y="48" width="350" height="54" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="207" y="68" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Solovay–Kitaev: O(log^c(1/ε)) gates
      </text>
      <text x="207" y="86" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        c ≈ 3.97 (Dawson–Nielsen) · c ≈ 1.44 (Kuperberg); works for any group
      </text>

      <rect x="32" y="114" width="350" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="207" y="135" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ross–Selinger (gridsynth): 3 log₂(1/ε) T gates
      </text>
      <text x="207" y="154" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Optimal T-count via cyclotomic ring ℤ[1/√2, i] (~60 T at ε=10⁻⁶)
      </text>

      {/* Right: 2Q Cartan/KAK */}
      <rect x="420" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="613" y="32" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        B. 2Q Cartan / KAK SU(4) Decomposition
      </text>
      <rect x="438" y="48" width="350" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="613" y="67" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        U = (A₁⊗A₂) · exp(i(αXX + βYY + γZZ)) · (B₁⊗B₂)
      </text>
      <text x="613" y="83" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        15 SU(4) parameters = 12 single-qubit + 3 Weyl coordinates (α, β, γ)
      </text>

      <rect x="438" y="104" width="350" height="68" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="613" y="124" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Vidal–Dawson Theorem: ANY U ∈ SU(4) ≤ 3 CNOTs!
      </text>
      <text x="613" y="142" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        • CNOT / CZ: (π/4, 0, 0) → 1 CNOT   • B-gate: 2 CNOTs
      </text>
      <text x="613" y="158" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        • SWAP: (π/4, π/4, π/4) → 3 CNOTs   • iSWAP: 2 CNOTs
      </text>
    </svg>
  );
}

const SABRE_PYTHON = `def sabre_route(dag, coupling_dist, layout, W=0.5, decay_step=0.001):
    front = dag.initial_front_layer()
    decay = {q: 1.0 for q in coupling_dist}
    routed_ops = []

    while front:
        executable = [g for g in front if coupling_dist[layout[g.q0]][layout[g.q1]] == 1]
        if executable:
            for g in executable:
                routed_ops.append((g.name, layout[g.q0], layout[g.q1]))
                front.advance(g)
            decay = {q: 1.0 for q in decay}
            continue
        ext_set = dag.lookahead_edges(front, depth=20)
        best_swap = min(
            candidate_adjacent_swaps(front, layout, coupling_dist),
            key=lambda e: max(decay[e[0]], decay[e[1]]) * (
                sum_dist(front, swap(layout, e), coupling_dist) / len(front)
                + W * sum_dist(ext_set, swap(layout, e), coupling_dist) / max(1, len(ext_set))
            )
        )
        routed_ops.append(("SWAP", best_swap[0], best_swap[1]))
        layout = swap(layout, best_swap)
        decay[best_swap[0]] += decay_step; decay[best_swap[1]] += decay_step
    return routed_ops`;

export const compilationSynthesisAndRoutingTopic: Topic = {
  id: 'quantum-compilation-synthesis-routing',
  number: '6.1',
  title: 'Unitary Synthesis, Native Gate Sets & Qubit Routing',
  summary:
    'Why ideal textbook circuits fail on physical coupling graphs, Solovay–Kitaev vs. Ross–Selinger optimal T-count synthesis, Cartan/KAK SU(4) 3-CNOT bounds, NP-hardness of SWAP routing, gate commutation algebra, bidirectional SABRE routing, and crosstalk-aware fidelity trade-offs.',
  status: 'ready',
  sections: [
    {
      id: 'quantum-topology-basis-kak-synthesis',
      number: '6.1.1',
      title: 'Topology Walls, Native Basis & Single-/Two-Qubit Synthesis',
      depth: 'concept',
      summary:
        'From all-to-all textbook circuits (Toffoli, arbitrary SU(4), continuous Rz) to planar hardware graphs, Solovay–Kitaev O(log^c(1/ε)), Ross–Selinger 3 log2(1/ε) optimality, and Cartan/KAK <= 3 CNOT decomposition.',
      prerequisites: [
        'Chapter 2 (quantum-01-qubits): Clifford + T universality & Bloch rotations',
        'Chapter 5 (quantum-07-ftqc-qsvt): QSVT angle synthesis & T-gate budgets',
      ],
      terms: [
        'Native Basis Gate Set',
        'Solovay–Kitaev Theorem',
        'Ross–Selinger (gridsynth)',
        'Cartan / KAK SU(4) Decomposition',
      ],
      slides: [
        {
          id: 'why-ideal-circuits-cannot-run-directly',
          title: 'Why Ideal Unitary Circuits Cannot Run Directly on Quantum Hardware',
          subtitle: 'Worked 3-qubit example: translating Toffoli & non-adjacent CNOT onto planar couplers and calibrated microwave/laser pulses',
          tag: 'Concept · Hardware Abstraction Gap',
          fragments: 1,
          takeaway:
            'Physical QPUs expose only a tiny native pulse basis (e.g. virtual RZ, √X, CZ) on sparse nearest-neighbor graphs—turning one non-adjacent CX into a 3-CNOT SWAP and one Toffoli into 6 CNOTs + 7 T gates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TopologyAndBasisGapSvg />
              <Fragment index={1} focusMode="highlight">
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Worked Trace: Linear 3-Qubit Chain</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Suppose logical <MathFormula tex="\mathrm{CX}(q_0, q_2)" /> runs on a 3-qubit line{' '}
                      <MathFormula tex="p_0 - p_1 - p_2" />. Because no coupler links <MathFormula tex="p_0" /> and{' '}
                      <MathFormula tex="p_2" />, the compiler inserts <MathFormula tex="\mathrm{SWAP}(p_0, p_1)" />{' '}
                      (3 native <MathFormula tex="\mathrm{CX}" />s), then executes{' '}
                      <MathFormula tex="\mathrm{CX}(p_1, p_2)" />—paying <strong>4× the two-qubit gate cost</strong>!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Trapped-Ion QCCD vs. Superconducting</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Superconducting chips fix couplers on silicon (heavy-hex or 2D grid) and use virtual zero-duration{' '}
                      <MathFormula tex="R_Z(\theta)" /> frame updates; trapped-ion QCCD architectures eliminate SWAP
                      gates via physical ion shuttling, trading gate error for split/merge heating &amp; transport time.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapters 2–5 we wrote circuits assuming any qubit could control any other qubit and arbitrary gates
                like <MathFormula tex="\mathrm{CCX}" /> (Toffoli) or <MathFormula tex="R_z(\phi_k)" /> were atomic.
                In real hardware—both superconducting transmons and trapped-ion QCCD traps—a compiler must lower every
                high-level unitary through two strict constraints: <strong>basis translation</strong> (only 1–2 calibrated
                entangling primitives exist) and <strong>topology routing</strong> (only coupled pairs can interact).
              </p>
            </>
          ),
          terms: ['Native Basis Gate Set', 'SWAP Decomposition'],
        },
        {
          id: 'solovay-kitaev-ross-selinger-kak',
          title: 'Solovay–Kitaev vs. Ross–Selinger & Cartan/KAK SU(4) Decomposition',
          subtitle: 'Formal synthesis theorems governing single-qubit Clifford+T T-count and exact two-qubit CNOT bounds',
          tag: 'Formal Theory · Synthesis Bounds',
          fragments: 1,
          takeaway:
            'Ross–Selinger hits the information-theoretic ~3 log₂(1/ε) T-count lower bound for 1Q rotations (beating Solovay–Kitaev O(log^c(1/ε))), while Cartan/KAK guarantees EVERY two-qubit unitary U ∈ SU(4) needs at most 3 CNOTs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <KakWeylChamberSvg />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Canonical Synthesis Bounds (1Q & 2Q)">
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.83rem', lineHeight: 1.55 }}>
                    <li>
                      <strong>Solovay–Kitaev (1995/2005):</strong> Any finite universal gate set generating a dense subgroup
                      of <MathFormula tex="\mathrm{SU}(2)" /> approximates any <MathFormula tex="U" /> to error{' '}
                      <MathFormula tex="\epsilon" /> in <MathFormula tex="O(\log^c(1/\epsilon))" /> gates via group
                      commutator recursion (<MathFormula tex="c \approx 3.97" /> Dawson–Nielsen; <MathFormula tex="c \approx 1.44" />{' '}
                      Bouland–Ozols).
                    </li>
                    <li>
                      <strong>Ross–Selinger (2016, <code>gridsynth</code>):</strong> Exploits exact synthesis over{' '}
                      <MathFormula tex="\mathbb{Z}[1/\sqrt{2}, i]" /> to approximate diagonal <MathFormula tex="R_z(\theta)" />{' '}
                      using <MathFormula tex="3\log_2(1/\epsilon) + O(\log\log(1/\epsilon))" /> <MathFormula tex="T" />{' '}
                      gates—matching the volume-counting lower bound up to constant factors!
                    </li>
                    <li>
                      <strong>Cartan / KAK (Vidal–Dawson 2004):</strong> Factoring <MathFormula tex="\mathrm{SU}(4)" /> into{' '}
                      <MathFormula tex="(A_1 \otimes A_2)\exp(i(\alpha XX + \beta YY + \gamma ZZ))(B_1 \otimes B_2)" />{' '}
                      proves <strong>3 CNOTs are universally sufficient</strong> for all 2-qubit unitaries (even{' '}
                      <MathFormula tex="\mathrm{SWAP}" /> at <MathFormula tex="\alpha=\beta=\gamma=\pi/4" />).
                    </li>
                  </ul>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the sharp architectural split between NISQ and FTQC synthesis: in NISQ superconducting hardware,
                continuous <MathFormula tex="R_z(\theta)" /> is free (just a microwave phase offset in FPGA memory),
                so compilers minimize <strong>2Q CNOT/CZ count via Cartan/KAK</strong>. In Fault-Tolerant Quantum
                Computing (FTQC, Chapter 7), <MathFormula tex="R_z(\theta)" /> is NOT native—it must be discretized
                into Clifford+<MathFormula tex="T" /> via <strong>Ross–Selinger</strong>!
              </p>
            </>
          ),
          terms: ['Solovay–Kitaev Theorem', 'Ross–Selinger (gridsynth)', 'Cartan / KAK SU(4) Decomposition'],
          references: [
            {
              label: 'Optimal ancilla-free Clifford+T approximation of z-rotations',
              authors: 'Ross, N. J., & Selinger, P.',
              venue: 'Quantum Information & Computation, 16(11–12), 901–953',
              year: 2016,
            },
            {
              label: 'Universal quantum circuit for two-qubit transformations with three controlled-NOT gates',
              authors: 'Vidal, G., & Dawson, C. M.',
              venue: 'Physical Review A, 69(1), 010301',
              year: 2004,
            },
          ],
        },
        {
          id: 'check-kak-ross-selinger',
          title: 'Diagnostic Check: Cartan/KAK & Clifford+T Synthesis',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'Cartan/KAK bounds every SU(4) gate to at most 3 CNOTs, while Ross–Selinger cuts continuous Rz(θ) T-count to ~3 log₂(1/ε) for FTQC.',
          visual: (
            <CheckQuestion
              scenario="A fault-tolerant QSVT circuit contains 10,000 arbitrary two-qubit unitaries U_k ∈ SU(4), each decomposed via Cartan/KAK and then compiled into Clifford+T at target synthesis accuracy ε = 10⁻⁶."
              prompt="Which statement accurately bounds the CNOT count per SU(4) block AND the T-count per continuous Rz(θ) rotation?"
              options={[
                {
                  id: 'a',
                  label: 'Each SU(4) needs O(log(1/ε)) CNOTs, while each Rz(θ) needs at most 3 T gates',
                  detail: 'Reversed: CNOT count for exact SU(4) is constant (<= 3), whereas T-count scales with log(1/ε).',
                },
                {
                  id: 'b',
                  label: 'Each SU(4) needs <= 3 CNOTs via KAK, while Ross–Selinger synthesizes each Rz(θ) in ~3 log₂(1/ε) ≈ 60 T gates',
                  detail: 'Correct: KAK decomposes any U ∈ SU(4) into at most 3 CNOTs + 1Q rotations, and Ross–Selinger hits ~3 log₂(1/ε) T gates.',
                },
                {
                  id: 'c',
                  label: 'Solovay–Kitaev requires fewer T gates than Ross–Selinger at ε = 10⁻⁶',
                  detail: 'Solovay–Kitaev scales as O(log^c(1/ε)) with c > 1, far worse than Ross–Selinger linear log₂(1/ε).',
                },
                {
                  id: 'd',
                  label: 'SU(4) requires 6 CNOTs unless the coupling graph is all-to-all',
                  detail: '6 CNOTs applies to 3-qubit Toffoli, not 2-qubit SU(4) (which is <= 3 CNOTs on adjacent qubits).',
                },
              ]}
              correctId="b"
              explanation="Vidal–Dawson Cartan/KAK proves every U ∈ SU(4) decomposes into at most 3 CNOTs and single-qubit unitaries (15 real parameters). For FTQC discretization of each continuous Rz(θ) angle at ε = 10⁻⁶, Ross–Selinger (gridsynth) achieves ~3 log₂(10⁶) ≈ 60 T gates, beating Solovay–Kitaev O(log^c(1/ε)) by orders of magnitude."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the two synthesis bounds split by hardware era. On NISQ superconducting chips,
                continuous <MathFormula tex="R_z(\theta)" /> gates are executed virtually in software (zero duration),
                so compilers focus on <strong>Cartan/KAK</strong> to keep every arbitrary 2-qubit{' '}
                <MathFormula tex="\mathrm{SU}(4)" /> block at <MathFormula tex="\le 3" /> CNOT gates.
              </p>
              <p>
                On fault-tolerant quantum computers (Chapter 7), continuous <MathFormula tex="R_z(\theta)" /> rotations
                must be discretized into discrete <code>Clifford + T</code> words. At{' '}
                <MathFormula tex="\epsilon = 10^{-6}" />, algebraic <strong>Ross–Selinger</strong> synthesis hits{' '}
                <MathFormula tex="\sim 3\log_2(10^6) \approx 60" /> <MathFormula tex="T" /> gates—hundreds of times
                smaller than generic Solovay–Kitaev. Next, Section 6.1.2 moves from local 1Q/2Q synthesis to whole-circuit
                commutation and <strong>NP-hard SWAP routing</strong> (SABRE).
              </p>
            </>
          ),
          terms: ['Cartan / KAK SU(4) Decomposition', 'Ross–Selinger (gridsynth)'],
        },
      ],
    },
    {
      id: 'commutation-sabre-crosstalk-scheduling',
      number: '6.1.2',
      title: 'Gate Commutation, Peephole Synthesis & SABRE Qubit Routing',
      depth: 'mechanism',
      summary:
        'NP-hardness of qubit routing, Clifford conjugation & peephole cancellation, bidirectional SABRE lookahead/decay routing, SWAP fidelity decay cliffs, and crosstalk-aware pulse scheduling.',
      prerequisites: ['Section 6.1.1 (Native Basis & Cartan/KAK SU(4) Decomposition)'],
      terms: [
        'Gate Commutation & Peephole Optimization',
        'SABRE Routing',
        'SWAP Fidelity Decay',
        'Crosstalk-Aware Scheduling',
      ],
      slides: [
        {
          id: 'np-hard-routing-and-commutation-algebra',
          title: 'NP-Hard Routing & Gate Commutation / Peephole Optimization',
          subtitle: 'Why optimal SWAP insertion reduces from Token Swapping, and how algebraic commutation collapses redundant CNOTs',
          tag: 'Mechanism · Algebraic Simplification',
          fragments: 1,
          takeaway:
            'Exact minimum-SWAP qubit routing is NP-hard, so compilers first shrink the circuit DAG via peephole KAK resynthesis and Pauli/CNOT commutation rules before routing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Exact CNOT Commutation & Peephole Cancellation Algebra"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Z-Rotation Commutes Past Control Wire',
                    tex: '\\mathrm{CX}_{01}\\,(R_z(\\theta) \\otimes I)\\,\\mathrm{CX}_{01} = R_z(\\theta) \\otimes I',
                    note: 'Diagonal Z-basis gates pass straight through CNOT control pins without change, enabling Z-rotations to merge across distant blocks.',
                  },
                  {
                    label: 'X-Rotation Commutes Past Target Wire',
                    tex: '\\mathrm{CX}_{01}\\,(I \\otimes R_x(\\phi))\\,\\mathrm{CX}_{01} = I \\otimes R_x(\\phi)',
                    note: 'Bit-flip X-basis rotations pass straight through CNOT target pins, exposing adjacent CX·CX = I cancellations.',
                  },
                  {
                    label: '2-Qubit Peephole Block Resynthesis (KAK)',
                    tex: '\\prod_{k} G_k^{(i,j)} \\in \\mathrm{SU}(4) \\xrightarrow{\\text{KAK}} \\le 3\\;\\mathrm{CX}_{ij}',
                    note: 'Any maximal subcircuit touching only two qubits (i, j) is multiplied into one 4×4 matrix and re-synthesized via Cartan/KAK in <= 3 CNOTs.',
                  },
                  {
                    label: 'NP-Hardness of Optimal SWAP Routing (Siraichi et al. 2018)',
                    tex: '\\text{Min-SWAP Mapping} \\ge_P \\text{Subgraph Isomorphism / Token Swapping (NP-hard)}',
                    note: 'Finding both the initial qubit bijection π₀ and minimum intermediate SWAPs on arbitrary coupling graphs is NP-hard—requiring fast heuristics like SABRE.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Compiler Pass Ordering Matters">
                  Always run <strong>1Q merging + commutation + 2Q KAK peephole optimization BEFORE and AFTER routing</strong>:
                  running it before removes doomed gates before paying SWAPs; running it after fuses adjacent 1Q gates
                  from decomposed <MathFormula tex="\mathrm{SWAP} = \mathrm{CX}_{01}\mathrm{CX}_{10}\mathrm{CX}_{01}" /> blocks!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the four algebraic rewrite lines in the derivation above. Because <MathFormula tex="Z" />{' '}
                rotations act diagonally on the CNOT control wire and <MathFormula tex="X" /> rotations act cleanly on
                the CNOT target wire, those single-qubit gates <em>slide right through</em> entangling gates without
                changing the unitary matrix.
              </p>
              <p>
                Once sliding removes intervening rotations, adjacent identical <MathFormula tex="\mathrm{CX}\cdot\mathrm{CX} = I" />{' '}
                pairs annihilate completely, and any maximal 2-qubit subcircuit collapses into a single{' '}
                <MathFormula tex="4\times 4" /> matrix re-synthesized via Cartan/KAK in at most 3 CNOTs. Running this
                peephole pass both <em>before</em> and <em>after</em> SWAP routing removes dead gates early and fuses
                newly exposed 1Q gates afterward.
              </p>
            </>
          ),
          terms: ['Gate Commutation & Peephole Optimization'],
        },
        {
          id: 'sabre-bidirectional-swap-mapping',
          title: 'SABRE: Bidirectional Lookahead & Decay-Driven SWAP Mapping',
          subtitle: 'How Li, Ding & Xie (ASPLOS 2019) achieve O(|G|·|V|) routing via forward–backward–forward layout refinement',
          tag: 'Internals · SABRE Router',
          fragments: 1,
          takeaway:
            'SABRE scores candidate SWAPs using normalized front-layer F distance + weighted extended lookahead E + thermal decay factors, then runs forward–backward–forward passes to eliminate bad initial layouts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="SABRE Routing Loop (Front Layer F, Extended Set E & Decay Penalty)"
                filename="sabre_router.py"
                language="python"
                code={SABRE_PYTHON}
                steps={[
                  {
                    title: '1. Greedy Execution of Adjacent Front-Layer Gates',
                    lines: [6, 7, 8, 9, 10, 11, 12],
                    tag: 'DAG Front Layer',
                    explanation:
                      'Any gate in front layer F whose mapped physical qubits are adjacent (dist == 1) executes immediately and unlocks successor gates in the DAG.',
                  },
                  {
                    title: '2. Extended Lookahead Heuristic (F + W · E)',
                    lines: [13, 14, 15, 16, 17, 18, 19],
                    tag: 'Future Horizon',
                    explanation:
                      'When F stalls, SABRE evaluates adjacent SWAPs using normalized mean distance over F plus weighted (W ≈ 0.5) lookahead gates E so a SWAP helps upcoming gates too.',
                  },
                  {
                    title: '3. Decay Weight Prevents Ping-Ponging & Boosts Parallelism',
                    lines: [16, 22, 23],
                    tag: 'Anti-Stall',
                    explanation:
                      'Recently swapped physical qubits accumulate decay += 0.001, penalizing repeated swaps on the same edge and encouraging parallel routing elsewhere.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Why Bidirectional Forward → Backward → Forward Works">
                  Starting with a random initial layout <MathFormula tex="\pi_0" /> causes a storm of initial SWAPs.
                  SABRE routes the forward circuit to obtain final layout <MathFormula tex="\pi_f" />, reverses the DAG
                  using <MathFormula tex="\pi_f" /> as the seed, routes backward to obtain a far better{' '}
                  <MathFormula tex="\pi_0'" />, and runs one final forward pass—often cutting SWAP counts by 30–60%!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the Python routing loop above line by line. Lines 6–12 drain every gate in the current DAG{' '}
                <strong>front layer</strong> <MathFormula tex="F" /> whose mapped qubits are already hardware-adjacent
                (<MathFormula tex="\text{dist} == 1" />). Only when the front layer stalls do lines 13–19 score
                candidate adjacent SWAPs using normalized distance over both <MathFormula tex="F" /> and a weighted
                lookahead window <MathFormula tex="E" /> (<code>W = 0.5</code>), avoiding shortsighted swaps that break
                the next layer of gates.
              </p>
              <p>
                Lines 22–23 maintain per-qubit decay weights so the router stops ping-ponging the same edge and spreads
                SWAPs across parallel paths. In production <strong>Qiskit 1.x/2.x</strong>, both{' '}
                <code>SabreLayout</code> and <code>SabreSwap</code> run in multi-threaded <strong>Rust</strong>,
                executing 50×–100× faster than pure Python while completing forward–backward–forward layout refinement
                across thousands of qubits.
              </p>
            </>
          ),
          terms: ['SABRE Routing'],
          references: [
            {
              label: 'Tackling the Qubit Mapping Problem for NISQ-Era Quantum Devices (SABRE)',
              authors: 'Li, G., Ding, Y., & Xie, Y.',
              venue: 'ASPLOS 2019 (ACM)',
              year: 2019,
            },
          ],
        },
        {
          id: 'crosstalk-aware-pulse-scheduling-and-fidelity-decay',
          title: 'Deep Trade-Offs: SWAP Fidelity Decay vs. Crosstalk-Aware Pulse Scheduling',
          subtitle: 'Why naive minimum-depth parallelism triggers always-on ZZ crosstalk faults, whereas serialized scheduling risks T₂ decoherence',
          tag: 'Deep Trade-Off · Pulse Scheduling',
          fragments: 1,
          takeaway:
            'Every inserted SWAP multiplies 2Q infidelity (1 − ε₂Q)³ and depth; simultaneously firing adjacent couplers triggers microwave/ZZ crosstalk, forcing compilers to balance crosstalk serialization against T₂ decay.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="20-Qubit QAOA Circuit (p = 2) on Heavy-Hex: Routing & Scheduling Comparison"
                defaultScale="linear"
                items={[
                  {
                    label: 'Naive Greedy SWAP',
                    sublabel: '68 SWAPs → 264 total 2Q gates, depth 92',
                    value: 19,
                    displayValue: '~19% est. fidelity',
                    tone: 'danger',
                  },
                  {
                    label: 'SABRE (W=0.5, Bidirectional)',
                    sublabel: '24 SWAPs → 132 total 2Q gates, depth 44',
                    value: 44,
                    displayValue: '~44% est. fidelity',
                    tone: 'warn',
                  },
                  {
                    label: 'SABRE + Crosstalk-Aware Pulse',
                    sublabel: '24 SWAPs, avoids simultaneous adjacent CR/CZ (depth 51)',
                    value: 56,
                    displayValue: '~56% est. fidelity',
                    tone: 'ok',
                  },
                  {
                    label: 'Ideal All-to-All Lower Bound',
                    sublabel: '0 SWAPs → 60 logical 2Q gates, depth 18',
                    value: 69,
                    displayValue: '~69% est. fidelity',
                    tone: 'accent',
                  },
                ]}
                footnote="Illustrative transmon model: ε_2Q = 0.6% isolated, 1.4% under neighbor crosstalk, T2 = 120 μs, t_2Q = 300 ns."
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="The Parallelism vs. Crosstalk Cliff">
                  Standard ASAP/ALAP schedulers pack as many simultaneous two-qubit gates into each cycle as possible
                  to beat <MathFormula tex="T_1/T_2" /> decoherence. On fixed-frequency transmons with always-on{' '}
                  <MathFormula tex="ZZ" /> coupling, firing adjacent <MathFormula tex="\mathrm{CR}" /> or{' '}
                  <MathFormula tex="\mathrm{CZ}" /> couplers in parallel spikes error 2×–3×! Crosstalk-aware compilers
                  use SMT/coloring schedules + <strong>Dynamical Decoupling (DD)</strong> sequences (<code>XY4</code>) on
                  idling spectators to suppress both crosstalk and dephasing.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the competing physics inside the scheduler: compressing circuit depth reduces exponential{' '}
                <MathFormula tex="e^{-t/T_2}" /> idle decoherence, yet packing simultaneous two-qubit pulses onto
                neighboring couplers creates coherent <MathFormula tex="ZZ" /> phase errors and microwave bleed-through.
                Production compilers also consult live calibration maps to route around temporarily degraded couplers!
              </p>
            </>
          ),
          terms: ['SWAP Fidelity Decay', 'Crosstalk-Aware Scheduling'],
        },
        {
          id: 'check-sabre-crosstalk-tradeoff',
          title: 'Diagnostic Check: SABRE Routing & Crosstalk Scheduling',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'SABRE eliminates poor initial mappings via bidirectional passes, while crosstalk-aware scheduling serializes colliding neighbor pulses and inserts dynamical decoupling on idle qubits.',
          visual: (
            <CheckQuestion
              scenario="A 16-qubit QAOA circuit compiled with ASAP scheduling on a superconducting processor exhibits 3× higher 2Q error on simultaneous adjacent ECR gates than isolated gate benchmarks, even though SWAP count is already minimized."
              prompt="Which compiler adjustment directly resolves this hardware fidelity drop?"
              options={[
                {
                  id: 'a',
                  label: 'Switch from Ross–Selinger to Solovay–Kitaev synthesis to increase T-depth',
                  detail: 'Superconducting NISQ hardware executes native continuous Rz(θ) without Clifford+T discretization.',
                },
                {
                  id: 'b',
                  label: 'Remove all Rz commutation passes so adjacent CX gates cannot cancel',
                  detail: 'Removing commutation cancellation increases 2Q gate count and worsens fidelity.',
                },
                {
                  id: 'c',
                  label: 'Replace bidirectional SABRE with a random initial layout and W = 0 lookahead',
                  detail: 'Disabling SABRE lookahead/bidirectional passes increases SWAP insertion.',
                },
                {
                  id: 'd',
                  label: 'Enable crosstalk-aware pulse scheduling (staggering adjacent 2Q couplers) + XY4 Dynamical Decoupling on idle qubits',
                  detail: 'Correct: staggering colliding neighbor 2Q pulses prevents coherent ZZ/microwave crosstalk while DD suppresses idle T2 dephasing.',
                },
              ]}
              correctId="d"
              explanation="When adjacent couplers fire simultaneously, residual ZZ couplings and control-line crosstalk elevate 2Q error above isolated benchmarks. A crosstalk-aware scheduler serializes colliding neighbor edges and pads idle windows with XY4 dynamical decoupling pulses."
            />
          ),
          notes: (
            <>
              <p>
                Notice the competing physics inside the scheduler: compressing circuit depth shrinks idle{' '}
                <MathFormula tex="T_2" /> decoherence, yet firing neighboring two-qubit couplers simultaneously triggers
                coherent <MathFormula tex="ZZ" /> crosstalk that triples 2Q error rates above isolated benchmarks.
                Staggering colliding edges plus inserting <code>XY4</code> dynamical decoupling pulses protects both
                active and idle qubits simultaneously.
              </p>
              <p>
                Topic 6.1 focused on gate-level routing and peephole synthesis inside rigid time slices. Next, Topic 6.2
                breaks free of gate boundaries using <strong>ZX-Calculus</strong> (diagrammatic tensor rewrites),{' '}
                <strong>Clifford Tableaus (<code>Stim</code>)</strong>, and <strong>Fault-Tolerant Lattice-Surgery
                Compilation</strong>.
              </p>
            </>
          ),
          terms: ['SABRE Routing', 'Crosstalk-Aware Scheduling'],
        },
      ],
    },
  ],
};
