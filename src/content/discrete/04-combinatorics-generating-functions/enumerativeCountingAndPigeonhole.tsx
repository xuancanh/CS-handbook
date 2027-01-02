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

function CountingSymbolPrimerSvg() {
  const symbols = [
    { sym: 'n!', desc: 'Factorial — product n·(n−1)·…·1 (0! = 1 empty product)', color: 'var(--accent)' },
    { sym: 'P(n, k)', desc: 'Permutation — ordered k-picks, no repeats: n!/(n−k)!', color: 'var(--purple)' },
    { sym: 'C(n, k)', desc: 'Combination — unordered k-subset: P(n,k)/k! ("n choose k")', color: 'var(--ok)' },
    { sym: '|A|', desc: 'Cardinality — exact number of elements inside set A', color: 'var(--text)' },
    { sym: 'A ⊔ B', desc: 'Disjoint union — A and B share no items (add counts)', color: 'var(--teal)' },
    { sym: 'A × B', desc: 'Cartesian pairs — pick one from A, then B (multiply)', color: 'var(--teal)' },
    { sym: 'A ↔ B', desc: 'Bijection — 1-to-1, onto pairing proves |A| = |B|', color: 'var(--warn)' },
    { sym: '⌈x⌉', desc: 'Ceiling — round x UP to the next whole integer', color: 'var(--accent)' },
  ];

  const miniExamples = [
    { label: '0! (empty)', val: '1', note: '1 way to order 0 items', tone: 'teal' as const },
    { label: '3-char PIN', val: '27 vs 6', note: '{A,B,C}: 3³ repeat | 3! unique', tone: 'accent' as const },
    { label: 'C(4, 2) teams', val: '6', note: 'AB AC AD BC BD CD (AB = BA)', tone: 'ok' as const },
    { label: '5! / 10!', val: '120 / 3.6M', note: 'Factorials explode fast!', tone: 'purple' as const },
    { label: '21! (64-bit)', val: 'OVERFLOW', note: '> 1.84 × 10¹⁹ uint64 max', tone: 'danger' as const },
  ];

  return (
    <svg
      viewBox="0 0 820 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English primer of core combinatorics symbols including factorial, permutations, combinations, bijection, and ceiling alongside tiny concrete counting examples"
    >
      {/* Left: Symbol Primer */}
      <rect x="12" y="10" width="468" height="258" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Plain-English Counting Symbol Primer
      </text>
      <text x="28" y="51" fontSize="9.6" fill="var(--text-muted)">
        Read every shorthand aloud before using formulas or proofs
      </text>

      {symbols.map((item, idx) => {
        const y = 62 + idx * 25;
        return (
          <g key={item.sym}>
            <rect x="24" y={y} width="72" height="21" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text
              x="60"
              y={y + 14.5}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={item.color}
            >
              {item.sym}
            </text>
            <text x="108" y={y + 14.5} fontSize="9.9" fill="var(--text-secondary)">
              {item.desc}
            </text>
          </g>
        );
      })}

      {/* Right: Concrete Tiny Numbers & Growth */}
      <rect x="494" y="10" width="314" height="258" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="651" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Tiny Numbers First (Check by Hand)
      </text>
      <text x="651" y="51" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Test every formula on n = 2..4 before trusting big n
      </text>

      {miniExamples.map((ex, idx) => {
        const y = 62 + idx * 34;
        const fill =
          ex.tone === 'danger'
            ? 'var(--danger-soft)'
            : ex.tone === 'ok'
            ? 'var(--ok-soft)'
            : ex.tone === 'purple'
            ? 'var(--purple-soft)'
            : ex.tone === 'teal'
            ? 'var(--teal-soft)'
            : 'var(--accent-soft)';
        const stroke =
          ex.tone === 'danger'
            ? 'var(--danger-border)'
            : ex.tone === 'ok'
            ? 'var(--ok-border)'
            : ex.tone === 'purple'
            ? 'var(--purple-border)'
            : ex.tone === 'teal'
            ? 'var(--teal-border)'
            : 'var(--accent-border)';
        const color =
          ex.tone === 'danger'
            ? 'var(--danger)'
            : ex.tone === 'ok'
            ? 'var(--ok)'
            : ex.tone === 'purple'
            ? 'var(--purple)'
            : ex.tone === 'teal'
            ? 'var(--teal)'
            : 'var(--accent)';
        return (
          <g key={ex.label}>
            <rect x="508" y={y} width="286" height="30" rx="6" fill={fill} stroke={stroke} />
            <text x="520" y={y + 12.5} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {ex.label}
            </text>
            <text x="782" y={y + 12.5} textAnchor="end" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
              {ex.val}
            </text>
            <text x="520" y={y + 24.5} fontSize="8.8" fill="var(--text-secondary)">
              {ex.note}
            </text>
          </g>
        );
      })}

      <rect x="508" y="236" width="286" height="22" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="651" y="250.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text-secondary)">
        Σ means "add up" · Binomial coef: C(n,k) = (n over k)
      </text>
    </svg>
  );
}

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

      <rect x="514" y="50" width="276" height="78" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="652" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Tuple: (x₁, x₂, x₃, x₄) = (2, 1, 0, 2)
      </text>
      <text x="652" y="92" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Total slots = k + n − 1 = 8
      </text>
      <text x="652" y="112" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Ways = C(5+4−1, 4−1) = C(8,3) = 56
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

      <rect x="448" y="150" width="346" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="621" y="171" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Element 1 gets (1, 3) ⇒ LDS = 3 = n+1! (4 &gt; 2 &gt; 1)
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
        'Factorial & 0! = 1',
        'Sum Rule & Product Rule',
        'Permutation P(n, k)',
        'Binomial Coefficient C(n, k)',
        'Pascal’s Identity',
        'Bijective Proof',
      ],
      slides: [
        {
          id: 'counting-motivating-problem-and-primer',
          title: 'Why Count Without Listing? A Plain-English Counting Primer',
          subtitle: 'From password spaces and reviewer pairs to factorial growth, P(n, k), C(n, k), and bijections',
          tag: 'Foundations · Zero-Jargon Start',
          fragments: 2,
          takeaway:
            'Counting formulas replace impossible brute-force enumeration: n! counts full orderings (with 0! = 1), P(n, k) counts ordered k-picks, C(n, k) divides out k! internal orderings for teams/subsets, and a bijection proves two sets share the same size without counting either one directly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CountingSymbolPrimerSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Everyday CS Motivation: Why Brute Force Dies</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Want to check how many 3-character PINs come from <code>{'{A,B,C}'}</code>? Easy to list all{' '}
                      <code>3³ = 27</code> (or <code>3! = 6</code> with distinct letters). Want to list all orderings of{' '}
                      <code>20</code> microservices on one server? There are <code>20! ≈ 2.43 × 10¹⁸</code>—even at a
                      billion per second, listing them takes <strong>77 years</strong>. Combinatorics computes exact
                      counts in microseconds!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Why 0! = 1 (Not 0!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Think of <MathFormula tex="n!" /> as ways to line up <MathFormula tex="n" /> distinct items. How
                      many ways can you line up <em>zero</em> items? Exactly <strong>1</strong> way—the empty line!
                      That matches the empty-product identity and keeps{' '}
                      <MathFormula tex="C(n, n) = \frac{n!}{n!\,0!} = 1" /> and <MathFormula tex="C(n, 0) = 1" />{' '}
                      (choosing nobody gives one empty team <MathFormula tex="\emptyset" />) completely consistent.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Welcome to Combinatorics—the art of counting exact sizes without tediously listing every single item.
                Before touching a single proof or theorem, read the left card of the diagram above from top to bottom.
                Every symbol is just compact shorthand for a simple everyday question:
              </p>
              <ul>
                <li>
                  <strong><MathFormula tex="n!" /> (factorial):</strong> Multiply down from <MathFormula tex="n" /> to{' '}
                  <code>1</code>—for example, <MathFormula tex="4! = 4 \times 3 \times 2 \times 1 = 24" /> ways to order
                  4 distinct jobs in a queue.
                </li>
                <li>
                  <strong><MathFormula tex="P(n, k)" /> (permutation):</strong> Fill <MathFormula tex="k" /> ordered
                  slots from <MathFormula tex="n" /> items with no repeats. Picking a 1st-place and 2nd-place winner from
                  4 people gives <MathFormula tex="P(4, 2) = 4 \times 3 = 12" /> outcomes.
                </li>
                <li>
                  <strong><MathFormula tex="C(n, k)" /> or <MathFormula tex="\binom{n}{k}" /> (combination / binomial coefficient):</strong>{' '}
                  Read this aloud as <em>&quot;n choose k.&quot;</em> Order no longer matters! Choosing 2 code reviewers
                  out of 4 engineers <code>{'{A, B, C, D}'}</code> merges <code>(A, B)</code> and <code>(B, A)</code>{' '}
                  into one team, so <MathFormula tex="C(4, 2) = 12 / 2! = 6" /> teams:{' '}
                  <code>AB, AC, AD, BC, BD, CD</code>.
                </li>
                <li>
                  <strong>Bijection (<MathFormula tex="A \leftrightarrow B" />):</strong> If you can pair every element
                  of set <MathFormula tex="A" /> with exactly one unique partner in set <MathFormula tex="B" /> (and
                  none are left over), both sets must have the same size <MathFormula tex="|A| = |B|" />. Think of
                  matching theater seats with seated guests—you do not have to count the guests separately once every
                  seat holds one person!
                </li>
              </ul>
              <p>
                Now glance at the right card: always sanity-check every new formula on tiny numbers like{' '}
                <MathFormula tex="n = 2, 3, 4" /> where you can still list every answer by hand. And notice how fast
                factorials explode: by <code>21!</code>, the value already exceeds the largest unsigned 64-bit integer
                in hardware!
              </p>
            </>
          ),
          terms: ['Factorial & 0! = 1', 'Permutation P(n, k)', 'Binomial Coefficient C(n, k)', 'Bijective Proof'],
        },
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
                Nearly every counting formula in computer science is built from four small moves—Sum, Product, Division,
                and Complement—plus the <strong>Bijection Rule</strong> (two finite sets with a perfect one-to-one, onto
                pairing have identical size <MathFormula tex="|A| = |B|" />).
              </p>
              <p>
                Trace the diagram above left to right to keep the first two moves impossible to confuse. In{' '}
                <strong>Panel A (Sum Rule)</strong>, you pick <em>either</em> one element from set{' '}
                <code>A = {'{a₁, a₂, a₃}'}</code> <em>or</em> one from set <code>B = {'{b₁, b₂, b₃, b₄}'}</code>.
                Because the sets share zero elements (<MathFormula tex="A \cap B = \emptyset" />), the word <em>OR</em>{' '}
                translates to addition: <MathFormula tex="3 + 4 = 7" /> choices. In{' '}
                <strong>Panel B (Product Rule)</strong>, you make a choice in Stage 1 (3 branches) <em>and then</em> a
                choice in Stage 2 (4 options inside every branch). Count the leaves of the branching tree: every one of
                the 3 rows multiplies by 4, giving <MathFormula tex="3 \times 4 = 12" /> ordered pairs.
              </p>
              <p>
                Now read the second and third cards below the diagram for the two cleanup moves. Use the{' '}
                <strong>Division Rule</strong> when an easy Product Rule counts every true object exactly{' '}
                <MathFormula tex="d" /> times: for a circular table of 3 people, the <code>3! = 6</code> linear orders
                collapse in groups of 3 rotations (<code>ABC</code>, <code>BCA</code>, <code>CAB</code> are identical
                around a circle!), leaving <MathFormula tex="3! / 3 = (3 - 1)! = 2" /> circular seatings. Use the{' '}
                <strong>Complement Rule</strong> whenever a question asks for <em>&quot;at least one&quot;</em>: counting
                8-bit bytes with at least one <code>1</code> directly would juggle 8 cases, whereas subtracting the single
                all-zero byte <code>00000000</code> from all <MathFormula tex="2^8 = 256" /> bytes gives{' '}
                <MathFormula tex="256 - 1 = 255" /> instantly.
              </p>
              <Callout kind="pitfall" title="Silent Double-Counting Trap">
                The Product Rule requires the <em>number</em> of choices at Stage 2 to be constant across every branch
                of Stage 1 (even if the specific options depend on Stage 1). If one Stage 1 branch leads to 2 choices
                and another leads to 4 choices—for example, picking a variable-length UTF-8 prefix byte—split into
                disjoint cases with the Sum Rule first!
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
                Look at the left half of the diagram above—<strong>Pascal&apos;s Triangle</strong> turns binomial
                coefficients into a visual addition grid. Each box holds <MathFormula tex="C(n, k)" /> (written in
                typeset math as <MathFormula tex="\binom{n}{k}" />, read <em>&quot;n choose k&quot;</em>). Follow the
                highlighted cells: the two purple parent boxes in row <code>n = 3</code> (<code>3</code> and{' '}
                <code>3</code>) add directly down into the green child box in row <code>n = 4</code> (<code>6</code>).
                Look also down the right margin: every row sums to a power of two (<code>1, 2, 4, 8, 16</code>) because
                summing subsets of size <code>0, 1, …, n</code> counts <em>every</em> subset of an{' '}
                <MathFormula tex="n" />-element set—and each element is independently either in (<code>1</code>) or out
                (<code>0</code>), giving <MathFormula tex="2^n" /> bit strings.
              </p>
              <p>
                Step through the <strong>Derivation</strong> card on the bottom-left to see how all four formulas chain
                together: Product Rule gives <MathFormula tex="P(n, k)" />, Division Rule divides out the{' '}
                <MathFormula tex="k!" /> internal re-orderings to give <MathFormula tex="\binom{n}{k}" />, and the
                Binomial Theorem explains why multiplying <MathFormula tex="(x + y)^n" /> collects{' '}
                <MathFormula tex="\binom{n}{k}" /> copies of <MathFormula tex="x^k y^{n-k}" />. Then look at the right
                card&apos;s <strong>bijective proof</strong> (often called <em>double counting</em>): instead of
                expanding ugly factorials, count the 2-element subsets of <code>{'{1, 2, 3, 4}'}</code> in two ways—all
                at once (<MathFormula tex="C(4,2) = 6" />), or split on whether element <code>4</code> is inside the
                subset (<code>{'{1,4},{2,4},{3,4}'}</code> = 3) or outside (<code>{'{1,2},{1,3},{2,3}'}</code> = 3).
              </p>
              <p>
                In systems engineering, <MathFormula tex="\binom{n}{k}" /> sizes fault-tolerance combinations directly:
                a Reed–Solomon erasure code or threshold signature scheme storing <code>n</code> shards that needs any{' '}
                <code>k</code> to reconstruct works on all <MathFormula tex="\binom{n}{k}" /> subsets. And{' '}
                <strong>Vandermonde&apos;s identity</strong> applies the exact same splitting trick to two pools—picking{' '}
                <code>k</code> reviewers from <code>m</code> engineers plus <code>n</code> researchers means picking{' '}
                <code>j</code> engineers and <code>k − j</code> researchers for each valid <code>j</code>.
              </p>
              <Callout kind="invariant" title="Symmetry & Alternating Binomial Sums">
                Because choosing <MathFormula tex="k" /> items to keep equals choosing <MathFormula tex="n - k" /> items
                to discard, <MathFormula tex="\binom{n}{k} = \binom{n}{n-k}" />. Setting{' '}
                <MathFormula tex="x = -1, y = 1" /> in the Binomial Theorem gives{' '}
                <MathFormula tex="\sum_{k=0}^n (-1)^k \binom{n}{k} = 0" /> for <MathFormula tex="n \ge 1" />—exact
                even/odd subset parity, and the exact cancellation engine behind Inclusion–Exclusion later in this
                chapter!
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
        {
          id: 'check-sum-product-comb',
          title: 'Diagnostic Check: Ordered vs. Unordered Counting & Symmetry',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          takeaway:
            'Ask whether swapping two selected items creates a new outcome: if yes, multiply with P(n, k); if no, divide out k! duplicates to get C(n, k).',
          visual: (
            <CheckQuestion
              scenario="A release pipeline has 6 independent engineers. You need to pick (1) a 2-person code-review committee where both members have equal roles, AND (2) separately assign a primary on-call and a backup on-call (distinct roles)."
              prompt="Which pair of counts matches (committee size, on-call assignment)?"
              options={[
                {
                  id: 'a',
                  label: '(C(6, 2) = 15, P(6, 2) = 30)',
                  detail: 'Committee is unordered (divide by 2!), while primary vs. backup on-call is ordered (2! roles per pair).',
                },
                {
                  id: 'b',
                  label: '(P(6, 2) = 30, C(6, 2) = 15)',
                  detail: 'Swaps ordered and unordered counting.',
                },
                {
                  id: 'c',
                  label: '(C(6, 2) = 15, 6² = 36)',
                  detail: 'Allows the same engineer to be both primary and backup.',
                },
                {
                  id: 'd',
                  label: '(6 + 2 = 8, 6 × 2 = 12)',
                  detail: 'Applies Sum/Product rules to the wrong counts.',
                },
              ]}
              correctId="a"
              explanation="For the equal-role committee, choosing Alice & Bob equals choosing Bob & Alice, so there are C(6, 2) = (6 × 5) / 2! = 15 teams. For distinct primary/backup roles, (Alice, Bob) differs from (Bob, Alice), so the Product Rule gives P(6, 2) = 6 × 5 = 30 ordered assignments—exactly 2! times larger by the Division Rule."
            />
          ),
          notes: (
            <>
              <p>
                Whenever you hesitate between <MathFormula tex="P(n, k)" /> and <MathFormula tex="C(n, k)" />, run the{' '}
                <strong>swap test</strong> on one tiny example: pick Alice and Bob, swap them to Bob and Alice, and ask
                whether anything in the real problem changed. If nothing changed, divide by <MathFormula tex="k!" />.
              </p>
            </>
          ),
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
                Read the 8 slots in the diagram above like a fence diagram! We want to split <code>k = 5</code>{' '}
                <strong>identical</strong> stars (<code>★</code>) into <code>n = 4</code> labeled bins (
                <MathFormula tex="x_1, x_2, x_3, x_4" />). Notice the clever trick: splitting a row into 4 bins only
                takes <code>4 − 1 = 3</code> vertical divider bars (<code>|</code>)—just like 3 fences cut a field into
                4 yards. Reading the counts of stars left-to-right around the bars translates <code>★★|★||★★</code>{' '}
                straight into <code>(2, 1, 0, 2)</code>, with the empty gap between the two middle bars standing for{' '}
                <code>x₃ = 0</code>.
              </p>
              <p>
                Now glance at the row of bits underneath each box: write <code>0</code> for every star and{' '}
                <code>1</code> for every bar. That turns every valid integer tuple into a unique 8-bit string containing
                exactly three <code>1</code>s (<code>00101100</code>)! Because that mapping is a perfect{' '}
                <strong>bijection</strong>, counting solutions reduces to picking which 3 of the{' '}
                <code>5 + 4 − 1 = 8</code> slots hold bars: <MathFormula tex="\binom{8}{3} = 56" />.
              </p>
              <p>
                Use the two panels underneath to handle variations cleanly. If every bin needs a minimum quota{' '}
                <MathFormula tex="x_i \ge c_i" />, simply drop <MathFormula tex="c_i" /> stars into bin{' '}
                <MathFormula tex="i" /> upfront and run Stars-and-Bars on the leftover slack{' '}
                <MathFormula tex="k' = k - \sum c_i" />. And always check the single biggest modeling question:{' '}
                <strong>are the items distinguishable?</strong> Assigning 10 <em>identical</em> Central Processing Unit
                (CPU) cores to 4 containers is Stars-and-Bars (<MathFormula tex="\binom{10+4-1}{3} = 286" />), whereas
                assigning 10 <em>distinct</em> named tasks to 4 containers lets each task pick independently (
                <MathFormula tex="4^{10} = 1{,}048{,}576" />). When you instead rearrange a word with repeated letters
                like <code>MISSISSIPPI</code> (11 letters: 1 M, 4 I, 4 S, 2 P), the multinomial formula divides{' '}
                <code>11!</code> by the duplicate letter swaps <code>1!·4!·4!·2!</code> to get <code>34,650</code>.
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
                      'Using k = min(k, n - k) cuts work in half. Multiplying by (n - k + i) before integer-dividing by i is always exact because the product of any i consecutive integers is divisible by i.',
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
                On paper, <MathFormula tex="\frac{n!}{k!(n - k)!}" /> looks harmless—in real code, computing{' '}
                <code>n!</code> directly blows up immediately. Even though <MathFormula tex="\binom{50}{6} = 15{,}890{,}700" />{' '}
                fits easily in a 32-bit integer, <code>50!</code> has 65 digits! Walk through <code>comb_exact(5, 2)</code>{' '}
                line by line to see how the top function avoids big factorials altogether: first symmetry checks{' '}
                <code>k = min(2, 3) = 2</code>; at <code>i = 1</code>, <code>res = (1 * (5 - 2 + 1)) // 1 = 4</code>;
                at <code>i = 2</code>, <code>res = (4 * (5 - 2 + 2)) // 2 = 20 // 2 = 10</code>. Notice the order of
                operations matters: always write <code>(res * (n - k + i)) // i</code>, <em>never</em>{' '}
                <code>res * ((n - k + i) // i)</code>, because divisibility by <code>i</code> only holds across the
                entire running product (for example, <code>5 // 2</code> alone truncates to <code>2</code> instead of{' '}
                <code>2.5</code>!).
              </p>
              <p>
                Now walk through the <code>ModComb</code> class when you need thousands of fast{' '}
                <MathFormula tex="\binom{n}{k} \bmod p" /> queries (for a prime modulus like{' '}
                <MathFormula tex="p = 10^9 + 7" />). You cannot divide normally under a remainder operation{' '}
                <code>% p</code>, so instead you multiply by a <strong>modular inverse</strong>: a number{' '}
                <MathFormula tex="a^{-1}" /> satisfying <MathFormula tex="a \cdot a^{-1} \equiv 1 \pmod p" />. By{' '}
                <strong>Fermat&apos;s Little Theorem</strong>, for any prime <MathFormula tex="p" /> and nonzero{' '}
                <MathFormula tex="a \bmod p" />, raising <code>a</code> to the power <code>p - 2</code> gives that
                exact inverse in <MathFormula tex="O(\log p)" /> time. The clever speedup in lines 16–18 computes{' '}
                <code>pow(...)</code> <em>only once</em> at <code>max_n</code>, then sweeps backward using{' '}
                <code>(i!)⁻¹ = ((i+1)!)⁻¹ × (i+1)</code>—filling the entire table in linear time so every later query
                runs in <MathFormula tex="O(1)" />!
              </p>
              <Callout kind="production" title="Pascal DP Table vs. Modular Inverses">
                When the modulus <MathFormula tex="m" /> is <em>composite</em> (not prime, so Fermat&apos;s Little
                Theorem does not guarantee an inverse for every factorial) and <MathFormula tex="n \le 5000" />, build
                Pascal&apos;s Triangle directly via <code>C[i][j] = (C[i-1][j-1] + C[i-1][j]) % m</code> using only
                integer addition!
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
                Notice how cleanly the quota shift works: once you satisfy every minimum upfront, you never have to
                worry about invalid negative counts again. What if a router <em>also</em> enforced an upper cap, like{' '}
                <MathFormula tex="x_1 \le 5" />? Stars-and-Bars alone only handles lower bounds—to enforce upper caps
                you subtract violating cases (<MathFormula tex="x_1 \ge 6" />) using the{' '}
                <strong>Inclusion–Exclusion Principle</strong> or encode each server&apos;s allowed counts in an{' '}
                <strong>Ordinary Generating Function</strong>, both introduced next in this chapter.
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
                The <strong>Pigeonhole Principle (PHP)</strong> sounds almost laughably obvious—if you stuff 5 pigeons
                into 4 holes, at least one hole holds <MathFormula tex="\lceil 5/4 \rceil = 2" /> pigeons (here{' '}
                <MathFormula tex="\lceil x \rceil" /> means <em>ceiling</em>, rounding <code>x</code> up to the next
                whole integer). Its superpower is proving something <em>must</em> exist even when the system looks huge
                and messy—and notice it is <strong>non-constructive</strong>: it guarantees a crowded bucket exists
                without telling you which bucket holds the collision.
              </p>
              <p>
                Trace the <strong>Erdős–Szekeres</strong> diagram above element by element to see how clever labeling
                unlocks PHP. Our sequence <code>[4, 2, 5, 1, 3]</code> has <code>mn + 1 = 2·2 + 1 = 5</code> distinct
                numbers. Tag each element with a pair <MathFormula tex="(a_i, b_i)" />: the length of the{' '}
                <strong>Longest Increasing Subsequence (LIS)</strong> ending at that element, and the length of the{' '}
                <strong>Longest Decreasing Subsequence (LDS)</strong> ending there. Let&apos;s trace all five:
              </p>
              <ul>
                <li>
                  <strong>4:</strong> nothing before it, so <code>(1, 1)</code>.
                </li>
                <li>
                  <strong>2:</strong> smaller than 4 (<code>4 &gt; 2</code> extends decreasing), so <code>(1, 2)</code>.
                </li>
                <li>
                  <strong>5:</strong> larger than 4 and 2 (extends increasing), so <code>(2, 1)</code>.
                </li>
                <li>
                  <strong>1:</strong> smaller than 4, 2, and 5—extending <code>4 &gt; 2 &gt; 1</code> gives{' '}
                  <code>(1, 3)</code>! That already beats the 2×2 grid!
                </li>
                <li>
                  <strong>3:</strong> larger than 2 (<code>2 &lt; 3</code> ⇒ LIS = 2) and smaller than 4 or 5 (⇒ LDS = 2),
                  giving <code>(2, 2)</code>.
                </li>
              </ul>
              <p>
                Why can two positions <MathFormula tex="i &lt; j" /> <em>never</em> share the same pair? Since all
                numbers are distinct, either <MathFormula tex="x_i &lt; x_j" /> (so you can tack <MathFormula tex="x_j" />{' '}
                onto the LIS ending at <MathFormula tex="i" />, forcing <MathFormula tex="a_j \ge a_i + 1" />) or{' '}
                <MathFormula tex="x_i &gt; x_j" /> (forcing <MathFormula tex="b_j \ge b_i + 1" />). Thus 5 distinct
                labels cannot squeeze into the <code>2 × 2 = 4</code> holes of <code>{'{1,2} × {1,2}'}</code>—at least
                one coordinate must hit <code>3</code>!
              </p>
              <Callout kind="invariant" title="Hash Table Bucket Lower Bound">
                Even with an ideal uniform hash function, storing <MathFormula tex="N" /> keys in an array of{' '}
                <MathFormula tex="k" /> buckets guarantees maximum chain length{' '}
                <MathFormula tex="\ge \lceil N / k \rceil" />. When <MathFormula tex="N = k + 1" /> (load factor just
                above 1), a collision is 100% deterministic.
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
                This slide turns Pigeonhole counting into two of the most practical engineering sanity checks in all of
                computer science.
              </p>
              <p>
                First, trace the red diagram on top for <strong>lossless compression impossibility</strong> using tiny{' '}
                <MathFormula tex="L = 3" />-bit files. The left box holds all <MathFormula tex="2^3 = 8" /> three-bit
                inputs (<code>000</code> through <code>111</code>). Because decompression must recover the exact
                original file, a lossless compressor must be <strong>injective</strong> (never send two different inputs
                to the same output). Now count the right box—every strictly shorter binary string of length 0, 1, or 2:
                the empty string <code>ε</code> (1), length-1 strings <code>0, 1</code> (2), and length-2 strings{' '}
                <code>00, 01, 10, 11</code> (4). Total = <MathFormula tex="1 + 2 + 4 = 7 = 2^3 - 1" /> slots! Eight
                pigeons cannot squeeze into seven holes without colliding. Even across variable-length files{' '}
                <MathFormula tex="\{0,1\}^{\le L}" />, shrinking even <em>one</em> file below length{' '}
                <MathFormula tex="L" /> steals one shorter slot, leaving too few shorter slots for the{' '}
                <MathFormula tex="2^L - 1" /> files that already had length <MathFormula tex="&lt; L" />—so some other
                file <em>must</em> expand (which is why real tools like gzip/Zstandard add a tiny framing header to
                random incompressible blocks).
              </p>
              <p>
                Second, look at the bar chart and derivation below for the <strong>Birthday Paradox</strong>. While
                deterministic PHP waits until <MathFormula tex="N + 1" /> items to guarantee a collision, random inputs
                collide much sooner because <em>every pair</em> of items gets a chance to match: <MathFormula tex="k" />{' '}
                items create <MathFormula tex="\binom{k}{2} = \frac{k(k-1)}{2}" /> pairs! For{' '}
                <MathFormula tex="N = 365" /> birthdays, just <code>k = 23</code> people produce <code>253</code>{' '}
                pairs—already enough to cross a 50% collision chance. Using the clean inequality{' '}
                <MathFormula tex="1 - x \le e^{-x}" /> in the Derivation yields the universal rule of thumb{' '}
                <MathFormula tex="k \approx 1.177\sqrt{N}" />: for a 64-bit hash, only{' '}
                <MathFormula tex="5.1 \times 10^9" /> blocks cross 50% collision risk—dangerously unsafe for global
                content-addressed storage! Production systems (Git, ZFS, deduplication stores) step up to 128-bit or
                256-bit cryptographic digests (such as SHA-256) so <MathFormula tex="\sqrt{N} \ge 2^{128}" />.
              </p>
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
