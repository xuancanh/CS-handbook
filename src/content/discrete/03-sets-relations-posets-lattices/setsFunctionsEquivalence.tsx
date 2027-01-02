import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function SetVocabularySvg() {
  const ops = [
    {
      title: 'A ∪ B (Union)',
      sub: 'In A OR B (or both)',
      result: '{1, 2, 3}',
      leftFill: 'var(--accent-soft)',
      midFill: 'var(--accent-soft)',
      rightFill: 'var(--accent-soft)',
      stroke: 'var(--accent)',
      x: 14,
    },
    {
      title: 'A ∩ B (Intersection)',
      sub: 'In BOTH A and B',
      result: '{2}',
      leftFill: 'var(--bg-subtle)',
      midFill: 'var(--ok-soft)',
      rightFill: 'var(--bg-subtle)',
      stroke: 'var(--ok)',
      x: 282,
    },
    {
      title: 'A \\ B (Difference)',
      sub: 'In A, NOT in B',
      result: '{1}',
      leftFill: 'var(--teal-soft)',
      midFill: 'var(--bg-subtle)',
      rightFill: 'var(--bg-subtle)',
      stroke: 'var(--teal)',
      x: 550,
    },
  ];

  return (
    <svg
      viewBox="0 0 820 156"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three tiny Venn diagrams illustrating Union, Intersection, and Set Difference for A = {1, 2} and B = {2, 3}"
    >
      {ops.map((op) => (
        <g key={op.title}>
          <rect
            x={op.x}
            y="8"
            width="256"
            height="140"
            rx="10"
            fill="var(--bg-elevated)"
            stroke={op.stroke}
            strokeWidth="1.6"
          />
          <text x={op.x + 128} y="28" textAnchor="middle" fontSize="11.2" fontWeight="700" fill={op.stroke}>
            {op.title}
          </text>
          <text x={op.x + 128} y="43" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
            {op.sub}
          </text>

          {/* Left circle A */}
          <circle cx={op.x + 104} cy="84" r="29" fill={op.leftFill} stroke="var(--border-strong)" strokeWidth="1.4" />
          {/* Right circle B */}
          <circle cx={op.x + 152} cy="84" r="29" fill={op.rightFill} stroke="var(--border-strong)" strokeWidth="1.4" />
          {/* Center overlap highlight pill */}
          <ellipse cx={op.x + 128} cy="84" rx="11" ry="20" fill={op.midFill} stroke="none" />

          <text x={op.x + 93} y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            1
          </text>
          <text x={op.x + 128} y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            2
          </text>
          <text x={op.x + 163} y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            3
          </text>

          <text x={op.x + 128} y="133" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill={op.stroke}>
            Result: {op.result}
          </text>
        </g>
      ))}
    </svg>
  );
}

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
      <text x="30" y="33" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        A. Set Operations &amp; De Morgan in Universe U
      </text>
      <text x="30" y="49" fontSize="9.6" fill="var(--text-muted)">
        Membership test: x ∈ A ∩ B ⇔ (x ∈ A) ∧ (x ∈ B)
      </text>

      <rect x="34" y="62" width="340" height="108" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="46" y="78" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        U
      </text>
      <circle cx="162" cy="116" r="42" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx="238" cy="116" r="42" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="142" y="119" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        A \ B
      </text>
      <text x="200" y="119" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        A ∩ B
      </text>
      <text x="258" y="119" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        B \ A
      </text>

      <text x="204" y="192" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ · |A × B| = |A| · |B|
      </text>

      {/* Right panel: Power Set Bitmask Bijection */}
      <rect x="412" y="10" width="394" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="428" y="33" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Power Set 𝒫(&#123;a, b, c&#125;) ↔ 3-Bit Masks
      </text>
      <text x="428" y="49" fontSize="9.6" fill="var(--text-muted)">
        Bit i = 1 iff element i ∈ S ⇒ |𝒫(S)| = 2^|S| = 8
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
            <text x={bx + 52} y={by + 16} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
              ↔ {r.subset}
            </text>
            <text x={bx + 160} y={by + 16} textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              |{r.card}|
            </text>
          </g>
        );
      })}

      <text x="609" y="194" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        n elements ↔ n-bit masks (permissions, feature flags)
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
    { n: '1', digits: ['5', '1', '4', '9', '2'], flip: '4' },
    { n: '2', digits: ['3', '8', '0', '2', '7'], flip: '4' },
    { n: '3', digits: ['7', '4', '2', '6', '1'], flip: '4' },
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
      <text x="30" y="33" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        A. Countably Infinite: |ℕ| = |ℤ| = |ℚ| = ℵ₀
      </text>
      <text x="30" y="49" fontSize="9.4" fill="var(--text-muted)">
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
      <text x="202" y="204" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        Order by sum (p + q) = 2, 3, 4... ⇒ bijection to ℕ
      </text>

      {/* Right: Cantor Diagonalization */}
      <rect x="406" y="10" width="400" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="422" y="33" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        B. Uncountable ℝ (1891): Flip Diagonal Digit dᵢᵢ
      </text>
      <text x="422" y="49" fontSize="9.4" fill="var(--text-muted)">
        Pick 4 if dᵢᵢ ≠ 4, else 5 — avoids trailing-9 ambiguity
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
      <text x="606" y="201" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        x* = 0.44445... ≠ f(k) at digit k for EVERY k ∈ ℕ!
      </text>
    </svg>
  );
}

