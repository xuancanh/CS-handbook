import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function DivisionAlgorithmSvg() {
  const buckets = [
    { r: 'r = 0', examples: '−6, −3, 0, 3, 6', color: 'var(--accent)' },
    { r: 'r = 1', examples: '−5, −2, 1, 4, 7', color: 'var(--teal)' },
    { r: 'r = 2', examples: '−7, −4, −1, 2, 5', color: 'var(--ok)' },
  ];

  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Euclidean Division Algorithm partitioning integers into remainder classes modulo 3 with 0 <= r < 3"
    >
      <rect x="10" y="10" width="800" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Euclidean Division Theorem:  ∀a ∈ ℤ, m ∈ ℤ&gt;0, ∃! (q, r) : a = q·m + r   with   0 ≤ r &lt; m
      </text>
      <text x="28" y="51" fontSize="10" fill="var(--text-muted)">
        Example modulus m = 3 partitions ℤ into exactly 3 disjoint remainder buckets (note −7 = (−3)·3 + 2, so r = 2!)
      </text>

      {buckets.map((b, idx) => {
        const x = 28 + idx * 258;
        return (
          <g key={b.r}>
            <rect
              x={x}
              y="68"
              width="244"
              height="68"
              rx="8"
              fill="var(--bg-subtle)"
              stroke={b.color}
              strokeWidth="1.6"
            />
            <text x={x + 122} y="90" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill={b.color}>
              {b.r}  (a mod 3)
            </text>
            <text x={x + 122} y="114" textAnchor="middle" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text)">
              &#123;{b.examples}, …&#125;
            </text>
          </g>
        );
      })}

      <rect x="28" y="148" width="764" height="36" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="410" y="170" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Truncated-Toward-Zero Trap (C / Java / Rust %):  −7 % 3 = −1  (because −7 = (−2)·3 + (−1)),  NOT +2!
      </text>
    </svg>
  );
}

function ModularRingZ6Svg() {
  const nodes = [
    { val: '0', x: 185, y: 58, unit: false },
    { val: '1', x: 268, y: 100, unit: true },
    { val: '2', x: 268, y: 170, unit: false },
    { val: '3', x: 185, y: 212, unit: false },
    { val: '4', x: 102, y: 170, unit: false },
    { val: '5', x: 102, y: 100, unit: true },
  ];

  return (
    <svg
      viewBox="0 0 820 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Modular arithmetic ring Z/6Z showing invertible units 1 and 5 versus zero divisors 2, 3, and 4"
    >
      {/* Left: Clock Ring */}
      <rect x="12" y="10" width="350" height="222" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="187" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Congruence Ring ℤ/6ℤ  (Clock of size 6)
      </text>

      <circle cx="185" cy="135" r="76" fill="none" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="4 3" />

      {nodes.map((n) => (
        <g key={n.val}>
          <circle
            cx={n.x}
            cy={n.y}
            r="19"
            fill={n.unit ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={n.unit ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={n.unit ? 2 : 1.5}
          />
          <text
            x={n.x}
            y={n.y + 5}
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill={n.unit ? 'var(--ok)' : 'var(--text)'}
          >
            {n.val}
          </text>
        </g>
      ))}
      <text x="185" y="139" textAnchor="middle" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        mod 6
      </text>

      {/* Right: Ring Arithmetic & Cancellation Failure */}
      <rect x="380" y="10" width="428" height="222" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="400" y="34" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Ring Laws vs. Cancellation Failure
      </text>

      <rect x="398" y="48" width="392" height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="412" y="69" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Well-Defined +, −, ×:  if a ≡ a′ and b ≡ b′ (mod m),
      </text>
      <text x="412" y="88" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--text)">
        then a + b ≡ a′ + b′  and  a·b ≡ a′·b′ (mod m) ✓
      </text>

      <rect x="398" y="110" width="392" height="56" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="412" y="131" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Division / Cancellation Trap in ℤ/6ℤ:
      </text>
      <text x="412" y="151" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--text)">
        2·1 ≡ 2·4 (mod 6)  [both = 2],  but  1 ≢ 4 (mod 6) ✗
      </text>

      <rect x="398" y="176" width="392" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="412" y="201" fontSize="10.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Green nodes &#123;1, 5&#125;: invertible units (gcd(u, 6) = 1)
      </text>
    </svg>
  );
}

