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

function EverydayNumberTheoryPrimerSvg() {
  const symbols = [
    { sym: 'a | b', desc: 'a divides b evenly, no remainder (3 | 12)', color: 'var(--accent)' },
    { sym: 'a ≡ b (mod m)', desc: 'same remainder mod m (17 ≡ 2 mod 5)', color: 'var(--teal)' },
    { sym: 'ℤ/mℤ', desc: 'integers mod m: clock {0, 1, …, m−1}', color: 'var(--purple)' },
    { sym: 'gcd(a, b)', desc: 'largest positive common divisor (gcd(12,18)=6)', color: 'var(--text)' },
    { sym: 'a ⊥ b', desc: 'coprime: gcd(a, b) = 1 (e.g., 3 ⊥ 10)', color: 'var(--ok)' },
    { sym: 'a⁻¹ mod m', desc: 'modular inverse: a·x ≡ 1 mod m (3⁻¹≡7 mod 10)', color: 'var(--ok)' },
    { sym: 'φ(m)', desc: 'Euler totient: count of units mod m (φ(12)=4)', color: 'var(--warn)' },
  ];

  const slots = [0, 1, 2, 3, 4];

  return (
    <svg
      viewBox="0 0 820 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English primer of seven modular arithmetic symbols paired with a 5-slot ring buffer showing 17 mod 5 = 2 and -1 mod 5 = 4"
    >
      {/* Left: Symbol Primer */}
      <rect x="12" y="10" width="468" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Plain-English Symbol Primer (Read Every Symbol Aloud)
      </text>
      <text x="28" y="51" fontSize="9.8" fill="var(--text-muted)">
        Think of modulus m &gt; 0 as a wrap-around clock with slots 0, 1, …, m − 1
      </text>

      {symbols.map((item, idx) => {
        const y = 63 + idx * 26;
        return (
          <g key={item.sym}>
            <rect
              x="24"
              y={y}
              width="112"
              height="21"
              rx="5"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
            />
            <text
              x="80"
              y={y + 14.5}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={item.color}
            >
              {item.sym}
            </text>
            <text x="148" y={y + 14.5} fontSize="10" fill="var(--text-secondary)">
              {item.desc}
            </text>
          </g>
        );
      })}

      {/* Right: Concrete Ring-Buffer Motivation */}
      <rect x="494" y="10" width="314" height="244" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="651" y="34" textAnchor="middle" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        Why CS Cares: Ring Buffer (m = 5)
      </text>
      <text x="651" y="50" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Wrapping array indices around 5 slots
      </text>

      {/* 5-slot ring buffer strip */}
      {slots.map((s) => {
        const x = 516 + s * 55;
        const isPos = s === 2;
        const isNeg = s === 4;
        return (
          <g key={s}>
            <rect
              x={x}
              y="62"
              width="48"
              height="38"
              rx="6"
              fill={isPos ? 'var(--teal-soft)' : isNeg ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={isPos ? 'var(--teal)' : isNeg ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth={isPos || isNeg ? 1.8 : 1.2}
            />
            <text
              x={x + 24}
              y="81"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isPos ? 'var(--teal)' : isNeg ? 'var(--ok)' : 'var(--text)'}
            >
              [{s}]
            </text>
            <text
              x={x + 24}
              y="94"
              textAnchor="middle"
              fontSize="8.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isPos ? 'var(--teal)' : isNeg ? 'var(--ok)' : 'var(--text-faint)'}
            >
              {isPos ? '17' : isNeg ? '−1' : ''}
            </text>
          </g>
        );
      })}

      {/* Concrete division cards */}
      <rect x="510" y="112" width="282" height="38" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="651" y="128" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        17 = 3·5 + 2  ⇒  17 mod 5 = 2
      </text>
      <text x="651" y="142" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        3 full laps around the buffer, land on [2]
      </text>

      <rect x="510" y="158" width="282" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="651" y="174" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        −1 = (−1)·5 + 4  ⇒  −1 mod 5 = 4
      </text>
      <text x="651" y="188" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        1 step backward from [0] wraps to [4]
      </text>

      <rect x="510" y="204" width="282" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="651" y="220" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        C/Java/Rust: (−1) % 5 = −1 (crash!)
      </text>
      <text x="651" y="234" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Python: (−1) % 5 = 4  |  Fix: ((a%m)+m)%m
      </text>
    </svg>
  );
}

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
      <text x="28" y="34" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Euclidean Division Theorem:  ∀a ∈ ℤ, m ∈ ℤ&gt;0, ∃! (q, r) : a = q·m + r   with   0 ≤ r &lt; m
      </text>
      <text x="28" y="51" fontSize="10" fill="var(--text-muted)">
        Example modulus m = 3 partitions ℤ into 3 disjoint remainder buckets (note −7 = (−3)·3 + 2, so r = 2!)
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
      <text x="412" y="69" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Well-Defined +, −, ×: if a ≡ a′ and b ≡ b′ (mod m),
      </text>
      <text x="412" y="88" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
        then a + b ≡ a′ + b′ and a·b ≡ a′·b′ (mod m) ✓
      </text>

      <rect x="398" y="110" width="392" height="56" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="412" y="131" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Division / Cancellation Trap in ℤ/6ℤ:
      </text>
      <text x="412" y="151" fontSize="10.1" fontFamily="var(--font-mono)" fill="var(--text)">
        2·1 ≡ 2·4 (mod 6) [both = 2], but 1 ≢ 4 (mod 6) ✗
      </text>

      <rect x="398" y="176" width="392" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="412" y="201" fontSize="10.1" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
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
        'Start with everyday clock and ring-buffer wrap-around, learn every core number-theory symbol in plain English, define Euclidean division 0 <= r < m, and see why cancellation fails for zero divisors in Z/mZ.',
      prerequisites: ['Chapter 2 (Direct, Contrapositive, Contradiction & Well-Ordering Proofs)'],
      terms: [
        'Divisibility (a | b)',
        'Division Algorithm',
        'Congruence Modulo m',
        'Modular Ring (Z/mZ)',
        'Zero Divisor',
      ],
      slides: [
        {
          id: 'modular-primer-and-notation',
          title: 'Warm-Up: Clock Arithmetic, Ring Buffers & Number-Theory Notation',
          subtitle: 'Reading every symbol in this chapter aloud before touching a single proof',
          tag: 'Primer · Section 5.1.1',
          fragments: 2,
          takeaway:
            'Modular arithmetic is just wrap-around clock arithmetic: read a ≡ b (mod m) as "same remainder mod m", and remember that C/Java/Rust % keeps negative signs whereas mathematical mod always lands in {0, …, m − 1}.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <EverydayNumberTheoryPrimerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Every Symbol Has a Concrete Job</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      You already use modular arithmetic whenever you compute a 12-hour clock, wrap a circular queue
                      index, or pick a hash bucket <code>hash(key) % buckets</code>. This chapter turns that intuition
                      into the engine behind <code>RSA</code> encryption, checksums, and big-integer math.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Watch Two Tiny Symbols Closely
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      First, <code>3 | 12</code> is a <strong>yes/no claim</strong> (&quot;3 divides 12 evenly&quot;),
                      NOT the fraction <code>3/12</code>. Second, <code>a⁻¹ mod m</code> is a{' '}
                      <strong>whole number</strong>, NOT <code>1/a</code>: e.g. <code>3⁻¹ ≡ 7 (mod 10)</code> because{' '}
                      <code>3 × 7 = 21 ≡ 1 (mod 10)</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every systems engineer already lives inside modular arithmetic, even without calling it that. Imagine
                a 5-slot ring buffer holding log entries at indices <code>[0, 1, 2, 3, 4]</code>. Push 17 items into it
                and the write pointer wraps around three full times and lands on slot <code>2</code> because{' '}
                <MathFormula tex="17 = 3 \cdot 5 + 2" />. Now step <em>backward</em> 1 slot from index <code>0</code>:
                you expect to land on the last slot, <code>[4]</code>. In Python, <code>(-1) % 5</code> gives{' '}
                <code>4</code>. In C, C++, Java, or Rust, <code>(-1) % 5</code> gives <code>-1</code>—an instant
                out-of-bounds crash if you index straight into an array!
              </p>
              <p>
                Before we prove anything formal, read the seven symbols in the left box out loud once so your brain
                never stalls on notation later:
              </p>
              <ul>
                <li>
                  <MathFormula tex="a \mid b" /> says &quot;<strong>a divides b evenly</strong> with zero remainder&quot;
                  (so <MathFormula tex="3 \mid 12" /> is true, while <MathFormula tex="5 \mid 12" /> is false).
                </li>
                <li>
                  <MathFormula tex="a \equiv b \pmod{m}" /> says &quot;a and b leave the{' '}
                  <strong>same remainder</strong> when divided by m&quot;—for instance, <MathFormula tex="17 \equiv 2 \pmod{5}" />.
                </li>
                <li>
                  <MathFormula tex="\mathbb{Z}/m\mathbb{Z}" /> (pronounced &quot;Z mod m Z&quot;) is just the clock of
                  remainders <MathFormula tex="\{0, 1, \dots, m - 1\}" /> with wrap-around arithmetic.
                </li>
                <li>
                  <MathFormula tex="\gcd(a, b)" /> is the largest positive integer dividing both a and b; when it
                  equals 1, we call them <strong>coprime</strong> and write <MathFormula tex="a \perp b" />.
                </li>
                <li>
                  <MathFormula tex="a^{-1} \bmod m" /> is the integer that multiplies a back to 1 mod m, and{' '}
                  <MathFormula tex="\varphi(m)" /> (Euler&apos;s totient, pronounced &quot;fee of m&quot;) counts how
                  many numbers in <MathFormula tex="\{0, \dots, m - 1\}" /> are coprime to m. For{' '}
                  <MathFormula tex="m = 12" />, only <MathFormula tex="\{1, 5, 7, 11\}" /> qualify, so{' '}
                  <MathFormula tex="\varphi(12) = 4" />.
                </li>
              </ul>
              <p>
                Keep the right card in mind as you go forward: every fancy theorem in this chapter—from Bézout&apos;s
                Identity to RSA decryption—builds directly on these seven tiny ideas.
              </p>
            </>
          ),
          terms: ['Divisibility (a | b)', 'Congruence Modulo m', 'Modular Ring (Z/mZ)'],
        },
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
                Look at the three colored buckets in the diagram above for modulus <MathFormula tex="m = 3" />. Every
                single integer—positive, zero, <em>or negative</em>—lands in exactly one bucket. Notice{' '}
                <MathFormula tex="-7" /> sitting inside the green <code>r = 2</code> bucket, right next to{' '}
                <code>-4, -1, 2, 5</code>. Why? Because each jump between neighbors in a bucket is exactly 3, and
                Euclidean division demands a <strong>non-negative</strong> remainder{' '}
                <MathFormula tex="0 \le r < 3" />. To keep <MathFormula tex="r \ge 0" />, we round the quotient{' '}
                <em>down</em> to <MathFormula tex="q = -3" />, giving <MathFormula tex="-7 = (-3) \cdot 3 + 2" />.
              </p>
              <p>
                Why does a valid pair <MathFormula tex="(q, r)" /> always exist and why is it unique? Existence uses
                the <strong>Well-Ordering Principle</strong> (every non-empty set of non-negative integers has a
                smallest element): consider all non-negative values of the form <MathFormula tex="a - qm" />. Pick the
                smallest one and call it <MathFormula tex="r" />. If <MathFormula tex="r \ge m" />, subtracting one more
                copy of <MathFormula tex="m" /> gives <MathFormula tex="r - m = a - (q + 1)m \ge 0" />, which is strictly
                smaller—contradiction! Uniqueness is just as clean: if{' '}
                <MathFormula tex="q_1 m + r_1 = q_2 m + r_2" />, then <MathFormula tex="m \mid (r_1 - r_2)" />. Since
                both remainders lie in <MathFormula tex="[0, m)" />, their difference sits strictly between{' '}
                <MathFormula tex="-m" /> and <MathFormula tex="m" />; the only multiple of <MathFormula tex="m" /> in
                that window is 0, so <MathFormula tex="r_1 = r_2" /> and <MathFormula tex="q_1 = q_2" />.
              </p>
              <p>
                Finally, memorize the linear-combination helper rule in box 1: if <MathFormula tex="d" /> divides both{' '}
                <MathFormula tex="a" /> and <MathFormula tex="b" />, write <MathFormula tex="a = dk_1" /> and{' '}
                <MathFormula tex="b = dk_2" />, then <MathFormula tex="ax + by = d(k_1 x + k_2 y)" />—so{' '}
                <MathFormula tex="d" /> divides <em>any</em> integer combination <MathFormula tex="ax + by" />. We will
                use that exact fact to prove both the Euclidean Algorithm and Bézout&apos;s Identity in Section 5.1.2.
              </p>
              <Callout kind="pitfall" title="Negative Hash &amp; Ring-Buffer Index Crash">
                In C, C++, Java, and Rust, integer division truncates toward zero so{' '}
                <code>a == (a / m) * m + (a % m)</code> preserves the sign of <code>a</code> on <code>%</code>. That is
                why <code>(-7) % 3 == -1</code> in those languages. Always normalize with{' '}
                <code>((a % m) + m) % m</code> (or Rust&apos;s <code>a.rem_euclid(m)</code>) before indexing arrays.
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
                Trace the 6-hour clock on the left of the diagram—that is the <strong>modular ring</strong>{' '}
                <MathFormula tex="\mathbb{Z}/6\mathbb{Z}" />. Calling it a &quot;ring&quot; simply means addition,
                subtraction, and multiplication all behave just like ordinary integers: you can swap operands, regroup
                parentheses, and distribute multiplication over addition. Better yet, because{' '}
                <MathFormula tex="a \equiv a' \pmod m" /> means <MathFormula tex="a = a' + km" />, every extra multiple
                of <MathFormula tex="m" /> disappears after multiplying or adding. That lets you take{' '}
                <code>% m</code> after <em>every single step</em> instead of waiting until the end!
              </p>
              <p>
                Now see why that matters for exponents. Computing <MathFormula tex="3^{1000} \bmod 7" /> by first
                building <MathFormula tex="3^{1000}" /> creates a 478-digit monster. Using{' '}
                <strong>repeated squaring</strong> (binary exponentiation), you write <MathFormula tex="e" /> in
                binary, square your running base mod <MathFormula tex="m" /> at each bit, and only multiply into the
                answer when that bit is <code>1</code>. Even for a 2048-bit cryptographic exponent, you do at most
                ~4096 tiny modular multiplications—taking microseconds instead of outliving the universe.
              </p>
              <p>
                Where does ordinary algebra <em>break</em> on this clock? <strong>Division and cancellation!</strong>{' '}
                Look at the red card on the right: <MathFormula tex="2 \cdot 1 = 2" /> and{' '}
                <MathFormula tex="2 \cdot 4 = 8 \equiv 2 \pmod{6}" />, so <MathFormula tex="2 \cdot 1 \equiv 2 \cdot 4 \pmod{6}" />
                —yet clearly <MathFormula tex="1 \not\equiv 4 \pmod{6}" />. Even more startling:{' '}
                <MathFormula tex="2 \cdot 3 = 6 \equiv 0 \pmod{6}" />, multiplying two nonzero clock numbers to get zero!
                Such elements (<code>2, 3, 4</code> in <MathFormula tex="\mathbb{Z}/6\mathbb{Z}" />) are called{' '}
                <strong>zero divisors</strong> and can never be cancelled or inverted. Only the green nodes{' '}
                <MathFormula tex="\{1, 5\}" />—those satisfying <MathFormula tex="\gcd(u, 6) = 1" />—are invertible{' '}
                <strong>units</strong> (notice <MathFormula tex="1 \cdot 1 \equiv 1" /> and{' '}
                <MathFormula tex="5 \cdot 5 = 25 \equiv 1 \pmod 6" />).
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
              Always keep the general cancellation law handy when simplifying modular equations:{' '}
              <MathFormula tex="ca \equiv cb \pmod{m} \iff a \equiv b \pmod{m / \gcd(c, m)}" />. You only keep the
              original modulus <MathFormula tex="m" /> intact when <MathFormula tex="\gcd(c, m) = 1" />; otherwise, the
              shared factor cancels from both <MathFormula tex="c" /> and <MathFormula tex="m" />, producing{' '}
              <MathFormula tex="\gcd(c, m)" /> distinct solutions in <MathFormula tex="\{0, \dots, m - 1\}" />.
              Double-check option B mentally: <MathFormula tex="6 \cdot 2 = 12" />,{' '}
              <MathFormula tex="6 \cdot 7 = 42 = 2 \cdot 15 + 12" />, and{' '}
              <MathFormula tex="6 \cdot 12 = 72 = 4 \cdot 15 + 12" />—all three land on 12 mod 15!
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
                  footnote="Lamé (1844): If gcd(a, b) takes k ≥ 1 division steps (a > b > 0), then a ≥ F_{k+2} and b ≥ F_{k+1} ≈ φ^{k+1}/√5 (here φ ≈ 1.618 is the golden ratio, not Euler's totient), so k ≤ 5·digits₁₀(b) = O(log b)."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk down the three rows of the diagram tracing <MathFormula tex="\gcd(252, 105)" />. Instead of
                factoring 252 and 105 (which is brutally slow for 2048-bit cryptographic numbers!), Euclid repeatedly
                replaces the pair <MathFormula tex="(a, b)" /> with <MathFormula tex="(b,\; a \bmod b)" />:{' '}
                <code>252 → 105 → 42 → 21 → 0</code>. The moment the remainder hits zero, the last nonzero number
                (<code>21</code>) is guaranteed to be the GCD.
              </p>
              <p>
                <strong>Why does the GCD stay identical at every step?</strong> Write <MathFormula tex="a = qb + r" />.
                By our linear-combination rule from Section 5.1.1, any common divisor <MathFormula tex="d" /> of{' '}
                <MathFormula tex="a" /> and <MathFormula tex="b" /> also divides <MathFormula tex="r = a - qb" />, so
                it divides both <MathFormula tex="(b, r)" />. Conversely, any common divisor of <MathFormula tex="b" />{' '}
                and <MathFormula tex="r" /> divides <MathFormula tex="a = qb + r" />, so it divides both{' '}
                <MathFormula tex="(a, b)" />. Because the two pairs share the exact same set of common divisors, they
                must share the same <em>greatest</em> common divisor.
              </p>
              <p>
                <strong>Why is it so fast?</strong> Look at the chart below the diagram. In any single step{' '}
                <MathFormula tex="(a, b) \mapsto (b, a \bmod b)" />, either <MathFormula tex="b \le a/2" /> (so the
                new remainder <MathFormula tex="r &lt; b \le a/2" />), or <MathFormula tex="b &gt; a/2" /> (so{' '}
                <MathFormula tex="q = 1" /> and <MathFormula tex="r = a - b &lt; a/2" />). Either way, the remainder
                drops by more than half every two steps, guaranteeing <MathFormula tex="O(\log b)" /> time! To make the
                algorithm crawl as slowly as possible, you want every quotient <MathFormula tex="q_i = 1" />, which
                forces <MathFormula tex="r_{i-1} = r_i + r_{i+1}" />—the Fibonacci sequence (here{' '}
                <MathFormula tex="F_1 = 1, F_2 = 1, F_3 = 2, \dots, F_{21} = 10946" />, growing as the golden ratio{' '}
                <MathFormula tex="\approx 1.618^k" />, <em>not</em> Euler&apos;s totient!). Try a tiny pair like{' '}
                <MathFormula tex="\gcd(8, 5)" /> in your head: <code>(8, 5) → (5, 3) → (3, 2) → (2, 1) → (1, 0)</code>{' '}
                — four divisions, every single quotient equal to <code>1</code>, crawling backwards right down the
                Fibonacci sequence.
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
                Pause and appreciate how surprising <strong>Bézout&apos;s Identity</strong> is: for any two integers
                (not both zero), their GCD is not just some divisor sitting off to the side—it is the{' '}
                <em>smallest positive number</em> you can build by adding and subtracting copies of <MathFormula tex="a" />{' '}
                and <MathFormula tex="b" />. Try it with <MathFormula tex="a = 6, b = 10" />: every combination{' '}
                <MathFormula tex="6x + 10y" /> is even, so <MathFormula tex="S = \{2, 4, 6, 8, \dots\}" />, and the
                smallest positive element is <MathFormula tex="d = 2 = 6(2) + 10(-1) = \gcd(6, 10)" />!
              </p>
              <p>
                Walk through the 4 derivation steps with that example in mind. <strong>Step 1</strong> collects all
                strictly positive combinations <MathFormula tex="ax + by" /> into a set <MathFormula tex="S" />. Because
                at least one of <MathFormula tex="a, b" /> is nonzero, <MathFormula tex="|a|" /> or{' '}
                <MathFormula tex="|b|" /> is guaranteed to be in <MathFormula tex="S" />, so <MathFormula tex="S" /> is
                non-empty. <strong>Step 2</strong> invokes the <em>Well-Ordering Principle</em> (every non-empty set of
                positive integers has a smallest element) to pick <MathFormula tex="d = \min(S) = ax_0 + by_0" />.
              </p>
              <p>
                <strong>Step 3</strong> divides <MathFormula tex="a" /> by <MathFormula tex="d" /> using Euclidean
                division: <MathFormula tex="a = qd + r" /> with <MathFormula tex="0 \le r &lt; d" />. Substituting{' '}
                <MathFormula tex="d = ax_0 + by_0" /> rewrites the remainder <MathFormula tex="r" /> as another
                combination of <MathFormula tex="a" /> and <MathFormula tex="b" />. If <MathFormula tex="r &gt; 0" />,
                then <MathFormula tex="r" /> would belong to <MathFormula tex="S" /> while being smaller than{' '}
                <MathFormula tex="d" />—impossible! So <MathFormula tex="r = 0" />, meaning <MathFormula tex="d \mid a" />
                , and the exact same argument proves <MathFormula tex="d \mid b" />. <strong>Step 4</strong> seals the
                proof: any other common divisor <MathFormula tex="c" /> divides <MathFormula tex="ax_0 + by_0 = d" />,
                so <MathFormula tex="c \le d" />. Hence <MathFormula tex="d = \gcd(a, b)" />.
              </p>
              <p>
                Two priceless corollaries fall out immediately: (1) <MathFormula tex="ax + by = c" /> has integer
                solutions <em>if and only if</em> <MathFormula tex="\gcd(a, b) \mid c" /> (in particular, a modular
                inverse <MathFormula tex="ax + my = 1" /> exists iff <MathFormula tex="\gcd(a, m) = 1" />); and (2){' '}
                <strong>Euclid&apos;s Lemma</strong>: if prime <MathFormula tex="p \mid ab" /> and{' '}
                <MathFormula tex="p \nmid a" />, write <MathFormula tex="px + ay = 1" />, multiply by{' '}
                <MathFormula tex="b" /> to get <MathFormula tex="p(bx) + (ab)y = b" />, and conclude{' '}
                <MathFormula tex="p \mid b" />.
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
            <>
              <p>
                Bézout&apos;s proof tells us coefficients <MathFormula tex="(x, y)" /> <em>exist</em>, and the{' '}
                <strong>Extended Euclidean Algorithm (EEA)</strong> actually <em>finds</em> them in{' '}
                <MathFormula tex="O(\log b)" /> time. The secret is one simple row invariant maintained at every single
                step: each row stores a triple <MathFormula tex="(r, s, t)" /> such that{' '}
                <MathFormula tex="r = a \cdot s + b \cdot t" />.
              </p>
              <p>
                Step through the trace above for <MathFormula tex="a = 35, b = 11" /> to see the magic happen:
              </p>
              <ul>
                <li>
                  <strong>Init:</strong> We trivially know <MathFormula tex="35 = 35(1) + 11(0)" /> and{' '}
                  <MathFormula tex="11 = 35(0) + 11(1)" />. Both rows satisfy the invariant.
                </li>
                <li>
                  <strong>Step 1 (q = 3):</strong> To turn 35 and 11 into the remainder <MathFormula tex="2 = 35 - 3 \cdot 11" />,
                  subtract 3 copies of the <em>entire second row</em> from the first row. That gives{' '}
                  <MathFormula tex="s = 1 - 3(0) = 1" /> and <MathFormula tex="t = 0 - 3(1) = -3" />. Check:{' '}
                  <MathFormula tex="35(1) + 11(-3) = 35 - 33 = 2" />!
                </li>
                <li>
                  <strong>Step 2 (q = 5):</strong> Subtract 5 copies of the current row from the previous row:{' '}
                  <MathFormula tex="r = 11 - 5(2) = 1" />, <MathFormula tex="s = 0 - 5(1) = -5" />, and{' '}
                  <MathFormula tex="t = 1 - 5(-3) = 16" />. Check: <MathFormula tex="35(-5) + 11(16) = -175 + 176 = 1" />!
                </li>
                <li>
                  <strong>Step 3 (Halt):</strong> Next remainder is <MathFormula tex="2 - 2(1) = 0" />, so the loop
                  stops and reads the answer out of the <em>previous</em> row (<code>old_r = 1, old_s = -5, old_t = 16</code>).
                </li>
              </ul>
              <p>
                Because the <MathFormula tex="35(-5)" /> term is a multiple of 35, it vanishes modulo 35, leaving{' '}
                <MathFormula tex="11 \cdot 16 \equiv 1 \pmod{35}" />. Always verify by multiplying back:{' '}
                <code>11 × 16 = 176 = 5 × 35 + 1</code>! And notice what happens if the inverse coefficient comes out
                negative—say you swap roles and ask for <MathFormula tex="35^{-1} \bmod 11" />: the exact same final
                row gives <MathFormula tex="35(-5) \equiv 1 \pmod{11}" />, so simply add multiples of 11 (or run{' '}
                <code>((-5) % 11 + 11) % 11</code>) to normalize <code>-5</code> into <code>6</code> (check:{' '}
                <code>35 × 6 = 210 = 19 × 11 + 1</code>). Unlike the recursive textbook version that builds a call
                stack to back-substitute later, this forward-updating iterative loop runs in{' '}
                <MathFormula tex="O(1)" /> extra memory!
              </p>
            </>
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
            <>
              <p>
                This 18-line Python implementation translates the exact state trace from the previous slide into
                production-ready code. Notice how clean lines 3–5 are: we store just two triples—<code>(old_r, old_s, old_t)</code>{' '}
                for the previous row and <code>(r, s, t)</code> for the current row—using only 6 integer variables and{' '}
                <MathFormula tex="O(1)" /> auxiliary memory.
              </p>
              <p>
                Inside the <code>while r != 0</code> loop, line 7 computes the integer floor quotient{' '}
                <code>q = old_r // r</code>. Lines 8–10 then use Python&apos;s simultaneous tuple assignment{' '}
                <code>old_s, s = s, old_s - q * s</code>, which evaluates the entire right-hand side <em>before</em>{' '}
                updating either variable—so you never accidentally overwrite <code>old_s</code> before computing the new{' '}
                <code>s</code>! If you port this to C, Go, or Rust, remember to hold the new value in a temporary
                variable (or use a tuple swap).
              </p>
              <p>
                Now inspect <code>mod_inverse(a, m)</code> carefully. On line 15, passing <code>(a, m)</code> returns{' '}
                <code>(g, x, y)</code> with <MathFormula tex="ax + my = g" />. Line 16 checks <code>if g != 1</code>{' '}
                and refuses to return bogus garbage when <code>a</code> and <code>m</code> share a factor—a silent bug
                that breaks real-world protocols. Finally, line 18 runs <code>return x % m</code>. In Python,{' '}
                <code>-5 % 35 == 30</code> automatically lands in <MathFormula tex="[0, m)" /> for positive{' '}
                <code>m</code>; in C, C++, Java, or Rust, <code>-5 % 35 == -5</code>, so always normalize with{' '}
                <code>((x % m) + m) % m</code> (or simply add <code>m</code> if <code>x &lt; 0</code>). Calling{' '}
                <code>mod_inverse(3, 10)</code> returns <code>7</code> (since <code>3·7 = 21 ≡ 1</code>), while{' '}
                <code>mod_inverse(6, 15)</code> immediately raises <code>ValueError</code>. Fun bonus: in Python 3.8+,
                built-in <code>pow(a, -1, m)</code> executes this same EEA in fast C and runs in{' '}
                <MathFormula tex="O(\log m)" /> divisions with <MathFormula tex="O(1)" /> stack space! Notice also that
                if you pass a negative <code>a</code> into <code>mod_inverse</code>, reducing <code>a % m</code> first
                keeps every intermediate quotient non-negative and avoids edge-case sign surprises.
              </p>
            </>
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
                  label: '(I) has no solution since 28 is composite; (II) has a unique solution',
                  detail: 'Invertibility requires the modulus itself to be prime.',
                },
                {
                  id: 'b',
                  label: 'Both (I) and (II) have unique integer solutions modulo 28',
                  detail: 'Every nonzero linear congruence has a unique solution.',
                },
                {
                  id: 'c',
                  label: '(I) gives x ≡ 25 (mod 28); (II) has 4 solutions since gcd(12, 28) = 4',
                  detail: 'Every non-coprime gcd produces gcd solutions regardless of the RHS.',
                },
                {
                  id: 'd',
                  label: '(I) gives unique x ≡ 25 (mod 28); (II) has ZERO solutions since 4 ∤ 10',
                  detail: 'gcd(9, 28) = 1 guarantees a unique inverse (9·25 = 225 ≡ 1), whereas gcd(12, 28) = 4 divides 12y + 28k so 10 is unreachable.',
                },
              ]}
              correctId="d"
              explanation="For (I): gcd(9, 28) = 1, and 9·25 = 225 = 8·28 + 1 ≡ 1 (mod 28), so x ≡ 25 (mod 28) is unique. For (II): gcd(12, 28) = 4, and 4 does NOT divide 10, so 12y ≡ 10 (mod 28) has zero integer solutions!"
            />
          ),
          notes: (
            <p>
              Before spending time running EEA back-substitution, always run the fast divisibility gate first:{' '}
              <MathFormula tex="ax \equiv c \pmod m" /> has integer solutions <em>if and only if</em>{' '}
              <MathFormula tex="\gcd(a, m) \mid c" />. A common misconception in option A is assuming composite moduli
              have no inverses—remember <code>9</code> is coprime to composite <code>28 = 4 × 7</code>, so{' '}
              <MathFormula tex="9^{-1} \equiv 25 \pmod{28}" /> exists uniquely! Meanwhile in (II), every number of the
              form <MathFormula tex="12y + 28k" /> is a multiple of 4, so 10 is permanently unreachable.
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
                Hardware integer division (<code>DIV</code>/<code>IDIV</code>) is one of the slowest scalar
                instructions on modern CPUs—typically taking 15–40 cycles and blocking pipelining on many cores—while
                bit shifts, subtractions, and <strong>Count Trailing Zeros (CTZ)</strong> execute in 1–3 cycles.{' '}
                <strong>Stein&apos;s Binary GCD</strong> eliminates division completely using three tiny parity rules:
                (1) if both are even, pull out 2; (2) if only one is even, throw its factor of 2 away (since the odd
                number cannot share it); (3) if both are odd, replace the larger with their difference{' '}
                <code>b - a</code>, which is always even and therefore drops at least 1 bit on the next shift.
              </p>
              <p>
                Trace a quick hand example for <code>gcd(24, 18)</code>. In binary, <code>24 = 11000₂</code> and{' '}
                <code>18 = 10010₂</code>. Line 5 computes <code>ctz(24 | 18) = 1</code>, saving one shared factor of 2
                (<code>shift = 1</code>). Line 6 strips all trailing zeros from 24, giving <code>a = 3</code> (odd).
                Loop 1 strips the trailing zero from 18 to get <code>b = 9</code>, swaps nothing since{' '}
                <code>3 ≤ 9</code>, and computes <code>b = 9 - 3 = 6</code>. Loop 2 strips 6 down to <code>b = 3</code>{' '}
                and subtracts <code>b = 3 - 3 = 0</code>. The loop halts and returns <code>3 &lt;&lt; 1 = 6</code>—zero
                divisions executed!
              </p>
              <p>
                Two systems pitfalls to keep in your pocket: first, <strong>64-bit multiplication overflow</strong>.
                Computing <code>(a * b) % m</code> in C or Rust for 60-bit <code>m</code> wraps around{' '}
                <MathFormula tex="2^{64}" /> <em>before</em> applying <code>% m</code>; always widen to 128 bits (
                <code>__uint128_t</code> / <code>u128</code>) or use Montgomery multiplication. Second,{' '}
                <strong>timing side channels</strong>: both Euclid and Stein leak secret bits via loop counts and
                branches, which is why TLS libraries switch to fixed-schedule Fermat inversion or constant-time{' '}
                <code>safegcd</code>.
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
              scenario="A systems engineer writes (a * b) % m in C using uint64_t for RSA-like modular arithmetic with a 60-bit modulus m ≈ 10¹⁸, and separately uses Stein's Binary GCD."
              prompt="Which issue occurs in (a * b) % m when a, b ≈ 10¹⁷ < m, and why does Binary GCD guarantee progress when both a and b are odd?"
              options={[
                {
                  id: 'a',
                  label: 'a * b truncates mod 2⁶⁴ before % m; Binary GCD guarantees odd − odd is even so ≥ 1 bit shifts out',
                  detail: 'Since 10³⁴ > 2⁶⁴, widen with (__uint128_t)a * b % m; in Binary GCD, b − a is even and shrinks max(a, b).',
                },
                {
                  id: 'b',
                  label: 'Final % m prevents 64-bit overflow; Binary GCD requires odd − odd to stay prime on every step',
                  detail: 'C evaluates % m lazily using arbitrary precision.',
                },
                {
                  id: 'c',
                  label: 'Overflow occurs only when m is even; Binary GCD needs hardware IDIV to evaluate b − a',
                  detail: 'Parity of m determines 64-bit multiplication width.',
                },
                {
                  id: 'd',
                  label: 'Binary GCD takes O(n) exponential time on odd inputs because odd − odd stays odd without shifts',
                  detail: 'Odd minus odd remains odd, preventing shifts.',
                },
              ]}
              correctId="a"
              explanation="In C/Rust, (a * b) % m computes (a * b) mod 2⁶⁴ FIRST before taking % m; since 10¹⁷ × 10¹⁷ = 10³⁴ > 2⁶⁴ ≈ 1.84 × 10¹⁹, it silently corrupts the product unless widened to 128-bit (__uint128_t / u128). Meanwhile, in Stein's Binary GCD, subtracting two odd numbers always produces an even number, guaranteeing at least one right shift (halving) every iteration."
            />
          ),
          notes: (
            <p>
              Silent 64-bit wraparound before <code>% m</code> is one of the most frequent bugs in systems cryptography
              and competitive programming because both inputs <code>a</code> and <code>b</code> fit comfortably inside{' '}
              <code>uint64_t</code>—only their <em>intermediate product</em> explodes past{' '}
              <MathFormula tex="2^{64} \approx 1.84 \times 10^{19}" />. Whenever <code>m &gt; 2^32</code>, widen to
              128-bit (<code>__uint128_t</code> / <code>u128</code>) before multiplying!
            </p>
          ),
        },
      ],
    },
  ],
};
