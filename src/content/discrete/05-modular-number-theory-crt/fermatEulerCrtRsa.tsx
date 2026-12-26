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
import { ModularCrtNumberLab } from './labs/ModularCrtNumberLab';

function FermatPermutationSvg() {
  const inputs = [1, 2, 3, 4, 5, 6];
  const outputs = [3, 6, 2, 5, 1, 4]; // 3*x mod 7

  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Bijection x maps to 3x mod 7 permuting {1..6} to {3,6,2,5,1,4}, proving 3^6 congruent to 1 mod 7"
    >
      <defs>
        <marker id="flt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="10" y="10" width="800" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Cancellation Proof of Fermat&apos;s Little Theorem (FLT):  p = 7,  a = 3  (p ∤ a)
      </text>
      <text x="28" y="50" fontSize="10" fill="var(--text-muted)">
        Multiplying &#123;1, 2, 3, 4, 5, 6&#125; by a = 3 mod 7 is a bijection (same 6 nonzero residues in a new order!)
      </text>

      {inputs.map((x, idx) => {
        const cx = 86 + idx * 124;
        const yVal = outputs[idx];
        return (
          <g key={x}>
            <rect x={cx - 32} y="64" width="64" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
            <text x={cx} y="85" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {x}
            </text>

            <line x1={cx} y1="98" x2={cx} y2="122" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#flt-arr)" />
            <text x={cx + 22} y="114" fontSize="9.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--accent)">
              ×3
            </text>

            <rect x={cx - 32} y="126" width="64" height="32" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
            <text x={cx} y="147" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
              {yVal}
            </text>
          </g>
        );
      })}

      <rect x="28" y="168" width="764" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="410" y="185" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Multiply bottom = Multiply top: (3·1)(3·2)…(3·6) ≡ 6! (mod 7)  ⇒  3⁶·6! ≡ 6!  ⇒  3⁶ ≡ 1 (mod 7)  [gcd(6!, 7)=1]
      </text>
    </svg>
  );
}

function EulerTotientZ12Svg() {
  const units = new Set([1, 5, 7, 11]);

  return (
    <svg
      viewBox="0 0 820 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Residues of Z/12Z highlighting the phi(12) = 4 coprime units {1, 5, 7, 11}"
    >
      <rect x="10" y="10" width="800" height="164" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Euler&apos;s Totient φ(n) Counts Invertible Units in (ℤ/nℤ)× — Example n = 12 = 2² × 3
      </text>
      <text x="28" y="51" fontSize="10" fill="var(--text-muted)">
        Green boxes satisfy gcd(k, 12) = 1 (units); gray boxes share a factor of 2 or 3 with 12 (zero divisors)
      </text>

      {Array.from({ length: 12 }, (_, k) => {
        const x = 28 + k * 64.5;
        const isUnit = units.has(k);
        return (
          <g key={k}>
            <rect
              x={x}
              y="68"
              width="54"
              height="56"
              rx="7"
              fill={isUnit ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={isUnit ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth={isUnit ? 1.8 : 1.3}
            />
            <text
              x={x + 27}
              y="93"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isUnit ? 'var(--ok)' : 'var(--text-muted)'}
            >
              {k}
            </text>
            <text
              x={x + 27}
              y="112"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isUnit ? 'var(--ok)' : 'var(--text-faint)'}
            >
              {isUnit ? 'unit ✓' : k === 0 ? '÷12' : k % 2 === 0 ? '÷2' : '÷3'}
            </text>
          </g>
        );
      })}

      <rect x="28" y="136" width="764" height="28" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="410" y="154" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        φ(12) = |&#123;1, 5, 7, 11&#125;| = 4   matches   φ(2²) · φ(3) = (4 − 2) · (3 − 1) = 2 · 2 = 4 ✓
      </text>
    </svg>
  );
}

function EulerVsFermatSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Fermat's Little Theorem for prime modulus p versus Euler's Theorem for composite modulus n"
    >
      <rect x="12" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="205" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Fermat&apos;s Little Theorem (Prime p)
      </text>
      <rect x="28" y="48" width="354" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="205" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        gcd(a, p) = 1  ⇒  a^(p − 1) ≡ 1 (mod p)
      </text>
      <text x="205" y="114" textAnchor="middle" fontSize="10.4" fill="var(--text-secondary)">
        All p − 1 nonzero residues are invertible (φ(p) = p − 1).
      </text>
      <text x="205" y="136" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Example (p = 7): 2⁶ = 64 ≡ 1 (mod 7)
      </text>
      <text x="205" y="162" textAnchor="middle" fontSize="9.8" fill="var(--warn)">
        Carmichael Trap: 561 = 3·11·17 passes a⁵⁶⁰ ≡ 1 for all gcd(a,561)=1!
      </text>

      <rect x="422" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="615" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Euler&apos;s Theorem (General n ≥ 1)
      </text>
      <rect x="438" y="48" width="354" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="615" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        gcd(a, n) = 1  ⇒  a^φ(n) ≡ 1 (mod n)
      </text>
      <text x="615" y="114" textAnchor="middle" fontSize="10.4" fill="var(--text-secondary)">
        Permutes only the φ(n) coprime units (ℤ/nℤ)×.
      </text>
      <text x="615" y="136" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        Example (n = 10): φ(10) = 4  ⇒  3⁴ = 81 ≡ 1 (mod 10)
      </text>
      <text x="615" y="162" textAnchor="middle" fontSize="9.8" fill="var(--danger)">
        Fails if gcd(a, n) &gt; 1: 2^φ(10) = 2⁴ = 16 ≡ 6 ≢ 1 (mod 10)!
      </text>
    </svg>
  );
}

