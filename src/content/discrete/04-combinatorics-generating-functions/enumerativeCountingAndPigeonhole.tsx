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

function SumProductTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of the Sum Rule on disjoint unions versus the Product Rule as a Cartesian choice tree"
    >
      <defs>
        <marker id="comb-arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="comb-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Sum Rule */}
      <rect x="14" y="10" width="384" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Sum Rule (Disjoint Choice: A ⊔ B)
      </text>
      <text x="30" y="50" fontSize="10" fill="var(--text-muted)">
        Pick EITHER from task A (|A| ways) OR disjoint task B (|B| ways)
      </text>

      <rect x="44" y="72" width="142" height="64" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="115" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Set A (|A| = 3)
      </text>
      <text x="115" y="116" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {`{a₁, a₂, a₃}`}
      </text>

      <rect x="226" y="72" width="142" height="64" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="297" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Set B (|B| = 4)
      </text>
      <text x="297" y="116" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {`{b₁, b₂, b₃, b₄}`}
      </text>

      <rect x="44" y="152" width="324" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="206" y="174" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A ∩ B = ∅  ⇒  |A ∪ B| = |A| + |B| = 3 + 4 = 7
      </text>

      {/* Right: Product Rule */}
      <rect x="422" y="10" width="384" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="438" y="33" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Product Rule (Sequential Stages: A × B)
      </text>
      <text x="438" y="50" fontSize="10" fill="var(--text-muted)">
        Pick Stage 1 (|A| ways) AND THEN Stage 2 (|B| ways each)
      </text>

      <rect x="446" y="90" width="66" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="479" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Start
      </text>

      {[
        { label: 'a₁', y: 66 },
        { label: 'a₂', y: 106 },
        { label: 'a₃', y: 146 },
      ].map((n) => (
        <g key={n.label}>
          <line x1="512" y1="106" x2="562" y2={n.y} stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#comb-arr-ok)" />
          <rect x="566" y={n.y - 13} width="54" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
          <text x="593" y={n.y + 4} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.label}
          </text>
          <line x1="620" y1={n.y} x2="664" y2={n.y} stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#comb-arr-acc)" />
          <rect x="668" y={n.y - 13} width="118" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
          <text x="727" y={n.y + 4} textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            × 4 choices (b₁..b₄)
          </text>
        </g>
      ))}

      <rect x="438" y="168" width="352" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="614" y="185" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        |A × B| = |A| · |B| = 3 × 4 = 12 ordered pairs
      </text>
    </svg>
  );
}

function PascalBijectionSvg() {
  const rows = [
    { n: 0, vals: [1] },
    { n: 1, vals: [1, 1] },
    { n: 2, vals: [1, 2, 1] },
    { n: 3, vals: [1, 3, 3, 1] },
    { n: 4, vals: [1, 4, 6, 4, 1] },
  ];

  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Pascal Triangle illustrating Pascal Identity C(4,2) = C(3,1) + C(3,2) = 3 + 3 = 6 and row sum powers of two"
    >
      {/* Left: Pascal Triangle */}
      <rect x="14" y="10" width="420" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Pascal’s Triangle: C(n, k) = C(n−1, k−1) + C(n−1, k)
      </text>

      {rows.map((row, rIdx) => {
        const y = 52 + rIdx * 30;
        const startX = 196 - (row.vals.length - 1) * 26;
        return (
          <g key={row.n}>
            <text x="30" y={y + 4} fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              n={row.n}
            </text>
            {row.vals.map((v, kIdx) => {
              const cx = startX + kIdx * 52;
              const isParent = row.n === 3 && (kIdx === 1 || kIdx === 2);
              const isChild = row.n === 4 && kIdx === 2;
              return (
                <g key={kIdx}>
                  <rect
                    x={cx - 18}
                    y={y - 12}
                    width="36"
                    height="22"
                    rx="5"
                    fill={isChild ? 'var(--ok-soft)' : isParent ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                    stroke={isChild ? 'var(--ok)' : isParent ? 'var(--accent)' : 'var(--border)'}
                    strokeWidth={isChild || isParent ? 1.7 : 1}
                  />
                  <text
                    x={cx}
                    y={y + 3}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={isChild ? 'var(--ok)' : isParent ? 'var(--accent)' : 'var(--text)'}
                  >
                    {v}
                  </text>
                </g>
              );
            })}
            <text x="420" y={y + 4} textAnchor="end" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--teal)">
              Σ = 2^{row.n} = {1 << row.n}
            </text>
          </g>
        );
      })}

      {/* Right: Bijective Proof Box */}
      <rect x="448" y="10" width="358" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="464" y="33" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Bijective Proof of C(4, 2) = C(3, 1) + C(3, 2)
      </text>
      <text x="464" y="52" fontSize="10" fill="var(--text-secondary)">
        Count 2-element subsets of {'{1, 2, 3, 4}'} by pinning element 4:
      </text>

      <rect x="464" y="66" width="326" height="48" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <text x="478" y="85" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Case 1: 4 IS chosen → pick 1 from {'{1,2,3}'}
      </text>
      <text x="478" y="102" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        {'{1,4}, {2,4}, {3,4}'} → C(3, 1) = 3 subsets
      </text>

      <rect x="464" y="124" width="326" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" />
      <text x="478" y="143" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Case 2: 4 is NOT chosen → pick 2 from {'{1,2,3}'}
      </text>
      <text x="478" y="160" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        {'{1,2}, {1,3}, {2,3}'} → C(3, 2) = 3 subsets
      </text>
    </svg>
  );
}

