import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';
import { SumCheckCommFoolingLab } from './labs/SumCheckCommFoolingLab';

function QuantumComplexitySvg() {
  return (
    <svg
      viewBox="0 0 780 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Quantum complexity class inclusions showing BQP inside PP and PSPACE, intersecting PH with BQP^A not subset of PH^A (Raz-Tal 2019), and QMA inside PP"
    >
      {/* PSPACE */}
      <rect x="20" y="14" width="740" height="208" rx="14" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="40" y="37" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        PSPACE (= IP)   ⊇   PP   ⊇   QMA   ⊇   BQP
      </text>

      {/* PH ellipse */}
      <ellipse cx="265" cy="128" rx="205" ry="74" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="155" y="92" fontSize="12" fontWeight="700" fill="var(--purple)" textAnchor="middle">
        PH (Polynomial Hierarchy)
      </text>
      <text x="155" y="112" fontSize="10" fill="var(--text-muted)" textAnchor="middle">
        NP, co-NP, Sigma_2^p, ...
      </text>

      {/* BQP ellipse */}
      <ellipse cx="485" cy="128" rx="195" ry="74" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" fillOpacity="0.65" />
      <text x="585" y="92" fontSize="12" fontWeight="700" fill="var(--teal)" textAnchor="middle">
        BQP (Quantum Poly-Time)
      </text>
      <text x="585" y="112" fontSize="10" fill="var(--text-secondary)" textAnchor="middle">
        FACTORING, DLOG,
      </text>
      <text x="585" y="128" fontSize="10" fill="var(--text-secondary)" textAnchor="middle">
        Forrelation, Quantum Sim
      </text>

      {/* Raz-Tal callout inside BQP\PH */}
      <rect x="502" y="140" width="142" height="36" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="573" y="156" fontSize="9.5" fontWeight="700" fill="var(--danger)" textAnchor="middle">
        Raz–Tal (2019):
      </text>
      <text x="573" y="170" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)" textAnchor="middle">
        BQP^A ⊄ PH^A !
      </text>

      {/* BPP inside intersection */}
      <rect x="318" y="102" width="114" height="54" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="375" y="125" fontSize="11.5" fontWeight="700" fill="var(--ok)" textAnchor="middle">
        P ⊆ BPP
      </text>
      <text x="375" y="143" fontSize="9.2" fill="var(--text-muted)" textAnchor="middle">
        (classical poly)
      </text>

      {/* NP vs BQP */}
      <text x="390" y="210" fontSize="10" fill="var(--text-muted)" textAnchor="middle">
        Widely conjectured:  NP ⊄ BQP  (quantum computers are NOT believed to solve NP-complete problems in poly time!)
      </text>
    </svg>
  );
}

