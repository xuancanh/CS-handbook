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
import { QftShorPeriodLab } from './labs/QftShorPeriodLab';

function ShorReductionPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Hybrid classical and quantum pipeline for Shor factoring algorithm: pick random coprime a, run Quantum Order Finding for period r, check r even and a^(r/2) not congruent to -1 mod N, then compute GCD factors"
    >
      <defs>
        <marker id="shor-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="shor-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="33" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Shor’s Hybrid Factoring Pipeline: Classical Reduction + Quantum Order Finding
      </text>

      {/* Step 1: Classical Pick a & GCD */}
      <rect x="28" y="54" width="164" height="92" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="110" y="75" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        1. Classical Setup
      </text>
      <text x="110" y="95" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Pick random a ∈ [2, N−1]
      </text>
      <text x="110" y="113" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        g = gcd(a, N)
      </text>
      <text x="110" y="132" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        If g &gt; 1, done early!
      </text>

      <line x1="192" y1="100" x2="226" y2="100" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#shor-arr)" />

      {/* Step 2: Quantum Order Finding */}
      <rect x="232" y="54" width="184" height="92" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.7" />
      <text x="324" y="75" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        2. Quantum Subroutine
      </text>
      <text x="324" y="95" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        ModExp + QFT† (Q ≥ N²)
      </text>
      <text x="324" y="113" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        Find smallest r ≥ 1:
      </text>
      <text x="324" y="132" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        a^r ≡ 1 (mod N)
      </text>

      <line x1="416" y1="100" x2="450" y2="100" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#shor-arr)" />

      {/* Step 3: Classical Validity Filter */}
      <rect x="456" y="54" width="166" height="92" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="539" y="75" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        3. Classical Parity Check
      </text>
      <text x="539" y="96" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Require r even AND
      </text>
      <text x="539" y="114" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        a^(r/2) ≢ −1 (mod N)
      </text>
      <text x="539" y="133" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Fails &lt; 50% ⇒ retry new a
      </text>

      <line x1="622" y1="100" x2="656" y2="100" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#shor-arr-ok)" />

      {/* Step 4: Euclidean GCD Factor Split */}
      <rect x="662" y="54" width="130" height="92" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="727" y="75" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        4. Split N = p·q
      </text>
      <text x="727" y="96" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        p = gcd(a^(r/2)−1, N)
      </text>
      <text x="727" y="114" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        q = gcd(a^(r/2)+1, N)
      </text>
      <text x="727" y="133" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Breaks RSA in O(n³)!
      </text>

      {/* Bottom runtime bar */}
      <rect x="28" y="162" width="764" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="183" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Classical GNFS: exp(O(n^(1/3) (log n)^(2/3)))   vs.   Shor Quantum Order Finding: O(n² log n log log n) ≈ O(n³)
      </text>
    </svg>
  );
}

function ShorOrderCircuitSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Shor Quantum Order Finding circuit with t-qubit counting register, n-qubit work register initialized to |1⟩, Quantum Modular Exponentiation U_a, Inverse QFT, and Continued Fractions post-processing"
    >
      <defs>
        <marker id="sc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="14" y="10" width="792" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Quantum Order-Finding Circuit (t ≈ 2n Counting Qubits, n Work Qubits)
      </text>

      {/* Top Counting Register */}
      <rect x="28" y="56" width="102" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="79" y="74" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |0⟩⊗t
      </text>
      <text x="79" y="88" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        t ≈ 2⌈log₂ N⌉
      </text>

      <line x1="130" y1="75" x2="180" y2="75" stroke="var(--border-strong)" strokeWidth="2.2" />
      <rect x="180" y="54" width="54" height="42" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="207" y="79" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        H⊗t
      </text>
      <line x1="234" y1="75" x2="294" y2="75" stroke="var(--border-strong)" strokeWidth="2.2" />

      {/* Bottom Work Register */}
      <rect x="28" y="128" width="102" height="38" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="79" y="146" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        |0…01⟩
      </text>
      <text x="79" y="160" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        n = ⌈log₂ N⌉
      </text>
      <line x1="130" y1="147" x2="294" y2="147" stroke="var(--border-strong)" strokeWidth="2.2" />

      {/* ModExp Box */}
      <line x1="378" y1="96" x2="378" y2="124" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="378" cy="75" r="5" fill="var(--accent)" />
      <rect x="294" y="52" width="168" height="118" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="378" y="88" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Modular Exp (ModExp)
      </text>
      <text x="378" y="110" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        |x⟩|1⟩ → |x⟩|a^x mod N⟩
      </text>
      <text x="378" y="132" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        t controlled-U^(2^j) mults
      </text>
      <text x="378" y="150" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Depth: O(n³) gates
      </text>

      {/* Output wires after ModExp */}
      <line x1="462" y1="75" x2="516" y2="75" stroke="var(--border-strong)" strokeWidth="2.2" />
      <line x1="462" y1="147" x2="646" y2="147" stroke="var(--teal)" strokeWidth="2" />

      {/* QFT† Box */}
      <rect x="516" y="52" width="96" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="564" y="73" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        QFT†
      </text>
      <text x="564" y="89" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Semi-classical OK
      </text>

      <line x1="612" y1="75" x2="646" y2="75" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#sc-arr)" />

      {/* Measurement & CFE */}
      <rect x="652" y="48" width="138" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="721" y="69" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Measure y ≈ k·Q/r
      </text>
      <text x="721" y="87" textAnchor="middle" fontSize="9.2" fill="var(--ok)" fontWeight="600">
        CFE(y/Q) ⇒ period r
      </text>

      <rect x="652" y="126" width="138" height="42" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.3" />
      <text x="721" y="145" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Work: |a^x₀ mod N⟩
      </text>
      <text x="721" y="160" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        (Discard or measure)
      </text>
    </svg>
  );
}

