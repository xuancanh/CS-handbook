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

type PresetId = 'stars-and-bars' | 'pigeonhole-hash' | 'derangement-iep' | 'catalan-trees';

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
  'stars-and-bars': {
    id: 'stars-and-bars',
    shortLabel: '1. Stars-and-Bars / OGF',
    title: 'Stars-and-Bars Bijection & Ordinary Generating Function (OGF)',
    problemSpec: 'x₁ + x₂ + x₃ = 5 with xᵢ ∈ ℤ≥₀  ↔  [x⁵] (1 − x)⁻³',
    questionStem:
      'How many non-negative integer solutions (x₁, x₂, x₃) satisfy x₁ + x₂ + x₃ = 5, and what binomial equals [x⁵](1 − x)⁻³?',
    options: [
      { id: 'c53', label: 'C(5, 3) = 10' },
      { id: 'c72', label: 'C(7, 2) = 21' },
      { id: 'p53', label: '3⁵ = 243' },
      { id: 'c42', label: 'C(4, 2) = 6' },
    ],
    correctOptionId: 'c72',
    stepSummaries: [
      'Inspect the equation x₁ + x₂ + x₃ = 5 (5 identical stars ★, 3 buckets separated by 3 − 1 = 2 bars |). Predict the total number of solutions before advancing.',
      'Bijection: Every solution maps uniquely to a 7-slot string of 5 stars (★) and 2 dividers (|). Equivalently, each bucket picks xᵢ ≥ 0 via factor (1 + x + x² + …) = (1 − x)⁻¹.',
      'Multiply 3 independent bucket series: (1 − x)⁻³ = Σ_{k≥0} C(k + 3 − 1, 3 − 1) xᵏ. Choosing which 2 of the 5 + 3 − 1 = 7 slots hold bars gives C(7, 2) = (7 × 6) / 2.',
      'Exact count = 21! Both the Stars-and-Bars bijection C(5 + 3 − 1, 3 − 1) and the OGF coefficient [x⁵](1 − x)⁻³ = C(7, 2) agree on 21.',
    ],
    verdictDetail: 'C(5 + 3 − 1, 3 − 1) = C(7, 2) = 21 solutions (and [x⁵](1 − x)⁻³ = 21).',
  },
  'pigeonhole-hash': {
    id: 'pigeonhole-hash',
    shortLabel: '2. Pigeonhole Collision',
    title: 'Generalized Pigeonhole Principle (PHP) in Hash Tables',
    problemSpec: 'm = 5 distinct keys hashed into N = 4 buckets (B₀..B₃)',
    questionStem:
      'If 5 distinct keys are inserted into 4 hash buckets, what is the guaranteed minimum load of the fullest bucket?',
    options: [
      { id: 'load1', label: 'At least 1 key (collision avoidable)' },
      { id: 'load2', label: 'At least ⌈5/4⌉ = 2 keys (collision forced)' },
      { id: 'load3', label: 'At least 3 keys in one bucket' },
      { id: 'load5', label: 'All 5 keys must collide in B₀' },
    ],
    correctOptionId: 'load2',
    isAnomalyPreset: true,
    stepSummaries: [
      'We insert 5 keys (k₁..k₅) into only 4 buckets (B₀..B₃). Predict whether a hash collision can be avoided or what maximum bucket load is guaranteed.',
      'Try spreading keys as evenly as possible (adversarial load balancing): place k₁→B₀, k₂→B₁, k₃→B₂, k₄→B₃. All 4 buckets now hold 1 key, leaving k₅ unplaced.',
      'Insert k₅ into any bucket (say B₁): bucket B₁ now holds 2 keys! By contradiction, if every bucket held ≤ 1 key, total keys ≤ 4 × 1 = 4 < 5.',
      'Guaranteed collision! By the Generalized Pigeonhole Principle, at least one bucket holds ≥ ⌈5 / 4⌉ = 2 keys—no hash function can be collision-free when |Domain| > |Codomain|.',
    ],
    verdictDetail: 'At least one bucket has ≥ ⌈5/4⌉ = 2 keys (100% collision guaranteed).',
  },
  'derangement-iep': {
    id: 'derangement-iep',
    shortLabel: '3. Derangements (IEP)',
    title: 'Inclusion–Exclusion Principle (IEP) for Derangements D₄',
    problemSpec: 'Permutations σ of {1, 2, 3, 4} with σ(i) ≠ i for all i ∈ {1..4}',
    questionStem:
      'Starting from 4! = 24 total permutations, how many are derangements D₄ (zero fixed points)?',
    options: [
      { id: 'd8', label: 'D₄ = 8' },
      { id: 'd9', label: 'D₄ = 9' },
      { id: 'd12', label: 'D₄ = 12' },
      { id: 'd15', label: 'D₄ = 15 (bad permutations)' },
    ],
    correctOptionId: 'd9',
    stepSummaries: [
      'Let Aᵢ be the set of permutations fixing element i (σ(i) = i). We want |U \\ (A₁ ∪ A₂ ∪ A₃ ∪ A₄)| from |U| = 4! = 24. Predict D₄.',
      'Count single & pair violations: |Aᵢ| = 3! = 6 (4 choices ⇒ 24), while |Aᵢ ∩ Aⱼ| = 2! = 2 (C(4,2) = 6 pairs ⇒ 12). Naive 24 − 24 = 0 over-subtracts permutations fixing ≥ 2 points!',
      'Apply full Inclusion–Exclusion alternating sum: |⋃ Aᵢ| = C(4,1)·3! − C(4,2)·2! + C(4,3)·1! − C(4,4)·0! = 24 − 12 + 4 − 1 = 15 bad permutations.',
      'Derangements D₄ = 24 − 15 = 9! Notice D₄ / 4! = 9 / 24 = 0.375, already close to the asymptotic limit 1/e ≈ 0.36788.',
    ],
    verdictDetail: 'D₄ = 24 − (24 − 12 + 4 − 1) = 9 derangements (D₄/4! = 0.375 ≈ e⁻¹).',
  },
  'catalan-trees': {
    id: 'catalan-trees',
    shortLabel: '4. Catalan Trees C₃',
    title: 'Catalan Generating Function C(x) = 1 + x·C(x)² for Binary Trees',
    problemSpec: 'C₀ = 1, C₁ = 1, C₂ = 2  ⇒  C₃ = C₀C₂ + C₁C₁ + C₂C₀ = (1/4)·C(6, 3)',
    questionStem:
      'How many structurally distinct unlabeled rooted binary trees exist with n = 3 nodes?',
    options: [
      { id: 'c3_3', label: 'C₃ = 3 trees' },
      { id: 'c3_4', label: 'C₃ = 4 trees' },
      { id: 'c3_5', label: 'C₃ = 5 trees' },
      { id: 'c3_6', label: 'C₃ = 6 trees (= 3!)' },
    ],
    correctOptionId: 'c3_5',
    stepSummaries: [
      'A rooted binary tree is either Empty (size 0, count C₀ = 1) or Node(T_L, T_R). For n = 3 nodes, root uses 1 node and splits 2 remaining nodes as (i, 2 − i). Predict C₃.',
      'Decompose by left/right subtree sizes: (0, 2) gives C₀·C₂ = 1×2 trees; (1, 1) gives C₁·C₁ = 1×1 tree; (2, 0) gives C₂·C₀ = 2×1 trees.',
      'Observe the OGF convolution C(x) = 1 + x·C(x)²: the [x³] coefficient extracts C₀C₂ + C₁C₁ + C₂C₀ = 2 + 1 + 2 = 5, matching closed form (1/(3+1))·C(6, 3) = 20 / 4.',
      'Exact count C₃ = 5 distinct binary trees! The same Catalan sequence counts 3 pairs of balanced parentheses and stack-sortable permutations of 3 items.',
    ],
    verdictDetail: 'C₃ = C₀C₂ + C₁C₁ + C₂C₀ = 2 + 1 + 2 = 5 trees = (1/4)·C(6, 3).',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Structure / Model',
  '3. Algebraic Trace',
  '4. Exact Count & Verdict',
] as const;

