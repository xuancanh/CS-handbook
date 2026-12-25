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

type PresetId = 'karger-mincut' | 'reservoir-r' | 'minhash-lsh' | 'misra-gries';

interface PredictionOption {
  id: string;
  label: string;
}

interface KargerNode {
  id: string;
  label: string;
  x: number;
  y: number;
  tone: 'accent' | 'purple' | 'ok' | 'warn';
}

interface KargerEdge {
  from: string;
  to: string;
  label: string;
  labelPos: 'above' | 'below';
  kind: 'cut' | 'internal' | 'contracted';
}

interface KargerSnapshot {
  stepTitle: string;
  statusTag: string;
  nodes: KargerNode[];
  edges: KargerEdge[];
  minCutSurvival: string;
  remainingVertices: number;
}

interface ReservoirSnapshot {
  stepTitle: string;
  streamTag: string;
  streamItems: Array<{ label: string; state: 'past' | 'current' | 'accepted' | 'rejected' | 'future' }>;
  reservoir: Array<{ slot: number; value: string; highlight: boolean }>;
  rngDraw: string;
  inclusionProb: string;
}

interface LshSnapshot {
  stepTitle: string;
  bandTag: string;
  sigA: number[];
  sigB: number[];
  bandRows: number;
  numBands: number;
  bandMatches: boolean[];
  jaccardEst: string;
  candidateProb: string;
}

interface MisraCounter {
  key: string;
  count: number;
  tone: 'accent' | 'ok' | 'warn' | 'danger';
}

interface MisraSnapshot {
  stepTitle: string;
  streamTag: string;
  streamItems: Array<{ label: string; state: 'done' | 'current' | 'future' }>;
  counters: MisraCounter[];
  evictions: number;
  guaranteeText: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  formulaNote: string;
  questionStem: string;
  predictionOptions: PredictionOption[];
  truth: string;
  truthLabel: string;
  isOkVerdict: boolean;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
  kargerSteps?: [KargerSnapshot, KargerSnapshot, KargerSnapshot, KargerSnapshot];
  reservoirSteps?: [ReservoirSnapshot, ReservoirSnapshot, ReservoirSnapshot, ReservoirSnapshot];
  lshSteps?: [LshSnapshot, LshSnapshot, LshSnapshot, LshSnapshot];
  misraSteps?: [MisraSnapshot, MisraSnapshot, MisraSnapshot, MisraSnapshot];
}

const STEP_LABELS = ['Step 0 · Predict', 'Step 1 · Trace', 'Step 2 · Invariant', 'Step 3 · Verdict'];