function StarsBarsBijectionSvg() {
  const symbols = ['★', '★', '|', '★', '|', '|', '★', '★'];
  const bits = ['0', '0', '1', '0', '1', '1', '0', '0'];

  return (
    <svg
      viewBox="0 0 820 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Bijection between integer tuples x1+x2+x3+x4=5, stars-and-bars diagrams, and 8-bit binary strings with three 1s"
    >
      <rect x="14" y="10" width="792" height="170" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="32" y="34" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Three-Way Bijection for x₁ + x₂ + x₃ + x₄ = 5 (k = 5 Stars ★, n = 4 Bins ⇒ n − 1 = 3 Bars |)
      </text>

      {symbols.map((sym, idx) => {
        const x = 34 + idx * 60;
        const isBar = sym === '|';
        return (
          <g key={idx}>
            <rect
              x={x}
              y="50"
              width="50"
              height="44"
              rx="7"
              fill={isBar ? 'var(--purple-soft)' : 'var(--accent-soft)'}
              stroke={isBar ? 'var(--purple)' : 'var(--accent)'}
              strokeWidth="1.6"
            />
            <text
              x={x + 25}
              y="77"
              textAnchor="middle"
              fontSize="18"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isBar ? 'var(--purple)' : 'var(--accent)'}
            >
              {sym}
            </text>
            <rect x={x} y="102" width="50" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
            <text
              x={x + 25}
              y="119"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isBar ? 'var(--purple)' : 'var(--text)'}
            >
              {bits[idx]}
            </text>
          </g>
        );
      })}

      <rect x="528" y="50" width="260" height="78" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="658" y="72" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Tuple: (x₁, x₂, x₃, x₄) = (2, 1, 0, 2)
      </text>
      <text x="658" y="92" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Total slots = k + n − 1 = 8
      </text>
      <text x="658" y="112" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Ways = C(5 + 4 − 1, 4 − 1) = C(8, 3) = 56
      </text>

      <text x="34" y="158" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Positive constraint (xᵢ ≥ 1): pre-place 1 star in each of the n bins first, then distribute k − n stars ⇒ C(k − 1, n − 1).
      </text>
    </svg>
  );
}

function ErdosSzekeresGridSvg() {
  const pts = [
    { val: 4, lis: 1, lds: 1, x: 76, y: 120 },
    { val: 2, lis: 1, lds: 2, x: 146, y: 148 },
    { val: 5, lis: 2, lds: 1, x: 216, y: 92 },
    { val: 1, lis: 1, lds: 3, x: 286, y: 170 },
    { val: 3, lis: 2, lds: 2, x: 356, y: 132 },
  ];

  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Erdos Szekeres Pigeonhole proof assigning (LIS, LDS) pairs to mn + 1 distinct sequence elements"
    >
      {/* Left: Sequence + (LIS, LDS) pairs */}
      <rect x="14" y="10" width="400" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Sequence [4, 2, 5, 1, 3] (mn + 1 = 2·2 + 1 = 5 items)
      </text>
      <text x="30" y="50" fontSize="9.8" fill="var(--text-muted)">
        Tag each index i with (aᵢ, bᵢ) = (LIS ending at i, LDS ending at i)
      </text>

      {pts.map((p) => (
        <g key={p.val}>
          <circle cx={p.x} cy={p.y - 16} r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x={p.x} y={p.y - 12} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {p.val}
          </text>
          <text x={p.x} y={p.y + 10} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
            ({p.lis},{p.lds})
          </text>
        </g>
      ))}

      {/* Right: Pigeonhole grid */}
      <rect x="430" y="10" width="376" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="446" y="33" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Why 5 Pigeons Cannot Fit in 2 × 2 = 4 Holes
      </text>
      <text x="446" y="50" fontSize="9.8" fill="var(--text-muted)">
        If every LIS ≤ 2 and LDS ≤ 2, only {'{1,2} × {1,2}'} labels exist!
      </text>

      {[
        { label: '(1,1) → 4', x: 460, y: 68, ok: true },
        { label: '(1,2) → 2', x: 632, y: 68, ok: true },
        { label: '(2,1) → 5', x: 460, y: 108, ok: true },
        { label: '(2,2) → 3', x: 632, y: 108, ok: true },
      ].map((cell) => (
        <g key={cell.label}>
          <rect x={cell.x} y={cell.y} width="154" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={cell.x + 77} y={cell.y + 19} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {cell.label}
          </text>
        </g>
      ))}

      <rect x="460" y="150" width="326" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="623" y="171" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Element 1 gets (1, 3) → LDS = 3 = n + 1! (4 &gt; 2 &gt; 1)
      </text>
    </svg>
  );
}

