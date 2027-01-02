import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function EverydayAlgebraPrimerSvg() {
  const concepts = [
    {
      sym: '(S, ★)',
      title: 'Set + Op',
      desc: 'A bag of values S plus a rule ★ combining two values.',
      color: 'var(--text)',
    },
    {
      sym: 'a★b ∈ S',
      title: 'Closure',
      desc: 'Result stays inside S — never escapes to a new type.',
      color: 'var(--teal)',
    },
    {
      sym: '(a★b)★c',
      title: 'Associativity',
      desc: '= a★(b★c). Grouping does not matter → parallelizable!',
      color: 'var(--accent)',
    },
    {
      sym: 'a★b = b★a',
      title: 'Commutative',
      desc: 'Order does not matter (optional! strings lack this).',
      color: 'var(--purple)',
    },
    {
      sym: 'e',
      title: 'Identity',
      desc: 'Neutral element: e★a = a★e = a (0 for +, 1 for ×).',
      color: 'var(--ok)',
    },
    {
      sym: 'a⁻¹',
      title: 'Inverse',
      desc: 'Undo button: a★a⁻¹ = e (−a for +, 1/a for × if ≠0).',
      color: 'var(--warn)',
    },
  ];

  const ladder = [
    { label: 'Semigroup', rule: 'Closure + Assoc', ex: '(ℤ>0, +)', color: 'var(--text-muted)', bg: 'var(--bg-subtle)' },
    { label: 'Monoid', rule: '+ Identity e', ex: '(Strings, ++, "")', color: 'var(--teal)', bg: 'var(--teal-soft)' },
    { label: 'Group', rule: '+ Every a⁻¹', ex: '(ℤ, +, 0)', color: 'var(--purple)', bg: 'var(--purple-soft)' },
    { label: 'Ring', rule: '+ & × together', ex: '(ℤ/6ℤ, +, ×)', color: 'var(--accent)', bg: 'var(--accent-soft)' },
    { label: 'Field', rule: '÷ by ≠0 works', ex: '𝔽₅, GF(2⁸)', color: 'var(--ok)', bg: 'var(--ok-soft)' },
  ];

  return (
    <svg
      viewBox="0 0 820 268"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English starter guide to algebraic symbols, the six core properties, concrete examples including why 4 has no inverse mod 6, and the ladder from Semigroup to Field"
    >
      {/* Left card: 6 Core Building Blocks */}
      <rect x="12" y="10" width="448" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Plain-English Vocabulary: A Set + One or Two Rules
      </text>
      {concepts.map((c, idx) => {
        const y = 44 + idx * 22.5;
        return (
          <g key={c.sym}>
            <rect x="24" y={y} width="76" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x="62" y={y + 12.5} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={c.color}>
              {c.sym}
            </text>
            <text x="108" y={y + 12.5} fontSize="9" fontWeight="700" fill={c.color}>
              {c.title}:
            </text>
            <text x="184" y={y + 12.5} fontSize="8.7" fill="var(--text-secondary)">
              {c.desc}
            </text>
          </g>
        );
      })}

      {/* Right card: Tiny Concrete Examples */}
      <rect x="472" y="10" width="336" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="486" y="32" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        Three Tiny Examples You Can Check Now
      </text>

      <rect x="486" y="42" width="308" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="498" y="57" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        (ℤ, +)  All integers with addition
      </text>
      <text x="498" y="72" fontSize="8.6" fill="var(--text-secondary)">
        Identity is 0; inverse of a is −a. Forms an Abelian Group!
      </text>

      <rect x="486" y="88" width="308" height="40" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="498" y="103" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        (ℤ₅, +, ×) = 𝔽₅  Clock arithmetic mod 5
      </text>
      <text x="498" y="119" fontSize="8.6" fill="var(--text-secondary)">
        2·3≡1, 4·4≡1 (mod 5). Every ≠0 has an inverse → a Field!
      </text>

      <rect x="486" y="136" width="308" height="40" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="498" y="151" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Why 4 has NO inverse mod 6 (ℤ₆ fails!)
      </text>
      <text x="498" y="167" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        4·0=0, 4·1=4, 4·2=2, 4·3=0, 4·4=4, 4·5=2 (never 1!)
      </text>

      {/* Bottom strip: The Structure Ladder */}
      <rect x="12" y="196" width="796" height="62" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="213" fontSize="9.4" fontWeight="700" fill="var(--text-muted)">
        NOTATION GUIDE:  𝔽ₚ = integers mod prime p   ·   𝔽₂ₖ / GF(2ᵏ) = k-bit polynomial field   ·   Each step adds one superpower →
      </text>
      {ladder.map((step, i) => {
        const x = 24 + i * 156;
        return (
          <g key={step.label}>
            <rect x={x} y="220" width="144" height="30" rx="6" fill={step.bg} stroke={step.color} strokeWidth="1.3" />
            <text x={x + 72} y="233" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={step.color}>
              {step.label}
            </text>
            <text x={x + 72} y="245" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {step.rule} · {step.ex}
            </text>
            {i < ladder.length - 1 && (
              <text x={x + 150} y="239" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">
                →
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function MonoidLadderSvg() {
  const tiers = [
    {
      name: 'Semigroup',
      ops: '(S, •)',
      axioms: 'Closure + Associativity',
      ex1: '(ℤ>0, +)',
      ex2: 'no identity 0',
      color: 'var(--text-muted)',
      bg: 'var(--bg-subtle)',
    },
    {
      name: 'Monoid',
      ops: '(M, •, e)',
      axioms: '+ Identity element e',
      ex1: '(Strings, ++, "")',
      ex2: 'parallel prefix scan',
      color: 'var(--teal)',
      bg: 'var(--teal-soft)',
    },
    {
      name: 'Semiring',
      ops: '(S, ⊕, ⊗, 0, 1)',
      axioms: 'Two Monoids + Distrib.',
      ex1: '(ℝ∪{∞}, min, +, ∞, 0)',
      ex2: 'shortest paths',
      color: 'var(--accent)',
      bg: 'var(--accent-soft)',
    },
    {
      name: 'Group',
      ops: '(G, •, e, ⁻¹)',
      axioms: 'Monoid + Every g⁻¹',
      ex1: '(ℤ/nℤ, +), S₃, 𝔽ₚ×',
      ex2: 'invertible symmetry',
      color: 'var(--purple)',
      bg: 'var(--purple-soft)',
    },
    {
      name: 'Field',
      ops: '(F, +, ·, 0, 1)',
      axioms: 'Abelian + & ≠0 Mul Grp',
      ex1: '𝔽ₚ, GF(2⁸), ℝ, ℚ',
      ex2: 'exact division',
      color: 'var(--ok)',
      bg: 'var(--ok-soft)',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Algebraic hierarchy ladder from Semigroup to Monoid, Semiring, Group, and Field"
    >
      <rect x="10" y="10" width="800" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--text)">
        The Algebraic Axiom Ladder: Adding Structure One Invariant at a Time
      </text>

      {tiers.map((t, i) => {
        const x = 22 + i * 156;
        return (
          <g key={t.name}>
            <rect x={x} y="46" width="144" height="126" rx="8" fill={t.bg} stroke={t.color} strokeWidth="1.5" />
            <text x={x + 72} y="68" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={t.color}>
              {t.name}
            </text>
            <text x={x + 72} y="88" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {t.ops}
            </text>
            <line x1={x + 12} y1="98" x2={x + 132} y2="98" stroke="var(--border)" />
            <text x={x + 72} y="116" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
              {t.axioms}
            </text>
            <text x={x + 72} y="139" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
              {t.ex1}
            </text>
            <text x={x + 72} y="156" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)">
              {t.ex2}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function TropicalShortestPathSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="3-node weighted graph and its adjacency matrix W illustrating tropical min plus matrix multiplication for shortest paths"
    >
      {/* Left: Directed Weighted Graph */}
      <rect x="12" y="10" width="320" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        Weighted Graph G (3 Nodes)
      </text>

      {/* Edges */}
      <line x1="82" y1="74" x2="246" y2="74" stroke="var(--ok)" strokeWidth="2" />
      <text x="164" y="64" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        w(0→1) = 2
      </text>

      <line x1="258" y1="90" x2="178" y2="146" stroke="var(--ok)" strokeWidth="2" />
      <text x="252" y="128" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        1→2: 3
      </text>

      <line x1="76" y1="90" x2="154" y2="146" stroke="var(--border-strong)" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="80" y="128" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0→2: 9
      </text>

      {[
        { id: '0', x: 68, y: 74 },
        { id: '1', x: 262, y: 74 },
        { id: '2', x: 165, y: 154 },
      ].map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r="17" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            v{n.id}
          </text>
        </g>
      ))}

      <text x="172" y="189" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Self-loops W[i,i] = 0 · No edge = ∞
      </text>

      {/* Right: Tropical Matrix Equation */}
      <rect x="348" y="10" width="460" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="364" y="32" fontSize="11" fontWeight="700" fill="var(--teal)">
        Tropical Semiring Matrix Multiply:  W ⊗ W  (⊕ = min,  ⊗ = +)
      </text>

      <rect x="364" y="44" width="428" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="378" y="62" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        W = [ [0, 2, 9],  [∞, 0, 3],  [4, ∞, 0] ]
      </text>
      <text x="378" y="79" fontSize="8.6" fill="var(--text-muted)">
        Row 0 = outgoing edges from v₀ · Col 2 = incoming edges to v₂
      </text>

      <rect x="364" y="96" width="428" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="378" y="114" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Standard: (A · B)[i, j] = Σ_k (A[i, k] × B[k, j])
      </text>
      <text x="378" y="132" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Tropical: (W ⊗ W)[i, j] = min_k (W[i, k] + W[k, j])
      </text>

      <rect x="364" y="149" width="428" height="42" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="378" y="166" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Entry [0, 2]: min(0+9, 2+3, 9+0) = min(9, 5, 9) = 5 (via v₁)
      </text>
      <text x="378" y="182" fontSize="8.6" fill="var(--text-secondary)">
        Same matrix-squaring loop computes All-Pairs Shortest Paths!
      </text>
    </svg>
  );
}

function CosetPartitionSvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Lagrange Theorem coset partition of multiplicative group mod 7 into two disjoint cosets of size 3"
    >
      <rect x="10" y="10" width="800" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--purple)">
        Lagrange’s Theorem Visualized:  G = (ℤ/7ℤ)×  (|G| = 6) Partitioned by Subgroup H = ⟨2⟩
      </text>

      {/* Coset 1: H */}
      <rect x="26" y="48" width="374" height="82" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="42" y="70" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Coset 1·H = H = &#123; 1, 2, 4 &#125;   (|H| = 3)
      </text>
      <text x="42" y="92" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        2⁰≡1, 2¹≡2, 2²≡4, 2³≡1  (closed subgroup)
      </text>
      <text x="42" y="114" fontSize="9" fill="var(--text-muted)">
        Contains identity e = 1 · Every element stays in H
      </text>

      {/* Coset 2: 3H */}
      <rect x="420" y="48" width="374" height="82" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="436" y="70" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Coset 3·H = &#123; 3, 6, 5 &#125;   (|3H| = 3)
      </text>
      <text x="436" y="92" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        3·1=3,  3·2=6,  3·4=12≡5 (mod 7)
      </text>
      <text x="436" y="114" fontSize="9" fill="var(--text-muted)">
        Exact same size |3H| = |H| via 1-to-1 map h ↦ 3h
      </text>

      <rect x="26" y="142" width="768" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="410" y="158" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Disjoint Union (no overlap): H ⊔ 3H = &#123;1,2,3,4,5,6&#125;  ⇒  |G| = [G : H]·|H| = 2 × 3 = 6
      </text>
      <text x="410" y="171" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        [G : H] = number of equal-sized coset blocks · Therefore |H| ALWAYS divides |G|!
      </text>
    </svg>
  );
}

function PolynomialQuotientPrimerSvg() {
  const addRows = [
    ['0', '1', 'x', 'x+1'],
    ['1', '0', 'x+1', 'x'],
    ['x', 'x+1', '0', '1'],
    ['x+1', 'x', '1', '0'],
  ];
  const mulRows = [
    ['0', '0', '0', '0'],
    ['0', '1', 'x', 'x+1'],
    ['0', 'x', 'x+1', '1'],
    ['0', 'x+1', '1', 'x'],
  ];
  const hdrs = ['0', '1', 'x', 'x+1'];

  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Concrete 4 by 4 addition and multiplication tables for GF(4) equals F_2[x] mod (x^2 + x + 1) alongside analogy to integers mod a prime"
    >
      {/* Top Analogy Banner */}
      <rect x="12" y="10" width="796" height="44" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="26" y="29" fontSize="10" fontWeight="700" fill="var(--accent)">
        Analogy:  Integers ℤ mod prime p  ⟺  Polynomials 𝔽ₚ[x] mod irreducible polynomial f(x)
      </text>
      <text x="26" y="45" fontSize="8.5" fill="var(--text-secondary)">
        Irreducible f(x) = cannot be factored over 𝔽ₚ (like a prime number!). For GF(4), pick f(x) = x² + x + 1 so x² ≡ x + 1.
      </text>

      {/* Left: GF(4) Addition (XOR) Table */}
      <rect x="12" y="64" width="390" height="148" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="26" y="84" fontSize="10.5" fontWeight="700" fill="var(--teal)">
        GF(4) Addition Table: Bitwise XOR (1 + 1 = 0)
      </text>
      {hdrs.map((h, c) => (
        <text key={`ah-${c}`} x={108 + c * 70} y="102" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          + {h}
        </text>
      ))}
      {addRows.map((row, r) => (
        <g key={`ar-${r}`}>
          <text x="48" y={123 + r * 22} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {hdrs[r]}
          </text>
          {row.map((val, c) => (
            <g key={`ac-${r}-${c}`}>
              <rect
                x={77 + c * 70}
                y={109 + r * 22}
                width="62"
                height="19"
                rx="4"
                fill={val === '0' ? 'var(--teal-soft)' : 'var(--bg-subtle)'}
                stroke={val === '0' ? 'var(--teal)' : 'var(--border)'}
              />
              <text
                x={108 + c * 70}
                y={122 + r * 22}
                textAnchor="middle"
                fontSize="9"
                fontWeight={val === '0' ? 700 : 500}
                fontFamily="var(--font-mono)"
                fill={val === '0' ? 'var(--teal)' : 'var(--text)'}
              >
                {val}
              </text>
            </g>
          ))}
        </g>
      ))}
      <text x="207" y="204" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Notice every element is its own additive inverse (a + a = 0)!
      </text>

      {/* Right: GF(4) Multiplication Table */}
      <rect x="418" y="64" width="390" height="148" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="432" y="84" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        GF(4) Multiplication Table: mod (x² + x + 1)
      </text>
      {hdrs.map((h, c) => (
        <text key={`mh-${c}`} x={514 + c * 70} y="102" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          × {h}
        </text>
      ))}
      {mulRows.map((row, r) => (
        <g key={`mr-${r}`}>
          <text x="454" y={123 + r * 22} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {hdrs[r]}
          </text>
          {row.map((val, c) => {
            const inv = val === '1' && r > 0;
            return (
              <g key={`mc-${r}-${c}`}>
                <rect
                  x={483 + c * 70}
                  y={109 + r * 22}
                  width="62"
                  height="19"
                  rx="4"
                  fill={inv ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                  stroke={inv ? 'var(--ok)' : 'var(--border)'}
                />
                <text
                  x={514 + c * 70}
                  y={122 + r * 22}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight={inv ? 700 : 500}
                  fontFamily="var(--font-mono)"
                  fill={inv ? 'var(--ok)' : 'var(--text)'}
                >
                  {val}
                </text>
              </g>
            );
          })}
        </g>
      ))}
      <text x="613" y="204" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Every nonzero row has a 1: x·(x+1) = x²+x ≡ (x+1)+x = 1!
      </text>
    </svg>
  );
}

function Gf4VsZ4Svg() {
  const z4Rows = [
    ['0', '0', '0', '0'],
    ['0', '1', '2', '3'],
    ['0', '2', '0', '2'],
    ['0', '3', '2', '1'],
  ];
  const gf4Rows = [
    ['0', '0', '0', '0'],
    ['0', '1', 'x', 'x+1'],
    ['0', 'x', 'x+1', '1'],
    ['0', 'x+1', '1', 'x'],
  ];
  const headers = ['0', '1', '2', '3'];
  const gfHeaders = ['0', '1', 'x', 'x+1'];

  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of multiplication tables for Z/4Z which has zero divisors versus GF(4) which is a field"
    >
      {/* Left: Z/4Z (NOT a field) */}
      <rect x="12" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        ℤ/4ℤ Multiplication (NOT a Field: 2·2 ≡ 0!)
      </text>
      {headers.map((h, c) => (
        <text key={`z4h-${c}`} x={106 + c * 68} y="53" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          × {h}
        </text>
      ))}
      {z4Rows.map((row, r) => (
        <g key={`z4r-${r}`}>
          <text x="48" y={78 + r * 28} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {headers[r]}
          </text>
          {row.map((val, c) => {
            const trap = r === 2 && c === 2;
            return (
              <g key={`z4c-${r}-${c}`}>
                <rect
                  x={76 + c * 68}
                  y={61 + r * 28}
                  width="60"
                  height="23"
                  rx="4"
                  fill={trap ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
                  stroke={trap ? 'var(--warn)' : 'var(--border)'}
                />
                <text
                  x={106 + c * 68}
                  y={76 + r * 28}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight={trap ? 700 : 500}
                  fontFamily="var(--font-mono)"
                  fill={trap ? 'var(--warn)' : 'var(--text)'}
                >
                  {val}
                </text>
              </g>
            );
          })}
        </g>
      ))}
      <text x="206" y="184" textAnchor="middle" fontSize="8.4" fill="var(--warn)">
        Row 2 has no 1 — cannot divide by 2 mod 4!
      </text>

      {/* Right: GF(4) (IS a field!) */}
      <rect x="420" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="31" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        GF(4) = 𝔽₂[x]/(x²+x+1)  (Every ≠0 has inverse!)
      </text>
      {gfHeaders.map((h, c) => (
        <text key={`gf4h-${c}`} x={516 + c * 68} y="53" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          {h}
        </text>
      ))}
      {gf4Rows.map((row, r) => (
        <g key={`gf4r-${r}`}>
          <text x="456" y={78 + r * 28} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {gfHeaders[r]}
          </text>
          {row.map((val, c) => {
            const inv = val === '1' && r > 0;
            return (
              <g key={`gf4c-${r}-${c}`}>
                <rect
                  x={486 + c * 68}
                  y={61 + r * 28}
                  width="60"
                  height="23"
                  rx="4"
                  fill={inv ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                  stroke={inv ? 'var(--ok)' : 'var(--border)'}
                />
                <text
                  x={516 + c * 68}
                  y={76 + r * 28}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight={inv ? 700 : 500}
                  fontFamily="var(--font-mono)"
                  fill={inv ? 'var(--ok)' : 'var(--text)'}
                >
                  {val}
                </text>
              </g>
            );
          })}
        </g>
      ))}
      <text x="614" y="184" textAnchor="middle" fontSize="8.4" fill="var(--ok)">
        Every nonzero row contains 1 — exact division works!
      </text>
    </svg>
  );
}

export const algebraicStructuresGroupsRingsTopic: Topic = {
  id: 'algebraic-structures-groups-rings',
  number: '6.1',
  title: 'Monoids, Semirings, Groups & Polynomial Quotient Fields',
  summary:
    'Start from a plain-English vocabulary primer and climb the algebraic ladder from Monoids and Tropical (min, +) Semirings up through Groups, Cosets, Lagrange’s Theorem, Primitive Roots, Ideals, and Galois Fields GF(pᵏ).',
  status: 'ready',
  sections: [
    {
      id: 'monoids-semigroups-semirings',
      number: '6.1.1',
      title: 'Semigroups, Monoids & Semirings (Tropical min/+ Intuition)',
      depth: 'concept',
      summary:
        'Build plain-English intuition for sets and binary operations, see why associativity plus an identity element (a Monoid)—without needing inverses—unlocks parallel prefix scans and MapReduce combiners, and discover how Tropical (min, +) Semirings turn shortest-path algorithms into matrix multiplication.',
      prerequisites: ['Chapter 3 (Sets, Binary Relations & Functions)', 'Chapter 5 (Modular Congruence Rings ℤ/mℤ)'],
      terms: [
        'Binary Operation & Closure',
        'Semigroup',
        'Monoid',
        'Semiring',
        'Tropical Semiring',
        'Parallel Prefix Scan',
      ],
      slides: [
        {
          id: 'everyday-algebra-symbol-primer',
          title: 'Why Abstract Algebra? From Everyday CS Tools to Clean Rules',
          subtitle: 'A zero-jargon starter guide to sets, binary operations, the structure ladder, and tiny examples',
          tag: 'Foundations · Zero-Jargon Start',
          fragments: 2,
          takeaway:
            'Abstract algebra names the smallest set of rules an operation satisfies—so one proven algorithm works identically for integers, strings, graph paths, checksums, AES encryption, and cloud erasure coding.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <EverydayAlgebraPrimerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. Everyday CS Superpowers Powered by Algebra
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>MapReduce folds &amp; GPU scans</strong> need only a Monoid.{' '}
                      <strong>Shortest paths</strong> use a Tropical Semiring.{' '}
                      <strong>CRC-32C checksums</strong> divide polynomials over bits.{' '}
                      <strong>AES encryption &amp; S3/Ceph erasure coding</strong> multiply bytes inside{' '}
                      <MathFormula tex="GF(2^8)" /> so every nonzero byte can be undone cleanly!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title">
                      2. Why We Don’t Jump Straight to Fields
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Each axiom you add restricts which operations qualify. Asking for inverses disqualifies{' '}
                      <code>max</code>, <code>min</code>, and string join—yet those operations still parallelize
                      beautifully! So we climb gently: <strong>Semigroup → Monoid → Semiring → Group → Ring → Field</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Welcome to Module 6! If words like <em>monoid</em>, <em>coset</em>, or <em>Galois field</em> sound
                intimidating, take a breath—you have already been using all of these ideas in everyday programming. This
                module simply gives crisp names to patterns you already know: combining logs across machines, finding
                shortest routes, verifying disk checksums, and doing arithmetic where division never loses precision.
              </p>
              <p>
                Read the top-left card line by line. A <strong>set + binary operation</strong> <code>(S, ★)</code> is
                just a data type <code>S</code> plus a two-argument combiner function <code>(a, b) =&gt; a ★ b</code>.{' '}
                <strong>Closure</strong> guarantees the output has the same type as the inputs.{' '}
                <strong>Associativity</strong> says you can regroup parentheses freely—the single law that lets a
                cluster or GPU turn a slow sequential loop into a balanced tree. <strong>Commutativity</strong> (order
                does not matter) is optional. The <strong>identity</strong> <code>e</code> is the neutral starting value
                for an empty fold (<code>0</code> for sum, <code>1</code> for product, <code>""</code> for string join).
                And an <strong>inverse</strong> <code>a⁻¹</code> is an exact undo button that gets you back to{' '}
                <code>e</code>.
              </p>
              <p>
                Now inspect the three concrete examples on the right. First, integers with addition{' '}
                <MathFormula tex="(\mathbb{Z}, +)" /> have identity <code>0</code> and inverses <code>-a</code>. Second,
                clock arithmetic mod 5, written <MathFormula tex="\mathbb{F}_5" />, lets every nonzero number be
                divided: to divide by <code>2</code>, just multiply by <code>3</code> because{' '}
                <MathFormula tex="2 \cdot 3 = 6 \equiv 1 \pmod 5" />. Third, watch why clock arithmetic mod 6 fails: if
                you multiply <code>4</code> by every single value <code>0, 1, 2, 3, 4, 5</code> mod 6, you only ever
                get <code>0, 4, 2, 0, 4, 2</code>—you <em>never</em> hit <code>1</code>! So <code>4</code> has no
                inverse mod 6.
              </p>
              <p>
                The bottom strip previews our whole journey. Keep the notation handy: <MathFormula tex="\mathbb{F}_p" />{' '}
                means integers mod a prime <code>p</code>, and <MathFormula tex="\mathbb{F}_{2^k}" /> (also written{' '}
                <MathFormula tex="GF(2^k)" />) means a <code>k</code>-bit finite field built from polynomials so every
                nonzero byte has an inverse. Let&apos;s step onto the first rung!
              </p>
            </>
          ),
          terms: ['Binary Operation & Closure', 'Semigroup', 'Monoid'],
        },
        {
          id: 'semigroups-monoids-parallel-scan',
          title: 'Semigroups & Monoids: Associativity Without Inverses',
          subtitle: 'Why parallel prefix scans, MapReduce combiners, and log aggregation only require a Monoid',
          tag: 'Concept · Section 6.1.1',
          fragments: 2,
          takeaway:
            'A Monoid (M, •, e) needs only closure, associativity ((a • b) • c = a • (b • c)), and an identity element e—no inverses required—which suffices to parallelize reductions across O(log n) tree depth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MonoidLadderSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Concrete Hand-Traceable Monoids
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>1. Max-Score Monoid:</strong> <MathFormula tex="(\mathbb{N}, \max, 0)" /> has identity{' '}
                      <MathFormula tex="0" /> (<MathFormula tex="\max(x, 0) = x" />) and is associative, even though{' '}
                      <MathFormula tex="\max" /> has <em>no inverses</em>!
                      <br />
                      <strong>2. String Concatenation:</strong> <MathFormula tex="(\Sigma^*, \mathbin{+\!+}, \varepsilon)" />{' '}
                      is associative (not commutative!) with empty string identity <MathFormula tex="\varepsilon" />.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title">Why CS Needs Monoids: Parallel Scan</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Sequential loop <code>acc = ((a₀ • a₁) • a₂) • a₃</code> takes <MathFormula tex="O(n)" /> depth.
                      Associativity lets a parallel tree-shaped prefix scan (Blelloch&apos;s up-sweep / down-sweep)
                      regroup as <code>(a₀ • a₁) • (a₂ • a₃)</code> in <MathFormula tex="O(\log n)" /> span, and
                      identity <code>e</code> pads empty partitions cleanly!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="IEEE-754 Floating-Point Addition Is NOT a Monoid!">
                  In 64-bit floating point (<code>f64</code>),{' '}
                  <code>(1e16 + (-1e16)) + 1.0 = 1.0</code>, whereas{' '}
                  <code>1e16 + ((-1e16) + 1.0) = 0.0</code> because <code>1.0</code> is rounded away against{' '}
                  <code>-1e16</code>! Parallel GPU reductions over floats change results when thread scheduling reorders
                  parentheses—breaking deterministic reproducibility in ML training and physics engines unless you use
                  compensated (Kahan/Kulisch) or fixed-point integer accumulators.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look across the five cards in the ladder diagram from left to right. You do <em>not</em> need to
                memorize the whole ladder in one sitting—just notice how each box copies the box to its left and snaps
                on one new guarantee. A <strong>Semigroup</strong> <MathFormula tex="(S, \bullet)" /> is simply closure
                plus associativity. Take positive integers <MathFormula tex="\{1, 2, 3, \dots\}" /> with addition: you
                can regroup parentheses freely, yet there is no <code>0</code> inside the set to act as an identity!
              </p>
              <p>
                Add that single neutral element <code>e</code> and you earn a <strong>Monoid</strong>{' '}
                <MathFormula tex="(M, \bullet, e)" />. Look at the two everyday examples right below the diagram. First,
                non-negative integers with <code>max</code> and identity <code>0</code>: if I tell you the maximum of
                two scores was <code>95</code>, you cannot undo <code>max</code> to recover the hidden score—there are
                no inverses! Yet you can still split a billion scores across 1,000 servers, take each shard&apos;s max
                (using <code>0</code> for empty shards), and combine them safely. Second, string concatenation with
                empty string <code>""</code> is associative but <em>not</em> commutative (<code>"ab" ++ "c"</code> equals{' '}
                <code>"a" ++ "bc"</code>, while <code>"a" ++ "b" ≠ "b" ++ "a"</code>).
              </p>
              <p>
                That explains the right-hand card: a MapReduce <code>Combiner</code>, Spark&apos;s{' '}
                <code>aggregateByKey</code>, or a GPU Blelloch prefix scan (a two-pass tree algorithm that builds
                partial totals going up the tree and distributes prefixes coming back down) turns an{' '}
                <MathFormula tex="O(n)" /> chain into <MathFormula tex="O(\log n)" /> parallel depth strictly because of
                associativity, and uses identity <code>e</code> for empty lanes.
              </p>
              <p>
                Finally, pause on the warning box—this bites production ML engineers constantly. Standard 64-bit
                floating-point addition is <em>not</em> truly associative because rounding destroys tiny numbers next to
                huge ones, as shown by <code>(1e16 + (-1e16)) + 1.0 = 1.0</code> versus{' '}
                <code>1e16 + ((-1e16) + 1.0) = 0.0</code>. Whenever a parallel GPU reduction changes summation order,
                your floats can drift bit-for-bit!
              </p>
            </>
          ),
          terms: ['Semigroup', 'Monoid', 'Parallel Prefix Scan'],
        },
        {
          id: 'semirings-tropical-shortest-paths',
          title: 'Semirings & Tropical (min, +) Shortest-Path Algebra',
          subtitle: 'Combining two monoids via distributivity turns Floyd–Warshall and Viterbi into generic matrix multiplication',
          tag: 'Concept · Section 6.1.1',
          fragments: 2,
          takeaway:
            'A Semiring (S, ⊕, ⊗, 0_S, 1_S) pairs a commutative addition monoid with a multiplication monoid where ⊗ distributes over ⊕ and 0_S annihilates—making (ℝ ∪ {∞}, min, +) compute shortest paths via matrix multiplication.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TropicalShortestPathSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Boolean Reachability</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="(\{0, 1\}, \lor, \land, 0, 1)" />: <MathFormula tex="(A^k)_{ij} = 1" /> iff a{' '}
                      <MathFormula tex="k" />-hop path exists from <MathFormula tex="i" /> to <MathFormula tex="j" />!
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Tropical (min, +)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="(\mathbb{R}\cup\{\infty\}, \min, +, \infty, 0)" />: additive identity{' '}
                      <MathFormula tex="\infty" /> satisfies <MathFormula tex="\min(x, \infty) = x" /> and annihilates{' '}
                      <MathFormula tex="x + \infty = \infty" />; multiplicative identity <MathFormula tex="0" /> gives{' '}
                      <MathFormula tex="x + 0 = x" />.
                    </p>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Viterbi (max, ×)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="([0, 1], \max, \times, 0, 1)" />: finds the highest-probability hidden Markov
                      path; taking <MathFormula tex="-\log" /> transforms it isomorphically into Tropical{' '}
                      <MathFormula tex="(\min, +)" />!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Distributivity &amp; Annihilation Check for Tropical (min, +)">
                  Does <MathFormula tex="+" /> distribute over <MathFormula tex="\min" />? Check:{' '}
                  <MathFormula tex="a + \min(b, c) = \min(a + b, a + c)" />—always true! Does the additive identity{' '}
                  <MathFormula tex="0_S = \infty" /> annihilate under <MathFormula tex="\otimes = +" />? Yes:{' '}
                  <MathFormula tex="a + \infty = \infty" />! Therefore Kleene’s algebraic path algorithm and matrix
                  squaring work identically on GraphBLAS sparse matrices across Boolean, Tropical, and arithmetic rings.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                What happens when you give a set <em>two</em> monoid operations—one playing the role of &quot;combine
                parallel alternatives&quot; (written <MathFormula tex="\oplus" />) and one playing the role of
                &quot;chain steps sequentially&quot; (written <MathFormula tex="\otimes" />)? You get a{' '}
                <strong>Semiring</strong>! The prefix <em>semi</em> simply reminds you that we do not require
                subtraction or additive inverses.
              </p>
              <p>
                Look at the 3-node graph on the left of the diagram. Going directly from <code>v0</code> to{' '}
                <code>v2</code> costs <code>9</code>, whereas detouring through <code>v1</code> costs{' '}
                <code>2 + 3 = 5</code>. Notice the matrix <MathFormula tex="W" /> on the right: its diagonal entries
                are <code>0</code> (zero cost to stay put), and missing edges (like <code>v1 → v0</code>) are{' '}
                <code>∞</code> (impossible route).
              </p>
              <p>
                Now replace ordinary sum <code>Σ</code> with <code>min</code> and ordinary multiply <code>×</code> with{' '}
                <code>+</code> inside standard matrix multiplication. To compute <MathFormula tex="(W \otimes W)[0, 2]" />,
                walk across all three choices of midpoint <code>k ∈ {'{0, 1, 2}'}</code>: staying at <code>v0</code> then
                jumping directly costs <code>0 + 9 = 9</code>; hopping via <code>v1</code> costs{' '}
                <code>2 + 3 = 5</code>; jumping directly then staying at <code>v2</code> costs <code>9 + 0 = 9</code>.
                Taking <code>min(9, 5, 9)</code> yields <code>5</code>! Notice how those diagonal <code>0</code>s
                (the multiplicative identity!) automatically preserve 1-hop paths so they compete fairly against 2-hop
                paths.
              </p>
              <p>
                Reveal the three cards below to see the payoff: Boolean reachability, Tropical shortest paths, and
                Viterbi most-likely-sequence decoding (used in speech recognition and bioinformatics) are the{' '}
                <em>exact same matrix-multiply loop</em> with different <MathFormula tex="(\oplus, \otimes)" />{' '}
                callbacks! That is the design behind GraphBLAS.
              </p>
            </>
          ),
          terms: ['Semiring', 'Tropical Semiring'],
        },
        {
          id: 'check-monoid-tropical',
          title: 'Diagnostic Check: Monoid Parallelism & Tropical Identities',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'In Tropical (min, +), the additive identity (neutral for min, annihilating for +) is +∞, while the multiplicative identity (neutral for +) is 0.',
          visual: (
            <CheckQuestion
              scenario="You are implementing a generic GraphBLAS all-pairs shortest-path kernel over the Tropical semiring S = (ℝ ∪ {+∞}, ⊕ = min, ⊗ = +) using sparse matrix multiplication C[i, j] = ⊕_k (A[i, k] ⊗ B[k, j])."
              prompt="Which pair of values (0_S, 1_S) MUST initialize missing off-diagonal entries (no edge) and diagonal entries (0-hop self-loops) so C = A ⊗ B computes exact shortest paths?"
              options={[
                {
                  id: 'a',
                  label: '0_S = 0 (missing edges) and 1_S = 1 (self-loops)',
                  detail: 'Confuses ordinary arithmetic identities (0, 1) with Tropical (min, +); 0 would win every min()!',
                },
                {
                  id: 'b',
                  label: '0_S = +∞ (missing edges) and 1_S = 0 (self-loops)',
                  detail: 'min(x, +∞) = x and x + (+∞) = +∞ (additive identity/annihilator), while x + 0 = x (multiplicative identity)!',
                },
                {
                  id: 'c',
                  label: '0_S = −∞ (missing edges) and 1_S = 0 (self-loops)',
                  detail: 'min(x, −∞) = −∞ would overwrite every real path weight with −∞.',
                },
                {
                  id: 'd',
                  label: 'Tropical (min, +) is not a semiring because min lacks additive inverses',
                  detail: 'Semirings only require a commutative monoid for ⊕, never additive inverses.',
                },
              ]}
              correctId="b"
              explanation="In (ℝ ∪ {+∞}, min, +), the ⊕ = min identity is +∞ because min(x, +∞) = x and x + (+∞) = +∞ (annihilation ensures absent edges contribute +∞ to min). The ⊗ = + identity is 0 because x + 0 = x (so diagonal 0-hop weights preserve existing paths)."
            />
          ),
          notes: (
            <p>
              Forgetting to initialize missing sparse matrix entries to <MathFormula tex="+\infty" /> (or leaving them
              zero-initialized by <code>calloc</code>) is the single most common bug when implementing GraphBLAS
              Tropical shortest-path kernels! Always test the two identity laws aloud: &quot;what value leaves{' '}
              <code>min</code> unchanged?&quot; (<MathFormula tex="+\infty" />) and &quot;what value leaves{' '}
              <code>+</code> unchanged?&quot; (<MathFormula tex="0" />).
            </p>
          ),
        },
      ],
    },
    {
      id: 'groups-cosets-lagrange-cyclic',
      number: '6.1.2',
      title: 'Groups, Cosets, Lagrange’s Theorem & Primitive Roots',
      depth: 'mechanism',
      summary:
        'Add inverses to form Groups, prove Lagrange’s Theorem via disjoint cosets, and understand cyclic primitive roots modulo prime p that power Diffie–Hellman and Number Theoretic Transforms.',
      prerequisites: ['Section 6.1.1 (Monoids)', 'Section 3.1.2 (Equivalence Relations & Partitions)', 'Chapter 5 (Modular Units (ℤ/mℤ)×)'],
      terms: [
        'Group / Abelian Group',
        'Subgroup',
        'Coset',
        'Lagrange’s Theorem',
        'Primitive Root',
      ],
      slides: [
        {
          id: 'group-axioms-abelian-symmetric',
          title: 'Group Axioms: Invertible Symmetry & Non-Abelian Permutations',
          subtitle: 'Every element has a unique two-sided inverse—enabling cancellation a·x = a·y ⇒ x = y',
          tag: 'Foundation · Section 6.1.2',
          fragments: 2,
          takeaway:
            'A Group (G, ·, e) is a Monoid where every g ∈ G has an inverse g⁻¹ ∈ G. Commutativity is optional: (ℤ/nℤ, +) and (𝔽ₚ×, ·) are Abelian, while permutation group S₃ is non-Abelian.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title">4 Group Axioms</div>
                  <ol style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Closure:</strong> <MathFormula tex="a \cdot b \in G" /></li>
                    <li><strong>Associativity:</strong> <MathFormula tex="(ab)c = a(bc)" /></li>
                    <li><strong>Identity:</strong> <MathFormula tex="\exists e: ea = ae = a" /></li>
                    <li><strong>Inverse:</strong> <MathFormula tex="\forall a,\exists a^{-1}: aa^{-1} = e" /></li>
                  </ol>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    Abelian Example: (ℤ/5ℤ)×
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Units <MathFormula tex="\{1, 2, 3, 4\}" /> mod 5 under multiplication: <MathFormula tex="1^{-1}=1" />,{' '}
                    <MathFormula tex="2^{-1}=3" /> (<MathFormula tex="2\cdot 3=6\equiv 1" />),{' '}
                    <MathFormula tex="4^{-1}=4" /> (<MathFormula tex="4^2=16\equiv 1" />). Order <MathFormula tex="|G| = 4" />.
                  </p>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Non-Abelian Example: S₃
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Permutations of 3 items (<MathFormula tex="|S_3| = 3! = 6" />). Swap <MathFormula tex="\sigma = (1\,2)" />{' '}
                    and <MathFormula tex="\tau = (2\,3)" />: <MathFormula tex="\sigma \circ \tau = (1\,2\,3)" /> sends{' '}
                    <MathFormula tex="1 \mapsto 2" />, whereas <MathFormula tex="\tau \circ \sigma = (1\,3\,2)" /> sends{' '}
                    <MathFormula tex="1 \mapsto 3" />!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Left &amp; Right Cancellation Law">
                  In any group <MathFormula tex="G" />, if <MathFormula tex="a \cdot x = a \cdot y" />, multiply both
                  sides on the left by <MathFormula tex="a^{-1}" /> to get <MathFormula tex="x = y" />! Consequently,
                  every row and column of a group’s Cayley multiplication table is a permutation of{' '}
                  <MathFormula tex="G" /> (the Sudoku property). Notice how <MathFormula tex="\mathbb{Z}/6\mathbb{Z}" />{' '}
                  under multiplication fails this (<MathFormula tex="2 \cdot 1 \equiv 2 \cdot 4 \pmod 6" />) because{' '}
                  <MathFormula tex="2" /> has no multiplicative inverse!
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div className="panel-box-title">Order of an Element: ord(g)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    In a finite group <MathFormula tex="G" />, the <strong>order</strong> <MathFormula tex="\operatorname{ord}(g)" />{' '}
                    is the smallest positive integer <MathFormula tex="k \ge 1" /> such that <MathFormula tex="g^k = e" />{' '}
                    (guaranteed finite by Pigeonhole Principle since <MathFormula tex="g^1, g^2, \dots" /> cannot all be
                    distinct!). In <MathFormula tex="(\mathbb{Z}/5\mathbb{Z})^\times" />,{' '}
                    <MathFormula tex="\operatorname{ord}(4) = 2" /> while <MathFormula tex="\operatorname{ord}(2) = 4" />.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Now we add the &quot;undo button&quot; axiom to a Monoid and obtain a <strong>Group</strong>. Compare the
                three cards side by side. The left card lists the four axioms cleanly—note that commutativity is{' '}
                <em>not</em> on the list! When <MathFormula tex="a \cdot b = b \cdot a" /> also holds, we honor Niels
                Abel by calling it an <strong>Abelian group</strong>.
              </p>
              <p>
                The middle card shows a tiny Abelian group: the invertible residues mod 5, written{' '}
                <MathFormula tex="(\mathbb{Z}/5\mathbb{Z})^\times = \{1, 2, 3, 4\}" />. (The superscript{' '}
                <code>×</code> always means &quot;keep only the elements that have a multiplicative inverse.&quot; For
                mod 6, dropping <code>0, 2, 3, 4</code> leaves only <code>{'{1, 5}'}</code>!) Every element pairs up with
                an inverse that multiplies back to <code>1</code>.
              </p>
              <p>
                The right card shows why commutativity is optional: the symmetry group <MathFormula tex="S_3" /> of all{' '}
                <code>3! = 6</code> ways to shuffle three slots. Remember that function composition{' '}
                <MathFormula tex="(\sigma \circ \tau)(x)" /> runs <strong>right-to-left</strong>—apply{' '}
                <MathFormula tex="\tau" /> first, then <MathFormula tex="\sigma" />. Trace <code>1</code> under{' '}
                <MathFormula tex="\sigma \circ \tau" />: first swap <code>(2 3)</code> leaves <code>1</code> alone,
                then swap <code>(1 2)</code> sends <code>1 → 2</code>. Now reverse the order to{' '}
                <MathFormula tex="\tau \circ \sigma" />: first swap <code>(1 2)</code> sends <code>1 → 2</code>, then
                swap <code>(2 3)</code> sends <code>2 → 3</code>! Same two swaps, completely different outputs.
              </p>
              <p>
                Finally, appreciate the cancellation callout and element order box. Because every element has an
                inverse, multiplying on the left lets you cancel cleanly—which guarantees every row and column of a
                group&apos;s multiplication table contains each element exactly once, like a solved Sudoku! And repeating
                any element <MathFormula tex="g" /> in a finite group must eventually hit <code>e</code>; the first step
                count <MathFormula tex="k" /> where <MathFormula tex="g^k = e" /> is called{' '}
                <MathFormula tex="\operatorname{ord}(g)" />.
              </p>
            </>
          ),
          terms: ['Group / Abelian Group'],
        },
        {
          id: 'cosets-and-lagrange-theorem',
          title: 'Subgroups, Cosets & Lagrange’s Theorem',
          subtitle: 'Why subgroup sizes and element orders always divide the group size |G|',
          tag: 'Foundation · Section 6.1.2',
          fragments: 2,
          takeaway:
            'Left cosets gH partition a finite group G into equal-sized disjoint blocks of size |H|, proving Lagrange’s Theorem: |H| divides |G|, ord(g) divides |G|, and g^|G| = e.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CosetPartitionSvg />
              <Fragment index={1}>
                <Derivation
                  title="Proof of Lagrange’s Theorem via Equivalence Classes (Chapter 3 Bridge)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Define Coset Equivalence Relation a ~ b',
                      tex: String.raw`a \sim b \iff a^{-1} b \in H \iff b \in aH`,
                      note: 'Check: reflexive (a⁻¹a = e ∈ H), symmetric (b⁻¹a = (a⁻¹b)⁻¹ ∈ H), transitive ((a⁻¹b)(b⁻¹c) = a⁻¹c ∈ H). Equivalence classes are literally the left cosets gH!',
                    },
                    {
                      label: 'Equicardinality Bijection φ_g : H → gH',
                      tex: String.raw`\varphi_g(h) = g \cdot h \quad \text{has inverse } \varphi_g^{-1}(y) = g^{-1} \cdot y \implies |gH| = |H|`,
                      note: 'Every coset has the exact same size |H|!',
                    },
                    {
                      label: 'Partition Sum & Corollaries',
                      tex: String.raw`|G| = [G : H] \cdot |H| \implies \operatorname{ord}(g) = |\langle g \rangle| \;\big|\; |G| \implies g^{|G|} = e`,
                      note: 'Specializing G = (ℤ/nℤ)× (order φ(n)) proves Euler’s Theorem a^φ(n) ≡ 1 (mod n) and Fermat’s Little Theorem a^(p−1) ≡ 1 (mod p) in one stroke!',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="Converse of Lagrange’s Theorem Is FALSE!">
                  <MathFormula tex="d \mid |G|" /> does NOT guarantee <MathFormula tex="G" /> has a subgroup of size{' '}
                  <MathFormula tex="d" />! The alternating group <MathFormula tex="A_4" /> (even permutations on 4 items)
                  has order <MathFormula tex="|A_4| = 12" />, and <MathFormula tex="6 \mid 12" />, yet{' '}
                  <MathFormula tex="A_4" /> has <em>no</em> subgroup of order <MathFormula tex="6" />! (By contrast,
                  cyclic groups DO have a unique subgroup of every divisor <MathFormula tex="d \mid |G|" />.)
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Lagrange&apos;s Theorem</strong> is one of the cleanest counting proofs in all of mathematics—and
                the picture at the top gives the entire argument away at a glance. Take the 6-element group{' '}
                <MathFormula tex="G = (\mathbb{Z}/7\mathbb{Z})^\times = \{1, 2, 3, 4, 5, 6\}" />. Pick element{' '}
                <code>2</code> and list its powers mod 7: <MathFormula tex="2^0 = 1, 2^1 = 2, 2^2 = 4" />, and{' '}
                <MathFormula tex="2^3 = 8 \equiv 1" /> loops right back! That miniature group inside{' '}
                <MathFormula tex="G" /> is a <strong>subgroup</strong> <MathFormula tex="H = \{1, 2, 4\}" /> of size{' '}
                <code>3</code>.
              </p>
              <p>
                Now pick any element <em>outside</em> <MathFormula tex="H" />—say <code>3</code>—and multiply every
                member of <MathFormula tex="H" /> by <code>3</code> mod 7. You get{' '}
                <code>3·1 = 3</code>, <code>3·2 = 6</code>, and <code>3·4 = 12 ≡ 5</code>, forming a shifted copy
                called the <strong>left coset</strong> <MathFormula tex="3H = \{3, 6, 5\}" />. Notice two magic facts:
                first, <MathFormula tex="H" /> and <MathFormula tex="3H" /> share <em>zero</em> elements; second, they
                have the <em>exact same size</em> (<code>3</code>), because multiplying by <code>3</code> is invertible
                (a 1-to-1 bijection). The symbol <MathFormula tex="\sqcup" /> just means &quot;disjoint union—combined
                with no overlap.&quot;
              </p>
              <p>
                Walk through the three-step Derivation below to see why this works for <em>every</em> finite group:
                cosets are equivalence classes (zero partial overlap), left-multiplication gives every coset the exact
                same size <MathFormula tex="|H|" />, so <MathFormula tex="|G|" /> is literally an integer multiple{' '}
                <MathFormula tex="[G : H] \cdot |H|" />! That single sentence proves both Euler&apos;s Theorem and
                Fermat&apos;s Little Theorem in one line—since <MathFormula tex="g^{\operatorname{ord}(g)} = e" /> and{' '}
                <MathFormula tex="\operatorname{ord}(g) \mid |G|" />, raising <MathFormula tex="g" /> to{' '}
                <MathFormula tex="|G|" /> always lands on <code>e</code>.
              </p>
              <p>
                Just remember the trap in the final callout: Lagrange&apos;s arrow goes <em>one way</em>. Knowing{' '}
                <code>6</code> divides <code>12</code> does not guarantee a subgroup of size <code>6</code> exists in a
                general group (like <MathFormula tex="A_4" />), though cyclic groups are well-behaved and do have one.
              </p>
            </>
          ),
          terms: ['Subgroup', 'Coset', 'Lagrange’s Theorem'],
        },
        {
          id: 'cyclic-groups-primitive-roots',
          title: 'Cyclic Groups & Primitive Roots Modulo p',
          subtitle: 'Every prime field multiplicative group 𝔽ₚ× is cyclic of order p − 1, enabling Diffie–Hellman and NTT',
          tag: 'Foundation · Section 6.1.2',
          fragments: 2,
          takeaway:
            'For every prime p, 𝔽ₚ× is cyclic (isomorphic to C_{p−1}) with φ(p − 1) primitive roots g satisfying ord_p(g) = p − 1; knowing the prime factorization of p − 1 lets you test primitivity in O(k log p) modular exponentiations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Element Orders in 𝔽₇× = {1, 2, 3, 4, 5, 6}  (|𝔽₇×| = p − 1 = 6)"
                columns={['Property', 'Value mod 7', 'Change vs Previous']}
                steps={[
                  {
                    label: 'g = 1',
                    summary: 'Identity element closes immediately at k = 1.',
                    state: { 'Element g': '1', 'Powers g¹, g², …': '1', 'ord₇(g) & Primitive?': '1 | 6  (No)' },
                  },
                  {
                    label: 'g = 2',
                    summary: '2¹=2, 2²=4, 2³=8≡1: generates 3-element subgroup {1, 2, 4}.',
                    state: { 'Element g': '2', 'Powers g¹, g², …': '2, 4, 1', 'ord₇(g) & Primitive?': '3 | 6  (No)' },
                  },
                  {
                    label: 'g = 3',
                    summary: '3¹=3, 3²=2, 3³=6, 3⁴=4, 3⁵=5, 3⁶=1: hits all 6 nonzero residues!',
                    status: 'ok',
                    state: { 'Element g': '3', 'Powers g¹, g², …': '3, 2, 6, 4, 5, 1', 'ord₇(g) & Primitive?': '6 = p−1  (PRIMITIVE ROOT ✓)' },
                  },
                  {
                    label: 'g = 5, 6',
                    summary: 'g=5 also has order 6 (since 5 ≡ 3⁵ and gcd(5,6)=1); g=6≡−1 has order 2.',
                    status: 'ok',
                    state: { 'Element g': '5 and 6', 'Powers g¹, g², …': '5: 5,4,6,2,3,1  |  6: 6,1', 'ord₇(g) & Primitive?': 'ord(5)=6 ✓, ord(6)=2' },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Fast Primitive-Root Criterion (Factoring p − 1)">
                  To verify whether <MathFormula tex="g" /> is a primitive root modulo prime <MathFormula tex="p" />,
                  factor <MathFormula tex="p - 1 = \prod_i q_i^{e_i}" />. By Lagrange’s Theorem,{' '}
                  <MathFormula tex="\operatorname{ord}_p(g) = p - 1" /> iff{' '}
                  <MathFormula tex="g^{(p-1)/q_i} \not\equiv 1 \pmod p" /> for <em>every</em> prime factor{' '}
                  <MathFormula tex="q_i \mid (p - 1)" />! For <MathFormula tex="p = 7" />,{' '}
                  <MathFormula tex="6 = 2 \cdot 3" />, so check <MathFormula tex="g^3 \not\equiv 1" /> and{' '}
                  <MathFormula tex="g^2 \not\equiv 1" />: <MathFormula tex="2^3 \equiv 1" /> fails, while{' '}
                  <MathFormula tex="3^3 \equiv 6 \not\equiv 1" /> and <MathFormula tex="3^2 \equiv 2 \not\equiv 1" />{' '}
                  pass!
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Subgroup Confinement &amp; Small-Subgroup Attacks in TLS/SSH">
                  If a Diffie–Hellman server picks a non-primitive element (or fails to validate a peer’s public key{' '}
                  <MathFormula tex="y" /> when <MathFormula tex="p - 1" /> has small factors), an attacker can send{' '}
                  <MathFormula tex="y" /> of small order <MathFormula tex="r" /> (e.g., <MathFormula tex="r = 2" /> or{' '}
                  <MathFormula tex="3" />) so <MathFormula tex="y^x \bmod p" /> leaks <MathFormula tex="x \bmod r" />—recovering
                  the secret key via Chinese Remainder Theorem (the Pohlig–Hellman attack)! Safe primes{' '}
                  <MathFormula tex="p = 2q + 1" /> (with prime <code>q</code>) or prime-order elliptic-curve encodings
                  like <code>Ristretto255</code> eliminate small subgroups completely.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A group is called <strong>cyclic</strong> when a single lucky element—a <strong>generator</strong> (or{' '}
                <strong>primitive root</strong>)—can produce <em>every single member</em> just by taking repeated
                powers. Step through the interactive trace for <MathFormula tex="\mathbb{F}_7^\times" />: element{' '}
                <code>1</code> stalls immediately at order <code>1</code>; element <code>2</code> only visits half the
                group (<code>{'{2, 4, 1}'}</code>, order <code>3</code>); then element <code>3</code> sweeps through
                every single nonzero residue (<code>3, 2, 6, 4, 5, 1</code>) before looping home!
              </p>
              <p>
                A remarkable theorem guarantees that for <em>every</em> prime <code>p</code>, the multiplicative group{' '}
                <MathFormula tex="\mathbb{F}_p^\times" /> is always cyclic of order <MathFormula tex="p - 1" />—and
                exact count <MathFormula tex="\varphi(p - 1)" /> of its elements are primitive roots (for{' '}
                <code>p = 7</code>, <MathFormula tex="\varphi(6) = 2" />, namely <code>3</code> and <code>5</code>).
                Watch out for composite moduli, though: <MathFormula tex="(\mathbb{Z}/8\mathbb{Z})^\times = \{1,3,5,7\}" />{' '}
                satisfies <MathFormula tex="a^2 \equiv 1 \pmod 8" /> for every single element, so no element reaches
                order <code>4</code>.
              </p>
              <p>
                Reveal Fragment 1 for the fast primitivity shortcut. When <code>p</code> is a 256-bit cryptographic
                prime, you obviously cannot list <MathFormula tex="p - 1" /> powers! Instead, Lagrange says any
                premature cycle length must divide <MathFormula tex="p - 1" />, so it must divide{' '}
                <MathFormula tex="(p - 1) / q_i" /> for at least one prime factor <MathFormula tex="q_i" />. Checking
                just those few exponents settles primitivity in microseconds.
              </p>
              <p>
                Fragment 2 connects this straight to TLS/SSH security: if a server accepts an unvalidated Diffie–Hellman
                public key living in a tiny order-<code>r</code> subgroup, raising it to the secret exponent{' '}
                <code>x</code> only produces <code>r</code> possible results—leaking <code>x mod r</code> directly!
                That is why modern protocols use safe primes or prime-order groups like <code>Ristretto255</code> (a
                clean wrapper around Curve25519 that removes small-order points).
              </p>
            </>
          ),
          terms: ['Primitive Root'],
        },
        {
          id: 'check-lagrange-orders',
          title: 'Diagnostic Check: Lagrange’s Theorem & Primitive Roots',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'Every element order divides |G| = p − 1, and primitive roots have ord_p(g) = p − 1 (verified by g^((p−1)/q) ≢ 1 for each prime q | (p − 1)).',
          visual: (
            <CheckQuestion
              scenario="Consider the multiplicative group 𝔽₁₃× = (ℤ/13ℤ)× of order p − 1 = 12. You want to check whether g = 2 or g = 3 is a primitive root modulo 13."
              prompt="Which statement accurately describes the orders of g = 2 and g = 3 in 𝔽₁₃×?"
              options={[
                {
                  id: 'a',
                  label: 'ord₁₃(2) = 12 (2 is a primitive root) and ord₁₃(3) = 3 (not primitive)',
                  detail: 'Compute 2⁶ mod 13 = 64 mod 13 = 12 ≡ −1 ≠ 1 and 2⁴ mod 13 = 16 ≡ 3 ≠ 1; meanwhile 3³ = 27 ≡ 1 mod 13!',
                },
                {
                  id: 'b',
                  label: 'ord₁₃(2) = 6 and ord₁₃(3) = 12 (3 is a primitive root)',
                  detail: '2⁶ = 64 ≡ −1 (mod 13), not +1; and 3³ = 27 ≡ 1 (mod 13), so 3 closes at order 3.',
                },
                {
                  id: 'c',
                  label: 'ord₁₃(2) = 5 (invalid by Lagrange) and ord₁₃(3) = 4',
                  detail: '5 does not divide 12, so ord₁₃(2) can never equal 5.',
                },
                {
                  id: 'd',
                  label: 'Both 2 and 3 are primitive roots because 13 is prime',
                  detail: 'Only φ(12) = 4 of the 12 units in 𝔽₁₃× are primitive roots.',
                },
              ]}
              correctId="a"
              explanation="Since |𝔽₁₃×| = 12 = 2² · 3, prime factors of 12 are q₁ = 2 and q₂ = 3. Test g = 2: 2⁶ = 64 ≡ 12 ≢ 1 (mod 13) and 2⁴ = 16 ≡ 3 ≢ 1 (mod 13), so ord₁₃(2) = 12 (primitive root!). Test g = 3: 3³ = 27 = 2·13 + 1 ≡ 1 (mod 13), so ord₁₃(3) = 3 | 12 (not primitive)."
            />
          ),
          notes: (
            <p>
              Practice the prime-factor shortcut mentally on every small prime you meet: factor{' '}
              <MathFormula tex="p - 1" />, divide by each distinct prime factor <MathFormula tex="q_i" />, and check
              that <MathFormula tex="g^{(p-1)/q_i} \not\equiv 1 \pmod p" />. It is exponentially faster than computing
              all <MathFormula tex="p - 1" /> powers!
            </p>
          ),
        },
      ],
    },
    {
      id: 'rings-ideals-quotient-galois-fields',
      number: '6.1.3',
      title: 'Rings, Ideals, Quotient Rings 𝔽ₚ[x]/(f(x)) & Galois Fields GF(pᵏ)',
      depth: 'mechanism',
      summary:
        'Unify modular integers ℤ/mℤ and polynomial arithmetic 𝔽ₚ[x]/(f(x)) via Rings and Ideals, construct GF(4) by hand with full 4×4 add/mul tables, and establish the Prime-Power Existence Theorem q = pᵏ for finite fields.',
      prerequisites: ['Section 6.1.2 (Groups & Lagrange)', 'Section 5.1.1 (Zero Divisors in ℤ/mℤ)'],
      terms: [
        'Commutative Ring / Integral Domain',
        'Ideal & Quotient Ring',
        'Irreducible Polynomial',
        'Galois Field GF(pᵏ)',
      ],
      slides: [
        {
          id: 'rings-ideals-quotient-rings',
          title: 'Rings, Ideals & Quotient Rings: From ℤ/mℤ to Polynomials 𝔽ₚ[x]/(f(x))',
          subtitle: 'Modding out a polynomial ring by an ideal (f(x)) behaves identically to integer modular arithmetic',
          tag: 'Foundation · Section 6.1.3',
          fragments: 2,
          takeaway:
            'A Ring (R, +, ·) is an Abelian group under + and a Monoid under · with distributivity; quotienting polynomial ring F[x] by a principal ideal (f(x)) produces a Field iff f(x) is irreducible over F.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PolynomialQuotientPrimerSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title">Ring → Integral Domain → Field</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Ring:</strong> <MathFormula tex="(R, +)" /> Abelian group, <MathFormula tex="(R, \cdot)" />{' '}
                        monoid, <MathFormula tex="a(b+c) = ab+ac" />. Example: <MathFormula tex="\mathbb{Z}/6\mathbb{Z}" />.
                      </li>
                      <li>
                        <strong>Integral Domain:</strong> Commutative ring (<MathFormula tex="1 \neq 0" />) with{' '}
                        <em>no zero divisors</em> (<MathFormula tex="ab = 0 \implies a=0 \lor b=0" />). Example:{' '}
                        <MathFormula tex="\mathbb{Z}" />, <MathFormula tex="\mathbb{F}_p[x]" />.
                      </li>
                      <li>
                        <strong>Field:</strong> Every <MathFormula tex="a \neq 0" /> has a multiplicative inverse{' '}
                        <MathFormula tex="a^{-1}" /> (automatically an integral domain!).
                      </li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Ideals &amp; Quotient Rings R / I
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      An <strong>ideal</strong> <MathFormula tex="I \subseteq R" /> absorbs multiplication from the
                      entire ring (<MathFormula tex="r \cdot a \in I" /> for all{' '}
                      <MathFormula tex="r \in R, a \in I" />), making remainder-class multiplication{' '}
                      <MathFormula tex="(r_1 + I)(r_2 + I) = r_1 r_2 + I" /> unambiguous!
                      <br />• Integer ideal: <MathFormula tex="(m) = m\mathbb{Z} \implies \mathbb{Z}/m\mathbb{Z}" />
                      <br />• Polynomial ideal: <MathFormula tex="(f(x)) \implies \mathbb{F}_p[x]/(f(x))" />
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Maximal Ideal Theorem: Irreducible f(x) ⇔ Field!">
                  Just as <MathFormula tex="\mathbb{Z}/m\mathbb{Z}" /> is a field iff <MathFormula tex="m" /> is prime,
                  the polynomial quotient ring <MathFormula tex="\mathbb{F}_p[x]/(f(x))" /> is a <strong>Field</strong>{' '}
                  of size <MathFormula tex="p^{\deg f}" /> iff <MathFormula tex="f(x)" /> is{' '}
                  <strong>irreducible</strong> over <MathFormula tex="\mathbb{F}_p" /> (has no nontrivial factors{' '}
                  <MathFormula tex="g(x)h(x) = f(x)" /> with <MathFormula tex="1 \le \deg g &lt; \deg f" />)!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Here is the single biggest &quot;aha!&quot; moment in computer-science algebra: you can do modular
                arithmetic with <strong>polynomials</strong> the exact same way you do it with integers! Read the top
                banner first. Writing <MathFormula tex="\mathbb{F}_p[x]" /> just means &quot;all polynomials whose
                coefficients live in <MathFormula tex="\mathbb{F}_p" />.&quot; Writing{' '}
                <MathFormula tex="\mathbb{F}_p[x] / (f(x))" /> just means &quot;whenever you add or multiply two
                polynomials, divide by <MathFormula tex="f(x)" /> and keep only the remainder.&quot;
              </p>
              <p>
                Check the concrete 4×4 tables for <MathFormula tex="GF(4) = \mathbb{F}_2[x]/(x^2 + x + 1)" />. Because
                coefficients live in <MathFormula tex="\mathbb{F}_2 = \{0, 1\}" />, there are only four remainders of
                degree less than 2: <code>0, 1, x, x+1</code>. The left table is addition—pure XOR, where{' '}
                <code>1 + 1 = 0</code> and <code>x + x = 0</code>, so every element cancels itself! The right table is
                multiplication using the wrap-around rule <MathFormula tex="x^2 \equiv x + 1" /> (obtained by setting{' '}
                <MathFormula tex="x^2 + x + 1 \equiv 0" /> and moving <code>x+1</code> across—since{' '}
                <code>-1 ≡ +1</code> mod 2!). Spot-check two cells: <code>x · x = x² ≡ x + 1</code>, and{' '}
                <code>x · (x+1) = x² + x ≡ (x+1) + x = 1</code>. Every single nonzero row contains a <code>1</code>!
              </p>
              <p>
                Reveal Fragment 1 for the formal names. A <strong>Ring</strong> upgrades a Semiring by giving addition
                inverses (subtraction!). An <strong>ideal</strong> <MathFormula tex="I" /> is simply the set of all
                multiples of your modulus (like all multiples of <code>5</code> in <MathFormula tex="\mathbb{Z}" />, or
                all multiples of <MathFormula tex="f(x)" /> in <MathFormula tex="\mathbb{F}_p[x]" />). It must absorb
                multiplication so that taking remainders commutes with adding and multiplying.
              </p>
              <p>
                Fragment 2 seals the parallel with Chapter 5: just as <MathFormula tex="\mathbb{Z}/m\mathbb{Z}" /> is a
                field iff <code>m</code> is prime, <MathFormula tex="\mathbb{F}_p[x]/(f(x))" /> is a field iff{' '}
                <MathFormula tex="f(x)" /> is <strong>irreducible</strong> (the polynomial analogue of a prime number).
              </p>
            </>
          ),
          terms: ['Commutative Ring / Integral Domain', 'Ideal & Quotient Ring', 'Irreducible Polynomial'],
        },
        {
          id: 'constructing-gf4-and-galois-theorem',
          title: 'Constructing GF(4) & the Galois Finite-Field Theorem (q = pᵏ)',
          subtitle: 'Why ℤ/4ℤ fails to be a field while 𝔽₂[x]/(x² + x + 1) succeeds—and why no field of size 6 exists',
          tag: 'Foundation · Section 6.1.3',
          fragments: 2,
          takeaway:
            'A finite field GF(q) exists if and only if q = pᵏ is a prime power (unique up to isomorphism); for non-prime size pᵏ (k ≥ 2), GF(pᵏ) is constructed as 𝔽ₚ[x]/(f(x)), never ℤ/pᵏℤ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Gf4VsZ4Svg />
              <Fragment index={1}>
                <Derivation
                  title="Why Every Finite Field Has Size q = pᵏ (Linear Algebra Proof Sketch)"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Characteristic p Must Be Prime',
                      tex: String.raw`\text{Add } 1 + 1 + \dots + 1 \text{ until } p \cdot 1 = 0 \implies \text{prime subfield } \mathbb{F}_p \subseteq F`,
                      note: 'If p = a·b were composite, (a·1)(b·1) = 0 with nonzero factors—contradicting that a field has no zero divisors!',
                    },
                    {
                      label: 'F Is a Vector Space Over 𝔽ₚ',
                      tex: String.raw`\dim_{\mathbb{F}_p}(F) = k < \infty \implies F \cong \mathbb{F}_p^k \implies |F| = p^k`,
                      note: 'Every element is uniquely a linear combination c₀e₁ + … + c_{k−1}e_k with cᵢ ∈ 𝔽ₚ, giving pᵏ elements!',
                    },
                    {
                      label: 'Existence & Uniqueness (Galois 1830 / Moore 1893)',
                      tex: String.raw`\text{Roots of } x^{p^k} - x \text{ form the UNIQUE field } \mathrm{GF}(p^k) \text{ up to isomorphism}`,
                      note: 'For any prime p and k ≥ 1, an irreducible polynomial of degree k over 𝔽ₚ always exists; any two choices yield isomorphic fields!',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Watch the Bit-Width Trap: GF(2⁸) ≠ ℤ/256ℤ!">
                  In 8-bit bytes, <MathFormula tex="\mathbb{Z}/256\mathbb{Z}" /> has 128 zero divisors (every even byte
                  fails invertibility!). Advanced Encryption Standard (<code>AES</code>) and Reed–Solomon erasure coding
                  instead use <MathFormula tex="GF(2^8)" />: every nonzero byte <MathFormula tex="1 \dots 255" /> has an
                  exact multiplicative inverse, enabling invertible erasure-coding matrices and bijective S-box inversion{' '}
                  <MathFormula tex="x \mapsto x^{-1}" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Put the two 4×4 multiplication tables above side by side and compare row 2! On the left is ordinary
                arithmetic mod 4 (<MathFormula tex="\mathbb{Z}/4\mathbb{Z}" />): multiplying <code>2 × 2</code> gives{' '}
                <code>0</code>, even though neither factor is zero. Because <code>2</code> is a{' '}
                <strong>zero divisor</strong>, row 2 never contains a <code>1</code>—meaning you can never undo
                multiplying by <code>2</code>. On the right is <MathFormula tex="GF(4) = \mathbb{F}_2[x]/(x^2 + x + 1)" />:
                every single nonzero row (<code>1</code>, <code>x</code>, and <code>x+1</code>) contains a highlighted
                green <code>1</code>! Both tables have 4 elements, yet only the polynomial construction forms a true
                field.
              </p>
              <p>
                Now step through the three-step Derivation below to see why <em>every</em> finite field in the universe
                must have size <MathFormula tex="p^k" /> for some prime <code>p</code> and exponent{' '}
                <MathFormula tex="k \ge 1" />. Start with <code>1</code> and keep adding <code>1 + 1 + …</code> until
                you wrap back to <code>0</code>. That first repeat count <code>p</code> is called the{' '}
                <strong>characteristic</strong> of the field, and it must be prime—otherwise factoring{' '}
                <code>p = a · b</code> creates zero divisors! That copies <MathFormula tex="\mathbb{F}_p" /> inside{' '}
                <MathFormula tex="F" />. Next, treating <MathFormula tex="F" /> as a <code>k</code>-dimensional vector
                space over <MathFormula tex="\mathbb{F}_p" /> forces its total count to be{' '}
                <MathFormula tex="p^k" />. Finally, Galois and Moore proved that for every prime power{' '}
                <MathFormula tex="p^k" />, the field is <em>unique</em> up to relabeling!
              </p>
              <p>
                That explains the crucial systems pitfall in Fragment 2: an 8-bit byte has <code>256 = 2⁸</code> values.
                Standard <code>uint8_t</code> arithmetic mod 256 cannot invert any even byte, so <code>AES</code> and
                disk erasure coding both use <MathFormula tex="GF(2^8)" /> instead!
              </p>
            </>
          ),
          terms: ['Galois Field GF(pᵏ)'],
          references: [
            {
              label: 'A Course in Number Theory and Cryptography (2nd ed., Ch. II: Finite Fields)',
              authors: 'Koblitz, N.',
              venue: 'Springer Graduate Texts in Mathematics',
              year: 1994,
            },
            {
              label: 'Introduction to Finite Fields and Their Applications',
              authors: 'Lidl, R. & Niederreiter, H.',
              venue: 'Cambridge University Press',
              year: 1994,
            },
          ],
        },
        {
          id: 'check-galois-existence',
          title: 'Diagnostic Check: Finite-Field Sizes & Polynomial Quotient Construction',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.3',
          fragments: 0,
          takeaway:
            'Finite fields exist iff q = pᵏ is a prime power (so 8 = 2³ and 9 = 3² exist via irreducible polynomials, while 6 = 2·3 and 12 = 2²·3 never exist).',
          visual: (
            <CheckQuestion
              scenario="A coding-theory engineer wants to build a Reed–Solomon alphabet over a finite field of size q ∈ {6, 8, 9, 10}."
              prompt="Which alphabet sizes q form valid finite fields GF(q), and how is GF(8) constructed?"
              options={[
                {
                  id: 'a',
                  label: 'q = 6, 8, 9, 10 all exist as ℤ/qℤ rings; GF(8) = ℤ/8ℤ',
                  detail: 'ℤ/qℤ is only a field when q is prime; ℤ/8ℤ has zero divisors like 2·4 ≡ 0.',
                },
                {
                  id: 'b',
                  label: 'Only q = 8 exists because finite fields only exist over characteristic 2',
                  detail: 'GF(9) = 𝔽₃[x]/(x² + 1) is a completely valid prime-power field in characteristic 3.',
                },
                {
                  id: 'c',
                  label: 'Only q = 8 (2³) and q = 9 (3²) exist; GF(8) is 𝔽₂[x]/(x³ + x + 1) (irreducible degree-3 polynomial)',
                  detail: '6 = 2·3 and 10 = 2·5 are not prime powers; x³ + x + 1 has no roots in 𝔽₂ (f(0)=1, f(1)=1), so 𝔽₂[x]/(x³+x+1) is a field of size 8!',
                },
                {
                  id: 'd',
                  label: 'q = 8 exists as 𝔽₂[x]/(x³ + 1) because x³ + 1 is irreducible over 𝔽₂',
                  detail: 'x = 1 is a root of x³ + 1 = (x + 1)(x² + x + 1) over 𝔽₂, so (x³ + 1) has zero divisors!',
                },
              ]}
              correctId="c"
              explanation="Finite fields exist iff q = pᵏ for a prime p and k ≥ 1. Neither 6 = 2·3 nor 10 = 2·5 is a prime power, so GF(6) and GF(10) are impossible. Both 8 = 2³ and 9 = 3² exist: for GF(8), f(x) = x³ + x + 1 has f(0) = 1 and f(1) = 1 in 𝔽₂, so it has no linear factor and is irreducible (unlike x³ + 1, which factors as (x + 1)(x² + x + 1))."
            />
          ),
          notes: (
            <p>
              Keep this quick irreducibility shortcut handy for degree 2 or 3 polynomials over <em>any</em> field{' '}
              <MathFormula tex="F" />: they are irreducible iff they have <em>no roots</em> in <MathFormula tex="F" />{' '}
              (because any nontrivial factoring must include a degree-1 factor!). Watch out at degree 4 and above: a
              polynomial like <MathFormula tex="(x^2+x+1)^2 = x^4+x^2+1" /> over <MathFormula tex="\mathbb{F}_2" /> has
              no roots, yet it is still reducible into two degree-2 factors!
            </p>
          ),
        },
      ],
    },
  ],
};
