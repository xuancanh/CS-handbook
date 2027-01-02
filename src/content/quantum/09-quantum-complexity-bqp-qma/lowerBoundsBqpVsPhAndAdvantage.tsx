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
import { QuantumComplexityLowerBoundLab } from './labs/QuantumComplexityLowerBoundLab';

function ForrelationOracleSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Raz-Tal Forrelation 1-query quantum circuit separating BQP from the entire Polynomial Hierarchy PH"
    >
      <rect x="14" y="10" width="792" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="410" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Raz–Tal (STOC 2019): 1-Query Quantum Circuit Separating BQP^O from All of PH^O!
      </text>

      {/* Circuit pipeline */}
      <text x="34" y="88" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |0⟩^⊗n
      </text>
      <line x1="92" y1="84" x2="770" y2="84" stroke="var(--border-strong)" strokeWidth="1.8" />

      {[
        { x: 110, w: 56, label: 'H⊗n', sub: 'Uniform', col: 'var(--accent)' },
        { x: 204, w: 74, label: 'O_f', sub: '(−1)^f(x)', col: 'var(--purple)' },
        { x: 316, w: 56, label: 'H⊗n', sub: 'Fourier f̂', col: 'var(--accent)' },
        { x: 410, w: 74, label: 'O_g', sub: '(−1)^g(y)', col: 'var(--purple)' },
        { x: 522, w: 56, label: 'H⊗n', sub: 'Overlap', col: 'var(--accent)' },
      ].map((b) => (
        <g key={b.x}>
          <rect x={b.x} y="58" width={b.w} height="52" rx="6" fill="var(--bg-subtle)" stroke={b.col} strokeWidth="1.6" />
          <text x={b.x + b.w / 2} y="82" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={b.col}>
            {b.label}
          </text>
          <text x={b.x + b.w / 2} y="99" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
            {b.sub}
          </text>
        </g>
      ))}

      <rect x="616" y="58" width="166" height="52" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="699" y="80" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        P(|0ⁿ⟩) = Φ²_{'{f,g}'}
      </text>
      <text x="699" y="98" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        1 query pair!
      </text>

      <rect x="34" y="128" width="748" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="408" y="147" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Polynomial Hierarchy (PH) Corresponds to Quasi-Polysize Constant-Depth AC⁰ Circuits
      </text>
      <text x="408" y="163" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Raz &amp; Tal proved AC⁰ has exponentially small advantage unless size ≥ 2^(Ω(√N)) ⇒ BQP^O ⊄ PH^O!
      </text>
    </svg>
  );
}

const TRIAGE_PYTHON = `def triage_quantum_claim(structure: str, qram_needed: bool,
                         speedup_type: str, clock_slowdown: float = 1e5):
    """Staff Engineer triage separating genuine FTQC wins from hype."""
    if qram_needed:
        return "REJECT / AUDIT: Dense QRAM loading & Tang dequantization risk."
    if structure == "generic_np_or_qma":
        return "CAUTION: No worst-case exp speedup (NP/QMA-complete); check heuristic overlap."
    if speedup_type == "quadratic":
        breakeven_n = clock_slowdown ** 2
        return f"HIGH BAR: Quadratic O(sqrt(N)) needs N >> {breakeven_n:.1e} to beat classical (Babbush 2021)."
    if speedup_type == "superpolynomial_structured":
        return "GREENLIGHT R&D: Genuine structured exp/superpoly (Shor, QSVT Ham Sim, Forrelation)."
    return "NEEDS FURTHER BENCHMARK"

print(triage_quantum_claim("abelian_or_ham", False, "superpolynomial_structured"))
print(triage_quantum_claim("unstructured", False, "quadratic", clock_slowdown=1e5))`;