function CompressionPigeonholeSvg() {
  return (
    <svg
      viewBox="0 0 820 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Lossless compression impossibility via Pigeonhole Principle comparing 2^L L-bit inputs against 2^L - 1 strictly shorter outputs, plus variable-length {0,1}^(<=L) conservation"
    >
      <rect x="14" y="10" width="792" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--danger)">
        Lossless Compression Impossibility: 2^L Inputs Cannot Inject Into 2^L − 1 Shorter Outputs
      </text>

      {/* Left box: Domain */}
      <rect x="36" y="54" width="236" height="130" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="154" y="78" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        All L-bit Files (Domain)
      </text>
      <text x="154" y="100" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        |Inputs| = 2^L
      </text>
      <text x="154" y="122" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        e.g., L = 3 ⇒ 8 files (000..111)
      </text>
      <text x="154" y="142" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Lossless requires 1-to-1 (injective)
      </text>
      <text x="154" y="164" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Domain {'{0,1}'}^{'(≤L)'} has 2^(L+1) − 1 files
      </text>

      {/* Middle arrow */}
      <line x1="276" y1="118" x2="364" y2="118" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="5 3" />
      <text x="320" y="104" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        compress()
      </text>
      <text x="320" y="136" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        ✗ COLLIDES!
      </text>

      {/* Right box: Codomain */}
      <rect x="368" y="54" width="414" height="130" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="575" y="78" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        All Strictly Shorter Codes (&lt; L bits)
      </text>
      <text x="575" y="100" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        1 + 2 + 4 + … + 2^(L−1) = 2^L − 1
      </text>
      <text x="575" y="122" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        e.g., L = 3 ⇒ {`{ε, 0, 1, 00, 01, 10, 11}`} = 7 codes (&lt; 8!)
      </text>
      <text x="575" y="146" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        Over {'{0,1}'}^{'(≤L)'} (all files of length ≤ L): shrinking 1 file into &lt; L
      </text>
      <text x="575" y="161" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        leaves ≤ 2^L − 2 shorter slots for 2^L − 1 files of length &lt; L!
      </text>
    </svg>
  );
}