const PRESETS: Record<PresetId, LabPreset> = {
  'karger-mincut': {
    id: 'karger-mincut',
    shortLabel: '1. Karger Min-Cut',
    title: 'Karger Edge-Contraction Min-Cut (4 Vertices, True Min-Cut = 2)',
    formulaNote: 'Single-run survival >= 1 / C(n, 2) = 1 / 6',
    questionStem:
      'A 4-vertex multigraph has 5 edges: 2 parallel edges on (A, B), 1 edge on (C, D), and 2 cut edges (A, C), (B, D) separating {A, B} | {C, D} (true min-cut = 2). If Karger picks a uniformly random edge to contract first, what is the probability that the first contraction preserves this min-cut?',
    predictionOptions: [
      { id: 'p-3-5', label: '3 / 5 (60%) — internal edges survive' },
      { id: 'p-2-5', label: '2 / 5 (40%) — cut edges survive' },
      { id: 'p-1-6', label: '1 / 6 (16.7%) — full-run bound' },
    ],
    truth: 'p-3-5',
    truthLabel: '3 / 5 (60%) survives step 1; full run >= 1/6',
    isOkVerdict: true,
    stepSummaries: [
      'Inspect the 4-vertex multigraph (5 edges total). Predict the single-step probability that the first random edge contraction avoids both dashed cut edges (A, C) and (B, D).',
      'Step 1: Out of 5 edges, 3 are internal ({e1, e2} on (A,B) and e3 on (C,D)) and 2 cross the cut. Contracting an (A,B) edge merges A and B into supernode AB and deletes the remaining parallel self-loop.',
      'Step 2: Three vertices {AB, C, D} remain with 3 edges: internal edge (C,D) plus cut edges (AB,C) and (AB,D). Contracting (C,D) avoids the cut with probability 1/3.',
      'Step 3: After contracting (C,D) into CD, only the 2 parallel edges between AB and CD remain, outputting exact Min-Cut = 2. Notice overall survival satisfies >= 1/C(4,2) = 1/6.',
    ],
    verdictDetail: 'Wait-free Monte Carlo amplification: repeating O(n^2 ln n) trials drives failure below 1/n.',
    kargerSteps: [
      {
        stepTitle: 'Initial Graph: 4 Vertices, 5 Edges (Min-Cut = 2)',
        statusTag: '|V|=4, |E|=5',
        minCutSurvival: 'P(avoid cut at step 1) = 3/5 = 60%',
        remainingVertices: 4,
        nodes: [
          { id: 'A', label: 'A', x: 180, y: 84, tone: 'accent' },
          { id: 'B', label: 'B', x: 180, y: 196, tone: 'accent' },
          { id: 'C', label: 'C', x: 660, y: 84, tone: 'purple' },
          { id: 'D', label: 'D', x: 660, y: 196, tone: 'purple' },
        ],
        edges: [
          { from: 'A', to: 'B', label: 'e1,e2 (w=2)', labelPos: 'below', kind: 'internal' },
          { from: 'C', to: 'D', label: 'e3 (internal)', labelPos: 'below', kind: 'internal' },
          { from: 'A', to: 'C', label: 'cut edge 1', labelPos: 'above', kind: 'cut' },
          { from: 'B', to: 'D', label: 'cut edge 2', labelPos: 'below', kind: 'cut' },
        ],
      },
      {
        stepTitle: 'Contract Internal Edge (A, B) -> Supernode AB',
        statusTag: '|V|=3, |E|=3',
        minCutSurvival: 'Picked (A,B) w.p. 2/5; cut intact',
        remainingVertices: 3,
        nodes: [
          { id: 'AB', label: 'AB', x: 200, y: 140, tone: 'ok' },
          { id: 'C', label: 'C', x: 640, y: 84, tone: 'purple' },
          { id: 'D', label: 'D', x: 640, y: 196, tone: 'purple' },
        ],
        edges: [
          { from: 'C', to: 'D', label: 'e3 (pick next)', labelPos: 'below', kind: 'contracted' },
          { from: 'AB', to: 'C', label: 'cut edge 1', labelPos: 'above', kind: 'cut' },
          { from: 'AB', to: 'D', label: 'cut edge 2', labelPos: 'below', kind: 'cut' },
        ],
      },
      {
        stepTitle: 'Contract Internal Edge (C, D) -> Supernode CD',
        statusTag: '|V|=2, |E|=2',
        minCutSurvival: 'Picked (C,D) w.p. 1/3; loops dropped',
        remainingVertices: 2,
        nodes: [
          { id: 'AB', label: 'AB', x: 220, y: 140, tone: 'ok' },
          { id: 'CD', label: 'CD', x: 620, y: 140, tone: 'ok' },
        ],
        edges: [
          { from: 'AB', to: 'CD', label: '2 parallel cut edges', labelPos: 'above', kind: 'cut' },
        ],
      },
      {
        stepTitle: 'Stop at |V| = 2: Output Cut Size = 2',
        statusTag: 'Cut Found = 2',
        minCutSurvival: 'Path prob = (2/5)*(1/3) + (1/5)*(2/4) >= 1/6',
        remainingVertices: 2,
        nodes: [
          { id: 'AB', label: '{A, B}', x: 220, y: 140, tone: 'ok' },
          { id: 'CD', label: '{C, D}', x: 620, y: 140, tone: 'ok' },
        ],
        edges: [
          { from: 'AB', to: 'CD', label: 'Exact Min-Cut = 2', labelPos: 'above', kind: 'contracted' },
        ],
      },
    ],
  },
  'reservoir-r': {
    id: 'reservoir-r',
    shortLabel: '2. Reservoir Alg R',
    title: "Vitter's Algorithm R (Reservoir Size k = 3, Stream N = 8)",
    formulaNote: 'Invariant: Pr[item_t in R after step i] = k / (i + 1)',
    questionStem:
      'Reservoir R holds k = 3 items after reading stream indices 0..2 ([x0, x1, x2]). When item x5 (0-based index i = 5, 6th item) arrives, Algorithm R draws uniform integer j in [0, 5]. What condition keeps x5 in the reservoir, and what is its exact inclusion probability right after step 5?',
    predictionOptions: [
      { id: 'r-3-6', label: 'j < 3 (Prob = 3/6 = 50%)' },
      { id: 'r-1-6', label: 'j == 0 (Prob = 1/6 = 16.7%)' },
      { id: 'r-3-8', label: 'j < 3 (Prob = 3/8 = 37.5%)' },
    ],
    truth: 'r-3-6',
    truthLabel: 'j < 3 gives Prob = 3/6 = 50% at step i = 5',
    isOkVerdict: true,
    stepSummaries: [
      'Step 0: Reservoir initializes with the first k = 3 items [x0, x1, x2]. Predict the acceptance condition and inclusion probability when x5 (index i = 5) is processed.',
      'Step 1 (i = 3..4): x3 draws j = 1 < 3 and replaces slot 1 (prob 3/4). Next, x4 draws j = 4 >= 3 and is discarded (prob 2/5).',
      'Step 2 (i = 5): x5 arrives! We draw uniform j in {0,1,2,3,4,5}. Because j = 2 < 3 (prob 3/6 = 50%), x5 replaces slot 2. Prior residents survive with prob (3/5)*(1 - 1/6) = 3/6 = 50%.',
      'Step 3 (i = 6..7): x6 is skipped (j=6) and x7 draws j=0 < 3 (replaces slot 0). Every item x0..x7 ends with exact final probability k/N = 3/8.',
    ],
    verdictDetail: 'Inductive survival (k/i) * (1 - 1/(i+1)) = k/(i+1) maintains uniformity across unknown stream lengths.',
    reservoirSteps: [
      {
        stepTitle: 'Initialize R[0..2] with First k = 3 Items',
        streamTag: 'i = 2 (seen 3)',
        rngDraw: 'Bootstrapped R = [x0, x1, x2]',
        inclusionProb: 'Pr[x_t in R] = 3/3 = 1.00',
        streamItems: [
          { label: 'x0', state: 'accepted' },
          { label: 'x1', state: 'accepted' },
          { label: 'x2', state: 'accepted' },
          { label: 'x3', state: 'future' },
          { label: 'x4', state: 'future' },
          { label: 'x5', state: 'future' },
          { label: 'x6', state: 'future' },
          { label: 'x7', state: 'future' },
        ],
        reservoir: [
          { slot: 0, value: 'x0', highlight: false },
          { slot: 1, value: 'x1', highlight: false },
          { slot: 2, value: 'x2', highlight: false },
        ],
      },
      {
        stepTitle: 'Process x3 (j=1 < 3: Swap) & x4 (j=4 >= 3: Skip)',
        streamTag: 'i = 4 (seen 5)',
        rngDraw: 'x3->j=1 (<3 swap) | x4->j=4 (>=3 skip)',
        inclusionProb: 'Pr[x_t in R] = 3/5 = 60.0%',
        streamItems: [
          { label: 'x0', state: 'past' },
          { label: 'x1', state: 'past' },
          { label: 'x2', state: 'past' },
          { label: 'x3', state: 'accepted' },
          { label: 'x4', state: 'rejected' },
          { label: 'x5', state: 'future' },
          { label: 'x6', state: 'future' },
          { label: 'x7', state: 'future' },
        ],
        reservoir: [
          { slot: 0, value: 'x0', highlight: false },
          { slot: 1, value: 'x3', highlight: true },
          { slot: 2, value: 'x2', highlight: false },
        ],
      },
      {
        stepTitle: 'Process x5 (i = 5): Draw j = 2 in [0..5]',
        streamTag: 'i = 5 (seen 6)',
        rngDraw: 'Draw j = 2 < 3 -> R[2] <- x5',
        inclusionProb: 'Pr[x_t in R] = 3/6 = 50.0%',
        streamItems: [
          { label: 'x0', state: 'past' },
          { label: 'x1', state: 'past' },
          { label: 'x2', state: 'past' },
          { label: 'x3', state: 'past' },
          { label: 'x4', state: 'past' },
          { label: 'x5', state: 'current' },
          { label: 'x6', state: 'future' },
          { label: 'x7', state: 'future' },
        ],
        reservoir: [
          { slot: 0, value: 'x0', highlight: false },
          { slot: 1, value: 'x3', highlight: false },
          { slot: 2, value: 'x5', highlight: true },
        ],
      },
      {
        stepTitle: 'End of Stream (N = 8): x7 Replaces Slot 0',
        streamTag: 'i = 7 (N = 8)',
        rngDraw: 'x6->j=6 (skip) | x7->j=0 (<3 swap)',
        inclusionProb: 'Pr[x_t in R] = 3/8 = 37.5% exact',
        streamItems: [
          { label: 'x0', state: 'past' },
          { label: 'x1', state: 'past' },
          { label: 'x2', state: 'past' },
          { label: 'x3', state: 'past' },
          { label: 'x4', state: 'past' },
          { label: 'x5', state: 'past' },
          { label: 'x6', state: 'rejected' },
          { label: 'x7', state: 'accepted' },
        ],
        reservoir: [
          { slot: 0, value: 'x7', highlight: true },
          { slot: 1, value: 'x3', highlight: false },
          { slot: 2, value: 'x5', highlight: false },
        ],
      },
    ],
  },
  'minhash-lsh': {
    id: 'minhash-lsh',
    shortLabel: '3. MinHash + LSH',
    title: 'MinHash Signature & Locality-Sensitive Hashing (LSH) Banding',
    formulaNote: 'Candidate Prob = 1 - (1 - s^r)^b',
    questionStem:
      'Two documents A and B have 6-row MinHash signatures partitioned into b = 2 bands of r = 3 rows each. Their signatures match on 4 of 6 rows (estimated Jaccard s_hat = 4/6 = 0.67). Under LSH banding (b=2, r=3), what is the theoretical candidate-pair probability at true Jaccard s = 0.50?',
    predictionOptions: [
      { id: 'lsh-234', label: '1 - (1 - 0.5^3)^2 = 23.4% (strict filter)' },
      { id: 'lsh-500', label: 's = 50.0% (unchanged by banding)' },
      { id: 'lsh-750', label: '1 - (1 - 0.5^2)^3 = 57.8% (b=3, r=2)' },
    ],
    truth: 'lsh-234',
    truthLabel: '1 - (1 - 0.125)^2 = 23.4% (sharper filter around s* ~ 0.79)',
    isOkVerdict: true,
    stepSummaries: [
      'Inspect the 6 MinHash rows for sets A and B before banding. Predict the LSH candidate-pair probability at Jaccard s = 0.50 when b = 2 bands of r = 3 rows are used.',
      'Step 1 (MinHash Estimate): Comparing all 6 rows yields 4 matches (rows 0, 1, 2, 4), giving unbiased Jaccard estimate s_hat = 4/6 = 0.67.',
      'Step 2 (LSH Banding b=2, r=3): Band 0 [rows 0..2] matches identically in all 3 rows! Band 1 [rows 3..5] differs at rows 3 and 5, so Band 1 misses.',
      'Step 3 (Candidate Verdict): Because ANY matching band emits a candidate pair, Band 0 colliding puts (A, B) into the candidate bucket—saving O(M^2) pairwise comparisons.',
    ],
    verdictDetail: 'Increasing r steepens the S-curve cutoff; increasing b shifts threshold (1/b)^(1/r) lower.',
    lshSteps: [
      {
        stepTitle: 'Compute 6-Row MinHash Signatures (k = 6)',
        bandTag: 'Raw Signatures',
        sigA: [12, 4, 19, 7, 31, 2],
        sigB: [12, 4, 19, 9, 31, 8],
        bandRows: 3,
        numBands: 2,
        bandMatches: [false, false],
        jaccardEst: 'Pending comparison',
        candidateProb: 'S-curve at s=0.5: 1 - (1 - 0.5^3)^2',
      },
      {
        stepTitle: 'Count Row Matches -> Unbiased Jaccard Estimate',
        bandTag: '4 / 6 Rows Match',
        sigA: [12, 4, 19, 7, 31, 2],
        sigB: [12, 4, 19, 9, 31, 8],
        bandRows: 3,
        numBands: 2,
        bandMatches: [false, false],
        jaccardEst: 'J_hat(A, B) = 4 / 6 = 0.67',
        candidateProb: 'StdErr <= 1/(2*sqrt(6)) = 0.204',
      },
      {
        stepTitle: 'Partition into b = 2 Bands of r = 3 Rows',
        bandTag: 'Band 0 Match!',
        sigA: [12, 4, 19, 7, 31, 2],
        sigB: [12, 4, 19, 9, 31, 8],
        bandRows: 3,
        numBands: 2,
        bandMatches: [true, false],
        jaccardEst: 'Band 0: [12,4,19]==[12,4,19] (HIT)',
        candidateProb: 'Band 1: [7,31,2]!=[9,31,8] (MISS)',
      },
      {
        stepTitle: 'Emit Candidate Pair (A, B) via Band 0 Hash Bucket',
        bandTag: 'CANDIDATE PAIR',
        sigA: [12, 4, 19, 7, 31, 2],
        sigB: [12, 4, 19, 9, 31, 8],
        bandRows: 3,
        numBands: 2,
        bandMatches: [true, false],
        jaccardEst: 'Exact S(0.50) = 1 - (7/8)^2 = 23.4%',
        candidateProb: 'Exact S(0.67) = 1 - (1 - 0.67^3)^2 = 51.1%',
      },
    ],
  },
  'misra-gries': {
    id: 'misra-gries',
    shortLabel: '4. Misra-Gries k=3',
    title: 'Misra-Gries Deterministic Heavy Hitters (k = 3, Max 2 Counters)',
    formulaNote: 'Error Guarantee: f_x - N/k <= c_x <= f_x',
    questionStem:
      'Misra-Gries tracks k - 1 = 2 counters on stream [A, B, C, A, D, A, E, A] (length N = 8, heavy-hitter threshold > 8/3 = 2.67). Notice A appears 4 times, while B, C, D, E appear once each. What final counter value c_A remains at the end of the single pass?',
    predictionOptions: [
      { id: 'mg-2', label: 'c_A = 2 (two decrement rounds cost 2)' },
      { id: 'mg-4', label: 'c_A = 4 (heavy hitters never decrement)' },
      { id: 'mg-1', label: 'c_A = 1 (decremented three times)' },
    ],
    truth: 'mg-2',
    truthLabel: 'c_A = 2 (satisfies f_A - N/k = 4 - 2.67 <= 2 <= 4)',
    isOkVerdict: false,
    stepSummaries: [
      'Step 0: Start with empty map (max k-1 = 2 counters). Predict the final counter c_A after streaming [A, B, C, A, D, A, E, A] (N = 8, k = 3).',
      'Step 1 (A, B, C): A=1 and B=1 fill the 2 slots. When C arrives, map is full—all 2 counters decrement to 0 and are evicted! 1 group of 3 distinct items {A,B,C} removed.',
      'Step 2 (A, D, A, E): A becomes 1, D becomes 1, A increments to 2. Then E arrives on a full map: A decrements to 1 and D drops to 0 (evicted).',
      'Step 3 (Final A): Final A increments c_A to 2! Two decrement rounds occurred (2 * 3 = 6 <= 8), so f_A - N/3 = 1.33 <= c_A = 2 <= 4. Verify true counts in a 2nd pass if exact counts are needed.',
    ],
    verdictDetail: 'Misra-Gries never misses any item with f_x > N/k, though surviving counters can be false positives.',
    misraSteps: [
      {
        stepTitle: 'Empty Summary Table (Capacity = k - 1 = 2)',
        streamTag: 'N = 0 / 8',
        evictions: 0,
        guaranteeText: 'Threshold: f_x > N / 3 (strictly > 2.67)',
        streamItems: [
          { label: 'A', state: 'future' },
          { label: 'B', state: 'future' },
          { label: 'C', state: 'future' },
          { label: 'A', state: 'future' },
          { label: 'D', state: 'future' },
          { label: 'A', state: 'future' },
          { label: 'E', state: 'future' },
          { label: 'A', state: 'future' },
        ],
        counters: [],
      },
      {
        stepTitle: 'Read A, B, C -> Full Map Decrements All Counters',
        streamTag: 'N = 3 / 8',
        evictions: 1,
        guaranteeText: '1st decrement deletes {A, B, C} (3 distinct items)',
        streamItems: [
          { label: 'A', state: 'done' },
          { label: 'B', state: 'done' },
          { label: 'C', state: 'current' },
          { label: 'A', state: 'future' },
          { label: 'D', state: 'future' },
          { label: 'A', state: 'future' },
          { label: 'E', state: 'future' },
          { label: 'A', state: 'future' },
        ],
        counters: [],
      },
      {
        stepTitle: 'Read A, D, A, E -> 2nd Decrement Evicts D',
        streamTag: 'N = 7 / 8',
        evictions: 2,
        guaranteeText: '2nd decrement: A: 2->1, D: 1->0 (evicted)',
        streamItems: [
          { label: 'A', state: 'done' },
          { label: 'B', state: 'done' },
          { label: 'C', state: 'done' },
          { label: 'A', state: 'done' },
          { label: 'D', state: 'done' },
          { label: 'A', state: 'done' },
          { label: 'E', state: 'current' },
          { label: 'A', state: 'future' },
        ],
        counters: [{ key: 'A', count: 1, tone: 'warn' }],
      },
      {
        stepTitle: 'Read Final A -> c_A = 2 (>= 4 - 8/3 = 1.33)',
        streamTag: 'N = 8 / 8',
        evictions: 2,
        guaranteeText: 'Exact Bound: 4 - 2.67 <= c_A = 2 <= 4',
        streamItems: [
          { label: 'A', state: 'done' },
          { label: 'B', state: 'done' },
          { label: 'C', state: 'done' },
          { label: 'A', state: 'done' },
          { label: 'D', state: 'done' },
          { label: 'A', state: 'done' },
          { label: 'E', state: 'done' },
          { label: 'A', state: 'current' },
        ],
        counters: [{ key: 'A', count: 2, tone: 'ok' }],
      },
    ],
  },
};