function CrtGridZ12Svg() {
  // x mod 3 (rows 0..2), x mod 4 (cols 0..3)
  const rows = [0, 1, 2];
  const cols = [0, 1, 2, 3];
  const lookup = (r3: number, r4: number) => {
    for (let x = 0; x < 12; x++) {
      if (x % 3 === r3 && x % 4 === r4) return x;
    }
    return -1;
  };

  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="3 by 4 bijection table showing Chinese Remainder Theorem isomorphism between Z/12Z and Z/3Z x Z/4Z"
    >
      <rect x="10" y="10" width="800" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Chinese Remainder Theorem (CRT) Ring Isomorphism:  ℤ/12ℤ  ≅  ℤ/3ℤ × ℤ/4ℤ   (gcd(3, 4) = 1)
      </text>

      {/* Column headers */}
      {cols.map((c) => (
        <text
          key={`ch-${c}`}
          x={185 + c * 92}
          y="60"
          textAnchor="middle"
          fontSize="10.8"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill="var(--accent)"
        >
          x ≡ {c} (mod 4)
        </text>
      ))}

      {/* Grid */}
      {rows.map((r) => {
        const y = 72 + r * 38;
        return (
          <g key={`row-${r}`}>
            <text x="74" y={y + 22} textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
              x ≡ {r} (mod 3)
            </text>
            {cols.map((c) => {
              const xVal = lookup(r, c);
              const cx = 145 + c * 92;
              const highlight = xVal === 11;
              return (
                <g key={`${r}-${c}`}>
                  <rect
                    x={cx}
                    y={y}
                    width="80"
                    height="30"
                    rx="6"
                    fill={highlight ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                    stroke={highlight ? 'var(--ok)' : 'var(--border-strong)'}
                    strokeWidth={highlight ? 1.8 : 1.2}
                  />
                  <text
                    x={cx + 40}
                    y={y + 19}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={highlight ? 'var(--ok)' : 'var(--text)'}
                  >
                    x = {xVal}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Right explanation box */}
      <rect x="526" y="64" width="264" height="126" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="542" y="88" fontSize="11" fontWeight="700" fill="var(--text)">
        Every pair (r₃, r₄) appears ONCE!
      </text>
      <text x="542" y="108" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        Highlight: x = 11 ↔ (2 mod 3, 3 mod 4)
      </text>
      <text x="542" y="130" fontSize="9.8" fill="var(--text-secondary)">
        Ring Homomorphism preserves +, −, ×:
      </text>
      <text x="542" y="148" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        (5 × 7) mod 12 = 35 mod 12 = 11
      </text>
      <text x="542" y="166" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        (2·1 mod 3, 1·3 mod 4) = (2, 3) ↔ 11 ✓
      </text>
    </svg>
  );
}

const GARNER_PYTHON_CODE = `def crt_garner(rems: list[int], mods: list[int]) -> int:
    """Garner's O(k^2) mixed-radix CRT for pairwise coprime moduli."""
    k = len(mods)
    x_digits = [0] * k
    for i in range(k):
        x_digits[i] = rems[i] % mods[i]
        for j in range(i):
            # inv = mods[j]^{-1} mod mods[i] (precomputed in RSA-CRT!)
            inv = pow(mods[j], -1, mods[i])
            x_digits[i] = ((x_digits[i] - x_digits[j]) * inv) % mods[i]
    # Assemble mixed-radix value x = v0 + v1*m0 + v2*m0*m1 + ...
    ans, prefix_prod = 0, 1
    for i in range(k):
        ans += x_digits[i] * prefix_prod
        prefix_prod *= mods[i]
    return ans`;

export const fermatEulerCrtRsaTopic: Topic = {
  id: 'fermat-euler-crt-rsa',
  number: '5.2',
  title: "Fermat's Little Theorem, Euler's Totient φ(n) & Chinese Remainder Theorem",
  summary:
    "Connect Fermat's Little Theorem (FLT) and Euler's Totient φ(n) to fast modular exponentiation, prove the Chinese Remainder Theorem (CRT) ring isomorphism, implement Garner's overflow-safe mixed-radix CRT, and analyze the 4× Rivest–Shamir–Adleman (RSA-CRT) decryption speedup and Bellcore fault attack.",
  status: 'ready',
  sections: [
    {
      id: 'fermat-little-and-euler-totient',
      number: '5.2.1',
      title: "Fermat's Little Theorem (FLT), Euler's Totient φ(n) & Euler's Theorem",
      depth: 'concept',
      summary:
        "Understand Fermat's Little Theorem (FLT) via residue permutation, derive Euler's Totient φ(n) for prime powers and coprime products, and apply Euler's Theorem safely for modular exponent reduction.",
      prerequisites: ['Section 5.1.2 (Bézout Identity & Modular Inverses)'],
      terms: [
        "Fermat's Little Theorem (FLT)",
        "Euler's Totient φ(n)",
        "Euler's Theorem",
        'Carmichael Number',
        'Miller–Rabin Primality Test',
        'Strong Pseudoprime',
      ],
      slides: [
        {
          id: 'fermat-little-theorem',
          title: "Fermat's Little Theorem (FLT): Residue Permutation & Prime Inversion",
          subtitle: 'Why multiplying nonzero residues mod prime p by a permutes {1, …, p − 1}',
          tag: 'Concept · Section 5.2.1',
          fragments: 1,
          takeaway:
            'If p is prime and p ∤ a, then a^(p−1) ≡ 1 (mod p); consequently a⁻¹ ≡ a^(p−2) (mod p) gives a branchless O(log p) prime inverse.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <FermatPermutationSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">1. General Form (Including p | a)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For <em>every</em> integer <MathFormula tex="a \in \mathbb{Z}" /> and prime <MathFormula tex="p" />,{' '}
                      <MathFormula tex="a^p \equiv a \pmod{p}" />. When <MathFormula tex="p \nmid a" />, cancelling{' '}
                      <MathFormula tex="a" /> yields <MathFormula tex="a^{p-1} \equiv 1 \pmod{p}" />.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Fermat Inversion Shortcut (Prime Moduli)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Since <MathFormula tex="a \cdot a^{p-2} = a^{p-1} \equiv 1 \pmod{p}" />, computing{' '}
                      <code>pow(a, p - 2, p)</code> finds <MathFormula tex="a^{-1} \bmod p" /> in{' '}
                      <MathFormula tex="O(\log p)" /> multiplications—often faster/simpler in Elliptic Curve
                      Cryptography (ECC) than Extended Euclidean Algorithm (EEA)!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Why is <MathFormula tex="x \mapsto ax \bmod p" /> injective on <MathFormula tex="\{1, \dots, p-1\}" />?
              If <MathFormula tex="ax \equiv ay \pmod p" />, then <MathFormula tex="p \mid a(x - y)" />. Since{' '}
              <MathFormula tex="p" /> is prime and <MathFormula tex="p \nmid a" />, Euclid’s Lemma forces{' '}
              <MathFormula tex="p \mid (x - y)" />, so <MathFormula tex="x = y" />. An injection from a finite set to
              itself is automatically a bijection!
            </p>
          ),
          terms: ["Fermat's Little Theorem (FLT)"],
          references: [
            {
              label: 'An Introduction to the Theory of Numbers',
              authors: 'Hardy, G. H. & Wright, E. M.',
              venue: 'Oxford University Press, 6th ed.',
              year: 2008,
            },
          ],
        },
        {
          id: 'euler-totient-multiplicativity',
          title: "Euler's Totient Function φ(n) & Multiplicativity",
          subtitle: 'Counting invertible units in (ℤ/nℤ)× via prime factorization',
          tag: 'Concept · Section 5.2.1',
          fragments: 1,
          takeaway:
            'φ(n) = n · ∏_{p|n} (1 − 1/p) counts residues coprime to n; critically, φ(p·q) = (p − 1)(q − 1) for distinct primes p, q.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <EulerTotientZ12Svg />
              <Fragment index={1}>
                <Derivation
                  title="Closed-Form Formula for Euler's Totient φ(n)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Prime power φ(p^k)',
                      tex: '\\varphi(p^k) = p^k - p^{k-1} = p^{k-1}(p - 1)',
                      note: 'Among {1, …, p^k}, only the p^{k−1} multiples of p (p, 2p, …, p^{k−1}·p) share a factor with p^k.',
                    },
                    {
                      label: 'Multiplicativity for coprime m, n',
                      tex: '\\gcd(m, n) = 1 \\implies \\varphi(mn) = \\varphi(m)\\varphi(n)',
                      note: 'By the Chinese Remainder Theorem (CRT), x ∈ (ℤ/mnℤ)× corresponds bijectively to (x mod m, x mod n) ∈ (ℤ/mℤ)× × (ℤ/nℤ)×.',
                    },
                    {
                      label: 'General product formula',
                      tex: '\\varphi(n) = n \\prod_{p \\mid n} \\left(1 - \\frac{1}{p}\\right), \\quad \\text{e.g. } \\varphi(pq) = (p - 1)(q - 1)',
                      note: 'Warning: φ is NOT multiplicative when gcd(m, n) > 1 — e.g. φ(2·2) = 2 ≠ φ(2)·φ(2) = 1!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              The special case <MathFormula tex="\varphi(pq) = (p - 1)(q - 1)" /> for distinct large primes{' '}
              <MathFormula tex="p, q" /> is the algebraic engine of Rivest–Shamir–Adleman (RSA): anyone knowing{' '}
              <MathFormula tex="p, q" /> computes <MathFormula tex="\varphi(N)" /> instantly, whereas recovering{' '}
              <MathFormula tex="\varphi(N)" /> from <MathFormula tex="N = pq" /> alone is equivalent to factoring{' '}
              <MathFormula tex="N" />!
            </p>
          ),
          terms: ["Euler's Totient φ(n)"],
        },
        {
          id: 'eulers-theorem-and-carmichael',
          title: "Euler's Theorem, Exponent Reduction & Carmichael Numbers",
          subtitle: 'Generalizing Fermat’s Little Theorem to composite moduli—and two classic traps',
          tag: 'Concept · Section 5.2.1',
          fragments: 1,
          takeaway:
            'Whenever gcd(a, n) = 1, a^φ(n) ≡ 1 (mod n), so exponents reduce modulo φ(n) (NOT modulo n); if gcd(a, n) > 1, Euler’s Theorem does NOT apply.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <EulerVsFermatSvg />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Two Classic Modular Exponentiation Traps">
                  <strong>Trap 1 (Wrong Modulus on Exponent):</strong> For <MathFormula tex="3^{13} \bmod 10" />, reducing
                  13 mod 10 gives <MathFormula tex="3^3 = 27 \equiv 7" /> (WRONG!). You MUST reduce the exponent modulo{' '}
                  <MathFormula tex="\varphi(10) = 4" />: <MathFormula tex="13 \bmod 4 = 1 \implies 3^1 \equiv 3 \pmod{10}" />
                  .<br />
                  <strong>Trap 2 (Non-Coprime Base):</strong> <MathFormula tex="2^{\varphi(10)} = 2^4 = 16 \equiv 6 \not\equiv 1 \pmod{10}" />{' '}
                  because <MathFormula tex="\gcd(2, 10) = 2 \neq 1" />.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Proof of Euler’s Theorem:</strong> Let <MathFormula tex="U = \{u_1, \dots, u_{\varphi(n)}\}" /> be
                the <MathFormula tex="\varphi(n)" /> units modulo <MathFormula tex="n" />. Since{' '}
                <MathFormula tex="\gcd(a, n) = 1" />, multiplying <MathFormula tex="U" /> by <MathFormula tex="a" />{' '}
                permutes <MathFormula tex="U" />. Cancelling <MathFormula tex="\prod u_i" /> (which is itself a unit!)
                yields <MathFormula tex="a^{\varphi(n)} \equiv 1 \pmod n" />.
              </p>
              <p>
                <strong>Carmichael Numbers:</strong> Composite numbers like <MathFormula tex="561 = 3 \cdot 11 \cdot 17" />{' '}
                satisfy <MathFormula tex="a^{560} \equiv 1 \pmod{561}" /> for <em>every</em> coprime{' '}
                <MathFormula tex="a" /> (because <MathFormula tex="(p-1) \mid (561 - 1)" /> for each prime factor{' '}
                <MathFormula tex="p \in \{3, 11, 17\}" />), fooling naive Fermat primality tests and motivating
                Miller–Rabin!
              </p>
            </>
          ),
          terms: ["Euler's Theorem", 'Carmichael Number'],
        },
        {
          id: 'miller-rabin-primality-testing',
          title: 'Miller–Rabin Primality Testing: Non-Trivial Square Roots of 1',
          subtitle: 'Defeating Carmichael composites via repeated-squaring witness chains and the 1/4 error bound',
          tag: 'Mechanism · Section 5.2.1',
          fragments: 1,
          takeaway:
            'Write n − 1 = 2^s d (d odd); any base a failing a^d ≡ 1 and a^(2^r d) ≡ −1 (mod n) for all 0 ≤ r < s is a composite witness—catching ≥ 3/4 of bases per round.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Miller–Rabin Witness Test &amp; Non-Trivial √1 on Carmichael n = 561"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Factor Powers of 2 Out of n − 1',
                    tex: String.raw`n - 1 = 2^s d \quad (d \text{ odd}); \quad \text{e.g. } 560 = 2^4 \cdot 35 \implies s = 4,\; d = 35`,
                    note: 'For base a ∈ {2, …, n − 2}, compute x = a^d mod n and square up to s − 1 times.',
                  },
                  {
                    label: '2. Prime Invariant (Only ±1 Square to 1)',
                    tex: String.raw`p \text{ odd prime} \land x^2 \equiv 1 \pmod{p} \implies p \mid (x - 1)(x + 1) \implies x \equiv \pm 1 \pmod{p}`,
                    note: 'Therefore, if a^(n−1) ≡ 1 (mod p), the chain a^d, a^(2d), …, a^(2^(s−1)d) must start at 1 or hit −1 before 1.',
                  },
                  {
                    label: '3. Catch Carmichael 561 = 3·11·17 with Base a = 2',
                    tex: String.raw`2^{35} \equiv 263,\; 2^{70} \equiv 166,\; 2^{140} \equiv 67,\; 2^{280} \equiv 1 \pmod{561}`,
                    note: 'Fermat passes (2^560 ≡ 1), yet 67² ≡ 1 (mod 561) with 67 ≢ ±1! Moreover, gcd(67 − 1, 561) = 33 factors 561.',
                  },
                  {
                    label: '4. Rabin’s Unconditional ≤ 1/4 Error Bound',
                    tex: String.raw`\Pr_{a \leftarrow \{1,\dots,n-1\}}[\text{strong liar}] \le \frac{1}{4} \implies \Pr[\text{false prime after } k \text{ rounds}] \le 4^{-k}`,
                    note: 'For every odd composite n > 9, at least 3/4 of bases are Miller–Rabin witnesses; k = 64 rounds bounds error by 2^(−128).',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Production Primality Screening: OpenSSL &amp; Deterministic 64-Bit Bases">
                  During Rivest–Shamir–Adleman (RSA) key generation, OpenSSL (<code>BN_is_prime_ex</code>) first filters
                  candidates by trial division against small primes, then runs Miller–Rabin rounds (64 random bases for
                  2048-bit primes). For 64-bit integers (<MathFormula tex="n &lt; 2^{64}" />), testing just the 7
                  deterministic bases{' '}
                  <code>&#123;2, 325, 9375, 28178, 450775, 9780504, 1795265022&#125;</code> has zero false positives!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Unlike Fermat’s test, <strong>there are no Carmichael equivalents for Miller–Rabin</strong>: every odd
                composite <MathFormula tex="n &gt; 9" /> has at most <MathFormula tex="\varphi(n)/4" /> strong liars
                (Rabin 1980). Gary Miller (1976) first proved a deterministic polynomial-time bound conditional on the
                Generalized Riemann Hypothesis (GRH), and Michael Rabin (1980) turned it into the unconditional
                randomized test used across modern cryptography.
              </p>
            </>
          ),
          terms: ['Miller–Rabin Primality Test', 'Strong Pseudoprime'],
          references: [
            {
              label: 'Riemann’s Hypothesis and Tests for Primality',
              authors: 'Miller, G. L.',
              venue: 'Journal of Computer and System Sciences, 13(3), pp. 300–317',
              year: 1976,
            },
            {
              label: 'Probabilistic Algorithm for Testing Primality',
              authors: 'Rabin, M. O.',
              venue: 'Journal of Number Theory, 12(1), pp. 128–138',
              year: 1980,
            },
          ],
        },
        {
          id: 'check-flt-euler-totient',
          title: "Diagnostic Check: Euler's Totient & Exponent Reduction",
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.1',
          fragments: 0,
          takeaway:
            'Compute φ(n) = n · ∏(1 − 1/p) first, verify gcd(a, n) = 1, and reduce the exponent modulo φ(n).',
          visual: (
            <CheckQuestion
              scenario="You need the last two decimal digits (modulo 100) of 7^2025. Note that 100 = 2² × 5² and gcd(7, 100) = 1."
              prompt="What is φ(100), and what is 7^2025 mod 100?"
              options={[
                {
                  id: 'a',
                  label: 'φ(100) = 40, and 7^2025 ≡ 7^(2025 mod 100) = 7^25 ≡ 7 (mod 100)',
                  detail: 'Exponents reduce modulo n = 100 whenever n is composite.',
                },
                {
                  id: 'b',
                  label: 'φ(100) = 99 by Fermat’s Little Theorem, giving 7^45 mod 100',
                  detail: 'Fermat applies directly with p − 1 = 99.',
                },
                {
                  id: 'c',
                  label: 'φ(100) = 40, and 7^2025 ≡ 7^(2025 mod 40) = 7^25 ≡ 7 (mod 100)',
                  detail: 'φ(4)·φ(25) = 2·20 = 40; even better, 7⁴ = 2401 ≡ 1 (mod 100) gives 7²⁵ = (7⁴)⁶·7 ≡ 7!',
                },
                {
                  id: 'd',
                  label: 'Euler’s Theorem does not apply because 100 is not square-free',
                  detail: 'Square factors p² invalidate a^φ(n) ≡ 1.',
                },
              ]}
              correctId="c"
              explanation="Since 100 = 4 × 25 with gcd(4, 25) = 1, φ(100) = φ(2²)·φ(5²) = 2 · 20 = 40. Euler's Theorem guarantees 7⁴⁰ ≡ 1 (mod 100) (and in fact 7⁴ = 2401 ≡ 1 mod 100, so the order is 4, which divides 40). Thus 7^2025 ≡ 7^(2025 mod 40) = 7^25 = (7⁴)⁶ · 7¹ ≡ 1⁶ · 7 = 7 (mod 100)!"
            />
          ),
          notes: (
            <p>
              Notice how <MathFormula tex="7^4 = 2401 \equiv 1 \pmod{100}" /> has multiplicative order 4, which divides{' '}
              <MathFormula tex="\varphi(100) = 40" /> (Carmichael’s <MathFormula tex="\lambda(100) = \text{lcm}(2, 20) = 20" />).
            </p>
          ),
        },
      ],
    },
    {
      id: 'chinese-remainder-theorem-garner',
      number: '5.2.2',
      title: 'The Chinese Remainder Theorem (CRT) & Garner Reconstruction',
      depth: 'mechanism',
      summary:
        'Prove the Chinese Remainder Theorem (CRT) bijection, compute explicit solutions via orthogonal Lagrange basis terms, and prevent integer overflow using Garner’s mixed-radix algorithm.',
      prerequisites: ['Section 5.1.2 (Extended Euclidean Algorithm)'],
      terms: [
        'Chinese Remainder Theorem (CRT)',
        'Ring Isomorphism',
        "Garner's Algorithm",
      ],
      slides: [
        {
          id: 'crt-statement-and-bijection',
          title: 'Chinese Remainder Theorem (CRT): Ring Isomorphism',
          subtitle: 'Pairwise coprime moduli split arithmetic in ℤ/Mℤ into k independent parallel channels',
          tag: 'Mechanism · Section 5.2.2',
          fragments: 1,
          takeaway:
            'If gcd(mᵢ, mⱼ) = 1 for all i ≠ j and M = ∏ mᵢ, then x ↦ (x mod m₁, …, x mod m_k) is a bijection ℤ/Mℤ ↔ ∏ ℤ/mᵢℤ preserving + and ×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CrtGridZ12Svg />
              <Fragment index={1}>
                <Callout kind="invariant" title="Pairwise Coprimality Requirement (Non-Coprime Test)">
                  CRT requires <strong>pairwise</strong> coprime moduli (<MathFormula tex="\gcd(m_i, m_j) = 1" />). For
                  example, <MathFormula tex="x \equiv 1 \pmod{4}" /> and <MathFormula tex="x \equiv 2 \pmod{6}" /> has{' '}
                  <strong>zero solutions</strong> because <MathFormula tex="x" /> would have to be both odd and even!
                  In general, a 2-congruence system has a solution iff{' '}
                  <MathFormula tex="\gcd(m_1, m_2) \mid (a_1 - a_2)" /> (unique modulo{' '}
                  <MathFormula tex="\text{lcm}(m_1, m_2)" />).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Uniqueness Proof (1 line):</strong> Suppose both <MathFormula tex="x" /> and{' '}
                <MathFormula tex="x'" /> satisfy <MathFormula tex="x \equiv x' \equiv a_i \pmod{m_i}" /> for every{' '}
                <MathFormula tex="i" />. Then <MathFormula tex="m_i \mid (x - x')" /> for all <MathFormula tex="i" />.
                Because the <MathFormula tex="m_i" /> are pairwise coprime, their product{' '}
                <MathFormula tex="M = \prod m_i" /> divides <MathFormula tex="x - x'" />, so{' '}
                <MathFormula tex="x \equiv x' \pmod M" />!
              </p>
              <p>
                Because both <MathFormula tex="\mathbb{Z}/M\mathbb{Z}" /> and{' '}
                <MathFormula tex="\prod \mathbb{Z}/m_i\mathbb{Z}" /> have exact size <MathFormula tex="M" />,
                injectivity automatically guarantees surjectivity (existence) by the Pigeonhole Principle!
              </p>
            </>
          ),
          terms: ['Chinese Remainder Theorem (CRT)', 'Ring Isomorphism'],
          references: [
            {
              label: 'Introduction to Algorithms (Chapter 31.5: The Chinese Remainder Theorem)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press, 4th ed.',
              year: 2022,
            },
            {
              label: 'Disquisitiones Arithmeticae',
              authors: 'Gauss, C. F.',
              venue: 'Leipzig (English trans. Yale University Press, 1966)',
              year: 1801,
            },
          ],
        },
        {
          id: 'crt-constructive-formula',
          title: 'Constructive Chinese Remainder Theorem (CRT) Basis Formula',
          subtitle: 'Building orthogonal indicator elements eᵢ ≡ δᵢⱼ (mod mⱼ) via Extended Euclidean Algorithm (EEA)',
          tag: 'Mechanism · Section 5.2.2',
          fragments: 0,
          takeaway:
            'Set Mᵢ = M/mᵢ and yᵢ = Mᵢ⁻¹ mod mᵢ via EEA; then eᵢ = Mᵢ·yᵢ satisfies eᵢ ≡ 1 (mod mᵢ) and 0 (mod mⱼ≠ᵢ), so x ≡ Σ aᵢ·eᵢ (mod M).',
          visual: (
            <Derivation
              title="Constructive CRT Example: x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Compute total modulus M and cofactors Mᵢ',
                  tex: 'M = 3 \\cdot 5 \\cdot 7 = 105, \\quad M_1 = 35,\\; M_2 = 21,\\; M_3 = 15',
                  note: 'Since gcd(mᵢ, mⱼ) = 1 for i ≠ j, each Mᵢ is coprime to mᵢ, guaranteeing Mᵢ⁻¹ mod mᵢ exists!',
                },
                {
                  label: 'Invert each Mᵢ modulo mᵢ via EEA',
                  tex: 'y_1 = 35^{-1} \\equiv 2^{-1} \\equiv 2 \\pmod{3}, \\quad y_2 = 21^{-1} \\equiv 1 \\pmod{5}, \\quad y_3 = 15^{-1} \\equiv 1 \\pmod{7}',
                  note: 'Check: 35·2 = 70 ≡ 1 (mod 3), 21·1 ≡ 1 (mod 5), 15·1 ≡ 1 (mod 7).',
                },
                {
                  label: 'Verify orthogonality of basis elements eᵢ = Mᵢ·yᵢ',
                  tex: 'e_1 = 70 \\equiv (1, 0, 0), \\quad e_2 = 21 \\equiv (0, 1, 0), \\quad e_3 = 15 \\equiv (0, 0, 1)',
                  note: 'Every eᵢ vanishes modulo all other mⱼ (because mⱼ | Mᵢ) and equals 1 modulo mᵢ.',
                },
                {
                  label: 'Take linear combination modulo M',
                  tex: 'x \\equiv 2(70) + 3(21) + 2(15) = 140 + 63 + 30 = 233 \\equiv 23 \\pmod{105}',
                  note: 'Check: 23 mod 3 = 2 ✓, 23 mod 5 = 3 ✓, 23 mod 7 = 2 ✓.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Think of <MathFormula tex="e_i = M_i y_i" /> as the number-theoretic analogue of Lagrange interpolation
              polynomials or standard unit vectors: <MathFormula tex="e_i" /> turns ON channel <MathFormula tex="i" />{' '}
              and zeros out every other channel <MathFormula tex="j \neq i" />.
            </p>
          ),
        },
        {
          id: 'garner-algorithm-overflow-free',
          title: "Garner's Mixed-Radix Chinese Remainder Theorem (CRT): Avoiding Overflow",
          subtitle: 'Reconstructing x without ever computing M = ∏ mᵢ inside the inner reduction loop',
          tag: 'Mechanism · Section 5.2.2',
          fragments: 1,
          takeaway:
            'Garner’s algorithm writes x = v₀ + v₁·m₀ + v₂·m₀·m₁ + … with 0 ≤ vᵢ < mᵢ, performing all modular reductions modulo individual small primes mᵢ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Garner's Mixed-Radix CRT Reconstruction (O(k²) Small-Modulus Ops)"
                filename="garner_crt.py"
                language="python"
                code={GARNER_PYTHON_CODE}
                steps={[
                  {
                    title: 'Initialize mixed-radix digit vᵢ',
                    lines: [5, 6],
                    tag: 'Setup',
                    explanation:
                      'Start with x_digits[i] = rems[i] mod mods[i], representing the target value modulo mods[i].',
                  },
                  {
                    title: 'Peel off earlier mixed-radix terms mod mᵢ',
                    lines: [7, 8, 9, 10],
                    tag: 'Small-Modulus Loop',
                    explanation:
                      'Subtract x_digits[j] and multiply by mods[j]⁻¹ mod mods[i]. Every arithmetic op stays strictly below mods[i]²—never needing M = ∏ mᵢ!',
                  },
                  {
                    title: 'Assemble final arbitrary-precision integer',
                    lines: [12, 13, 14, 15, 16],
                    tag: 'Mixed-Radix Horner',
                    explanation:
                      'Evaluate x = v₀ + v₁·m₀ + v₂·m₀m₁ + … once at the very end (or stream limbs directly).',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Why Garner's Algorithm Powers Big-Int &amp; Multi-Modulus Systems">
                  When multiplying 10,000-bit polynomials via Number Theoretic Transform (NTT) across three 64-bit primes{' '}
                  <MathFormula tex="m_0, m_1, m_2 \approx 2^{62}" />, the standard formula{' '}
                  <MathFormula tex="\sum a_i M_i y_i \bmod M" /> requires 192-bit intermediate sums and divisions by{' '}
                  <MathFormula tex="M" />. Garner’s formulation performs <em>all</em> CRT reductions in native 64-bit{' '}
                  <code>u128 % m_i</code> registers!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Garner’s 2-modulus special case (<MathFormula tex="m_0 = q, m_1 = p" />) is the exact formula used inside
              production <code>RSA-CRT</code> decryption:{' '}
              <MathFormula tex="m = m_q + q \cdot \bigl((q^{-1} \bmod p)(m_p - m_q) \bmod p\bigr)" />.
            </p>
          ),
          terms: ["Garner's Algorithm"],
          references: [
            {
              label: 'The Residue Number System',
              authors: 'Garner, H. L.',
              venue: 'IRE Transactions on Electronic Computers, EC-8(2), pp. 140–147',
              year: 1959,
            },
          ],
        },
        {
          id: 'check-crt-pairwise-coprime',
          title: 'Diagnostic Check: Non-Coprime CRT Compatibility',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.2',
          fragments: 0,
          takeaway:
            'A system x ≡ a₁ (mod m₁), x ≡ a₂ (mod m₂) is consistent iff gcd(m₁, m₂) | (a₁ − a₂), with a unique solution modulo lcm(m₁, m₂).',
          visual: (
            <CheckQuestion
              scenario="Consider two 2-congruence systems with non-coprime moduli m₁ = 6 and m₂ = 10 (gcd = 2, lcm = 30): System A: {x ≡ 1 (mod 6), x ≡ 7 (mod 10)} and System B: {x ≡ 1 (mod 6), x ≡ 4 (mod 10)}."
              prompt="Which system has a solution, and what is its periodicity?"
              options={[
                {
                  id: 'a',
                  label: 'Neither system has a solution because gcd(6, 10) = 2 ≠ 1 violates CRT',
                  detail: 'Non-coprime moduli always produce empty solution sets.',
                },
                {
                  id: 'b',
                  label: 'System A has unique x ≡ 7 (mod 30); System B has ZERO solutions (2 ∤ 3)',
                  detail: 'Check parity mod gcd(6, 10) = 2: 2 | (7 − 1) lifts modulo lcm(6, 10) = 30, whereas System B forces odd mod 6 and even mod 10.',
                },
                {
                  id: 'c',
                  label: 'System A gives x ≡ 7 (mod 60); System B gives x ≡ 24 (mod 60)',
                  detail: 'Both lift modulo 6 × 10 = 60.',
                },
                {
                  id: 'd',
                  label: 'System B has solution x ≡ 14 (mod 30); System A has zero solutions',
                  detail: 'Divisibility requires gcd | (a₁ + a₂).',
                },
              ]}
              correctId="b"
              explanation="For System A: gcd(6, 10) = 2 divides (7 − 1) = 6, so the congruences agree mod 2 (both odd); x = 7 satisfies 7 ≡ 1 (mod 6) and 7 ≡ 7 (mod 10), and is unique modulo lcm(6, 10) = 30 (note 37 = 7 + 30 also works!). For System B: 2 does not divide (4 − 1) = 3 (odd mod 6 vs even mod 10), so zero solutions exist."
            />
          ),
          notes: (
            <p>
              Reducing general non-coprime congruences by checking{' '}
              <MathFormula tex="\gcd(m_1, m_2) \mid (a_1 - a_2)" /> and merging modulo{' '}
              <MathFormula tex="\text{lcm}(m_1, m_2)" /> generalizes CRT to arbitrary moduli!
            </p>
          ),
        },
      ],
    },
    {
      id: 'rsa-crt-sota-and-lab',
      number: '5.2.3',
      title: 'Rivest–Shamir–Adleman (RSA-CRT) Speedup, Fault Attacks & Interactive Lab',
      depth: 'sota',
      summary:
        'See how Rivest–Shamir–Adleman with Chinese Remainder Theorem (RSA-CRT) achieves a 4× decryption speedup, analyze the Bellcore fault attack that factors N in one corrupted signature, and experiment in ModularCrtNumberLab.',
      prerequisites: ['Section 5.2.1 (Euler Totient)', 'Section 5.2.2 (Chinese Remainder Theorem)'],
      terms: [
        'Rivest–Shamir–Adleman (RSA)',
        'RSA-CRT Decryption',
        'Bellcore Fault Attack',
      ],
      slides: [
        {
          id: 'rsa-crt-speedup-and-fault-attack',
          title: 'State of the Art: RSA-CRT 4× Speedup & Bellcore Fault Defense',
          subtitle: 'Combining Euler’s Theorem and Garner’s Chinese Remainder Theorem (CRT) for Rivest–Shamir–Adleman (RSA) private-key operations',
          tag: 'SOTA · Cryptography & Verification',
          fragments: 1,
          takeaway:
            'RSA-CRT cuts 2048-bit exponentiation to two 1024-bit exponentiations (~4× faster), but requires verifying m̂^e ≡ c (mod N) to defeat the Bellcore fault attack.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Exact Bit-Operation Cost for 2048-bit RSA Private Key Exponentiation (Schoolbook O(k³) Scaling)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Naive c^d mod N (k = 2048 bits)',
                    sublabel: '~2048 squarings/muls of 2048-bit ints: 2048³ ≈ 8.59 × 10⁹ bit-ops',
                    value: 8590,
                    displayValue: '1.00× (8.59B ops)',
                    tone: 'warn',
                  },
                  {
                    label: 'RSA-CRT: c^{d_p} mod p + c^{d_q} mod q (1024 bits each)',
                    sublabel: '2 × (1024)³ ≈ 2.15 × 10⁹ bit-ops + negligible Garner recombination',
                    value: 2147,
                    displayValue: '4.00× faster (2.15B ops)',
                    tone: 'ok',
                  },
                  {
                    label: 'Multi-Prime 3-Factor RSA-CRT (683 bits each)',
                    sublabel: '3 × (683)³ ≈ 0.95 × 10⁹ bit-ops (~9× theoretical speedup)',
                    value: 956,
                    displayValue: '9.00× faster (0.95B ops)',
                    tone: 'teal',
                  },
                ]}
                footnote="Because k-bit modular multiplication costs O(k²) (schoolbook) and exponent bitlength scales as k, halving k gives 2 × (1/2)³ = 1/4 of the work (Quisquater & Couvreur 1982)."
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="The Bellcore RSA-CRT Fault Attack (Boneh, DeMillo &amp; Lipton 1997)">
                  In <code>RSA-CRT</code>, the signer computes <MathFormula tex="m_p = c^{d \bmod (p-1)} \bmod p" /> and{' '}
                  <MathFormula tex="m_q = c^{d \bmod (q-1)} \bmod q" />, then recombines via Garner’s formula. If a single
                  hardware glitch corrupts <MathFormula tex="m_p \to \hat{m}_p" /> while <MathFormula tex="m_q" /> stays
                  clean, the output <MathFormula tex="\hat{m}" /> satisfies <MathFormula tex="\hat{m}^e \equiv c \pmod q" />{' '}
                  but <MathFormula tex="\hat{m}^e \not\equiv c \pmod p" />! Computing{' '}
                  <MathFormula tex="\gcd(\hat{m}^e - c,\; N)" /> immediately yields the secret prime{' '}
                  <MathFormula tex="q" />! Production cryptographic libraries (OpenSSL, BoringSSL, libsodium/HSMs)
                  always verify <MathFormula tex="\hat{m}^e \equiv c \pmod N" /> before returning.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How RSA Keygen Uses Every Theorem in Chapter 5:</strong>
              </p>
              <ol>
                <li>
                  Pick distinct primes <MathFormula tex="p, q" />; set <MathFormula tex="N = pq" /> and{' '}
                  <MathFormula tex="\varphi(N) = (p-1)(q-1)" />.
                </li>
                <li>
                  Choose public exponent <MathFormula tex="e = 65537" /> with{' '}
                  <MathFormula tex="\gcd(e, \varphi(N)) = 1" />, and compute private exponent{' '}
                  <MathFormula tex="d = e^{-1} \bmod \varphi(N)" /> via <strong>Extended Euclidean Algorithm (EEA)</strong>.
                </li>
                <li>
                  Correctness uses <strong>Euler’s Theorem</strong> + <strong>CRT</strong>:{' '}
                  <MathFormula tex="ed = 1 + k\varphi(N) \implies m^{ed} \equiv m \pmod p" /> and{' '}
                  <MathFormula tex="\pmod q" /> (even when <MathFormula tex="p \mid m" />), so CRT lifts to{' '}
                  <MathFormula tex="m^{ed} \equiv m \pmod N" />.
                </li>
                <li>
                  Precompute <MathFormula tex="d_p = d \bmod (p-1)" />, <MathFormula tex="d_q = d \bmod (q-1)" />, and{' '}
                  <MathFormula tex="q_{\text{inv}} = q^{-1} \bmod p" /> for <strong>4× RSA-CRT</strong>!
                </li>
              </ol>
            </>
          ),
          terms: ['Rivest–Shamir–Adleman (RSA)', 'RSA-CRT Decryption', 'Bellcore Fault Attack'],
          references: [
            {
              label: 'A Method for Obtaining Digital Signatures and Public-Key Cryptosystems',
              authors: 'Rivest, R. L., Shamir, A., & Adleman, L.',
              venue: 'Communications of the ACM, 21(2), pp. 120–126',
              year: 1978,
            },
            {
              label: 'Fast decipherment algorithm for RSA public-key cryptosystem',
              authors: 'Quisquater, J.-J. & Couvreur, C.',
              venue: 'Electronics Letters, 18(21), pp. 905–907',
              year: 1982,
            },
            {
              label: 'On the Importance of Checking Cryptographic Protocols for Faults',
              authors: 'Boneh, D., DeMillo, R. A., & Lipton, R. J.',
              venue: 'EUROCRYPT ’97, LNCS 1233, pp. 37–51',
              year: 1997,
            },
          ],
        },
        {
          id: 'modular-crt-number-lab',
          title: 'Interactive Lab: Extended Euclidean Algorithm (EEA), Euler φ(n) & Chinese Remainder Theorem (CRT)',
          subtitle: 'Predict at Step 0, then trace division steps, unit cycles, and CRT basis reconstruction',
          tag: 'Interactive Lab · Section 5.2.3',
          fragments: 0,
          takeaway:
            'EEA finds a⁻¹ mod m iff gcd(a, m) = 1; exponents reduce mod φ(n) for coprime bases; and CRT reconstructs unique residues mod ∏ mᵢ.',
          visual: <ModularCrtNumberLab />,
          notes: (
            <>
              <p>
                Work through all four presets using the Predict–Observe–Explain (POE) cycle:
              </p>
              <ol>
                <li>
                  <strong>EEA Modular Inverse:</strong> Watch forward divisions and Bézout back-substitution produce{' '}
                  <MathFormula tex="11^{-1} \equiv 16 \pmod{35}" />.
                </li>
                <li>
                  <strong>Zero-Divisor Trap:</strong> See why <MathFormula tex="\gcd(6, 15) = 3" /> traps all multiples
                  of 6 inside <MathFormula tex="\{0, 3, 6, 9, 12\}" />, making <MathFormula tex="6x \equiv 1 \pmod{15}" />{' '}
                  impossible.
                </li>
                <li>
                  <strong>Euler Totient φ(n):</strong> Trace the 4-element unit cycle <MathFormula tex="\{1, 3, 9, 7\}" />{' '}
                  modulo 10 and why exponents reduce modulo <MathFormula tex="\varphi(10) = 4" />.
                </li>
                <li>
                  <strong>CRT Reconstruction:</strong> Combine orthogonal basis terms <MathFormula tex="140 + 63 + 30" />{' '}
                  modulo <MathFormula tex="105" /> to recover <MathFormula tex="x = 23" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-rsa-crt-fault',
          title: 'Diagnostic Check: RSA-CRT Speedup & Bellcore Fault Recovery',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 5.2.3',
          fragments: 0,
          takeaway:
            'A fault in m_p (with m_q intact) satisfies m̂^e − c ≡ 0 (mod q) and ≢ 0 (mod p), so gcd(m̂^e − c, N) = q leaks the secret prime!',
          visual: (
            <CheckQuestion
              scenario="An embedded signing token computes RSA signature s = m^d mod N (where N = p·q, public exponent e = 65537) using RSA-CRT. A transient voltage glitch corrupts s_p into ŝ_p ≢ s (mod p), while s_q remains exact, producing corrupted signature ŝ."
              prompt="Why does a single corrupted signature ŝ allow an attacker who knows (N, e, m, ŝ) to factor N instantaneously, and how does production code prevent it?"
              options={[
                {
                  id: 'a',
                  label: 'Attacker runs Euler’s Theorem on ŝ to recover φ(N) directly; blocked by choosing e = 3',
                  detail: 'Smaller public exponents prevent fault leakage.',
                },
                {
                  id: 'b',
                  label: 'Attacker extracts ŝ mod p directly from ŝ; blocked by doubling N from 2048 to 4096 bits',
                  detail: 'Larger moduli stop transient faults from affecting s_p.',
                },
                {
                  id: 'c',
                  label: 'CRT recombination returns 0 whenever s_p is faulty; blocked by returning s_q alone',
                  detail: 'Garner’s formula detects corrupted inputs automatically.',
                },
                {
                  id: 'd',
                  label: 'gcd(ŝ^e − m, N) outputs secret factor q immediately; blocked by verifying ŝ^e ≡ m (mod N)',
                  detail: 'Since q | (ŝ^e − m) while p ∤ (ŝ^e − m), GCD factors N; one fast e = 65537 check (~17 squarings) catches any fault.',
                },
              ]}
              correctId="d"
              explanation="Because s_q was uncorrupted, Garner's recombination satisfies ŝ ≡ s_q (mod q), so ŝ^e ≡ (s_q)^e ≡ m (mod q), meaning q | (ŝ^e − m). Meanwhile s_p was corrupted, so with overwhelming probability p ∤ (ŝ^e − m). Therefore gcd(ŝ^e − m, N) = q factors N in O(log N) steps! Verifying ŝ^e ≡ m (mod N) before releasing ŝ completely blocks the attack."
            />
          ),
          notes: (
            <p>
              With <MathFormula tex="e = 65537 = 2^{16} + 1" />, checking <MathFormula tex="\hat{s}^e \equiv m \pmod N" />{' '}
              takes only 16 squarings and 1 multiplication—less than 1% overhead to eliminate a catastrophic key-recovery
              vulnerability!
            </p>
          ),
        },
      ],
    },
  ],
};
