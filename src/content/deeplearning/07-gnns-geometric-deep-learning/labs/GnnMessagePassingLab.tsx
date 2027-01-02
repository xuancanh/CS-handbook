import { useMemo, useRef, useState } from 'react';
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
  | 'oversmoothing'
  | 'oversquashing'
  | 'wl-gin'
  | 'e3-equivariance';

type WlMode = 'c6-vs-2c3' | 'multiset';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  predictionPrompt: string;
  options: PredictionOption[];
  truth: string;
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
  isOkVerdict: boolean;
}

const PRESETS: Record<PresetId, LabPreset> = {
  oversmoothing: {
    id: 'oversmoothing',
    shortLabel: '1. Over-Smoothing & Dirichlet Energy',
    title: 'Exponential Feature Collapse Across Deep Normalized-Laplacian GCN Layers',
    subtitle: '6-node two-cluster graph (K₃–bridge–K₃), scalar features h⁽⁰⁾ = [+1,+1,+1,−1,−1,−1]',
    predictionPrompt:
      'Without residual connections (α = 0) or PairNorm, what happens to the Dirichlet energy E(H⁽ˡ⁾) as message-passing depth L grows from 0 to 16?',
    options: [
      { id: 'grow', label: 'It grows exponentially because each layer adds more neighbors to every node' },
      { id: 'collapse', label: 'It decays exponentially toward 0 as every node collapses onto the degree-weighted stationary vector' },
      { id: 'constant', label: 'It remains strictly constant because D⁻¹/²AD⁻¹/² is orthogonal' },
    ],
    truth: 'collapse',
    stepSummaries: [
      'Two opposing communities start sharply separated (+1.0 vs. −1.0). Predict what happens after 16 rounds of pure GCN smoothing.',
      'The symmetrically normalized adjacency Ã = D̃⁻¹/²ÂD̃⁻¹/² has eigenvalues bounded in (−1, 1] with unique stationary mode v₀ ∝ √d̃.',
      'Repeated multiplication shrinks every high-frequency eigencomponent by λᵢˡ → 0, collapsing Dirichlet energy E(H⁽ˡ⁾) and wiping out cluster contrast.',
      'Adding initial residual α (GCNII-style) or PairNorm breaks the contraction toward ker(L̃), preserving nonzero cluster separation even at L = 16.',
    ],
    verdictSummary:
      'Pure Laplacian smoothing kills high-frequency signals exponentially; initial residuals (α > 0) or PairNorm anchor node variance across depth.',
    isOkVerdict: true,
  },
  oversquashing: {
    id: 'oversquashing',
    shortLabel: '2. Over-Squashing & Curvature Rewiring',
    title: 'Dumbbell Bridge Bottleneck, Balanced Forman Curvature & SDRF Rewiring',
    subtitle: '8-node dumbbell (K₄–bridge(3,4)–K₄), measuring Ric(i,j) & cross-bridge Jacobian (Ãᴸ)₇,₀',
    predictionPrompt:
      'In the unrewired dumbbell graph, what is the Balanced Forman Curvature Ric(3,4) on the single bridge edge, and how does adding a cross-bridge shortcut affect long-range sensitivity?',
    options: [
      { id: 'pos-block', label: 'Ric(3,4) > +1.0 (spherical clique), so shortcuts make over-squashing worse' },
      { id: 'neg-help', label: 'Ric(3,4) = −1.00 (negative bottleneck); adding shortcuts raises Ric(3,4) and amplifies (Ãᴸ)₇,₀' },
      { id: 'zero-no', label: 'Ric(3,4) = 0.00 (flat grid), so curvature has no effect on Jacobian propagation' },
    ],
    truth: 'neg-help',
    stepSummaries: [
      'Inspect the 8-node dumbbell graph: nodes 0–3 form a K₄ clique, nodes 4–7 form a K₄ clique, connected only by bridge edge (3, 4).',
      'Bridge endpoints have d₃ = d₄ = 4 with zero shared triangles or 4-cycles, yielding negative curvature Ric(3,4) = 2/4 + 2/4 − 2 = −1.00.',
      'Signals from node 0 must squeeze through node 3 → 4 to reach node 7. The Jacobian sensitivity (Ãᴸ)₇,₀ decays steeply compared to intra-clique pairs.',
      'Surgically adding 1–2 cross-bridge shortcuts (SDRF/BORF style) creates triangles/4-cycles on (3,4), lifting curvature and dramatically increasing cross-cluster sensitivity.',
    ],
    verdictSummary:
      'Negative curvature marks structural bottlenecks where exponential neighborhoods squash into one vector; curvature-guided rewiring restores long-range Jacobian flow.',
    isOkVerdict: true,
  },
  'wl-gin': {
    id: 'wl-gin',
    shortLabel: '3. 1-WL Ceiling & GIN vs. Mean/Max',
    title: '1-Weisfeiler–Lehman Color Refinement & Multiset Aggregator Injectivity',
    subtitle: 'Compare C₆ vs. 2×C₃ (1-WL failure) and multiset {B, B, R} vs. {B, R} (GIN vs. MEAN/MAX)',
    predictionPrompt:
      'Why do BOTH 1-WL color refinement and a maximally expressive GIN fail to distinguish a 6-cycle (C₆) from two disjoint triangles (C₃ ⊔ C₃)?',
    options: [
      { id: 'regular', label: 'Both graphs are 2-regular: every node has identical degree and identical neighbor-color multiset at every iteration k' },
      { id: 'edges', label: 'C₆ has more edges than C₃ ⊔ C₃, so GIN ignores the extra edge' },
      { id: 'overflow', label: 'Hash collisions occur only when vertex count exceeds 5' },
    ],
    truth: 'regular',
    stepSummaries: [
      'Switch between the C₆ vs. 2×C₃ structural test and the neighborhood multiset test comparing SUM (GIN), MEAN, and MAX.',
      'At iteration k = 0, every vertex holds color c₀. In C₆ and 2×C₃, every node has exactly two c₀ neighbors — multiset (c₀, {c₀, c₀}) everywhere.',
      'By induction, every refinement round k yields the exact same histogram of 6 identical colors on both graphs — even though one has 0 triangles and the other has 2.',
      'Switching to the multiset view shows why GIN still dominates 1-WL graphs: SUM uniquely separates multiplicity, while MEAN and MAX collapse distinct multisets.',
    ],
    verdictSummary:
      'MPNNs are upper-bounded by 1-WL (blind to C₆ vs. 2×C₃), while SUM aggregation (GIN) avoids MEAN/MAX multiset collisions within 1-WL.',
    isOkVerdict: true,
  },
  'e3-equivariance': {
    id: 'e3-equivariance',
    shortLabel: '4. E(3) vs. SE(3) & Chirality',
    title: 'Chiral Tetrahedron Under 3D Rotation R ∈ SO(3), Translation t & Mirror Reflection P',
    subtitle: 'Comparing Raw MLP vs. EGNN (E(3) invariant distances) vs. Signed Triple-Product (SE(3))',
    predictionPrompt:
      'When you toggle Mirror Reflection P: (x,y,z) ↦ (−x,y,z) on a chiral carbon center, which model preserves invariance under proper rotation R ∈ SO(3) while still distinguishing L- from D-enantiomers?',
    options: [
      { id: 'mlp', label: 'Raw coordinate MLP, because linear layers memorize every rotation' },
      { id: 'egnn', label: 'Distance-only EGNN (E(3)), because ||xᵢ − xⱼ||² flips sign under reflection' },
      { id: 'se3', label: 'SE(3) model using signed triple product det([v₁, v₂, v₃]), invariant under R ∈ SO(3) yet odd under reflection P' },
    ],
    truth: 'se3',
    stepSummaries: [
      'Rotate the tetrahedral molecule by angle θ, add translation t, and observe energy scalar E and predicted force vector F on atom A.',
      'The raw coordinate MLP drifts wildly under both rotation and translation: neither scalar E nor vector F respects Euclidean symmetry.',
      'EGNN depends strictly on squared distances ||xᵢ − xⱼ||² and displacements (xᵢ − xⱼ), staying exact under E(3) — but energy E is identical for mirror-image enantiomers!',
      'Adding the pseudoscalar triple product det([v₁, v₂, v₃]) keeps E invariant under SO(3) (det R = +1) yet flips sign under reflection (det P = −1), separating L vs. D chirality.',
    ],
    verdictSummary:
      'EGNN achieves E(3) equivariance via pairwise distances; SE(3) chiral sensitivity requires orientation-odd terms (triple product or odd-parity spherical harmonics).',
    isOkVerdict: true,
  },
};

