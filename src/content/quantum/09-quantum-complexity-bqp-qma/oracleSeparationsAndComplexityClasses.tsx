import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function SimonAndBvCircuitsSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Bernstein-Vazirani 1-query hidden dot-product circuit versus Simon's 2-register period-finding circuit yielding O(n) vs Omega(2^(n/2)) separation"
    >
      {/* Left: Bernstein-Vazirani */}
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Bernstein–Vazirani: f(x) = s · x mod 2 (1 Query vs. n)
      </text>

      <text x="32" y="74" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">|0⟩^⊗n</text>
      <text x="32" y="114" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">|−⟩</text>
      <line x1="80" y1="70" x2="366" y2="70" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="80" y1="110" x2="300" y2="110" stroke="var(--border-strong)" strokeWidth="1.7" />

      <rect x="98" y="56" width="36" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="116" y="74" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">H⊗n</text>

      <rect x="166" y="54" width="66" height="68" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="199" y="92" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">O_f</text>

      <rect x="256" y="56" width="36" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="274" y="74" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">H⊗n</text>

      <rect x="308" y="56" width="68" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="342" y="74" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Meas |s⟩</text>

      <text x="207" y="152" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Phase kickback puts (−1)^(s·x) on |x⟩ ⇒ H⊗n collapses to |s⟩!
      </text>
      <text x="207" y="170" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Deutsch–Jozsa: 1 query vs. 2^(n−1)+1 deterministic classical queries
      </text>

      {/* Right: Simon's Algorithm */}
      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="438" y="34" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Simon’s Problem: f(x)=f(x⊕s) (O(n) vs. Ω(2^(n/2)))
      </text>

      <text x="438" y="74" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">|0⟩^⊗n</text>
      <text x="438" y="114" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">|0⟩^⊗n</text>
      <line x1="486" y1="70" x2="778" y2="70" stroke="var(--border-strong)" strokeWidth="1.7" />
      <line x1="486" y1="110" x2="778" y2="110" stroke="var(--border-strong)" strokeWidth="1.7" />

      <rect x="504" y="56" width="36" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="522" y="74" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">H⊗n</text>

      <rect x="564" y="54" width="66" height="68" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="597" y="92" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">O_f</text>

      <rect x="652" y="56" width="36" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="670" y="74" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">H⊗n</text>

      <rect x="706" y="56" width="76" height="28" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="744" y="74" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">y: y·s=0</text>

      <text x="613" y="152" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        n−1 independent samples yᵢ ⇒ Gaussian elim over GF(2) finds s!
      </text>
      <text x="613" y="170" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        First EXPONENTIAL BQP vs. BPP oracle gap — inspired Shor (1994)!
      </text>
    </svg>
  );
}

function ComplexityZooVennSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Complexity class containment diagram showing P inside BPP inside BQP inside PP inside PSPACE equals QIP, with NP and QMA overlapping across BQP"
    >
      <rect x="14" y="10" width="792" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="410" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Quantum Complexity Containment Map: P ⊆ BPP ⊆ BQP ⊆ PP ⊆ PSPACE = IP = QIP
      </text>

      {/* PSPACE = QIP */}
      <rect x="34" y="44" width="752" height="146" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="52" y="64" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        PSPACE = IP = QIP (Jain–Ji–Upadhyay–Watrous 2010)
      </text>

      {/* PP */}
      <rect x="58" y="72" width="520" height="106" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="76" y="90" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        PP (Counting Path Integrals: BQP ⊆ PP, Adleman–DeMarrais–Huang 1997)
      </text>

      {/* QMA */}
      <rect x="340" y="96" width="224" height="72" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="452" y="116" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        QMA (k-Local Hamiltonian)
      </text>
      <text x="452" y="133" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        NP ⊆ MA ⊆ QMA ⊆ PP
      </text>
      <text x="452" y="152" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Quantum Merlin–Arthur
      </text>

      {/* BQP */}
      <rect x="76" y="100" width="246" height="68" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="199" y="120" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        BQP (Shor, QSVT, Forrelation)
      </text>
      <rect x="96" y="130" width="120" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="156" y="148" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        P ⊆ BPP
      </text>

      {/* PH Box outside BQP */}
      <rect x="602" y="72" width="166" height="106" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="685" y="94" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        PH (NP, coNP, Σ₂P…)
      </text>
      <text x="685" y="116" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Raz–Tal (2019):
      </text>
      <text x="685" y="134" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        BQP^O ⊄ PH^O
      </text>
      <text x="685" y="156" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Conjectured NP ⊄ BQP
      </text>
    </svg>
  );
}