export const lowerBoundsBqpVsPhAndAdvantageTopic: Topic = {
  id: 'lower-bounds-forrelation-rcs-triage',
  number: '10.2',
  title: 'Query Lower Bounds, BQP vs. PH (Forrelation), RCS/XEB & Staff Speedup Triage',
  summary:
    'Prove Grover’s Ω(√N) lower bound via the Polynomial Method and Ambainis Adversary Method, examine NP ⊈ BQP conjectures and Raz–Tal’s Forrelation oracle separation (BQP ⊄ PH), analyze 2024–2026 RCS/XEB spoofing cliffs & Peaked Circuits, and apply Staff speedup triage.',
  status: 'ready',
  sections: [
    {
      id: 'polynomial-method-adversary-forrelation',
      number: '10.2.1',
      title: 'Polynomial Method, Adversary Method & BQP vs. NP / PH (Forrelation)',
      depth: 'mechanism',
      summary:
        'Prove Ω(√N) query lower bounds via Beals et al.’s degree-2T Polynomial Method and Ambainis’s Adversary Method, and trace Raz–Tal’s Forrelation separation proving BQP^O ⊄ PH^O.',
      prerequisites: ['bqp-pp-qma-local-ham-qip'],
      terms: [
        'Polynomial Method',
        'Ambainis Adversary Method',
        'Forrelation (BQP ⊄ PH)',
        'BBBV Theorem',
      ],
      slides: [
        {
          id: 'polynomial-method-and-adversary-method',
          title: 'Proving Query Lower Bounds: Polynomial Method & Ambainis Adversary',
          subtitle: 'Beals et al. (2001) turning any T-query quantum circuit into a degree-2T polynomial to lock in Ω(√N)',
          tag: 'Formal Theory · Lower Bounds',
          fragments: 1,
          takeaway:
            'Every T-query quantum algorithm outputs an acceptance probability polynomial of degree ≤ 2T in input bits; symmetrization + Markov Brothers’ inequality proves T = Ω(√N) for OR, complemented by Ambainis’s weighted Adversary Method.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Beals et al. (JACM 2001) Polynomial Method Proof of Ω(√N) Search Lower Bound"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Amplitudes After T Queries Are Degree-T Multilinear Polynomials',
                    tex: '|\\psi_T(X)\\rangle = \\sum_{z} \\alpha_z(X)|z\\rangle \\implies \\deg(\\alpha_z(x_0,\\dots,x_{N-1})) \\le T',
                    note: 'Each oracle call O_X|i,b⟩ = |i, b⊕x_i⟩ multiplies amplitudes by linear indicator terms x_i or (1−x_i), raising polynomial degree by at most +1 per query.',
                  },
                  {
                    label: '2. Acceptance Probability Has Degree ≤ 2T & Symmetrizes to Univariate p(k)',
                    tex: 'P(X) = \\sum_{z \\in \\text{Acc}} |\\alpha_z(X)|^2 \\implies p(k) \\equiv \\mathbb{E}_{|X|=k}[P(X)] \\text{ has } \\deg(p) \\le 2T',
                    note: 'By Minsky–Papert symmetrization, averaging P(X) over all permutations of the N input bits collapses to a single-variable polynomial p(k) of degree ≤ 2T in Hamming weight k = |X|.',
                  },
                  {
                    label: '3. Markov Brothers’ Inequality Forces 2T ≥ Ω(√N)',
                    tex: 'p(0) \\le \\tfrac{1}{3},\\; p(1) \\ge \\tfrac{2}{3},\\; 0 \\le p(k) \\le 1 \\;(\\forall k \\in \\{0..N\\}) \\implies \\deg(p) \\ge \\Omega(\\sqrt{N}) \\implies T = \\Omega(\\sqrt{N})',
                    note: 'Markov’s theorem bounds a degree-d polynomial’s derivative on [0, N] by O(d²/N). Climbing ≥ 1/3 between k=0 and k=1 while staying inside [0, 1] forces d²/N ≥ Ω(1), i.e., T = Ω(√N)!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Ambainis Adversary Method (2000) &amp; Negative Weights (Høyer–Lee–Špalek)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Where the Polynomial Method struggles on structured compositions (like iterated NAND trees), the{' '}
                    <strong>Adversary Method</strong> tracks a weighted progress matrix <MathFormula tex="\Gamma" /> between
                    0-inputs and 1-inputs: if one query can only shift inner products{' '}
                    <MathFormula tex="\langle \psi_x | \psi_y \rangle" /> slightly, total queries satisfy{' '}
                    <MathFormula tex="T \ge \Omega(\|\Gamma\| / \max_i \|\Gamma \circ D_i\|)" />. Reichardt (2009) proved
                    the negative-weight adversary bound is <em>tight</em> (up to constants!) for every Boolean function!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the Polynomial Method complements the BBBV hybrid argument from Chapter 3: BBBV uses
                unitary perturbation, while Beals et al. turn quantum interference into pure classical approximation theory—also
                yielding <MathFormula tex="\Omega(N^{1/3})" /> for Collision and lower bounds on Parity and Majority!
              </p>
            </>
          ),
          terms: ['Polynomial Method', 'Ambainis Adversary Method'],
          references: [
            {
              label: 'Quantum lower bounds by polynomials',
              authors: 'Beals, R., Buhrman, H., Cleve, R., Mosca, M., & de Wolf, R.',
              venue: 'Journal of the ACM, 48(4), pp. 778–797',
              year: 2001,
            },
            {
              label: 'Quantum lower bounds by quantum arguments',
              authors: 'Ambainis, A.',
              venue: 'Journal of Computer and System Sciences, 64(4), pp. 750–767',
              year: 2002,
            },
          ],
        },
        {
          id: 'np-vs-bqp-and-raz-tal-forrelation',
          title: 'BQP vs. NP & Raz–Tal (2019) Forrelation Oracle Separation (BQP ⊄ PH)',
          subtitle: 'Why NP ⊈ BQP is widely conjectured—yet BQP escapes the entire classical Polynomial Hierarchy relative to an oracle',
          tag: 'Formal Theory · Complexity Frontiers',
          fragments: 2,
          takeaway:
            'Grover gives only a quadratic speedup on unstructured NP witnesses (so NP^A ⊈ BQP^A for random oracles); conversely, Raz & Tal (2019) proved BQP^O ⊄ PH^O using 1-query Forrelation against constant-depth AC⁰ circuits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ForrelationOracleSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Why NP ⊈ BQP Is Conjectured
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Bennett–Bernstein–Brassard–Vazirani (<strong>BBBV</strong>, 1997) proved that relative to a random
                      oracle <MathFormula tex="A" />, <MathFormula tex="\mathrm{NP}^A \not\subseteq \mathrm{BQP}^A" />:
                      quantum search cuts <MathFormula tex="2^n" /> to <MathFormula tex="2^{n/2}" />, which is still
                      exponential! Unless an NP-complete problem hides secret algebraic symmetry (like Shor’s Abelian
                      periodicity—which lattice problems &amp; 3-SAT appear to lack), quantum computers cannot solve NP-complete
                      problems in polynomial time.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Raz–Tal (2019): BQP^O ⊄ PH^O via Forrelation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In 2010, Scott Aaronson conjectured that testing <strong>Forrelation</strong>{' '}
                      <MathFormula tex="\Phi_{f,g} = 2^{-3n/2}\sum_{x,y} (-1)^{f(x)+x\cdot y+g(y)}" /> lies outside
                      every level of the classical <strong>Polynomial Hierarchy (PH)</strong> (which generalizes{' '}
                      <MathFormula tex="\mathrm{NP}, \mathrm{coNP}, \Sigma_2^P\dots" />). Using Brownian-motion
                      pseudorandom Fourier bounds, Ran Raz &amp; Avishay Tal (<em>STOC</em> 2019) proved{' '}
                      <MathFormula tex="\mathrm{BQP}^O \not\subseteq \mathrm{PH}^O" />—resolving a 25-year open problem!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of the staggering asymmetry here: <MathFormula tex="\mathrm{NP}" /> is probably NOT inside{' '}
                <MathFormula tex="\mathrm{BQP}" />, yet <MathFormula tex="\mathrm{BQP}" /> is also NOT inside{' '}
                <MathFormula tex="\mathrm{PH}" /> (relativized)! They are conjectured to be <em>incomparable</em> extensions
                of <MathFormula tex="\mathrm{P}" />—one capturing non-deterministic guessing, the other capturing global
                exponentially large Fourier/unitary interference!
              </p>
            </>
          ),
          terms: ['Forrelation (BQP ⊄ PH)', 'BBBV Theorem'],
          references: [
            {
              label: 'Oracle separation of BQP and PH',
              authors: 'Raz, R. & Tal, A.',
              venue: 'Proceedings of the 51st Annual ACM SIGACT Symposium on Theory of Computing (STOC), pp. 13–23',
              year: 2019,
            },
            {
              label: 'Strengths and Weaknesses of Quantum Computing',
              authors: 'Bennett, C. H., Bernstein, E., Brassard, G., & Vazirani, U.',
              venue: 'SIAM Journal on Computing, 26(5), pp. 1510–1523',
              year: 1997,
            },
          ],
        },
        {
          id: 'check-poly-method-and-forrelation',
          title: 'Diagnostic Check: Polynomial Method & Raz–Tal Separation',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 10.2.1',
          fragments: 0,
          takeaway:
            'Beals et al.’s Polynomial Method proves T = Ω(√N) via degree-2T symmetrization + Markov’s inequality, while Raz–Tal (2019) proved BQP^O ⊄ PH^O using 1-query Forrelation against AC⁰.',
          visual: (
            <CheckQuestion
              scenario="A complexity researcher examines two statements: (I) Any T-query quantum algorithm deciding OR on N bits yields a symmetrized univariate polynomial of degree ≤ 2T bounded in [0, 1] on {0..N}. (II) Because BQP^O ⊄ PH^O (Raz–Tal 2019), quantum computers can solve all NP-complete problems in polynomial time."
              prompt="Which assessment of Statements (I) and (II) is mathematically accurate?"
              options={[
                {
                  id: 'a',
                  label: '(I) is TRUE and implies T = Ω(√N) via Markov Brothers’ inequality; (II) is FALSE because BQP ⊄ PH does not imply NP ⊆ BQP (BBBV shows NP^A ⊈ BQP^A)',
                  detail: 'Correct: BQP and PH are conjectured incomparable; Forrelation puts BQP outside PH without putting NP inside BQP.',
                },
                {
                  id: 'b',
                  label: '(I) is FALSE because quantum amplitudes have degree T², not 2T; (II) is TRUE because NP ⊆ PH',
                  detail: 'Probability is |amplitude|², giving degree 2T, and BQP ⊄ PH only proves PH lacks something BQP has, not vice versa.',
                },
                {
                  id: 'c',
                  label: 'Both (I) and (II) are TRUE because Forrelation is NP-complete',
                  detail: 'Forrelation is a promise problem in BQP, not NP-complete.',
                },
                {
                  id: 'd',
                  label: 'Both (I) and (II) are FALSE because Deutsch–Jozsa uses degree 2^N',
                  detail: 'Deutsch–Jozsa uses 1 query (degree ≤ 2); only symmetrized OR requires degree Ω(√N).',
                },
              ]}
              correctId="a"
              explanation="Statement (I) is the exact foundation of Beals et al.’s Polynomial Method: probabilities are degree ≤ 2T multilinear polynomials that symmetrize to degree ≤ 2T univariate polynomials forced by Markov’s bound to have T = Ω(√N). Statement (II) confuses BQP ⊄ PH with NP ⊆ BQP: Raz–Tal showed a problem in BQP outside PH, while BBBV showed unstructured NP search resists polynomial-time quantum algorithms."
            />
          ),
          notes: (
            <>
              <p>
                Make sure you never conflate the two directions of complexity separation here. Statement (I) captures
                Beals et al.’s Polynomial Method: every <MathFormula tex="T" />-query quantum circuit produces an
                acceptance probability polynomial of degree <MathFormula tex="\le 2T" />, and Markov Brothers’ bound
                locks in <MathFormula tex="T = \Omega(\sqrt{N})" /> for unstructured OR/search.
              </p>
              <p>
                Statement (II) falls for the converse trap: Raz &amp; Tal’s Forrelation theorem proves{' '}
                <MathFormula tex="\mathrm{BQP}^O \not\subseteq \mathrm{PH}^O" /> (quantum beats the classical Polynomial
                Hierarchy on a structured Fourier task), <em>not</em> <MathFormula tex="\mathrm{NP} \subseteq \mathrm{BQP}" />.
                Combined with BBBV (<MathFormula tex="\mathrm{NP}^A \not\subseteq \mathrm{BQP}^A" />), the two classes
                are conjectured <strong>incomparable</strong>. Section 10.2.2 now connects these limits to 2024–2026
                supremacy benchmarks (RCS/XEB, Peaked Circuits) and Staff speedup triage!
              </p>
            </>
          ),
          terms: ['Polynomial Method', 'Forrelation (BQP ⊄ PH)', 'BBBV Theorem'],
        },
      ],
    },
    {
      id: 'rcs-xeb-peaked-and-staff-triage-lab',
      number: '10.2.2',
      title: '2024–2026 Quantum Advantage (RCS/XEB, Peaked Circuits) & Staff Triage Lab',
      depth: 'sota',
      summary:
        'Dissect Random Circuit Sampling (RCS) & Linear XEB spoofing cliffs vs. Peaked Quantum Circuits, apply Babbush et al.’s quadratic FTQC breakeven triage, and explore QuantumComplexityLowerBoundLab.',
      prerequisites: ['polynomial-method-adversary-forrelation'],
      terms: [
        'Random Circuit Sampling (RCS)',
        'Linear Cross-Entropy Benchmarking (XEB)',
        'Peaked Quantum Circuits',
        'Quadratic FTQC Breakeven',
      ],
      slides: [
        {
          id: 'sota-rcs-xeb-and-peaked-circuits',
          title: '2024–2026 SOTA: RCS / XEB Spoofing Cliffs & Peaked Quantum Circuits',
          subtitle: 'Separating sampling benchmarks that require exponential verification from O(poly(n))-verifiable quantum advantage',
          tag: '2024–2026 SOTA · Advantage Verification',
          fragments: 2,
          takeaway:
            'Linear XEB verifies Random Circuit Sampling (RCS) on Sycamore/Willow but suffers from exponential classical simulation cost and shallow-circuit tensor-network spoofing; 2024–2026 Peaked Quantum Circuits aim for O(poly(n)) efficient verification.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Quantum Advantage Benchmarks: Classical Hardness vs. Efficient Verifiability"
                defaultScale="linear"
                items={[
                  {
                    label: 'Random Circuit Sampling (RCS + XEB)',
                    sublabel: 'Willow 105q (2024): hard to simulate, BUT XEB verification is exponential!',
                    value: 45,
                    displayValue: 'Exp Verify · Spoof Cliff',
                    tone: 'warn',
                  },
                  {
                    label: 'Peaked Quantum Circuits (Aaronson–Zhang 2024)',
                    sublabel: 'Obfuscated random circuits concentrating ≥1/poly(n) onto secret |x*⟩',
                    value: 82,
                    displayValue: 'O(poly(n)) Verify (NISQ-Friendly)',
                    tone: 'purple',
                  },
                  {
                    label: 'Shor / Yamakawa–Zhandry / QSVT Chemistry',
                    sublabel: 'Clean polynomial-time classical verification (multiply factors / check energy)',
                    value: 98,
                    displayValue: 'Ideal Poly Verify (FTQC)',
                    tone: 'ok',
                  },
                ]}
                footnote="Linear XEB F_XEB = 2ⁿ⟨P_ideal(x_i)⟩ − 1 measures whether hardware samples favor heavy Porter–Thomas bitstrings over uniform noise, but computing P_ideal(x_i) classically scales exponentially!"
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Tensor-Network &amp; XEB Spoofing Cliffs</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Following Google’s 53-qubit Sycamore experiment (2019), Pan &amp; Zhang (2022) contracted the tensor
                      network on GPUs in hours, and Gao–Kalachev–Duan / Morvan et al. (<em>Nature</em> 2024) mapped the{' '}
                      <strong>XEB spoofing cliff</strong>: if depth is too shallow or error rate <MathFormula tex="p" />{' '}
                      too high, classical sparse-state approximations match low <MathFormula tex="\mathcal{F}_{\text{XEB}}" />.
                      High-fidelity 2D depth (<MathFormula tex="d \ge 24\text{–}32" />, Willow 2024) stays ahead of GPU
                      clusters—yet remains un-verifiable at <MathFormula tex="100+" /> qubits in real time!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Peaked Quantum Circuits (2024–2026 Frontier)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Proposed by Aaronson &amp; Zhang (2024), <strong>Peaked Quantum Circuits</strong> hide a planted
                      target bitstring <MathFormula tex="|x^*\rangle" /> inside an obfuscated random-looking circuit so the
                      quantum device outputs <MathFormula tex="x^*" /> with probability <MathFormula tex="\ge 1/\mathrm{poly}(n)" />.
                      Anyone can verify <MathFormula tex="x^*" /> classically in <MathFormula tex="O(n)" /> time (like
                      checking Shor’s prime factors!), bridging NISQ sampling toward verifiable advantage!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Always ask two orthogonal questions about any "quantum advantage" announcement: (1) <em>Can a classical
                tensor-network / stabilizer-rank / Pauli-path simulator match the reported metric on a GPU cluster?</em>{' '}
                and (2) <em>Can a verifier check the answer in polynomial time without simulating the circuit?</em>
              </p>
            </>
          ),
          terms: ['Random Circuit Sampling (RCS)', 'Linear Cross-Entropy Benchmarking (XEB)', 'Peaked Quantum Circuits'],
          references: [
            {
              label: 'Phase transitions in random circuit sampling',
              authors: 'Morvan, A. et al. (Google Quantum AI)',
              venue: 'Nature, 634, pp. 328–333',
              year: 2024,
            },
            {
              label: 'On verifiable quantum advantage with peaked circuits',
              authors: 'Aaronson, S. & Zhang, Y.',
              venue: 'arXiv:2404.14493',
              year: 2024,
            },
          ],
        },
        {
          id: 'staff-speedup-triage-framework',
          title: 'Staff Speedup Triage: Separating True Quantum Wins from Heuristic Hype',
          subtitle: 'Babbush et al. (2021) quadratic breakeven walls, QRAM/Tang audits, and QMA boundaries',
          tag: 'Staff App · Engineering Triage',
          fragments: 1,
          takeaway:
            'Staff engineers triage claims into 4 buckets: genuine structured exponential (Shor, QSVT Ham Sim), high-bar quadratic (O(√N) erased unless N > 10¹² under FTQC clock penalties), QRAM/Tang-dequantized linear algebra, and unverified NP/QMA heuristics.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Staff Quantum Speedup Audit Classifier"
                filename="quantum_speedup_triage.py"
                language="python"
                code={TRIAGE_PYTHON}
                steps={[
                  {
                    title: '1. Audit Input Loading (QRAM & Tang Trap)',
                    lines: [4, 5],
                    tag: 'Gate 1',
                    explanation:
                      'Any exponential speedup relying on loading big unstructured tables into QRAM or low-rank matrices faces O(N) prep cost or Tang’s classical SQ dequantization.',
                  },
                  {
                    title: '2. Audit Complexity Class (NP / QMA Boundary)',
                    lines: [6, 7],
                    tag: 'Gate 2',
                    explanation:
                      'Claims of polynomial-time worst-case solutions to NP-complete routing or arbitrary QMA-complete Hamiltonians contradict BBBV and Kitaev.',
                  },
                  {
                    title: '3. Audit Clock Penalty on Quadratic Speedups (Babbush et al. 2021)',
                    lines: [8, 9, 10, 11],
                    tag: 'Gate 3',
                    explanation:
                      'Surface Code magic-state distillation runs ~10⁴–10⁶× slower per oracle call than parallel GPUs, pushing quadratic O(√N) breakeven above N ≈ 10¹² (weeks of QPU runtime)!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Babbush et al. (PRX Quantum 2021) Golden Rule">
                  For early fault-tolerant machines, target <strong>superpolynomial/cubic+ structured speedups</strong>{' '}
                  (Shor cryptanalysis, QSVT quantum chemistry/materials dynamics) rather than pure quadratic{' '}
                  <MathFormula tex="O(\sqrt{N})" /> unstructured search or Monte Carlo—unless the oracle itself is massive
                  and wall-clock runtime fits inside cryogenic hold times.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three screening gates in <code>quantum_speedup_triage.py</code> above whenever a vendor
                or research deck promises quantum advantage: Gate 1 audits dense classical input loading (QRAM &amp;
                Tang dequantization); Gate 2 checks worst-case NP / QMA hardness boundaries; and Gate 3 computes the
                Babbush et al. (2021) quadratic breakeven point <MathFormula tex="N \gg (\text{clock slowdown})^2" />{' '}
                under realistic surface-code distillation speeds.
              </p>
              <p>
                This completes the full <strong>10-chapter</strong> Quantum Computing arc—from complex amplitudes (
                <MathFormula tex="\mathbb{C}^2" />) and Dirac algebra through Bloch gates, Grover, QFT/Shor, QSVT,
                compilation &amp; ZX-Calculus, QEC Surface Codes/qLDPC, QKD nonlocality, NISQ hardware, and formal
                complexity-theoretic lower bounds!
              </p>
            </>
          ),
          terms: ['Quadratic FTQC Breakeven', 'Polynomial Method'],
          references: [
            {
              label: 'Focus beyond Quadratic Speedups for Error-Corrected Quantum Advantage',
              authors: 'Babbush, R., McClean, J. R., Newman, M., Gidney, C., Boixo, S., & Neven, H.',
              venue: 'PRX Quantum, 2(1), 010103',
              year: 2021,
            },
          ],
        },
        {
          id: 'quantum-complexity-interactive-lab',
          title: 'Interactive Lab: Polynomial Method, Forrelation, XEB & Quadratic Breakeven',
          subtitle: 'Predict–Observe–Explain (POE) Lab synthesizing query lower bounds, BQP vs. PH, RCS spoofing cliffs, and FTQC breakeven math',
          tag: 'Interactive Lab · Chapter 10',
          fragments: 0,
          takeaway:
            'Sweep degree-2T polynomials against N in Beals et al.’s lower bound, watch 1-query Forrelation interference, probe the XEB spoofing window, and compute Babbush quadratic breakeven N.',
          visual: <QuantumComplexityLowerBoundLab />,
          notes: (
            <>
              <p>
                Use the four interactive presets to stress-test every limit from Chapter 10:
              </p>
              <ul>
                <li>
                  <strong>Preset 1 (Polynomial Method):</strong> Compare <MathFormula tex="T = 3" /> vs.{' '}
                  <MathFormula tex="T = 6" /> at <MathFormula tex="N = 64" /> to watch degree-<MathFormula tex="2T" />{' '}
                  polynomial curves fight Markov’s slope ceiling.
                </li>
                <li>
                  <strong>Preset 2 (Forrelation):</strong> Inspect how a single pair of queries concentrates amplitude
                  onto <MathFormula tex="|0^n\rangle" /> whenever <MathFormula tex="g" /> correlates with the Fourier
                  transform of <MathFormula tex="f" />.
                </li>
                <li>
                  <strong>Preset 3 (RCS / XEB):</strong> Probe how noise attenuation pushes XEB fidelity toward zero
                  and opens the classical spoofing window.
                </li>
                <li>
                  <strong>Preset 4 (Quadratic Breakeven):</strong> Switch FTQC rate from <MathFormula tex="10^4" /> to{' '}
                  <MathFormula tex="10^5" /> checks/sec to see why pure <MathFormula tex="O(\sqrt{N})" /> speedups
                  still demand <MathFormula tex="N \gg 10^{10}\text{–}10^{12}" />!
                </li>
              </ul>
            </>
          ),
          terms: ['Polynomial Method', 'Forrelation (BQP ⊄ PH)', 'Linear Cross-Entropy Benchmarking (XEB)', 'Quadratic FTQC Breakeven'],
        },
        {
          id: 'check-staff-speedup-triage',
          title: 'Diagnostic Check: Staff Triage of Quantum Advantage Claims',
          subtitle: 'Predict–Observe–Explain (POE) Retrieval Check',
          tag: 'Retrieval Check · Section 10.2.2',
          fragments: 0,
          takeaway:
            'Surface-code clock penalties erase quadratic O(√N) gains unless N exceeds ~10¹²+; early FTQC wins belong to superpolynomial/structured problems like QSVT chemistry and Shor.',
          visual: (
            <CheckQuestion
              scenario="An executive asks you to prioritize one of four QPU R&D proposals for a first-generation 200-logical-qubit fault-tolerant processor running at 10⁴ Toffoli-oracle evaluations/sec (vs. 10¹⁰/sec on a classical GPU cluster):"
              prompt="Which proposal passes Staff triage for genuine early-FTQC practical advantage?"
              options={[
                {
                  id: 'a',
                  label: 'Unstructured Grover search over a 10⁹-row database (N = 10⁹)',
                  detail: 'With a 10⁶× clock slowdown, breakeven is N ≈ 10¹²; at N = 10⁹, classical finishes in 0.1 s while FTQC takes ~2.5 s (25× slower!).',
                },
                {
                  id: 'b',
                  label: 'Guaranteed worst-case polynomial-time exact solver for 1,000-variable 3-SAT via QAOA',
                  detail: 'Contradicts BBBV / conjectured NP ⊈ BQP; QAOA has no worst-case polynomial guarantee on 3-SAT.',
                },
                {
                  id: 'c',
                  label: 'Dense 10⁹ × 10⁹ SQL covariance inversion via HHL assuming zero-cost QRAM',
                  detail: 'Blocked by O(N) QRAM loading/readout traps and Tang’s SQ dequantization on low-rank data.',
                },
                {
                  id: 'd',
                  label: 'Qubitization/QSVT simulation of a 100-orbital strongly correlated transition-metal catalyst starting from a high-overlap DMRG state',
                  detail: 'Correct: compact O(N⁴) Hamiltonian requires no QRAM, 2¹⁰⁰ Hilbert space gives an exponential classical wall, and DMRG overlap satisfies QPE/QSVT witness assumptions.',
                },
              ]}
              correctId="d"
              explanation="Proposals (a)–(c) fail Staff triage: Grover on N = 10⁹ loses to a GPU by 25× under QEC clock slowdown (Babbush et al. 2021); exact poly-time 3-SAT violates NP ⊈ BQP conjectures; and SQL-loaded HHL hits QRAM/Tang barriers. Strongly correlated quantum chemistry (100 orbitals = 2¹⁰⁰ Hilbert space) with compact Hamiltonian specification and good classical initial overlap is the textbook superpolynomial FTQC target."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly all three screening rules eliminate proposals (a)–(c) in seconds: even on a billion
                items (<MathFormula tex="N = 10^9" />), a <MathFormula tex="10^6\times" /> fault-tolerant clock penalty
                makes Grover <strong>25× slower</strong> than a classical GPU cluster; worst-case exact 3-SAT collides
                with conjectured <MathFormula tex="\mathrm{NP} \not\subseteq \mathrm{BQP}" />; and SQL-loaded HHL hits
                QRAM and Tang dequantization barriers. Only strongly correlated quantum chemistry (compact{' '}
                <MathFormula tex="O(N^4)" /> Hamiltonian, <MathFormula tex="2^{100}" /> Hilbert space, DMRG warm-start)
                survives Staff triage.
              </p>
              <p>
                Congratulations on completing the full <strong>10-chapter Quantum Computing handbook</strong>! You now
                hold an unbroken first-principles chain from <MathFormula tex="z = a + bi" /> all the way to SOTA
                FTQC resource budgets, qLDPC architectures, lattice-surgery compilation, DI-QKD, and complexity lower
                bounds.
              </p>
            </>
          ),
          terms: ['Quadratic FTQC Breakeven', 'Random Circuit Sampling (RCS)', 'Peaked Quantum Circuits'],
        },
      ],
    },
  ],
};
