import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function SetPowerBitmaskSvg() {
  const rows = [
    { mask: '000', subset: '∅', card: '0' },
    { mask: '001', subset: '{c}', card: '1' },
    { mask: '010', subset: '{b}', card: '1' },
    { mask: '011', subset: '{b, c}', card: '2' },
    { mask: '100', subset: '{a}', card: '1' },
    { mask: '101', subset: '{a, c}', card: '2' },
    { mask: '110', subset: '{a, b}', card: '2' },
    { mask: '111', subset: '{a, b, c}', card: '3' },
  ];

  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Venn diagram of set union, intersection, and difference alongside the 3-bit bitmask bijection for the power set of {a, b, c}"
    >
      {/* Left panel: Venn Operations */}
      <rect x="14" y="10" width="380" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        A. Set Operations &amp; De Morgan Laws in Universe U
      </text>
      <text x="30" y="49" fontSize="9.8" fill="var(--text-muted)">
        Membership predicate: x ∈ A ∩ B ⇔ (x ∈ A) ∧ (x ∈ B)
      </text>

      <rect x="34" y="62" width="340" height="108" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="44" y="77" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        U
      </text>
      <circle cx="162" cy="116" r="42" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx="238" cy="116" r="42" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="142" y="119" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        A \ B
      </text>
      <text x="200" y="119" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        A ∩ B
      </text>
      <text x="258" y="119" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        B \ A
      </text>

      <text x="204" y="192" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ · |A × B| = |A| · |B|
      </text>

      {/* Right panel: Power Set Bitmask Bijection */}
      <rect x="412" y="10" width="394" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="428" y="33" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        B. Power Set P(&#123;a, b, c&#125;) ↔ 3-Bit Bitmasks (&#123;0, 1&#125;³)
      </text>
      <text x="428" y="49" fontSize="9.8" fill="var(--text-muted)">
        Bit i = 1 iff element i ∈ S ⇒ |P(S)| = 2^|S| = 8
      </text>

      {rows.map((r, idx) => {
        const col = idx < 4 ? 0 : 1;
        const row = idx % 4;
        const bx = 428 + col * 184;
        const by = 64 + row * 31;
        return (
          <g key={r.mask}>
            <rect x={bx} y={by} width="174" height="25" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x={bx + 12} y={by + 16} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              {r.mask}
            </text>
            <text x={bx + 54} y={by + 16} fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
              ↔ {r.subset}
            </text>
            <text x={bx + 158} y={by + 16} textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              |{r.card}|
            </text>
          </g>
        );
      })}

      <text x="609" y="196" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Subsets of size n map 1-to-1 to n-bit bitsets (OS permissions, bitflags)
      </text>
    </svg>
  );
}

