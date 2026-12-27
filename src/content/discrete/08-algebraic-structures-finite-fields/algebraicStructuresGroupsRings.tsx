import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function MonoidLadderSvg() {
  const tiers = [
    {
      name: 'Semigroup',
      ops: '(S, •)',
      axioms: 'Closure + Associativity',
      example: '(ℤ>0, +) — no identity',
      color: 'var(--text-muted)',
      bg: 'var(--bg-subtle)',
    },
    {
      name: 'Monoid',
      ops: '(M, •, e)',
      axioms: '+ Identity element e',
      example: '(Strings, ++, "") · Scan',
      color: 'var(--teal)',
      bg: 'var(--teal-soft)',
    },
    {
      name: 'Semiring',
      ops: '(S, ⊕, ⊗, 0, 1)',
      axioms: 'Two Monoids + Distributivity',
      example: 'Tropical (ℝ∪{∞}, min, +, ∞, 0)',
      color: 'var(--accent)',
      bg: 'var(--accent-soft)',
    },
    {
      name: 'Group',
      ops: '(G, •, e, ⁻¹)',
      axioms: 'Monoid + Every g has g⁻¹',
      example: '(ℤ/nℤ, +), S₃, (𝔽ₚ×, ·)',
      color: 'var(--purple)',
      bg: 'var(--purple-soft)',
    },
    {
      name: 'Field',
      ops: '(F, +, ·, 0, 1)',
      axioms: 'Abelian + & (F\\{0}, ·) Groups',
      example: '𝔽ₚ, GF(2⁸), ℝ, ℚ',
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
            <text x={x + 72} y="116" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
              {t.axioms}
            </text>
            <text x={x + 72} y="142" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {t.example.split('—')[0]}
            </text>
            <text x={x + 72} y="156" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {t.example.includes('—') ? 'no identity' : ''}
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
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="3-node weighted graph illustrating tropical min plus matrix multiplication for shortest paths"
    >
      {/* Left: Directed Weighted Graph */}
      <rect x="12" y="10" width="320" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        Weighted Graph G (3 Nodes)
      </text>

      {/* Edges */}
      <line x1="82" y1="74" x2="246" y2="74" stroke="var(--ok)" strokeWidth="2" />
      <text x="164" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        w(0→1) = 2
      </text>

      <line x1="258" y1="90" x2="178" y2="146" stroke="var(--ok)" strokeWidth="2" />
      <text x="242" y="128" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        w(1→2) = 3
      </text>

      <line x1="76" y1="90" x2="154" y2="146" stroke="var(--border-strong)" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="88" y="128" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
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

      {/* Right: Tropical Matrix Equation */}
      <rect x="348" y="10" width="460" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="364" y="32" fontSize="11" fontWeight="700" fill="var(--teal)">
        Tropical Semiring Matrix Multiply:  W ⊗ W  (⊕ = min,  ⊗ = +)
      </text>

      <rect x="364" y="46" width="428" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="378" y="67" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Standard Matrix:  (A · B)[i, j] = Σ_k (A[i, k] × B[k, j])
      </text>
      <text x="378" y="89" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Tropical Matrix:  (W ⊗ W)[i, j] = min_k (W[i, k] + W[k, j])
      </text>

      <rect x="364" y="114" width="428" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="378" y="135" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Entry [0, 2]:  min(0+9, 2+3, 9+0) = min(9, 5, 9) = 5  (via v₁)
      </text>
      <text x="378" y="156" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero extra algorithm needed: W⊗ⁿ via repeated squaring = APSP!
      </text>
    </svg>
  );
}

function CosetPartitionSvg() {
  return (
    <svg
      viewBox="0 0 820 194"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Lagrange Theorem coset partition of multiplicative group mod 7 into two disjoint cosets of size 3"
    >
      <rect x="10" y="10" width="800" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--purple)">
        Lagrange’s Theorem Visualized:  G = (ℤ/7ℤ)×  (|G| = 6) Partitioned by Subgroup H = ⟨2⟩
      </text>

      {/* Coset 1: H */}
      <rect x="26" y="48" width="374" height="82" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="42" y="70" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        Coset 1·H = H = &#123; 1, 2, 4 &#125;   (|H| = 3)
      </text>
      <text x="42" y="92" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        2⁰≡1, 2¹≡2, 2²≡4, 2³≡1  (closed subgroup)
      </text>
      <text x="42" y="114" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Contains identity e = 1
      </text>

      {/* Coset 2: 3H */}
      <rect x="420" y="48" width="374" height="82" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="436" y="70" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Coset 3·H = &#123; 3, 6, 5 &#125;   (|3H| = 3)
      </text>
      <text x="436" y="92" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        3·1=3,  3·2=6,  3·4=12≡5 (mod 7)
      </text>
      <text x="436" y="114" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Same size |3H| = |H| via bijection h ↦ 3h
      </text>

      <rect x="26" y="142" width="768" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="410" y="161" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Disjoint Union: H ⊔ 3H = &#123;1,2,3,4,5,6&#125;  ⇒  |G| = [G : H]·|H| = 2 × 3 = 6  ⇒  |H| always divides |G|!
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
      <text x="26" y="31" fontSize="11" fontWeight="700" fill="var(--warn)">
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

      {/* Right: GF(4) (IS a field!) */}
      <rect x="420" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="434" y="31" fontSize="11" fontWeight="700" fill="var(--ok)">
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
    </svg>
  );
}

