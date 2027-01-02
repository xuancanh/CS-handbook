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

type PresetId =
  | 'stride-interchange'
  | 'illegal-interchange'
  | 'wavefront-skew'
  | 'tiling-blocking';

type Tone = 'neutral' | 'accent' | 'ok' | 'warn' | 'danger' | 'purple';

interface PredictionOption {
  id: string;
  label: string;
}

interface CellVis {
  i: number;
  j: number;
  order?: string;
  tone: Tone;
}

interface DepArrowVis {
  fromI: number;
  fromJ: number;
  toI: number;
  toJ: number;
  label: string;
  tone: 'ok' | 'warn' | 'danger' | 'accent';
}

interface MetricRow {
  key: string;
  value: string;
  tone?: Tone;
}

interface StepSnapshot {
  ruleBadge: string;
  gridTitle: string;
  rowLabel: string;
  colLabel: string;
  rowTicks?: string[];
  colTicks?: string[];
  cells: CellVis[];
  arrows: DepArrowVis[];
  rightTitle: string;
  rows: MetricRow[];
  codeLines: string[];
  summary: string;
  bannerTone?: 'normal' | 'ok' | 'warn';
}

interface LoopPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  specLine: string;
  question: string;
  options: PredictionOption[];
  correctOptionId: string;
  steps: [StepSnapshot, StepSnapshot, StepSnapshot, StepSnapshot];
  verdict: string;
}

const STEP_LABELS = ['0. Predict', '1. Analyze Space', '2. Apply Transform', '3. Verify Legality & Perf'];

function build4x4Grid(
  fn: (i: number, j: number) => { order?: string; tone: Tone },
): CellVis[] {
  const out: CellVis[] = [];
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      out.push({ i, j, ...fn(i, j) });
    }
  }
  return out;
}

