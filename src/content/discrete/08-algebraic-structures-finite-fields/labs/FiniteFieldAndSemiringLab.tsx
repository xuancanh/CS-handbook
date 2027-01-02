import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'tropical-min-plus' | 'lagrange-primitive' | 'gf2k-aes-mul' | 'ntt-butterfly';

interface LabOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  problemSpec: string;
  questionStem: string;
  options: LabOption[];
  correctOptionId: string;
  isAnomalyPreset?: boolean;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'tropical-min-plus': {
    id: 'tropical-min-plus',
    shortLabel: '1. Tropical (min, +)',
    title: 'Tropical Semiring (ℝ ∪ {∞}, min, +) Shortest-Path Matrix Step',
    problemSpec: 'Compute entry (W ⊗ W)[0, 2] over Tropical (min, +) for 3-node edge-weight matrix W',
    questionStem:
      'Here W[i, j] is the direct edge weight from node i to node j (∞ = no edge). What is (W ⊗ W)[0, 2] = min_k (W[0, k] + W[k, 2])?',
    options: [
      { id: 'trop_9', label: '9  (direct edge 0 → 2)' },
      { id: 'trop_5', label: '5  (min(0+9, 2+3, 9+0) = 5)' },
      { id: 'trop_inf', label: '∞  (blocked by W[1, 0] = ∞)' },
      { id: 'trop_14', label: '14  (sum of all finite paths)' },
    ],
    correctOptionId: 'trop_5',
    stepSummaries: [
      'Inspect the weighted graph matrix W where ∞ is the additive identity (for min) and 0 is the multiplicative identity (for +). Predict (W ⊗ W)[0, 2].',
      'Expand the tropical dot product of row 0 = [0, 2, 9] and col 2 = [9, 3, 0]: pair each W[0, k] with W[k, 2] using ordinary addition (+).',
      'Evaluate candidate paths: k=0 gives 0 + 9 = 9; k=1 gives 2 + 3 = 5; k=2 gives 9 + 0 = 9. Notice that ∞ + x = ∞ never corrupts the minimum.',
      'Verified! min(9, 5, 9) = 5 via path 0 → 1 → 2. Because (ℝ ∪ {∞}, min, +) forms a semiring, matrix exponentiation computes all-pairs shortest paths!',
    ],
    verdictDetail: '(W ⊗ W)[0, 2] = min(0 + 9, 2 + 3, 9 + 0) = 5  (additive id = ∞, mult id = 0).',
  },
  'lagrange-primitive': {
    id: 'lagrange-primitive',
    shortLabel: '2. Lagrange & Primitive Root',
    title: 'Cyclic Group (ℤ/7ℤ)×: Subgroups, Cosets & Primitive Roots',
    problemSpec: 'Compare power orbits ⟨2⟩ and ⟨3⟩ inside the 6-element invertible group (ℤ/7ℤ)× = {1,2,3,4,5,6}',
    questionStem:
      'Here ⟨g⟩ means all powers of g mod 7, and |H| is subgroup size. What is |⟨2⟩|, and is 2 or 3 a primitive root (hits all 6 units)?',
    options: [
      { id: 'lag_2_prim', label: '|⟨2⟩| = 6 (2 is primitive); |⟨3⟩| = 3' },
      { id: 'lag_4_fail', label: '|⟨2⟩| = 4 (violates Lagrange since 4 ∤ 6)' },
      { id: 'lag_3_prim3', label: '|⟨2⟩| = 3 (coset index 2), and 3 is primitive (order 6)' },
      { id: 'lag_neither', label: 'Neither 2 nor 3 generates (ℤ/7ℤ)×' },
    ],
    correctOptionId: 'lag_3_prim3',
    stepSummaries: [
      'The multiplicative group (ℤ/7ℤ)× = {1, 2, 3, 4, 5, 6} has order 6. Predict the subgroup order |⟨2⟩| and which element is a primitive root.',
      'Trace ⟨2⟩ mod 7: 2¹ = 2, 2² = 4, 2³ = 8 ≡ 1. The orbit closes at length 3, partitioning (ℤ/7ℤ)× into two cosets: H = {1, 2, 4} and 3H = {3, 6, 5}.',
      'Trace ⟨3⟩ mod 7: 3¹ = 3, 3² = 2, 3³ = 6, 3⁴ = 4, 3⁵ = 5, 3⁶ = 1. Every nonzero residue appears before returning to 1!',
      'Lagrange’s Theorem confirmed: |⟨2⟩| = 3 divides 6, leaving coset index [G : H] = 6/3 = 2, while g = 3 is a generator of (ℤ/7ℤ)× ≅ C₆.',
    ],
    verdictDetail: 'ord₇(2) = 3 | 6 (cosets {1,2,4}, {3,6,5}); ord₇(3) = 6 (primitive root).',
  },
  'gf2k-aes-mul': {
    id: 'gf2k-aes-mul',
    shortLabel: '3. GF(2⁸) AES Mul',
    title: 'Galois Field GF(2⁸) Carryless Multiplication mod 0x11b',
    problemSpec: 'Compute 0x57 ⊗ 0x83 in GF(2⁸) = 𝔽₂[x] / (x⁸ + x⁴ + x³ + x + 1) (bytes as bit-polynomials)',
    questionStem:
      'Using xtime (shift left 1 bit, XOR 0x1b if bit 7 overflows) and carryless XOR (⊕), what is 0x57 ⊗ 0x83?',
    options: [
      { id: 'gf_c1', label: '0xc1  (x⁷ + x⁶ + 1)' },
      { id: 'gf_d4', label: '0xd4  (standard integer low byte)' },
      { id: 'gf_2b', label: '0x2b  (0x57 XOR 0x83 + 0x1b)' },
      { id: 'gf_fe', label: '0xfe  (unreduced XOR fold)' },
    ],
    correctOptionId: 'gf_c1',
    stepSummaries: [
      'Represent 0x57 = x⁶ + x⁴ + x² + x + 1 and 0x83 = x⁷ + x + 1 in 𝔽₂[x]. Predict the reduced GF(2⁸) byte product.',
      'Decompose 0x83 = 0x01 ⊕ 0x02 ⊕ 0x80 and compute repeated xtime(0x57): x¹·0x57 = 0xae, x²·0x57 = 0x47, …, x⁷·0x57 = 0x38.',
      'Accumulate the active xtime terms via bitwise XOR (zero carry propagation!): 0x38 ⊕ 0xae ⊕ 0x57.',
      'Verified! 0x38 ⊕ 0xae = 0x96, and 0x96 ⊕ 0x57 = 0xc1 (x⁷ + x⁶ + 1). This exact FIPS-197 operation runs in 1 cycle on PCLMULQDQ / GFNI!',
    ],
    verdictDetail: '0x57 ⊗ 0x83 ≡ 0x38 ⊕ 0xae ⊕ 0x57 = 0xc1  (mod x⁸ + x⁴ + x³ + x + 1).',
  },
  'ntt-butterfly': {
    id: 'ntt-butterfly',
    shortLabel: '4. 4-Point NTT (𝔽₁₇)',
    title: 'Number Theoretic Transform (NTT) over 𝔽₁₇ with ω = 4',
    problemSpec: 'Transform a(x) = 1 + 2x + 3x² + 4x³ mod prime p = 17 using primitive 4th root ω = 4 (4⁴ ≡ 1 mod 17)',
    questionStem:
      'Here ω ("omega") spins around 4 values {1, 4, 16, 13} mod 17. What is the exact NTT output A = [a(1), a(4), a(16), a(13)] mod 17?',
    options: [
      { id: 'ntt_10_7_15_6', label: '[10, 7, 15, 6] mod 17' },
      { id: 'ntt_10_13_2_11', label: '[10, 13, 2, 11] mod 17' },
      { id: 'ntt_invalid', label: 'Undefined: 4 does not divide 17' },
      { id: 'ntt_1_2_3_4', label: '[1, 2, 3, 4] (identity transform)' },
    ],
    correctOptionId: 'ntt_10_7_15_6',
    stepSummaries: [
      'Check the NTT divisibility invariant first: |𝔽₁₇×| = p − 1 = 16, and n = 4 divides 16, so ω = 4 is a valid primitive 4th root of unity. Predict A.',
      'Bit-reverse [1, 2, 3, 4] into even/odd terms [a₀, a₂, a₁, a₃] = [1, 3, 2, 4] and run Stage 1 (length-2 butterflies): (1+3, 1−3) = (4, 15) and (2+4, 2−4) = (6, 15) mod 17.',
      'Run Stage 2 (length-4 butterflies with twiddles ω⁰=1 on pairs (0,2) and ω¹=4 on pairs (1,3)): A₀ = 4+6 = 10, A₂ = 4−6 ≡ 15; A₁ = 15+4·15 = 75 ≡ 7, A₃ = 15−4·15 = −45 ≡ 6.',
      'Exact NTT output = [10, 7, 15, 6] mod 17! Zero floating-point rounding error—multiplying pointwise in O(n) and running INTT computes exact polynomial convolution.',
    ],
    verdictDetail: 'NTT(1 + 2x + 3x² + 4x³) over 𝔽₁₇ (ω = 4) = [10, 7, 15, 6].',
  },
};