export const algebraicStructuresGroupsRingsTopic: Topic = {
  id: 'algebraic-structures-groups-rings',
  number: '6.1',
  title: 'Monoids, Semirings, Groups & Polynomial Quotient Fields',
  summary:
    'Climb the algebraic ladder from first-principles Monoids and Tropical (min, +) Semirings up through Groups, Cosets, Lagrange’s Theorem, Primitive Roots, Ideals, and Galois Fields GF(pᵏ).',
  status: 'ready',
  sections: [
    {
      id: 'monoids-semigroups-semirings',
      number: '6.1.1',
      title: 'Semigroups, Monoids & Semirings (Tropical min/+ Intuition)',
      depth: 'concept',
      summary:
        'See why associativity plus an identity element (a Monoid)—without needing inverses—unlocks parallel prefix scans and MapReduce combiners, and how Tropical (min, +) Semirings turn shortest-path algorithms into matrix multiplication.',
      prerequisites: ['Chapter 3 (Sets, Binary Relations & Functions)', 'Chapter 5 (Modular Congruence Rings ℤ/mℤ)'],
      terms: [
        'Semigroup',
        'Monoid',
        'Semiring',
        'Tropical Semiring',
        'Parallel Prefix Scan',
      ],
      slides: [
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
                      Associativity lets a GPU/SIMD Blelloch scan regroup as{' '}
                      <code>(a₀ • a₁) • (a₂ • a₃)</code> in <MathFormula tex="O(\log n)" /> span, and identity{' '}
                      <code>e</code> pads empty partitions cleanly!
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
                Notice why we teach <strong>Semigroups</strong> and <strong>Monoids</strong> before full Groups or Fields:
                many real distributed-systems operations (<code>min</code>, <code>max</code>, Bloom-filter bitwise{' '}
                <code>OR</code>, HyperLogLog register max, string concatenation, matrix multiplication) are{' '}
                <strong>not invertible</strong>, yet they still compose cleanly across shards because they form a
                Monoid!
              </p>
              <p>
                Checking whether a MapReduce <code>Combiner</code> or Spark <code>aggregateByKey</code> is valid literally
                reduces to checking the two Monoid laws: associativity and neutral identity <code>e</code>.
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
            <p>
              Walk through the numerical example on the slide: matrix entry <MathFormula tex="(W \otimes W)[0, 2]" />{' '}
              evaluates all 2-hop routes <MathFormula tex="0 \to k \to 2" /> via{' '}
              <MathFormula tex="\min(W[0,0]+W[0,2],\; W[0,1]+W[1,2],\; W[0,2]+W[2,2]) = \min(0+9, 2+3, 9+0) = 5" />. Because{' '}
              <MathFormula tex="W[i,i] = 0" /> (multiplicative identity!), shorter paths of ≤ 1 hop are automatically
              preserved!
            </p>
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
              Forgetting to initialize missing sparse matrix entries to <MathFormula tex="+\infty" /> (or initializing
              them to <MathFormula tex="0" />) is the #1 bug when implementing GraphBLAS Tropical shortest-path kernels!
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
            <p>
              Keep order of composition straight when reading <MathFormula tex="S_3" />: function composition applies
              right-to-left (<MathFormula tex="(\sigma \circ \tau)(x) = \sigma(\tau(x))" />). Every invertible{' '}
              <MathFormula tex="n \times n" /> matrix group <MathFormula tex="\mathrm{GL}_n(\mathbb{F})" /> is also
              non-Abelian for <MathFormula tex="n \ge 2" />.
            </p>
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
            <p>
              Notice how Lagrange’s Theorem immediately elevates Chapter 5’s Fermat and Euler theorems from isolated
              number-theory tricks into universal group invariants: <em>any</em> element in <em>any</em> finite group
              returns to the identity after <MathFormula tex="|G|" /> steps.
            </p>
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
                columns={['Element g', 'Powers g¹, g², … mod 7', 'ord₇(g) & Primitive?']}
                steps={[
                  {
                    label: 'g = 1',
                    summary: 'Identity element closes immediately at k = 1.',
                    state: { 'Element g': '1', 'Powers': '1', 'ord₇(g)': '1 | 6  (No)' },
                  },
                  {
                    label: 'g = 2',
                    summary: '2¹=2, 2²=4, 2³=8≡1: generates 3-element subgroup {1, 2, 4}.',
                    state: { 'Element g': '2', 'Powers': '2, 4, 1', 'ord₇(g)': '3 | 6  (No)' },
                  },
                  {
                    label: 'g = 3',
                    summary: '3¹=3, 3²=2, 3³=6, 3⁴=4, 3⁵=5, 3⁶=1: hits all 6 nonzero residues!',
                    status: 'ok',
                    state: { 'Element g': '3', 'Powers': '3, 2, 6, 4, 5, 1', 'ord₇(g)': '6 = p−1  (PRIMITIVE ROOT ✓)' },
                  },
                  {
                    label: 'g = 5, 6',
                    summary: 'g=5 also has order 6 (since 5 ≡ 3⁵ and gcd(5,6)=1); g=6≡−1 has order 2.',
                    status: 'ok',
                    state: { 'Element g': '5 and 6', 'Powers': '5: 5,4,6,2,3,1  |  6: 6,1', 'ord₇(g)': 'ord(5)=6 ✓, ord(6)=2' },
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
                  the secret key via Chinese Remainder Theorem (Pohlig–Hellman)! Safe primes <MathFormula tex="p = 2q + 1" />{' '}
                  or prime-order elliptic-curve subgroups (Ristretto255) eliminate small subgroups completely.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Note that <MathFormula tex="(\mathbb{Z}/m\mathbb{Z})^\times" /> is NOT always cyclic for composite{' '}
              <MathFormula tex="m" />! For example, <MathFormula tex="(\mathbb{Z}/8\mathbb{Z})^\times = \{1, 3, 5, 7\}" />{' '}
              satisfies <MathFormula tex="a^2 \equiv 1 \pmod 8" /> for every unit, so no element has order{' '}
              <MathFormula tex="4" /> (<MathFormula tex="C_2 \times C_2" />). Primitive roots exist iff{' '}
              <MathFormula tex="m \in \{1, 2, 4, p^k, 2p^k\}" /> (odd prime <MathFormula tex="p" />).
            </p>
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
              Checking only <MathFormula tex="g^{(p-1)/q_i} \bmod p" /> for prime divisors <MathFormula tex="q_i" /> is
              exponentially faster than enumerating all <MathFormula tex="p - 1" /> powers when <MathFormula tex="p" />{' '}
              is a 64-bit or 256-bit cryptographic prime!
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
        'Unify modular integers ℤ/mℤ and polynomial arithmetic 𝔽ₚ[x]/(f(x)) via Rings and Ideals, construct GF(4) by hand, and establish the Prime-Power Existence Theorem q = pᵏ for finite fields.',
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
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title">Ring → Integral Domain → Field</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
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
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    An <strong>ideal</strong> <MathFormula tex="I \subseteq R" /> is an additive subgroup closed under
                    arbitrary ring multiplication (<MathFormula tex="r \cdot a \in I" /> for all{' '}
                    <MathFormula tex="r \in R, a \in I" />). Why? So coset multiplication{' '}
                    <MathFormula tex="(r_1 + I)(r_2 + I) = r_1 r_2 + I" /> is well-defined!
                    <br />• Integer ideal: <MathFormula tex="(m) = m\mathbb{Z} \implies \mathbb{Z}/m\mathbb{Z}" />
                    <br />• Polynomial ideal: <MathFormula tex="(f(x)) = f(x)\cdot\mathbb{F}_p[x] \implies \mathbb{F}_p[x]/(f(x))" />
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Maximal Ideal Theorem: Irreducible f(x) ⇔ Field!">
                  Just as <MathFormula tex="\mathbb{Z}/m\mathbb{Z}" /> is a field iff <MathFormula tex="m" /> is prime,
                  the polynomial quotient ring <MathFormula tex="\mathbb{F}_p[x]/(f(x))" /> is a <strong>Field</strong>{' '}
                  of size <MathFormula tex="p^{\deg f}" /> iff <MathFormula tex="f(x)" /> is{' '}
                  <strong>irreducible</strong> over <MathFormula tex="\mathbb{F}_p" /> (has no nontrivial factors{' '}
                  <MathFormula tex="g(x)h(x) = f(x)" /> with <MathFormula tex="1 \le \deg g &lt; \deg f" />)!
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div className="panel-box-title">Why Polynomial Division Always Works Over a Field</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    In <MathFormula tex="\mathbb{F}_p[x]" />, Euclidean Division applies identically to integers:{' '}
                    <MathFormula tex="\forall a(x), f(x) \neq 0,\;\exists! (q(x), r(x))" /> with{' '}
                    <MathFormula tex="a(x) = q(x)f(x) + r(x)" /> and <MathFormula tex="\deg r &lt; \deg f" />. Thus every
                    equivalence class in <MathFormula tex="\mathbb{F}_p[x]/(f(x))" /> has a unique canonical representative
                    of degree <MathFormula tex="&lt; k = \deg f" />, giving <MathFormula tex="p^k" /> elements!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice the deep parallel with Chapter 5: in <MathFormula tex="\mathbb{Z}" />, Euclidean size is{' '}
              <MathFormula tex="|r| &lt; m" />; in <MathFormula tex="\mathbb{F}_p[x]" />, Euclidean size is{' '}
              <MathFormula tex="\deg r &lt; \deg f" />! Every theorem from Chapter 5 (Bézout, EEA, CRT) transfers
              verbatim to <MathFormula tex="\mathbb{F}_p[x]" />!
            </p>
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
                  fails invertibility!). Advanced Encryption Standard (`AES`) and Reed–Solomon erasure coding instead use{' '}
                  <MathFormula tex="GF(2^8)" />: every nonzero byte <MathFormula tex="1 \dots 255" /> has an exact
                  multiplicative inverse, enabling invertible MDS erasure matrices and bijective S-box inversion{' '}
                  <MathFormula tex="x \mapsto x^{-1}" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Verify <MathFormula tex="GF(4)" />’s inverses directly from the right-hand table above: in{' '}
              <MathFormula tex="\mathbb{F}_2[x]/(x^2 + x + 1)" />, addition is XOR (<MathFormula tex="x + (x+1) = 1" />),
              and <MathFormula tex="x \cdot (x+1) = x^2 + x \equiv (x+1) + x = 1" />, so <MathFormula tex="x^{-1} = x+1" />{' '}
              and <MathFormula tex="x^2 = x+1" /> (<MathFormula tex="x" /> is a primitive element of order 3!).
            </p>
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
              Remember this quick irreducibility shortcut over <MathFormula tex="\mathbb{F}_2" /> for degrees 2 and 3:
              a degree-2 or degree-3 polynomial over <em>any</em> field <MathFormula tex="F" /> is irreducible iff it has{' '}
              <em>no roots</em> in <MathFormula tex="F" />! (Wait: for degree 4+, it can factor into two irreducibles of
              degree 2—for instance <MathFormula tex="(x^2+x+1)^2 = x^4+x^2+1" /> has no roots in{' '}
              <MathFormula tex="\mathbb{F}_2" /> yet is reducible!)
            </p>
          ),
        },
      ],
    },
  ],
};