const CFE_PYTHON_CODE = `from math import gcd

def continued_fraction_convergents(num: int, den: int):
    convergents = []
    h_prev, h_curr = 0, 1
    k_prev, k_curr = 1, 0
    while den != 0:
        q = num // den
        num, den = den, num % den
        h_prev, h_curr = h_curr, q * h_curr + h_prev
        k_prev, k_curr = k_curr, q * k_curr + k_prev
        convergents.append((h_curr, k_curr))
    return convergents

def recover_factors(y: int, Q: int, N: int, a: int):
    if y == 0:
        return None  # Zero frequency carries no period info
    for s, r in continued_fraction_convergents(y, Q):
        if r >= N:
            break
        if r % 2 == 0 and pow(a, r, N) == 1:
            half = pow(a, r // 2, N)
            if half != N - 1:  # Reject a^(r/2) == -1 (mod N)
                p = gcd(half - 1, N)
                q = gcd(half + 1, N)
                if 1 < p < N and 1 < q < N:
                    return (p, q)
    return None`;

export const shorsAlgorithmAndCryptanalysisTopic: Topic = {
  id: 'shors-algorithm-cryptanalysis',
  number: '4.2',
  title: 'Shor’s Period-Finding Algorithm & Post-Quantum Cryptanalysis',
  summary:
    'Reduce integer factorization and discrete logarithms to modular order finding, extract periods via Quantum Modular Exponentiation + QFT† + Continued Fractions, and evaluate physical fault-tolerant resource costs breaking RSA and ECDLP.',
  status: 'ready',
  sections: [
    {
      id: 'shor-order-finding',
      number: '4.2.1',
      title: 'Factoring via Order Finding, ModExp & Continued Fractions',
      depth: 'mechanism',
      summary:
        'Connect classical number theory (Euclidean GCD and Euler/Carmichael order) to Shor’s quantum circuit and Legendre’s Continued Fractions Expansion (CFE) post-processing.',
      prerequisites: ['Section 4.1.2 (QPE & Inverse QFT)', 'Modular Arithmetic'],
      terms: [
        'Greatest Common Divisor (GCD)',
        'Rivest–Shamir–Adleman (RSA)',
        'Modular Exponentiation (ModExp)',
        'Continued Fractions Expansion (CFE)',
      ],
      slides: [
        {
          id: 'factoring-to-order-reduction',
          title: 'Classical Reduction: Factoring N via Modular Order Finding',
          subtitle:
            'Why finding the period r of a^x mod N splits Rivest–Shamir–Adleman (RSA) moduli using Greatest Common Divisor (GCD)',
          tag: 'Mechanism · Number-Theoretic Reduction',
          fragments: 2,
          takeaway:
            'Finding the multiplicative order r of a random coprime a mod N turns factoring into (a^(r/2) − 1)(a^(r/2) + 1) ≡ 0 (mod N), succeeding with probability ≥ 50% per shot.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ShorReductionPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Difference of Squares Split</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When <MathFormula tex="r" /> is even, <MathFormula tex="a^r - 1 = (a^{r/2} - 1)(a^{r/2} + 1)" /> is a
                      multiple of <MathFormula tex="N" />. Because <MathFormula tex="r" /> is the <em>smallest</em>{' '}
                      exponent yielding <MathFormula tex="1 \pmod N" />, <MathFormula tex="N \nmid (a^{r/2} - 1)" />. If
                      also <MathFormula tex="a^{r/2} \not\equiv -1 \pmod N" />, <MathFormula tex="N" /> splits its prime
                      factors across the two parentheses!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Guaranteed ≥ 50% Success Probability
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      By the Chinese Remainder Theorem, for any odd composite <MathFormula tex="N" /> with{' '}
                      <MathFormula tex="k \ge 2" /> distinct prime-power factors, a uniformly random coprime{' '}
                      <MathFormula tex="a \in \mathbb{Z}_N^*" /> yields even <MathFormula tex="r" /> and{' '}
                      <MathFormula tex="a^{r/2} \not\equiv -1 \pmod N" /> with probability{' '}
                      <MathFormula tex="\ge 1 - 2^{1-k} \ge \frac{1}{2}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that Shor’s quantum computer does <strong>not</strong> factor <MathFormula tex="N" /> directly by
                trial division or brute-force search—it solves a completely different problem:{' '}
                <strong>Order Finding</strong> (the hidden subgroup problem over <MathFormula tex="\mathbb{Z}" />).
              </p>
              <Callout kind="invariant" title="Two Edge Cases Excluded Before Running Quantum Circuit">
                First, verify <MathFormula tex="N" /> is odd (if even, factor out <MathFormula tex="2" />) and not a pure
                prime power <MathFormula tex="N = p^k" /> (detectable classically in <MathFormula tex="O(\log^3 N)" />{' '}
                via integer <MathFormula tex="k" />-th roots!). Only then does <MathFormula tex="N" /> have{' '}
                <MathFormula tex="k \ge 2" /> distinct odd prime factors, guaranteeing <MathFormula tex="\ge 50\%" />{' '}
                success per random base <MathFormula tex="a" />.
              </Callout>
            </>
          ),
          terms: ['Order Finding', 'Greatest Common Divisor (GCD)', 'Rivest–Shamir–Adleman (RSA)'],
          references: [
            {
              label: 'Algorithms for Quantum Computation: Discrete Logarithms and Factoring',
              authors: 'Shor, P. W.',
              venue: 'IEEE 35th Annual Symposium on Foundations of Computer Science (FOCS), pp. 124–134',
              year: 1994,
            },
            {
              label: 'Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer',
              authors: 'Shor, P. W.',
              venue: 'SIAM Journal on Computing, 26(5), pp. 1484–1509',
              year: 1997,
            },
          ],
        },
        {
          id: 'shor-quantum-circuit-trace',
          title: 'Quantum Modular Exponentiation (ModExp) & State Evolution (N = 15, a = 7)',
          subtitle:
            'How Quantum Order Finding turns a^x mod N periodicity into QPE eigenphases s/r without knowing the eigenstates',
          tag: 'Mechanism · Quantum Circuit Trace',
          fragments: 0,
          takeaway:
            'Work-register state |1⟩ is an equal superposition of all r eigenstates |u_s⟩ of U_a|y⟩ = |ay mod N⟩—so QPE automatically samples a random harmonic s/r!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ShorOrderCircuitSvg />
              <StateTrace
                title="State Trace: Quantum Order Finding for N = 15, a = 7 (True Period r = 4, Q = 16)"
                steps={[
                  {
                    label: '1. Uniform Superposition',
                    summary: 'Initialize t = 4 counting qubits in uniform superposition alongside 4-qubit work register at |1⟩.',
                    status: 'normal',
                    state: {
                      'Counting Register': '(1/4) Σ_{x=0}^{15} |x⟩',
                      'Work Register': '|1⟩',
                      'Spectrum State': 'Flat (P = 1/16 each)',
                    },
                  },
                  {
                    label: '2. Modular Exponentiation (ModExp)',
                    summary: 'Controlled-U_a^(2^j) maps |x⟩|1⟩ → |x⟩|7^x mod 15⟩; values cycle 1, 7, 4, 13 with period r = 4.',
                    status: 'normal',
                    state: {
                      'Counting Register': 'Entangled with 7^x mod 15',
                      'Work Register': '|7^x mod 15⟩ ∈ {|1⟩,|7⟩,|4⟩,|13⟩}',
                      'Spectrum State': '4 entangled periodic branches',
                    },
                  },
                  {
                    label: '3. Periodic Comb (Work = |4⟩)',
                    summary: 'Measuring/tracing work register at |4⟩ leaves a periodic comb at x ∈ {2, 6, 10, 14} (offset x₀ = 2, spacing r = 4).',
                    status: 'normal',
                    state: {
                      'Counting Register': '(1/2)(|2⟩ + |6⟩ + |10⟩ + |14⟩)',
                      'Work Register': '|4⟩ (collapsed)',
                      'Spectrum State': 'Comb period r = 4, offset x₀ = 2',
                    },
                  },
                  {
                    label: '4. Apply Inverse QFT (QFT₁₆†)',
                    summary: 'Offset x₀ = 2 turns into harmless relative phase e^(−2πi·2y/16); Born probabilities spike 25% at y ∈ {0, 4, 8, 12}.',
                    status: 'ok',
                    state: {
                      'Counting Register': '(1/2)(|0⟩ − |4⟩ + |8⟩ − |12⟩)',
                      'Work Register': '|4⟩ (discarded)',
                      'Spectrum State': 'P(0)=P(4)=P(8)=P(12)=25% ⇒ r=4',
                    },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                There is a gorgeous duality linking Shor’s algorithm directly to <strong>QPE</strong>. Consider the
                unitary modular multiplier <MathFormula tex="U_a|y\rangle = |a y \bmod N\rangle" />. Its eigenstates are{' '}
                <MathFormula tex="|u_s\rangle = \frac{1}{\sqrt{r}} \sum_{k=0}^{r-1} e^{-2\pi i s k / r} |a^k \bmod N\rangle" />{' '}
                with exact eigenphases <MathFormula tex="\varphi_s = s/r" />!
              </p>
              <p>
                You don’t know <MathFormula tex="r" />, so you cannot prepare a single <MathFormula tex="|u_s\rangle" />
                —<em>but</em> summing them all gives{' '}
                <MathFormula tex="\frac{1}{\sqrt{r}} \sum_{s=0}^{r-1} |u_s\rangle = |1\rangle" />! Initializing the work
                register to trivial basis state <MathFormula tex="|1\rangle" /> feeds QPE an equal superposition of all{' '}
                <MathFormula tex="r" /> eigenstates simultaneously.
              </p>
            </>
          ),
          terms: ['Modular Exponentiation (ModExp)', 'Quantum Order Finding', 'Periodic Comb'],
          references: [
            {
              label: 'Circuit for Shor’s Algorithm Using 2n+3 Qubits',
              authors: 'Beauregard, S.',
              venue: 'Quantum Information & Computation, 3(2), pp. 175–185',
              year: 2003,
            },
          ],
        },
        {
          id: 'continued-fractions-python',
          title: 'Continued Fractions Expansion (CFE) & Factor Recovery',
          subtitle:
            'Extracting unknown integer denominator r from floating-point sample y/Q ≈ s/r in O(log³ N) classical time',
          tag: 'Mechanism · Classical Post-Processing',
          fragments: 0,
          takeaway:
            'Choosing Q = 2^t ≥ N² guarantees |y/Q − s/r| ≤ 1/(2Q) < 1/(2r²), so Legendre’s theorem ensures s/r is a Continued Fractions convergent of y/Q.',
          visual: (
            <CodeWalkthrough
              title="Classical Post-Processing: Continued Fractions Convergents & GCD Split"
              filename="shor_postprocess.py"
              language="python"
              code={CFE_PYTHON_CODE}
              steps={[
                {
                  title: 'Initialize Euclidean convergent recurrence',
                  lines: [3, 4, 5, 6],
                  tag: 'CFE Setup',
                  explanation:
                    'Store successive convergents h/k of y/Q using the standard matrix recurrence: (h_{-1}, h_0) = (0, 1) and (k_{-1}, k_0) = (1, 0).',
                },
                {
                  title: 'Extract partial quotients q = num // den',
                  lines: [7, 8, 9, 10, 11, 12],
                  tag: 'Euclidean Steps',
                  explanation:
                    'Each Euclidean division step yields the next continued-fraction partial quotient q and updates numerator h_curr and denominator k_curr in O(log Q) arithmetic steps.',
                },
                {
                  title: 'Filter zero outcome & bound denominators r < N',
                  lines: [16, 17, 18, 19, 20],
                  tag: 'Legendre Bound',
                  explanation:
                    'Bin y = 0 corresponds to s = 0 and reveals nothing. Because true order r < N, we iterate through convergents s/r stopping as soon as r ≥ N.',
                },
                {
                  title: 'Verify a^r ≡ 1 (mod N) & split via GCD',
                  lines: [21, 22, 23, 24, 25, 26, 27],
                  tag: 'Factor Split',
                  explanation:
                    'Even if gcd(s, r) > 1 shrinks the convergent denominator to a divisor r′ | r, pow(a, r, N) == 1 catches it immediately (or we take LCM across two shots). Reject a^(r/2) ≡ −1 (mod N) before returning (p, q).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <Callout kind="invariant" title="Why Shor Uses t ≈ 2n Counting Qubits (Q ≥ N²)">
                In general, <MathFormula tex="r" /> does not divide <MathFormula tex="Q = 2^t" />. The closest integer{' '}
                <MathFormula tex="y" /> to <MathFormula tex="Q \cdot s / r" /> satisfies{' '}
                <MathFormula tex="|y/Q - s/r| \le \frac{1}{2Q}" />. By <strong>Legendre’s Theorem</strong>, any rational{' '}
                <MathFormula tex="s/r" /> satisfying{' '}
                <MathFormula tex="\left|\frac{y}{Q} - \frac{s}{r}\right| &lt; \frac{1}{2r^2}" /> is guaranteed to be a
                convergent of the continued fraction of <MathFormula tex="y/Q" />. Since <MathFormula tex="r &lt; N" />,
                choosing <MathFormula tex="Q \ge N^2" /> ensures{' '}
                <MathFormula tex="\frac{1}{2Q} \le \frac{1}{2N^2} &lt; \frac{1}{2r^2}" />!
              </Callout>
              <p>
                What if <MathFormula tex="s" /> and <MathFormula tex="r" /> share a common factor (for example, measuring{' '}
                <MathFormula tex="y = Q/2" /> gives <MathFormula tex="1/2" /> instead of <MathFormula tex="2/4" />)? The
                convergent returns <MathFormula tex="r' = r / \gcd(s, r)" />. Taking the Least Common Multiple (LCM) of
                two independent samples recovers <MathFormula tex="r" /> with probability{' '}
                <MathFormula tex="&gt; 6/\pi^2 \approx 60.8\%" /> (since probability two integers are coprime is{' '}
                <MathFormula tex="6/\pi^2" />).
              </p>
            </>
          ),
          terms: ['Continued Fractions Expansion (CFE)', 'Legendre’s Theorem', 'Least Common Multiple (LCM)'],
          references: [
            {
              label: 'Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms',
              authors: 'Shor, P. W.',
              venue: 'SIAM Journal on Computing, 26(5), pp. 1484–1509',
              year: 1997,
            },
          ],
        },
        {
          id: 'check-shor-order-finding',
          title: 'Diagnostic Check: Continued Fractions Bound Q ≥ N² & Coprime Harmonics',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.1',
          fragments: 0,
          takeaway:
            'Q ≥ N² is mandated by Legendre’s continued-fractions uniqueness criterion |y/Q − s/r| < 1/(2r²), and common divisors gcd(s, r) > 1 are handled via LCM or retries.',
          visual: (
            <CheckQuestion
              scenario="To factor a 2048-bit RSA modulus N (n = 2048 bits), an architect proposes saving half the counting qubits by using only t = n = 2048 counting qubits (so Q = 2²⁰⁴⁸ ≈ N) instead of t = 2n = 4096 qubits (Q ≥ N²)."
              prompt="Why does shrinking Q from N² down to N break standard Continued Fractions recovery of the period r?"
              options={[
                {
                  id: 'a',
                  label: 'Rounding error 1/(2Q) exceeds Legendre’s 1/(2r²) bound for large r < N, so s/r can miss convergents',
                  detail: 'Unique recovery via continued fractions requires |y/Q − s/r| < 1/(2r²), which holds for all r < N when Q ≥ N².',
                },
                {
                  id: 'b',
                  label: 'The Inverse QFT (QFT†) circuit loses unitarity whenever counting register width t matches bit-width n',
                  detail: 'Inverse QFT is only unitary when the counting register has strictly more qubits than the work register.',
                },
                {
                  id: 'c',
                  label: 'Controlled modular exponentiation U_a^(2^j) fails to preserve periodicity whenever t is below 2n',
                  detail: 'Modular multiplications only preserve periodicity above 2n qubits.',
                },
                {
                  id: 'd',
                  label: 'Shor’s algorithm needs Q ≥ N² solely so a Grover diffuser can amplify peaks of y/Q above background',
                  detail: 'Period finding relies on amplitude amplification across N² states.',
                },
              ]}
              correctId="a"
              explanation="Standard Continued Fractions Expansion (CFE) uses Legendre’s theorem: s/r is guaranteed to be a convergent of y/Q if |y/Q − s/r| < 1/(2r²). Since r can be as large as O(N), worst-case rounding error 1/(2Q) beats 1/(2r²) across all r < N only when Q ≥ N² (t ≥ 2n). (Note: Ekerå–Håstad variants can trade extra classical lattice post-processing for smaller t, but standard single-shot CFE requires Q ≥ N².)"
            />
          ),
          notes: (
            <p>
              Note the SOTA nuance: Kitaev’s iterative phase readout (single control qubit measured and reset sequentially{' '}
              <MathFormula tex="2n" /> times, also used in Beauregard 2003 and Gidney–Ekerå 2021) achieves the same{' '}
              <MathFormula tex="2n" />-bit phase precision using only <strong>1 recycled control qubit</strong> instead
              of <MathFormula tex="2n" /> parallel counting qubits!
            </p>
          ),
        },
      ],
    },
    {
      id: 'shor-internals-pqc-sota',
      number: '4.2.2',
      title: 'Breaking ECDLP, Fault-Tolerant Resource Budgets & Post-Quantum Cryptography',
      depth: 'sota',
      summary:
        'Contrast Shor’s Abelian discrete-log circuit against Elliptic Curve Cryptography (ECDLP), inspect Gidney–Ekerå fault-tolerant qubit budgets for RSA-2048, experiment with QPE/Shor in the interactive POE lab, and trace NIST’s Post-Quantum Cryptography (PQC) migration.',
      prerequisites: ['Section 4.2.1 (Shor’s Order Finding)', 'Section 4.1.2 (QPE)'],
      terms: [
        'Elliptic Curve Discrete Logarithm Problem (ECDLP)',
        'Post-Quantum Cryptography (PQC)',
        'National Institute of Standards and Technology (NIST)',
        'Quantum Error Correction (QEC)',
      ],
      slides: [
        {
          id: 'shor-ecc-and-resource-estimates',
          title: 'Breaking ECDLP & Fault-Tolerant Shor Resource Estimates',
          subtitle:
            'Why Elliptic Curve Cryptography (ECDLP) needs fewer logical qubits than RSA-2048, and how Post-Quantum Cryptography (PQC) responds',
          tag: 'SOTA · Cryptanalysis & NIST PQC',
          fragments: 2,
          takeaway:
            'Shor breaks P-256 ECDLP with ~2,330 logical qubits vs. ~4,098+ for RSA-2048, motivating NIST’s 2024 ML-KEM, ML-DSA, and SLH-DSA standards.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Fault-Tolerant Logical Qubits Required to Break 128-Bit-Equivalent Asymmetric Schemes"
                defaultScale="linear"
                allowScaleToggle={true}
                items={[
                  {
                    label: 'P-256 ECDLP (Roetteler et al. 2017)',
                    sublabel: '~1.26 × 10¹¹ Toffoli gates (256-bit curve)',
                    value: 2330,
                    displayValue: '2,330 qubits',
                    tone: 'danger',
                  },
                  {
                    label: 'RSA-2048 (Beauregard 2n+3 baseline)',
                    sublabel: '2n + 3 logical qubits (~O(n³) Toffolis)',
                    value: 4099,
                    displayValue: '4,099 qubits',
                    tone: 'warn',
                  },
                  {
                    label: 'RSA-2048 Windowed (Gidney & Ekerå 2021)',
                    sublabel: '~20M physical qubits (d=27 surface code), 8 hrs, 2.7B Toffolis',
                    value: 6189,
                    displayValue: '6,189 logical',
                    tone: 'purple',
                  },
                  {
                    label: 'NIST PQC: ML-KEM / ML-DSA / SLH-DSA (2024)',
                    sublabel: 'No known poly-time Shor attack (lattice / hash)',
                    value: 0,
                    displayValue: 'Resistant (N/A)',
                    tone: 'ok',
                  },
                ]}
                footnote="Note: Roetteler et al. (2017) requires fewer logical qubits for P-256 ECC than RSA-2048, while Gidney & Ekerå (2021) trade extra workspace qubits for 2.7B Toffoli efficiency."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why ECC Falls Before RSA in Logical Qubits
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Classically, 256-bit Elliptic Curve Cryptography (ECC) matches 3072-bit RSA security because no
                      sub-exponential index calculus works on curves. Quantumly, Shor solves the{' '}
                      <strong>2D period-finding</strong> map{' '}
                      <MathFormula tex="(a, b) \mapsto aP + bQ" /> on <MathFormula tex="E(\mathbb{F}_p)" /> in registers
                      of width <MathFormula tex="256" /> rather than <MathFormula tex="2048" />—requiring only{' '}
                      <MathFormula tex="\sim 2{,}330" /> logical qubits!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. NIST PQC &amp; Harvest-Now, Decrypt-Later
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because Quantum Error Correction (QEC) demands <MathFormula tex="\sim 10^3\text{–}10^4" /> physical
                      qubits per logical qubit (20M physical qubits for RSA-2048 in Gidney–Ekerå 2021), adversaries
                      record encrypted traffic today to decrypt later. In August 2024, the National Institute of
                      Standards and Technology (NIST) standardized lattice-based <strong>ML-KEM</strong> (FIPS 203),{' '}
                      <strong>ML-DSA</strong> (FIPS 204), and hash-based <strong>SLH-DSA</strong> (FIPS 205).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In 2D Shor for Elliptic Curve Discrete Logarithm Problem (ECDLP), given generator{' '}
                <MathFormula tex="P" /> of order <MathFormula tex="r" /> and public key{' '}
                <MathFormula tex="Q = dP" />, the quantum circuit prepares{' '}
                <MathFormula tex="\sum_{a,b} |a\rangle |b\rangle |aP + bQ\rangle" /> and applies{' '}
                <MathFormula tex="\text{QFT}^\dagger \otimes \text{QFT}^\dagger" /> to sample pairs{' '}
                <MathFormula tex="(u, v)" /> satisfying <MathFormula tex="u + d \cdot v \equiv 0 \pmod r" />, revealing
                secret scalar <MathFormula tex="d = -u \cdot v^{-1} \bmod r" />!
              </p>
              <Callout kind="research" title="Physical vs. Logical Gap (QEC Overhead)">
                Gidney &amp; Ekerå (2021) combined Ekerå–Håstad short discrete logarithms (cutting exponent width),
                windowed modular arithmetic, and oblivious carry runways with a distance-<MathFormula tex="27" />{' '}
                surface code (<MathFormula tex="0.1\%" /> physical gate error rate) to bring RSA-2048 down to{' '}
                <strong>20 million physical qubits in 8 hours</strong>—still orders of magnitude above today’s{' '}
                <MathFormula tex="\sim 10^2\text{–}10^3" /> noisy physical qubits, yet small enough that long-lived
                secrets must migrate to Post-Quantum Cryptography (PQC) immediately.
              </Callout>
            </>
          ),
          terms: [
            'Elliptic Curve Discrete Logarithm Problem (ECDLP)',
            'Post-Quantum Cryptography (PQC)',
            'National Institute of Standards and Technology (NIST)',
            'ML-KEM',
          ],
          references: [
            {
              label: 'How to Factor 2048 Bit RSA Integers in 8 Hours Using 20 Million Noisy Qubits',
              authors: 'Gidney, C., & Ekerå, M.',
              venue: 'Quantum, 5, 433',
              year: 2021,
            },
            {
              label: 'Quantum Resource Estimates for Computing Elliptic Curve Discrete Logarithms',
              authors: 'Roetteler, M., Naehrig, M., Svore, K. M., & Lauter, K.',
              venue: 'ASIACRYPT 2017 (LNCS 10625), pp. 241–270',
              year: 2017,
            },
            {
              label: 'FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), and FIPS 205 (SLH-DSA)',
              authors: 'National Institute of Standards and Technology (NIST)',
              venue: 'U.S. Department of Commerce Standards',
              year: 2024,
            },
          ],
        },
        {
          id: 'qft-shor-period-lab',
          title: 'Interactive Lab: Step-0 Predict–Observe–Explain (POE) QPE & Shor Simulator',
          subtitle:
            'Predict first, then inspect complex QFT† phasor interference, sinc² spectral leakage, and Shor’s CFE + GCD factor recovery',
          tag: 'Interactive Lab · QPE & Shor Period Finder',
          fragments: 0,
          takeaway:
            'Inverse QFT aligns phasors constructively at eigenphases (QPE) and harmonic multiples k·Q/r (Shor), while non-dyadic phases leak via sinc² and a^(r/2) ≡ −1 triggers a base retry.',
          visual: <QftShorPeriodLab />,
          notes: (
            <>
              <p>
                Walk through all four Predict–Observe–Explain (POE) presets starting at Step 0:
              </p>
              <ol>
                <li>
                  <strong>QPE Exact (φ = 5/8):</strong> All 16 phasors align at <code>y = 10</code> (<code>1010₂</code>),
                  delivering <code>100.0%</code> probability with zero leakage.
                </li>
                <li>
                  <strong>QPE Leakage (φ = 1/3):</strong> Non-dyadic <MathFormula tex="1/3" /> splits mass across{' '}
                  <code>y = 5</code> (<code>68.4%</code>) and <code>y = 6</code> (<code>17.5%</code>) along a{' '}
                  <MathFormula tex="\text{sinc}^2" /> envelope.
                </li>
                <li>
                  <strong>Shor N=15, a=7 (r=4):</strong> Period-4 comb collapses to 4 harmonics{' '}
                  <code>{'{0, 4, 8, 12}'}</code>; measuring <code>y = 4</code> yields <code>4/16 = 1/4 ⇒ r = 4</code>{' '}
                  and splits <code>15 = 3 × 5</code> via <MathFormula tex="\gcd(48,15)=3, \gcd(50,15)=5" />.
                </li>
                <li>
                  <strong>Shor Trap a=14 (r=2):</strong> Even though <code>r = 2</code> is even,{' '}
                  <MathFormula tex="14^{2/2} \equiv -1 \pmod{15}" /> yields trivial factors <code>{'{1, 15}'}</code>,
                  demonstrating why Shor checks <MathFormula tex="a^{r/2} \not\equiv -1 \pmod N" />.
                </li>
              </ol>
            </>
          ),
          terms: ['Predict–Observe–Explain (POE)', 'Sinc² Spectral Leakage', 'Continued Fractions Expansion (CFE)'],
        },
        {
          id: 'check-shor-sota-pqc',
          title: 'Diagnostic Check: ECDLP vs. RSA Qubit Scaling & PQC Transition',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.2',
          fragments: 0,
          takeaway:
            'P-256 ECDLP needs fewer logical qubits (~2,330) than RSA-2048 (~4,098+) because curve arithmetic operates on 256-bit coordinates, motivating NIST’s lattice/hash PQC standards.',
          visual: (
            <CheckQuestion
              scenario="A security architect claims: 'Switching our TLS certificates from RSA-2048 to P-256 Elliptic Curve Cryptography (ECC) gives us quantum safety until far-future 10,000-logical-qubit machines arrive, because ECC resists index-calculus attacks and uses smaller keys.'"
              prompt="Why is this security assumption backwards against Shor’s algorithm, and what is the sanctioned Post-Quantum Cryptography (PQC) migration?"
              options={[
                {
                  id: 'a',
                  label: 'ECC is safe against Shor because elliptic curve point addition is non-reversible and cannot be embedded into a unitary oracle',
                  detail: 'Only integer multiplication can be made reversible via ancilla garbage uncomputation.',
                },
                {
                  id: 'b',
                  label: 'RSA-2048 requires fewer logical qubits than P-256 ECC (~512 vs. ~8,192), so RSA breaks first while P-256 survives longer',
                  detail: 'Elliptic curve group laws have exponential quantum circuit depth.',
                },
                {
                  id: 'c',
                  label: 'Shor solves 2D Abelian period finding on P-256 using only ~2,330 logical qubits—fewer than RSA-2048 (~4,098+)—requiring migration to NIST ML-KEM / ML-DSA / SLH-DSA',
                  detail: 'Smaller 256-bit field coordinates shrink register width; only non-Abelian/lattice/hash primitives resist Shor.',
                },
                {
                  id: 'd',
                  label: 'Doubling ECC key size to P-521 forces Shor’s algorithm into exponential O(2^(n/2)) runtime',
                  detail: 'Elliptic curve discrete logs scale exponentially on fault-tolerant quantum computers.',
                },
              ]}
              correctId="c"
              explanation="Because P-256 operates over 256-bit finite-field coordinates rather than 2048-bit integers, Roetteler et al. (2017) showed Shor’s 2D period-finding circuit breaks P-256 ECDLP with ~2,330 logical qubits—fewer than the ~4,098+ logical qubits needed for RSA-2048! Simply doubling key sizes remains polynomial O(n³) for Shor, so NIST standardized lattice-based ML-KEM (FIPS 203), ML-DSA (FIPS 204), and hash-based SLH-DSA (FIPS 205)."
            />
          ),
          notes: (
            <p>
              With Chapter 4 complete, you have seen how phase interference + QFT unlocks exponential speedups for
              structured Abelian problems—and after exploring fault-tolerant QSVT and Hamiltonian simulation in Chapter 5,
              <strong>Quantum Error Correction (QEC)</strong> (Chapter 6) reveals the decisive engineering barrier
              separating today’s noisy qubits from the ~20 million physical qubits needed for Shor at cryptographic scale.
            </p>
          ),
        },
      ],
    },
  ],
};