export const oracleSeparationsAndComplexityClassesTopic: Topic = {
  id: 'oracle-separations-bqp-qma-qip',
  number: '10.1',
  title: 'Oracle Separations, BQP, QMA & QIP = PSPACE',
  summary:
    'Trace the canonical oracle separations (Deutsch–Jozsa, Bernstein–Vazirani, and Simon’s exponential birthday gap), formalize BQP and prove BQP ⊆ PP via Feynman path integrals, establish Kitaev’s k-Local Hamiltonian QMA-completeness, and explain QIP = PSPACE.',
  status: 'ready',
  sections: [
    {
      id: 'oracle-model-dj-bv-simon',
      number: '10.1.1',
      title: 'Oracle Query Separations: Deutsch–Jozsa, Bernstein–Vazirani & Simon’s Algorithm',
      depth: 'concept',
      summary:
        'Work through exact interference circuits for Deutsch–Jozsa, Bernstein–Vazirani, and Simon’s hidden-XOR period finding—seeing how Simon creates an exponential BQP vs. BPP oracle gap.',
      prerequisites: ['quantum-02-entanglement', 'quantum-03-qft-shor'],
      terms: [
        'Query Complexity Model',
        'Deutsch–Jozsa Algorithm',
        'Bernstein–Vazirani Algorithm',
        'Simon’s Algorithm',
      ],
      slides: [
        {
          id: 'dj-bv-simon-worked-circuits',
          title: 'Worked Oracle Circuits: Deutsch–Jozsa, Bernstein–Vazirani & Simon',
          subtitle: 'Proving unconditional black-box speedups via Walsh–Hadamard interference over {0,1}ⁿ',
          tag: 'Concept · Query Separations',
          fragments: 1,
          takeaway:
            'Deutsch–Jozsa solves constant-vs-balanced in 1 query (vs. 2^{n−1}+1 deterministic), Bernstein–Vazirani recovers an n-bit secret s in 1 query (vs. n), and Simon’s hidden XOR-period s delivers an exponential O(n) vs. Ω(2^{n/2}) speedup over randomized classical algorithms.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SimonAndBvCircuitsSvg />
              <Fragment index={1} focusMode="highlight">
                <StateTrace
                  title="Hand Trace: Simon’s Algorithm for n = 2, Hidden Secret s = 11 (so f(00)=f(11)=a, f(01)=f(10)=b)"
                  columns={['Circuit Step', '2-Register State', 'Linear Constraint']}
                  steps={[
                    {
                      label: '1. Hadamard Superposition',
                      status: 'normal',
                      summary: 'Apply H⊗² to first register |00⟩, leaving target register in |00⟩.',
                      state: {
                        'State': '½ (|00⟩ + |01⟩ + |10⟩ + |11⟩) |00⟩',
                        'Subspace': 'All 4 inputs equal weight',
                      },
                    },
                    {
                      label: '2. Oracle Query & Output Collapse',
                      status: 'normal',
                      summary: 'Query O_f and suppose second register collapses to f(01) = b.',
                      state: {
                        'State': '(1/√2)(|01⟩ + |10⟩) |b⟩  (since 01 ⊕ 11 = 10)',
                        'Subspace': 'Coset {|x⟩, |x⊕s⟩} selected!',
                      },
                    },
                    {
                      label: '3. Final Hadamard H⊗²',
                      status: 'ok',
                      summary: 'Compute H⊗²(|01⟩+|10⟩)/√2 = ½ Σ_y [(-1)^(y·01) + (-1)^(y·10)] |y⟩.',
                      state: {
                        'State': '(1/√2)(|00⟩ − |11⟩)  [y·11 ≡ 0 mod 2!]',
                        'Measured y': '00 or 11 ⇒ 11·s = 0 ⇒ s = 11!',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the progression across these three historical milestones:
              </p>
              <ul>
                <li>
                  <strong>Deutsch–Jozsa (1992):</strong> Beats <em>deterministic</em> classical algorithms exponentially (1 vs.{' '}
                  <MathFormula tex="2^{n-1}+1" />), yet randomized classical coin-flipping solves it in <MathFormula tex="O(1)" />!
                </li>
                <li>
                  <strong>Bernstein–Vazirani (1993):</strong> First clear deterministic/randomized polynomial gap (1 vs.{' '}
                  <MathFormula tex="n" /> queries) using the exact Walsh–Hadamard identity{' '}
                  <MathFormula tex="H^{\otimes n} O_f H^{\otimes n}|0^n\rangle = |s\rangle" />.
                </li>
                <li>
                  <strong>Simon (1994):</strong> First <strong>exponential</strong> separation against <em>probabilistic</em>{' '}
                  classical algorithms (<strong>BPP</strong>): because <MathFormula tex="f" /> outputs random labels with{' '}
                  <MathFormula tex="f(x)=f(x\oplus s)" />, any classical algorithm must find a collision—requiring{' '}
                  <MathFormula tex="\Omega(2^{n/2})" /> queries by the birthday paradox, whereas quantum linear algebra over{' '}
                  <MathFormula tex="\mathbb{F}_2^n" /> finishes in <MathFormula tex="O(n)" /> queries! Reading Simon’s
                  preprint directly inspired Peter Shor to replace <MathFormula tex="(\mathbb{Z}_2^n, \oplus)" /> with{' '}
                  <MathFormula tex="(\mathbb{Z}, +)" /> and Hadamard with QFT!
                </li>
              </ul>
            </>
          ),
          terms: ['Query Complexity Model', 'Deutsch–Jozsa Algorithm', 'Bernstein–Vazirani Algorithm', 'Simon’s Algorithm'],
          references: [
            {
              label: 'On the power of quantum computation',
              authors: 'Simon, D. R.',
              venue: 'SIAM Journal on Computing, 26(5), pp. 1474–1483 (FOCS 1994)',
              year: 1997,
            },
          ],
        },
        {
          id: 'check-dj-bv-simon-bounds',
          title: 'Diagnostic Check: Deutsch–Jozsa, Bernstein–Vazirani & Simon',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 10.1.1',
          fragments: 0,
          takeaway:
            'Deutsch–Jozsa only separates BQP from P (not BPP), Bernstein–Vazirani gives a 1-vs-n gap, and Simon’s problem gives the first exponential BQP vs. BPP oracle separation via GF(2) linear equations.',
          visual: (
            <CheckQuestion
              scenario="A candidate claims: 'Deutsch–Jozsa already proves quantum computers beat randomized classical algorithms exponentially on black-box functions, and Simon’s algorithm outputs the secret period s in a single query.'"
              prompt="Which correction accurately fixes both errors in the candidate’s claim?"
              options={[
                {
                  id: 'a',
                  label: 'Deutsch–Jozsa requires Ω(2^{n/2}) quantum queries, whereas Bernstein–Vazirani solves factoring in 1 query',
                  detail: 'Deutsch–Jozsa takes 1 quantum query; Bernstein–Vazirani solves hidden dot product, not factoring.',
                },
                {
                  id: 'b',
                  label: 'Simon’s algorithm requires Ω(2^{n/2}) quantum queries, whereas classical algorithms solve it in O(n)',
                  detail: 'Backwards: quantum takes O(n) queries; classical birthday collision search takes Ω(2^{n/2}).',
                },
                {
                  id: 'c',
                  label: 'Randomized classical algorithms solve Deutsch–Jozsa with high probability in O(1) queries (only deterministic P takes 2^{n−1}+1), while Simon’s algorithm needs O(n) quantum queries to collect n−1 linearly independent vectors y·s = 0 mod 2 (vs. Ω(2^{n/2}) randomized classical)',
                  detail: 'Correct: sampling 20 inputs classically catches any balanced function with probability ≥ 1 − 2⁻¹⁹, whereas Simon’s problem gives the true exponential BQP vs. BPP gap using O(n) quantum queries.',
                },
                {
                  id: 'd',
                  label: 'Simon’s algorithm uses QFT over ℝ instead of H⊗n and finds s in 1 query without classical Gaussian elimination',
                  detail: 'Simon uses H⊗n over GF(2)ⁿ plus classical GF(2) Gaussian elimination on n−1 orthogonal bitstrings.',
                },
              ]}
              correctId="c"
              explanation="Deutsch–Jozsa separates EQP from P, but a randomized BPP machine simply queries k random inputs and rejects if both 0 and 1 appear (error 2^{1−k}). Simon’s algorithm creates the true exponential BQP vs. BPP oracle gap: each quantum query yields one random bitstring y orthogonal to s (y·s ≡ 0 mod 2), so O(n) queries suffice for GF(2) Gaussian elimination, whereas classical collision-finding requires Ω(2^{n/2}) queries."
            />
          ),
          notes: (
            <p>
              Having seen concrete oracle separations, Section 10.1.2 formalizes the structural complexity classes{' '}
              <strong>BQP</strong>, <strong>PP</strong>, <strong>QMA</strong>, and <strong>QIP</strong> without oracles.
            </p>
          ),
          terms: ['Deutsch–Jozsa Algorithm', 'Simon’s Algorithm'],
        },
      ],
    },
    {
      id: 'bqp-pp-qma-local-ham-qip',
      number: '10.1.2',
      title: 'Formal BQP, BQP ⊆ PP, QMA (Local Hamiltonian) & QIP = PSPACE',
      depth: 'mechanism',
      summary:
        'Define BQP rigorously, prove Adleman–DeMarrais–Huang’s BQP ⊆ PP path-integral upper bound, examine Kitaev’s QMA-completeness of k-Local Hamiltonian, and understand Jain–Ji–Upadhyay–Watrous’s QIP = PSPACE.',
      prerequisites: ['oracle-model-dj-bv-simon'],
      terms: [
        'Bounded-Error Quantum Polynomial Time (BQP)',
        'BQP ⊆ PP (Path Integral)',
        'Quantum Merlin–Arthur (QMA)',
        'k-Local Hamiltonian Problem',
        'QIP = PSPACE',
      ],
      slides: [
        {
          id: 'formal-bqp-and-bqp-in-pp',
          title: 'Formal BQP & Path-Integral Proof That BQP ⊆ PP ⊆ PSPACE',
          subtitle: 'Why quantum computers never solve uncomputable problems—and sit strictly inside counting/polynomial-space classes',
          tag: 'Formal Theory · Upper Bounds',
          fragments: 1,
          takeaway:
            'BQP consists of languages decided by uniform polynomial-size quantum circuits with error ≤ 1/3; expanding Feynman path sums proves BQP ⊆ PP ⊆ PSPACE (Adleman–DeMarrais–Huang, 1997).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ComplexityZooVennSvg />
              <Fragment index={1} focusMode="highlight">
                <Derivation
                  title="Adleman–DeMarrais–Huang (1997): Feynman Path-Integral Proof That BQP ⊆ PP ⊆ PSPACE"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: '1. Formal BQP Definition (Uniform Circuit Family {C_n})',
                      tex: 'x \\in L \\implies P(C_{|x|}(x)=1) \\ge \\tfrac{2}{3}, \\qquad x \\notin L \\implies P(C_{|x|}(x)=1) \\le \\tfrac{1}{3}',
                      note: 'Gates drawn from a finite universal set (e.g. Clifford + T); majority voting amplifies success to 1 − 2^{-p(n)}.',
                    },
                    {
                      label: '2. Expand Final Acceptance Probability as a Feynman Sum-Over-Paths',
                      tex: '\\alpha_{y} = \\langle y | U_T \\cdots U_2 U_1 | 0^n \\rangle = \\sum_{z_1, \\dots, z_{T-1} \\in \\{0,1\\}^n} \\prod_{t=1}^{T} \\langle z_t | U_t | z_{t-1} \\rangle',
                      note: 'With T = poly(n) gates from {H, T, CNOT} (or rational Hadamard/Toffoli), each path weight is computable in polynomial time & space—no 2ⁿ RAM vector needed!',
                    },
                    {
                      label: '3. Compute P(accept) = Σ |α_y|² in PSPACE or Probabilistic Counting (PP)',
                      tex: 'P(\\text{accept}) = \\sum_{y: y_1=1} \\sum_{\\vec{z}, \\vec{z}\\,\'} \\Big(\\prod_t \\langle z_t|U_t|z_{t-1}\\rangle\\Big)\\Big(\\prod_t \\langle z\'_t|U_t|z\'_{t-1}\\rangle\\Big)^* \\implies \\mathrm{BQP} \\subseteq \\mathrm{PP} \\subseteq \\mathrm{PSPACE}',
                      note: 'A classical PSPACE machine loops over path pairs (z, z′) reusing O(n·T) scratch memory; a PP machine tests whether positive minus negative interference paths exceed 0!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice what <MathFormula tex="\mathrm{BQP} \subseteq \mathrm{PP} \subseteq \mathrm{PSPACE}" /> tells us
                instantly: quantum computers obey the Church–Turing thesis and can ALWAYS be simulated classically in
                polynomial memory (<MathFormula tex="O(\mathrm{poly}(n))" /> RAM)—just taking exponential time{' '}
                <MathFormula tex="2^{O(n T)}" />! In practice, Feynman tensor-network / path-sum simulators exploit this
                exact trick when RAM cannot hold <MathFormula tex="2^n" /> amplitudes.
              </p>
            </>
          ),
          terms: ['Bounded-Error Quantum Polynomial Time (BQP)', 'BQP ⊆ PP (Path Integral)'],
          references: [
            {
              label: 'Quantum Computability',
              authors: 'Adleman, L. M., DeMarrais, J., & Huang, M.-D. A.',
              venue: 'SIAM Journal on Computing, 26(5), pp. 1524–1540',
              year: 1997,
            },
          ],
        },
        {
          id: 'qma-local-hamiltonian-and-qip-pspace',
          title: 'QMA, Kitaev’s k-Local Hamiltonian Completeness & QIP = PSPACE',
          subtitle: 'The quantum analogue of NP (Cook–Levin) and why multi-round quantum proofs collapse back to PSPACE',
          tag: 'Formal Theory · QMA & QIP',
          fragments: 2,
          takeaway:
            'QMA generalizes NP to polynomial-size quantum proofs |ψ⟩ verified in BQP; Kitaev proved k-Local Hamiltonian is QMA-complete (explaining why exact ground states can stump quantum computers), while Jain–Ji–Upadhyay–Watrous proved QIP = PSPACE.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    1. QMA &amp; Kitaev’s k-Local Hamiltonian Theorem
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                    In <strong>Quantum Merlin–Arthur (QMA)</strong>, an all-powerful prover Merlin sends a{' '}
                    <MathFormula tex="\mathrm{poly}(n)" />-qubit quantum witness <MathFormula tex="|\psi\rangle" /> to a{' '}
                    <MathFormula tex="\mathrm{BQP}" /> verifier Arthur (completeness <MathFormula tex="\ge 2/3" />,
                    soundness <MathFormula tex="\le 1/3" />).
                  </p>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Kitaev (2002):</strong> Given a <MathFormula tex="k" />-local Hamiltonian{' '}
                    <MathFormula tex="H = \sum_i H_i" /> (<MathFormula tex="k \ge 2" />), deciding whether its minimum
                    eigenvalue <MathFormula tex="\lambda_{\min}(H) \le a" /> or <MathFormula tex="\ge b" /> (promise gap{' '}
                    <MathFormula tex="b - a \ge 1/\mathrm{poly}(n)" />) is <strong>QMA-complete</strong>—via the{' '}
                    <em>Feynman–Kitaev history-state clock construction</em>!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. QIP = PSPACE (Jain–Ji–Upadhyay–Watrous, 2010)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                    What if Arthur and Merlin exchange <em>multiple rounds</em> of quantum messages (
                    <strong>QIP</strong>)? Shamir (1992) famously proved classical <MathFormula tex="\mathrm{IP} = \mathrm{PSPACE}" />.
                  </p>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    In 2010, Jain, Ji, Upadhyay &amp; Watrous (<em>JACM</em> 2011) collapsed quantum interactive proofs via
                    parallel semidefinite programming (matrix multiplicative weights), proving{' '}
                    <MathFormula tex="\mathrm{QIP} = \mathrm{PSPACE}" />! Multi-round quantum interaction adds{' '}
                    <em>zero</em> asymptotic power beyond classical interactive proofs!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the huge implication of Kitaev’s theorem for quantum chemistry (Chapter 5 &amp; Chapter 9): if an
                arbitrary molecule’s ground-state energy problem were solvable in <MathFormula tex="\mathrm{BQP}" />, then{' '}
                <MathFormula tex="\mathrm{QMA} = \mathrm{BQP}" /> (and <MathFormula tex="\mathrm{NP} \subseteq \mathrm{BQP}" />)!
                Why does QPE still work for FeMoco? Because QPE needs a <strong>warm-start trial state</strong>{' '}
                <MathFormula tex="|\psi_{\text{init}}\rangle" /> with <MathFormula tex="1/\mathrm{poly}(n)" /> overlap
                onto <MathFormula tex="|E_0\rangle" />—finding that witness in general is <MathFormula tex="\mathrm{QMA}" />-hard,
                whereas physical chemistry often has good classical DMRG/Hartree–Fock starting guesses!
              </p>
            </>
          ),
          terms: ['Quantum Merlin–Arthur (QMA)', 'k-Local Hamiltonian Problem', 'QIP = PSPACE'],
          references: [
            {
              label: 'Classical and Quantum Computation',
              authors: 'Kitaev, A. Y., Shen, A. H., & Vyalyi, M. N.',
              venue: 'AMS Graduate Studies in Mathematics, Vol. 47 (Local Hamiltonian QMA-completeness)',
              year: 2002,
            },
            {
              label: 'QIP = PSPACE',
              authors: 'Jain, R., Ji, Z., Upadhyay, S., & Watrous, J.',
              venue: 'Journal of the ACM, 58(6), Article 30',
              year: 2011,
            },
          ],
        },
        {
          id: 'check-bqp-pp-qma-qip',
          title: 'Diagnostic Check: BQP ⊆ PP, QMA-Completeness & QIP = PSPACE',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 10.1.2',
          fragments: 0,
          takeaway:
            'BQP ⊆ PP ⊆ PSPACE via Feynman path sums; Kitaev’s k-Local Hamiltonian is QMA-complete (beyond conjectured BQP); and multi-round QIP collapses to PSPACE.',
          visual: (
            <CheckQuestion
              scenario="A quantum startup claims: 'Because quantum circuits evolve 2ⁿ amplitudes simultaneously, BQP sits strictly above PSPACE—and QPE will efficiently find the exact ground state of ANY 2-local spin-glass Hamiltonian with zero classical heuristic guess.'"
              prompt="Which complexity-theoretic facts refute both parts of this claim?"
              options={[
                {
                  id: 'a',
                  label: 'BQP equals PSPACE, and 2-local Hamiltonians are in P via Gaussian elimination',
                  detail: 'BQP ⊆ PP ⊆ PSPACE (believed strict), and 2-local Hamiltonians are QMA-complete (even harder than NP!).',
                },
                {
                  id: 'b',
                  label: 'Path-integral summation proves BQP ⊆ PP ⊆ PSPACE (so BQP cannot exceed PSPACE), while 2-Local Hamiltonian is QMA-complete (requiring a warm-start witness with 1/poly(n) overlap for QPE)',
                  detail: 'Correct: Adleman–DeMarrais–Huang puts BQP inside PP ⊆ PSPACE, and Kitaev’s theorem puts general ground states in QMA-complete.',
                },
                {
                  id: 'c',
                  label: 'Adding interactive quantum communication (QIP) breaks out of PSPACE to solve QMA-complete ground states',
                  detail: 'Jain–Ji–Upadhyay–Watrous proved QIP = PSPACE, not beyond PSPACE.',
                },
                {
                  id: 'd',
                  label: 'QMA-completeness only applies to 1-qubit Hamiltonians, not 2-local Hamiltonians',
                  detail: '1-local Hamiltonians are trivial (separable); k ≥ 2-local Hamiltonians are QMA-complete.',
                },
              ]}
              correctId="b"
              explanation="Two foundational theorems refute the pitch: (1) Adleman–DeMarrais–Huang (1997) summed Feynman paths to prove BQP ⊆ PP ⊆ PSPACE, so quantum computers never transcend polynomial space; (2) Kitaev proved 2-Local Hamiltonian is QMA-complete—meaning without a classically prepared initial state having non-negligible ground-state overlap, QPE takes exponential time in general."
            />
          ),
          notes: (
            <p>
              With structural upper bounds (<MathFormula tex="\mathrm{BQP} \subseteq \mathrm{PP} \subseteq \mathrm{PSPACE} = \mathrm{QIP}" />)
              in place, Topic 10.2 turns to the machinery for proving <strong>lower bounds</strong> and separating{' '}
              <MathFormula tex="\mathrm{BQP}" /> from <MathFormula tex="\mathrm{PH}" />!
            </p>
          ),
          terms: ['Bounded-Error Quantum Polynomial Time (BQP)', 'BQP ⊆ PP (Path Integral)', 'Quantum Merlin–Arthur (QMA)'],
        },
      ],
    },
  ],
};