export const quantumCommAndZkCaseStudiesTopic: Topic = {
  id: 'quantum-comm-and-zk-case-studies',
  number: '8.2',
  title: 'Quantum Complexity, Communication Complexity & ZK-STARKs',
  summary:
    'Map the quantum complexity landscape (BQP, QMA, Raz–Tal BQP^A ⊄ PH^A); prove communication lower bounds using monochromatic rectangles, fooling sets, and matrix rank; explore the interactive Sum-Check & Fooling Set lab; and connect theory directly to modern ZK-STARKs.',
  status: 'ready',
  sections: [
    {
      id: 'quantum-complexity-bqp-qma',
      number: '8.4',
      title: 'Quantum Complexity: BQP, QMA & the Raz–Tal Separation',
      depth: 'mechanism',
      summary:
        'Quantum Turing Machines evolve complex amplitudes that interfere constructively and destructively — capturing BQP (Shor’s factoring), QMA (quantum NP), and the landmark oracle separation BQP^A ⊄ PH^A.',
      terms: ['BQP', 'QMA', 'Local Hamiltonian', 'Forrelation', 'Raz–Tal Theorem', 'Quantum Supremacy'],
      slides: [
        {
          id: 'ch8-s4-map',
          title: 'Where Quantum Computation Sits on the Complexity Map',
          subtitle: 'BQP contains P and BPP, sits inside PP ⊆ PSPACE, and is NOT believed to contain NP-complete problems',
          visual: <QuantumComplexitySvg />,
          notes: (
            <div className="study-notes">
              <p>
                Unlike classical probabilities (always non-negative reals in <MathFormula tex="[0, 1]" />), quantum states carry <strong>complex amplitudes</strong> <MathFormula tex="\alpha_x \in \mathbb{C}" /> with <MathFormula tex="\sum |\alpha_x|^2 = 1" />. Wrong computation paths can carry opposite signs and <strong>cancel out (destructive interference)</strong> while correct paths reinforce!
              </p>
              <ul>
                <li><strong><MathFormula tex="\text{BQP}" />:</strong> Bounded-error Quantum Polynomial-Time (includes Shor&apos;s factoring and discrete log, which sit in <MathFormula tex="\text{NP} \cap \text{co-NP}" />!).</li>
                <li><strong><MathFormula tex="\text{QMA}" /> (Quantum Merlin–Arthur):</strong> The quantum analogue of NP, where the witness is a polynomial-qubit quantum state <MathFormula tex="|\psi\rangle" />. Its canonical complete problem (Kitaev, 1999) is <strong>k-Local Hamiltonian</strong> (estimating the ground-state energy of a quantum system).</li>
                <li><strong>Raz–Tal Theorem (2019, STOC Best Paper):</strong> Settled a 25-year-old problem by constructing an oracle <MathFormula tex="A" /> where <strong><MathFormula tex="\text{BQP}^A \not\subseteq \text{PH}^A" /></strong> using the <em>Forrelation</em> problem (testing whether one Boolean function correlates with the Fourier transform of another) — proving quantum computers solve tasks beyond every level of the classical Polynomial Hierarchy!</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'ch8-s4-boundary',
          title: 'Why BQP ⊆ PP ⊆ PSPACE (Feynman Path Integral)',
          subtitle: 'Summing exponentially many complex amplitudes only needs polynomial memory — not exponential memory!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <MathFormula tex="\langle y \mid U_T \cdots U_2 U_1 \mid 0^n \rangle \;=\; \sum_{z_1, \dots, z_{T-1}} \langle y | U_T | z_{T-1} \rangle \cdots \langle z_1 | U_1 | 0^n \rangle" display />
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                  To simulate a <MathFormula tex="T" />-gate quantum circuit classically, simply loop over every intermediate basis-state path <MathFormula tex="(z_1, \dots, z_{T-1})" /> and accumulate the complex product in a running sum! That uses only <strong><MathFormula tex="O(n \cdot T) = \text{poly}(n)" /> space</strong> — instantly proving <MathFormula tex="\text{BQP} \subseteq \text{PSPACE}" /> (and by counting positive vs. negative terms, <MathFormula tex="\text{BQP} \subseteq \text{PP}" />!).
                </div>
              </div>
              <Callout kind="production" title="Sibling Boundary: Quantum Gates & QEC">
                For concrete qubit gates (Hadamard, CNOT, T), Shor&apos;s algorithm circuit internals, surface codes, and quantum error correction, see the <strong>Quantum Computing (<code>quantum</code>)</strong> book.
              </Callout>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice how cleanly the Feynman path-sum argument ties back to Chapter 7&apos;s space-reuse principle: storing the entire <MathFormula tex="2^n" />-entry statevector takes exponential RAM, yet computing one final amplitude by summing over paths only requires reusing a tiny polynomial-bit accumulator!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'communication-complexity',
      number: '8.5',
      title: 'Communication Complexity: Fooling Sets & Rank Bounds',
      depth: 'internals',
      summary:
        'Alice holds x, Bob holds y, both have unlimited local compute — how many bits must they exchange to compute f(x, y)? Monochromatic rectangles give rock-solid unconditional lower bounds!',
      terms: ['Communication Complexity', 'Protocol Tree', 'Monochromatic Rectangle', 'Fooling Set', 'Log-Rank Bound', 'DISJ_n'],
      slides: [
        {
          id: 'ch8-s5-primer',
          title: 'Yao’s Two-Party Model (1979): Ignoring CPU Cost, Counting Bits Sent',
          subtitle: 'Every deterministic communication protocol partitions the truth-table matrix M_f into monochromatic rectangles',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    1. Fooling Set Lower Bound
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Find a set <MathFormula tex="S" /> of pairs <MathFormula tex="(x_i, y_i)" /> all mapping to <MathFormula tex="b" />, where for every <MathFormula tex="i \ne j" />, at least one cross-pair <MathFormula tex="(x_i, y_j)" /> or <MathFormula tex="(x_j, y_i)" /> maps to <MathFormula tex="1-b" />. Then:
                    <MathFormula tex="D(f) \ge \lceil \log_2 |S| \rceil" display />
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    2. Matrix Rank Bound
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Each 1-monochromatic rectangle is a rank-1 matrix! Since <MathFormula tex="M_f" /> is a sum of at most <MathFormula tex="2^{D(f)}" /> disjoint 1-rectangles, subadditivity of rank gives:
                    <MathFormula tex="D(f) \ge \log_2 \operatorname{rank}(M_f)" display />
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                    3. Classic Benchmarks
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    • <strong><code>EQ_n</code>:</strong> <MathFormula tex="D = n+1" />, yet <strong><MathFormula tex="R = O(\log n)" /></strong> (random prime hash!)<br />
                    • <strong><code>DISJ_n</code>:</strong> <MathFormula tex="D = \Omega(n)" /> AND <strong><MathFormula tex="R = \Omega(n)" /></strong> (even with coin flips!)
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="invariant" title="Why Unconditional Lower Bounds Actually Work Here!">
                  Unlike P vs NP (no barriers stop communication bounds!), we know <strong>exact linear <MathFormula tex="\Omega(n)" /> lower bounds</strong> here — and they immediately prove unconditional lower bounds for <strong>streaming memory</strong> (HyperLogLog vs. exact distinct elements), <strong>distributed databases</strong>, and <strong>VLSI chip area-time</strong>!
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Open classic:</strong> The <strong>Log-Rank Conjecture</strong> (Lovász–Saks 1988) asks whether <MathFormula tex="D(f) \le (\log \operatorname{rank}(M_f))^c" /> for some constant <MathFormula tex="c" />. Current best bound (Sudakov–Tomon / Lovett) is <MathFormula tex="O(\sqrt{\operatorname{rank}} \log \operatorname{rank})" />!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Think of how practical the difference between <code>EQ_n</code> and <code>DISJ_n</code> is! Checking if two 10 GB database replicas match (<code>EQ_n</code>) only requires exchanging a tiny 64-bit random polynomial fingerprint (<MathFormula tex="O(\log n)" /> bits!). Checking whether two sets of user IDs overlap at all (<code>DISJ_n</code>) fundamentally requires sending <MathFormula tex="\Omega(n)" /> bits across the network — no clever hashing or compression can save you!
              </p>
            </div>
          ),
        },
        {
          id: 'ch8-s5-lab',
          title: 'Interactive Lab: Sum-Check Protocol (F_11) & EQ_n Fooling Set',
          subtitle: 'Try to cheat the Sum-Check verifier over F_11, then inspect the full-rank identity matrix for EQ_n',
          visual: <SumCheckCommFoolingLab />,
          notes: (
            <div className="study-notes">
              <p>
                In the <strong>Sum-Check</strong> tab, switch Prover Mode to <em>Cheat (H = 6)</em> and slide <MathFormula tex="r_1" /> across all 11 values of <MathFormula tex="\mathbb{F}_{11}" /> — observe Round 1 passes while Round 2 catches the cheater on <em>every single challenge</em>!
              </p>
              <p>
                In the <strong>EQ_n Fooling Set</strong> tab, toggle between <MathFormula tex="n=2" /> and <MathFormula tex="n=3" />: every blue diagonal <code>1</code> requires its own distinct leaf in any deterministic protocol tree because its off-diagonal cross-corners are <code>0</code>!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'zk-starks-and-protocols',
      number: '8.6',
      title: 'Production Case Studies: ZK-STARKs, zkVMs & Protocol Verification',
      depth: 'sota',
      summary:
        'Everything in Chapter 8 converges inside 2024–2026 zero-knowledge systems: Sum-Check, GKR, Reed–Solomon proximity (FRI), and Fiat–Shamir let a tiny phone verify millions of EVM or RISC-V execution steps in milliseconds.',
      terms: ['ZK-STARK', 'FRI', 'Fiat–Shamir', 'zkVM', 'GKR Protocol', 'Streaming Lower Bounds'],
      slides: [
        {
          id: 'ch8-s6-zk',
          title: 'From 1990s Theory to 2026 Production: Anatomy of a ZK-STARK / zkVM',
          subtitle: 'How Sum-Check, arithmetization, and Fiat–Shamir verify arbitrary computation without trusting the cloud',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    1. Execution Trace (AIR)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Just like Cook–Levin&apos;s tableau (Ch. 7!), turn a RISC-V / EVM execution trace into polynomial constraints over a fast 31–64 bit prime field (BabyBear, Goldilocks, Mersenne-31).
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    2. Sum-Check + FRI / GKR
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Use <strong>Sum-Check</strong> (like Jolt, Lasso, SP1, Binius) or <strong>FRI</strong> (StarkWare, Risc0) to prove those polynomials have low degree and satisfy every transition constraint — just like <code>IP</code> &amp; <code>PCP</code>!
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                    3. Fiat–Shamir (Non-Interactive)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Replace Arthur&apos;s public random coins <MathFormula tex="r_i" /> with a cryptographic hash of the transcript so far! Result: a compact, <strong>post-quantum-friendly</strong> static proof verified in milliseconds!
                  </div>
                </div>
              </div>

              <Callout kind="research" title="2024–2026 Engineering Synthesis">
                Notice the breathtaking arc of Book #42! Every single tool you learned powers live production infrastructure:
                <strong> DFAs</strong> power RE2 &amp; SIMD lexers; <strong>CFGs</strong> power compilers; <strong>Rice&apos;s Theorem</strong> bounds Linux eBPF; <strong>Kolmogorov / MDL</strong> upper-bounds LLM compression; <strong>Cook–Levin</strong> tableaus become zkVM AIRs; and <strong>Sum-Check + PCP</strong> run live securing billions of dollars in rollups and verifiable cloud compute!
              </Callout>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Whenever you read a paper on <strong>Jolt, Binius, Starknet, or SP1</strong>, recognize the exact 1990s complexity-theory skeleton underneath: it is literally a carefully engineered <strong>public-coin Interactive Oracle Proof (IOP)</strong> combining Sum-Check (Section 8.2), PCP-style low-degree spot-checking (Section 8.3), and Cook–Levin local tableau constraints (Section 7.1).
              </p>
            </div>
          ),
        },
        {
          id: 'ch8-s6-check',
          title: 'Final Check: Communication Complexity in Distributed Systems',
          visual: (
            <CheckQuestion
              prompt="Two data centers each store an n-bit bitmap of active user IDs. They want to know whether the two bitmaps have ANY active user in common (Set Disjointness, DISJ_n) with 99% accuracy. How much communication must they exchange?"
              options={[
                { id: 'a', label: 'Omega(n) bits — even randomized protocols cannot beat linear communication for DISJ_n.' },
                { id: 'b', label: 'O(log n) bits using a random polynomial fingerprint, just like EQ_n.' },
                { id: 'c', label: 'O(1) bits using a deterministic fooling set.' },
                { id: 'd', label: 'O(sqrt(n)) bits using Savitch’s midpoint recursion.' },
              ]}
              correctId="a"
              explanation="Unlike Equality (EQ_n), where randomized hashing collapses communication from n to O(log n) bits, Set Disjointness (DISJ_n) requires Omega(n) bits even for randomized protocols (Kalyanasundaram–Schnitger 1992; Razborov 1992)!"
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Congratulations on finishing Chapters 5–8 of Book #42 (Theory of Computation)! You now possess the complete conceptual spine from Cantor diagonalization and Rice&apos;s Theorem through Kleene quines, Gödel incompleteness, Kolmogorov complexity, circuit barriers, <code>IP = PSPACE</code>, <code>BQP/QMA</code>, and modern ZK-STARKs.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