function EuclideanTraceSvg() {
  const steps = [
    { a: '252', b: '105', q: '2', r: '42', eq: '252 = 2·105 + 42' },
    { a: '105', b: '42', q: '2', r: '21', eq: '105 = 2·42 + 21' },
    { a: '42', b: '21', q: '2', r: '0', eq: '42 = 2·21 + 0' },
  ];

  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Euclidean Algorithm step-by-step invariance tracing gcd(252, 105) down to gcd(21, 0) = 21"
    >
      <rect x="10" y="10" width="800" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Euclidean Algorithm Invariant:  gcd(a, b) = gcd(b, a mod b)   until   b = 0
      </text>

      {steps.map((s, idx) => {
        const y = 50 + idx * 42;
        const isLast = idx === steps.length - 1;
        return (
          <g key={s.eq}>
            <rect
              x="28"
              y={y}
              width="250"
              height="32"
              rx="6"
              fill="var(--accent-soft)"
              stroke="var(--accent)"
              strokeWidth="1.4"
            />
            <text x="153" y={y + 20} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              gcd({s.a}, {s.b})
            </text>

            <text x="304" y={y + 20} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">
              =
            </text>

            <rect
              x="330"
              y={y}
              width="240"
              height="32"
              rx="6"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text x="450" y={y + 20} textAnchor="middle" fontSize="10.8" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
              {s.eq}
            </text>

            <rect
              x="588"
              y={y}
              width="204"
              height="32"
              rx="6"
              fill={isLast ? 'var(--ok-soft)' : 'var(--teal-soft)'}
              stroke={isLast ? 'var(--ok)' : 'var(--teal)'}
              strokeWidth="1.4"
            />
            <text
              x="690"
              y={y + 20}
              textAnchor="middle"
              fontSize="10.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isLast ? 'var(--ok)' : 'var(--teal)'}
            >
              {isLast ? 'gcd(21, 0) = 21 ✓' : `next: gcd(${s.b}, ${s.r})`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const EEA_PYTHON_CODE = `def extended_gcd(a: int, b: int) -> tuple[int, int, int]:
    """Return (g, x, y) with g = gcd(a, b) and a*x + b*y = g."""
    old_r, r = a, b
    old_s, s = 1, 0
    old_t, t = 0, 1
    while r != 0:
        q = old_r // r
        old_r, r = r, old_r - q * r
        old_s, s = s, old_s - q * s
        old_t, t = t, old_t - q * t
    return old_r, old_s, old_t

def mod_inverse(a: int, m: int) -> int:
    """Return a^{-1} mod m in [0, m), or raise ValueError if gcd(a, m) != 1."""
    g, x, _ = extended_gcd(a, m)
    if g != 1:
        raise ValueError(f"{a} has no inverse mod {m} (gcd={g})")
    return x % m`;

const BINARY_GCD_C_CODE = `#include <stdint.h>

uint64_t binary_gcd(uint64_t a, uint64_t b) {
    if (a == 0) return b;
    if (b == 0) return a;
    int shift = __builtin_ctzll(a | b);  // common powers of 2
    a >>= __builtin_ctzll(a);            // make a odd
    do {
        b >>= __builtin_ctzll(b);        // make b odd
        if (a > b) { uint64_t tmp = a; a = b; b = tmp; }
        b -= a;                          // even difference; |a-b| shrinks
    } while (b != 0);
    return a << shift;
}`;

export const divisibilityBezoutEuclideanTopic: Topic = {
  id: 'divisibility-bezout-euclidean',
  number: '5.1',
  title: "Divisibility, Modular Arithmetic, Bézout's Identity & Extended Euclidean Algorithm",
  summary:
    "Master divisibility, Euclidean division vs. truncated C/Rust remainder, congruence rings Z/mZ, Lamé's O(log b) Euclidean GCD bound, Bézout's identity via Well-Ordering, Extended Euclidean Algorithm (EEA) modular inverses, and Stein's division-free Binary GCD.",
  status: 'ready',
  sections: [
    {
      id: 'divisibility-and-modular-equivalence',
      number: '5.1.1',
      title: 'Divisibility, Division Algorithm & Modular Equivalence',
      depth: 'concept',
      summary:
        'Define integer divisibility a | b, the unique Euclidean quotient–remainder invariant 0 <= r < m, congruence classes in Z/mZ, and why cancellation fails for zero divisors.',
      prerequisites: ['Chapter 2 (Direct, Contrapositive & Contradiction Proofs)'],
      terms: [
        'Divisibility (a | b)',
        'Division Algorithm',
        'Congruence Modulo m',
        'Modular Ring (Z/mZ)',
        'Zero Divisor',
      ],
      slides: [
        {
          id: 'divisibility-division-algorithm',
          title: 'Divisibility & The Euclidean Division Algorithm',
          subtitle: 'Unique quotient–remainder pairs (q, r) with 0 ≤ r < m versus truncated hardware division',
          tag: 'Concept · Section 5.1.1',
          fragments: 1,
          takeaway:
            'Every integer a splits uniquely as a = qm + r with 0 ≤ r < m; beware that C, Java, and Rust % truncate toward zero on negative dividends.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <DivisionAlgorithmSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Divisibility &amp; Linear Combinations</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For integers <MathFormula tex="a, b \in \mathbb{Z}" /> (<MathFormula tex="a \neq 0" />),{' '}
                      <MathFormula tex="a \mid b" /> means <MathFormula tex="\exists k \in \mathbb{Z},\; b = ak" />.
                      If <MathFormula tex="d \mid a" /> and <MathFormula tex="d \mid b" />, then{' '}
                      <MathFormula tex="d \mid (ax + by)" /> for all <MathFormula tex="x, y \in \mathbb{Z}" />.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Normalizing Negative Remainders in Systems Code
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In C/C++/Rust/Go, <code>(-7) % 3 == -1</code>, which breaks hash-bucket indexing{' '}
                      <code>arr[h % n]</code>! Always normalize with <code>((a % m) + m) % m</code> (or Rust{' '}
                      <code>a.rem_euclid(m)</code>).
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                The <strong>Division Algorithm</strong> is actually a theorem proved via the{' '}
                <strong>Well-Ordering Principle</strong> (Chapter 2): take the smallest non-negative element in{' '}
                <MathFormula tex="S = \{a - qm : q \in \mathbb{Z},\; a - qm \ge 0\}" />. If{' '}
                <MathFormula tex="r \ge m" />, then <MathFormula tex="r - m = a - (q + 1)m \ge 0" /> would be a
                strictly smaller element in <MathFormula tex="S" />, contradicting minimality.
              </p>
              <Callout kind="pitfall" title="Negative Hash &amp; Ring-Buffer Index Crash">
                In C, C++, Java, and Rust, integer division truncates toward zero so{' '}
                <code>a == (a / m) * m + (a % m)</code> preserves the sign of <code>a</code> on <code>%</code>. Using{' '}
                <code>key % cap</code> directly for a circular buffer or hash table causes out-of-bounds negative indexing
                when <code>key &lt; 0</code>.
              </Callout>
            </>
          ),
          terms: ['Divisibility (a | b)', 'Division Algorithm'],
          references: [
            {
              label: 'Introduction to Algorithms (Chapter 31: Number-Theoretic Algorithms)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press, 4th ed.',
              year: 2022,
            },
            {
              label: 'The Art of Computer Programming, Vol. 2: Seminumerical Algorithms',
              authors: 'Knuth, D. E.',
              venue: 'Addison-Wesley, 3rd ed.',
              year: 1997,
            },
          ],
        },
        {
          id: 'congruence-modular-ring',
          title: 'Congruence Modulo m & Modular Ring Arithmetic (ℤ/mℤ)',
          subtitle: 'Equivalence classes preserved by addition and multiplication—and where cancellation breaks',
          tag: 'Concept · Section 5.1.1',
          fragments: 2,
          takeaway:
            'Congruence mod m is an equivalence relation compatible with +, −, ×, and repeated squaring, but cancellation ac ≡ bc (mod m) ⇒ a ≡ b requires gcd(c, m) = 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ModularRingZ6Svg />
              <Fragment index={1}>
                <Callout kind="invariant" title="Equivalence &amp; Compatibility Invariant">
                  <MathFormula tex="a \equiv b \pmod{m} \iff m \mid (a - b) \iff (a \bmod m) = (b \bmod m)" />.
                  Because addition and multiplication depend only on equivalence classes, you can reduce intermediate
                  results modulo <MathFormula tex="m" /> at <em>every</em> step—preventing exponential intermediate
                  digit growth!
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title">
                    Fast Modular Exponentiation (Binary Exponentiation / Repeated Squaring)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    To compute <MathFormula tex="a^e \bmod m" /> for a 2048-bit exponent <MathFormula tex="e" />, scan
                    bits of <MathFormula tex="e" />: square <MathFormula tex="a^{2^k} \bmod m" /> at every bit and
                    multiply into the accumulator when bit <MathFormula tex="k" /> is 1. Total multiplications:{' '}
                    <MathFormula tex="O(\log e)" /> instead of <MathFormula tex="O(e)" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In <MathFormula tex="\mathbb{Z}/6\mathbb{Z}" />, notice that{' '}
                <MathFormula tex="2 \cdot 3 = 6 \equiv 0 \pmod{6}" /> even though neither 2 nor 3 is zero. Elements like
                2, 3, and 4 are <strong>zero divisors</strong> and have no multiplicative inverse modulo 6.
              </p>
              <p>
                Only elements <MathFormula tex="u" /> with Greatest Common Divisor (GCD){' '}
                <MathFormula tex="\gcd(u, 6) = 1" />—namely <MathFormula tex="\{1, 5\}" />—can be cancelled safely from
                both sides of a congruence.
              </p>
            </>
          ),
          terms: ['Congruence Modulo m', 'Modular Ring (Z/mZ)', 'Zero Divisor'],
        },
        {
          id: 'check-congruence-cancellation',
          title: 'Diagnostic Check: Modular Equivalence & Cancellation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.1',
          fragments: 0,
          takeaway:
            'Cancelling a common factor c from ca ≡ cb (mod m) actually divides the modulus by gcd(c, m): a ≡ b (mod m / gcd(c, m)).',
          visual: (
            <CheckQuestion
              scenario="Suppose 6·x ≡ 6·2 (mod 15), and someone cancels 6 from both sides to conclude x ≡ 2 (mod 15)."
              prompt="Why is x ≡ 2 (mod 15) incomplete, and what is the EXACT set of solutions in {0, …, 14}?"
              options={[
                {
                  id: 'a',
                  label: 'It is complete: 6 is nonzero mod 15 so x = 2 is the unique solution',
                  detail: 'Multiplication by any nonzero residue is injective.',
                },
                {
                  id: 'b',
                  label: 'Incomplete: gcd(6, 15) = 3, so cancelling 6 yields x ≡ 2 (mod 15/3 = 5) ⇒ x ∈ {2, 7, 12}',
                  detail: 'Dividing 6(x − 2) = 15k by 3 gives 2(x − 2) = 5k, forcing 5 | (x − 2).',
                },
                {
                  id: 'c',
                  label: 'No solutions exist because 6 has no inverse modulo 15',
                  detail: 'Non-invertible multipliers forbid any solution to linear congruences.',
                },
                {
                  id: 'd',
                  label: 'Every multiple of 3 is a solution: x ∈ {0, 3, 6, 9, 12}',
                  detail: 'Solutions always equal multiples of gcd(6, 15).',
                },
              ]}
              correctId="b"
              explanation="6x ≡ 12 (mod 15) means 15 | 6(x − 2). Dividing both 15 and 6 by gcd(6, 15) = 3 yields 5 | 2(x − 2). Since gcd(2, 5) = 1, Euclid's lemma forces 5 | (x − 2), giving x ≡ 2 (mod 5), which lifts to three distinct residues mod 15: {2, 7, 12}."
            />
          ),
          notes: (
            <p>
              Always remember the general cancellation law:{' '}
              <MathFormula tex="ca \equiv cb \pmod{m} \iff a \equiv b \pmod{m / \gcd(c, m)}" />.
            </p>
          ),
        },
      ],
    },
    {
      id: 'gcd-bezout-and-eea',
      number: '5.1.2',
      title: "Greatest Common Divisor (GCD), Bézout's Identity & Extended Euclidean Algorithm (EEA)",
      depth: 'mechanism',
      summary:
        "Prove the Euclidean Algorithm and Lamé's O(log b) Fibonacci worst-case bound, derive Bézout's Identity via Well-Ordering, and compute O(log b) modular inverses with the Extended Euclidean Algorithm (EEA).",
      prerequisites: ['Section 5.1.1 (Divisibility & Modular Equivalence)'],
      terms: [
        'Greatest Common Divisor (GCD)',
        "Lamé's Theorem",
        "Bézout's Identity",
        'Extended Euclidean Algorithm (EEA)',
        'Modular Multiplicative Inverse',
      ],
      slides: [
        {
          id: 'euclidean-gcd-and-lame',
          title: "Euclidean Algorithm & Lamé's O(log b) Complexity Bound",
          subtitle: 'Why Greatest Common Divisor (GCD) shrinks exponentially—worst case hits Fibonacci pairs',
          tag: 'Mechanism · Section 5.1.2',
          fragments: 1,
          takeaway:
            'Every 2 Euclidean steps cut the larger argument by more than half; Lamé’s Theorem proves k steps require b ≥ F_{k+1}, bounding steps by O(log b).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <EuclideanTraceSvg />
              <Fragment index={1}>
                <MetricChart
                  title="Maximum Input b Required to Force k = 20 Euclidean Division Steps"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Worst Case: Fibonacci (F₂₂, F₂₁)',
                      sublabel: 'Every quotient q = 1 (slowest possible shrinkage): b = F₂₁',
                      value: 10946,
                      displayValue: 'b = 10,946',
                      tone: 'warn',
                    },
                    {
                      label: '2-Step Halving Bound (2^{20/2})',
                      sublabel: 'Since a mod b < a/2 whenever b ≤ a/2 (or in 2 steps)',
                      value: 1024,
                      displayValue: '≥ 1,024',
                      tone: 'accent',
                    },
                    {
                      label: 'Typical Random 10⁶-Scale Pair',
                      sublabel: 'Average steps ≈ (12 ln 2 / π²) ln b ≈ 0.84 ln b (~12 steps)',
                      value: 1000000,
                      displayValue: '~12 steps for 10⁶',
                      tone: 'ok',
                    },
                  ]}
                  footnote="Lamé (1844): If gcd(a, b) takes k ≥ 1 division steps (a > b > 0), then a ≥ F_{k+2} and b ≥ F_{k+1} ≈ φ^{k+1}/√5, so k ≤ 5·digits₁₀(b) = O(log b)."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Proof of Correctness:</strong> Write <MathFormula tex="a = qb + r" />. Any common divisor{' '}
                <MathFormula tex="d" /> of <MathFormula tex="a, b" /> divides <MathFormula tex="r = a - qb" />;
                conversely, any common divisor of <MathFormula tex="b, r" /> divides <MathFormula tex="a = qb + r" />.
                Thus the set of common divisors of <MathFormula tex="(a, b)" /> equals that of <MathFormula tex="(b, r)" />,
                so their maxima coincide!
              </p>
              <p>
                <strong>Why Fibonacci is Worst-Case:</strong> To maximize steps for a given size, make every remainder as
                large as possible—meaning every quotient <MathFormula tex="q_i = 1" />. That produces{' '}
                <MathFormula tex="r_{i-1} = r_i + r_{i+1}" />, the exact Fibonacci recurrence!
              </p>
            </>
          ),
          terms: ['Greatest Common Divisor (GCD)', "Lamé's Theorem"],
          references: [
            {
              label: 'Note sur la limite du nombre des divisions dans la recherche du plus grand commun diviseur',
              authors: 'Lamé, G.',
              venue: 'Comptes Rendus de l’Académie des Sciences, 19, pp. 867–870',
              year: 1844,
            },
            {
              label: 'Introduction to Algorithms (Theorem 31.11: Lamé’s Theorem)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press, 4th ed.',
              year: 2022,
            },
          ],
        },
        {
          id: 'bezout-identity-well-ordering',
          title: "Bézout's Identity via the Well-Ordering Principle",
          subtitle: 'Why gcd(a, b) is ALWAYS an integer linear combination ax + by',
          tag: 'Mechanism · Section 5.1.2',
          fragments: 0,
          takeaway:
            'Bézout’s Identity: gcd(a, b) = min{ax + by > 0 : x, y ∈ ℤ}; consequently, ax + by = c has integer solutions iff gcd(a, b) | c.',
          visual: (
            <Derivation
              title="Proof of Bézout's Identity (a, b ∈ ℤ, not both 0)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Define positive linear combinations S',
                  tex: 'S = \\{ax + by : x, y \\in \\mathbb{Z},\\; ax + by > 0\\}',
                  note: 'Since a ≠ 0 or b ≠ 0, either |a| = a(±1) + b(0) or |b| is in S, so S is non-empty.',
                },
                {
                  label: 'Apply Well-Ordering Principle',
                  tex: 'd = \\min(S) = ax_0 + by_0 \\quad \\text{for some } x_0, y_0 \\in \\mathbb{Z}',
                  note: 'Every non-empty subset of positive integers has a least element d ≥ 1.',
                },
                {
                  label: 'Prove d divides both a and b',
                  tex: 'a = qd + r \\; (0 \\le r < d) \\implies r = a(1 - qx_0) + b(-qy_0)',
                  note: 'If r > 0 then r ∈ S with r < d, contradicting minimality of d! Hence r = 0, so d | a (and similarly d | b).',
                },
                {
                  label: 'Conclude d = gcd(a, b)',
                  tex: '\\forall c,\\; (c \\mid a \\land c \\mid b) \\implies c \\mid (ax_0 + by_0) = d \\implies d = \\gcd(a, b)',
                  note: 'Any common divisor c divides d, so c ≤ d. Thus d is both a common divisor and the greatest!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Linear Diophantine Criterion:</strong> Because <MathFormula tex="\gcd(a, b)" /> divides every
                integer of the form <MathFormula tex="ax + by" />, the equation <MathFormula tex="ax + by = c" /> has an
                integer solution <MathFormula tex="(x, y)" /> <em>if and only if</em>{' '}
                <MathFormula tex="\gcd(a, b) \mid c" />.
              </p>
              <p>
                <strong>Euclid’s Lemma Corollary:</strong> If <MathFormula tex="p" /> is prime and{' '}
                <MathFormula tex="p \mid ab" /> with <MathFormula tex="p \nmid a" />, then{' '}
                <MathFormula tex="\gcd(p, a) = 1 = px + ay" />. Multiplying by <MathFormula tex="b" /> gives{' '}
                <MathFormula tex="b = p(bx) + (ab)y" />, and since <MathFormula tex="p" /> divides both terms,{' '}
                <MathFormula tex="p \mid b" />!
              </p>
            </>
          ),
          terms: ["Bézout's Identity"],
        },
        {
          id: 'extended-euclidean-state-trace',
          title: 'Extended Euclidean Algorithm (EEA): Computing Modular Inverses',
          subtitle: 'Step-by-step forward invariant maintaining rᵢ = a·sᵢ + b·tᵢ in O(log b) time',
          tag: 'Mechanism · Section 5.1.2',
          fragments: 1,
          takeaway:
            'EEA tracks two extra coefficients (s, t) alongside each remainder r = a·s + b·t, yielding a⁻¹ mod m in O(log m) steps whenever gcd(a, m) = 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Extended Euclidean Algorithm (EEA) Trace: Computing 11⁻¹ mod 35 (a = 35, b = 11)"
                columns={['Variable', 'Value', 'Invariant r = 35·s + 11·t']}
                steps={[
                  {
                    label: 'Init',
                    summary: 'Initialize (r₀, s₀, t₀) = (35, 1, 0) and (r₁, s₁, t₁) = (11, 0, 1).',
                    state: {
                      'old_r = 35·old_s + 11·old_t': '35 = 35·(1) + 11·(0)',
                      'r = 35·s + 11·t': '11 = 35·(0) + 11·(1)',
                      'quotient q': '—',
                    },
                  },
                  {
                    label: 'q = 35 // 11 = 3',
                    summary: 'Subtract 3× row 1 from row 0: r₂ = 35 − 3·11 = 2, s₂ = 1 − 3·0 = 1, t₂ = 0 − 3·1 = −3.',
                    state: {
                      'old_r = 35·old_s + 11·old_t': '11 = 35·(0) + 11·(1)',
                      'r = 35·s + 11·t': '2 = 35·(1) + 11·(−3)',
                      'quotient q': '3',
                    },
                  },
                  {
                    label: 'q = 11 // 2 = 5',
                    summary: 'Subtract 5× row 2 from row 1: r₃ = 11 − 5·2 = 1, s₃ = 0 − 5·1 = −5, t₃ = 1 − 5·(−3) = 16.',
                    status: 'ok',
                    state: {
                      'old_r = 35·old_s + 11·old_t': '2 = 35·(1) + 11·(−3)',
                      'r = 35·s + 11·t': '1 = 35·(−5) + 11·(16)',
                      'quotient q': '5',
                    },
                  },
                  {
                    label: 'q = 2 // 1 = 2 (Halt)',
                    summary: 'Next remainder r₄ = 0, so algorithm terminates with old_r = 1, old_s = −5, old_t = 16.',
                    status: 'ok',
                    state: {
                      'old_r = 35·old_s + 11·old_t': '1 = 35·(−5) + 11·(16)',
                      'r = 35·s + 11·t': '0 (loop terminates)',
                      'quotient q': '2',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Verify &amp; Normalize Modular Inverse">
                  Since <MathFormula tex="35(-5) + 11(16) = 1" />, reducing modulo 35 eliminates{' '}
                  <MathFormula tex="35(-5)" /> and yields <MathFormula tex="11 \cdot 16 \equiv 1 \pmod{35}" />.
                  If <MathFormula tex="t" /> comes out negative, normalize with <code>(t % m + m) % m</code>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Unlike the recursive textbook version that unwinds a call stack of depth <MathFormula tex="O(\log b)" />,
              the iterative forward-updating formulation uses <MathFormula tex="O(1)" /> extra memory and only two
              parallel pairs <MathFormula tex="(s, t)" />.
            </p>
          ),
          terms: ['Extended Euclidean Algorithm (EEA)', 'Modular Multiplicative Inverse'],
        },
        {
          id: 'eea-python-walkthrough',
          title: 'Iterative Extended Euclidean Algorithm (EEA) Implementation',
          subtitle: 'Zero recursion stack, O(1) auxiliary space, O(log m) time modular inverse',
          tag: 'Mechanism · Section 5.1.2',
          fragments: 1,
          takeaway:
            'Iterative EEA maintains (old_r, old_s, old_t) and (r, s, t) simultaneously in O(1) space; mod_inverse must reject gcd(a, m) ≠ 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Iterative Extended Euclidean Algorithm &amp; Modular Inverse"
                filename="eea_modinv.py"
                language="python"
                code={EEA_PYTHON_CODE}
                steps={[
                  {
                    title: 'Initialize Bézout rows',
                    lines: [3, 4, 5],
                    tag: 'Invariant',
                    explanation:
                      'Start with a = a·1 + b·0 (old_s=1, old_t=0) and b = a·0 + b·1 (s=0, t=1). Every update preserves old_r = a·old_s + b·old_t.',
                  },
                  {
                    title: 'Quotient & synchronized row subtraction',
                    lines: [7, 8, 9, 10],
                    tag: 'Loop Body',
                    explanation:
                      'Compute integer quotient q = old_r // r, then apply the exact same (old - q * curr) linear combination to r, s, and t.',
                  },
                  {
                    title: 'Return (gcd, x, y)',
                    lines: [11],
                    tag: 'Postcondition',
                    explanation:
                      'When r reaches 0, old_r holds gcd(a, b) and (old_s, old_t) satisfy a·old_s + b·old_t = old_r.',
                  },
                  {
                    title: 'Guard invertibility & normalize',
                    lines: [15, 16, 17, 18],
                    tag: 'Inverse',
                    explanation:
                      'An inverse exists iff g == 1. Python’s % already returns [0, m) for m > 0; in C/Rust use ((x % m) + m) % m.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Silent Bug: Skipping the g == 1 Check">
                  If you ignore <code>g != 1</code> when computing <code>mod_inverse(6, 15)</code>,{' '}
                  <code>extended_gcd</code> still returns integers <code>(3, -2, 1)</code> satisfying{' '}
                  <code>6(-2) + 15(1) = 3</code>—not <code>1</code>! Returning <code>-2 % 15 = 13</code> silently
                  corrupts downstream cryptography or Chinese Remainder Theorem steps.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Note that in Python <code>-5 % 35 == 30</code> automatically, whereas in C, C++, Java, and Rust{' '}
              <code>-5 % 35 == -5</code>. Whenever porting <code>mod_inverse</code> to systems languages, always add{' '}
              <code>m</code> when negative!
            </p>
          ),
        },
        {
          id: 'check-bezout-inverse',
          title: 'Diagnostic Check: Bézout Solvability & Modular Inverse',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.2',
          fragments: 0,
          takeaway:
            'Linear Diophantine equations ax + by = c and congruences ax ≡ c (mod b) are solvable iff gcd(a, b) | c.',
          visual: (
            <CheckQuestion
              scenario="A protocol needs to solve two linear congruences modulo 28:  (I) 9·x ≡ 1 (mod 28)   and   (II) 12·y ≡ 10 (mod 28)."
              prompt="Which statement accurately describes the solutions to (I) and (II)?"
              options={[
                {
                  id: 'a',
                  label: '(I) has no solution because 28 is composite; (II) has a unique solution',
                  detail: 'Invertibility requires the modulus itself to be prime.',
                },
                {
                  id: 'b',
                  label: 'Both (I) and (II) have unique solutions modulo 28',
                  detail: 'Every nonzero linear congruence has a unique solution.',
                },
                {
                  id: 'c',
                  label: '(I) has unique solution x ≡ 25 (mod 28); (II) has 4 solutions because gcd(12, 28) = 4',
                  detail: 'Every non-coprime gcd produces gcd solutions regardless of the RHS.',
                },
                {
                  id: 'd',
                  label: '(I) has unique solution x ≡ 25 (mod 28) since 9·25 = 225 ≡ 1; (II) has ZERO solutions because gcd(12, 28) = 4 ∤ 10',
                  detail: 'gcd(9, 28) = 1 guarantees a unique inverse, whereas 4 divides 12y + 28k so 10 is unreachable.',
                },
              ]}
              correctId="d"
              explanation="For (I): gcd(9, 28) = 1, and 9·25 = 225 = 8·28 + 1 ≡ 1 (mod 28), so x ≡ 25 (mod 28) is unique. For (II): gcd(12, 28) = 4, and 4 does NOT divide 10, so 12y ≡ 10 (mod 28) has zero integer solutions!"
            />
          ),
          notes: (
            <p>
              Always check the divisibility condition <MathFormula tex="\gcd(a, m) \mid c" /> first—it decides
              existence in <MathFormula tex="O(\log m)" /> time!
            </p>
          ),
        },
      ],
    },
    {
      id: 'binary-gcd-and-hardware-internals',
      number: '5.1.3',
      title: "Binary GCD (Stein's Algorithm), Constant-Time Inverses & Overflow Internals",
      depth: 'internals',
      summary:
        'Eliminate expensive hardware integer division instructions using Stein’s Binary GCD (CTZ + shifts), handle 64-bit modular multiplication overflow, and bridge to constant-time cryptographic inversion.',
      prerequisites: ['Section 5.1.2 (Euclidean Algorithm & EEA)'],
      terms: [
        "Binary GCD (Stein's Algorithm)",
        'Count Trailing Zeros (CTZ)',
        'Constant-Time Inversion',
      ],
      slides: [
        {
          id: 'binary-gcd-stein-internals',
          title: "Internals: Stein's Binary Greatest Common Divisor (GCD) & Hardware Division",
          subtitle: 'Replacing multi-cycle Central Processing Unit (CPU) IDIV with 1-cycle Count Trailing Zeros (CTZ) & shifts',
          tag: 'Internals · Section 5.1.3',
          fragments: 1,
          takeaway:
            'Stein’s Binary GCD replaces O(log b) divisions with bit-shifts and subtractions using Count Trailing Zeros (CTZ), avoiding CPU divider stalls.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Division-Free Stein's Binary GCD in C (GCC/Clang __builtin_ctzll)"
                filename="binary_gcd.c"
                language="c"
                code={BINARY_GCD_C_CODE}
                steps={[
                  {
                    title: 'Extract common factors of 2',
                    lines: [5],
                    tag: 'Shift',
                    explanation:
                      'If both a and b are even, gcd(2a′, 2b′) = 2·gcd(a′, b′). __builtin_ctzll(a | b) compiles to a single x86 TZCNT/BSF or ARM RBIT+CLZ instruction!',
                  },
                  {
                    title: 'Strip remaining factors of 2 from a',
                    lines: [6],
                    tag: 'Parity Rule',
                    explanation:
                      'If a is even and b is odd, gcd(2a′, b) = gcd(a′, b) because 2 ∤ b. Now a is guaranteed odd for the rest of the loop.',
                  },
                  {
                    title: 'Strip 2s from b, order, and subtract',
                    lines: [8, 9, 10],
                    tag: 'Loop Invariant',
                    explanation:
                      'Make b odd, swap so a ≤ b, then replace b with b − a. Since odd − odd = even, the next iteration immediately shifts out ≥ 1 bit!',
                  },
                  {
                    title: 'Restore common power of 2',
                    lines: [12],
                    tag: 'Result',
                    explanation:
                      'When b hits 0, return a << shift. Total loop iterations ≤ log₂(a) + log₂(b) with zero DIV instructions.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Constant-Time Modular Inverse in Transport Layer Security (TLS)">
                  Classical Euclidean and Binary <code>GCD</code> both leak secret key bits through branch-misprediction
                  and iteration-count timing side channels! Production libraries like OpenSSL and BoringSSL either use{' '}
                  <strong>Fermat’s Little Theorem</strong> (<MathFormula tex="a^{p-2} \bmod p" /> via fixed-schedule
                  square-and-multiply) or Bernstein–Yang’s constant-time <code>safegcd</code> (<em>IACR TCHES</em>{' '}
                  2019), which executes a fixed number of branchless division-step iterations.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Hardware integer division (<code>DIV</code>/<code>IDIV</code>) on modern CPUs has high latency (~15–40
                cycles) and is non-pipelined on many microarchitectures, whereas <code>TZCNT</code>, shifts, and
                subtractions execute in 1–3 cycles.
              </p>
              <p>
                Also watch out for <strong>64-bit multiplication overflow</strong> when computing{' '}
                <MathFormula tex="(a \cdot b) \bmod m" /> for 64-bit <MathFormula tex="m &gt; 2^{32}" />: in C/Rust use
                128-bit intermediates (<code>__int128</code> / <code>u128</code>) or Montgomery multiplication to avoid
                silent wraparound modulo <MathFormula tex="2^{64}" /> before modulo <MathFormula tex="m" />.
              </p>
            </>
          ),
          terms: ["Binary GCD (Stein's Algorithm)", 'Count Trailing Zeros (CTZ)', 'Constant-Time Inversion'],
          references: [
            {
              label: 'Computational problems associated with Racah algebra',
              authors: 'Stein, J.',
              venue: 'Journal of Computational Physics, 1(3), pp. 397–405',
              year: 1967,
            },
            {
              label: 'Fast constant-time gcd computation and modular inversion',
              authors: 'Bernstein, D. J. & Yang, B.-Y.',
              venue: 'IACR Transactions on Cryptographic Hardware and Embedded Systems (TCHES), 2019(3), pp. 340–398',
              year: 2019,
            },
          ],
        },
        {
          id: 'check-binary-gcd-and-overflow',
          title: 'Diagnostic Check: Binary GCD Invariant & 64-bit Overflow',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.1.3',
          fragments: 0,
          takeaway:
            'Binary GCD preserves gcd because odd−odd is even (removing at least 1 bit per subtraction), while (a * b) % m in uint64_t overflows whenever a·b ≥ 2⁶⁴.',
          visual: (
            <CheckQuestion
              scenario="A systems engineer writes `(a * b) % m` in C using `uint64_t` for RSA-like modular arithmetic with a 60-bit modulus m ≈ 10¹⁸, and separately uses Stein's Binary GCD."
              prompt="Which issue occurs in `(a * b) % m` when a, b ≈ 10¹⁷ < m, and why does Binary GCD guarantee progress when both a and b are odd?"
              options={[
                {
                  id: 'a',
                  label: 'a * b ≈ 10³⁴ overflows 64 bits (truncating mod 2⁶⁴ before % m), while odd − odd in Binary GCD is always even so ≥ 1 factor of 2 is shifted out',
                  detail: 'Use (__uint128_t)a * b % m for 64-bit moduli; in Binary GCD, b − a is even and strictly smaller than max(a, b).',
                },
                {
                  id: 'b',
                  label: 'No overflow occurs because the final `% m` keeps the result under 60 bits; Binary GCD needs odd − odd to be prime',
                  detail: 'C evaluates % m lazily using arbitrary precision.',
                },
                {
                  id: 'c',
                  label: 'Overflow only happens if m is even; Binary GCD requires hardware IDIV to compute b − a',
                  detail: 'Parity of m determines 64-bit multiplication width.',
                },
                {
                  id: 'd',
                  label: 'Binary GCD runs in O(n) exponential time on odd inputs because subtracting two odd numbers gives an odd number',
                  detail: 'Odd minus odd remains odd, preventing shifts.',
                },
              ]}
              correctId="a"
              explanation="In C/Rust, (a * b) % m computes (a * b) mod 2⁶⁴ FIRST before taking % m; since 10¹⁷ × 10¹⁷ = 10³⁴ > 2⁶⁴ ≈ 1.84 × 10¹⁹, it silently corrupts the product unless widened to 128-bit (__uint128_t / u128). Meanwhile, in Stein's Binary GCD, subtracting two odd numbers always produces an even number, guaranteeing at least one right shift (halving) every iteration."
            />
          ),
          notes: (
            <p>
              64-bit wraparound before <code>% m</code> is one of the most common competitive-programming and low-level
              cryptography bugs!
            </p>
          ),
        },
      ],
    },
  ],
};