function StarsAndBarsSvg({ step }: { step: number }) {
  const showBijection = step >= 1;
  const showFormula = step >= 2;
  const showResult = step >= 3;

  const sampleSlots = [
    { ch: '★', kind: 'star' },
    { ch: '★', kind: 'star' },
    { ch: '|', kind: 'bar' },
    { ch: '★', kind: 'star' },
    { ch: '★', kind: 'star' },
    { ch: '★', kind: 'star' },
    { ch: '|', kind: 'bar' },
  ];

  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Stars and Bars bijection mapping x1 + x2 + x3 = 5 to 7 slots with 5 stars and 2 bars"
    >
      <rect x="8" y="8" width="804" height="212" rx="10" fill="var(--bg-stage)" stroke="var(--border)" strokeWidth="1.2" />

      {/* Top row: 7 slots */}
      <text x="26" y="34" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Example Witness: (x₁, x₂, x₃) = (2, 3, 0) ↔ 7 binary/slot positions (5 ★ + 2 |)
      </text>

      {sampleSlots.map((slot, idx) => {
        const x = 36 + idx * 72;
        const isBar = slot.kind === 'bar';
        const fill = !showBijection
          ? 'var(--bg-elevated)'
          : isBar
          ? 'var(--purple-soft)'
          : 'var(--accent-soft)';
        const stroke = !showBijection
          ? 'var(--border-strong)'
          : isBar
          ? 'var(--purple)'
          : 'var(--accent)';
        return (
          <g key={idx} className="cgf-anim-target">
            <rect x={x} y="48" width="58" height="52" rx="8" fill={fill} stroke={stroke} strokeWidth="1.7" />
            <text
              x={x + 29}
              y="78"
              textAnchor="middle"
              fontSize="20"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isBar ? 'var(--purple)' : 'var(--accent)'}
            >
              {slot.ch}
            </text>
            <text x={x + 29} y="114" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              pos {idx + 1}
            </text>
          </g>
        );
      })}

      {/* Right summary card */}
      <rect
        x="556"
        y="48"
        width="238"
        height="76"
        rx="8"
        fill={showResult ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
        stroke={showResult ? 'var(--ok)' : 'var(--border-strong)'}
        strokeWidth="1.6"
      />
      <text x="675" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {showResult ? 'Total Solutions = 21 ✓' : 'Predict Total Count = ?'}
      </text>
      <text x="675" y="92" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {showFormula ? 'C(5 + 3 − 1, 3 − 1) = C(7, 2)' : '5 stars (★) + 2 bars (|)'}
      </text>
      <text x="675" y="110" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill={showResult ? 'var(--ok)' : 'var(--text-muted)'}>
        {showResult ? '(7 × 6) / 2 = 21' : 'Advance steps to reveal'}
      </text>

      {/* Bottom row: OGF expansion */}
      <rect
        x="26"
        y="134"
        width="768"
        height="72"
        rx="8"
        fill="var(--bg-elevated)"
        stroke={showFormula ? 'var(--teal)' : 'var(--border-strong)'}
        strokeWidth="1.5"
      />
      <text x="42" y="156" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        {showBijection
          ? 'OGF Equivalence: A(x) = (1 + x + x² + …) · (1 + x + x² + …) · (1 + x + x² + …) = (1 − x)⁻³'
          : 'Bucket Constraints: x₁ ≥ 0, x₂ ≥ 0, x₃ ≥ 0 with x₁ + x₂ + x₃ = 5'}
      </text>
      <text x="42" y="177" fontSize="10.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {showFormula
          ? 'Negative Binomial Series: (1 − x)⁻³ = Σ_{k≥0} C(k + 2, 2) xᵏ = 1 + 3x + 6x² + 10x³ + 15x⁴ + 21x⁵ + …'
          : 'Each slot choice sets bucket counts: x₁ before 1st |, x₂ between bars, x₃ after 2nd |.'}
      </text>
      <text x="42" y="196" fontSize="10" fontFamily="var(--font-mono)" fill={showResult ? 'var(--ok)' : 'var(--text-muted)'}>
        {showResult
          ? 'Coefficient [x⁵](1 − x)⁻³ = C(5 + 2, 2) = 21 matches Stars-and-Bars exactly.'
          : 'Step 3 reveals the formal power series expansion up to x⁵.'}
      </text>
    </svg>
  );
}

