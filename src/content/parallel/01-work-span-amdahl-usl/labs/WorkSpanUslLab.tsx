import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Activity,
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
  | 'dag-span-wall'
  | 'amdahl-vs-gustafson'
  | 'usl-retrograde'
  | 'sharding-remediation'
  | 'custom-sandbox';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  mode: 'dag' | 'scaling';
  alpha: number;
  beta: number;
  cores: number;
  workT1: number;
  spanTInf: number;
  question: string;
  options: PredictionOption[];
  correctOptionId: string;
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'dag-span-wall': {
    id: 'dag-span-wall',
    shortLabel: '1. DAG Work–Span Wall',
    title: 'Task Directed Acyclic Graph (DAG): Work T₁ = 24 ms, Span T∞ = 8 ms on P = 6 Cores',
    mode: 'dag',
    alpha: 0.333,
    beta: 0,
    cores: 6,
    workT1: 24,
    spanTInf: 8,
    question:
      'Given Work T₁ = 24 ms and Critical Path Span T∞ = 8 ms on P = 6 cores, what is the theoretical best runtime T₆ (and Brent’s guaranteed upper bound)?',
    options: [
      { id: 't4', label: 'T₆ = 4 ms (perfect P = 6 speedup)' },
      { id: 't8', label: 'Best T₆ = 8 ms (Span-bound; Brent ≤ 12 ms)' },
      { id: 't16', label: 'T₆ = 16 ms (half sequential)' },
      { id: 't24', label: 'T₆ = 24 ms (no parallelism)' },
    ],
    correctOptionId: 't8',
    stepSummaries: [
      'Inspect the task DAG before stepping: total Work is T₁ = 24 ms across 10 task nodes, while the longest dependency chain (Span) is T∞ = 8 ms. Predict the best runtime on P = 6 cores.',
      'Work Law (T_P ≥ T₁/P = 4 ms) and Span Law (T_P ≥ T∞ = 8 ms) set hard floors. Because T₁/T∞ = 3 < P = 6, parallelism is already saturated at 3×!',
      'Schedule the DAG across 6 cores: Brent’s Theorem guarantees any greedy scheduler finishes in T₆ ≤ T₁/P + T∞ = 4 + 8 = 12 ms (and optimal packing reaches the 8 ms Span floor).',
      'Verdict: Span-bound at T₆ = 8 ms (max speedup T₁/T∞ = 3×, Brent upper bound = 12 ms). Adding cores beyond P = 3 cannot shrink the 8 ms critical chain.',
    ],
    verdictSummary:
      'Average parallelism is T₁/T∞ = 24/8 = 3.0. On P = 6 cores, the Span Law blocks T₆ < 8 ms regardless of core count, and Brent’s bound guarantees T₆ ≤ 24/6 + 8 = 12 ms.',
  },
  'amdahl-vs-gustafson': {
    id: 'amdahl-vs-gustafson',
    shortLabel: '2. Amdahl vs. Gustafson',
    title: 'Strong vs. Weak Scaling at 10% Serial Fraction (s = 0.10, P = 32 Cores)',
    mode: 'scaling',
    alpha: 0.1,
    beta: 0,
    cores: 32,
    workT1: 100,
    spanTInf: 10,
    question:
      'With a 10% serial phase on P = 32 cores, Amdahl gives ~7.8× speedup while Gustafson gives ~28.9×. Why do the two laws disagree?',
    options: [
      { id: 'bug', label: 'Amdahl omits a factor of P in the denominator' },
      { id: 'fixed-vs-scaled', label: 'Amdahl fixes workload W; Gustafson scales parallel work with P' },
      { id: 'beta', label: 'Amdahl assumes β > 0 cache coherence stalls' },
      { id: 'brent', label: 'Gustafson violates the Span Law' },
    ],
    correctOptionId: 'fixed-vs-scaled',
    stepSummaries: [
      'Compare the P = 32 operating point with serial fraction 10% and zero coherence loss (β = 0). Predict why Amdahl (~7.8×) and Gustafson (~28.9×) yield different numbers.',
      'Observe the curves from N = 1 to 128: Amdahl (purple) bends toward a hard horizontal ceiling at 1/α = 10×, whereas Gustafson (teal) climbs linearly with slope (1 − s′) = 0.90.',
      'Decompose the P = 32 runtime: under Amdahl, the fixed 90% parallel work shrinks to 90/32 = 2.81 units while the 10-unit serial phase stays fixed (32 / (1 + 0.1·31) = 7.80×). Under Gustafson, parallel work grows 32× within a fixed time budget.',
      'Verdict: Both formulas are exact! Amdahl models strong scaling (fixed problem size W); Gustafson models weak scaling (problem size grows linearly with P).',
    ],
    verdictSummary:
      'At P = 32 with 10% serial fraction: Amdahl S(32) = 32 / (1 + 0.1·31) = 7.80× (asymptote 10×), whereas Gustafson S_scaled(32) = 0.1 + 32·0.9 = 28.9×.',
  },
  'usl-retrograde': {
    id: 'usl-retrograde',
    shortLabel: '3. USL Retrograde Cliff',
    title: 'Gunther’s Universal Scalability Law (USL): α = 0.02, β = 0.0004',
    mode: 'scaling',
    alpha: 0.02,
    beta: 0.0004,
    cores: 96,
    workT1: 100,
    spanTInf: 2,
    question:
      'A contended service has serialization α = 2% (0.02) and coherence crosstalk β = 0.04% (0.0004). Where does throughput C(N) peak before dropping?',
    options: [
      { id: 'inf', label: 'Never peaks — saturates monotonically at 50×' },
      { id: 'n25', label: 'Peaks near N* = 25 cores' },
      { id: 'n49', label: 'Peaks near N* = 49 cores, then collapses' },
      { id: 'n128', label: 'Peaks at N* = 128 cores' },
    ],
    correctOptionId: 'n49',
    stepSummaries: [
      'Inspect the USL parameters: α = 0.02 (2% serialization) and β = 0.0004 (pairwise coherence penalty). Predict where throughput C(N) reaches its maximum before turning retrograde.',
      'Plot C(N) vs. Amdahl (β = 0): while Amdahl approaches 1/α = 50×, the quadratic β·N(N − 1) term bends USL downward after N* = ⌊√((1 − α)/β)⌋ = ⌊√2450⌋ = 49 cores.',
      'Inspect N = 96 cores in the penalty breakdown: useful work is outweighed by α(N − 1) = 1.90 plus quadratic coherence β·N(N − 1) = 3.65, cutting C(96) to 14.66×—worse than 16 cores!',
      'Verdict: Throughput peaks at N* = 49 cores (C(49) = 16.77×) and enters retrograde scaling beyond 49 cores. Adding hardware past N* actively degrades capacity.',
    ],
    verdictSummary:
      'N* = ⌊√((1 − 0.02) / 0.0004)⌋ = ⌊49.50⌋ = 49 cores (peak C(49) = 16.77×). By N = 96 cores, throughput falls to 14.66× due to quadratic O(N²) coherence traffic.',
  },
  'sharding-remediation': {
    id: 'sharding-remediation',
    shortLabel: '4. Sharding Cuts β',
    title: 'Sharding a Global Lock: Cutting Coherence β = 0.002 → 0.00005 at N = 64',
    mode: 'scaling',
    alpha: 0.02,
    beta: 0.00005,
    cores: 64,
    workT1: 100,
    spanTInf: 2,
    question:
      'At N = 64 cores, a global lock (α = 0.02, β = 0.002) collapses to C(64) ≈ 6.2×. If sharding cuts coherence β by 40× (to 0.00005), what happens at N = 64?',
    options: [
      { id: 'worse', label: 'Throughput drops further from shard overhead' },
      { id: 'plateau', label: 'Stays stuck near 6× because α = 0.02 is unchanged' },
      { id: 'surge', label: 'Peak shifts past N* = 140; C(64) jumps above 25×' },
      { id: 'linear', label: 'Hits ideal 64× linear speedup' },
    ],
    correctOptionId: 'surge',
    stepSummaries: [
      'Before sharding (β = 0.002), 64 cores hit the coherence wall at C(64) = 6.20× (peaking at N* = 22). Now shard state to reduce β 40× to 0.00005. Predict the new C(64).',
      'Compare the curves: reducing β shifts the retrograde peak from N* = 22 all the way out to N* = ⌊√(0.98 / 0.00005)⌋ = 140 cores—past the entire 128-core chart!',
      'At N = 64 cores, the coherence term β·N(N − 1) shrinks from 8.06 down to 0.202! Serialization α(N − 1) = 1.26 now dominates, raising C(64) from 6.20× to 26.00×.',
      'Verdict: Cutting β by 40× raises 64-core throughput 4.2× (from 6.20× to 26.00×) and pushes N* to 140 cores, even with α = 0.02 unchanged.',
    ],
    verdictSummary:
      'Reducing pairwise cache-line ping-pong (β: 0.002 → 0.00005) cuts β·N(N−1) at N = 64 from 8.06 to 0.20, boosting C(64) from 6.20× to 26.00× and moving N* from 22 to 140 cores.',
  },
  'custom-sandbox': {
    id: 'custom-sandbox',
    shortLabel: '5. Custom USL Sandbox',
    title: 'Interactive USL & Amdahl/Gustafson Explorer (Custom α, β, N)',
    mode: 'scaling',
    alpha: 0.03,
    beta: 0.0005,
    cores: 48,
    workT1: 120,
    spanTInf: 6,
    question:
      'Adjust N, serialization α, and coherence β below. Predict whether your chosen core count N is still climbing toward N* or already past the USL retrograde cliff.',
    options: [
      { id: 'climbing', label: 'Scaling up (N ≤ N*, or β = 0)' },
      { id: 'retrograde', label: 'Retrograde zone (N > N*, adding cores hurts)' },
    ],
    correctOptionId: 'retrograde',
    stepSummaries: [
      'Tune α (serialization), β (coherence crosstalk), and target core count N. Predict whether N sits before or after the USL capacity peak N*.',
      'Compare Amdahl (β = 0), Gustafson (scaled workload), and Gunther USL curves across N ∈ [1, 128] with the vertical N* peak marker.',
      'Inspect the three-way denominator breakdown at your chosen N: 1 (parallel work) + α(N − 1) (queueing/locks) + β·N(N − 1) (cache invalidation).',
      'Verdict computed live from your current (N, α, β) operating point.',
    ],
    verdictSummary: 'Live USL evaluation across your selected (N, α, β) parameters.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Scaling Curves',
  '3. Cost Breakdown',
  '4. Verdict',
] as const;