const STEP_LABELS = ['Step 0: Predict', 'Step 1: Decompose', 'Step 2: Trace', 'Step 3: Verify'];

function TropicalMatrixSvg({ step }: { step: number }) {
  const showDot = step >= 1;
  const showCands = step >= 2;
  const showDone = step >= 3;

  const wRows = [
    ['0', '2', '9'],
    ['∞', '0', '3'],
    ['4', '∞', '0'],
  ];

  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Tropical min plus matrix multiplication trace computing 2-hop shortest path from node 0 to node 2"
    >
      {/* Left: Graph + Matrix W */}
      <rect x="12" y="10" width="330" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        Tropical Matrix W  (⊕ = min,  ⊗ = +)
      </text>

      {wRows.map((row, rIdx) =>
        row.map((val, cIdx) => {
          const x = 36 + cIdx * 76;
          const y = 46 + rIdx * 36;
          const isRow0 = showDot && rIdx === 0;
          const isCol2 = showDot && cIdx === 2;
          const highlight = isRow0 || isCol2;
          return (
            <g key={`w-${rIdx}-${cIdx}`} className="ff-anim-target">
              <rect
                x={x}
                y={y}
                width="68"
                height="28"
                rx="6"
                fill={isRow0 && isCol2 ? 'var(--warn-soft)' : highlight ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                stroke={isRow0 && isCol2 ? 'var(--warn)' : highlight ? 'var(--accent)' : 'var(--border)'}
                strokeWidth={highlight ? 1.6 : 1}
              />
              <text
                x={x + 34}
                y={y + 18}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={val === '∞' ? 'var(--text-muted)' : 'var(--text)'}
              >
                {val}
              </text>
            </g>
          );
        })
      )}

      <text x="26" y="172" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Row 0 = out of v₀ · Col 2 = into v₂ · ∞ = no edge
      </text>
      <text x="26" y="191" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--teal)">
        Id(⊕ = min) = ∞   |   Id(⊗ = +) = 0
      </text>

      {/* Right: Candidate Path Evaluation */}
      <rect x="358" y="10" width="450" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="374" y="32" fontSize="11" fontWeight="700" fill="var(--text)">
        Tropical Dot Product:  (W ⊗ W)[0, 2] = min_k (W[0, k] + W[k, 2])
      </text>

      {[
        { k: '0', expr: 'W[0,0] + W[0,2] = 0 + 9', res: '9', best: false },
        { k: '1', expr: 'W[0,1] + W[1,2] = 2 + 3', res: '5', best: true },
        { k: '2', expr: 'W[0,2] + W[2,2] = 9 + 0', res: '9', best: false },
      ].map((cand, idx) => {
        const y = 48 + idx * 36;
        const active = showCands;
        const win = showDone && cand.best;
        return (
          <g key={cand.k} className="ff-anim-target">
            <rect
              x="374"
              y={y}
              width="418"
              height="29"
              rx="6"
              fill={win ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={win ? 'var(--ok)' : active ? 'var(--accent-border)' : 'var(--border)'}
              strokeWidth={win ? 1.8 : 1.1}
            />
            <text
              x="388"
              y={y + 19}
              fontSize="10"
              fontFamily="var(--font-mono)"
              fill={win ? 'var(--ok)' : 'var(--text)'}
              fontWeight={win ? 700 : 500}
            >
              {showDot ? `k = ${cand.k}:  ${cand.expr}` : `k = ${cand.k}:  (awaiting step 1)`}
            </text>
            <text
              x="778"
              y={y + 19}
              textAnchor="end"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={win ? 'var(--ok)' : 'var(--accent)'}
            >
              {showCands ? `= ${cand.res}${win ? '  (MIN)' : ''}` : '?'}
            </text>
          </g>
        );
      })}

      <rect
        x="374"
        y="162"
        width="418"
        height="32"
        rx="7"
        fill={showDone ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
        stroke={showDone ? 'var(--ok)' : 'var(--border-strong)'}
      />
      <text
        x="583"
        y="182"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill={showDone ? 'var(--ok)' : 'var(--text-muted)'}
      >
        {showDone
          ? 'min(9, 5, 9) = 5  (2-hop path 0 → 1 → 2 beats direct edge 9) ✓'
          : 'Predict (W ⊗ W)[0, 2] above, then step forward.'}
      </text>
    </svg>
  );
}

function LagrangePrimitiveSvg({ step }: { step: number }) {
  const showH = step >= 1;
  const showG3 = step >= 2;
  const showDone = step >= 3;

  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Subgroup cosets of 2 and primitive root orbit of 3 in the 6-element group mod 7"
    >
      {/* Left: Subgroup H = <2> and Coset 3H */}
      <rect x="12" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--teal)">
        Subgroup H = ⟨2⟩ &amp; Coset Partition in (ℤ/7ℤ)×
      </text>

      <rect
        x="26"
        y="46"
        width="360"
        height="54"
        rx="8"
        fill={showH ? 'var(--teal-soft)' : 'var(--bg-subtle)'}
        stroke={showH ? 'var(--teal)' : 'var(--border)'}
      />
      <text x="40" y="67" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        {showH ? 'H = ⟨2⟩ = { 2¹=2,  2²=4,  2³=1 }   (|H| = 3)' : 'Orbit ⟨2⟩: trace 2¹, 2², 2³ mod 7'}
      </text>
      <text x="40" y="86" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {showH ? 'Closes early at 2³ ≡ 1 (mod 7) — NOT primitive!' : 'Does ⟨2⟩ hit all 6 elements?'}
      </text>

      <rect
        x="26"
        y="110"
        width="360"
        height="48"
        rx="8"
        fill={showH ? 'var(--purple-soft)' : 'var(--bg-subtle)'}
        stroke={showH ? 'var(--purple)' : 'var(--border)'}
      />
      <text x="40" y="130" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        {showH ? 'Coset 3·H = { 3·1=3,  3·2=6,  3·4=5 }   (|3H| = 3)' : 'Disjoint Coset 3·H'}
      </text>
      <text x="40" y="147" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {showH ? 'H ⊔ 3H = {1,2,4} ⊔ {3,6,5} = (ℤ/7ℤ)×  (3 | 6)' : 'Lagrange: |H| divides |G| = 6'}
      </text>

      <text x="26" y="186" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {showDone ? 'Index [G:H] = 6/3 = 2 equal cosets ✓' : 'Cosets split G into equal blocks of size |H|.'}
      </text>

      {/* Right: Primitive Root <3> */}
      <rect x="416" y="10" width="392" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="430" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        Primitive Root Orbit ⟨3⟩  (Order = 6 = |G|)
      </text>

      {[
        { k: 1, val: 3 },
        { k: 2, val: 2 },
        { k: 3, val: 6 },
        { k: 4, val: 4 },
        { k: 5, val: 5 },
        { k: 6, val: 1 },
      ].map((item, idx) => {
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        const x = 432 + col * 120;
        const y = 48 + row * 50;
        return (
          <g key={item.k} className="ff-anim-target">
            <rect
              x={x}
              y={y}
              width="110"
              height="40"
              rx="7"
              fill={showG3 ? (item.k === 6 ? 'var(--ok-soft)' : 'var(--accent-soft)') : 'var(--bg-subtle)'}
              stroke={showG3 ? (item.k === 6 ? 'var(--ok)' : 'var(--accent)') : 'var(--border)'}
            />
            <text
              x={x + 55}
              y={y + 24}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={showG3 ? (item.k === 6 ? 'var(--ok)' : 'var(--text)') : 'var(--text-muted)'}
            >
              {showG3 ? `3^${item.k} ≡ ${item.val}` : `3^${item.k} ≡ ?`}
            </text>
          </g>
        );
      })}

      <rect
        x="432"
        y="160"
        width="360"
        height="34"
        rx="7"
        fill={showDone ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
        stroke={showDone ? 'var(--ok)' : 'var(--border-strong)'}
      />
      <text
        x="612"
        y="181"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill={showDone ? 'var(--ok)' : 'var(--text-muted)'}
      >
        {showDone
          ? '⟨3⟩ generates all 6 units ⇒ (ℤ/7ℤ)× ≅ C₆ ✓'
          : 'Check whether ⟨3⟩ hits every element in {1..6}.'}
      </text>
    </svg>
  );
}