const PRESETS: Record<PresetId, LoopPreset> = {
  'stride-interchange': {
    id: 'stride-interchange',
    shortLabel: '1. Stride-N & Interchange',
    title: 'Row-Major Cache Stride & Unimodular Interchange',
    specLine: 'sum += A[j][i]  |  U = [[0, 1], [1, 0]]  (det = -1)',
    question:
      'In row-major C layout (1 row = 1 cache line), `for i: for j: sum += A[j][i]` reads column-by-column. What does swapping loops via U=[[0,1],[1,0]] change?',
    options: [
      { id: 'stride-1-legal', label: 'Legal (no RAW dep) & drops cache misses from 16 to 4 (stride-1)' },
      { id: 'illegal-det', label: 'Illegal because det(U) = -1 violates lexicographic order' },
      { id: 'same-misses', label: 'Legal, but cache misses stay at 16 because total elements = 16' },
    ],
    correctOptionId: 'stride-1-legal',
    steps: [
      {
        ruleBadge: 'Step 0 · Column walk on row-major array — predict swap impact',
        gridTitle: 'MEMORY LAYOUT A[row][col] (1 ROW = 1 CACHE LINE)',
        rowLabel: 'row',
        colLabel: 'col',
        cells: build4x4Grid((r, c) => ({
          order: `${c * 4 + r + 1}`,
          tone: c === 0 ? 'danger' : 'neutral',
        })),
        arrows: [
          { fromI: 0, fromJ: 0, toI: 1, toJ: 0, label: '+N', tone: 'danger' },
          { fromI: 1, fromJ: 0, toI: 2, toJ: 0, label: '+N', tone: 'danger' },
          { fromI: 2, fromJ: 0, toI: 3, toJ: 0, label: '+N', tone: 'danger' },
        ],
        rightTitle: 'DEPENDENCE & CACHE PROFILE (BEFORE)',
        rows: [
          { key: 'Access Addr', value: '&A[j][i] = base + (j*N + i)*4B', tone: 'warn' },
          { key: 'Inner Stride', value: 'N * 4B (jumps cache line each iter)', tone: 'danger' },
          { key: 'RAW / WAR / WAW', value: 'None on A (read-only); sum commutes' },
          { key: 'Predict', value: 'Is U=[[0,1],[1,0]] legal & faster?' },
        ],
        codeLines: [
          'for (int i = 0; i < N; i++)       // outer: col',
          '  for (int j = 0; j < N; j++)     // inner: row',
          '    sum += A[j][i];               // stride = N!',
        ],
        summary:
          'Predict first! In the 4x4 grid, numbers 1..4 visit column 0 across 4 separate cache lines. What happens when we interchange i and j?',
      },
      {
        ruleBadge: 'Step 1 · Compute Dependence Set D & Unimodular Validity',
        gridTitle: 'ITERATION SPACE (i, j) ∈ [0..3]^2 — NO ARRAY DEP',
        rowLabel: 'i',
        colLabel: 'j',
        cells: build4x4Grid((i, j) => ({
          order: `(${i},${j})`,
          tone: i === 0 ? 'accent' : 'neutral',
        })),
        arrows: [],
        rightTitle: 'UNIMODULAR LEGALITY CHECK',
        rows: [
          { key: 'Dependences D', value: 'D_array = ∅ (A is never written)', tone: 'ok' },
          { key: 'Reduction sum', value: 'Associative fp-fast / integer add', tone: 'ok' },
          { key: 'Transform U', value: '[[0, 1], [1, 0]], |det(U)| = 1', tone: 'accent' },
          { key: 'Condition ∀d∈D', value: 'Ud ≻ 0 holds vacuously (D = ∅)', tone: 'ok' },
        ],
        codeLines: [
          '// Iteration map: (i\', j\')^T = U * (i, j)^T = (j, i)^T',
          '// U = [0 1; 1 0] -> det(U) = -1, |det(U)| = 1 (unimodular)',
          '// Because A is read-only, no RAW/WAR/WAW blocks permutation.',
        ],
        summary:
          'Unimodular legality requires |det(U)| = 1 (a bijection on Z^2) and U*d ≻ 0 for every loop-carried dependence d. Here D = ∅ on A, so interchange is valid!',
      },
      {
        ruleBadge: 'Step 2 · Swap U = [[0,1],[1,0]]: Inner Loop Walks Row-Wise',
        gridTitle: 'TRANSFORMED WALK ON MEMORY A[j\'][i\'] (STRIDE-1)',
        rowLabel: 'i\'=j',
        colLabel: 'j\'=i',
        cells: build4x4Grid((r, c) => ({
          order: `${r * 4 + c + 1}`,
          tone: r === 0 ? 'ok' : 'accent',
        })),
        arrows: [
          { fromI: 0, fromJ: 0, toI: 0, toJ: 1, label: '+1', tone: 'ok' },
          { fromI: 0, fromJ: 1, toI: 0, toJ: 2, label: '+1', tone: 'ok' },
          { fromI: 0, fromJ: 2, toI: 0, toJ: 3, label: '+1', tone: 'ok' },
        ],
        rightTitle: 'TRANSFORMED ACCESS & HARDWARE STREAM',
        rows: [
          { key: 'New Loop Order', value: 'for j (row) -> for i (col)', tone: 'ok' },
          { key: 'Inner Stride', value: '+1 element (+4B contiguous)', tone: 'ok' },
          { key: 'L1 Line Reuse', value: '1 miss loads 4 elems (16 in 64B line)', tone: 'ok' },
          { key: 'SIMD Vectorize', value: 'Contiguous vmovups + vpaddd unlocked!', tone: 'purple' },
        ],
        codeLines: [
          'for (int j = 0; j < N; j++)       // outer: row',
          '  for (int i = 0; i < N; i++)     // inner: col',
          '    sum += A[j][i];               // stride = 1!',
        ],
        summary:
          'Swapping i and j aligns the inner loop with row-major layout: access order 1, 2, 3, 4 hits the exact same cache line and lets hardware prefetch + SIMD vectorize.',
      },
      {
        ruleBadge: 'Step 3 · Verify Cache Miss Reduction & Vectorization Unlock',
        gridTitle: 'OUTCOME: 4 CACHE MISSES TOTAL (4x REDUCTION IN 4x4)',
        rowLabel: 'row',
        colLabel: 'col',
        cells: build4x4Grid((_r, c) => ({
          order: c === 0 ? 'MISS' : 'HIT',
          tone: c === 0 ? 'warn' : 'ok',
        })),
        arrows: [],
        rightTitle: 'FINAL PERFORMANCE VERIFICATION',
        rows: [
          { key: 'Before (Col)', value: '16 cold/conflict misses (100% miss)', tone: 'danger' },
          { key: 'After (Row)', value: '4 cold misses + 12 L1 hits (75% hit)', tone: 'ok' },
          { key: '64B L1 (float)', value: '16 floats/line -> up to 16x fewer misses', tone: 'ok' },
          { key: 'Legality', value: 'Unimodular |det|=1, zero deps violated', tone: 'ok' },
        ],
        codeLines: [
          '// clang -O3 -Rpass=loop-vectorize:',
          '// remark: vectorized loop (width: 8, interleaved count: 2)',
          '// Inner loop is now unit-stride (SCEV {base, +, 4}<inner>)',
        ],
        summary:
          'With unit stride, misses drop from 16 to 4 in this 4x4 model (up to 16x on 64B cache lines with 4B floats) and LLVM LoopVectorize packs contiguous loads into SIMD lanes.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Interchange U=[[0,1],[1,0]] is legal (D=∅) and turns stride-N thrashing into stride-1 L1 hits + SIMD.',
  },

  'illegal-interchange': {
    id: 'illegal-interchange',
    shortLabel: '2. RAW & Illegal Interchange',
    title: 'Loop-Carried RAW Dependence & Broken Interchange',
    specLine: 'A[i][j] = A[i-1][j+1] + 1  |  d = (1, -1)  |  dir = (<, >)',
    question:
      'Loop computes A[i][j] = A[i-1][j+1] + 1, creating distance d = (1, -1). What happens if you apply Loop Interchange U = [[0, 1], [1, 0]]?',
    options: [
      { id: 'breaks-raw', label: 'ILLEGAL: U*d = (-1, 1) ≺ 0 (dir (>, <)) — reads stale A[i-1][j+1]' },
      { id: 'turns-war', label: 'Legal: negative second component turns RAW into harmless WAR' },
      { id: 'legal-unimodular', label: 'Legal because |det(U)| = 1 always preserves array dependences' },
    ],
    correctOptionId: 'breaks-raw',
    steps: [
      {
        ruleBadge: 'Step 0 · Inspect (i, j) space — predict legality of swap',
        gridTitle: 'ORIGINAL EXECUTION ORDER: ROW i THEN COL j',
        rowLabel: 'i',
        colLabel: 'j',
        cells: build4x4Grid((i, j) => ({
          order: i >= 1 && j <= 2 ? `${i},${j}` : 'init',
          tone: i === 2 && j === 1 ? 'accent' : i === 1 && j === 2 ? 'warn' : 'neutral',
        })),
        arrows: [
          { fromI: 1, fromJ: 2, toI: 2, toJ: 1, label: 'RAW', tone: 'warn' },
        ],
        rightTitle: 'ARRAY ACCESS PAIR ANALYSIS',
        rows: [
          { key: 'Write W(i, j)', value: 'A[i][j]  (e.g. W(2, 1) writes A[2][1])', tone: 'accent' },
          { key: 'Read R(i\', j\')', value: 'A[i\'-1][j\'+1] (R(2,1) reads A[1][2])', tone: 'warn' },
          { key: 'Same Element', value: 'W(1, 2) -> R(2, 1) both touch A[1][2]', tone: 'warn' },
          { key: 'Predict', value: 'What is U * d for U = [[0,1],[1,0]]?' },
        ],
        codeLines: [
          'for (int i = 1; i < 4; i++)',
          '  for (int j = 0; j < 3; j++)',
          '    A[i][j] = A[i - 1][j + 1] + 1; // W(1,2) before R(2,1)',
        ],
        summary:
          'Predict first! Iteration (1, 2) writes A[1][2], then iteration (2, 1) reads A[1][2]. What does swapping i and j do to their execution order?',
      },
      {
        ruleBadge: 'Step 1 · Extract Distance Vector d = (1, -1) & Direction (<, >)',
        gridTitle: 'DEPENDENCE VECTOR d = (2,1) - (1,2) = (+1, -1)',
        rowLabel: 'i',
        colLabel: 'j',
        cells: build4x4Grid((i, j) => ({
          order: i === 1 && j === 2 ? 'SRC' : i === 2 && j === 1 ? 'SINK' : `${i},${j}`,
          tone: i === 1 && j === 2 ? 'ok' : i === 2 && j === 1 ? 'accent' : 'neutral',
        })),
        arrows: [
          { fromI: 1, fromJ: 2, toI: 2, toJ: 1, label: '(1,-1)', tone: 'accent' },
        ],
        rightTitle: 'DISTANCE & DIRECTION VECTORS',
        rows: [
          { key: 'Distance d', value: '(i_sink - i_src, j_sink - j_src) = (1, -1)', tone: 'accent' },
          { key: 'Direction δ', value: '(<, >) since d_1 = +1 > 0, d_2 = -1 < 0', tone: 'warn' },
          { key: 'Lex Order', value: '(1, 2) ≺ (2, 1) because first diff > 0', tone: 'ok' },
          { key: 'Dep Type', value: 'True (RAW) loop-carried dependence', tone: 'accent' },
        ],
        codeLines: [
          'Source (write): (i_s, j_s) = (1, 2) -> writes A[1][2]',
          'Sink   (read):  (i_t, j_t) = (2, 1) -> reads  A[1][2]',
          'd = (2 - 1, 1 - 2) = (+1, -1) ≻ (0, 0)  [VALID ORIGINAL ORDER]',
        ],
        summary:
          'Because the first non-zero entry of d = (1, -1) is +1 > 0, the original loop executes W(1, 2) before R(2, 1). Notice the negative -1 in the j component!',
      },
      {
        ruleBadge: 'Step 2 · Swap U = [[0,1],[1,0]] -> d\' = (-1, +1) (VIOLATION)',
        gridTitle: 'AFTER SWAP (j OUTER): CONSUMER RUNS FIRST!',
        rowLabel: 'j\'=j',
        colLabel: 'i\'=i',
        cells: build4x4Grid((j, i) => ({
          order: j === 1 && i === 2 ? 'R:1st' : j === 2 && i === 1 ? 'W:2nd' : `${j},${i}`,
          tone: j === 1 && i === 2 ? 'danger' : j === 2 && i === 1 ? 'warn' : 'neutral',
        })),
        arrows: [
          { fromI: 2, fromJ: 1, toI: 1, toJ: 2, label: '(-1,1)', tone: 'danger' },
        ],
        rightTitle: 'VIOLATED LEXICOGRAPHIC INVARIANT',
        rows: [
          { key: 'U * d', value: '[[0,1],[1,0]] * (1, -1)^T = (-1, +1)^T', tone: 'danger' },
          { key: 'New Dir δ\'', value: '(>, <) — first non-zero entry is < 0!', tone: 'danger' },
          { key: 'Run Order', value: 'j=1: (i=2,j=1) runs BEFORE j=2: (i=1,j=2)', tone: 'danger' },
          { key: 'Bug', value: 'Reads stale A[1][2] before W:2nd writes', tone: 'danger' },
        ],
        codeLines: [
          'for (int j = 0; j < 3; j++)       // j=1 runs BEFORE j=2!',
          '  for (int i = 1; i < 4; i++)',
          '    A[i][j] = A[i - 1][j + 1] + 1; // BUG: reads stale A[1][2]!',
        ],
        summary:
          'Swapping rows and columns transforms d = (1, -1) into (-1, +1). The arrow points backward in time from W:2nd (at j=2, i=1) to R:1st (at j=1, i=2)—reading stale data!',
      },
      {
        ruleBadge: 'Step 3 · Compiler Rejects Interchange — Must Skew First!',
        gridTitle: 'INTERCHANGE REJECTED: U*d ≻ 0 FAILS ON (<, >)',
        rowLabel: 'i',
        colLabel: 'j',
        cells: build4x4Grid((i, j) => ({
          order: i === 1 && j === 2 ? 'W' : i === 2 && j === 1 ? 'R!' : '·',
          tone: i === 1 && j === 2 ? 'ok' : i === 2 && j === 1 ? 'danger' : 'neutral',
        })),
        arrows: [
          { fromI: 1, fromJ: 2, toI: 2, toJ: 1, label: 'BLOCKED', tone: 'danger' },
        ],
        rightTitle: 'SOUNDNESS RULE SUMMARY',
        rows: [
          { key: 'Invariant', value: 'Interchange legal iff no dir is (<, >)', tone: 'ok' },
          { key: 'Why Rejected', value: '(<, >) flips to (>, <) ≺ (0, 0)', tone: 'danger' },
          { key: 'Fix (Next Lab)', value: 'Skew U=[[1,0],[1,1]] maps (1,-1)->(1,0)', tone: 'purple' },
          { key: 'Verifier', value: 'DependenceAnalysis blocks unsafe swap', tone: 'ok' },
        ],
        codeLines: [
          '// Theorem: Interchange of loops k, k+1 is legal iff',
          '// no dependence vector has (<, >) at positions (k, k+1).',
          '// Remediate via Loop Skewing (see Preset 3)!',
        ],
        summary:
          'Fundamental dependence theorem: swapping two loops is legal if and only if no dependence has direction (<, >). To unlock parallelism or interchange, skew first!',
        bannerTone: 'warn',
      },
    ],
    verdict: 'Interchange on d=(1,-1) yields U*d=(-1,1) ≺ 0 (direction (>, <)), breaking the RAW dependence.',
  },

  'wavefront-skew': {
    id: 'wavefront-skew',
    shortLabel: '3. Skewing & Parallelism',
    title: 'Loop Skewing: Turning Diagonal Chains into SIMD & Threads',
    specLine: 'A[i][j] = A[i-1][j+1] + 1  |  U = [[1, 0], [1, 1]]  (det = +1)',
    question:
      'For A[i][j] = A[i-1][j+1] + 1 with RAW distance d = (1, -1), what does unimodular skewing U = [[1, 0], [1, 1]] (i\' = i, j\' = i + j) produce?',
    options: [
      { id: 'skew-par', label: 'U*d = (1, 0), dir (<, =): inner j\' is SIMD-parallel & swappable!' },
      { id: 'skew-breaks', label: 'U*d = (1, 2): makes dependence worse and blocks vectorization' },
      { id: 'skew-det', label: 'Illegal because det(U) = 2 creates integer holes in the lattice' },
    ],
    correctOptionId: 'skew-par',
    steps: [
      {
        ruleBadge: 'Step 0 · Diagonal RAW chains d=(1,-1) prevent direct loop swap',
        gridTitle: 'ORIGINAL (i, j): CHAINS LIE ON c = i + j',
        rowLabel: 'i',
        colLabel: 'j',
        cells: build4x4Grid((i, j) => {
          const valid = i >= 1 && i <= 3 && j >= 0 && j <= 2;
          return {
            order: valid ? `c=${i + j}` : '·',
            tone: !valid ? 'neutral' : i + j === 3 ? 'purple' : i + j === 2 ? 'accent' : 'ok',
          };
        }),
        arrows: [
          { fromI: 1, fromJ: 2, toI: 2, toJ: 1, label: '(1,-1)', tone: 'warn' },
          { fromI: 2, fromJ: 1, toI: 3, toJ: 0, label: '(1,-1)', tone: 'warn' },
        ],
        rightTitle: 'ORIGINAL DEPENDENCE PROFILE',
        rows: [
          { key: 'Distance d', value: '(1, -1)  |  Direction: (<, >)', tone: 'warn' },
          { key: 'Chain Invariant', value: '(i-1) + (j+1) = i + j (same sum c!)', tone: 'purple' },
          { key: 'Can Swap Now?', value: 'No — (<, >) flips to illegal (>, <)', tone: 'danger' },
          { key: 'Predict Skew U', value: 'U = [[1, 0], [1, 1]] -> U * (1, -1)^T = ?' },
        ],
        codeLines: [
          'for (int i = 1; i < 4; i++)',
          '  for (int j = 0; j < 3; j++)',
          '    A[i][j] = A[i - 1][j + 1] + 1; // Dep chains share c = i+j',
        ],
        summary:
          'Predict first! Each dependence chain keeps i + j constant (e.g. c=3 links (1,2) -> (2,1) -> (3,0)). Setting j\' = i + j straightens every chain!',
      },
      {
        ruleBadge: 'Step 1 · Multiply Skew U = [[1,0],[1,1]] by d = (1,-1) -> (1,0)',
        gridTitle: 'SKEW FORMULA: i\' = i, j\' = i + j (det = +1)',
        rowLabel: 'i',
        colLabel: 'j',
        cells: build4x4Grid((i, j) => {
          const valid = i >= 1 && i <= 3 && j >= 0 && j <= 2;
          return {
            order: valid ? `${i},${i + j}` : '·',
            tone: !valid ? 'neutral' : i + j === 3 ? 'purple' : i + j === 2 ? 'accent' : 'neutral',
          };
        }),
        arrows: [
          { fromI: 1, fromJ: 2, toI: 2, toJ: 1, label: 'j\'=3', tone: 'accent' },
          { fromI: 2, fromJ: 1, toI: 3, toJ: 0, label: 'j\'=3', tone: 'accent' },
        ],
        rightTitle: 'ALGEBRAIC SKEW TRANSFORMATION',
        rows: [
          { key: 'Skew Matrix U', value: '[[1, 0], [1, 1]], det(U) = 1*1 - 0 = +1', tone: 'ok' },
          { key: 'Coord Map', value: 'i\' = i,   j\' = i + j   (so j = j\' - i\')', tone: 'accent' },
          { key: 'New Distance d\'', value: 'U * (1, -1)^T = (1, 1 + (-1))^T = (1, 0)', tone: 'ok' },
          { key: 'New Dir δ\'', value: '(<, =) — inner j\' has ZERO dependence!', tone: 'ok' },
        ],
        codeLines: [
          '// [1 0] [ 1]   [1]   (outer i\' steps sequentially: d_1\' = 1)',
          '// [1 1] [-1] = [0]   (inner j\' is 100% independent: d_2\' = 0)',
          '// Because det(U) = +1, U^(-1) = [[1,0],[-1,1]] has integer entries.',
        ],
        summary:
          'U * d = (1, 0) turns (<, >) into (<, =). Points in the same diagonal chain now share the exact same column coordinate j\' = i + j!',
      },
      {
        ruleBadge: 'Step 2 · Skewed (i\', j\'): Straight-Down Arrows -> Inner SIMD!',
        gridTitle: 'SKEWED (i\' OUTER, j\'=i+j INNER): ARROWS DOWN',
        rowLabel: 'i\'',
        colLabel: 'j\'',
        rowTicks: ['0', '1', '2', '3'],
        colTicks: ['1', '2', '3', '4'],
        cells: build4x4Grid((i, col) => {
          const jp = col + 1;
          const j = jp - i;
          const valid = i >= 1 && i <= 3 && j >= 0 && j <= 2;
          return {
            order: valid ? `${i},${j}` : '·',
            tone: !valid ? 'neutral' : i === 2 ? 'ok' : i === 1 ? 'accent' : 'purple',
          };
        }),
        arrows: [
          { fromI: 1, fromJ: 1, toI: 2, toJ: 1, label: '(1,0)', tone: 'accent' },
          { fromI: 1, fromJ: 2, toI: 2, toJ: 2, label: '(1,0)', tone: 'accent' },
          { fromI: 2, fromJ: 2, toI: 3, toJ: 2, label: '(1,0)', tone: 'accent' },
          { fromI: 2, fromJ: 3, toI: 3, toJ: 3, label: '(1,0)', tone: 'accent' },
        ],
        rightTitle: 'INNER-LOOP SIMD PARALLELISM (j\' = i+j)',
        rows: [
          { key: 'Outer Loop i\'', value: 'Sequential rows i\' = 1..N-1 (d_1\' = +1)', tone: 'accent' },
          { key: 'Inner Loop j\'', value: 'd_2\' = 0 (=) -> ZERO cross-col dep!', tone: 'ok' },
          { key: 'Visual Proof', value: 'All arrows point straight DOWN (same j\')', tone: 'ok' },
          { key: 'Vectorize', value: 'All j\' at row i\' run in parallel / SIMD', tone: 'ok' },
        ],
        codeLines: [
          'for (int i = 1; i < N; i++)',
          '  #pragma omp simd    // d_2\' = 0: every j\' reads row i-1 only!',
          '  for (int jp = i; jp < i + M; jp++)',
          '    A[i][jp - i] = A[i - 1][jp - i + 1] + 1;',
        ],
        summary:
          'In skewed (i\', j\') coordinates, every arrow points straight down (d\' = (1, 0)). Zero horizontal arrows exist, so every iteration across j\' for fixed i\' runs in parallel!',
      },
      {
        ruleBadge: 'Step 3 · Optional Swap (j\', i\'): Arrows Right -> Parallel Threads',
        gridTitle: 'SWAP (j\' OUTER, i\' INNER): INDEPENDENT CHAINS',
        rowLabel: 'j\'',
        colLabel: 'i\'',
        rowTicks: ['1', '2', '3', '4'],
        colTicks: ['0', '1', '2', '3'],
        cells: build4x4Grid((row, i) => {
          const jp = row + 1;
          const j = jp - i;
          const valid = i >= 1 && i <= 3 && j >= 0 && j <= 2;
          return {
            order: valid ? `${i},${j}` : '·',
            tone: !valid ? 'neutral' : jp === 3 ? 'ok' : jp === 2 ? 'accent' : 'purple',
          };
        }),
        arrows: [
          { fromI: 1, fromJ: 1, toI: 1, toJ: 2, label: '(0,1)', tone: 'ok' },
          { fromI: 2, fromJ: 1, toI: 2, toJ: 2, label: '(0,1)', tone: 'ok' },
          { fromI: 2, fromJ: 2, toI: 2, toJ: 3, label: '(0,1)', tone: 'ok' },
          { fromI: 3, fromJ: 2, toI: 3, toJ: 3, label: '(0,1)', tone: 'ok' },
        ],
        rightTitle: 'OUTER-LOOP THREAD PARALLELISM (j\' OUTER)',
        rows: [
          { key: 'Swap Legal?', value: 'Yes! (<, =) has no >, flips to (=, <)', tone: 'ok' },
          { key: 'Final Dist d\'\'', value: 'U_swap * (1, 0)^T = (0, 1)^T (same row)', tone: 'ok' },
          { key: 'Visual Proof', value: 'All arrows stay INSIDE one row j\'!', tone: 'ok' },
          { key: 'Multi-Core', value: 'Assign each chain j\' to its own CPU core', tone: 'purple' },
        ],
        codeLines: [
          '#pragma omp parallel for  // Each chain j\' is 100% independent!',
          'for (int jp = 1; jp < N + M - 1; jp++)',
          '  for (int i = max(1, jp - M + 1); i <= min(N - 1, jp); i++)',
          '    A[i][jp - i] = A[i - 1][jp - i + 1] + 1;',
        ],
        summary:
          'Because (<, =) contains no >, swapping (i\', j\') to (j\', i\') is now legal! Arrows become horizontal (0, 1)—each row j\' is a self-contained thread chain (j\'=5 omitted in 4x4 view).',
        bannerTone: 'ok',
      },
    ],
    verdict: 'Skewing U=[[1,0],[1,1]] maps d=(1,-1) to (1,0) (<,=), giving inner SIMD; swapping then yields (0,1) (=,<) for outer threads.',
  },

  'tiling-blocking': {
    id: 'tiling-blocking',
    shortLabel: '4. L1 Tiling & __restrict__',
    title: 'GEMM L1 Cache Blocking & Eliminating Alias Guard Explosion',
    specLine: 'C[i][j] += A[i][k] * B[k][j]  |  Tile B=2 in L1  |  __restrict__',
    question:
      'For untiled GEMM (`C += A * B`) on N=256 floats with 32 KiB L1d and K=3 non-restrict pointers, what happens without tiling and `__restrict__`?',
    options: [
      { id: 'thrash-guards', label: 'B[k][j] thrashes L1 capacity + LLVM emits K(K-1)/2=3 alias checks' },
      { id: 'l1-fits-256', label: '256x256 floats = 256 KiB fits in L1d, so tiling is only for GPUs' },
      { id: 'restrict-slower', label: '`__restrict__` disables vectorization by forcing sequential stores' },
    ],
    correctOptionId: 'thrash-guards',
    steps: [
      {
        ruleBadge: 'Step 0 · Untiled GEMM & MayAlias pointers — predict bottlenecks',
        gridTitle: 'UNTILED 4x4 B[k][j]: EVICTS L1 EARLY',
        rowLabel: 'k',
        colLabel: 'j',
        cells: build4x4Grid((k, j) => ({
          order: `${k * 4 + j + 1}`,
          tone: k === 0 ? 'warn' : 'danger',
        })),
        arrows: [
          { fromI: 0, fromJ: 0, toI: 1, toJ: 0, label: 'evict', tone: 'danger' },
          { fromI: 1, fromJ: 0, toI: 2, toJ: 0, label: 'evict', tone: 'danger' },
        ],
        rightTitle: 'UNTILED FOOTPRINT & ALIAS COST',
        rows: [
          { key: '3 Matrices (256)', value: '3 * 256^2 * 4B = 768 KiB >> 32 KiB L1d', tone: 'danger' },
          { key: 'Arith Intensity', value: '0.25 FLOP/B (memory-bandwidth bound!)', tone: 'danger' },
          { key: 'Pointer Alias', value: 'A, B, C MayAlias -> 3*2/2 = 3 runtime guards', tone: 'warn' },
          { key: 'Predict', value: 'How do 2x2 L1 tiling + __restrict__ fix both?' },
        ],
        codeLines: [
          'void gemm(int N, float *A, float *B, float *C) { // No restrict!',
          '  for (i = 0; i < N; i++) for (j = 0; j < N; j++)',
          '    for (k = 0; k < N; k++) C[i*N+j] += A[i*N+k] * B[k*N+j];',
          '}',
        ],
        summary:
          'Predict first! Each outer iteration i streams the entire N x N matrix B through 32 KiB L1d, evicting B[0][0] before i+1 needs it again.',
      },
      {
        ruleBadge: 'Step 1 · Strip-Mine + Swap: 2x2 Tile Fits Inside 32 KiB L1d',
        gridTitle: 'STRIP-MINED 2x2 TILE RESIDENT IN L1 CACHE',
        rowLabel: 'k',
        colLabel: 'j',
        cells: build4x4Grid((k, j) => {
          const inTile00 = k < 2 && j < 2;
          return {
            order: inTile00 ? 'L1' : 'next',
            tone: inTile00 ? 'ok' : 'neutral',
          };
        }),
        arrows: [
          { fromI: 0, fromJ: 0, toI: 0, toJ: 1, label: 'tile', tone: 'ok' },
          { fromI: 0, fromJ: 1, toI: 1, toJ: 1, label: 'reuse', tone: 'ok' },
        ],
        rightTitle: 'L1 / L2 TILE SIZING MATH (32 KiB L1d)',
        rows: [
          { key: 'Tile Footprint', value: '3 * B_t^2 * 4B <= 32 KiB  =>  B_t <= 52', tone: 'accent' },
          { key: 'Power-of-2 Pick', value: 'B_t = 32 -> 3 * 1024 * 4B = 12 KiB (L1 safe)', tone: 'ok' },
          { key: 'L1 Traffic Drop', value: 'Reuse B_t times -> ~32x less DRAM traffic', tone: 'ok' },
          { key: 'Arith Intensity', value: '2*B_t^3 / (3*B_t^2*4B) = B_t/6 (~5.3 FLOP/B)', tone: 'purple' },
        ],
        codeLines: [
          'for (ii = 0; ii < N; ii += Bt) for (jj = 0; jj < N; jj += Bt)',
          '  for (kk = 0; kk < N; kk += Bt)       // 3 outer tile loops',
          '    for (i = ii; i < ii+Bt; i++) ...   // inner kernel fits L1!',
        ],
        summary:
          'Strip-mining + interchanging (Tiling) shrinks the active working set of A, B, C to 12 KiB (Bt=32), fitting cleanly inside 32 KiB L1d with room for stack/other data.',
      },
      {
        ruleBadge: 'Step 2 · Eliminate Runtime Alias Guard Explosion with `__restrict__`',
        gridTitle: 'WITH __restrict__: ZERO RUNTIME ALIAS CHECKS',
        rowLabel: 'tile',
        colLabel: 'lane',
        cells: build4x4Grid((r, c) => ({
          order: r < 2 && c < 2 ? 'SIMD' : 'next',
          tone: r < 2 && c < 2 ? 'accent' : 'neutral',
        })),
        arrows: [],
        rightTitle: 'ALIAS CHECK COMPLEXITY O(K^2) -> 0',
        rows: [
          { key: 'Without restrict', value: 'K*(K-1)/2 checks (K=8 -> 28 guards -> abort)', tone: 'danger' },
          { key: 'Diagnostics', value: '-Rpass-missed: too many runtime alias checks', tone: 'warn' },
          { key: 'With __restrict__', value: 'LLVM ScopedNoAlias metadata -> 0 checks!', tone: 'ok' },
          { key: 'Code Bloat', value: 'No scalar fallback loop + smaller I-cache', tone: 'ok' },
        ],
        codeLines: [
          'void gemm(int N, const float *__restrict__ A,',
          '                 const float *__restrict__ B,',
          '                 float *__restrict__ C) { ... }',
        ],
        summary:
          'With K=8 pointer args, LLVM would need 28 pairwise overlap checks and bails out with `-Rpass-missed=loop-vectorize`. `__restrict__` guarantees disjointness statically.',
      },
      {
        ruleBadge: 'Step 3 · Verify Production Throughput & Clean Vectorizer Diagnostics',
        gridTitle: 'OUTCOME: L1-RESIDENT TILED MICROKERNEL + AVX2 FMA',
        rowLabel: 'tile',
        colLabel: 'vec',
        cells: build4x4Grid((r, c) => ({
          order: r < 2 && c < 2 ? 'FMA' : 'L1',
          tone: r < 2 && c < 2 ? 'ok' : 'accent',
        })),
        arrows: [],
        rightTitle: 'PRODUCTION VERIFICATION',
        rows: [
          { key: 'L1 Miss Rate', value: 'Drops from >25% to <2% (capacity misses gone)', tone: 'ok' },
          { key: 'Alias Overhead', value: '0 runtime pointer checks; 100% vector path', tone: 'ok' },
          { key: 'Arithmetic Int.', value: 'Shifts kernel from DRAM-bound to FMA-bound', tone: 'ok' },
          { key: '-Rpass Output', value: 'loop-vectorize: vectorized (width 8, UF=4)', tone: 'ok' },
        ],
        codeLines: [
          '// clang -O3 -march=native -Rpass=loop-vectorize gemm.c',
          '// remark: vectorized loop (width: 8, interleaved count: 4)',
          '// Zero runtime alias versioning branches emitted!',
        ],
        summary:
          'Combining L1/L2 cache blocking with `__restrict__` removes both the memory-bandwidth wall and runtime alias-check explosion.',
        bannerTone: 'ok',
      },
    ],
    verdict: 'L1 tiling keeps working sets under 32 KiB (Bt=32 -> 12 KiB) while `__restrict__` eliminates O(K^2) alias guards.',
  },
};

function toneStyle(tone: Tone | undefined) {
  switch (tone) {
    case 'accent':
      return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
    case 'ok':
      return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
    case 'warn':
      return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
    case 'danger':
      return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
    case 'purple':
      return { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' };
    default:
      return { fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)', text: 'var(--text)' };
  }
}

export function LoopDependencePolyhedralLab() {
  const [presetId, setPresetId] = useState<PresetId>('stride-interchange');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useSlidePlayback();

  const preset = PRESETS[presetId];
  const current = preset.steps[step];
  const isFinal = step === STEP_LABELS.length - 1;
  const predictionMatched = prediction === preset.correctOptionId;

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        containerRef.current.querySelectorAll('.loop-lab-anim'),
        { opacity: 0.45, y: 4 },
        { opacity: 1, y: 0, duration: 0.25, stagger: 0.018, ease: 'power2.out' },
      );
    },
    { scope: containerRef, dependencies: [presetId, step, reducedMotion] },
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  const cellOriginX = 74;
  const cellOriginY = 64;
  const cellSize = 58;
  const cellGap = 8;

  const cellCenter = (i: number, j: number) => ({
    x: cellOriginX + j * (cellSize + cellGap) + cellSize / 2,
    y: cellOriginY + i * (cellSize + cellGap) + cellSize / 2,
  });

  return (
    <CustomLab
      title="Interactive Lab: Iteration Spaces, Dependence Vectors & Polyhedral Tiling"
      badge="Predict -> Observe -> Explain"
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

        <div className="panel-box" style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.45rem', fontSize: '0.82rem' }}>
            <HelpCircle size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <strong>Predict before stepping:</strong>
            <span>{preset.question}</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {preset.options.map((opt) => {
              const selected = prediction === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-btn ${selected ? 'active' : ''}`}
                  onClick={() => setPrediction(opt.id)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.35rem', fontSize: '0.76rem' }}>
            <strong className="mono">{preset.title}</strong>
            <span className="mono" style={{ color: 'var(--text-muted)' }}>
              {preset.specLine}
            </span>
          </div>

          <svg
            viewBox="0 0 840 340"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive 4x4 iteration space and dependence analysis simulator for ${preset.title}`}
          >
            <defs>
              <marker id="loop-lab-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="loop-lab-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="loop-lab-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="loop-lab-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
            </defs>

            {/* Left Panel: 4x4 Iteration Space / Memory Grid */}
            <rect
              x={16}
              y={10}
              width={360}
              height={320}
              rx={10}
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x={30} y={30} fontSize="9.8" fontWeight="700" fill="var(--text-muted)">
              {current.gridTitle}
            </text>

            {/* Column indices */}
            {[0, 1, 2, 3].map((col) => (
              <text
                key={`col-${col}`}
                x={cellOriginX + col * (cellSize + cellGap) + cellSize / 2}
                y={52}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--text-muted)"
              >
                {current.colLabel}={current.colTicks ? current.colTicks[col] : col}
              </text>
            ))}

            {/* Row indices */}
            {[0, 1, 2, 3].map((row) => (
              <text
                key={`row-${row}`}
                x={44}
                y={cellOriginY + row * (cellSize + cellGap) + cellSize / 2 + 3.5}
                textAnchor="middle"
                fontSize="9.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill="var(--text-muted)"
              >
                {current.rowLabel}={current.rowTicks ? current.rowTicks[row] : row}
              </text>
            ))}

            {/* 4x4 Cells */}
            {current.cells.map((cell) => {
              const st = toneStyle(cell.tone);
              const x = cellOriginX + cell.j * (cellSize + cellGap);
              const y = cellOriginY + cell.i * (cellSize + cellGap);
              return (
                <g key={`c-${cell.i}-${cell.j}`} className="loop-lab-anim">
                  <rect
                    x={x}
                    y={y}
                    width={cellSize}
                    height={cellSize}
                    rx={8}
                    fill={st.fill}
                    stroke={st.stroke}
                    strokeWidth="1.5"
                  />
                  <text
                    x={x + cellSize / 2}
                    y={y + cellSize / 2 + 3.5}
                    textAnchor="middle"
                    fontSize="9.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={st.text}
                  >
                    {cell.order ?? ''}
                  </text>
                </g>
              );
            })}

            {/* Dependence / Stride Arrows */}
            {current.arrows.map((arr, idx) => {
              const p1 = cellCenter(arr.fromI, arr.fromJ);
              const p2 = cellCenter(arr.toI, arr.toJ);
              const dx = p2.x - p1.x;
              const dy = p2.y - p1.y;
              const dist = Math.hypot(dx, dy) || 1;
              const ux = dx / dist;
              const uy = dy / dist;
              const sx = p1.x + ux * 16;
              const sy = p1.y + uy * 16;
              const ex = p2.x - ux * 18;
              const ey = p2.y - uy * 18;
              const mx = (sx + ex) / 2;
              const my = (sy + ey) / 2;
              const color =
                arr.tone === 'ok'
                  ? 'var(--ok)'
                  : arr.tone === 'warn'
                  ? 'var(--warn)'
                  : arr.tone === 'danger'
                  ? 'var(--danger)'
                  : 'var(--accent)';
              return (
                <g key={`arr-${idx}`} className="loop-lab-anim">
                  <line
                    x1={sx}
                    y1={sy}
                    x2={ex}
                    y2={ey}
                    stroke={color}
                    strokeWidth="2.2"
                    markerEnd={`url(#loop-lab-arr-${arr.tone})`}
                  />
                  <rect
                    x={mx - 29}
                    y={my - 9}
                    width={58}
                    height={16}
                    rx={6}
                    fill="var(--bg-elevated)"
                    stroke={color}
                    strokeWidth="1.2"
                  />
                  <text
                    x={mx}
                    y={my + 2.5}
                    textAnchor="middle"
                    fontSize="8.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={color}
                  >
                    {arr.label}
                  </text>
                </g>
              );
            })}

            {/* Right Top Panel: Dependence & Sizing Table */}
            <rect
              x={390}
              y={10}
              width={434}
              height={164}
              rx={10}
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x={406} y={30} fontSize="10" fontWeight="700" fill="var(--text-muted)">
              {current.rightTitle}
            </text>

            {current.rows.map((row, idx) => {
              const ry = 40 + idx * 31;
              const st = toneStyle(row.tone);
              return (
                <g key={`${row.key}-${idx}`} className="loop-lab-anim">
                  <rect
                    x={404}
                    y={ry}
                    width={406}
                    height={26}
                    rx={6}
                    fill={st.fill}
                    stroke={st.stroke}
                    strokeWidth="1.2"
                  />
                  <text
                    x={414}
                    y={ry + 17}
                    fontSize="9.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {row.key}
                  </text>
                  <text
                    x={534}
                    y={ry + 17}
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-secondary)"
                  >
                    {row.value}
                  </text>
                </g>
              );
            })}

            {/* Right Bottom Panel: Transformed Code & Invariant */}
            <rect
              x={390}
              y={184}
              width={434}
              height={146}
              rx={10}
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x={406} y={204} fontSize="10" fontWeight="700" fill="var(--text-muted)">
              LOOP NEST &amp; COMPILER VERIFICATION
            </text>

            {current.codeLines.map((line, idx) => (
              <text
                key={`${line}-${idx}`}
                x={406}
                y={224 + idx * 17}
                fontSize="9.4"
                fontFamily="var(--font-mono)"
                fill="var(--text)"
                className="loop-lab-anim"
              >
                {line}
              </text>
            ))}

            <rect
              x={404}
              y={294}
              width={406}
              height={26}
              rx={6}
              fill="var(--bg-subtle)"
              stroke="var(--accent-border)"
            />
            <text
              x={607}
              y={311}
              textAnchor="middle"
              fontSize="8.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--accent)"
            >
              {current.ruleBadge}
            </text>
          </svg>
        </div>

        <div
          className={`lab-banner ${
            current.bannerTone === 'ok'
              ? 'lab-banner--ok'
              : current.bannerTone === 'warn'
              ? 'lab-banner--warn'
              : ''
          }`}
          style={{ fontSize: '0.83rem' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {current.bannerTone === 'ok' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {current.bannerTone === 'warn' && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {current.summary}
              </div>
            </div>

            {isFinal && (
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
                  <strong>Outcome:</strong> {preset.verdict}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : 'Prediction differed — inspect dependence distance and U*d above'}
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