const PRESET_ORDER: PresetId[] = ['oversmoothing', 'oversquashing', 'wl-gin', 'e3-equivariance'];
const STEP_LABELS = ['1. Predict', '2. Compute', '3. Observe', '4. Synthesize'];

// ---- Preset 1 Math: 6-node K3-bridge-K3 ----
const OS_POS: Array<[number, number]> = [
  [70, 56],
  [70, 148],
  [148, 102],
  [242, 102],
  [320, 56],
  [320, 148],
];
const OS_EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [0, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [3, 5],
];
const OS_H0 = [1.0, 1.0, 1.0, -1.0, -1.0, -1.0];

function buildNormalizedAdj(n: number, edges: Array<[number, number]>, selfLoops = true): number[][] {
  const A = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  for (const [u, v] of edges) {
    A[u][v] = 1;
    A[v][u] = 1;
  }
  if (selfLoops) {
    for (let i = 0; i < n; i++) A[i][i] = 1;
  }
  const deg = A.map((row) => row.reduce((a, b) => a + b, 0));
  const Ahat = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (A[i][j] > 0) {
        Ahat[i][j] = A[i][j] / Math.sqrt(deg[i] * deg[j]);
      }
    }
  }
  return Ahat;
}

function dirichletEnergy(h: number[], edges: Array<[number, number]>, n: number): number {
  const deg = new Array<number>(n).fill(1); // self-loop included
  for (const [u, v] of edges) {
    deg[u] += 1;
    deg[v] += 1;
  }
  let e = 0;
  for (const [u, v] of edges) {
    const diff = h[u] / Math.sqrt(deg[u]) - h[v] / Math.sqrt(deg[v]);
    e += diff * diff;
  }
  return e;
}

function simulateOverSmoothing(alpha: number, usePairNorm: boolean, maxL: number) {
  const n = 6;
  const Ahat = buildNormalizedAdj(n, OS_EDGES, true);
  const history: number[][] = [OS_H0.slice()];
  const energies: number[] = [dirichletEnergy(OS_H0, OS_EDGES, n)];
  const variances: number[] = [1.0];

  let cur = OS_H0.slice();
  const baseScale = Math.sqrt(cur.reduce((acc, v) => acc + v * v, 0) / n);

  for (let l = 1; l <= maxL; l++) {
    const next = new Array<number>(n).fill(0);
    for (let i = 0; i < n; i++) {
      let sum = 0;
      for (let j = 0; j < n; j++) sum += Ahat[i][j] * cur[j];
      next[i] = (1 - alpha) * sum + alpha * OS_H0[i];
    }
    if (usePairNorm) {
      const mean = next.reduce((acc, v) => acc + v, 0) / n;
      const centered = next.map((v) => v - mean);
      const rms = Math.sqrt(centered.reduce((acc, v) => acc + v * v, 0) / n) + 1e-8;
      cur = centered.map((v) => (v / rms) * baseScale);
    } else {
      cur = next;
    }
    history.push(cur.slice());
    energies.push(dirichletEnergy(cur, OS_EDGES, n));
    const m = cur.reduce((acc, v) => acc + v, 0) / n;
    const v = cur.reduce((acc, x) => acc + (x - m) * (x - m), 0) / n;
    variances.push(v);
  }
  return { history, energies, variances };
}

// ---- Preset 2 Math: 8-node Dumbbell K4 - bridge(3,4) - K4 ----
const DB_POS: Array<[number, number]> = [
  [52, 46],   // 0
  [52, 162],  // 1
  [124, 46],  // 2
  [148, 104], // 3 (left bridge)
  [242, 104], // 4 (right bridge)
  [266, 46],  // 5
  [338, 46],  // 6
  [338, 162], // 7
];
const DB_BASE_EDGES: Array<[number, number]> = [
  // Left K4: 0,1,2,3
  [0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3],
  // Bridge
  [3, 4],
  // Right K4: 4,5,6,7
  [4, 5], [4, 6], [4, 7], [5, 6], [5, 7], [6, 7],
];
const DB_SHORTCUTS: Array<[number, number]> = [
  [2, 5],
  [1, 6],
];