function FunctionsMappingSvg() {
  const panels = [
    {
      title: '1. Injective (1-to-1)',
      sub: 'Distinct inputs → distinct outputs',
      x: 14,
      tone: 'accent' as const,
      domain: ['a₁', 'a₂'],
      codomain: ['b₁', 'b₂', 'b₃'],
      arrows: [
        [0, 0],
        [1, 2],
      ],
      footer: '|A| ≤ |B| · No collisions',
    },
    {
      title: '2. Surjective (Onto)',
      sub: 'Every b ∈ B is hit ≥ 1 time',
      x: 282,
      tone: 'teal' as const,
      domain: ['a₁', 'a₂', 'a₃'],
      codomain: ['b₁', 'b₂'],
      arrows: [
        [0, 0],
        [1, 0],
        [2, 1],
      ],
      footer: '|A| ≥ |B| · Full coverage',
    },
    {
      title: '3. Bijective (1-to-1 & Onto)',
      sub: 'Invertible f⁻¹ exists',
      x: 550,
      tone: 'ok' as const,
      domain: ['a₁', 'a₂', 'a₃'],
      codomain: ['b₁', 'b₂', 'b₃'],
      arrows: [
        [0, 1],
        [1, 2],
        [2, 0],
      ],
      footer: '|A| = |B| · Lossless encoding',
    },
  ];

  const toneVar = (t: 'accent' | 'teal' | 'ok') =>
    t === 'accent' ? 'var(--accent)' : t === 'teal' ? 'var(--teal)' : 'var(--ok)';

  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Mapping diagrams comparing Injective (1-to-1), Surjective (onto), and Bijective (invertible) functions between sets A and B"
    >
      <defs>
        <marker id="fn-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="fn-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
        <marker id="fn-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {panels.map((p) => {
        const stroke = toneVar(p.tone);
        const marker = `url(#fn-arr-${p.tone})`;
        const domX = p.x + 58;
        const codX = p.x + 198;
        const yPos = (idx: number, count: number) =>
          count === 2 ? (idx === 0 ? 96 : 144) : 82 + idx * 38;

        return (
          <g key={p.title}>
            <rect x={p.x} y="10" width="256" height="194" rx="10" fill="var(--bg-elevated)" stroke={stroke} strokeWidth="1.6" />
            <text x={p.x + 16} y="32" fontSize="11.2" fontWeight="700" fill={stroke}>
              {p.title}
            </text>
            <text x={p.x + 16} y="47" fontSize="9.4" fill="var(--text-muted)">
              {p.sub}
            </text>

            <rect x={domX - 24} y="62" width="48" height="114" rx="22" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <rect x={codX - 24} y="62" width="48" height="114" rx="22" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

            {p.arrows.map(([i, j], k) => (
              <line
                key={k}
                x1={domX + 14}
                y1={yPos(i, p.domain.length)}
                x2={codX - 16}
                y2={yPos(j, p.codomain.length)}
                stroke={stroke}
                strokeWidth="1.8"
                markerEnd={marker}
              />
            ))}

            {p.domain.map((lbl, i) => (
              <g key={lbl}>
                <circle cx={domX} cy={yPos(i, p.domain.length)} r="12" fill="var(--bg-elevated)" stroke={stroke} strokeWidth="1.4" />
                <text x={domX} y={yPos(i, p.domain.length) + 4} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {lbl}
                </text>
              </g>
            ))}

            {p.codomain.map((lbl, j) => (
              <g key={lbl}>
                <circle cx={codX} cy={yPos(j, p.codomain.length)} r="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
                <text x={codX} y={yPos(j, p.codomain.length) + 4} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {lbl}
                </text>
              </g>
            ))}

            <text x={p.x + 128} y="194" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {p.footer}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function CantorDiagonalizationSvg() {
  const rows = [
    { n: '1', digits: ['5', '1', '4', '9', '2'], flip: '6' },
    { n: '2', digits: ['3', '8', '0', '2', '7'], flip: '9' },
    { n: '3', digits: ['7', '4', '2', '6', '1'], flip: '3' },
    { n: '4', digits: ['0', '9', '5', '3', '8'], flip: '4' },
    { n: '5', digits: ['2', '6', '1', '7', '4'], flip: '5' },
  ];

  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of countable zig-zag enumeration of N x N and Cantor diagonalization constructing a real number x* absent from any countable list"
    >
      {/* Left: Countable N x N */}
      <rect x="14" y="10" width="376" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        A. Countably Infinite: |ℕ| = |ℤ| = |ℚ| = ℵ₀
      </text>
      <text x="30" y="49" fontSize="9.6" fill="var(--text-muted)">
        Diagonal dovetailing lists every pair (p, q) ∈ ℕ × ℕ
      </text>

      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const bx = 40 + c * 82;
          const by = 64 + r * 32;
          const active = r + c <= 2;
          return (
            <g key={`${r}-${c}`}>
              <rect
                x={bx}
                y={by}
                width="70"
                height="24"
                rx="5"
                fill={active ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                stroke={active ? 'var(--ok)' : 'var(--border)'}
              />
              <text x={bx + 35} y={by + 16} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                ({r + 1}, {c + 1})
              </text>
            </g>
          );
        })
      )}
      <text x="202" y="204" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        Order by sum (p + q) = 2, 3, 4... ⇒ bijection to ℕ
      </text>

      {/* Right: Cantor Diagonalization */}
      <rect x="406" y="10" width="400" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="422" y="33" fontSize="11.6" fontWeight="700" fill="var(--danger)">
        B. Uncountable ℝ (Cantor, 1891): Flip Diagonal dᵢᵢ
      </text>
      <text x="422" y="49" fontSize="9.6" fill="var(--text-muted)">
        Suppose f: ℕ → (0, 1) lists all reals; build x* differing at bit i
      </text>

      {rows.map((row, rIdx) => {
        const y = 62 + rIdx * 24;
        return (
          <g key={row.n}>
            <text x="426" y={y + 15} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              f({row.n}) = 0.
            </text>
            {row.digits.map((d, cIdx) => {
              const isDiag = rIdx === cIdx;
              const dx = 496 + cIdx * 36;
              return (
                <g key={cIdx}>
                  <rect
                    x={dx}
                    y={y}
                    width="28"
                    height="20"
                    rx="4"
                    fill={isDiag ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
                    stroke={isDiag ? 'var(--danger)' : 'var(--border)'}
                    strokeWidth={isDiag ? 1.6 : 1}
                  />
                  <text
                    x={dx + 14}
                    y={y + 14}
                    textAnchor="middle"
                    fontSize="10.4"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={isDiag ? 'var(--danger)' : 'var(--text)'}
                  >
                    {d}
                  </text>
                </g>
              );
            })}
            <text x="688" y={y + 14} fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)">
              → x*[{row.n}] = {row.flip}
            </text>
          </g>
        );
      })}

      <rect x="422" y="186" width="368" height="22" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="606" y="201" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x* = 0.69345... ≠ f(k) at digit k for EVERY k ∈ ℕ!
      </text>
    </svg>
  );
}