export function RandomizedSketchLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('karger-mincut');
  const [step, setStep] = useState(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const showVerdict = step === 3;
  const predictionMatched = prediction === preset.truth;

  useGSAP(
    () => {
      if (!containerRef.current || reducedMotion) return;
      const targets = containerRef.current.querySelectorAll('.algo08-lab-anim');
      if (targets.length === 0) return;
      gsap.fromTo(
        targets,
        { opacity: 0.45, y: 5 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.03, ease: 'power2.out' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  const resetLab = () => {
    setStep(0);
    setPrediction(null);
  };

  const kargerSnap = preset.kargerSteps?.[step];
  const resSnap = preset.reservoirSteps?.[step];
  const lshSnap = preset.lshSteps?.[step];
  const misraSnap = preset.misraSteps?.[step];

  const bannerClass = !showVerdict
    ? ''
    : preset.isOkVerdict
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  return (
    <CustomLab
      title="Randomized Algorithms & Streaming Sketches Lab"
      badge="Step-0 POE · Lab 8"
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
            onClick={resetLab}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Presets + Step Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.45rem',
          }}
        >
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
        </div>

        {/* Step-0 POE Prediction Question Stem directly ABOVE Predict Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.5rem 0.7rem',
            borderColor: 'var(--accent-border)',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.45rem',
              fontSize: '0.82rem',
              lineHeight: 1.4,
            }}
          >
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <span>{preset.questionStem}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Predict:
            </span>
            {preset.predictionOptions.map((opt) => (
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
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.35rem',
              marginBottom: '0.35rem',
              fontSize: '0.78rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.formulaNote}
            </span>
          </div>

          {/* 1. Karger Min-Cut SVG */}
          {presetId === 'karger-mincut' && kargerSnap && (
            <svg
              viewBox="0 0 840 280"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`Karger edge contraction step: ${kargerSnap.stepTitle}`}
            >
              <defs>
                <marker id="algo08-karger-cut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
              </defs>
              <rect
                x="10"
                y="8"
                width="820"
                height="264"
                rx="9"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />
              <text x="26" y="30" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {kargerSnap.stepTitle}
              </text>
              <text x="814" y="30" textAnchor="end" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {kargerSnap.statusTag}
              </text>

              {/* Edges with label pills placed strictly ABOVE or BELOW connectors */}
              {kargerSnap.edges.map((edge, idx) => {
                const src = kargerSnap.nodes.find((n) => n.id === edge.from);
                const dst = kargerSnap.nodes.find((n) => n.id === edge.to);
                if (!src || !dst) return null;
                const isVertical = Math.abs(src.x - dst.x) < 10;
                const stroke =
                  edge.kind === 'cut'
                    ? 'var(--danger)'
                    : edge.kind === 'contracted'
                    ? 'var(--ok)'
                    : 'var(--accent)';
                const midX = (src.x + dst.x) / 2;
                const midY = (src.y + dst.y) / 2;
                const pillX = isVertical ? (src.x < 400 ? src.x - 80 : src.x + 80) : midX;
                const pillY = isVertical ? midY : edge.labelPos === 'above' ? midY - 26 : midY + 26;

                return (
                  <g key={`k-edge-${idx}`} className="algo08-lab-anim">
                    <line
                      x1={src.x}
                      y1={src.y}
                      x2={dst.x}
                      y2={dst.y}
                      stroke={stroke}
                      strokeWidth={edge.kind === 'cut' ? 2.2 : 2.6}
                      strokeDasharray={edge.kind === 'cut' ? '6 4' : undefined}
                    />
                    <rect
                      x={pillX - 66}
                      y={pillY - 10}
                      width="132"
                      height="18"
                      rx="5"
                      fill="var(--bg-subtle)"
                      stroke={stroke}
                      strokeWidth="1"
                    />
                    <text
                      x={pillX}
                      y={pillY + 3}
                      textAnchor="middle"
                      fontSize="9.2"
                      fontWeight="650"
                      fontFamily="var(--font-mono)"
                      fill={stroke}
                    >
                      {edge.label}
                    </text>
                  </g>
                );
              })}

              {/* Nodes */}
              {kargerSnap.nodes.map((node) => (
                <g key={`k-node-${node.id}`} className="algo08-lab-anim">
                  <rect
                    x={node.x - 42}
                    y={node.y - 22}
                    width="84"
                    height="44"
                    rx="10"
                    fill={`var(--${node.tone}-soft)`}
                    stroke={`var(--${node.tone})`}
                    strokeWidth="1.8"
                  />
                  <text
                    x={node.x}
                    y={node.y + 5}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {node.label}
                  </text>
                </g>
              ))}

              {/* Bottom ledger */}
              <rect x="26" y="226" width="788" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
              <text x="44" y="248" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Vertices Remaining: {kargerSnap.remainingVertices}   |   {kargerSnap.minCutSurvival}
              </text>
            </svg>
          )}

          {/* 2. Reservoir Sampling Algorithm R SVG */}
          {presetId === 'reservoir-r' && resSnap && (
            <svg
              viewBox="0 0 840 270"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`Reservoir sampling Algorithm R state: ${resSnap.stepTitle}`}
            >
              <rect x="10" y="8" width="820" height="254" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="26" y="30" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {resSnap.stepTitle}
              </text>
              <text x="814" y="30" textAnchor="end" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {resSnap.streamTag}
              </text>

              <text x="28" y="54" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Incoming Stream (N = 8):
              </text>
              {resSnap.streamItems.map((item, idx) => {
                const bx = 28 + idx * 99;
                const fill =
                  item.state === 'current' || item.state === 'accepted'
                    ? 'var(--ok-soft)'
                    : item.state === 'rejected'
                    ? 'var(--danger-soft)'
                    : item.state === 'past'
                    ? 'var(--accent-soft)'
                    : 'var(--bg-subtle)';
                const stroke =
                  item.state === 'current' || item.state === 'accepted'
                    ? 'var(--ok)'
                    : item.state === 'rejected'
                    ? 'var(--danger)'
                    : item.state === 'past'
                    ? 'var(--accent)'
                    : 'var(--border-strong)';
                return (
                  <g key={`res-item-${idx}`} className="algo08-lab-anim">
                    <rect x={bx} y="62" width="88" height="44" rx="6" fill={fill} stroke={stroke} strokeWidth="1.5" />
                    <text x={bx + 44} y="82" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {item.label}
                    </text>
                    <text x={bx + 44} y="98" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      {item.state.toUpperCase()}
                    </text>
                  </g>
                );
              })}

              <text x="28" y="132" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Bounded Reservoir R[0..2] (k = 3 slots):
              </text>
              {resSnap.reservoir.map((slot, idx) => {
                const bx = 28 + idx * 266;
                return (
                  <g key={`res-slot-${slot.slot}`} className="algo08-lab-anim">
                    <rect
                      x={bx}
                      y="140"
                      width="250"
                      height="52"
                      rx="7"
                      fill={slot.highlight ? 'var(--ok-soft)' : 'var(--purple-soft)'}
                      stroke={slot.highlight ? 'var(--ok)' : 'var(--purple)'}
                      strokeWidth="1.7"
                    />
                    <text x={bx + 125} y="162" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      R[{slot.slot}] = {slot.value}
                    </text>
                    <text x={bx + 125} y="180" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      {slot.highlight ? 'UPDATED THIS STEP' : 'SURVIVED'}
                    </text>
                  </g>
                );
              })}

              <rect x="28" y="208" width="784" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
              <text x="44" y="232" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {resSnap.rngDraw}   |   {resSnap.inclusionProb}
              </text>
            </svg>
          )}

          {/* 3. MinHash + LSH Banding SVG */}
          {presetId === 'minhash-lsh' && lshSnap && (
            <svg
              viewBox="0 0 840 270"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`MinHash and LSH banding comparison: ${lshSnap.stepTitle}`}
            >
              <rect x="10" y="8" width="820" height="254" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="26" y="30" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {lshSnap.stepTitle}
              </text>
              <text x="814" y="30" textAnchor="end" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                {lshSnap.bandTag}
              </text>

              {/* Two Band Containers */}
              {[0, 1].map((bandIdx) => {
                const bx = 28 + bandIdx * 398;
                const matched = lshSnap.bandMatches[bandIdx];
                return (
                  <g key={`band-box-${bandIdx}`} className="algo08-lab-anim">
                    <rect
                      x={bx}
                      y="46"
                      width="384"
                      height="148"
                      rx="8"
                      fill={matched ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                      stroke={matched ? 'var(--ok)' : 'var(--border-strong)'}
                      strokeWidth="1.5"
                    />
                    <text x={bx + 16} y="68" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill={matched ? 'var(--ok)' : 'var(--text)'}>
                      Band {bandIdx} (r = 3 rows) {matched ? '— IDENTICAL BUCKET' : ''}
                    </text>
                    {[0, 1, 2].map((offset) => {
                      const rowIdx = bandIdx * 3 + offset;
                      const valA = lshSnap.sigA[rowIdx];
                      const valB = lshSnap.sigB[rowIdx];
                      const rowEqual = valA === valB;
                      const rx = bx + 16 + offset * 120;
                      return (
                        <g key={`row-${rowIdx}`}>
                          <rect
                            x={rx}
                            y="82"
                            width="110"
                            height="94"
                            rx="6"
                            fill="var(--bg-elevated)"
                            stroke={rowEqual ? 'var(--ok)' : 'var(--danger)'}
                            strokeWidth="1.3"
                          />
                          <text x={rx + 55} y="102" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                            h_{rowIdx}
                          </text>
                          <text x={rx + 55} y="124" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                            A: {valA}
                          </text>
                          <text x={rx + 55} y="146" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                            B: {valB}
                          </text>
                          <text x={rx + 55} y="166" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={rowEqual ? 'var(--ok)' : 'var(--danger)'}>
                            {rowEqual ? 'MATCH' : 'DIFF'}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                );
              })}

              <rect x="28" y="210" width="784" height="38" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
              <text x="44" y="233" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {lshSnap.jaccardEst}   |   {lshSnap.candidateProb}
              </text>
            </svg>
          )}

          {/* 4. Misra-Gries Heavy Hitters SVG */}
          {presetId === 'misra-gries' && misraSnap && (
            <svg
              viewBox="0 0 840 270"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label={`Misra-Gries heavy hitter counter state: ${misraSnap.stepTitle}`}
            >
              <rect x="10" y="8" width="820" height="254" rx="9" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="26" y="30" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {misraSnap.stepTitle}
              </text>
              <text x="814" y="30" textAnchor="end" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {misraSnap.streamTag}
              </text>

              <text x="28" y="54" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Stream Sequence (A x4, B x1, C x1, D x1, E x1):
              </text>
              {misraSnap.streamItems.map((item, idx) => {
                const bx = 28 + idx * 99;
                const fill =
                  item.state === 'current'
                    ? 'var(--warn-soft)'
                    : item.state === 'done'
                    ? 'var(--accent-soft)'
                    : 'var(--bg-subtle)';
                const stroke =
                  item.state === 'current'
                    ? 'var(--warn)'
                    : item.state === 'done'
                    ? 'var(--accent)'
                    : 'var(--border-strong)';
                return (
                  <g key={`mg-item-${idx}`} className="algo08-lab-anim">
                    <rect x={bx} y="62" width="88" height="44" rx="6" fill={fill} stroke={stroke} strokeWidth="1.5" />
                    <text x={bx + 44} y="84" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {item.label}
                    </text>
                    <text x={bx + 44} y="99" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      pos {idx}
                    </text>
                  </g>
                );
              })}

              <text x="28" y="132" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Bounded Summary Counters (at most k - 1 = 2 keys):
              </text>
              {[0, 1].map((slotIdx) => {
                const c = misraSnap.counters[slotIdx];
                const bx = 28 + slotIdx * 400;
                return (
                  <g key={`mg-slot-${slotIdx}`} className="algo08-lab-anim">
                    <rect
                      x={bx}
                      y="140"
                      width="384"
                      height="52"
                      rx="7"
                      fill={c ? `var(--${c.tone}-soft)` : 'var(--bg-subtle)'}
                      stroke={c ? `var(--${c.tone})` : 'var(--border-strong)'}
                      strokeWidth="1.6"
                      strokeDasharray={c ? undefined : '4 3'}
                    />
                    <text x={bx + 192} y="164" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {c ? `key "${c.key}" : count = ${c.count}` : `[empty counter slot ${slotIdx}]`}
                    </text>
                    <text x={bx + 192} y="182" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      {c ? 'Retained candidate' : 'Available without eviction'}
                    </text>
                  </g>
                );
              })}

              <rect x="28" y="208" width="784" height="40" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
              <text x="44" y="232" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Full-Map Decrement Rounds: {misraSnap.evictions}   |   {misraSnap.guaranteeText}
              </text>
            </svg>
          )}
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.isOkVerdict && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && !preset.isOkVerdict && (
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
                  <strong>Verdict:</strong> {preset.truthLabel} — {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span
                    style={{
                      color: predictionMatched ? 'var(--ok)' : 'var(--danger)',
                      fontWeight: 700,
                    }}
                  >
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${
                          preset.predictionOptions.find((o) => o.id === prediction)?.label ?? prediction
                        }) differed`}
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