function PigeonholeHashSvg({ step }: { step: number }) {
  const showFirst4 = step >= 1;
  const show5th = step >= 2;
  const showVerdict = step >= 3;

  const buckets = [
    { id: 'B₀', keys: showFirst4 ? ['k₁'] : [], fault: false },
    { id: 'B₁', keys: show5th ? ['k₂', 'k₅'] : showFirst4 ? ['k₂'] : [], fault: show5th },
    { id: 'B₂', keys: showFirst4 ? ['k₃'] : [], fault: false },
    { id: 'B₃', keys: showFirst4 ? ['k₄'] : [], fault: false },
  ];

  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Pigeonhole Principle mapping 5 distinct keys into 4 hash buckets forcing at least one collision"
    >
      <rect x="8" y="8" width="804" height="212" rx="10" fill="var(--bg-stage)" stroke="var(--border)" strokeWidth="1.2" />

      {/* Left: Keys */}
      <text x="28" y="34" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Pigeons: m = 5 Keys
      </text>
      {['k₁', 'k₂', 'k₃', 'k₄', 'k₅'].map((k, idx) => {
        const y = 48 + idx * 32;
        const isFifth = idx === 4;
        const placed = isFifth ? show5th : showFirst4;
        return (
          <g key={k} className="cgf-anim-target">
            <rect
              x="28"
              y={y}
              width="124"
              height="24"
              rx="6"
              fill={isFifth && show5th ? 'var(--danger-soft)' : placed ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
              stroke={isFifth && show5th ? 'var(--danger)' : placed ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth="1.5"
            />
            <text x="90" y={y + 16} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {k} {isFifth && !show5th ? '(unplaced)' : ''}
            </text>
          </g>
        );
      })}

      {/* Center arrows */}
      {showFirst4 &&
        [0, 1, 2, 3].map((idx) => (
          <line
            key={idx}
            x1="154"
            y1={60 + idx * 32}
            x2="246"
            y2={68 + idx * 38}
            stroke="var(--accent)"
            strokeWidth="1.6"
            strokeDasharray="4 2"
          />
        ))}
      {show5th && (
        <line x1="154" y1={188} x2="246" y2={108} stroke="var(--danger)" strokeWidth="2.2" />
      )}

      {/* Right: 4 Hash Buckets */}
      <text x="252" y="34" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Pigeonholes: N = 4 Hash Buckets
      </text>
      {buckets.map((b, idx) => {
        const y = 48 + idx * 38;
        return (
          <g key={b.id} className="cgf-anim-target">
            <rect
              x="252"
              y={y}
              width="280"
              height="30"
              rx="7"
              fill={b.fault ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
              stroke={b.fault ? 'var(--danger)' : showFirst4 ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth={b.fault ? 2 : 1.5}
            />
            <text x="268" y={y + 19} fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {b.id}:
            </text>
            <text
              x="306"
              y={y + 19}
              fontSize="10.5"
              fontWeight="600"
              fontFamily="var(--font-mono)"
              fill={b.fault ? 'var(--danger)' : 'var(--text-secondary)'}
            >
              {b.keys.length === 0 ? '[ empty ]' : `[ ${b.keys.join(', ')} ]`}
            </text>
            {b.fault && (
              <text x="518" y={y + 19} textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                COLLISION (load 2)
              </text>
            )}
          </g>
        );
      })}

      {/* Summary box */}
      <rect
        x="556"
        y="48"
        width="238"
        height="146"
        rx="8"
        fill={showVerdict ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
        stroke={showVerdict ? 'var(--warn)' : 'var(--border-strong)'}
        strokeWidth="1.6"
      />
      <text x="675" y="76" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {showVerdict ? 'PHP Bound: ⌈5 / 4⌉ = 2' : 'Capacity Check'}
      </text>
      <text x="675" y="102" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {showFirst4 ? 'Max 1 per bucket ⇒ 4 × 1 = 4' : '4 buckets available'}
      </text>
      <text x="675" y="124" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        {show5th ? '5th key forces load ≥ 2!' : '5th key still waiting'}
      </text>
      <text x="675" y="156" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--warn)' : 'var(--text-muted)'}>
        {showVerdict ? 'Same law blocks lossless' : 'No injection from'}
      </text>
      <text x="675" y="172" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--warn)' : 'var(--text-muted)'}>
        {showVerdict ? 'compression of all L-bit files' : '5-set into 4-set!'}
      </text>
    </svg>
  );
}

function DerangementIepSvg({ step }: { step: number }) {
  const showTerms = step >= 1;
  const showSum = step >= 2;
  const showVerdict = step >= 3;

  const terms = [
    { k: 'k = 0', label: 'All 4!', sign: '+', val: '24', desc: 'C(4,0) · 4!', tone: 'accent' as const },
    { k: 'k = 1', label: '≥ 1 fixed', sign: '−', val: '24', desc: 'C(4,1) · 3!', tone: 'danger' as const },
    { k: 'k = 2', label: '≥ 2 fixed', sign: '+', val: '12', desc: 'C(4,2) · 2!', tone: 'ok' as const },
    { k: 'k = 3', label: '≥ 3 fixed', sign: '−', val: '4', desc: 'C(4,3) · 1!', tone: 'danger' as const },
    { k: 'k = 4', label: 'All 4 fixed', sign: '+', val: '1', desc: 'C(4,4) · 0!', tone: 'ok' as const },
  ];

  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Inclusion Exclusion Principle alternating sum computing 9 derangements of 4 elements"
    >
      <rect x="8" y="8" width="804" height="212" rx="10" fill="var(--bg-stage)" stroke="var(--border)" strokeWidth="1.2" />

      <text x="26" y="34" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        D₄ = 4! − |A₁ ∪ A₂ ∪ A₃ ∪ A₄| = Σ_{'{k=0..4}'} (−1)ᵏ C(4, k) (4 − k)!
      </text>

      {terms.map((t, idx) => {
        const x = 24 + idx * 156;
        const visible = idx === 0 || (idx <= 2 && showTerms) || (idx >= 3 && showSum);
        const fill = !visible
          ? 'var(--bg-elevated)'
          : t.tone === 'ok'
          ? 'var(--ok-soft)'
          : t.tone === 'danger'
          ? 'var(--danger-soft)'
          : 'var(--accent-soft)';
        const stroke = !visible
          ? 'var(--border-strong)'
          : t.tone === 'ok'
          ? 'var(--ok)'
          : t.tone === 'danger'
          ? 'var(--danger)'
          : 'var(--accent)';
        return (
          <g key={t.k} className="cgf-anim-target">
            <rect x={x} y="50" width="144" height="84" rx="8" fill={fill} stroke={stroke} strokeWidth="1.6" />
            <text x={x + 72} y="70" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {t.k} ({t.label})
            </text>
            <text x={x + 72} y="96" textAnchor="middle" fontSize="16" fontWeight="700" fontFamily="var(--font-mono)" fill={visible ? stroke : 'var(--text-faint)'}>
              {visible ? `${t.sign} ${t.val}` : '?'}
            </text>
            <text x={x + 72} y="119" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {visible ? t.desc : 'reveal in Step 2–3'}
            </text>
          </g>
        );
      })}

      {/* Bottom computation bar */}
      <rect
        x="24"
        y="150"
        width="770"
        height="54"
        rx="8"
        fill={showVerdict ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
        stroke={showVerdict ? 'var(--ok)' : 'var(--border-strong)'}
        strokeWidth="1.6"
      />
      <text x="409" y="173" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {showSum
          ? 'Alternating Sum: 24 − 24 + 12 − 4 + 1 = 9  (Bad permutations = 24 − 12 + 4 − 1 = 15)'
          : showTerms
          ? 'Partial Sum after k=2: 24 − 24 + 12 = 12 (missing k=3 and k=4 correction terms!)'
          : 'Total universe |U| = 4! = 24 permutations. Predict D₄ before revealing IEP alternating terms.'}
      </text>
      <text x="409" y="193" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
        {showVerdict
          ? 'D₄ = 9 derangements (e.g. (2,1,4,3), (2,3,4,1), ...); D₄ / 4! = 0.375 ≈ 1/e = 0.3679'
          : 'Each element with m ≥ 1 fixed points cancels via Σ_{j=0..m} (−1)ʲ C(m, j) = (1 − 1)ᵐ = 0.'}
      </text>
    </svg>
  );
}

function CatalanTreesSvg({ step }: { step: number }) {
  const showSplit = step >= 1;
  const showSum = step >= 2;
  const showAll5 = step >= 3;

  // Mini tree drawings for the 5 Catalan trees of size n = 3
  const miniTrees: { label: string; split: string; nodes: [number, number][]; edges: [number, number, number, number][] }[] = [
    {
      label: 'T₁ (0, 2)',
      split: 'C₀·C₂',
      nodes: [
        [0, 0],
        [14, 18],
        [28, 36],
      ],
      edges: [
        [0, 0, 14, 18],
        [14, 18, 28, 36],
      ],
    },
    {
      label: 'T₂ (0, 2)',
      split: 'C₀·C₂',
      nodes: [
        [0, 0],
        [16, 18],
        [4, 36],
      ],
      edges: [
        [0, 0, 16, 18],
        [16, 18, 4, 36],
      ],
    },
    {
      label: 'T₃ (1, 1)',
      split: 'C₁·C₁',
      nodes: [
        [14, 0],
        [0, 18],
        [28, 18],
      ],
      edges: [
        [14, 0, 0, 18],
        [14, 0, 28, 18],
      ],
    },
    {
      label: 'T₄ (2, 0)',
      split: 'C₂·C₀',
      nodes: [
        [28, 0],
        [14, 18],
        [0, 36],
      ],
      edges: [
        [28, 0, 14, 18],
        [14, 18, 0, 36],
      ],
    },
    {
      label: 'T₅ (2, 0)',
      split: 'C₂·C₀',
      nodes: [
        [26, 0],
        [10, 18],
        [22, 36],
      ],
      edges: [
        [26, 0, 10, 18],
        [10, 18, 22, 36],
      ],
    },
  ];

  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Catalan decomposition of binary trees with 3 nodes into 5 distinct structures"
    >
      <rect x="8" y="8" width="804" height="212" rx="10" fill="var(--bg-stage)" stroke="var(--border)" strokeWidth="1.2" />

      <text x="26" y="34" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Symbolic OGF: C(x) = 1 + x·C(x)²  ⇒  [x³]C(x) = C₀C₂ + C₁C₁ + C₂C₀
      </text>

      {miniTrees.map((t, idx) => {
        const x = 24 + idx * 156;
        const revealed = showAll5 || (showSplit && (idx === 0 || idx === 2 || idx === 3));
        return (
          <g key={t.label} className="cgf-anim-target">
            <rect
              x={x}
              y="48"
              width="144"
              height="94"
              rx="8"
              fill={revealed ? 'var(--bg-elevated)' : 'var(--bg-subtle)'}
              stroke={revealed ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth="1.5"
            />
            <text x={x + 72} y="65" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {revealed ? t.label : `Slot #${idx + 1}`}
            </text>
            {revealed ? (
              <g transform={`translate(${x + 56}, 76)`}>
                {t.edges.map(([x1, y1, x2, y2], eIdx) => (
                  <line key={eIdx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--accent)" strokeWidth="2" />
                ))}
                {t.nodes.map(([nx, ny], nIdx) => (
                  <circle key={nIdx} cx={nx} cy={ny} r="5.5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
                ))}
              </g>
            ) : (
              <text x={x + 72} y="102" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                ?
              </text>
            )}
            <text x={x + 72} y="134" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {revealed ? t.split : 'Step 2–4'}
            </text>
          </g>
        );
      })}

      <rect
        x="24"
        y="156"
        width="770"
        height="48"
        rx="8"
        fill={showAll5 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
        stroke={showAll5 ? 'var(--ok)' : 'var(--border-strong)'}
        strokeWidth="1.5"
      />
      <text x="409" y="177" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {showSum
          ? 'Convolution: C₀C₂ (2) + C₁C₁ (1) + C₂C₀ (2) = 5  |  Closed Form: (1/(3+1))·C(6, 3) = 20 / 4 = 5'
          : showSplit
          ? 'Root holds 1 node; remaining 2 nodes split across (T_L, T_R) as (0,2), (1,1), or (2,0).'
          : 'Given C₀ = 1, C₁ = 1, C₂ = 2, predict C₃ before revealing the convolution.'}
      </text>
      <text x="409" y="195" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill={showAll5 ? 'var(--ok)' : 'var(--text-muted)'}>
        {showAll5
          ? 'C₃ = 5 distinct binary trees = 5 balanced 3-pair parentheses: ((())), (()()), (())(), ()(()), ()()()'
          : 'Quadratic solution: C(x) = (1 − √(1 − 4x)) / (2x)'}
      </text>
    </svg>
  );
}

export function CombinatoricsGenFuncLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('stars-and-bars');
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
        '.cgf-anim-target',
        { opacity: 0.6, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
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
      title="Interactive Combinatorics & Generating Functions Lab"
      badge="Predict · Trace · Verify"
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
            title="Reset to Step 1 and clear prediction"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', minWidth: 0 }}>
        {/* Quick plain-English symbol key */}
        <div
          style={{
            fontSize: '0.73rem',
            color: 'var(--text-muted)',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: '0.35rem 0.65rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.35rem 0.85rem',
          }}
        >
          <span><strong>POE:</strong> Predict–Observe–Explain</span>
          <span><strong>C(n,k):</strong> n choose k</span>
          <span><strong>[xⁿ]:</strong> coeff. of xⁿ</span>
          <span><strong>⌈x⌉:</strong> round up</span>
          <span><strong>PHP:</strong> Pigeonhole Principle</span>
          <span><strong>IEP:</strong> Inclusion–Exclusion</span>
          <span><strong>OGF:</strong> Ordinary Generating Function</span>
          <span><strong>σ(i):</strong> slot i maps to</span>
        </div>
        {/* Preset Selector */}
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

        {/* Step Pills */}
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

        {/* Prediction Question Stem directly ABOVE Predict: buttons */}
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

        {/* Visualization Canvas */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          {presetId === 'stars-and-bars' && <StarsAndBarsSvg step={step} />}
          {presetId === 'pigeonhole-hash' && <PigeonholeHashSvg step={step} />}
          {presetId === 'derangement-iep' && <DerangementIepSvg step={step} />}
          {presetId === 'catalan-trees' && <CatalanTreesSvg step={step} />}
        </div>

        {/* Step Explanation & Verdict */}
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