function Gf2kAesMulSvg({ step }: { step: number }) {
  const showXtime = step >= 1;
  const showXor = step >= 2;
  const showDone = step >= 3;

  const powers = [
    { shift: 'x⁰ · 0x57', hex: '0x57', bin: '0101 0111', active: true, note: 'bit 0 of 0x83 = 1' },
    { shift: 'x¹ · 0x57', hex: '0xae', bin: '1010 1110', active: true, note: 'bit 1 of 0x83 = 1' },
    { shift: 'x² · 0x57', hex: '0x47', bin: '0100 0111', active: false, note: '(0xae<<1)^0x1b' },
    { shift: 'x⁷ · 0x57', hex: '0x38', bin: '0011 1000', active: true, note: 'bit 7 of 0x83 = 1' },
  ];

  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="GF(2^8) carryless multiplication of 0x57 by 0x83 modulo 0x11b using xtime and bitwise XOR"
    >
      <rect x="12" y="10" width="796" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        GF(2⁸) Carryless Multiply:  0x57 ⊗ 0x83  mod  0x11b  (x⁸ + x⁴ + x³ + x + 1)
      </text>

      {powers.map((p, idx) => {
        const y = 46 + idx * 30;
        const on = showXtime && p.active;
        return (
          <g key={p.shift} className="ff-anim-target">
            <rect
              x="28"
              y={y}
              width="452"
              height="24"
              rx="5"
              fill={on ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
              stroke={on ? 'var(--accent)' : 'var(--border)'}
            />
            <text x="40" y={y + 16} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={on ? 'var(--accent)' : 'var(--text-muted)'}>
              {p.shift}
            </text>
            <text x="148" y={y + 16} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showXtime ? 'var(--text)' : 'var(--text-muted)'}>
              {showXtime ? `${p.hex}  (${p.bin})` : '—'}
            </text>
            <text x="468" y={y + 16} textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill={on ? 'var(--ok)' : 'var(--text-muted)'}>
              {showXtime ? p.note : ''}
            </text>
          </g>
        );
      })}

      {/* Right XOR accumulator */}
      <rect x="498" y="46" width="294" height="114" rx="8" fill="var(--bg-subtle)" stroke={showXor ? 'var(--teal)' : 'var(--border)'} strokeWidth="1.5" />
      <text x="514" y="66" fontSize="10.5" fontWeight="700" fill="var(--teal)">
        Carryless XOR Accumulator
      </text>
      <text x="514" y="88" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        {showXor ? '  0x38  (0011 1000)' : '  0x83 = 1000 0011 → bits {7,1,0}'}
      </text>
      <text x="514" y="106" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        {showXor ? '⊕ 0xae  (1010 1110) = 0x96' : '  Wait for xtime shifts...'}
      </text>
      <text x="514" y="124" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        {showXor ? '⊕ 0x57  (0101 0111)' : ''}
      </text>
      <text x="514" y="146" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={showDone ? 'var(--ok)' : 'var(--text-muted)'}>
        {showDone ? '= 0xc1  (1100 0001)  ✓' : '= ?'}
      </text>

      <rect
        x="28"
        y="170"
        width="764"
        height="28"
        rx="6"
        fill={showDone ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
        stroke={showDone ? 'var(--ok)' : 'var(--border-strong)'}
      />
      <text
        x="410"
        y="188"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill={showDone ? 'var(--ok)' : 'var(--text-muted)'}
      >
        {showDone
          ? '0xc1 = x⁷ + x⁶ + 1  (zero carry bits, reversible via Extended Euclid over 𝔽₂[x]) ✓'
          : 'Predict 0x57 ⊗ 0x83 mod 0x11b above.'}
      </text>
    </svg>
  );
}