function RelationPropertiesSvg() {
  const props = [
    {
      name: 'Reflexive',
      law: '∀a ∈ A, (a, a) ∈ R',
      note: 'Self-loop at every node (1s on matrix diagonal)',
      x: 14,
      y: 12,
      tone: 'accent' as const,
    },
    {
      name: 'Symmetric',
      law: '(a, b) ∈ R ⇒ (b, a) ∈ R',
      note: 'Undirected edges (M = Mᵀ); Equivalence Relations',
      x: 418,
      y: 12,
      tone: 'teal' as const,
    },
    {
      name: 'Antisymmetric',
      law: '(a, b) ∈ R ∧ (b, a) ∈ R ⇒ a = b',
      note: 'No 2-cycles between distinct nodes; Partial Orders',
      x: 14,
      y: 112,
      tone: 'purple' as const,
    },
    {
      name: 'Transitive',
      law: '(a, b) ∈ R ∧ (b, c) ∈ R ⇒ (a, c) ∈ R',
      note: 'Every 2-hop path has a direct shortcut edge',
      x: 418,
      y: 112,
      tone: 'ok' as const,
    },
  ];

  const toneColor = (t: 'accent' | 'teal' | 'purple' | 'ok') =>
    t === 'accent'
      ? 'var(--accent)'
      : t === 'teal'
      ? 'var(--teal)'
      : t === 'purple'
      ? 'var(--purple)'
      : 'var(--ok)';

  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four fundamental properties of binary relations on a set A: Reflexive, Symmetric, Antisymmetric, and Transitive"
    >
      {props.map((p) => {
        const c = toneColor(p.tone);
        return (
          <g key={p.name}>
            <rect x={p.x} y={p.y} width="388" height="88" rx="10" fill="var(--bg-elevated)" stroke={c} strokeWidth="1.6" />
            <text x={p.x + 16} y={p.y + 24} fontSize="12" fontWeight="700" fill={c}>
              {p.name}
            </text>
            <text x={p.x + 16} y={p.y + 47} fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {p.law}
            </text>
            <text x={p.x + 16} y={p.y + 70} fontSize="9.8" fill="var(--text-secondary)">
              {p.note}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function EquivalencePartitionSvg() {
  const classes = [
    { title: '[0]₃ = {0, 3, 6, ...}', desc: 'r = 0 mod 3', x: 30, tone: 'accent' as const },
    { title: '[1]₃ = {1, 4, 7, ...}', desc: 'r = 1 mod 3', x: 288, tone: 'teal' as const },
    { title: '[2]₃ = {2, 5, 8, ...}', desc: 'r = 2 mod 3', x: 546, tone: 'ok' as const },
  ];

  return (
    <svg
      viewBox="0 0 820 178"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Equivalence relation congruence modulo 3 partitioning the set of non-negative integers into three disjoint equivalence classes [0], [1], and [2]"
    >
      <rect x="14" y="10" width="792" height="158" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="33" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Quotient Set ℕ / ≡₃ : Disjoint, Non-Empty Equivalence Classes Covering ℕ
      </text>

      {classes.map((c) => {
        const stroke =
          c.tone === 'accent' ? 'var(--accent)' : c.tone === 'teal' ? 'var(--teal)' : 'var(--ok)';
        const fill =
          c.tone === 'accent'
            ? 'var(--accent-soft)'
            : c.tone === 'teal'
            ? 'var(--teal-soft)'
            : 'var(--ok-soft)';
        return (
          <g key={c.title}>
            <rect x={c.x} y="48" width="244" height="82" rx="8" fill={fill} stroke={stroke} strokeWidth="1.7" />
            <text x={c.x + 122} y="82" textAnchor="middle" fontSize="11.6" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
              {c.title}
            </text>
            <text x={c.x + 122} y="108" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
              {c.desc} · [a] ∩ [b] = ∅ for a ≢ b
            </text>
          </g>
        );
      })}

      <text x="410" y="152" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Partition Theorem: Equivalence Relations on A ⟷ Partitions of A into non-empty disjoint blocks
      </text>
    </svg>
  );
}

const UNION_FIND_PYTHON = `class DisjointSetUnion:
    """Maintains dynamic equivalence classes A / ~ in near-O(1) amortized time."""
    def __init__(self, n: int) -> None:
        self.parent = list(range(n))  # Each element starts in singleton class {i}
        self.rank = [0] * n           # Upper bound on tree height

    def find(self, x: int) -> int:
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])  # Path compression
        return self.parent[x]  # Canonical representative of [x]

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False  # Already in the same equivalence class [a] == [b]
        if self.rank[ra] < self.rank[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        return True`;

export const setsFunctionsEquivalenceTopic: Topic = {
  id: 'sets-functions-equivalence',
  number: '3.1',
  title: 'Sets, Cardinality, Functions & Equivalence Relations',
  summary:
    'Set algebra and bitmask Power Sets, Injective/Surjective/Bijective mappings, Cantor diagonalization separating countable from uncountable infinity, and Equivalence Relations partitioning sets into Disjoint-Set Union classes.',
  status: 'ready',
  sections: [
    {
      id: 'set-algebra-cardinality-cantor',
      number: '3.1.1',
      title: 'Set Algebra, Bijections & Cantor’s Diagonalization',
      depth: 'concept',
      summary:
        'Master set operations, Power Sets, Injection/Surjection/Bijection invariants, and Cantor’s diagonal proof showing why uncountably many functions cannot be computed by countable programs.',
      prerequisites: [
        'Chapter 1 (Propositional & Predicate Logic)',
        'Chapter 2 (Proof by Contradiction)',
      ],
      terms: [
        'Power Set P(S)',
        'Cartesian Product A × B',
        'Injection / Surjection / Bijection',
        'Countable vs. Uncountable (ℵ₀ vs. 2^ℵ₀)',
        'Cantor Diagonalization',
      ],
      slides: [
        {
          id: 'set-algebra-power-sets',
          title: 'Set Algebra, Cartesian Products & Power Set Bitmasks',
          subtitle: 'Boolean connectives lifted to sets, tuple spaces A × B, and the 2^|S| subset space',
          tag: 'Concept · Set Theory',
          fragments: 3,
          takeaway:
            'Every subset of an n-element set corresponds bijectively to an n-bit vector in {0, 1}^n, giving |P(S)| = 2^|S| and directly translating logical De Morgan laws into set complement laws.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SetPowerBitmaskSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Set Operations &amp; De Morgan</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      In a universe <MathFormula tex="U" />, union <MathFormula tex="A \cup B" /> mirrors{' '}
                      <MathFormula tex="\lor" />, intersection <MathFormula tex="A \cap B" /> mirrors{' '}
                      <MathFormula tex="\land" />, and complement <MathFormula tex="A^c = U \setminus A" /> mirrors{' '}
                      <MathFormula tex="\neg" />. Thus <MathFormula tex="(A \cup B)^c = A^c \cap B^c" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Cartesian Product A × B
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="A \times B = \{(a, b) \mid a \in A \land b \in B\}" /> models relational
                      database tables and typed product structs. Unlike sets, pairs are ordered:{' '}
                      <MathFormula tex="A \times B \neq B \times A" /> when <MathFormula tex="A \neq B" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Power Set |P(S)| = 2^|S|
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\mathcal{P}(S) = \{T \mid T \subseteq S\}" /> includes both{' '}
                      <MathFormula tex="\emptyset" /> and <MathFormula tex="S" />. In systems code, a{' '}
                      <code>uint64_t</code> bitset stores any subset of a 64-element universe in one CPU word.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the tight bridge to Chapter 1: every set identity is a propositional tautology in disguise via{' '}
                <MathFormula tex="x \in S" />. Be careful not to confuse membership (<MathFormula tex="\in" />) with
                subset inclusion (<MathFormula tex="\subseteq" />): <MathFormula tex="\emptyset \in \mathcal{P}(S)" />{' '}
                AND <MathFormula tex="\emptyset \subseteq \mathcal{P}(S)" />!
              </p>
            </>
          ),
          terms: ['Power Set P(S)', 'Cartesian Product A × B'],
          references: [
            {
              label: 'Naive Set Theory',
              authors: 'Halmos, P. R.',
              venue: 'Van Nostrand / Springer Undergraduate Texts in Mathematics',
              year: 1960,
            },
          ],
        },
        {
          id: 'functions-injections-bijections',
          title: 'Functions: Injections, Surjections & Bijections',
          subtitle: 'Cardinality comparisons, lossless encodings, and invertibility on finite and infinite sets',
          tag: 'Concept · Functions',
          fragments: 3,
          takeaway:
            'A function f: A → B is injective (1-to-1) iff distinct inputs never collide, surjective (onto) iff every element of B has a preimage, and bijective iff a unique inverse f⁻¹: B → A exists.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FunctionsMappingSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Injection (No Collisions)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="f(a_1) = f(a_2) \Rightarrow a_1 = a_2" />. A hash function with{' '}
                      <MathFormula tex="|Keys| &gt; |Buckets|" /> CANNOT be injective (Pigeonhole Principle).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Surjection (Full Coverage)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\forall b \in B, \exists a \in A \text{ s.t. } f(a) = b" />. Guarantees no
                      dead/unreachable target states in a protocol mapping.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Bijection (|A| = |B|)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Both injective and surjective—defining same cardinality <MathFormula tex="|A| = |B|" /> even
                      for infinite sets (e.g., <MathFormula tex="n \mapsto 2n" /> maps{' '}
                      <MathFormula tex="\mathbb{N}" /> bijectively to even integers).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                On finite sets of the same size (<MathFormula tex="|A| = |B| &lt; \infty" />), injective
                automatically implies surjective and vice versa. On infinite sets, that shortcut breaks:{' '}
                <MathFormula tex="f(n) = n + 1" /> on <MathFormula tex="\mathbb{N}" /> is injective but NOT surjective
                (nothing maps to <MathFormula tex="0" />)!
              </p>
            </>
          ),
          terms: ['Injection / Surjection / Bijection'],
        },
        {
          id: 'cantor-uncountability-diagonalization',
          title: 'Countable vs. Uncountable Infinity: Cantor’s Diagonalization',
          subtitle: 'Why |ℕ| = |ℚ| < |ℝ| = |P(ℕ)|, and why uncomputable functions outnumber all programs',
          tag: 'Concept · Diagonalization',
          fragments: 2,
          takeaway:
            'Cantor’s diagonal argument proves |S| < |P(S)| for every set S: every countable list of reals (or subsets of ℕ) misses the diagonal-flipped element x*, implying uncountably many functions are uncomputable.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CantorDiagonalizationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Cantor’s Theorem: No Surjection f: S → P(S)"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Assume for Contradiction',
                        tex: '\\exists\\, f: S \\twoheadrightarrow \\mathcal{P}(S) \\text{ (surjective)}',
                        note: 'Suppose every subset T ⊆ S appears as f(x) for some x ∈ S.',
                      },
                      {
                        label: 'Construct Diagonal Set D',
                        tex: 'D = \\{ x \\in S \\mid x \\notin f(x) \\} \\in \\mathcal{P}(S)',
                        note: 'Collect every element that is NOT contained in its own image subset.',
                      },
                      {
                        label: 'Test Preimage s* with f(s*) = D',
                        tex: 's^* \\in D \\iff s^* \\notin f(s^*) = D \\quad (\\bot)',
                        note: 'Contradiction! Whether s* ∈ D or s* ∉ D, the opposite follows, so D ∉ range(f).',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    <Callout kind="invariant" title="Computability Consequence (Turing, 1936)">
                      <p style={{ margin: 0, fontSize: '0.81rem' }}>
                        Every program in Python, Rust, or Turing Machines is a finite ASCII string in{' '}
                        <MathFormula tex="\Sigma^*" />—a <strong>countably infinite</strong> set (<MathFormula tex="\aleph_0" />).
                        Yet the set of decision problems <MathFormula tex="\mathcal{P}(\mathbb{N})" /> has{' '}
                        <strong>uncountable</strong> cardinality <MathFormula tex="2^{\aleph_0}" />. Therefore, almost
                        all mathematical functions are <em>uncomputable</em>!
                      </p>
                    </Callout>
                    <Callout kind="pitfall" title="Avoid 0.999... = 1.000... Ambiguity">
                      <p style={{ margin: 0, fontSize: '0.81rem' }}>
                        In base-10 diagonalization over <MathFormula tex="(0, 1)" />, choose flipped digits from{' '}
                        <MathFormula tex="\{4, 5\}" /> (never 0 or 9) so <MathFormula tex="x^*" /> cannot collide via
                        trailing-9 equivalence!
                      </p>
                    </Callout>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Cantor’s diagonal set <MathFormula tex="D = \{x \mid x \notin f(x)\}" /> is the exact same
                self-referential template behind Russell’s Paradox and Turing’s Halting Problem diagonalization!
              </p>
            </>
          ),
          terms: ['Countable vs. Uncountable (ℵ₀ vs. 2^ℵ₀)', 'Cantor Diagonalization'],
          references: [
            {
              label: 'Über eine elementare Frage der Mannigfaltigkeitslehre',
              authors: 'Cantor, G.',
              venue: 'Jahresbericht der Deutschen Mathematiker-Vereinigung, 1, pp. 75–78',
              year: 1891,
            },
            {
              label: 'On Computable Numbers, with an Application to the Entscheidungsproblem',
              authors: 'Turing, A. M.',
              venue: 'Proceedings of the London Mathematical Society, s2-42(1), pp. 230–265',
              year: 1936,
            },
          ],
        },
        {
          id: 'check-sets-cardinality',
          title: 'Diagnostic Check: Bijections & Cantor Diagonalization',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.1',
          takeaway:
            'Finite strings Σ* (programs) are countably infinite (|ℕ|), whereas P(ℕ) and ℝ are uncountable (2^ℵ₀); bijections preserve exact cardinality even between ℕ and proper subsets like 2ℕ.',
          visual: (
            <CheckQuestion
              scenario="A systems engineer claims: 'Because every Python script is a finite string of Unicode characters and every real number in [0, 1] can be approximated arbitrarily closely by floats, the set of real numbers [0, 1] must have the same cardinality as the set of all valid Python programs.'"
              prompt="Which statement accurately refutes or confirms this claim?"
              options={[
                {
                  id: 'a',
                  label: 'Confirmed: finite IEEE-754 floats are dense enough to establish a bijection with ℝ',
                  detail: 'Approximation implies a 1-to-1 correspondence with real numbers.',
                },
                {
                  id: 'b',
                  label: 'Refuted: Python programs form a countably infinite set (⊆ Σ*, size ℵ₀), whereas [0, 1] is uncountable (size 2^ℵ₀) by Cantor’s diagonalization',
                  detail: 'Arbitrary finite approximations only cover countable subsets like ℚ; diagonalization produces a real x* absent from any enumeration of programs.',
                },
                {
                  id: 'c',
                  label: 'Refuted: Python programs are strictly larger than ℝ because programs can take arbitrary inputs',
                  detail: 'Input spaces make Σ* uncountable.',
                },
                {
                  id: 'd',
                  label: 'Confirmed: by De Morgan’s Law, |P(Σ*)| = |Σ*|',
                  detail: 'Infinite power sets collapse to the same cardinality.',
                },
              ]}
              correctId="b"
              explanation="Every finite-length string over a finite alphabet Σ can be sorted by length then lexicographically, proving |Σ*| = ℵ₀ (countably infinite). IEEE-754 floats are finite (2⁶⁴ values) and even rationals ℚ are countable, whereas Cantor’s diagonalization proves no surjection exists from ℕ onto [0, 1] or P(ℕ)."
            />
          ),
          notes: (
            <>
              <p>
                This cardinality gap is the cleanest proof that most problems cannot even be named by a finite algorithm!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'binary-relations-equivalence-classes',
      number: '3.1.2',
      title: 'Binary Relations & Equivalence Classes',
      depth: 'mechanism',
      summary:
        'Classify binary relations by Reflexivity, Symmetry, Antisymmetry, and Transitivity; prove the Equivalence–Partition Theorem; and maintain equivalence classes dynamically with Disjoint-Set Union (Union–Find).',
      prerequisites: ['Section 3.1.1 (Set Algebra & Cartesian Products)'],
      terms: [
        'Binary Relation R ⊆ A × B',
        'Reflexive / Symmetric / Antisymmetric / Transitive',
        'Equivalence Class [a]_R & Quotient Set A / R',
        'Disjoint-Set Union (Union–Find)',
      ],
      slides: [
        {
          id: 'binary-relations-matrix-digraph',
          title: 'Binary Relations: Properties, Digraphs & Boolean Matrices',
          subtitle: 'Subsets R ⊆ A × A classified by self-loops, edge reversals, and 2-hop closures',
          tag: 'Mechanism · Relations',
          fragments: 3,
          takeaway:
            'Symmetry and Antisymmetry are NOT opposites: the identity relation {(a, a)} is BOTH symmetric and antisymmetric, while {(1, 2), (2, 1), (1, 3)} is NEITHER.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <RelationPropertiesSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Vacuous Truth on Transitivity</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Remember Chapter 1: <MathFormula tex="(a,b)\in R \land (b,c)\in R \Rightarrow (a,c)\in R" /> is{' '}
                      <strong>vacuously true</strong> whenever no 2-hop path exists (e.g., <MathFormula tex="R = \{(1,2)\}" />{' '}
                      is transitive!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Symmetric ≠ Not Antisymmetric
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Antisymmetry forbids <MathFormula tex="(a, b)" /> AND <MathFormula tex="(b, a)" /> only for{' '}
                      <MathFormula tex="a \neq b" />. Diagonal equality <MathFormula tex="\{(x, x)\}" /> satisfies both!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Two Great Relation Families
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Reflexive + Symmetric + Transitive</strong> = Equivalence Relation (equality-like).{' '}
                      <strong>Reflexive + Antisymmetric + Transitive</strong> = Partial Order (hierarchy-like).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Representing <MathFormula tex="R \subseteq A \times A" /> as a <MathFormula tex="|A| \times |A|" />{' '}
                Boolean matrix <MathFormula tex="M" /> makes transitive closure concrete: <MathFormula tex="R^2" /> is
                Boolean matrix multiplication <MathFormula tex="M \odot M" />, and Warshall’s algorithm computes{' '}
                <MathFormula tex="R^+" /> in <MathFormula tex="O(|A|^3)" /> time.
              </p>
            </>
          ),
          terms: [
            'Binary Relation R ⊆ A × B',
            'Reflexive / Symmetric / Antisymmetric / Transitive',
          ],
        },
        {
          id: 'equivalence-relations-partitions',
          title: 'Equivalence Relations & The Partition Theorem',
          subtitle: 'How Reflexivity, Symmetry, and Transitivity carve any set A into disjoint Equivalence Classes A / R',
          tag: 'Mechanism · Partitions',
          fragments: 2,
          takeaway:
            'Every Equivalence Relation R on A induces a unique partition into disjoint equivalence classes [a]_R = {x ∈ A | (a, x) ∈ R}; conversely, every partition defines an equivalence relation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <EquivalencePartitionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Proof: Two Classes [a] and [b] Are Disjoint or Identical"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Suppose Non-Empty Overlap',
                        tex: 'z \\in [a]_R \\cap [b]_R \\implies (a, z) \\in R \\land (b, z) \\in R',
                        note: 'Assume [a] and [b] share at least one witness element z.',
                      },
                      {
                        label: 'Apply Symmetry + Transitivity',
                        tex: '(b, z) \\in R \\xrightarrow{\\text{sym}} (z, b) \\in R \\xrightarrow{\\text{trans}} (a, b) \\in R',
                        note: 'Any element x ∈ [a] satisfies (x, a) ∈ R and thus (x, b) ∈ R.',
                      },
                      {
                        label: 'Conclude Class Equality',
                        tex: '\\forall x,\\; x \\in [a]_R \\iff x \\in [b]_R \\implies [a]_R = [b]_R',
                        note: 'By symmetry of the argument, [a]_R ⊆ [b]_R and [b]_R ⊆ [a]_R. Reflexivity ensures a ∈ [a]_R ≠ ∅.',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    <div className="panel-box">
                      <div className="panel-box-title">CS Quotient Sets (A / ~)</div>
                      <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        <li>
                          <strong>Modular Arithmetic:</strong> <MathFormula tex="\mathbb{Z} / {\equiv_m}" /> collapses
                          integers into <MathFormula tex="m" /> residue classes <MathFormula tex="[0], \dots, [m-1]" />.
                        </li>
                        <li>
                          <strong>Undirected Reachability:</strong> Path-existence partitions vertices into Connected
                          Components.
                        </li>
                        <li>
                          <strong>Deterministic Finite Automaton (DFA) Minimization:</strong> Myhill–Nerode merges
                          states with identical future acceptance suffixes.
                        </li>
                      </ul>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Whenever a compiler or distributed system "canonicalizes" objects (interned strings, alpha-equivalent
                lambdas, or <MathFormula tex="\mathbb{Z}_m" />), it is picking one representative from each equivalence
                class in the quotient set <MathFormula tex="A / R" />.
              </p>
            </>
          ),
          terms: ['Equivalence Class [a]_R & Quotient Set A / R'],
        },
        {
          id: 'union-find-equivalence-closure',
          title: 'Maintaining Equivalence Classes in Code: Disjoint-Set Union (Union–Find)',
          subtitle: 'Dynamic quotient maintenance via path compression and union by rank in O(α(n)) amortized time',
          tag: 'Mechanism · Union–Find',
          takeaway:
            'Disjoint-Set Union (Union–Find) represents each equivalence class [a] as a rooted tree with a canonical representative find(a); path compression + union by rank keeps operations near-O(1) amortized.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="Disjoint-Set Union (Union–Find) for Dynamic Equivalence Relations"
                filename="union_find.py"
                language="python"
                code={UNION_FIND_PYTHON}
                steps={[
                  {
                    title: 'Initialize Singleton Partition',
                    lines: [3, 4, 5],
                    tag: 'Reflexive Base',
                    explanation:
                      'Each element i starts as its own canonical representative parent[i] = i, forming the finest partition {{0}, {1}, ..., {n−1}}.',
                  },
                  {
                    title: 'Find Canonical Representative + Path Compression',
                    lines: [7, 8, 9, 10],
                    tag: 'Quotient Lookup',
                    explanation:
                      'Walking parent pointers locates the root representative of [x]. Path compression flattens visited nodes directly to the root, accelerating future queries.',
                  },
                  {
                    title: 'Merge Equivalence Classes by Rank',
                    lines: [12, 13, 14, 15, 16, 17, 18, 19, 20],
                    tag: 'Transitive Union',
                    explanation:
                      'union(a, b) merges [a] and [b] by attaching the shallower tree root under the taller root. Checking find(a) == find(b) answers equivalence queries in O(α(n)) amortized time.',
                  },
                ]}
              />
              <Callout kind="production" title="Where Union–Find Powers Production Systems">
                <p style={{ margin: 0, fontSize: '0.81rem' }}>
                  <strong>Hindley–Milner type inference</strong> (OCaml, Haskell, Rust trait unification) unifies type
                  variables via Union–Find; <strong>Kruskal’s Minimum Spanning Tree (MST)</strong> algorithm tests
                  same-component cycles in <MathFormula tex="O(E \alpha(V))" />; and{' '}
                  <strong>e-graph equality saturation</strong> (<code>egg</code>) merges congruent Abstract Syntax Tree (AST) nodes using
                  Union–Find!
                </p>
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the trade-off: Union–Find excels at <em>monotone equivalence merging</em> (adding pairs{' '}
                <MathFormula tex="a \sim b" />), whereas deleting equivalence edges requires dynamic connectivity
                structures rather than simple parent compression.
              </p>
            </>
          ),
          terms: ['Disjoint-Set Union (Union–Find)'],
          references: [
            {
              label: 'Efficiency of a Good But Not Linear Set Union Algorithm',
              authors: 'Tarjan, R. E.',
              venue: 'Journal of the ACM, 22(2), pp. 215–225',
              year: 1975,
            },
            {
              label: 'A Theorem on Boolean Matrices (Warshall’s Transitive Closure)',
              authors: 'Warshall, S.',
              venue: 'Journal of the ACM, 9(1), pp. 11–12',
              year: 1962,
            },
          ],
        },
        {
          id: 'check-equivalence-relations',
          title: 'Diagnostic Check: Equivalence Relations & Partitions',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.2',
          takeaway:
            'A relation is an equivalence relation iff it is reflexive, symmetric, and transitive; failing transitivity or reflexivity prevents disjoint partitioning.',
          visual: (
            <CheckQuestion
              scenario="On the set of integers ℤ, consider the 'near-equal' relation R = { (a, b) ∈ ℤ × ℤ | |a − b| ≤ 1 }."
              prompt="Does R form an equivalence relation partitioning ℤ into equivalence classes, and why or why not?"
              options={[
                {
                  id: 'a',
                  label: 'Yes: R is reflexive, symmetric, and transitive, partitioning ℤ into overlapping intervals',
                  detail: 'Partitions are allowed to overlap when differences are at most 1.',
                },
                {
                  id: 'b',
                  label: 'No: R fails reflexivity because |a − a| = 0 is not equal to 1',
                  detail: 'Inequality |a − b| ≤ 1 excludes the diagonal (a, a).',
                },
                {
                  id: 'c',
                  label: 'No: R fails symmetry because a − b has opposite sign to b − a',
                  detail: 'Reversing arguments negates the distance.',
                },
                {
                  id: 'd',
                  label: 'No: R is reflexive and symmetric, but fails transitivity—(0, 1) ∈ R and (1, 2) ∈ R yet (0, 2) ∉ R',
                  detail: 'Without transitivity, "classes" overlap (1 would belong to both [0] and [2]), breaking the Partition Theorem.',
                },
              ]}
              correctId="d"
              explanation="For every a, |a − a| = 0 ≤ 1 (reflexive) and |a − b| = |b − a| (symmetric). However, (0, 1) ∈ R and (1, 2) ∈ R while |0 − 2| = 2 > 1, so (0, 2) ∉ R! Failure of transitivity prevents R from forming disjoint equivalence classes."
            />
          ),
          notes: (
            <>
              <p>
                Floating-point approximate equality (<code>abs(a - b) &lt; eps</code>) has this exact bug! It is NOT
                transitive, which is why hashing or sorting with approximate equality corrupts hash tables and trees.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
