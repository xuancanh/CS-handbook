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

function FermatEulerCrtPrimerSvg() {
  const cards = [
    {
      title: "Fermat's Little Theorem",
      sub: 'Prime p,  p ∤ a',
      eq: 'a^(p−1) ≡ 1 (mod p)',
      ex: 'p=5, a=2:  2⁴ = 16 ≡ 1 (mod 5)',
      color: 'var(--ok)',
      soft: 'var(--ok-soft)',
      border: 'var(--ok-border)',
    },
    {
      title: "Euler's Totient φ(m)",
      sub: 'Count numbers coprime to m',
      eq: 'φ(12) = |{1, 5, 7, 11}| = 4',
      ex: 'Even / ÷3 share a factor with 12',
      color: 'var(--teal)',
      soft: 'var(--teal-soft)',
      border: 'var(--teal-border)',
    },
    {
      title: 'Multiplicative Group (ℤ/mℤ)*',
      sub: 'Only the invertible units',
      eq: '5 × 7 = 35 ≡ 11 (mod 12)',
      ex: 'Closed under ×; 5² ≡ 7² ≡ 11² ≡ 1',
      color: 'var(--accent)',
      soft: 'var(--accent-soft)',
      border: 'var(--accent-border)',
    },
    {
      title: "Euler's Theorem",
      sub: 'Any m ≥ 1,  gcd(a, m) = 1',
      eq: 'a^φ(m) ≡ 1 (mod m)',
      ex: 'm=12, a=5:  5⁴ = 625 ≡ 1 (mod 12)',
      color: 'var(--purple)',
      soft: 'var(--purple-soft)',
      border: 'var(--purple-border)',
    },
    {
      title: 'CRT (System of Congruences)',
      sub: 'Pairwise coprime moduli',
      eq: 'x≡2 (mod 3),  x≡3 (mod 5)',
      ex: 'Unique solution: x ≡ 8 (mod 15)',
      color: 'var(--accent)',
      soft: 'var(--accent-soft)',
      border: 'var(--accent-border)',
    },
    {
      title: "Garner's Mixed-Radix Form",
      sub: 'Small numbers, zero overflow',
      eq: 'x = v₀ + v₁·m₀  (8 = 2 + 2·3)',
      ex: 'All reductions stay mod mᵢ (never M)',
      color: 'var(--warn)',
      soft: 'var(--warn-soft)',
      border: 'var(--warn-border)',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English overview of Fermat's Little Theorem, Euler's Totient phi(12)=4, multiplicative group (Z/12Z)*, Euler's Theorem, CRT mod 3 and 5, and Garner mixed-radix form"
    >
      <rect x="10" y="10" width="800" height="228" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Section 5.2 Roadmap: Six Big Ideas on Tiny Hand-Traceable Numbers
      </text>
      <text x="28" y="50" fontSize="9.8" fill="var(--text-muted)">
        Read these six mini-examples once before the general proofs, Miller–Rabin primality testing, and RSA-CRT
      </text>

      {cards.map((c, idx) => {
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        const x = 24 + col * 260;
        const y = 62 + row * 84;
        return (
          <g key={c.title}>
            <rect x={x} y={y} width="248" height="74" rx="8" fill={c.soft} stroke={c.border} strokeWidth="1.5" />
            <text x={x + 12} y={y + 19} fontSize="10.4" fontWeight="700" fill={c.color}>
              {c.title}
            </text>
            <text x={x + 12} y={y + 33} fontSize="8.8" fill="var(--text-muted)">
              {c.sub}
            </text>
            <text x={x + 12} y={y + 51} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {c.eq}
            </text>
            <text x={x + 12} y={y + 66} fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {c.ex}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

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
      <text x="410" y="185" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Multiply bottom = top: (3·1)(3·2)…(3·6) ≡ 6! (mod 7) ⇒ 3⁶·6! ≡ 6! ⇒ 3⁶ ≡ 1 (mod 7) [gcd(6!,7)=1]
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
        Euler&apos;s Totient φ(n) Counts Invertible Units in (ℤ/nℤ)* — Example n = 12 = 2² × 3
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
      <text x="205" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        gcd(a, p) = 1 ⇒ a^(p − 1) ≡ 1 (mod p)
      </text>
      <text x="205" y="114" textAnchor="middle" fontSize="10.4" fill="var(--text-secondary)">
        All p − 1 nonzero residues are invertible (φ(p) = p − 1).
      </text>
      <text x="205" y="136" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Example (p = 7): 2⁶ = 64 ≡ 1 (mod 7)
      </text>
      <text x="205" y="162" textAnchor="middle" fontSize="9.6" fill="var(--warn)">
        Carmichael Trap: 561 = 3·11·17 passes a⁵⁶⁰ ≡ 1 for all a ⊥ 561!
      </text>

      <rect x="422" y="10" width="386" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="615" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Euler&apos;s Theorem (General n ≥ 1)
      </text>
      <rect x="438" y="48" width="354" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="615" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        gcd(a, n) = 1 ⇒ a^φ(n) ≡ 1 (mod n)
      </text>
      <text x="615" y="114" textAnchor="middle" fontSize="10.4" fill="var(--text-secondary)">
        Permutes only the φ(n) coprime units (ℤ/nℤ)*.
      </text>
      <text x="615" y="136" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--teal)">
        Example (n = 10): φ(10) = 4 ⇒ 3⁴ = 81 ≡ 1 (mod 10)
      </text>
      <text x="615" y="162" textAnchor="middle" fontSize="9.6" fill="var(--danger)">
        Fails if gcd(a, n) &gt; 1: 2⁴ = 16 ≡ 6 ≢ 1 (mod 10)!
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
      <text x="542" y="108" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Highlight: x = 11 ↔ (2 mod 3, 3 mod 4)
      </text>
      <text x="542" y="130" fontSize="9.8" fill="var(--text-secondary)">
        Ring Homomorphism preserves +, −, ×:
      </text>
      <text x="542" y="148" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        (5 × 7) mod 12 = 35 mod 12 = 11
      </text>
      <text x="542" y="166" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--teal)">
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
        "Preview all Section 5.2 ideas on tiny numbers first, understand Fermat's Little Theorem (FLT) via residue permutation, derive Euler's Totient φ(n) for prime powers and coprime products, and apply Euler's Theorem and Miller–Rabin safely.",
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
          id: 'totient-groups-crt-primer',
          title: 'Warm-Up: Tiny Examples of Fermat, φ(m), Units, CRT & Garner',
          subtitle: 'Meet every idea in Section 5.2 with small hand-traceable numbers before the proofs',
          tag: 'Primer · Section 5.2.1',
          fragments: 2,
          takeaway:
            'Powers of units wrap back to 1 after φ(m) steps (the number of coprime residues mod m), and CRT splits one huge clock mod M into tiny independent clocks that Garner stitches back without overflow.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <FermatEulerCrtPrimerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. What Is the Group (ℤ/mℤ)*?</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Throw away every number in <MathFormula tex="\mathbb{Z}/m\mathbb{Z}" /> that shares a factor with{' '}
                      <MathFormula tex="m" />. The survivors are the <strong>units</strong> (written{' '}
                      <MathFormula tex="(\mathbb{Z}/m\mathbb{Z})^*" />): multiplying two units stays a unit, and every
                      unit has a modular inverse!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. How All Six Cards Glue Together in RSA
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Miller–Rabin</strong> (built on Fermat) finds big primes <code>p, q</code>;{' '}
                      <strong>Euler&apos;s Theorem</strong> with <code>φ(pq) = (p−1)(q−1)</code> makes decryption undo
                      encryption; <strong>CRT + Garner</strong> run decryption 4× faster!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before diving into general formulas, take 60 seconds to read the six cards above by hand—every proof in
                Section 5.2 is just the general version of one of these six tiny pictures:
              </p>
              <ul>
                <li>
                  <strong>Fermat&apos;s Little Theorem (top-left):</strong> On a prime clock like <code>m = 5</code>,
                  every nonzero number is a unit. Raise <code>2</code> to the 4th power (one less than 5) and you get{' '}
                  <code>16 ≡ 1 (mod 5)</code>.
                </li>
                <li>
                  <strong>Euler&apos;s Totient φ(m) &amp; Multiplicative Group (top-middle &amp; top-right):</strong> On
                  a <em>composite</em> clock like <code>m = 12</code>, numbers sharing a factor of 2 or 3 are zero
                  divisors, leaving only <MathFormula tex="(\mathbb{Z}/12\mathbb{Z})^* = \{1, 5, 7, 11\}" />. Count
                  them and you get <MathFormula tex="\varphi(12) = 4" />. Multiply any two together—say{' '}
                  <code>5 × 7 = 35 ≡ 11 (mod 12)</code>—and you stay safely inside those four invertible units.
                </li>
                <li>
                  <strong>Euler&apos;s Theorem (bottom-left):</strong> Raising any unit mod 12 to the{' '}
                  <MathFormula tex="\varphi(12) = 4" /> power brings it right back to 1 (<code>5⁴ = 625 = 52·12 + 1 ≡ 1</code>).
                  Fermat is just the special case when <code>m = p</code> is prime, because{' '}
                  <MathFormula tex="\varphi(p) = p - 1" />!
                </li>
                <li>
                  <strong>CRT &amp; Garner (bottom-middle &amp; bottom-right):</strong> A{' '}
                  <strong>system of congruences</strong> asks for a single integer <code>x</code> matching multiple
                  clocks at once—here <code>x ≡ 2 (mod 3)</code> and <code>x ≡ 3 (mod 5)</code>. Scan 2, 5, 8: bingo,{' '}
                  <code>8 mod 5 = 3</code>! CRT guarantees <code>8</code> is the unique answer modulo{' '}
                  <code>3 × 5 = 15</code>. And <strong>Garner&apos;s algorithm</strong> writes <code>8</code> in
                  mixed-radix form <code>v₀ + v₁·m₀ = 2 + 2·3</code> so intermediate arithmetic stays tiny even when
                  moduli have thousands of bits.
                </li>
              </ul>
              <p>
                Notice how nothing here requires memorizing formulas blind—every card is small enough to check in your
                head in five seconds!
              </p>
            </>
          ),
          terms: ["Fermat's Little Theorem (FLT)", "Euler's Totient φ(n)", 'Chinese Remainder Theorem (CRT)'],
        },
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
            <>
              <p>
                Look at the arrow diagram above for prime <MathFormula tex="p = 7" /> and multiplier{' '}
                <MathFormula tex="a = 3" />. Take the six nonzero numbers <MathFormula tex="\{1, 2, 3, 4, 5, 6\}" />{' '}
                and multiply each one by 3 mod 7: you get <MathFormula tex="\{3, 6, 2, 5, 1, 4\}" />. It is the{' '}
                <em>exact same six numbers</em>, just shuffled into a new order!
              </p>
              <p>
                <strong>Why can&apos;t two arrows collide (or land on 0)?</strong> Suppose{' '}
                <MathFormula tex="ax \equiv ay \pmod p" /> for two distinct inputs <MathFormula tex="x, y" />. Then{' '}
                <MathFormula tex="p \mid a(x - y)" />. Because <MathFormula tex="p" /> is prime and{' '}
                <MathFormula tex="p \nmid a" />, Euclid&apos;s Lemma (from Section 5.1.2) forces{' '}
                <MathFormula tex="p \mid (x - y)" />, so <MathFormula tex="x = y" />. And since 6 distinct outputs
                must fit inside the 6 nonzero slots <MathFormula tex="\{1, \dots, 6\}" />, every single slot gets hit
                exactly once—a bijection!
              </p>
              <p>
                Now multiply all 6 numbers in the bottom row and set that equal to multiplying all 6 numbers in the top
                row: <MathFormula tex="(3 \cdot 1)(3 \cdot 2)\cdots(3 \cdot 6) \equiv 1 \cdot 2 \cdots 6 \pmod 7" />.
                Pull out the six copies of 3 to get <MathFormula tex="3^6 \cdot 6! \equiv 6! \pmod 7" />. Because{' '}
                <MathFormula tex="p = 7" /> is prime, none of <code>1..6</code> shares a factor with 7, so{' '}
                <MathFormula tex="\gcd(6!, 7) = 1" />. That means we are allowed to <em>cancel</em>{' '}
                <MathFormula tex="6!" /> from both sides, leaving <MathFormula tex="3^6 \equiv 1 \pmod 7" />!
              </p>
              <p>
                Two quick payoffs: multiplying both sides by <MathFormula tex="a" /> gives the universal form{' '}
                <MathFormula tex="a^p \equiv a \pmod p" /> (which even works when <MathFormula tex="p \mid a" />,
                since both sides are 0!). And splitting <MathFormula tex="a^{p-1} = a \cdot a^{p-2}" /> hands you the
                branchless prime inverse shortcut: e.g., <MathFormula tex="3^{-1} \equiv 3^5 = 243 = 34 \cdot 7 + 5 \equiv 5 \pmod 7" />{' '}
                (check: <MathFormula tex="3 \cdot 5 = 15 \equiv 1 \pmod 7" />). Unlike EEA, computing{' '}
                <code>pow(a, p - 2, p)</code> executes a fixed, branchless square-and-multiply schedule—a huge bonus in
                elliptic-curve cryptography where timing side channels matter!
              </p>
            </>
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
          subtitle: 'Counting invertible units in (ℤ/nℤ)* via prime factorization',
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
                      note: 'By the Chinese Remainder Theorem (CRT), x ∈ (ℤ/mnℤ)* corresponds bijectively to (x mod m, x mod n) ∈ (ℤ/mℤ)* × (ℤ/nℤ)*.',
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
            <>
              <p>
                Fermat&apos;s Little Theorem works when the modulus is prime because <em>every</em> nonzero residue is
                invertible. When the modulus is composite—say <MathFormula tex="n = 12" /> in the strip above—we have to
                throw out every box that shares a prime factor with 12 (the gray <code>÷2</code> and <code>÷3</code>{' '}
                boxes, plus <code>0</code>). Only the four green units <MathFormula tex="\{1, 5, 7, 11\}" /> survive,
                so <MathFormula tex="\varphi(12) = 4" />.
              </p>
              <p>
                Listing all <MathFormula tex="n" /> boxes fails instantly when <MathFormula tex="n" /> has 600 decimal
                digits, so the derivation builds a fast closed form in three steps. <strong>Step 1</strong> handles a
                single prime power <MathFormula tex="p^k" />: the only numbers failing coprimality are multiples of{' '}
                <MathFormula tex="p" />, and exactly one in every <MathFormula tex="p" /> numbers is a multiple of{' '}
                <MathFormula tex="p" />. So removing them leaves <MathFormula tex="p^k - p^{k-1} = p^{k-1}(p - 1)" />{' '}
                survivors (for <MathFormula tex="2^2 = 4" />, remove 2 and 4 → <MathFormula tex="4 - 2 = 2" />).
              </p>
              <p>
                <strong>Step 2</strong> multiplies pieces together whenever they are <em>coprime</em>:{' '}
                <MathFormula tex="\varphi(12) = \varphi(4) \cdot \varphi(3) = 2 \cdot 2 = 4" />. Be careful: this
                breaks if the factors share a prime! For example, <MathFormula tex="\varphi(2 \cdot 2) = \varphi(4) = 2" />,
                not <MathFormula tex="\varphi(2)\varphi(2) = 1 \cdot 1 = 1" />. <strong>Step 3</strong> bundles
                everything into the one-line product formula{' '}
                <MathFormula tex="\varphi(n) = n \prod_{p \mid n}(1 - 1/p)" />: for 12,{' '}
                <MathFormula tex="12 \cdot (1 - \tfrac{1}{2})(1 - \tfrac{1}{3}) = 12 \cdot \tfrac{1}{2} \cdot \tfrac{2}{3} = 4" />.
                For RSA&apos;s <MathFormula tex="N = pq" /> (distinct primes), that simplifies to{' '}
                <MathFormula tex="\varphi(N) = (p - 1)(q - 1)" />—trivial to compute if you know the secret factors{' '}
                <code>p, q</code>, and infeasible to find without factoring <code>N</code>! (Double-check: if you knew
                both <code>N = pq</code> and <code>φ(N) = N − (p + q) + 1</code>, you could recover{' '}
                <code>p + q</code> and solve a quadratic equation to crack <code>p</code> and <code>q</code> immediately.)
              </p>
            </>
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
                Compare the green left card and blue right card above—Euler&apos;s Theorem is simply Fermat&apos;s
                permutation trick run on the smaller set of <MathFormula tex="\varphi(n)" /> invertible units{' '}
                <MathFormula tex="U = (\mathbb{Z}/n\mathbb{Z})^*" /> instead of all <MathFormula tex="n - 1" /> nonzero
                numbers! When <MathFormula tex="\gcd(a, n) = 1" />, multiplying every unit <MathFormula tex="u \in U" />{' '}
                by <MathFormula tex="a" /> gives a bijection back onto <MathFormula tex="U" />. Multiply all units
                together, pull out <MathFormula tex="\varphi(n)" /> copies of <MathFormula tex="a" />, and cancel{' '}
                <MathFormula tex="\prod u_i" /> (safe because a product of units is still a unit!). Out pops{' '}
                <MathFormula tex="a^{\varphi(n)} \equiv 1 \pmod n" />.
              </p>
              <p>
                This lets you crush huge exponents in one line—provided you dodge the two traps in the callout. First,
                exponents reduce modulo <MathFormula tex="\varphi(n)" />, <strong>never</strong> modulo{' '}
                <MathFormula tex="n" />: for <MathFormula tex="3^{13} \bmod 10" />, the cycle length is{' '}
                <MathFormula tex="\varphi(10) = 4" /> (<code>3, 9, 7, 1, 3, 9, 7, 1…</code>), so{' '}
                <MathFormula tex="13 = 3 \cdot 4 + 1" /> gives <MathFormula tex="3^1 \equiv 3 \pmod{10}" />—not{' '}
                <MathFormula tex="3^{13 \bmod 10} = 3^3 \equiv 7" />! Second, always check{' '}
                <MathFormula tex="\gcd(a, n) = 1" />: base <code>2</code> shares a factor with <code>10</code>, so{' '}
                <MathFormula tex="2^4 = 16 \equiv 6 \not\equiv 1 \pmod{10}" />.
              </p>
              <p>
                Finally, notice the amber warning on the Fermat card: <strong>Carmichael numbers</strong>. Can you test
                if <code>n</code> is prime by checking <MathFormula tex="a^{n-1} \equiv 1 \pmod n" />? Sadly, no!{' '}
                <MathFormula tex="561 = 3 \cdot 11 \cdot 17" /> is composite, yet <code>2</code> (from 3−1),{' '}
                <code>10</code> (from 11−1), and <code>16</code> (from 17−1) all divide <code>560</code>. By CRT +
                Fermat, <MathFormula tex="a^{560} \equiv 1" /> modulo 3, 11, and 17 simultaneously—and therefore modulo
                561—for <em>every</em> coprime base <code>a</code>! Defeating these impostors is exactly why we need
                Miller–Rabin on the next slide.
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
                Here is the brilliant idea behind <strong>Miller–Rabin</strong>: in ordinary arithmetic, the only two
                numbers whose square is <code>1</code> are <code>+1</code> and <code>-1</code>. On a prime clock{' '}
                <code>mod p</code>, that same rule holds—because <MathFormula tex="x^2 - 1 = (x - 1)(x + 1)" />, so
                prime <MathFormula tex="p" /> must divide one of the two factors, forcing{' '}
                <MathFormula tex="x \equiv \pm 1 \pmod p" />. On a <em>composite</em> clock, however, extra impostor{' '}
                <strong>non-trivial square roots of 1</strong> appear!
              </p>
              <p>
                To catch them, Step 1 pulls all factors of 2 out of <MathFormula tex="n - 1" />. For Carmichael{' '}
                <code>n = 561</code>, <MathFormula tex="560 = 16 \cdot 35 = 2^4 \cdot 35" />. Instead of jumping
                straight to <MathFormula tex="2^{560} \bmod 561" /> (which hides the impostor by outputting <code>1</code>),
                Miller–Rabin starts at <MathFormula tex="2^{35} \bmod 561" /> and squares step by step toward{' '}
                <MathFormula tex="2^{560}" />:
              </p>
              <p>
                Look at the chain in Step 3: <code>263 → 166 → 67 → 1</code>. We hit <code>1</code> directly from{' '}
                <code>67</code>—not from <code>1</code> and not from <code>-1 ≡ 560</code>! Because{' '}
                <MathFormula tex="67^2 = 4489 = 8 \cdot 561 + 1 \equiv 1 \pmod{561}" />, <code>67</code> is a red-handed
                non-trivial square root of 1, instantly exposing 561 as composite (and{' '}
                <MathFormula tex="\gcd(67 - 1, 561) = \gcd(66, 561) = 33" /> even cracks a factor!).
              </p>
              <p>
                Best of all, Rabin (1980) proved there are <strong>no Carmichael numbers for Miller–Rabin</strong>: for
                every odd composite <MathFormula tex="n &gt; 9" />, at least 3/4 of all random bases expose it—either by
                failing Fermat&apos;s final check (<MathFormula tex="a^{n-1} \not\equiv 1" />) or by hitting a
                non-trivial square root of 1 along the squaring chain. Running <code>k = 64</code> independent rounds
                drops the false-prime chance below <MathFormula tex="4^{-64} = 2^{-128}" />—far less likely than a
                cosmic ray flipping a CPU register during key generation! And when <code>n</code> fits in an unsigned
                64-bit integer, mathematicians verified exhaustively that just the 7 fixed bases in the callout catch{' '}
                <em>every</em> possible 64-bit composite with zero randomness required.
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
              Always run this 3-step checklist on big modular powers: (1) check <MathFormula tex="\gcd(a, n) = 1" />,
              (2) compute <MathFormula tex="\varphi(n)" /> from prime factors (remembering{' '}
              <MathFormula tex="\varphi(p^k) = p^{k-1}(p - 1)" /> works even for square factors like{' '}
              <MathFormula tex="2^2, 5^2" />!), and (3) reduce the exponent modulo <MathFormula tex="\varphi(n)" />.
              Notice how the actual period of 7 mod 100 is 4 (since <MathFormula tex="7^4 = 2401 \equiv 1" />), which
              neatly divides <MathFormula tex="\varphi(100) = 40" /> (and Carmichael&apos;s{' '}
              <MathFormula tex="\lambda(100) = \text{lcm}(2, 20) = 20" />). So the last two digits of{' '}
              <MathFormula tex="7^{2025}" /> are <code>07</code>!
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
                Stare at the <MathFormula tex="3 \times 4" /> table above—it makes the entire{' '}
                <strong>Chinese Remainder Theorem (CRT)</strong> visually obvious! Every integer from <code>0</code> to{' '}
                <code>11</code> occupies its own unique cell indexed by <code>(x mod 3, x mod 4)</code>. Zero
                duplicates, zero empty cells. That one-to-one, onto correspondence is what mathematicians mean by a{' '}
                <strong>bijection</strong>.
              </p>
              <p>
                Even better, it is a <strong>ring isomorphism</strong>—meaning you can do addition, subtraction, and
                multiplication separately inside each small column/row and get the exact same cell at the end! Look at
                the box on the right: multiplying <code>5 × 7 mod 12</code> directly gives <code>35 mod 12 = 11</code>.
                Split into channels first: <code>5 ↔ (2, 1)</code> and <code>7 ↔ (1, 3)</code>. Multiply coordinate by
                coordinate: <code>(2·1 mod 3, 1·3 mod 4) = (2, 3)</code>. Look up row 2, column 3 in the table—bingo,{' '}
                <code>x = 11</code>! That parallel splitting trick is how RSA-CRT decrypts 4× faster.
              </p>
              <p>
                <strong>Why does uniqueness hold in general?</strong> Suppose <MathFormula tex="x" /> and{' '}
                <MathFormula tex="x'" /> land in the exact same cell, so <MathFormula tex="m_i \mid (x - x')" /> for
                every modulus <MathFormula tex="m_i" />. Because the moduli share no prime factors (pairwise coprime),
                their product <MathFormula tex="M = \prod m_i" /> must divide <MathFormula tex="x - x'" />, forcing{' '}
                <MathFormula tex="x \equiv x' \pmod M" />. And since the input set <MathFormula tex="\mathbb{Z}/M\mathbb{Z}" />{' '}
                and output grid <MathFormula tex="\prod \mathbb{Z}/m_i\mathbb{Z}" /> both have the exact same finite
                size <MathFormula tex="M" />, no collisions automatically means every single cell gets filled! Notice
                one subtle word in the theorem: <strong>pairwise</strong> coprime. The triple{' '}
                <code>(6, 10, 15)</code> has an overall GCD of <code>1</code>, yet <em>no two</em> numbers in it are
                coprime—so CRT does <strong>not</strong> apply (just like <code>x ≡ 1 mod 4</code> forces odd{' '}
                <code>x</code> while <code>x ≡ 2 mod 6</code> forces even <code>x</code>, leaving zero solutions).
                Every single pair <MathFormula tex="(m_i, m_j)" /> must satisfy <MathFormula tex="\gcd(m_i, m_j) = 1" />.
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
            <>
              <p>
                Knowing a unique solution exists is nice—now how do we <em>compute</em> it without scanning up to{' '}
                <MathFormula tex="M" />? The classic trick (dating back to Sunzi around 400 CE!) is to build one
                &quot;switch&quot; number <MathFormula tex="e_i" /> for each equation that equals <code>1</code> on
                its own clock and <code>0</code> on every other clock—just like standard basis vectors{' '}
                <code>(1, 0, 0), (0, 1, 0), (0, 0, 1)</code> or Lagrange interpolation polynomials!
              </p>
              <p>
                Follow the 4 steps above on <code>x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7)</code>:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Kill other channels):</strong> Multiply all moduli to get{' '}
                  <MathFormula tex="M = 105" />, then drop modulus <MathFormula tex="m_i" /> to form{' '}
                  <MathFormula tex="M_i = M / m_i" />. For instance, <MathFormula tex="M_1 = 5 \cdot 7 = 35" /> is
                  automatically <code>0</code> mod 5 and <code>0</code> mod 7!
                </li>
                <li>
                  <strong>Step 2 (Normalize own channel to 1):</strong> Right now <MathFormula tex="M_1 = 35 \equiv 2 \pmod 3" />,
                  not 1. So invert it mod 3 using EEA: <MathFormula tex="y_1 = 2^{-1} \equiv 2 \pmod 3" />. Notice{' '}
                  <MathFormula tex="M_i" /> is guaranteed coprime to <MathFormula tex="m_i" /> because all moduli are
                  pairwise coprime.
                </li>
                <li>
                  <strong>Step 3 (Form switches):</strong> Multiply to get <MathFormula tex="e_1 = 35 \cdot 2 = 70" />,{' '}
                  <MathFormula tex="e_2 = 21 \cdot 1 = 21" />, and <MathFormula tex="e_3 = 15 \cdot 1 = 15" />. Check
                  each switch mod (3, 5, 7): they are literally <code>(1, 0, 0)</code>, <code>(0, 1, 0)</code>, and{' '}
                  <code>(0, 0, 1)</code>!
                </li>
                <li>
                  <strong>Step 4 (Blend &amp; reduce):</strong> Multiply each switch by its target remainder and add:{' '}
                  <code>2·70 + 3·21 + 2·15 = 233 ≡ 23 (mod 105)</code>. Quick sanity check: <code>23 = 7·3 + 2</code>,{' '}
                  <code>23 = 4·5 + 3</code>, <code>23 = 3·7 + 2</code>—every single equation matches! Even cooler: once
                  the switches <code>(70, 21, 15)</code> are precomputed for moduli <code>(3, 5, 7)</code>, solving a{' '}
                  <em>new</em> target like <code>(1, 0, 1)</code> takes just one dot product:{' '}
                  <code>1·70 + 0·21 + 1·15 = 85</code> (check: <code>85 mod 3 = 1, 85 mod 5 = 0, 85 mod 7 = 1</code>)!
                </li>
              </ul>
            </>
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
            <>
              <p>
                The basis formula <MathFormula tex="\sum a_i M_i y_i \bmod M" /> is great on paper, but ugly in code
                when <MathFormula tex="M" /> is huge: every term multiplies up to <MathFormula tex="M" /> and then
                divides by giant <MathFormula tex="M" />. <strong>Garner&apos;s algorithm</strong> dodges that by
                expressing the answer in <strong>mixed-radix form</strong> (like hours, minutes, seconds instead of
                total seconds): <MathFormula tex="x = v_0 + v_1 m_0 + v_2 m_0 m_1 + \dots" /> with each digit{' '}
                <MathFormula tex="0 \le v_i &lt; m_i" />.
              </p>
              <p>
                Hand-trace the Python loop on our exact same puzzle—<code>rems = [2, 3, 2]</code>,{' '}
                <code>mods = [3, 5, 7]</code>—to watch every step stay tiny:
              </p>
              <ul>
                <li>
                  <strong>i = 0 (mod 3):</strong> No inner loop runs, so <MathFormula tex="v_0 = 2" />.
                </li>
                <li>
                  <strong>i = 1 (mod 5):</strong> We need <MathFormula tex="v_0 + v_1 \cdot 3 \equiv 3 \pmod 5" />.
                  Line 10 subtracts <code>2</code> and multiplies by <MathFormula tex="3^{-1} \equiv 2 \pmod 5" />:{' '}
                  <MathFormula tex="v_1 = (3 - 2) \cdot 2 \bmod 5 = 2" />.
                </li>
                <li>
                  <strong>i = 2 (mod 7):</strong> We peel off <MathFormula tex="v_0 = 2" /> (multiply by{' '}
                  <MathFormula tex="3^{-1} \equiv 5 \pmod 7" /> → <code>(2 - 2)·5 = 0</code>), then peel off{' '}
                  <MathFormula tex="v_1 = 2" /> (multiply by <MathFormula tex="5^{-1} \equiv 3 \pmod 7" /> →{' '}
                  <code>(0 - 2)·3 = -6 ≡ 1 mod 7</code>). So <MathFormula tex="v_2 = 1" />!
                </li>
                <li>
                  <strong>Assemble (lines 12–16):</strong>{' '}
                  <MathFormula tex="x = 2 + 2 \cdot 3 + 1 \cdot (3 \cdot 5) = 2 + 6 + 15 = 23" />!
                </li>
              </ul>
              <p>
                Not a single operation inside the inner loop ever touched <code>M = 105</code>—only tiny remainders mod
                3, 5, and 7! Each inner iteration <code>j</code> peels off the term <code>{'v_j · m₀…m_{j-1}'}</code> by
                subtracting <code>v_j</code> and dividing by <code>m_j</code> (multiplying by{' '}
                <MathFormula tex="m_j^{-1} \bmod m_i" />). For fixed moduli, you precompute those pairwise inverses
                once, leaving just <MathFormula tex="O(k^2)" /> small modular multiplications. Notice too that the
                2-modulus case (<MathFormula tex="m_0 = q, m_1 = p" />) is the exact recombination formula inside
                production <strong>RSA-CRT</strong>:{' '}
                <MathFormula tex="m = m_q + q \cdot ((q^{-1} \bmod p)(m_p - m_q) \bmod p)" />.
              </p>
            </>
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
              Think of non-coprime moduli as two gears sharing a common divisor: they can only line up if they agree
              modulo <MathFormula tex="\gcd(m_1, m_2)" /> (here, both even or both odd). When{' '}
              <MathFormula tex="\gcd(m_1, m_2) \mid (a_1 - a_2)" /> passes, the pair merges into a single congruence
              modulo <MathFormula tex="\text{lcm}(m_1, m_2)" /> (30, not 60!). That lets you merge arbitrary lists of
              congruences pairwise even when moduli share factors.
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
                Every single theorem from Chapter 5 clicks together right here inside <strong>RSA</strong>—the algorithm
                securing TLS handshakes, code signing, and SSH keys worldwide:
              </p>
              <ol>
                <li>
                  <strong>Miller–Rabin</strong> picks two giant secret primes <MathFormula tex="p, q" />; publish{' '}
                  <MathFormula tex="N = pq" /> and keep <MathFormula tex="\varphi(N) = (p - 1)(q - 1)" /> secret.
                </li>
                <li>
                  Choose public exponent <MathFormula tex="e = 65537" /> (<MathFormula tex="2^{16} + 1" />, super fast
                  to raise to!) and use <strong>EEA</strong> to compute private exponent{' '}
                  <MathFormula tex="d = e^{-1} \bmod \varphi(N)" />.
                </li>
                <li>
                  <strong>Euler + CRT prove decryption works:</strong> since <MathFormula tex="ed = 1 + k(p-1)(q-1)" />,{' '}
                  Fermat ensures <MathFormula tex="m^{ed} \equiv m \pmod p" /> (even when <MathFormula tex="p \mid m" />,
                  since both sides are 0!) and identically mod <MathFormula tex="q" />. CRT lifts both back to{' '}
                  <MathFormula tex="m^{ed} \equiv m \pmod N" />!
                </li>
              </ol>
              <p>
                Now look at the bar chart to see why <strong>RSA-CRT</strong> delivers a <strong>4× speedup</strong>.
                With schoolbook multiplication, multiplying two <code>k</code>-bit numbers takes{' '}
                <MathFormula tex="O(k^2)" /> bit-ops, and a <code>k</code>-bit exponent requires ~<code>k</code>{' '}
                steps—so cost scales as <MathFormula tex="O(k^3)" />. Splitting one 2048-bit exponentiation into two
                1024-bit exponentiations mod <MathFormula tex="p" /> and mod <MathFormula tex="q" /> (with exponents
                shrunk via Fermat to <MathFormula tex="d_p = d \bmod (p-1)" /> and{' '}
                <MathFormula tex="d_q = d \bmod (q-1)" />) cuts work to{' '}
                <MathFormula tex="2 \times (1/2)^3 = 1/4" />—four times faster! Recombining via 2-modulus Garner costs
                almost nothing.
              </p>
              <p>
                Just remember the dramatic Bellcore warning below the chart: if a single voltage glitch flips a bit
                while computing <MathFormula tex="m_p" /> (leaving <MathFormula tex="m_q" /> intact), the returned value{' '}
                <MathFormula tex="\hat{m}" /> still agrees with <MathFormula tex="c" /> mod <MathFormula tex="q" />{' '}
                after raising to <MathFormula tex="e" />, while disagreeing mod <MathFormula tex="p" />. So{' '}
                <MathFormula tex="\gcd(\hat{m}^e - c, N)" /> leaks secret prime <MathFormula tex="q" /> in one shot!
              </p>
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
                Spend a few minutes testing yourself across all four interactive presets—always lock in a prediction at{' '}
                <strong>Step 1 (Inspect &amp; Predict)</strong> before stepping forward so your intuition actually gets
                challenged!
              </p>
              <ol>
                <li>
                  <strong>EEA Modular Inverse:</strong> Watch the forward division column run{' '}
                  <code>35 → 11 → 2 → 1 → 0</code>, then see Bézout back-substitution unwind on the right to produce{' '}
                  <MathFormula tex="11^{-1} \equiv 16 \pmod{35}" />. Verify <MathFormula tex="11 \cdot 16 = 176 = 5 \cdot 35 + 1" />.
                </li>
                <li>
                  <strong>Zero-Divisor Trap:</strong> Notice how the 15 residue boxes light up: multiples of 6 only
                  ever land on <code>&#123;0, 3, 6, 9, 12&#125;</code> and jump right over <code>1</code>. That is the
                  visual proof that <MathFormula tex="6^{-1} \bmod 15" /> cannot exist because{' '}
                  <MathFormula tex="\gcd(6, 15) = 3 \nmid 1" />.
                </li>
                <li>
                  <strong>Euler Totient φ(n):</strong> Watch the 4-step power cycle{' '}
                  <code>1 → 3 → 9 → 7 → 1</code> mod 10. Pause on Step 3 and notice how exponent <code>100</code> is
                  reduced modulo <MathFormula tex="\varphi(10) = 4" />—never modulo <code>10</code>!
                </li>
                <li>
                  <strong>CRT Reconstruction:</strong> Trace each of the three rows (mod 3, mod 5, mod 7) building its
                  own switch term (<code>140</code>, <code>63</code>, <code>30</code>), summing to <code>233</code>, and
                  reducing mod <code>105</code> to recover the unique answer <MathFormula tex="x = 23" />.
                </li>
              </ol>
              <p>
                <strong>Solo self-check after finishing the lab:</strong> Grab scratch paper and verify you can do all
                four tasks without peeking: (1) find <MathFormula tex="7^{-1} \bmod 26" /> using the two-row EEA table
                (hint: <code>15</code>, since <code>7·15 = 105 = 4·26 + 1</code>); (2) explain in one sentence why{' '}
                <code>8</code> has no inverse mod <code>20</code>; (3) compute <MathFormula tex="7^{100} \bmod 10" />{' '}
                using <MathFormula tex="\varphi(10) = 4" />; and (4) solve{' '}
                <code>x ≡ 1 (mod 3), x ≡ 2 (mod 4)</code> (answer: <code>10 mod 12</code>). If all four feel natural,
                you have mastered Chapter 5!
              </p>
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
              This is a textbook example of how number theory meets hardware security. Because{' '}
              <MathFormula tex="e = 65537 = 2^{16} + 1" /> has only two <code>1</code>-bits in binary, checking{' '}
              <MathFormula tex="\hat{s}^e \equiv m \pmod N" /> before returning the signature costs just 16 squarings
              and 1 multiplication—less than 1% overhead to completely shut down a single-glitch total key compromise!
            </p>
          ),
        },
      ],
    },
  ],
};