function NttButterflySvg({ step }: { step: number }) {
  const showS1 = step >= 1;
  const showS2 = step >= 2;
  const showDone = step >= 3;

  const col0 = ['a₀ = 1', 'a₂ = 3', 'a₁ = 2', 'a₃ = 4'];
  const col1 = ['4', '15', '6', '15'];
  const col2 = ['10', '7', '15', '6'];

  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="4-point radix-2 Number Theoretic Transform over F_17 with primitive 4th root omega equals 4"
    >
      <rect x="12" y="10" width="796" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11" fontWeight="700" fill="var(--purple)">
        4-Point Radix-2 NTT over 𝔽₁₇  (n = 4 | 16,  ω = 4,  ω² ≡ 16 ≡ −1,  ω⁴ ≡ 1)
      </text>

      {/* Column Headers */}
      <text x="95" y="52" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--text-muted)">
        Even/Odd Order
      </text>
      <text x="345" y="52" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--teal)">
        Stage 1 (ω⁰ = 1)
      </text>
      <text x="645" y="52" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--ok)">
        Stage 2 (0↔2: ω⁰=1 · 1↔3: ω¹=4)
      </text>

      {[0, 1, 2, 3].map((i) => {
        const y = 62 + i * 26;
        return (
          <g key={`ntt-${i}`} className="ff-anim-target">
            <rect x="34" y={y} width="122" height="21" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x="95" y={y + 14} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {col0[i]}
            </text>

            <line x1="156" y1={y + 10} x2="275" y2={y + 10} stroke={showS1 ? 'var(--teal)' : 'var(--border)'} strokeWidth="1.4" />

            <rect
              x="275"
              y={y}
              width="140"
              height="21"
              rx="5"
              fill={showS1 ? 'var(--teal-soft)' : 'var(--bg-subtle)'}
              stroke={showS1 ? 'var(--teal)' : 'var(--border)'}
            />
            <text x="345" y={y + 14} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showS1 ? 'var(--teal)' : 'var(--text-muted)'}>
              {showS1 ? `s₁[${i}] = ${col1[i]}` : '?'}
            </text>

            <line x1="415" y1={y + 10} x2="555" y2={y + 10} stroke={showS2 ? 'var(--ok)' : 'var(--border)'} strokeWidth="1.4" />

            <rect
              x="555"
              y={y}
              width="180"
              height="21"
              rx="5"
              fill={showS2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={showS2 ? 'var(--ok)' : 'var(--border)'}
            />
            <text x="645" y={y + 14} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showS2 ? 'var(--ok)' : 'var(--text-muted)'}>
              {showS2 ? `A[${i}] = ${col2[i]} (mod 17)` : '?'}
            </text>
          </g>
        );
      })}

      {/* Cross butterflies hints */}
      <line x1="185" y1="72" x2="245" y2="98" stroke={showS1 ? 'var(--teal)' : 'var(--border)'} strokeDasharray="3 2" />
      <line x1="185" y1="98" x2="245" y2="72" stroke={showS1 ? 'var(--teal)' : 'var(--border)'} strokeDasharray="3 2" />
      <line x1="185" y1="124" x2="245" y2="150" stroke={showS1 ? 'var(--teal)' : 'var(--border)'} strokeDasharray="3 2" />
      <line x1="185" y1="150" x2="245" y2="124" stroke={showS1 ? 'var(--teal)' : 'var(--border)'} strokeDasharray="3 2" />

      <line x1="445" y1="72" x2="525" y2="124" stroke={showS2 ? 'var(--accent)' : 'var(--border)'} strokeDasharray="3 2" />
      <line x1="445" y1="124" x2="525" y2="72" stroke={showS2 ? 'var(--accent)' : 'var(--border)'} strokeDasharray="3 2" />
      <line x1="445" y1="98" x2="525" y2="150" stroke={showS2 ? 'var(--accent)' : 'var(--border)'} strokeDasharray="3 2" />
      <line x1="445" y1="150" x2="525" y2="98" stroke={showS2 ? 'var(--accent)' : 'var(--border)'} strokeDasharray="3 2" />

      <rect
        x="28"
        y="170"
        width="764"
        height="28"
        rx="6"
        fill={showDone ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
        stroke={showDone ? 'var(--ok)' : 'var(--border-strong)'}
      />
      <text
        x="410"
        y="188"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill={showDone ? 'var(--ok)' : 'var(--text-muted)'}
      >
        {showDone
          ? 'Exact NTT(a) = [10, 7, 15, 6] mod 17  (0 floating-point errors; O(n log n) convolution!) ✓'
          : 'Predict A = [A(1), A(4), A(16), A(13)] mod 17 above.'}
      </text>
    </svg>
  );
}

export function FiniteFieldAndSemiringLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('tropical-min-plus');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ff-anim-target',
        { opacity: 0.6, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.correctOptionId;
  const chosenLabel = preset.options.find((o) => o.id === prediction)?.label ?? '';

  const bannerClass = !showVerdict
    ? ''
    : preset.isAnomalyPreset
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  return (
    <CustomLab
      title="Interactive Lab: Tropical Semirings, Lagrange Cosets, GF(2⁸) & Finite-Field NTT"
      badge="Predict–Observe–Explain (POE)"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        <div className="step-pills">
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${presetId === id ? 'active' : ''}`}
              onClick={() => selectPreset(id)}
            >
              {PRESETS[id].shortLabel}
            </button>
          ))}
        </div>

        <div className="step-pills">
          {STEP_LABELS.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={`step-pill ${step === idx ? 'active' : ''}`}
              onClick={() => setStep(idx)}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
            background: 'var(--bg-subtle)',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>
            <span className="mono" style={{ color: 'var(--accent)', marginRight: '0.35rem' }}>
              Predict–Observe–Explain (POE) Target:
            </span>
            <span className="mono" style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>
              {preset.problemSpec}
            </span>
            <div style={{ marginTop: '0.25rem', color: 'var(--text)' }}>{preset.questionStem}</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {preset.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          {presetId === 'tropical-min-plus' && <TropicalMatrixSvg step={step} />}
          {presetId === 'lagrange-primitive' && <LagrangePrimitiveSvg step={step} />}
          {presetId === 'gf2k-aes-mul' && <Gf2kAesMulSvg step={step} />}
          {presetId === 'ntt-butterfly' && <NttButterflySvg step={step} />}
        </div>

        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && !preset.isAnomalyPreset && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.isAnomalyPreset && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Verdict:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${chosenLabel}) differed`}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