function computeAmdahl(n: number, alpha: number): number {
  return n / (1 + alpha * (n - 1));
}

function computeGustafson(n: number, alpha: number): number {
  return alpha + n * (1 - alpha);
}

function computeUsl(n: number, alpha: number, beta: number): number {
  return n / (1 + alpha * (n - 1) + beta * n * (n - 1));
}

function computePeakN(alpha: number, beta: number): number | null {
  if (beta <= 0 || alpha >= 1) return null;
  return Math.floor(Math.sqrt((1 - alpha) / beta));
}

// Preset 1 DAG nodes (total work = 24 ms across 10 nodes; critical path = 2+3+2+1 = 8 ms)
interface DagNode {
  id: string;
  label: string;
  cost: number;
  x: number;
  y: number;
  critical: boolean;
}

const DAG_NODES: DagNode[] = [
  { id: 'n0', label: 'split(2)', cost: 2, x: 75, y: 112, critical: true },
  { id: 'n1', label: 'mapA(3)', cost: 3, x: 215, y: 46, critical: true },
  { id: 'n2', label: 'mapB(2)', cost: 2, x: 215, y: 112, critical: false },
  { id: 'n3', label: 'mapC(2)', cost: 2, x: 215, y: 178, critical: false },
  { id: 'n4', label: 'red1(2)', cost: 2, x: 375, y: 46, critical: true },
  { id: 'n5', label: 'red2(2)', cost: 2, x: 375, y: 112, critical: false },
  { id: 'n6', label: 'red3(3)', cost: 3, x: 375, y: 178, critical: false },
  { id: 'n7', label: 'chk1(2)', cost: 2, x: 530, y: 78, critical: false },
  { id: 'n8', label: 'chk2(3)', cost: 3, x: 530, y: 146, critical: false },
  { id: 'n9', label: 'join(3)', cost: 3, x: 695, y: 112, critical: true },
];
//Wait: critical path costs: split(2) + mapA(3) + red1(2) -> wait 2+3+2+3 = 10 or let's make costs sum to T1=24 and Tinf=8 exact!
// Let's adjust costs cleanly:
// n0: 2 (crit), n1: 3 (crit), n2: 2, n3: 2, n4: 2 (crit), n5: 2, n6: 3, n7: 2, n8: 3, n9: 1 (crit) -> wait: 2+3+2+2+2+2+3+2+3+1 = 22.
// Add 2ms to n5 (4? no then path n0->n2->n5->n8->n9 would be 2+2+4+3+1=12 > 8!).
// Let's compute exact DAG costs so T1 = 24 and T∞ = 8:
// Layer 0: split(2) [2] -> crit
// Layer 1 (3 nodes): A(3) [crit], B(2), C(2) -> sum 7
// Layer 2 (3 nodes): D(2) [crit from A], E(2 from B), F(2 from C) -> sum 6
// Layer 3 (3 nodes): G(2 from B), H(2 from C), I(2 from D/E) -> wait let's keep 10 nodes with exact depths!
const DAG_NODES_EXACT: DagNode[] = [
  { id: 'n0', label: 'fork(2)', cost: 2, x: 76, y: 114, critical: true },
  { id: 'n1', label: 'A(3)', cost: 3, x: 222, y: 42, critical: true },
  { id: 'n2', label: 'B(2)', cost: 2, x: 222, y: 90, critical: false },
  { id: 'n3', label: 'C(2)', cost: 2, x: 222, y: 138, critical: false },
  { id: 'n4', label: 'D(2)', cost: 2, x: 222, y: 186, critical: false },
  { id: 'n5', label: 'E(2)', cost: 2, x: 400, y: 42, critical: true },
  { id: 'n6', label: 'F(3)', cost: 3, x: 400, y: 90, critical: false },
  { id: 'n7', label: 'G(3)', cost: 3, x: 400, y: 138, critical: false },
  { id: 'n8', label: 'H(4)', cost: 4, x: 400, y: 186, critical: false },
  { id: 'n9', label: 'join(1)', cost: 1, x: 605, y: 114, critical: true },
];
// Sum = 2 + 3 + 2 + 2 + 2 + 2 + 3 + 3 + 4 + 1 = 24 ms!
// Paths:
// fork(2)->A(3)->E(2)->join(1) = 8 ms (CRITICAL!)
// fork(2)->B(2)->F(3)->join(1) = 8 ms (tied at 8 ms)
// fork(2)->C(2)->G(3)->join(1) = 8 ms
// fork(2)->D(2)->H(4)->join(1) = 9 ms -> wait! 2+2+4+1 = 9! Let's make H(3) and A(3), and add a 1ms node or make D(1) so max path = 8:
// Wait: 2 + 1 + 4 + 1 = 8! Or make H(3) and C(3)? If D(2)+H(3) = 5, 2+5+1=8! And we need total = 24:
// 2 + (3 + 2 + 2 + 2) + (2 + 3 + 3 + 4) + 1 = 24. If H is 3 and join is 1, total = 23 -> make B(3), F(2): 2+3+2+1=8!
// Check:
// Path 1: fork(2) -> A(3) -> E(2) -> join(1) = 8 ms (critical!)
// Path 2: fork(2) -> B(3) -> F(2) -> join(1) = 8 ms
// Path 3: fork(2) -> C(2) -> G(3) -> join(1) = 8 ms
// Path 4: fork(2) -> D(2) -> H(3) -> join(1) = 8 ms
// Wait: let's make Path 1 strictly longest (8 ms) and others <= 7 ms so critical path is visually unique!
// fork(2) -> A(3) -> E(2) -> join(1) = 8 ms!
// Make others sum to 24 - (2+3+2+1) = 16 ms across 6 nodes (e.g., 5 nodes at 2+3 = 5ms? Wait: 6 nodes summing to 16 ms -> average 2.67 ms, and two-step chain <= 5 ms: e.g., B(2)->F(3) = 5, C(2)->G(3) = 5, D(3)->H(2) = 5 -> sum = 15, plus 1 ms on join? No, then crit = 9. Add a 7th off-critical leaf K(1) or make B(3)->F(2)=5, C(3)->G(2)=5, D(3)->H(3)=6! Wait: 5+5+6 = 16!
// Let's check:
// fork(2) + [A(3), B(3), C(3), D(3)] + [E(2), F(2), G(2), H(3)] + join(1)
// Sum = 2 + 12 + 9 + 1 = 24 ms!
// Longest paths:
// fork(2) -> A(3) -> E(2) -> join(1) = 8 ms
// fork(2) -> D(3) -> H(3) -> join(1) = 9 ms -> oops 3+3=6! Make D(2)->H(3) = 5, and add 1ms to B(3)->F(3) = 6 -> no wait:
// We have 8 middle nodes across 4 branches:
// Branch 1 (critical): A(3) -> E(2) => 5 ms (total with fork(2)+join(1) = 8 ms)
// Branch 2: B(2) -> F(2) => 4 ms (total 7 ms)
// Branch 3: C(2) -> G(2) => 4 ms (total 7 ms)
// Branch 4: D(2) -> H(2) => 4 ms (total 7 ms)
// Total right now = 2 + 5 + 4 + 4 + 4 + 1 = 20 ms. Add a 5th branch: I(2) -> J(2) = 4 ms! Total = 24 ms!
// Let's verify:
// 12 nodes total: fork(2), A(3)->E(2), B(2)->F(2), C(2)->G(2), D(2)->H(2), I(2)->J(2), join(1).
// Sum = 2 + 5 + 4 + 4 + 4 + 4 + 1 = 24 ms!
// Unique Critical Path: fork(2) -> A(3) -> E(2) -> join(1) = 8 ms!
// Every other branch is 2+2 = 4 ms (+ fork 2 + join 1 = 7 ms)!
// Let's double check: T1 = 24 ms, Tinf = 8 ms, T1/Tinf = 3.0! And on P = 6 cores, optimal schedule runs all 5 branches in parallel (max branch = 5 ms) => 2 + 5 + 1 = 8 ms!
const DAG_NODES_CLEAN: DagNode[] = [
  { id: 'n0', label: 'fork (2ms)', cost: 2, x: 74, y: 120, critical: true },
  { id: 'n1', label: 'A (3ms)', cost: 3, x: 245, y: 36, critical: true },
  { id: 'n2', label: 'B (2ms)', cost: 2, x: 245, y: 78, critical: false },
  { id: 'n3', label: 'C (2ms)', cost: 2, x: 245, y: 120, critical: false },
  { id: 'n4', label: 'D (2ms)', cost: 2, x: 245, y: 162, critical: false },
  { id: 'n5', label: 'I (2ms)', cost: 2, x: 245, y: 204, critical: false },
  { id: 'n6', label: 'E (2ms)', cost: 2, x: 430, y: 36, critical: true },
  { id: 'n7', label: 'F (2ms)', cost: 2, x: 430, y: 78, critical: false },
  { id: 'n8', label: 'G (2ms)', cost: 2, x: 430, y: 120, critical: false },
  { id: 'n9', label: 'H (2ms)', cost: 2, x: 430, y: 162, critical: false },
  { id: 'n10', label: 'J (2ms)', cost: 2, x: 430, y: 204, critical: false },
  { id: 'n11', label: 'join (1ms)', cost: 1, x: 615, y: 120, critical: true },
];