function RelationPropertiesSvg() {
  const props = [
    {
      name: 'Reflexive ("hits itself")',
      law: '∀a ∈ A, (a, a) ∈ R',
      note: 'YES: =, ≤, mod 3 · NO: < (since 1 ≮ 1)',
      x: 14,
      y: 12,
      tone: 'accent' as const,
    },
    {
      name: 'Symmetric ("two-way arrow")',
      law: '(a, b) ∈ R ⇒ (b, a) ∈ R',
      note: 'YES: =, mod 3 · NO: <, ≤ (since 1 ≤ 2, 2 ≰ 1)',
      x: 418,
      y: 12,
      tone: 'teal' as const,
    },
    {
      name: 'Antisymmetric ("no 2-way pair if a ≠ b")',
      law: '(a, b) ∈ R ∧ (b, a) ∈ R ⇒ a = b',
      note: 'YES: =, <, ≤ · NO: mod 3 (1 ≡ 4 and 4 ≡ 1)',
      x: 14,
      y: 112,
      tone: 'purple' as const,
    },
    {
      name: 'Transitive ("2-hop implies shortcut")',
      law: '(a, b) ∈ R ∧ (b, c) ∈ R ⇒ (a, c) ∈ R',
      note: 'YES: =, <, ≤, mod 3 · NO: "within 1" (|a−b| ≤ 1)',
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
      aria-label="Four fundamental properties of binary relations on a set A with concrete examples: Reflexive, Symmetric, Antisymmetric, and Transitive"
    >
      {props.map((p) => {
        const c = toneColor(p.tone);
        return (
          <g key={p.name}>
            <rect x={p.x} y={p.y} width="388" height="88" rx="10" fill="var(--bg-elevated)" stroke={c} strokeWidth="1.6" />
            <text x={p.x + 16} y={p.y + 24} fontSize="11.4" fontWeight="700" fill={c}>
              {p.name}
            </text>
            <text x={p.x + 16} y={p.y + 47} fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {p.law}
            </text>
            <text x={p.x + 16} y={p.y + 70} fontSize="9.6" fill="var(--text-secondary)">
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
    { title: '[0]₃ = {0, 3, 6, ...}', desc: 'remainder 0 mod 3 · disjoint', x: 30, tone: 'accent' as const },
    { title: '[1]₃ = {1, 4, 7, ...}', desc: 'remainder 1 mod 3 · disjoint', x: 288, tone: 'teal' as const },
    { title: '[2]₃ = {2, 5, 8, ...}', desc: 'remainder 2 mod 3 · disjoint', x: 546, tone: 'ok' as const },
  ];

  return (
    <svg
      viewBox="0 0 820 178"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Equivalence relation congruence modulo 3 partitioning the set of non-negative integers into three disjoint equivalence classes [0], [1], and [2]"
    >
      <rect x="14" y="10" width="792" height="158" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="33" fontSize="11.4" fontWeight="700" fill="var(--text)">
        Quotient Set ℕ / ≡₃ : Disjoint, Non-Empty Buckets Covering All of ℕ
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
            <text x={c.x + 122} y="82" textAnchor="middle" fontSize="11.4" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
              {c.title}
            </text>
            <text x={c.x + 122} y="108" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
              {c.desc}
            </text>
          </g>
        );
      })}

      <text x="410" y="152" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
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

const SET_PRIMER_ROWS = [
  { sym: 'x ∈ A', name: 'Member of', meaning: 'x is inside set A', example: '1 ∈ {1, 2} (True)' },
  { sym: 'x ∉ A', name: 'Not a member', meaning: 'x is NOT inside set A', example: '3 ∉ {1, 2} (True)' },
  { sym: '∅', name: 'Empty set', meaning: 'The unique set with 0 items', example: '∅ = {}, |∅| = 0' },
  { sym: 'A ⊆ B', name: 'Subset', meaning: 'Every item of A is also in B', example: '{1, 2} ⊆ {1, 2} (True)' },
  { sym: 'A ⊂ B', name: 'Proper subset', meaning: 'Subset AND strictly smaller (A ≠ B)', example: '{2} ⊂ {2, 3} (True)' },
  { sym: '|A|', name: 'Cardinality', meaning: 'How many distinct items A holds', example: '|{1, 2}| = 2' },
  { sym: 'A ∪ B', name: 'Union', meaning: 'All items in A, in B, or in both', example: '{1, 2} ∪ {2, 3} = {1, 2, 3}' },
  { sym: 'A ∩ B', name: 'Intersection', meaning: 'Only items in BOTH A and B', example: '{1, 2} ∩ {2, 3} = {2}' },
  { sym: 'A \\ B', name: 'Difference', meaning: 'Items in A that are NOT in B', example: '{1, 2} \\ {2, 3} = {1}' },
  { sym: 'Aᶜ', name: 'Complement', meaning: 'Items in universe U not in A', example: 'U={1,2,3,4}: Aᶜ = {3, 4}' },
  { sym: 'A × B', name: 'Cartesian product', meaning: 'All ordered pairs (a, b)', example: '{(1,2), (1,3), (2,2), (2,3)}' },
  { sym: '𝒫(A)', name: 'Power set', meaning: 'Set of ALL subsets of A', example: '𝒫({1,2}) = {∅, {1}, {2}, {1,2}}' },
];

export const setsFunctionsEquivalenceTopic: Topic = {
  id: 'sets-functions-equivalence',
  number: '3.1',
  title: 'Sets, Cardinality, Functions & Equivalence Relations',
  summary:
    'Set vocabulary and algebra, Power Sets, Injective/Surjective/Bijective mappings, Cantor diagonalization separating countable from uncountable infinity, and Equivalence Relations partitioning sets into Disjoint-Set Union classes.',
  status: 'ready',
  sections: [
    {
      id: 'set-algebra-cardinality-cantor',
      number: '3.1.1',
      title: 'Set Algebra, Bijections & Cantor’s Diagonalization',
      depth: 'concept',
      summary:
        'Start from zero-jargon set notation on tiny examples, then master Power Sets, Injection/Surjection/Bijection invariants, and Cantor’s diagonal proof showing why uncountably many functions cannot be computed by countable programs.',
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
          id: 'set-notation-primer',
          title: 'Set Vocabulary Primer: Reading Every Symbol with Tiny Examples',
          subtitle: 'Zero-jargon reference using A = {1, 2}, B = {2, 3}, and universe U = {1, 2, 3, 4}',
          tag: 'Primer · Set Notation',
          fragments: 2,
          takeaway:
            'A set is an unordered collection of distinct items (duplicates collapse and order does not matter). Every symbol below can be tested directly on A = {1, 2} and B = {2, 3}.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SetVocabularySvg />
              <Fragment index={1} focusMode="highlight">
                <div
                  className="panel-box"
                  style={{
                    padding: '0.55rem 0.75rem',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.35rem 1.2rem',
                    fontSize: '0.79rem',
                  }}
                >
                  {SET_PRIMER_ROWS.slice(0, 6).map((r) => (
                    <div key={r.sym} style={{ minWidth: 0, display: 'flex', gap: '0.45rem', alignItems: 'baseline' }}>
                      <code style={{ fontWeight: 700, color: 'var(--accent)', minWidth: '3.6rem' }}>{r.sym}</code>
                      <span style={{ color: 'var(--text)' }}>
                        <strong>{r.name}:</strong> {r.meaning}{' '}
                        <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>
                          ({r.example})
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div
                  className="panel-box"
                  style={{
                    padding: '0.55rem 0.75rem',
                    borderColor: 'var(--ok-border)',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.35rem 1.2rem',
                    fontSize: '0.79rem',
                  }}
                >
                  {SET_PRIMER_ROWS.slice(6).map((r) => (
                    <div key={r.sym} style={{ minWidth: 0, display: 'flex', gap: '0.45rem', alignItems: 'baseline' }}>
                      <code style={{ fontWeight: 700, color: 'var(--ok)', minWidth: '3.6rem' }}>{r.sym}</code>
                      <span style={{ color: 'var(--text)' }}>
                        <strong>{r.name}:</strong> {r.meaning}{' '}
                        <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>
                          ({r.example})
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Welcome to Chapter 3! Before touching proofs, bitmasks, or infinities, let us read every set symbol out
                loud using just two tiny bags of numbers: <MathFormula tex="A = \{1, 2\}" /> and{' '}
                <MathFormula tex="B = \{2, 3\}" /> inside a universe <MathFormula tex="U = \{1, 2, 3, 4\}" />. Remember
                the golden rule of sets: <strong>order and duplicates do not matter</strong>, so{' '}
                <MathFormula tex="\{2, 1, 2\}" /> is the exact same set as <MathFormula tex="\{1, 2\}" />.
              </p>
              <p>
                Look at the top picture first. Union (<MathFormula tex="A \cup B" />) pours both bags together into{' '}
                <MathFormula tex="\{1, 2, 3\}" /> (keeping only one copy of <MathFormula tex="2" />). Intersection (
                <MathFormula tex="A \cap B" />) keeps only what overlaps: <MathFormula tex="\{2\}" />. Difference (
                <MathFormula tex="A \setminus B" />) starts with <MathFormula tex="A" /> and throws out anything that
                also appears in <MathFormula tex="B" />, leaving <MathFormula tex="\{1\}" />.
              </p>
              <p>
                In the bottom tables, watch two classic beginner traps closely. First, <MathFormula tex="\in" /> asks
                about a <em>single item</em> inside a set (<MathFormula tex="1 \in A" />), while{' '}
                <MathFormula tex="\subseteq" /> asks whether <em>one whole set</em> sits inside another (
                <MathFormula tex="\{1\} \subseteq A" />). Second, parentheses make ordered pairs different from sets:
                in <MathFormula tex="A \times B" />, the pair <MathFormula tex="(1, 2)" /> is NOT the same as{' '}
                <MathFormula tex="(2, 1)" />. Finally, the power set <MathFormula tex="\mathcal{P}(\{1, 2\})" /> collects
                all four subsets, including the empty set <MathFormula tex="\emptyset" /> and the full set{' '}
                <MathFormula tex="\{1, 2\}" /> itself!
              </p>
            </>
          ),
          terms: ['Power Set P(S)', 'Cartesian Product A × B'],
        },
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
                      Quick Chapter 1 reminder: De Morgan flips <MathFormula tex="\neg(p \lor q) \equiv \neg p \land \neg q" />.
                      In a universe <MathFormula tex="U" />, union <MathFormula tex="A \cup B" /> mirrors{' '}
                      <MathFormula tex="\lor" />, intersection <MathFormula tex="A \cap B" /> mirrors{' '}
                      <MathFormula tex="\land" />, and complement <MathFormula tex="A^c = U \setminus A" /> mirrors{' '}
                      <MathFormula tex="\neg" />, so <MathFormula tex="(A \cup B)^c = A^c \cap B^c" />.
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
                      database rows and typed structs. Pairs are ordered, so{' '}
                      <MathFormula tex="A \times B \neq B \times A" /> when <MathFormula tex="A \neq B" />, and{' '}
                      <MathFormula tex="|A \times B| = |A| \cdot |B|" />.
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
                      <code>uint64_t</code> bitset stores any subset of a 64-element universe in a single CPU register.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Now that the basic symbols are familiar, look at the two side-by-side panels. Panel A on the left shows
                why Chapter 1 propositional logic carries straight over into set algebra: ask whether an arbitrary point{' '}
                <MathFormula tex="x \in U" /> lies inside a shaded region, and every set law turns into a truth-table
                identity. For example, saying “<MathFormula tex="x" /> is NOT in <MathFormula tex="A \cup B" />” is the
                same as saying “<MathFormula tex="x" /> is outside <MathFormula tex="A" /> AND outside{' '}
                <MathFormula tex="B" />,” which gives De Morgan’s set law{' '}
                <MathFormula tex="(A \cup B)^c = A^c \cap B^c" />.
              </p>
              <p>
                Panel B on the right reveals one of the cleanest tricks in computer science: representing subsets as
                binary numbers. To build a subset of <MathFormula tex="\{a, b, c\}" />, you make one independent yes/no
                choice per element—so 3 bits give <MathFormula tex="2^3 = 8" /> subsets. Read row <code>011</code> as
                “skip <MathFormula tex="a" />, include <MathFormula tex="b" />, include <MathFormula tex="c" />,” which
                gives <MathFormula tex="\{b, c\}" />. That is literally how Unix file permissions (<code>rwx</code>) and
                feature flags pack whole sets into integers, turning <MathFormula tex="\cup" /> into bitwise{' '}
                <code>|</code> and <MathFormula tex="\cap" /> into bitwise <code>&amp;</code>!
              </p>
              <p>
                Keep the distinction between <MathFormula tex="\in" /> and <MathFormula tex="\subseteq" /> sharp for{' '}
                <MathFormula tex="\mathcal{P}(S)" />: the empty set satisfies both{' '}
                <MathFormula tex="\emptyset \in \mathcal{P}(S)" /> (it is one of the 8 listed subsets) AND{' '}
                <MathFormula tex="\emptyset \subseteq \mathcal{P}(S)" /> (every set contains the empty set as a subset).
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
                      <MathFormula tex="f(a_1) = f(a_2) \Rightarrow a_1 = a_2" /> (Chapter 1 contrapositive:{' '}
                      <MathFormula tex="a_1 \neq a_2 \Rightarrow f(a_1) \neq f(a_2)" />). A hash function with{' '}
                      <MathFormula tex="|Keys| &gt; |Buckets|" /> cannot be injective (Pigeonhole Principle).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Surjection (Full Coverage)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="\forall b \in B, \exists a \in A \text{ s.t. } f(a) = b" />. Every target item in
                      the codomain <MathFormula tex="B" /> gets hit by at least one arrow, leaving zero dead or
                      unreachable states.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Bijection (|A| = |B|)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Both injective and surjective—defining same cardinality <MathFormula tex="|A| = |B|" /> even for
                      infinite sets (e.g., <MathFormula tex="n \mapsto 2n" /> pairs all of{' '}
                      <MathFormula tex="\mathbb{N}" /> 1-to-1 with the even integers).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of a function <MathFormula tex="f: A \to B" /> as a bundle of arrows where every input dot in{' '}
                <MathFormula tex="A" /> shoots out <strong>exactly one</strong> arrow into <MathFormula tex="B" />. The
                three panels ask what happens at the <em>receiving</em> end in <MathFormula tex="B" />.
              </p>
              <p>
                In Panel 1 (<strong>Injective</strong>), look at <MathFormula tex="b_2" />: it is empty, and that is
                totally fine! What matters is that NO target dot gets hit by two arrows—so <MathFormula tex="B" /> must
                be at least as big as <MathFormula tex="A" /> (<MathFormula tex="|A| \le |B|" />). In Panel 2 (
                <strong>Surjective</strong>), <MathFormula tex="b_1" /> gets hit twice (collision!), and that is fine—what
                matters is that NO target dot is left empty, so <MathFormula tex="|A| \ge |B|" />. In Panel 3 (
                <strong>Bijective</strong>), every dot in <MathFormula tex="B" /> receives <em>exactly one</em> arrow, so
                you can reverse every arrow cleanly to get <MathFormula tex="f^{-1}: B \to A" />.
              </p>
              <p>
                Watch out for a sneaky infinite-set surprise! On finite sets with{' '}
                <MathFormula tex="|A| = |B| &lt; \infty" />, injective automatically implies surjective. On infinite
                sets, that shortcut breaks: <MathFormula tex="f(n) = n + 1" /> from <MathFormula tex="\mathbb{N}" /> to{' '}
                <MathFormula tex="\mathbb{N}" /> never collides (injective), yet nothing maps to <MathFormula tex="0" />{' '}
                (NOT surjective)!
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
                  <div style={{ minWidth: 0 }}>
                    <Derivation
                      title="Cantor’s Theorem: No Surjection f: S → P(S)"
                      revealAllByDefault={false}
                      steps={[
                        {
                          label: 'Assume for Contradiction (Ch. 2)',
                          tex: '\\exists\\, f: S \\twoheadrightarrow \\mathcal{P}(S) \\text{ (surjective)}',
                          note: 'Ch. 2 reminder: suppose the opposite holds—every subset T ⊆ S appears as f(x) for some x ∈ S.',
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
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', minWidth: 0 }}>
                    <Callout kind="invariant" title="Computability Consequence (Turing, 1936)">
                      <p style={{ margin: 0, fontSize: '0.81rem' }}>
                        Every program in Python, Rust, or Turing Machines is a finite ASCII string in{' '}
                        <MathFormula tex="\Sigma^*" />—a <strong>countably infinite</strong> set (
                        <MathFormula tex="\aleph_0" />). Yet the set of decision problems{' '}
                        <MathFormula tex="\mathcal{P}(\mathbb{N})" /> has <strong>uncountable</strong> cardinality{' '}
                        <MathFormula tex="2^{\aleph_0}" />. Therefore, almost all mathematical functions are{' '}
                        <em>uncomputable</em>!
                      </p>
                    </Callout>
                    <Callout kind="pitfall" title="Avoid 0.999... = 1.000... Ambiguity">
                      <p style={{ margin: 0, fontSize: '0.81rem' }}>
                        In base-10 diagonalization over <MathFormula tex="(0, 1)" />, choose flipped digits from{' '}
                        <MathFormula tex="\{4, 5\}" /> (never 0 or 9) so <MathFormula tex="x^*" /> cannot accidentally
                        equal a listed number via trailing-9 equivalence!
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
                Here is one of the most astonishing ideas in all of math: <strong>not all infinities are the same size!</strong>{' '}
                A set is called <strong>countable</strong> (size <MathFormula tex="\aleph_0" />, “aleph-null”) if you can
                list its items as item 1, item 2, item 3, … without missing any. Panel A shows how to list every pair{' '}
                <MathFormula tex="(p, q)" /> of positive integers by walking along diagonals of constant sum:{' '}
                <MathFormula tex="(1,1)" />, then <MathFormula tex="(1,2), (2,1)" />, then{' '}
                <MathFormula tex="(1,3), (2,2), (3,1)" />. That proves even the rationals <MathFormula tex="\mathbb{Q}" />{' '}
                are countable!
              </p>
              <p>
                Now trace Panel B row by row to see why the real numbers in <MathFormula tex="(0, 1)" />{' '}
                <em>cannot</em> fit on any numbered list. Pretend someone hands you a complete list{' '}
                <MathFormula tex="f(1), f(2), f(3), \dots" />. We build a spoiler number <MathFormula tex="x^*" /> by
                looking at the highlighted diagonal digit <MathFormula tex="d_{ii}" /> in row <MathFormula tex="i" /> and
                deliberately picking a different digit (<code>4</code> unless the diagonal is already <code>4</code>, in
                which case <code>5</code>). Look at row 1: <MathFormula tex="f(1)" /> has <code>5</code> in slot 1, so{' '}
                <MathFormula tex="x^*" /> gets <code>4</code>. Row 5 has <code>4</code> in slot 5, so{' '}
                <MathFormula tex="x^*" /> gets <code>5</code>. Because <MathFormula tex="x^*" /> disagrees with row{' '}
                <MathFormula tex="k" /> in digit <MathFormula tex="k" />, it cannot equal ANY entry on the list—a
                Chapter 2 Proof by Contradiction!
              </p>
              <p>
                The Derivation box on the bottom left generalizes the exact same self-referential trick to prove{' '}
                <MathFormula tex="|S| &lt; |\mathcal{P}(S)|" /> for every set <MathFormula tex="S" />—the very same
                diagonal pattern behind Russell’s Paradox and Turing’s Halting Problem!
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
                  label: 'Confirmed: IEEE-754 floats are dense enough to form a bijection with [0, 1]',
                  detail: 'Approximation implies a 1-to-1 correspondence with real numbers.',
                },
                {
                  id: 'b',
                  label: 'Refuted: programs are countable (⊆ Σ*, ℵ₀), while [0, 1] is uncountable',
                  detail: 'Arbitrary finite approximations only cover countable subsets like ℚ; Cantor’s diagonalization proves |[0, 1]| = 2^ℵ₀ by producing a real x* absent from any program list.',
                },
                {
                  id: 'c',
                  label: 'Refuted: Python programs outnumber [0, 1] because inputs can be unbounded',
                  detail: 'Input spaces make Σ* uncountable.',
                },
                {
                  id: 'd',
                  label: 'Confirmed: by De Morgan’s Law, every infinite power set |P(Σ*)| = |Σ*|',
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
                Pause and test your intuition before revealing the answer. Ask yourself two separate questions: first,
                can we put every valid Python program on a single numbered list (length-1 strings, then length-2 strings,
                and so on)? Yes—every program is finite! Second, does “you can approximate a real number arbitrarily
                closely” mean every real number gets its own unique entry in that list? No—fractions approximate reals
                arbitrarily closely too, yet Cantor proved <MathFormula tex="[0, 1]" /> is strictly larger than any
                countable list. That gap guarantees most real numbers and functions are uncomputable.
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
        'Start from concrete relations (=, <, ≤, same remainder mod 3) to master Reflexivity, Symmetry, Antisymmetry, and Transitivity; prove the Equivalence–Partition Theorem; and maintain equivalence classes dynamically with Disjoint-Set Union (Union–Find).',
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
          title: 'Binary Relations: Properties, Concrete Examples & Boolean Matrices',
          subtitle: 'Subsets R ⊆ A × A tested on =, <, ≤, and same remainder mod 3 before matrix form',
          tag: 'Mechanism · Relations',
          fragments: 3,
          takeaway:
            'Symmetry and Antisymmetry are NOT opposites: the equality relation {(a, a)} is BOTH symmetric and antisymmetric, while {(1, 2), (2, 1), (1, 3)} is NEITHER.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <RelationPropertiesSvg />

              {/* Compact concrete comparison table BEFORE Boolean matrices */}
              <div className="panel-box" style={{ padding: '0.45rem 0.7rem', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.77rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)' }}>
                      <th style={{ textAlign: 'left', padding: '0.25rem 0.4rem' }}>Relation on ℤ</th>
                      <th style={{ textAlign: 'center', padding: '0.25rem 0.4rem' }}>Reflexive</th>
                      <th style={{ textAlign: 'center', padding: '0.25rem 0.4rem' }}>Symmetric</th>
                      <th style={{ textAlign: 'center', padding: '0.25rem 0.4rem' }}>Antisymmetric</th>
                      <th style={{ textAlign: 'center', padding: '0.25rem 0.4rem' }}>Transitive</th>
                      <th style={{ textAlign: 'left', padding: '0.25rem 0.4rem' }}>Family</th>
                    </tr>
                  </thead>
                  <tbody className="mono">
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.25rem 0.4rem', fontWeight: 700 }}>= (equals)</td>
                      <td style={{ textAlign: 'center', color: 'var(--ok)' }}>Yes</td>
                      <td style={{ textAlign: 'center', color: 'var(--ok)' }}>Yes</td>
                      <td style={{ textAlign: 'center', color: 'var(--ok)' }}>Yes</td>
                      <td style={{ textAlign: 'center', color: 'var(--ok)' }}>Yes</td>
                      <td style={{ padding: '0.25rem 0.4rem', color: 'var(--accent)' }}>Both!</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.25rem 0.4rem', fontWeight: 700 }}>&lt; (less than)</td>
                      <td style={{ textAlign: 'center', color: 'var(--danger)' }}>No</td>
                      <td style={{ textAlign: 'center', color: 'var(--danger)' }}>No</td>
                      <td style={{ textAlign: 'center', color: 'var(--ok)' }}>Yes</td>
                      <td style={{ textAlign: 'center', color: 'var(--ok)' }}>Yes</td>
                      <td style={{ padding: '0.25rem 0.4rem', color: 'var(--text-muted)' }}>Strict order</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.25rem 0.4rem', fontWeight: 700 }}>≤ (at most)</td>
                      <td style={{ textAlign: 'center', color: 'var(--ok)' }}>Yes</td>
                      <td style={{ textAlign: 'center', color: 'var(--danger)' }}>No</td>
                      <td style={{ textAlign: 'center', color: 'var(--ok)' }}>Yes</td>
                      <td style={{ textAlign: 'center', color: 'var(--ok)' }}>Yes</td>
                      <td style={{ padding: '0.25rem 0.4rem', color: 'var(--purple)' }}>Partial order</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.25rem 0.4rem', fontWeight: 700 }}>≡₃ (same rem mod 3)</td>
                      <td style={{ textAlign: 'center', color: 'var(--ok)' }}>Yes</td>
                      <td style={{ textAlign: 'center', color: 'var(--ok)' }}>Yes</td>
                      <td style={{ textAlign: 'center', color: 'var(--danger)' }}>No</td>
                      <td style={{ textAlign: 'center', color: 'var(--ok)' }}>Yes</td>
                      <td style={{ padding: '0.25rem 0.4rem', color: 'var(--teal)' }}>Equivalence</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Vacuous Truth (Ch. 1 Reminder)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In Chapter 1, an “if P then Q” statement is automatically <strong>true</strong> whenever P is
                      false. So <MathFormula tex="R = \{(1, 2)\}" /> is transitive (no 2-hop path exists to break it!),
                      and <MathFormula tex="&lt;" /> is vacuously antisymmetric (no pair has both <MathFormula tex="a&lt;b" /> and <MathFormula tex="b&lt;a" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Symmetric ≠ Not Antisymmetric
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Antisymmetry forbids two-way arrows <em>only</em> between distinct nodes (
                      <MathFormula tex="a \neq b" />). As row 1 shows, equality <code>=</code> satisfies BOTH!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Boolean Matrices &amp; Two Families
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Encode <MathFormula tex="M[i][j] = 1 \iff (a_i, a_j) \in R" />: reflexive = 1s on diagonal;
                      symmetric = <MathFormula tex="M = M^T" />. Swapping symmetry for antisymmetry turns an{' '}
                      <strong>Equivalence</strong> into a <strong>Partial Order</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>binary relation</strong> <MathFormula tex="R" /> on a set <MathFormula tex="A" /> is simply a
                list of allowed ordered pairs <MathFormula tex="R \subseteq A \times A" />. Before jumping to matrices,
                test all four properties on the four familiar relations in the table using plain English:
              </p>
              <p>
                <strong>Reflexive</strong> asks: “Does every item relate to itself?” Yes for <code>=</code>,{' '}
                <code>≤</code>, and <code>same rem mod 3</code>, no for <code>&lt;</code>. <strong>Symmetric</strong>{' '}
                asks: “Whenever an arrow goes from <MathFormula tex="a" /> to <MathFormula tex="b" />, does it come right
                back?” Yes for <code>=</code> and <code>mod 3</code>, no for <code>≤</code>.{' '}
                <strong>Antisymmetric</strong> asks: “Are two-way arrows between <em>different</em> items forbidden?”
                Yes for <code>=</code>, <code>&lt;</code>, and <code>≤</code>; no for <code>mod 3</code> because{' '}
                <MathFormula tex="1 \equiv_3 4" /> and <MathFormula tex="4 \equiv_3 1" /> even though{' '}
                <MathFormula tex="1 \neq 4" />. <strong>Transitive</strong> asks: “Whenever you can take two hops{' '}
                <MathFormula tex="a \to b \to c" />, is the direct shortcut <MathFormula tex="a \to c" /> already
                there?”
              </p>
              <p>
                Once that clicks, the Boolean matrix <MathFormula tex="M" /> is just a grid recording <code>1</code> for
                each pair in <MathFormula tex="R" /> and <code>0</code> otherwise. Warshall’s algorithm uses that grid
                to compute the <em>transitive closure</em> <MathFormula tex="R^+" />—adding every missing shortcut—in{' '}
                <MathFormula tex="O(|A|^3)" /> time.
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
                  <div style={{ minWidth: 0 }}>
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
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', minWidth: 0 }}>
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
                An <strong>equivalence relation</strong> (Reflexive + Symmetric + Transitive) is math’s formal version
                of “belongs in the same bucket.” Look at the diagram for <MathFormula tex="\mathbb{N}" /> grouped by
                remainder when divided by 3: every number lands in <strong>one and only one</strong> bucket—
                <MathFormula tex="[0]_3" />, <MathFormula tex="[1]_3" />, or <MathFormula tex="[2]_3" />. None of the
                buckets is empty, no two buckets share an element, and together they cover all of{' '}
                <MathFormula tex="\mathbb{N}" />. That is literally what a <strong>partition</strong> means!
              </p>
              <p>
                Step through the Derivation on the bottom left to see why all three axioms are needed. Reflexivity puts{' '}
                <MathFormula tex="a" /> inside its own bucket <MathFormula tex="[a]_R" />, so no bucket is empty. If two
                buckets <MathFormula tex="[a]_R" /> and <MathFormula tex="[b]_R" /> overlap on even a single shared item{' '}
                <MathFormula tex="z" />, symmetry reverses <MathFormula tex="(b, z)" /> to <MathFormula tex="(z, b)" />{' '}
                and transitivity chains <MathFormula tex="(a, z)" /> with <MathFormula tex="(z, b)" />—gluing the two
                buckets into one identical set!
              </p>
              <p>
                The collection of all buckets is called the <strong>quotient set</strong> <MathFormula tex="A / R" />.
                Whenever a compiler interns strings or groups equivalent automaton states, it picks one representative
                per bucket so expensive comparisons collapse into fast equality checks.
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
                  <strong>e-graph equality saturation</strong> (<code>egg</code>) merges congruent Abstract Syntax Tree
                  (AST) nodes using Union–Find!
                </p>
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Here is how the Partition Theorem comes alive in 20 lines of Python. Instead of storing an entire list
                of members for each equivalence class, <code>DisjointSetUnion</code> stores every bucket as an inverted
                tree whose <strong>root</strong> acts as the bucket’s single canonical representative. Two items{' '}
                <code>a</code> and <code>b</code> sit in the same equivalence class if and only if{' '}
                <code>find(a) == find(b)</code>.
              </p>
              <p>
                Walk through the three code steps. First, <code>__init__</code> sets <code>parent[i] = i</code>: everyone
                starts in their own singleton bucket (reflexivity). Second, <code>find(x)</code> walks up toward the
                root, and on the way back down <strong>path compression</strong> rewires every visited node to point
                directly at the root—flattening tall chains for free. Third, <code>union(a, b)</code> attaches the
                shorter tree under the taller one (<strong>union by rank</strong>) so trees stay shallow automatically.
              </p>
              <p>
                Together, those two tricks achieve <MathFormula tex="O(\alpha(n))" /> amortized time per call, where the
                inverse Ackermann function <MathFormula tex="\alpha(n)" /> is at most 4 for any input size smaller than
                the atoms in the observable universe. The one trade-off: Union–Find only supports <em>merging</em>{' '}
                classes; undoing or deleting an equivalence edge requires heavier dynamic connectivity data structures.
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
                Check all three equivalence rules one at a time on tiny integers like <code>0, 1, 2</code>! Notice that
                the exact same trap shows up in production code whenever someone writes floating-point “almost equal”
                with <code>abs(a - b) &lt; eps</code>. It looks harmless, but a chain of tiny steps adds up past{' '}
                <code>eps</code>—breaking transitivity and silently corrupting hash tables, deduplicators, and sorting
                routines.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