function computeBalancedForman(n: number, edges: Array<[number, number]>): Map<string, number> {
  const adj: Set<number>[] = Array.from({ length: n }, () => new Set<number>());
  for (const [u, v] of edges) {
    adj[u].add(v);
    adj[v].add(u);
  }
  const map = new Map<string, number>();

  for (const [i, j] of edges) {
    const di = adj[i].size;
    const dj = adj[j].size;
    const key = `${Math.min(i, j)}-${Math.max(i, j)}`;
    if (Math.min(di, dj) === 1) {
      map.set(key, 0);
      continue;
    }
    let triangles = 0;
    for (const w of adj[i]) {
      if (w !== j && adj[j].has(w)) triangles += 1;
    }
    // 4-cycles based at (i,j) without triangle shortcuts
    const si: number[] = [];
    for (const w of adj[i]) {
      if (w === j || adj[j].has(w)) continue;
      let hasPath = false;
      for (const z of adj[j]) {
        if (z !== i && !adj[i].has(z) && adj[w].has(z)) {
          hasPath = true;
          break;
        }
      }
      if (hasPath) si.push(w);
    }
    const sj: number[] = [];
    for (const z of adj[j]) {
      if (z === i || adj[i].has(z)) continue;
      let hasPath = false;
      for (const w of adj[i]) {
        if (w !== j && !adj[j].has(w) && adj[w].has(z)) {
          hasPath = true;
          break;
        }
      }
      if (hasPath) sj.push(z);
    }

    let gammaMax = 0;
    for (const w of si) {
      let c = 0;
      for (const z of sj) if (adj[w].has(z)) c += 1;
      if (c > gammaMax) gammaMax = c;
    }
    for (const z of sj) {
      let c = 0;
      for (const w of si) if (adj[w].has(z)) c += 1;
      if (c > gammaMax) gammaMax = c;
    }

    const dMax = Math.max(di, dj);
    const dMin = Math.min(di, dj);
    let ric = 2 / di + 2 / dj - 2 + (2 * triangles) / dMax + triangles / dMin;
    if (gammaMax > 0) {
      ric += (si.length + sj.length) / (dMax * gammaMax);
    }
    map.set(key, ric);
  }
  return map;
}

function matPowEntry(A: number[][], L: number, target: number, src: number): number {
  const n = A.length;
  let vec = new Array<number>(n).fill(0);
  vec[src] = 1;
  for (let l = 0; l < L; l++) {
    const next = new Array<number>(n).fill(0);
    for (let i = 0; i < n; i++) {
      let s = 0;
      for (let j = 0; j < n; j++) s += A[i][j] * vec[j];
      next[i] = s;
    }
    vec = next;
  }
  return vec[target];
}

// ---- Preset 3 Math: 1-WL C6 vs 2xC3 ----
const C6_POS: Array<[number, number]> = [
  [85, 42],
  [137, 72],
  [137, 132],
  [85, 162],
  [33, 132],
  [33, 72],
];
const C6_EDGES: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
];
const TWO_C3_POS: Array<[number, number]> = [
  [244, 56],
  [214, 144],
  [274, 144],
  [352, 56],
  [322, 144],
  [382, 144],
];
const TWO_C3_EDGES: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 0],
  [3, 4], [4, 5], [5, 3],
];

// ---- Preset 4 Math: Chiral Tetrahedron E(3) vs SE(3) ----
const TETRA_BASE: Array<{ id: string; color: string; mass: number; p: [number, number, number] }> = [
  { id: 'H', color: 'var(--text-muted)', mass: 1, p: [0.0, 0.95, 0.0] },
  { id: 'F', color: 'var(--teal)', mass: 2, p: [0.9, -0.35, 0.0] },
  { id: 'Cl', color: 'var(--ok)', mass: 3, p: [-0.45, -0.35, 0.78] },
  { id: 'Br', color: 'var(--danger)', mass: 4, p: [-0.45, -0.35, -0.78] },
];