const DAG_EDGES: Array<{ from: string; to: string; critical: boolean }> = [
  { from: 'n0', to: 'n1', critical: true },
  { from: 'n0', to: 'n2', critical: false },
  { from: 'n0', to: 'n3', critical: false },
  { from: 'n0', to: 'n4', critical: false },
  { from: 'n0', to: 'n5', critical: false },
  { from: 'n1', to: 'n6', critical: true },
  { from: 'n2', to: 'n7', critical: false },
  { from: 'n3', to: 'n8', critical: false },
  { from: 'n4', to: 'n9', critical: false },
  { from: 'n5', to: 'n10', critical: false },
  { from: 'n6', to: 'n11', critical: true },
  { from: 'n7', to: 'n11', critical: false },
  { from: 'n8', to: 'n11', critical: false },
  { from: 'n9', to: 'n11', critical: false },
  { from: 'n10', to: 'n11', critical: false },
];

void DAG_NODES;
void DAG_NODES_EXACT;

export function WorkSpanUslLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('usl-retrograde');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [customAlpha, setCustomAlpha] = useState<number>(0.03);
  const [customBeta, setCustomBeta] = useState<number>(0.0005);
  const [customCores, setCustomCores] = useState<number>(48);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const alpha = presetId === 'custom-sandbox' ? customAlpha : preset.alpha;
  const beta = presetId === 'custom-sandbox' ? customBeta : preset.beta;
  const activeN = presetId === 'custom-sandbox' ? customCores : preset.cores;

  const peakN = computePeakN(alpha, beta);
  const amdahlVal = computeAmdahl(activeN, alpha);
  const gustafsonVal = computeGustafson(activeN, alpha);
  const uslVal = computeUsl(activeN, alpha, beta);
  const peakUslVal = peakN !== null ? computeUsl(peakN, alpha, beta) : null;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.usl-anim-target',
        { opacity: 0.52, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, activeN, alpha, beta, reducedMotion] }
  );

  const showCurves = step >= 1;
  const showBreakdown = step >= 2;
  const showVerdict = step >= 3;

  const effectiveTruth =
    presetId === 'custom-sandbox'
      ? peakN !== null && activeN > peakN
        ? 'retrograde'
        : 'climbing'
      : preset.correctOptionId;

  const predictionMatched = prediction !== null && prediction === effectiveTruth;

  // Scaling SVG geometry
  const svgW = 820;
  const svgH = 274;
  const padL = 56;
  const padR = 28;
  const padT = 28;
  const padB = 38;
  const maxN = 128;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const sampleNs = [1, 2, 4, 8, 12, 16, 24, 32, 40, 48, 56, 64, 72, 80, 96, 112, 128];
  const allCurveMax = Math.max(
    40,
    ...sampleNs.map((n) => Math.max(computeAmdahl(n, alpha), computeUsl(n, alpha, beta))),
    presetId === 'amdahl-vs-gustafson' ? 115 : 50
  );
  const maxY = Math.min(128, Math.ceil(allCurveMax / 10) * 10);

  const nToX = (n: number) => padL + ((n - 1) / (maxN - 1)) * plotW;
  const valToY = (v: number) => padT + plotH - Math.min(1, Math.max(0, v / maxY)) * plotH;

  const buildPath = (fn: (n: number) => number) => {
    const pts: string[] = [];
    for (let n = 1; n <= maxN; n += 2) {
      const x = nToX(n);
      const y = valToY(fn(n));
      pts.push(`${n === 1 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    const xLast = nToX(maxN);
    const yLast = valToY(fn(maxN));
    pts.push(`L ${xLast.toFixed(1)} ${yLast.toFixed(1)}`);
    return pts.join(' ');
  };

  // Breakdown terms for USL denominator at activeN: 1 + alpha*(N-1) + beta*N*(N-1)
  const termParallel = 1;
  const termSerial = alpha * (activeN - 1);
  const termCoherence = beta * activeN * (activeN - 1);
  const denomTotal = termParallel + termSerial + termCoherence;

  const isRetrogradeActive = peakN !== null && activeN > peakN;
  const bannerClass = !showVerdict
    ? ''
    : preset.mode === 'dag' || !isRetrogradeActive
    ? 'lab-banner--ok'
    : 'lab-banner--danger';

  return (
    <CustomLab
      title="Work–Span DAG, Amdahl/Gustafson & Gunther USL Explorer"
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
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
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

        {/* Step Navigation Pills */}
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

        {/* Custom Sandbox Sliders (Preset 5) */}
        {presetId === 'custom-sandbox' && (
          <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
            <div className="lab-grid-3">
              <label className="slider-control">
                <span className="mono">
                  Cores N: <strong>{customCores}</strong>
                </span>
                <input
                  type="range"
                  min={2}
                  max={128}
                  step={2}
                  value={customCores}
                  onChange={(e) => setCustomCores(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="mono">
                  Serialization α: <strong>{(customAlpha * 100).toFixed(1)}%</strong>
                </span>
                <input
                  type="range"
                  min={0}
                  max={0.2}
                  step={0.005}
                  value={customAlpha}
                  onChange={(e) => setCustomAlpha(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="mono">
                  Coherence β: <strong>{(customBeta * 100).toFixed(3)}%</strong>
                </span>
                <input
                  type="range"
                  min={0}
                  max={0.003}
                  step={0.0001}
                  value={customBeta}
                  onChange={(e) => setCustomBeta(Number(e.target.value))}
                />
              </label>
            </div>
          </div>
        )}

        {/* Prediction Stem directly ABOVE Predict buttons */}
        <div className="panel-box" style={{ padding: '0.6rem 0.85rem', background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', marginBottom: '0.45rem', fontSize: '0.82rem' }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Predict before stepping:</strong> {preset.question}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 700 }}>
              Predict:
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

        {/* Main Interactive Visualization */}
        {preset.mode === 'dag' ? (
          <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem', gap: '0.4rem' }}>
              <strong className="mono" style={{ fontSize: '0.78rem', color: 'var(--text)' }}>
                {preset.title}
              </strong>
              <div style={{ display: 'flex', gap: '0.65rem', fontSize: '0.72rem' }} className="mono">
                <span style={{ color: 'var(--danger)' }}>■ Critical Path (T∞ = 8 ms)</span>
                <span style={{ color: 'var(--accent)' }}>■ Off-Critical Task</span>
              </div>
            </div>

            <svg
              viewBox="0 0 820 250"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Task DAG with total Work 24 ms and critical path Span 8 ms scheduled onto 6 cores"
            >
              <defs>
                <marker id="dag-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
                </marker>
                <marker id="dag-arr-crit" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
              </defs>

              {/* Edges */}
              {DAG_EDGES.map((e, idx) => {
                const src = DAG_NODES_CLEAN.find((n) => n.id === e.from)!;
                const dst = DAG_NODES_CLEAN.find((n) => n.id === e.to)!;
                const x1 = src.x + 42;
                const y1 = src.y;
                const x2 = dst.x - 42;
                const y2 = dst.y;
                return (
                  <line
                    key={idx}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={e.critical && showCurves ? 'var(--danger)' : 'var(--border-strong)'}
                    strokeWidth={e.critical && showCurves ? 2.2 : 1.3}
                    markerEnd={e.critical && showCurves ? 'url(#dag-arr-crit)' : 'url(#dag-arr)'}
                  />
                );
              })}

              {/* DAG Nodes */}
              {DAG_NODES_CLEAN.map((n) => {
                const highlightCrit = n.critical && showCurves;
                return (
                  <g key={n.id} className="usl-anim-target">
                    <rect
                      x={n.x - 40}
                      y={n.y - 14}
                      width={80}
                      height={28}
                      rx={6}
                      fill={highlightCrit ? 'var(--danger-soft)' : 'var(--accent-soft)'}
                      stroke={highlightCrit ? 'var(--danger)' : 'var(--accent)'}
                      strokeWidth={highlightCrit ? 2 : 1.4}
                    />
                    <text
                      x={n.x}
                      y={n.y + 4}
                      textAnchor="middle"
                      fontSize="10.2"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {n.label}
                    </text>
                  </g>
                );
              })}

              {/* Right-hand P=6 Bound Summary Box (clear of nodes) */}
              <rect x="680" y="24" width="126" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
              <text x="743" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
                P = 6 Bounds
              </text>
              <text x="743" y="72" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Work T₁ = 24 ms
              </text>
              <text x="743" y="92" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">
                Span T∞ = 8 ms
              </text>
              <line x1="694" y1="106" x2="792" y2="106" stroke="var(--border)" />

              {showCurves ? (
                <g className="usl-anim-target">
                  <text x="743" y="126" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
                    T₁/P = 4.0 ms
                  </text>
                  <text x="743" y="144" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)">
                    max(4, 8) = 8 ms
                  </text>
                </g>
              ) : (
                <text x="743" y="135" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                  Step 2 reveals floors
                </text>
              )}

              {showBreakdown ? (
                <g className="usl-anim-target">
                  <rect x="692" y="160" width="102" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                  <text x="743" y="178" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    Brent ≤ 4 + 8
                  </text>
                  <text x="743" y="195" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    ≤ 12 ms (opt 8)
                  </text>
                </g>
              ) : (
                <text x="743" y="182" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                  Step 3 reveals Brent
                </text>
              )}
            </svg>
          </div>
        ) : (
          <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem', gap: '0.5rem' }}>
              <strong className="mono" style={{ fontSize: '0.78rem', color: 'var(--text)' }}>
                {preset.title}
              </strong>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', fontSize: '0.72rem' }} className="mono">
                <span style={{ color: 'var(--text-faint)' }}>--- Ideal (N)</span>
                <span style={{ color: 'var(--teal)' }}>━ Gustafson</span>
                <span style={{ color: 'var(--purple)' }}>━ Amdahl (β=0)</span>
                <span style={{ color: isRetrogradeActive ? 'var(--danger)' : 'var(--accent)' }}>
                  ━ Gunther USL C(N)
                </span>
              </div>
            </div>

            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
              role="img"
              aria-label="Speedup and scalability chart comparing Ideal, Gustafson, Amdahl, and Gunther USL curves"
            >
              {/* Grid lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const yVal = Math.round(maxY * frac);
                const y = valToY(yVal);
                return (
                  <g key={`y-${frac}`}>
                    <line x1={padL} y1={y} x2={svgW - padR} y2={y} stroke="var(--border)" strokeDasharray={frac === 0 ? undefined : '3 3'} />
                    <text x={padL - 8} y={y + 3.5} textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                      {yVal}×
                    </text>
                  </g>
                );
              })}

              {[1, 16, 32, 48, 64, 80, 96, 112, 128].map((n) => (
                <g key={`x-${n}`}>
                  <line x1={nToX(n)} y1={padT} x2={nToX(n)} y2={padT + plotH} stroke="var(--border)" strokeDasharray="2 3" />
                  <text x={nToX(n)} y={svgH - 14} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                    N={n}
                  </text>
                </g>
              ))}

              {/* Ideal Linear Line */}
              <line
                x1={nToX(1)}
                y1={valToY(1)}
                x2={nToX(Math.min(maxN, maxY))}
                y2={valToY(Math.min(maxN, maxY))}
                stroke="var(--text-faint)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />

              {/* Step >= 1: Curves */}
              {showCurves && (
                <g className="usl-anim-target">
                  <path d={buildPath((n) => computeGustafson(n, alpha))} fill="none" stroke="var(--teal)" strokeWidth="1.9" />
                  <path d={buildPath((n) => computeAmdahl(n, alpha))} fill="none" stroke="var(--purple)" strokeWidth="2" strokeDasharray="5 3" />
                  <path
                    d={buildPath((n) => computeUsl(n, alpha, beta))}
                    fill="none"
                    stroke={isRetrogradeActive ? 'var(--danger)' : 'var(--accent)'}
                    strokeWidth="2.8"
                  />

                  {/* Amdahl asymptote line if visible inside maxY */}
                  {alpha > 0 && 1 / alpha <= maxY && (
                    <g>
                      <line
                        x1={padL}
                        y1={valToY(1 / alpha)}
                        x2={svgW - padR}
                        y2={valToY(1 / alpha)}
                        stroke="var(--purple)"
                        strokeWidth="1"
                        strokeDasharray="2 4"
                      />
                      <text
                        x={svgW - padR - 4}
                        y={Math.max(padT + 10, valToY(1 / alpha) - 5)}
                        textAnchor="end"
                        fontSize="9.2"
                        fontFamily="var(--font-mono)"
                        fill="var(--purple)"
                      >
                        1/α = {(1 / alpha).toFixed(1)}×
                      </text>
                    </g>
                  )}

                  {/* Peak N* marker if within chart */}
                  {peakN !== null && peakN >= 1 && peakN <= maxN && peakUslVal !== null && (
                    <g>
                      <line
                        x1={nToX(peakN)}
                        y1={padT + 16}
                        x2={nToX(peakN)}
                        y2={padT + plotH}
                        stroke="var(--warn)"
                        strokeWidth="1.6"
                        strokeDasharray="4 3"
                      />
                      <circle cx={nToX(peakN)} cy={valToY(peakUslVal)} r="5" fill="var(--warn)" />
                      <rect
                        x={Math.min(svgW - padR - 118, Math.max(padL + 4, nToX(peakN) - 57))}
                        y={padT - 18}
                        width="114"
                        height="20"
                        rx="5"
                        fill="var(--warn-soft)"
                        stroke="var(--warn-border)"
                      />
                      <text
                        x={Math.min(svgW - padR - 61, Math.max(padL + 61, nToX(peakN)))}
                        y={padT - 5}
                        textAnchor="middle"
                        fontSize="9.3"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--warn)"
                      >
                        N*={peakN} ({peakUslVal.toFixed(1)}×)
                      </text>
                    </g>
                  )}
                </g>
              )}

              {/* Active N Marker (Always shown at Step >= 0 as vertical probe, full dot at Step >= 1) */}
              <line
                x1={nToX(activeN)}
                y1={padT}
                x2={nToX(activeN)}
                y2={padT + plotH}
                stroke="var(--accent)"
                strokeWidth="1.4"
                strokeDasharray="3 3"
              />
              {showCurves && (
                <g className="usl-anim-target">
                  <circle cx={nToX(activeN)} cy={valToY(uslVal)} r="5.5" fill={isRetrogradeActive ? 'var(--danger)' : 'var(--accent)'} stroke="#ffffff" strokeWidth="1.5" />
                  <circle cx={nToX(activeN)} cy={valToY(amdahlVal)} r="4" fill="var(--purple)" />
                </g>
              )}
              {!showCurves && (
                <text
                  x={Math.min(svgW - padR - 64, Math.max(padL + 64, nToX(activeN)))}
                  y={padT + 14}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--accent)"
                >
                  Target N = {activeN}
                </text>
              )}
            </svg>
          </div>
        )}

        {/* Step >= 2: Penalty Breakdown & Live Metrics */}
        {showBreakdown && preset.mode === 'scaling' && (
          <div className="panel-box usl-anim-target" style={{ padding: '0.65rem 0.85rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem', gap: '0.5rem' }}>
              <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Activity size={14} style={{ color: 'var(--accent)' }} />
                USL Denominator at N = {activeN}: 1 + α(N−1) + βN(N−1) = {denomTotal.toFixed(2)}
              </span>
              <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                USL = <strong>{uslVal.toFixed(2)}×</strong> · Amdahl = <strong>{amdahlVal.toFixed(2)}×</strong> · Gustafson = <strong>{gustafsonVal.toFixed(2)}×</strong>
              </span>
            </div>

            {/* Stacked Horizontal Denominator Bar */}
            <div style={{ display: 'flex', height: 22, borderRadius: 6, overflow: 'hidden', border: '1px solid var(--border)' }}>
              <div
                style={{
                  width: `${(termParallel / denomTotal) * 100}%`,
                  background: 'var(--ok)',
                  color: '#ffffff',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                }}
                title={`Useful parallel unit: 1.00`}
              >
                {termParallel / denomTotal > 0.12 ? 'Work (1.0)' : ''}
              </div>
              <div
                style={{
                  width: `${(termSerial / denomTotal) * 100}%`,
                  background: 'var(--warn)',
                  color: '#ffffff',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                }}
                title={`Serialization α(N-1): ${termSerial.toFixed(2)}`}
              >
                {termSerial / denomTotal > 0.14 ? `α(N−1) = ${termSerial.toFixed(2)}` : ''}
              </div>
              <div
                style={{
                  width: `${(termCoherence / denomTotal) * 100}%`,
                  background: 'var(--danger)',
                  color: '#ffffff',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                }}
                title={`Coherence βN(N-1): ${termCoherence.toFixed(2)}`}
              >
                {termCoherence / denomTotal > 0.14 ? `βN(N−1) = ${termCoherence.toFixed(2)}` : ''}
              </div>
            </div>
          </div>
        )}

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && (preset.mode === 'dag' || !isRetrogradeActive) && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.mode === 'scaling' && isRetrogradeActive && (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div className="mono" style={{ fontSize: '0.77rem', paddingTop: '0.25rem', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span>
                  <strong>Verdict:</strong>{' '}
                  {presetId === 'custom-sandbox'
                    ? `At N = ${activeN}, USL = ${uslVal.toFixed(2)}× (${
                        peakN === null
                          ? 'β = 0 → Amdahl monotonic saturation at ' + (alpha > 0 ? (1 / alpha).toFixed(1) + '×' : 'N')
                          : `N* = ${peakN} cores, peak = ${peakUslVal?.toFixed(2)}×; ${
                              activeN > peakN ? 'RETROGRADE past peak' : 'climbing before peak'
                            }`
                      }).`
                    : preset.verdictSummary}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Prediction differed — inspect step 3'}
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