export const enumerativeCountingAndPigeonholeTopic: Topic = {
  id: 'enumerative-counting-pigeonhole',
  number: '4.1',
  title: 'Enumerative Counting, Bijections & Pigeonhole Principle',
  summary:
    'Build the core counting toolkit—Sum, Product, Division, and Complement rules; Permutations, Combinations, and Pascal’s bijective identity; Stars-and-Bars multisets; and the Pigeonhole Principle driving birthday hash collisions and lossless compression impossibility.',
  status: 'ready',
  sections: [
    {
      id: 'sum-product-permutations-combinations',
      number: '4.1.1',
      title: 'Sum/Product Rules, Permutations, Combinations & Bijections',
      depth: 'concept',
      summary:
        'Decompose counting problems into disjoint unions (Sum Rule) and Cartesian stages (Product Rule), separate ordered arrangements from subsets, and prove Pascal’s identity bijectively.',
      prerequisites: ['Chapter 3 (Sets, Cartesian Products & Bijections)'],
      terms: [
        'Sum Rule & Product Rule',
        'Permutation P(n, k)',
        'Binomial Coefficient C(n, k)',
        'Pascal’s Identity',
        'Bijective Proof',
      ],
      slides: [
        {
          id: 'sum-product-subtraction-rules',
          title: 'The Fundamental Counting Axioms: Sum, Product, Division & Complement',
          subtitle: 'Every combinatorial formula reduces to decomposing sets into disjoint parts, ordered stages, or equivalence classes',
          tag: 'Concept · Counting Axioms',
          fragments: 3,
          takeaway:
            'Add counts across mutually exclusive branches (Sum Rule), multiply counts across independent stages (Product Rule), divide by k when every object is counted k times (Division Rule), and subtract from the universe when complements are simpler.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <SumProductTreeSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Sum vs. Product</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If task <MathFormula tex="A" /> and task <MathFormula tex="B" /> are <strong>disjoint</strong>,
                      you pick one <em>or</em> the other: <MathFormula tex="|A \sqcup B| = |A| + |B|" />. If a procedure
                      runs in sequence, you pick one <em>and</em> then the other:{' '}
                      <MathFormula tex="|A \times B| = |A| \cdot |B|" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Division Rule (Symmetry)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If a <MathFormula tex="d" />-to-1 surjection maps <MathFormula tex="N" /> labeled configurations to
                      equivalence classes, there are <MathFormula tex="N / d" /> classes. Circular seating of{' '}
                      <MathFormula tex="n" /> people: <MathFormula tex="n! / n = (n - 1)!" /> (eliminating{' '}
                      <MathFormula tex="n" /> rotations).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      3. Complement / Subtraction
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Counting "at least one" directly risks double-counting. Instead count{' '}
                      <MathFormula tex="|A| = |U| - |\overline{A}|" />: number of 8-bit bytes containing at least one{' '}
                      <code>1</code> is <MathFormula tex="2^8 - 1 = 255" /> (only <code>00000000</code> fails).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the <strong>Bijection Rule</strong> unifies counting: whenever two finite sets{' '}
                <MathFormula tex="A" /> and <MathFormula tex="B" /> admit a one-to-one, onto correspondence{' '}
                <MathFormula tex="f : A \to B" />, they have identical cardinality <MathFormula tex="|A| = |B|" />.
              </p>
              <Callout kind="pitfall" title="Silent Double-Counting Trap">
                The Product Rule requires the <em>number</em> of choices at Stage 2 to be constant across every choice
                in Stage 1 (even if the specific options depend on Stage 1). If Stage 1 branches lead to different Stage 2
                branch counts (for instance, choosing a variable-length UTF-8 prefix byte), split by Sum Rule first!
              </Callout>
            </>
          ),
          terms: ['Sum Rule & Product Rule', 'Bijective Proof'],
          references: [
            {
              label: 'Concrete Mathematics: A Foundation for Computer Science (2nd ed., Ch. 5)',
              authors: 'Graham, R. L., Knuth, D. E. & Patashnik, O.',
              venue: 'Addison-Wesley',
              year: 1994,
            },
            {
              label: 'Discrete Mathematics and Its Applications (8th ed., Ch. 6)',
              authors: 'Rosen, K. H.',
              venue: 'McGraw-Hill',
              year: 2019,
            },
          ],
        },
        {
          id: 'permutations-combinations-pascal',
          title: 'Permutations, Combinations, Binomial Theorem & Pascal’s Identity',
          subtitle: 'From ordered k-tuples P(n, k) to unordered subsets C(n, k) and bijective identities',
          tag: 'Concept · Binomials & Pascal',
          fragments: 2,
          takeaway:
            'P(n, k) = n! / (n − k)! counts ordered k-sequences without replacement, C(n, k) = P(n, k) / k! divides out the k! internal orderings, and Pascal’s identity C(n, k) = C(n−1, k−1) + C(n−1, k) follows directly by splitting subsets on whether element n is included.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PascalBijectionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Deriving Binomial Coefficient & Row Sum 2ⁿ"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Ordered k-Permutations',
                        tex: 'P(n, k) = n(n - 1)\\cdots(n - k + 1) = \\frac{n!}{(n - k)!}',
                        note: 'Product Rule across k distinct draws without replacement.',
                      },
                      {
                        label: 'Divide by k! Orderings (Division Rule)',
                        tex: '\\binom{n}{k} = \\frac{P(n, k)}{k!} = \\frac{n!}{k!(n - k)!}',
                        note: 'Every k-element subset corresponds to k! distinct ordered k-tuples.',
                      },
                      {
                        label: 'Binomial Theorem Expansion',
                        tex: '(x + y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^k y^{n-k}',
                        note: 'Coefficient of xᵏyⁿ⁻ᵏ counts ways to pick x from k of the n factors.',
                      },
                      {
                        label: 'Set x = y = 1 (Subset Count)',
                        tex: '\\sum_{k=0}^{n} \\binom{n}{k} = (1 + 1)^n = 2^n',
                        note: 'Total subsets across all sizes k = 0..n equals n-bit characteristic vectors!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Bijective Proof Pattern: Double Counting</div>
                    <p style={{ margin: '0 0 0.55rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      To prove <MathFormula tex="\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}" /> without messy
                      factorials, ask: <em>"How many <MathFormula tex="k" />-subsets of <MathFormula tex="\{1,\dots,n\}" />{' '}
                      exist?"</em>
                    </p>
                    <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.45rem' }}>
                      <div>
                        <strong>Left side:</strong> Direct count <MathFormula tex="\binom{n}{k}" />.
                      </div>
                      <div>
                        <strong>Right side:</strong> Partition by membership of element <MathFormula tex="n" />:
                        <ul style={{ margin: '0.25rem 0 0 1rem', padding: 0 }}>
                          <li>Contains <MathFormula tex="n" />: choose <MathFormula tex="k-1" /> more from <MathFormula tex="n-1" />.</li>
                          <li>Omits <MathFormula tex="n" />: choose all <MathFormula tex="k" /> from <MathFormula tex="n-1" />.</li>
                        </ul>
                      </div>
                      <div>
                        <strong>Vandermonde’s Identity:</strong> Choosing <MathFormula tex="k" /> from{' '}
                        <MathFormula tex="m" /> engineers + <MathFormula tex="n" /> researchers yields{' '}
                        <MathFormula tex="\binom{m+n}{k} = \sum_{j=0}^{k} \binom{m}{j}\binom{n}{k-j}" />.
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In systems and algorithms, <MathFormula tex="\binom{n}{k}" /> immediately bounds search spaces: a{' '}
                <MathFormula tex="(n, k)" /> threshold signature scheme or Reed–Solomon erasure code tolerating{' '}
                <MathFormula tex="n - k" /> failed shards succeeds for every subset of size <MathFormula tex="k" />,
                of which there are <MathFormula tex="\binom{n}{k}" /> combinations.
              </p>
              <Callout kind="invariant" title="Symmetry & Alternating Binomial Sums">
                Because choosing <MathFormula tex="k" /> items to keep equals choosing <MathFormula tex="n - k" /> items
                to discard, <MathFormula tex="\binom{n}{k} = \binom{n}{n-k}" />. Setting <MathFormula tex="x = -1, y = 1" />{' '}
                in the Binomial Theorem gives <MathFormula tex="\sum_{k=0}^n (-1)^k \binom{n}{k} = 0" /> for{' '}
                <MathFormula tex="n \ge 1" />—exact even/odd subset parity, and the engine behind Inclusion–Exclusion!
              </Callout>
            </>
          ),
          terms: ['Permutation P(n, k)', 'Binomial Coefficient C(n, k)', 'Pascal’s Identity'],
          references: [
            {
              label: 'Enumerative Combinatorics, Volume 1 (2nd ed., Ch. 1)',
              authors: 'Stanley, R. P.',
              venue: 'Cambridge University Press',
              year: 2011,
            },
          ],
        },
      ],
    },
    {
      id: 'multisets-stars-and-bars',
      number: '4.1.2',
      title: 'Multisets, Stars-and-Bars & Computational Binomials',
      depth: 'mechanism',
      summary:
        'Count combinations with repetition (Stars-and-Bars), multinomial partitions of labeled items, and compute exact modular C(n, k) mod p without factorial overflow.',
      prerequisites: ['Section 4.1.1 (Sum/Product Rules & Binomial Coefficients)'],
      terms: [
        'Stars-and-Bars (Multiset Coefficient)',
        'Multinomial Coefficient',
        'Modular Factorial Inverse',
      ],
      slides: [
        {
          id: 'stars-and-bars-multisets',
          title: 'Multisets, Stars-and-Bars & Multinomial Partitions',
          subtitle: 'Counting non-negative integer solutions x₁ + … + xₙ = k and dividing labeled items into buckets',
          tag: 'Mechanism · Stars-and-Bars',
          fragments: 2,
          takeaway:
            'Choosing k items with replacement from n types (or solving x₁ + … + xₙ = k with xᵢ ≥ 0) maps bijectively to placing n − 1 bars among k stars: C(n + k − 1, k) = C(n + k − 1, n − 1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StarsBarsBijectionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Stars-and-Bars with Lower Bounds (xᵢ ≥ cᵢ)"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Target Equation with Minimums',
                        tex: 'x_1 + x_2 + \\dots + x_n = k, \\quad x_i \\ge c_i',
                        note: 'Example: assign k tasks to n workers so worker i gets at least cᵢ tasks.',
                      },
                      {
                        label: 'Shift Variables yᵢ = xᵢ − cᵢ ≥ 0',
                        tex: 'y_1 + y_2 + \\dots + y_n = k - \\sum_{i=1}^n c_i = k\'',
                        note: 'Pre-allocate cᵢ stars to bin i; distribute the remaining k′ stars freely.',
                      },
                      {
                        label: 'Apply Standard Stars-and-Bars',
                        tex: '\\left(\\!\\!\\binom{n}{k\'}\\!\\!\\right) = \\binom{n + k\' - 1}{n - 1} = \\binom{n + k\' - 1}{k\'}',
                        note: 'When cᵢ = 1 for all i (strictly positive xᵢ ≥ 1), k′ = k − n gives C(k − 1, n − 1).',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Indistinguishable vs. Distinguishable Objects
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.81rem', gap: '0.5rem' }}>
                      <div>
                        <strong>Indistinguishable balls → labeled bins (Stars-and-Bars):</strong>{' '}
                        <MathFormula tex="\binom{n + k - 1}{k}" /> (only counts per bin matter).
                      </div>
                      <div>
                        <strong>Labeled balls → labeled bins (unconstrained):</strong>{' '}
                        <MathFormula tex="n^k" /> by the Product Rule (each of <MathFormula tex="k" /> balls independently
                        picks one of <MathFormula tex="n" /> bins).
                      </div>
                      <div>
                        <strong>Multinomial Coefficient (fixed labeled counts <MathFormula tex="n_1,\dots,n_m" />):</strong>{' '}
                        <MathFormula tex="\binom{n}{n_1, n_2, \dots, n_m} = \frac{n!}{n_1! n_2! \cdots n_m!}" />{' '}
                        (anagrams of <code>MISSISSIPPI</code>: <MathFormula tex="\frac{11!}{1!4!4!2!} = 34650" />).
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the critical modeling question: <strong>are the items distinguishable?</strong> Distributing 10
                identical Central Processing Unit (CPU) cores across 4 containers is Stars-and-Bars{' '}
                <MathFormula tex="\binom{10+4-1}{3} = 286" />. Distributing 10 distinct microservice tasks across 4
                containers is <MathFormula tex="4^{10} = 1{,}048{,}576" />!
              </p>
              <Callout kind="production" title="Loop-Iteration Count & Constant-Size Polynomials">
                How many times does the inner loop body execute in{' '}
                <code>for i in range(n): for j in range(i, n): for k in range(j, n)</code>? Each triple{' '}
                <MathFormula tex="(i, j, k)" /> with <MathFormula tex="0 \le i \le j \le k &lt; n" /> is a{' '}
                <MathFormula tex="3" />-element multiset from <MathFormula tex="n" /> values, yielding exactly{' '}
                <MathFormula tex="\binom{n + 2}{3} = \frac{n(n+1)(n+2)}{6}" /> iterations!
              </Callout>
            </>
          ),
          terms: ['Stars-and-Bars (Multiset Coefficient)', 'Multinomial Coefficient'],
          references: [
            {
              label: 'The Art of Computer Programming, Vol. 1: Fundamental Algorithms (3rd ed., §1.2.6)',
              authors: 'Knuth, D. E.',
              venue: 'Addison-Wesley',
              year: 1997,
            },
          ],
        },
        {
          id: 'combinatorial-enumeration-code',
          title: 'Computing Binomials Safely: Multiplicative Formula & Modular Inverse',
          subtitle: 'Avoiding n! overflow and O(n) precomputation for O(1) modular C(n, k) mod p queries',
          tag: 'Mechanism · Algorithms',
          fragments: 1,
          takeaway:
            'Never compute n! / (k!(n − k)!) literally for large n: use multiplicative symmetry min(k, n − k) for exact integers, or precompute fact[i] and inv_fact[i] modulo prime p via Fermat’s Little Theorem for O(1) queries.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Exact Integer & Modular Binomial Coefficient Implementations"
                filename="binomial_mod.py"
                language="python"
                code={`def comb_exact(n: int, k: int) -> int:
    if k < 0 or k > n:
        return 0
    k = min(k, n - k)                       # Symmetry: C(n, k) == C(n, n-k)
    res = 1
    for i in range(1, k + 1):
        res = (res * (n - k + i)) // i      # Exact divisibility at every step!
    return res

class ModComb:
    def __init__(self, max_n: int, mod: int = 1_000_000_007):
        self.mod = mod
        self.fact = [1] * (max_n + 1)
        for i in range(1, max_n + 1):
            self.fact[i] = self.fact[i - 1] * i % mod
        self.inv = [1] * (max_n + 1)
        self.inv[max_n] = pow(self.fact[max_n], mod - 2, mod)  # Fermat's Little Theorem
        for i in range(max_n, 0, -1):
            self.inv[i - 1] = self.inv[i] * i % mod

    def c(self, n: int, k: int) -> int:
        if k < 0 or k > n: return 0
        return self.fact[n] * self.inv[k] % self.mod * self.inv[n - k] % self.mod`}
                steps={[
                  {
                    title: '1. Symmetry & Incremental Exact Division',
                    lines: [4, 5, 6, 7],
                    tag: 'Exact Integer',
                    explanation:
                      'Using k = min(k, n - k) cuts work in half. Multiplying by (n - k + i) before integer-dividing by i is always exact because the product of any i consecutive integers is divisible by i!.',
                  },
                  {
                    title: '2. Precompute Factorials mod Prime p',
                    lines: [13, 14, 15],
                    tag: 'O(N) Setup',
                    explanation:
                      'For repeated queries modulo prime p (such as 10^9 + 7), store n! mod p up to max_n in O(max_n) time.',
                  },
                  {
                    title: '3. Single Modular Inverse + Backward Sweep',
                    lines: [16, 17, 18, 19],
                    tag: 'Fermat Inverse',
                    explanation:
                      'Since (i!)^(-1) = ((i+1)!)^(-1) * (i+1) mod p, only ONE pow(..., p - 2, p) call is needed at max_n, giving all inverse factorials in O(max_n) time and O(1) queries!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Why Naive Floating-Point Division Fails
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    In 64-bit integers, <code>21!</code> already overflows <code>uint64</code> (max <MathFormula tex="\approx 1.84 \times 10^{19}" />),
                    even though <MathFormula tex="\binom{50}{6} = 15{,}890{,}700" /> fits easily inside 32 bits! And using{' '}
                    <code>res * (n - k + i) / i</code> in IEEE-754 <code>double</code> loses low-order integer bits beyond{' '}
                    <MathFormula tex="2^{53}" />.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Note the subtlety in <code>comb_exact</code>: you MUST write <code>(res * (n - k + i)) // i</code>, NOT{' '}
                <code>res * ((n - k + i) // i)</code>—division only guarantees an integer quotient after multiplying
                by the numerator factor!
              </p>
              <Callout kind="production" title="Pascal DP Table vs. Modular Inverses">
                When <MathFormula tex="m" /> is <em>composite</em> (not prime, so Fermat’s Little Theorem does not give
                every factorial an inverse) and <MathFormula tex="n \le 5000" />, compute{' '}
                <MathFormula tex="\binom{n}{k} \bmod m" /> directly via Pascal’s recurrence{' '}
                <code>C[i][j] = (C[i-1][j-1] + C[i-1][j]) % m</code> using only addition!
              </Callout>
            </>
          ),
          terms: ['Modular Factorial Inverse'],
        },
        {
          id: 'check-counting-stars-bars',
          title: 'Diagnostic Check: Stars-and-Bars with Minimum Quotas',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          takeaway:
            'Satisfy lower bounds xᵢ ≥ cᵢ first by subtracting Σ cᵢ from the total budget, then apply Stars-and-Bars C(n + k′ − 1, n − 1) to the remaining slack k′.',
          visual: (
            <CheckQuestion
              scenario="A distributed storage router must allocate 15 identical write tokens across 4 independent shards (x₁, x₂, x₃, x₄) such that every shard receives at least 2 tokens (xᵢ ≥ 2 for all i ∈ {1, 2, 3, 4})."
              prompt="How many distinct valid allocations (x₁, x₂, x₃, x₄) exist?"
              options={[
                {
                  id: 'a',
                  label: 'C(10, 3) = 120',
                  detail: 'Pre-allocate 2 tokens per shard (8 used), leaving k′ = 7 tokens across 4 shards: C(7 + 4 − 1, 4 − 1).',
                },
                {
                  id: 'b',
                  label: 'C(18, 3) = 816',
                  detail: 'Unconstrained Stars-and-Bars on all 15 tokens across 4 shards.',
                },
                {
                  id: 'c',
                  label: 'C(14, 3) = 364',
                  detail: 'Positive-integer Stars-and-Bars assuming xᵢ ≥ 1 instead of xᵢ ≥ 2.',
                },
                {
                  id: 'd',
                  label: '4⁷ = 16,384',
                  detail: 'Assumes the remaining 7 tokens are distinguishable rather than identical.',
                },
              ]}
              correctId="a"
              explanation="Set yᵢ = xᵢ − 2 ≥ 0. Since each of the 4 shards consumes 2 tokens upfront, y₁ + y₂ + y₃ + y₄ = 15 − 4·2 = 7. By Stars-and-Bars on 7 indistinguishable tokens and 4 − 1 = 3 dividers, the count is C(7 + 4 − 1, 3) = C(10, 3) = (10 × 9 × 8) / 6 = 120."
            />
          ),
          notes: (
            <>
              <p>
                What if there were ALSO an upper bound, such as <MathFormula tex="x_1 \le 5" />? Stars-and-Bars alone
                handles lower bounds; upper bounds require subtracting the violating cases via the{' '}
                <strong>Inclusion–Exclusion Principle (IEP)</strong> or extracting a polynomial coefficient via{' '}
                <strong>Ordinary Generating Functions (OGFs)</strong>—covered in Topic 4.2!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'pigeonhole-collisions-compression',
      number: '4.1.3',
      title: 'Pigeonhole Principle (PHP), Birthday Collisions & Compression Bounds',
      depth: 'internals',
      summary:
        'Prove non-constructive existence via the Pigeonhole Principle (PHP) and Erdős–Szekeres theorem, derive Birthday Paradox hash collision thresholds, and prove lossless compression impossibility.',
      prerequisites: ['Section 4.1.1 (Bijections)', 'Chapter 2 (Proof by Contradiction)'],
      terms: [
        'Pigeonhole Principle (PHP)',
        'Erdős–Szekeres Theorem',
        'Birthday Paradox Bound',
        'Lossless Compression Impossibility',
      ],
      slides: [
        {
          id: 'pigeonhole-generalized-and-es',
          title: 'Generalized Pigeonhole Principle (PHP) & Erdős–Szekeres Theorem',
          subtitle: 'Guaranteed crowding when N pigeons enter k holes, and unavoidable monotone order inside long sequences',
          tag: 'Internals · Pigeonhole Principle',
          fragments: 2,
          takeaway:
            'Placing N items into k buckets forces at least one bucket to hold ≥ ⌈N / k⌉ items; applying PHP to (LIS, LDS) length pairs proves every sequence of mn + 1 distinct numbers has an increasing subsequence of length m + 1 or decreasing subsequence of length n + 1.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ErdosSzekeresGridSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Generalized Pigeonhole Principle (PHP)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="N" /> objects are placed into <MathFormula tex="k" /> boxes, at least one box
                      contains at least <MathFormula tex="\lceil N / k \rceil" /> objects. Proof by Contradiction: if
                      every box held <MathFormula tex="\le \lceil N / k \rceil - 1" />, total items would be at most{' '}
                      <MathFormula tex="k(\lceil N / k \rceil - 1) &lt; N" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Erdős–Szekeres Monotone Subsequence Proof
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Label element <MathFormula tex="x_i" /> with{' '}
                      <MathFormula tex="(a_i, b_i)" /> = (Longest Increasing Subsequence (LIS) ending at{' '}
                      <MathFormula tex="i" />, Longest Decreasing Subsequence (LDS) ending at <MathFormula tex="i" />).
                      For <MathFormula tex="i &lt; j" />, either <MathFormula tex="x_i &lt; x_j \Rightarrow a_j \ge a_i + 1" />{' '}
                      or <MathFormula tex="x_i &gt; x_j \Rightarrow b_j \ge b_i + 1" />—so all{' '}
                      <MathFormula tex="mn + 1" /> pairs are distinct!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that the <strong>Pigeonhole Principle (PHP)</strong> is inherently <em>non-constructive</em>: it
                proves a crowded bucket or collision exists without telling you which bucket it is.
              </p>
              <Callout kind="invariant" title="Hash Table Bucket Lower Bound">
                Even with an ideal uniform hash function, storing <MathFormula tex="N" /> keys in an array of{' '}
                <MathFormula tex="k" /> buckets guarantees maximum chain length <MathFormula tex="\ge \lceil N / k \rceil" />.
                When <MathFormula tex="N = k + 1" /> (load factor just above 1), a collision is 100% deterministic.
              </Callout>
            </>
          ),
          terms: ['Pigeonhole Principle (PHP)', 'Erdős–Szekeres Theorem'],
          references: [
            {
              label: 'A Combinatorial Problem in Geometry',
              authors: 'Erdős, P. & Szekeres, G.',
              venue: 'Compositio Mathematica, 2, pp. 463–470',
              year: 1935,
            },
            {
              label: 'The Art of Computer Programming, Vol. 3: Sorting and Searching (2nd ed.)',
              authors: 'Knuth, D. E.',
              venue: 'Addison-Wesley',
              year: 1998,
            },
          ],
        },
        {
          id: 'birthday-paradox-and-lossless-compression',
          title: 'Birthday Collisions & Lossless Compression Impossibility',
          subtitle: 'Probabilistic √N collisions in hashes and why no lossless compressor can shrink every file',
          tag: 'Internals · Systems Bounds',
          fragments: 2,
          takeaway:
            'While deterministic PHP requires N + 1 items for a 100% collision, random sampling triggers a 50% collision at only ≈ 1.177√N items (Birthday Paradox); meanwhile, counting 2^L inputs vs. 2^L − 1 shorter outputs proves every lossless compressor must expand some inputs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CompressionPigeonholeSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <MetricChart
                    title="50% Collision Threshold vs. Output Bit-Width (1.177 · 2^(b/2))"
                    defaultScale="log"
                    items={[
                      {
                        label: 'Days in Year (N = 365)',
                        sublabel: 'Birthday Paradox',
                        value: 23,
                        displayValue: '23 items',
                        tone: 'teal',
                      },
                      {
                        label: '32-bit CRC-32 (N = 2³²)',
                        sublabel: '32-bit Cyclic Redundancy Check',
                        value: 77163,
                        displayValue: '~7.7 × 10⁴',
                        tone: 'warn',
                      },
                      {
                        label: '64-bit Hash (N = 2⁶⁴)',
                        sublabel: 'Unsafe for collision resistance!',
                        value: 5.06e9,
                        displayValue: '~5.1 × 10⁹',
                        tone: 'danger',
                      },
                      {
                        label: '128-bit Hash / UUID (N = 2¹²⁸)',
                        sublabel: 'Collision at ~2⁶⁴',
                        value: 2.17e19,
                        displayValue: '~2.2 × 10¹⁹',
                        tone: 'accent',
                      },
                    ]}
                    footnote="256-bit Secure Hash Algorithm (SHA-256) pushes the 50% collision threshold to ~1.18 × 2¹²⁸ ≈ 4.0 × 10³⁸ queries."
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <Derivation
                    title="Birthday Collision Threshold Derivation"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Probability of k Distinct Hash Outputs',
                        tex: 'P(\\text{no collision}) = \\prod_{i=0}^{k-1} \\left(1 - \\frac{i}{N}\\right)',
                        note: 'Item i must avoid all i previously seen slots out of N.',
                      },
                      {
                        label: 'Exponential Upper Bound (1 − x ≤ e⁻ˣ)',
                        tex: 'P(\\text{no collision}) \\le \\exp\\!\\left(-\\sum_{i=0}^{k-1} \\frac{i}{N}\\right) = e^{-\\frac{k(k-1)}{2N}}',
                        note: 'Pairwise comparisons grow quadratically as k(k − 1)/2!',
                      },
                      {
                        label: 'Solve P(collision) ≥ 0.5',
                        tex: '\\frac{k(k-1)}{2N} \\approx \\ln 2 \\implies k \\approx \\sqrt{2\\ln 2 \\cdot N} \\approx 1.177\\sqrt{N}',
                        note: 'For N = 365, k = 23 gives 50.7%; for 64-bit hashes, ~5 billion items suffice!',
                      },
                    ]}
                  />
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Two of the sharpest computer science reality checks come straight from counting slots:
              </p>
              <ul>
                <li>
                  <strong>Why 64-bit hashes are unsafe for content-addressed deduplication at scale:</strong> By the{' '}
                  <strong>Birthday Paradox</strong>, a system storing only <MathFormula tex="5 \times 10^9" /> blocks
                  under a 64-bit hash already crosses 50% collision probability—silently corrupting deduplicated data!
                  Production stores (Git, ZFS, CAS) use 128-bit to 256-bit cryptographic digests (such as Secure Hash
                  Algorithm 256-bit, SHA-256) so <MathFormula tex="\sqrt{N} \ge 2^{128}" />.
                </li>
                <li>
                  <strong>Why "universal lossless compression" scams are mathematically impossible:</strong> Any lossless
                  compressor <MathFormula tex="C" /> must be an injection (otherwise two files map to the same compressed
                  output and decompression is ambiguous). Since there are <MathFormula tex="2^L" /> binary files of
                  length <MathFormula tex="L" /> but only <MathFormula tex="\sum_{j=0}^{L-1} 2^j = 2^L - 1" /> binary
                  strings of length <MathFormula tex="&lt; L" />, PHP guarantees at least one <MathFormula tex="L" />-bit
                  file cannot shrink! Worse, if even one file shrinks, <em>some</em> file must strictly grow by at least
                  1 bit (real formats like gzip/Zstandard add a small header to incompressible random blocks).
                </li>
              </ul>
            </>
          ),
          terms: ['Birthday Paradox Bound', 'Lossless Compression Impossibility'],
          references: [
            {
              label: 'A Mathematical Theory of Communication',
              authors: 'Shannon, C. E.',
              venue: 'Bell System Technical Journal, 27(3), pp. 379–423',
              year: 1948,
            },
            {
              label: 'Probability and Computing: Randomization and Probabilistic Techniques (2nd ed., Ch. 5)',
              authors: 'Mitzenmacher, M. & Upfal, E.',
              venue: 'Cambridge University Press',
              year: 2017,
            },
          ],
        },
        {
          id: 'check-pigeonhole-compression',
          title: 'Diagnostic Check: Lossless Compression & Birthday Collision Bounds',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.3',
          takeaway:
            'A lossless compressor must be injective; because 2^L files exceed the 2^L − 1 strings strictly shorter than L bits, shrinking any file forces another file to have length ≥ L (and shrinking strictly requires expanding another if the codec allows ≤ L).',
          visual: (
            <CheckQuestion
              scenario="A startup claims its new lossless compression algorithm shrinks EVERY 1-megabyte (L = 8,388,608 bits) binary file by at least 1 bit without losing any information."
              prompt="Which Pigeonhole Principle (PHP) counting argument refutes this claim immediately?"
              options={[
                {
                  id: 'a',
                  label: 'Because Shannon entropy equals zero for uniform random strings, slowing gzip',
                  detail: 'Entropy governs average bit-length, not worst-case algorithmic runtime.',
                },
                {
                  id: 'b',
                  label: 'There are 2^L L-bit inputs, but only 2^L − 1 shorter strings (< L bits)',
                  detail: 'No injection can map 2^L inputs into 2^L − 1 slots; by PHP, two inputs must collide on the same output, breaking lossless decompression.',
                },
                {
                  id: 'c',
                  label: 'Because 1.177√(2^L) collisions happen on average whenever L is even',
                  detail: 'Birthday collisions apply to random hashes, not deterministic bijections.',
                },
                {
                  id: 'd',
                  label: 'Because C(L, 1) = L forces every compressed file to carry an L-bit header',
                  detail: 'Headers only add O(1) bits of metadata, not L bits.',
                },
              ]}
              correctId="b"
              explanation="Lossless decompression requires the compression map to be injective (one-to-one). There are exactly 2^L inputs of length L bits, whereas the total number of binary strings of length 0, 1, …, L − 1 is 1 + 2 + 4 + … + 2^(L−1) = 2^L − 1. Mapping 2^L pigeons into 2^L − 1 holes forces a collision—making lossless recovery impossible!"
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly this separates <strong>typical-case compression</strong> (real structured files occupy a
                tiny subset of <MathFormula tex="2^L" />, so gzip/Zstandard shrink them dramatically) from{' '}
                <strong>worst-case universal compression</strong> (impossible across all <MathFormula tex="2^L" /> bit
                strings).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