function transformPoint(
  p: [number, number, number],
  angleDeg: number,
  translate: boolean,
  reflect: boolean
): [number, number, number] {
  const rad = (angleDeg * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  // Apply reflection first if active (flip x)
  const rx = reflect ? -p[0] : p[0];
  const ry = p[1];
  const rz = p[2];
  // Rotate around Y axis then slight X tilt
  const x1 = rx * c + rz * s;
  const z1 = -rx * s + rz * c;
  const y1 = ry;
  const tx = translate ? 0.65 : 0;
  const ty = translate ? -0.25 : 0;
  return [x1 + tx, y1 + ty, z1];
}

function project2D(p: [number, number, number], cx: number, cy: number, scale: number): [number, number] {
  const persp = 3.2 / (3.2 - p[2] * 0.45);
  return [cx + p[0] * scale * persp, cy - p[1] * scale * persp];
}

function distSq(a: [number, number, number], b: [number, number, number]): number {
  const dx = a[0] - b[0];
  const dy = a[1] - b[1];
  const dz = a[2] - b[2];
  return dx * dx + dy * dy + dz * dz;
}

function tripleProduct(
  a: [number, number, number],
  b: [number, number, number],
  c: [number, number, number]
): number {
  return (
    a[0] * (b[1] * c[2] - b[2] * c[1]) -
    a[1] * (b[0] * c[2] - b[2] * c[0]) +
    a[2] * (b[0] * c[1] - b[1] * c[0])
  );
}

function valueToColor(val: number): string {
  const v = Math.max(-1, Math.min(1, val));
  if (v >= 0) {
    const r = Math.round(148 + (29 - 148) * v);
    const g = Math.round(163 + (78 - 163) * v);
    const b = Math.round(184 + (216 - 184) * v);
    return `rgb(${r}, ${g}, ${b})`;
  }
  const t = -v;
  const r = Math.round(148 + (185 - 148) * t);
  const g = Math.round(163 + (28 - 163) * t);
  const b = Math.round(184 + (28 - 184) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

export function GnnMessagePassingLab() {
  const { reducedMotion } = useSlidePlayback();
  const containerRef = useRef<HTMLDivElement>(null);

  const [presetId, setPresetId] = useState<PresetId>('oversmoothing');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  // Preset 1 state
  const [depthL, setDepthL] = useState<number>(8);
  const [alphaRes, setAlphaRes] = useState<number>(0.0);
  const [usePairNorm, setUsePairNorm] = useState<boolean>(false);

  // Preset 2 state
  const [shortcutCount, setShortcutCount] = useState<number>(0);
  const [sqDepth, setSqDepth] = useState<number>(5);

  // Preset 3 state
  const [wlMode, setWlMode] = useState<WlMode>('c6-vs-2c3');
  const [wlIter, setWlIter] = useState<number>(2);

  // Preset 4 state
  const [rotDeg, setRotDeg] = useState<number>(0);
  const [useTranslate, setUseTranslate] = useState<boolean>(false);
  const [useReflect, setUseReflect] = useState<boolean>(false);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    if (id === 'oversmoothing') {
      setDepthL(8);
      setAlphaRes(0.0);
      setUsePairNorm(false);
    } else if (id === 'oversquashing') {
      setShortcutCount(0);
      setSqDepth(5);
    } else if (id === 'wl-gin') {
      setWlMode('c6-vs-2c3');
      setWlIter(2);
    } else if (id === 'e3-equivariance') {
      setRotDeg(0);
      setUseTranslate(false);
      setUseReflect(false);
    }
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.gnn-lab-anim',
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out' }
      );
    },
    { scope: containerRef, dependencies: [presetId, step, wlMode, shortcutCount, usePairNorm, useReflect] }
  );

  // Preset 1 computations
  const osData = useMemo(() => simulateOverSmoothing(alphaRes, usePairNorm, 16), [alphaRes, usePairNorm]);
  const curH = osData.history[depthL] ?? osData.history[0];
  const curE = osData.energies[depthL] ?? 0;
  const initE = osData.energies[0] || 1;
  const energyRatio = curE / initE;

  // Preset 2 computations
  const sqData = useMemo(() => {
    const edges = [...DB_BASE_EDGES, ...DB_SHORTCUTS.slice(0, shortcutCount)];
    const ricMap = computeBalancedForman(8, edges);
    const bridgeRic = ricMap.get('3-4') ?? -1;
    const Ahat = buildNormalizedAdj(8, edges, true);
    const jac0to7 = matPowEntry(Ahat, sqDepth, 7, 0);
    const jac0to3 = matPowEntry(Ahat, sqDepth, 3, 0);
    const baselineAhat = buildNormalizedAdj(8, DB_BASE_EDGES, true);
    const baseJac0to7 = matPowEntry(baselineAhat, sqDepth, 7, 0);
    return { edges, ricMap, bridgeRic, jac0to7, jac0to3, baseJac0to7 };
  }, [shortcutCount, sqDepth]);

  // Preset 4 computations
  const e3Data = useMemo(() => {
    const pts0 = TETRA_BASE.map((a) => a.p);
    const pts = TETRA_BASE.map((a) => transformPoint(a.p, rotDeg, useTranslate, useReflect));
    const center: [number, number, number] = useTranslate ? [0.65, -0.25, 0] : [0, 0, 0];

    // Relative vectors from central carbon
    const v0 = pts0.map((p) => [p[0], p[1], p[2]] as [number, number, number]);
    const vt = pts.map(
      (p) => [p[0] - center[0], p[1] - center[1], p[2] - center[2]] as [number, number, number]
    );

    // 1. Raw non-equivariant MLP mock (depends directly on raw Cartesian x, y, z)
    const rawEnergy = (arr: Array<[number, number, number]>) =>
      Number((1.2 + arr.reduce((acc, p, i) => acc + (i + 1) * (0.42 * p[0] - 0.18 * p[1] + 0.11 * p[2]), 0)).toFixed(3));
    const mlpE0 = rawEnergy(pts0);
    const mlpEt = rawEnergy(pts);

    // 2. EGNN E(3) invariant energy (depends strictly on squared pairwise distances)
    const egnnEnergy = (arr: Array<[number, number, number]>) => {
      let s = 0;
      for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
          s += 0.35 * distSq(arr[i], arr[j]);
        }
      }
      return Number((-s / 4.2).toFixed(3));
    };
    const egnnE0 = egnnEnergy(pts0);
    const egnnEt = egnnEnergy(pts);

    // 3. SE(3) pseudoscalar energy (adds chiral determinant of [F, Cl, Br])
    const chiral0 = tripleProduct(v0[1], v0[2], v0[3]);
    const chiralt = tripleProduct(vt[1], vt[2], vt[3]);
    const se3E0 = Number((egnnE0 + 0.65 * chiral0).toFixed(3));
    const se3Et = Number((egnnEt + 0.65 * chiralt).toFixed(3));

    return {
      center,
      pts,
      mlpE0,
      mlpEt,
      egnnE0,
      egnnEt,
      se3E0,
      se3Et,
      chiral0,
      chiralt,
    };
  }, [rotDeg, useTranslate, useReflect]);

  const predictionCorrect = prediction === preset.truth;

  return (
    <CustomLab
      title="Interactive Lab: Over-Smoothing, Curvature Rewiring, 1-WL Expressivity & E(3)/SE(3)"
      badge="Predict · Observe · Explain"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">{step + 1} / 4</span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === 3}
            onClick={() => setStep((s) => Math.min(3, s + 1))}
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
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Preset Selector */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
          {PRESET_ORDER.map((id) => (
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
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
          {STEP_LABELS.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={`step-btn ${step === idx ? 'active' : ''}`}
              style={{ fontSize: '0.73rem', padding: '0.2rem 0.5rem' }}
              onClick={() => setStep(idx)}
            >
              {lbl}
            </button>
          ))}
          <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
            {preset.subtitle}
          </span>
        </div>

        {/* Step 0 Prediction */}
        {step === 0 && (
          <div className="panel-box" style={{ borderColor: 'var(--accent-border)', padding: '0.65rem 0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.3rem' }}>
              <HelpCircle size={14} style={{ color: 'var(--accent)' }} />
              <span style={{ fontSize: '0.81rem', fontWeight: 700, color: 'var(--accent)' }}>
                Predict Before Stepping ({preset.title})
              </span>
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text)', marginBottom: '0.4rem' }}>
              {preset.predictionPrompt}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.38rem' }}>
              {preset.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                  onClick={() => {
                    setPrediction(opt.id);
                    setStep(1);
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Controls Strip */}
        <div
          className="panel-box"
          style={{
            padding: '0.5rem 0.8rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.75rem',
            background: 'var(--bg-subtle)',
          }}
        >
          {presetId === 'oversmoothing' && (
            <>
              <label className="mono" style={{ fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <span>Depth L={depthL}</span>
                <input
                  type="range"
                  min={0}
                  max={16}
                  step={1}
                  value={depthL}
                  onChange={(e) => setDepthL(Number(e.target.value))}
                />
              </label>
              <div className="mono" style={{ fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <span>Init residual α:</span>
                {[0, 0.15, 0.3].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-btn ${alphaRes === v ? 'active' : ''}`}
                    style={{ fontSize: '0.72rem', padding: '0.18rem 0.45rem' }}
                    onClick={() => setAlphaRes(v)}
                  >
                    {v.toFixed(2)}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className={`step-btn ${usePairNorm ? 'active' : ''}`}
                style={{ fontSize: '0.72rem', padding: '0.2rem 0.5rem' }}
                onClick={() => setUsePairNorm((b) => !b)}
              >
                PairNorm: {usePairNorm ? 'ON' : 'OFF'}
              </button>
            </>
          )}

          {presetId === 'oversquashing' && (
            <>
              <div className="mono" style={{ fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <span>SDRF/BORF cross-bridge shortcuts:</span>
                {[0, 1, 2].map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`step-btn ${shortcutCount === c ? 'active' : ''}`}
                    style={{ fontSize: '0.72rem', padding: '0.18rem 0.5rem' }}
                    onClick={() => setShortcutCount(c)}
                  >
                    +{c}
                  </button>
                ))}
              </div>
              <label className="mono" style={{ fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <span>Hops L={sqDepth}</span>
                <input
                  type="range"
                  min={2}
                  max={8}
                  step={1}
                  value={sqDepth}
                  onChange={(e) => setSqDepth(Number(e.target.value))}
                />
              </label>
            </>
          )}

          {presetId === 'wl-gin' && (
            <>
              <div className="mono" style={{ fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <span>Mode:</span>
                <button
                  type="button"
                  className={`step-btn ${wlMode === 'c6-vs-2c3' ? 'active' : ''}`}
                  style={{ fontSize: '0.72rem', padding: '0.18rem 0.5rem' }}
                  onClick={() => setWlMode('c6-vs-2c3')}
                >
                  C₆ vs. 2×C₃ (1-WL)
                </button>
                <button
                  type="button"
                  className={`step-btn ${wlMode === 'multiset' ? 'active' : ''}`}
                  style={{ fontSize: '0.72rem', padding: '0.18rem 0.5rem' }}
                  onClick={() => setWlMode('multiset')}
                >
                  Multiset: SUM / MEAN / MAX
                </button>
              </div>
              {wlMode === 'c6-vs-2c3' && (
                <div className="mono" style={{ fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <span>WL Iteration k:</span>
                  {[0, 1, 2, 3].map((k) => (
                    <button
                      key={k}
                      type="button"
                      className={`step-btn ${wlIter === k ? 'active' : ''}`}
                      style={{ fontSize: '0.72rem', padding: '0.18rem 0.45rem' }}
                      onClick={() => setWlIter(k)}
                    >
                      {k}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          {presetId === 'e3-equivariance' && (
            <>
              <label className="mono" style={{ fontSize: '0.76rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <span>Rotate θ={rotDeg}°</span>
                <input
                  type="range"
                  min={0}
                  max={360}
                  step={15}
                  value={rotDeg}
                  onChange={(e) => setRotDeg(Number(e.target.value))}
                />
              </label>
              <button
                type="button"
                className={`step-btn ${useTranslate ? 'active' : ''}`}
                style={{ fontSize: '0.72rem', padding: '0.2rem 0.5rem' }}
                onClick={() => setUseTranslate((b) => !b)}
              >
                Translate t: {useTranslate ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                className={`step-btn ${useReflect ? 'active' : ''}`}
                style={{
                  fontSize: '0.72rem',
                  padding: '0.2rem 0.5rem',
                  borderColor: useReflect ? 'var(--danger)' : undefined,
                }}
                onClick={() => setUseReflect((b) => !b)}
              >
                Mirror P (x,y,z↦−x,y,z): {useReflect ? 'ON (D-isomer)' : 'OFF (L-isomer)'}
              </button>
            </>
          )}
        </div>

        {/* Visualization Panel */}
        <div className="gnn-lab-anim">
          {presetId === 'oversmoothing' && (
            <svg
              viewBox="0 0 820 206"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Two-cluster graph node color collapse and Dirichlet energy decay across GCN depth"
            >
              {/* Left: Graph */}
              <rect x="10" y="10" width="374" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="24" y="29" fontSize="9.8" fontWeight="700" fill="var(--text)">
                Graph State at Layer L = {depthL} (Red = −1, Blue = +1)
              </text>
              {OS_EDGES.map(([u, v]) => (
                <line
                  key={`${u}-${v}`}
                  x1={OS_POS[u][0]}
                  y1={OS_POS[u][1]}
                  x2={OS_POS[v][0]}
                  y2={OS_POS[v][1]}
                  stroke={u === 2 && v === 3 ? 'var(--warn)' : 'var(--border-strong)'}
                  strokeWidth={u === 2 && v === 3 ? '2.6' : '1.8'}
                />
              ))}
              {OS_POS.map(([x, y], i) => (
                <g key={`os-node-${i}`}>
                  <circle cx={x} cy={y} r="19" fill={valueToColor(curH[i])} stroke="var(--text)" strokeWidth="1.2" />
                  <text
                    x={x}
                    y={y + 3}
                    textAnchor="middle"
                    fontSize="7.6"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="#ffffff"
                  >
                    {curH[i].toFixed(2)}
                  </text>
                </g>
              ))}
              <text x="197" y="186" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Gap |h₀ − h₅| = {Math.abs(curH[0] - curH[5]).toFixed(3)} · E/E₀ = {(energyRatio * 100).toFixed(1)}%
              </text>

              {/* Right: Dirichlet Energy Curve */}
              <rect x="398" y="10" width="412" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="412" y="29" fontSize="9.8" fontWeight="700" fill="var(--accent)">
                Normalized Dirichlet Energy E(H⁽ˡ⁾) / E(H⁽⁰⁾)
              </text>
              {/* Axes */}
              <line x1="442" y1="46" x2="442" y2="156" stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1="442" y1="156" x2="788" y2="156" stroke="var(--border-strong)" strokeWidth="1.2" />
              <text x="434" y="50" textAnchor="end" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.0</text>
              <text x="434" y="103" textAnchor="end" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.5</text>
              <text x="434" y="159" textAnchor="end" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">0.0</text>
              <text x="442" y="170" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
              <text x="615" y="170" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">L = 8</text>
              <text x="788" y="170" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">16</text>

              {/* Dashed pure GCN baseline */}
              <polyline
                fill="none"
                stroke="var(--danger)"
                strokeWidth="1.6"
                strokeDasharray="4 3"
                points={simulateOverSmoothing(0, false, 16)
                  .energies.map((e, i) => `${442 + (i / 16) * 346},${156 - Math.min(1.1, e / initE) * 102}`)
                  .join(' ')}
              />
              {/* Active curve */}
              <polyline
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.4"
                points={osData.energies
                  .map((e, i) => `${442 + (i / 16) * 346},${156 - Math.min(1.1, e / initE) * 102}`)
                  .join(' ')}
              />
              {/* Current depth marker */}
              <circle
                cx={442 + (depthL / 16) * 346}
                cy={156 - Math.min(1.1, curE / initE) * 102}
                r="5"
                fill="var(--accent)"
                stroke="var(--bg-elevated)"
                strokeWidth="1.5"
              />
              <text x="604" y="186" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Dashed red: plain GCN (α=0) · Solid blue: active (α={alphaRes.toFixed(2)}, PairNorm={usePairNorm ? 'ON' : 'OFF'})
              </text>
            </svg>
          )}

          {presetId === 'oversquashing' && (
            <svg
              viewBox="0 0 820 206"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="8-node dumbbell graph showing Balanced Forman curvature and SDRF rewiring impact"
            >
              <rect x="10" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="24" y="29" fontSize="9.8" fontWeight="700" fill="var(--text)">
                Dumbbell K₄–K₄ (Shortcuts: +{shortcutCount})
              </text>
              {sqData.edges.map(([u, v]) => {
                const key = `${Math.min(u, v)}-${Math.max(u, v)}`;
                const ric = sqData.ricMap.get(key) ?? 0;
                const isShortcut = (u === 2 && v === 5) || (u === 1 && v === 6);
                const isBridge = u === 3 && v === 4;
                const stroke = isShortcut
                  ? 'var(--purple)'
                  : ric < -0.2
                  ? 'var(--danger)'
                  : ric < 0.2
                  ? 'var(--warn)'
                  : 'var(--ok)';
                return (
                  <line
                    key={key}
                    x1={DB_POS[u][0]}
                    y1={DB_POS[u][1]}
                    x2={DB_POS[v][0]}
                    y2={DB_POS[v][1]}
                    stroke={stroke}
                    strokeWidth={isBridge || isShortcut ? 3.2 : 1.7}
                    strokeDasharray={isShortcut ? '5 3' : undefined}
                  />
                );
              })}
              {/* Bridge curvature pill */}
              <rect x="158" y="76" width="74" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
              <text x="195" y="88" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill={sqData.bridgeRic < -0.2 ? 'var(--danger)' : 'var(--warn)'}>
                Ric={sqData.bridgeRic.toFixed(2)}
              </text>
              {DB_POS.map(([x, y], i) => (
                <g key={`db-${i}`}>
                  <circle
                    cx={x}
                    cy={y}
                    r="14"
                    fill={i === 0 ? 'var(--accent)' : i === 7 ? 'var(--teal)' : 'var(--bg-subtle)'}
                    stroke={i === 0 || i === 7 ? 'var(--text)' : 'var(--border-strong)'}
                    strokeWidth="1.4"
                  />
                  <text
                    x={x}
                    y={y + 3}
                    textAnchor="middle"
                    fontSize="8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={i === 0 || i === 7 ? '#ffffff' : 'var(--text)'}
                  >
                    {i}
                  </text>
                </g>
              ))}
              <text x="204" y="186" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Red: Ric &lt; −0.2 · Green: Ric &gt; +0.2 · Dashed purple: added shortcut
              </text>

              {/* Right: Curvature & Jacobian Readout */}
              <rect x="412" y="10" width="398" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="426" y="29" fontSize="9.8" fontWeight="700" fill="var(--accent)">
                Curvature &amp; L={sqDepth}-Hop Jacobian Sensitivity
              </text>

              <rect x="428" y="46" width="366" height="40" rx="6" fill={sqData.bridgeRic < -0.5 ? 'var(--danger-soft)' : sqData.bridgeRic < 0 ? 'var(--warn-soft)' : 'var(--ok-soft)'} stroke={sqData.bridgeRic < -0.5 ? 'var(--danger-border)' : sqData.bridgeRic < 0 ? 'var(--warn-border)' : 'var(--ok-border)'} />
              <text x="440" y="63" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill={sqData.bridgeRic < -0.5 ? 'var(--danger)' : sqData.bridgeRic < 0 ? 'var(--warn)' : 'var(--ok)'}>
                Bridge edge (3,4): Ric(3,4) = {sqData.bridgeRic.toFixed(3)}
              </text>
              <text x="440" y="78" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                Intra-clique (0,1): Ric(0,1) = {(sqData.ricMap.get('0-1') ?? 0).toFixed(3)} (positive spherical)
              </text>

              {/* Sensitivity Bars */}
              <text x="428" y="107" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Intra-clique (0→3): (Ãᴸ)₃,₀ = {sqData.jac0to3.toFixed(4)}
              </text>
              <rect x="428" y="113" width="350" height="12" rx="4" fill="var(--bg-subtle)" />
              <rect x="428" y="113" width={Math.min(350, sqData.jac0to3 * 1200)} height="12" rx="4" fill="var(--ok)" />

              <text x="428" y="142" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Cross-bridge (0→7): (Ãᴸ)₇,₀ = {sqData.jac0to7.toFixed(4)}
                {shortcutCount > 0 ? `  (${(sqData.jac0to7 / Math.max(sqData.baseJac0to7, 1e-6)).toFixed(2)}× vs. base)` : '  (baseline bottleneck)'}
              </text>
              <rect x="428" y="148" width="350" height="12" rx="4" fill="var(--bg-subtle)" />
              <rect x="428" y="148" width={Math.min(350, sqData.jac0to7 * 1200)} height="12" rx="4" fill={shortcutCount > 0 ? 'var(--purple)' : 'var(--danger)'} />

              <text x="611" y="183" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Rewiring adds 3/4-cycles across the cut, boosting long-range gradient flow
              </text>
            </svg>
          )}

          {presetId === 'wl-gin' && wlMode === 'c6-vs-2c3' && (
            <svg
              viewBox="0 0 820 206"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="1-WL color refinement comparing non-isomorphic C6 and disjoint C3 union C3"
            >
              <rect x="10" y="10" width="400" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="24" y="29" fontSize="9.8" fontWeight="700" fill="var(--text)">
                G₁: 6-Cycle C₆ (0 triangles) vs. G₂: 2×C₃ (2 triangles)
              </text>
              {C6_EDGES.map(([u, v]) => (
                <line key={`c6-${u}-${v}`} x1={C6_POS[u][0]} y1={C6_POS[u][1]} x2={C6_POS[v][0]} y2={C6_POS[v][1]} stroke="var(--border-strong)" strokeWidth="2" />
              ))}
              {C6_POS.map(([x, y], i) => (
                <g key={`c6n-${i}`}>
                  <circle cx={x} cy={y} r="13" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
                  <text x={x} y={y + 3} textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    c{wlIter}
                  </text>
                </g>
              ))}
              <line x1="186" y1="38" x2="186" y2="178" stroke="var(--border)" strokeDasharray="4 3" />
              {TWO_C3_EDGES.map(([u, v]) => (
                <line key={`c3-${u}-${v}`} x1={TWO_C3_POS[u][0]} y1={TWO_C3_POS[u][1]} x2={TWO_C3_POS[v][0]} y2={TWO_C3_POS[v][1]} stroke="var(--border-strong)" strokeWidth="2" />
              ))}
              {TWO_C3_POS.map(([x, y], i) => (
                <g key={`c3n-${i}`}>
                  <circle cx={x} cy={y} r="13" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
                  <text x={x} y={y + 3} textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    c{wlIter}
                  </text>
                </g>
              ))}
              <text x="85" y="187" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">C₆ (connected)</text>
              <text x="300" y="187" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">C₃ ⊔ C₃ (disconnected)</text>

              {/* Right: Hash refinement table */}
              <rect x="424" y="10" width="386" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.3" />
              <text x="438" y="29" fontSize="9.8" fontWeight="700" fill="var(--danger)">
                1-WL Refinement Log — Iteration k = {wlIter}
              </text>
              <rect x="438" y="46" width="358" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
              <text x="450" y="64" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Update: c_v⁽{wlIter}⁾ = HASH(c_v⁽{Math.max(0, wlIter - 1)}⁾, {'{{'}c_u : u ∈ N(v){'}}'})
              </text>
              <text x="450" y="80" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Every node v ∈ G₁, G₂ sees exact pair (c{Math.max(0, wlIter - 1)}, {'{{'}c{Math.max(0, wlIter - 1)}, c{Math.max(0, wlIter - 1)}{'}}'})
              </text>

              <rect x="438" y="102" width="358" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
              <text x="450" y="123" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                Hist(G₁) = {'{'}c{wlIter}: 6{'}'}  ≡  Hist(G₂) = {'{'}c{wlIter}: 6{'}'}  → INDISTINGUISHABLE
              </text>

              <text x="438" y="158" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                Even GIN with infinite MLP width cannot separate G₁ from G₂
              </text>
              <text x="438" y="175" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--ok)">
                Fix: RWSE (k=3 return prob &gt; 0 on C₃!), Subgraph GNN, or 2-FWL
              </text>
            </svg>
          )}

          {presetId === 'wl-gin' && wlMode === 'multiset' && (
            <svg
              viewBox="0 0 820 206"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Comparison of SUM, MEAN, and MAX neighborhood aggregators on multisets"
            >
              {[
                {
                  title: 'SUM (GIN — Injective)',
                  x: 12,
                  color: 'var(--ok)',
                  soft: 'var(--ok-soft)',
                  border: 'var(--ok-border)',
                  m1: '{B, B, R}',
                  v1: '→ [2, 1]',
                  m2: '{B, R}',
                  v2: '→ [1, 1]',
                  verdict: 'SEPARATES (2,1) ≠ (1,1)',
                },
                {
                  title: 'MEAN (GCN / SAGE-mean)',
                  x: 282,
                  color: 'var(--warn)',
                  soft: 'var(--warn-soft)',
                  border: 'var(--warn-border)',
                  m1: '{B, B, R, R}',
                  v1: '→ [0.5, 0.5]',
                  m2: '{B, R}',
                  v2: '→ [0.5, 0.5]',
                  verdict: 'COLLAPSES proportions',
                },
                {
                  title: 'MAX (PointNet / Pool)',
                  x: 552,
                  color: 'var(--danger)',
                  soft: 'var(--danger-soft)',
                  border: 'var(--danger-border)',
                  m1: '{B, B, R}',
                  v1: '→ [1, 1]',
                  m2: '{B, R}',
                  v2: '→ [1, 1]',
                  verdict: 'COLLAPSES to support set',
                },
              ].map((card) => (
                <g key={card.title}>
                  <rect x={card.x} y="14" width="256" height="178" rx="10" fill="var(--bg-elevated)" stroke={card.color} strokeWidth="1.5" />
                  <text x={card.x + 128} y="35" textAnchor="middle" fontSize="9.4" fontWeight="700" fill={card.color}>
                    {card.title}
                  </text>
                  <rect x={card.x + 14} y="50" width="228" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                  <text x={card.x + 26} y="66" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">Multiset A (B=[1,0], R=[0,1])</text>
                  <text x={card.x + 26} y="81" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{card.m1} {card.v1}</text>

                  <rect x={card.x + 14} y="98" width="228" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                  <text x={card.x + 26} y="114" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">Multiset B (B=[1,0], R=[0,1])</text>
                  <text x={card.x + 26} y="129" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{card.m2} {card.v2}</text>

                  <rect x={card.x + 14} y="148" width="228" height="28" rx="6" fill={card.soft} stroke={card.border} />
                  <text x={card.x + 128} y="166" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill={card.color}>
                    {card.verdict}
                  </text>
                </g>
              ))}
            </svg>
          )}

          {presetId === 'e3-equivariance' && (
            <svg
              viewBox="0 0 820 206"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Chiral tetrahedral molecule transformed by 3D rotation, translation, and reflection comparing MLP, EGNN, and SE(3)"
            >
              <rect x="10" y="10" width="330" height="186" rx="10" fill="var(--bg-elevated)" stroke={useReflect ? 'var(--danger)' : 'var(--border-strong)'} />
              <text x="24" y="29" fontSize="9.6" fontWeight="700" fill={useReflect ? 'var(--danger)' : 'var(--text)'}>
                3D Chiral Molecule ({useReflect ? 'Mirror D-isomer' : 'Base L-isomer'}, θ={rotDeg}°)
              </text>
              {(() => {
                const [cx, cy] = project2D(e3Data.center, 165, 112, 62);
                return (
                  <>
                    {/* Mirror line */}
                    {useReflect && (
                      <line x1="175" y1="42" x2="175" y2="176" stroke="var(--danger)" strokeWidth="1.2" strokeDasharray="4 3" />
                    )}
                    {e3Data.pts.map((p, idx) => {
                      const [ax, ay] = project2D(p, 165, 112, 62);
                      return (
                        <g key={`bond-${idx}`}>
                          <line x1={cx} y1={cy} x2={ax} y2={ay} stroke="var(--border-strong)" strokeWidth="2.4" />
                          <circle cx={ax} cy={ay} r="13" fill={TETRA_BASE[idx].color} stroke="var(--bg-elevated)" strokeWidth="1.5" />
                          <text x={ax} y={ay + 3} textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="#ffffff">
                            {TETRA_BASE[idx].id}
                          </text>
                        </g>
                      );
                    })}
                    <circle cx={cx} cy={cy} r="14" fill="var(--accent)" stroke="var(--bg-elevated)" strokeWidth="1.6" />
                    <text x={cx} y={cy + 3} textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="#ffffff">
                      C
                    </text>
                  </>
                );
              })()}
              <text x="175" y="186" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                det([v_F, v_Cl, v_Br]) = {e3Data.chiralt.toFixed(3)} ({e3Data.chiralt * e3Data.chiral0 < 0 ? 'SIGN FLIP!' : 'same handedness'})
              </text>

              {/* Right: Model outputs comparison */}
              <rect x="354" y="10" width="456" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="368" y="29" fontSize="9.8" fontWeight="700" fill="var(--accent)">
                Predicted Energy Scalar E(x) — Base vs. Transformed
              </text>

              {/* Raw MLP */}
              <rect x="368" y="44" width="428" height="40" rx="6" fill={Math.abs(e3Data.mlpEt - e3Data.mlpE0) > 1e-3 ? 'var(--danger-soft)' : 'var(--bg-subtle)'} stroke={Math.abs(e3Data.mlpEt - e3Data.mlpE0) > 1e-3 ? 'var(--danger-border)' : 'var(--border-strong)'} />
              <text x="380" y="61" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                1. Raw Coordinate MLP (No Symmetry)
              </text>
              <text x="380" y="76" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
                Base: {e3Data.mlpE0.toFixed(3)}  →  Now: {e3Data.mlpEt.toFixed(3)}   (Δ = {(e3Data.mlpEt - e3Data.mlpE0).toFixed(3)})
              </text>

              {/* EGNN E(3) */}
              <rect x="368" y="92" width="428" height="40" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
              <text x="380" y="109" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                2. EGNN (E(3) Distance Scalarization)
              </text>
              <text x="380" y="124" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
                Base: {e3Data.egnnE0.toFixed(3)}  →  Now: {e3Data.egnnEt.toFixed(3)}   (Δ = 0.000 — blind to mirror!)
              </text>

              {/* SE(3) */}
              <rect x="368" y="140" width="428" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
              <text x="380" y="157" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                3. SE(3) Signed Triple Product / Odd-Parity irreps
              </text>
              <text x="380" y="172" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
                Base: {e3Data.se3E0.toFixed(3)}  →  Now: {e3Data.se3Et.toFixed(3)}   ({useReflect ? 'Chirality Δ ≠ 0 detected!' : 'SO(3)+t exact: Δ = 0.000'})
              </text>
            </svg>
          )}
        </div>

        {/* Step Summary Banner */}
        <div
          className={`lab-banner ${
            step === 3
              ? preset.isOkVerdict
                ? 'lab-banner--ok'
                : 'lab-banner--warn'
              : prediction !== null && step === 1
              ? predictionCorrect
                ? 'lab-banner--ok'
                : 'lab-banner--danger'
              : ''
          }`}
          style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.82rem' }}
        >
          {step === 3 || (prediction !== null && predictionCorrect) ? (
            <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
          ) : prediction !== null && step === 1 && !predictionCorrect ? (
            <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
          ) : (
            <HelpCircle size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
          )}
          <div>
            <strong>{STEP_LABELS[step]}: </strong>
            {step === 1 && prediction !== null
              ? `${predictionCorrect ? 'Prediction matched! ' : 'Prediction revised — '}${preset.stepSummaries[1]}`
              : preset.stepSummaries[step]}
            {step === 3 && (
              <span style={{ display: 'block', marginTop: '0.2rem', color: 'var(--text-secondary)' }}>
                <strong>Takeaway:</strong> {preset.verdictSummary}
              </span>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
