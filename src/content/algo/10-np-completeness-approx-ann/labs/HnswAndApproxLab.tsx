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

type LabMode = 'approx' | 'ann';

type ApproxPresetId = 'vc-matching-vs-greedy' | 'christofides-metric-tsp' | 'knapsack-fptas';
type ApproxPrediction = 'two-opt' | 'half-opt' | 'eps-vmax-n' | 'log-n-opt';

type AnnPresetId = 'hnsw-layers-efsearch' | 'hnsw-rng-diversity' | 'diskann-vamana-ssd';
type AnnPrediction = 'ef1-then-efsearch' | 'rng-avoids-cluster' | 'pq-ram-single-ssd' | 'all-layers-beam';

interface ApproxPreset {
  id: ApproxPresetId;
  shortLabel: string;
  title: string;
  modelBadge: string;
  kind: 'vc' | 'christofides' | 'knapsack';
  edgePillTop: string;
  edgePillBottom: string;
  questionStem: string;
  options: { id: ApproxPrediction; label: string }[];
  truth: ApproxPrediction;
  stepSummaries: [string, string, string];
  verdict: string;
}

interface AnnPreset {
  id: AnnPresetId;
  shortLabel: string;
  title: string;
  modelBadge: string;
  kind: 'hnsw-layers' | 'hnsw-rng' | 'diskann';
  edgePillTop: string;
  edgePillBottom: string;
  questionStem: string;
  options: { id: AnnPrediction; label: string }[];
  truth: AnnPrediction;
  stepSummaries: [string, string, string];
  verdict: string;
}

const APPROX_PRESETS: Record<ApproxPresetId, ApproxPreset> = {
  'vc-matching-vs-greedy': {
    id: 'vc-matching-vs-greedy',
    shortLabel: '1. 2-Approx Vertex Cover',
    title: 'Vertex Cover: Maximal Matching 2-Approximation vs. Greedy Max-Degree Trap',
    modelBadge: 'Matching Lower Bound OPT ≥ |M| · Output |C| = 2|M|',
    kind: 'vc',
    edgePillTop: 'Matching M = {(u₁,v₁), (u₂,v₂), (u₃,v₃), (u₄,v₄)} · No two edges in M share a vertex',
    edgePillBottom: 'Every valid Vertex Cover must pick ≥ 1 endpoint from each edge in M ⇒ OPT ≥ 4',
    questionStem:
      'Predict: If a graph’s Maximal Matching M contains |M| = 4 vertex-disjoint edges, what tight guarantee holds for the cover C returned by 2-Approx Vertex Cover (taking both endpoints of every edge in M) relative to OPT?',
    options: [
      { id: 'two-opt', label: '|C| = 2|M| ≤ 2·OPT' },
      { id: 'half-opt', label: '|C| = |M| = OPT' },
      { id: 'log-n-opt', label: '|C| ≤ (ln n)·OPT' },
      { id: 'eps-vmax-n', label: '|C| ≤ 1.5·OPT' },
    ],
    truth: 'two-opt',
    stepSummaries: [
      'Inspect the bipartite trap graph: left vertices u₁..u₄ connect to matching partners v₁..v₄ plus extra cross-edges so degree(v) > degree(u).',
      'Observe: Maximal Matching picks 4 disjoint edges and outputs all 8 endpoints (|C| = 8). Because any optimal cover OPT must touch each disjoint edge separately, OPT ≥ 4, guaranteeing |C| ≤ 2·OPT. Meanwhile Greedy Max-Degree falls for high-degree distractors!',
      'Explain: Pairing endpoints turns a hard minimization problem into a clean dual lower bound (|M| ≤ OPT) with exact factor-2 approximation in O(V + E) time.',
    ],
    verdict: '|C| = 2|M| ≤ 2·OPT because disjoint matching edges force OPT ≥ |M|',
  },
  'christofides-metric-tsp': {
    id: 'christofides-metric-tsp',
    shortLabel: '2. Christofides 1.5-TSP',
    title: 'Christofides–Serdyukov Metric Traveling Salesperson Problem (TSP): MST + MWPM',
    modelBadge: '6 Cities · MST w(T) = 40 · Optimal Tour OPT = 44',
    kind: 'christofides',
    edgePillTop: 'Step 1: Minimum Spanning Tree (MST) T has 4 odd-degree vertices O = {A, C, D, F}',
    edgePillBottom: 'Step 2: Shortcut optimal tour onto O into two disjoint matchings M₁, M₂ ⇒ min ≤ 0.5·OPT',
    questionStem:
      'Predict: On a Metric TSP instance where MST weight w(T) = 40 and optimal tour OPT = 44, what tight worst-case upper bound holds for the Minimum-Weight Perfect Matching (MWPM) M on the odd-degree vertices O of T?',
    options: [
      { id: 'half-opt', label: 'w(M) ≤ 0.5·OPT (≤ 22)' },
      { id: 'two-opt', label: 'w(M) ≤ 2.0·OPT (≤ 88)' },
      { id: 'log-n-opt', label: 'w(M) ≤ w(T) / 3' },
      { id: 'eps-vmax-n', label: 'w(M) ≤ 1.5·OPT (≤ 66)' },
    ],
    truth: 'half-opt',
    stepSummaries: [
      'Examine the Minimum Spanning Tree T (weight 40 ≤ OPT): exactly 4 vertices {A, C, D, F} have odd degree (always even by the Handshaking Lemma).',
      'Observe: Shortcutting the optimal tour OPT (44) to visit only {A, C, D, F} creates a cycle of length ≤ 44 by triangle inequality. Alternating edges of that cycle form two perfect matchings M₁ and M₂; the lighter one satisfies w(M) ≤ 44 / 2 = 22.',
      'Explain: Unioning T ∪ M yields an Eulerian multigraph of weight w(T) + w(M) ≤ OPT + 0.5·OPT = 1.5·OPT, and shortcutting repeated vertices preserves the 1.5 ratio.',
    ],
    verdict: 'w(M) ≤ 0.5·OPT ⇒ Eulerian tour T ∪ M shortcutted costs ≤ 1.5·OPT',
  },
  'knapsack-fptas': {
    id: 'knapsack-fptas',
    shortLabel: '3. Knapsack FPTAS',
    title: '0/1 Knapsack Fully Polynomial-Time Approximation Scheme (FPTAS)',
    modelBadge: 'Profit Scaling v′ᵢ = ⌊vᵢ / K⌋ · DP State Bound n² / ε',
    kind: 'knapsack',
    edgePillTop: 'Original DP runs in O(n · Σ vᵢ) — exponential in bit-length when profits are huge',
    edgePillBottom: 'Scaling by K caps max scaled profit per item at ⌊n / ε⌋ ⇒ O(n³ / ε) runtime',
    questionStem:
      'Predict: To guarantee a (1 − ε)-approximation for 0/1 Knapsack with n items and maximum item profit V_max using scaled profits v′ᵢ = ⌊vᵢ / K⌋, which scaling factor K bounds rounding loss below ε·OPT while keeping DP polynomial in n and 1/ε?',
    options: [
      { id: 'eps-vmax-n', label: 'K = ε · V_max / n' },
      { id: 'two-opt', label: 'K = V_max / 2ⁿ' },
      { id: 'half-opt', label: 'K = ε · V_max · n' },
      { id: 'log-n-opt', label: 'K = V_max / log₂ n' },
    ],
    truth: 'eps-vmax-n',
    stepSummaries: [
      'Inspect how Dynamic Programming (DP) over profit values scales linearly with V_max: when profits have 64-bit magnitudes, exact DP is pseudo-polynomial.',
      'Observe: Rounding each item down by at most K loses at most n·K across n chosen items. Setting K = ε·V_max / n caps total rounding loss at ε·V_max ≤ ε·OPT (assuming every item individually fits in capacity W).',
      'Explain: Under K = ε·V_max / n, every scaled profit satisfies v′ᵢ ≤ n / ε, so total profit ≤ n² / ε and profit-indexed DP completes in O(n³ / ε) time—an FPTAS!',
    ],
    verdict: 'K = ε·V_max / n bounds rounding error ≤ ε·OPT and caps DP runtime at O(n³ / ε)',
  },
};

const ANN_PRESETS: Record<AnnPresetId, AnnPreset> = {
  'hnsw-layers-efsearch': {
    id: 'hnsw-layers-efsearch',
    shortLabel: '1. HNSW Layers & efSearch',
    title: 'Hierarchical Navigable Small World (HNSW): Greedy Descent + Layer-0 Beam Search',
    modelBadge: 'Skip-List Layers L₂ → L₁ → L₀ · ef = 1 Upper / efSearch Base',
    kind: 'hnsw-layers',
    edgePillTop: 'Upper Layers (L₂, L₁): Fast 1-NN greedy descent across long-range small-world links',
    edgePillBottom: 'Base Layer (L₀): Expands dynamic candidate queue of width efSearch ≥ k for high recall',
    questionStem:
      'Predict: In Hierarchical Navigable Small World (HNSW) search for top-k = 10 neighbors, how does the beam width parameter differ between upper layers (L ≥ 1) and the base layer (L = 0)?',
    options: [
      { id: 'ef1-then-efsearch', label: 'L ≥ 1: ef = 1 greedy; L = 0: efSearch ≥ k' },
      { id: 'all-layers-beam', label: 'L ≥ 1: efSearch; L = 0: ef = 1 greedy' },
      { id: 'rng-avoids-cluster', label: 'All layers run k-d tree backtracking' },
      { id: 'pq-ram-single-ssd', label: 'Upper layers store all N nodes; L = 0 has M' },
    ],
    truth: 'ef1-then-efsearch',
    stepSummaries: [
      'Trace query q entering at the top-layer entry point ep in Layer 2 and descending toward the dense region in Layer 0.',
      'Observe: Layers L₂ and L₁ maintain only O(1) greedy pointer (ef = 1) to zoom exponentially across the vector space in O(log N) hops. Only at Layer 0—which holds all N vectors—does HNSW widen the beam to efSearch candidates.',
      'Explain: Decoupling logarithmic navigation (ef = 1 upper descent) from local neighborhood recall (efSearch beam at L₀) lets operators trade QPS for recall@k via a single query-time knob.',
    ],
    verdict: 'Upper layers use ef = 1 greedy descent for O(log N) routing; Layer 0 runs efSearch beam',
  },
  'hnsw-rng-diversity': {
    id: 'hnsw-rng-diversity',
    shortLabel: '2. RNG Diversity Heuristic',
    title: 'HNSW Neighbor Pruning: Naive Closest-M vs. Relative Neighborhood Graph (RNG) Heuristic',
    modelBadge: 'Algorithm 4 Diversity Check: dist(u, v) < dist(p, u) ⇒ Prune u',
    kind: 'hnsw-rng',
    edgePillTop: 'Left: Naive Closest-M connects p to redundant nearby points inside Cluster A',
    edgePillBottom: 'Right: RNG Heuristic prunes occluded neighbors, preserving bridge edge to Cluster B',
    questionStem:
      'Predict: Suppose query q lies across a sparse bridge from a dense cluster. Why does HNSW’s Relative Neighborhood Graph (RNG) heuristic avoid connecting a node strictly to its M closest Euclidean neighbors?',
    options: [
      { id: 'rng-avoids-cluster', label: 'Closest-M traps greedy search inside one angle' },
      { id: 'ef1-then-efsearch', label: 'RNG removes all Layer 0 edges to save RAM' },
      { id: 'pq-ram-single-ssd', label: 'Closest-M requires O(N²) distance tables' },
      { id: 'all-layers-beam', label: 'RNG forces every edge length to equal 1' },
    ],
    truth: 'rng-avoids-cluster',
    stepSummaries: [
      'Compare two degree-M = 3 neighborhoods around pivot node p when Cluster A has 4 close neighbors and Cluster B sits across a gap.',
      'Observe: Naive Closest-M fills all 3 slots inside Cluster A. A greedy search arriving at p for query q in Cluster B stalls in a disconnected local minimum! RNG rejects redundant u if an already-kept neighbor v is closer to u than p is to u—freeing a slot for the bridge to Cluster B.',
      'Explain: Enforcing angular diversity keeps the graph navigable across clustered embeddings without raising node degree M.',
    ],
    verdict: 'RNG angular pruning preserves cross-cluster bridge edges so greedy routing escapes local minima',
  },
  'diskann-vamana-ssd': {
    id: 'diskann-vamana-ssd',
    shortLabel: '3. DiskANN / Vamana SSD',
    title: 'DiskANN / Vamana: RAM Product Quantization (PQ) + Single-Layer NVMe SSD Graph',
    modelBadge: '1B Vectors · 1-Layer Vamana (α ≥ 1.2) · 4 KiB Co-Located Page',
    kind: 'diskann',
    edgePillTop: 'DRAM: Compact Product Quantization (PQ) table ranks neighbors without SSD reads',
    edgePillBottom: 'NVMe SSD: 4 KiB block bundles [Full FP32 Vector + Neighbor IDs] fetched in beam W',
    questionStem:
      'Predict: On a 1-billion-vector index that exceeds DRAM capacity, how does DiskANN / Vamana minimize Solid-State Drive (SSD) page reads per query compared to paging HNSW to disk?',
    options: [
      { id: 'pq-ram-single-ssd', label: 'RAM PQ + 1-layer Vamana + 4 KiB bundled pages' },
      { id: 'ef1-then-efsearch', label: 'Full FP32 in RAM and PQ codes on SSD' },
      { id: 'rng-avoids-cluster', label: 'Replaces graph search with linear SSD scan' },
      { id: 'all-layers-beam', label: 'Uses 32 upper layers to prefetch SSD leaves' },
    ],
    truth: 'pq-ram-single-ssd',
    stepSummaries: [
      'Compare DRAM-resident HNSW (multi-layer random pointers) against DiskANN on NVMe SSDs where random 4 KiB reads cost ~100 µs.',
      'Observe: DiskANN compresses all 1B vectors into RAM-resident Product Quantization (PQ) codes to guide routing in memory, uses a single α-pruned Vamana layer to eliminate upper-layer disk hops, and co-locates each node’s full vector + adjacency list inside one 4 KiB SSD page.',
      'Explain: Dispatching W parallel asynchronous NVMe reads per beam step plus final exact re-ranking over RAM-cached hop vectors achieves >95% recall@10 in a handful of SSD round-trips.',
    ],
    verdict: 'RAM PQ guides single-layer Vamana beam W, fetching co-located [vector + neighbors] 4 KiB SSD pages',
  },
};

const STEP_LABELS = ['0. Predict', '1. Observe Trace', '2. Explain'] as const;

export function HnswAndApproxLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('approx');
  const [approxPresetId, setApproxPresetId] = useState<ApproxPresetId>('vc-matching-vs-greedy');
  const [annPresetId, setAnnPresetId] = useState<AnnPresetId>('hnsw-layers-efsearch');
  const [step, setStep] = useState<number>(0);
  const [approxPred, setApproxPred] = useState<ApproxPrediction | null>(null);
  const [annPred, setAnnPred] = useState<AnnPrediction | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const approxPreset = APPROX_PRESETS[approxPresetId];
  const annPreset = ANN_PRESETS[annPresetId];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.algo10-lab-anim',
        { opacity: 0.52, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mode, step, approxPresetId, annPresetId, reducedMotion] }
  );

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setStep(0);
    setApproxPred(null);
    setAnnPred(null);
  };

  const selectApproxPreset = (id: ApproxPresetId) => {
    setApproxPresetId(id);
    setStep(0);
    setApproxPred(null);
  };

  const selectAnnPreset = (id: AnnPresetId) => {
    setAnnPresetId(id);
    setStep(0);
    setAnnPred(null);
  };

  const showObserve = step >= 1;
  const showExplain = step >= 2;
  const hasPred = mode === 'approx' ? approxPred !== null : annPred !== null;
  const matched =
    mode === 'approx' ? approxPred === approxPreset.truth : annPred === annPreset.truth;

  const bannerClass = !showExplain
    ? ''
    : !hasPred || matched
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  const currentEdgeTop = mode === 'approx' ? approxPreset.edgePillTop : annPreset.edgePillTop;
  const currentEdgeBottom = mode === 'approx' ? approxPreset.edgePillBottom : annPreset.edgePillBottom;

  return (
    <CustomLab
      title="Interactive Lab: NP Approximation Ratios & Vector ANN (HNSW / DiskANN)"
      badge="Trace Lab · POE"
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
              setApproxPred(null);
              setAnnPred(null);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Mode Switcher + Step Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <div className="prim-controls">
            <button
              type="button"
              className={`step-btn ${mode === 'approx' ? 'active' : ''}`}
              onClick={() => switchMode('approx')}
            >
              Mode A: NP Approximation Bounds
            </button>
            <button
              type="button"
              className={`step-btn ${mode === 'ann' ? 'active' : ''}`}
              onClick={() => switchMode('ann')}
            >
              Mode B: Vector ANN (HNSW &amp; DiskANN)
            </button>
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

        {/* Preset Selector */}
        <div className="step-pills">
          {mode === 'approx'
            ? (Object.keys(APPROX_PRESETS) as ApproxPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${approxPresetId === id ? 'active' : ''}`}
                  onClick={() => selectApproxPreset(id)}
                >
                  {APPROX_PRESETS[id].shortLabel}
                </button>
              ))
            : (Object.keys(ANN_PRESETS) as AnnPresetId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-pill ${annPresetId === id ? 'active' : ''}`}
                  onClick={() => selectAnnPreset(id)}
                >
                  {ANN_PRESETS[id].shortLabel}
                </button>
              ))}
        </div>

        {/* Prediction Question Stem directly ABOVE Predict buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            borderColor: 'var(--accent-border)',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.82rem', lineHeight: 1.45 }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <span>{mode === 'approx' ? approxPreset.questionStem : annPreset.questionStem}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Predict:
            </span>
            {mode === 'approx'
              ? approxPreset.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${approxPred === opt.id ? 'active' : ''}`}
                    onClick={() => setApproxPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))
              : annPreset.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`step-btn ${annPred === opt.id ? 'active' : ''}`}
                    onClick={() => setAnnPred(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
          </div>
        </div>

        {/* Interactive Visualization SVG */}
        <div className="panel-box" style={{ padding: '0.65rem 0.8rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.4rem',
              marginBottom: '0.35rem',
              fontSize: '0.78rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {mode === 'approx' ? approxPreset.title : annPreset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.72rem' }}>
              {mode === 'approx' ? approxPreset.modelBadge : annPreset.modelBadge}
            </span>
          </div>

          <svg
            viewBox="0 0 840 318"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive trace diagram for ${mode === 'approx' ? approxPreset.title : annPreset.title}`}
          >
            <defs>
              <marker
                id="algo10-lab-arr-accent"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker
                id="algo10-lab-arr-ok"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
            </defs>

            <rect
              x="10"
              y="8"
              width="820"
              height="302"
              rx="10"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />

            {/* Top edge-label pill clear above diagram */}
            <rect x="26" y="20" width="788" height="24" rx="12" fill="var(--accent-soft)" stroke="var(--accent-border)" />
            <text x="420" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              {currentEdgeTop}
            </text>

            {/* MODE A.1: Vertex Cover */}
            {mode === 'approx' && approxPreset.kind === 'vc' && (
              <g className="algo10-lab-anim">
                <rect x="26" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="11" fontWeight="700" fill="var(--ok)">
                  A. Maximal Matching 2-Approx (|C| = 8, OPT = 4)
                </text>
                {[0, 1, 2, 3].map((i) => {
                  const y = 104 + i * 38;
                  return (
                    <g key={`vc-m-${i}`}>
                      <line x1="92" y1={y} x2="212" y2={y} stroke={showObserve ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth={showObserve ? 2.4 : 1.4} />
                      <circle cx="76" cy={y} r="13" fill={showObserve ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showObserve ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.6" />
                      <text x="76" y={y + 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        u{i + 1}
                      </text>
                      <circle cx="228" cy={y} r="13" fill={showObserve ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showObserve ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.6" />
                      <text x="228" y={y + 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        v{i + 1}
                      </text>
                    </g>
                  );
                })}
                <rect x="262" y="102" width="132" height="128" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="328" y="126" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'Matching |M| = 4' : 'Step 0: Predict'}
                </text>
                <text x="328" y="148" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'OPT ≥ 4 (1/edge)' : 'Disjoint edges'}
                </text>
                <text x="328" y="172" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? '|C| = 8 ≤ 2·OPT' : '|C| = ???'}
                </text>
                <text x="328" y="196" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'Guaranteed ≤ 2×' : 'Worst-case ratio?'}
                </text>

                <rect x="432" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="11" fontWeight="700" fill="var(--danger)">
                  B. Greedy Max-Degree Heuristic (Θ(log n) Failure)
                </text>
                <text x="448" y="98" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Trap: add distractors d₁..d_m connected to subsets of uᵢ
                </text>
                <rect x="448" y="114" width="350" height="54" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
                <text x="623" y="137" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  {showObserve ? 'Greedy picks d₁, d₂, ... first (high degree!)' : 'High-degree distractors look tempting'}
                </text>
                <text x="623" y="156" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Cover grows to Ω(OPT · log n) vertices' : 'Compare against Maximal Matching'}
                </text>
                <rect x="448" y="182" width="350" height="56" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="206" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'Takeaway: Matching lower bound beats greedy' : 'Commit prediction above before revealing'}
                </text>
                <text x="623" y="225" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'Linear-time O(V + E) 2-approximation' : 'Advance to Step 1 (Observe Trace)'}
                </text>
              </g>
            )}

            {/* MODE A.2: Christofides */}
            {mode === 'approx' && approxPreset.kind === 'christofides' && (
              <g className="algo10-lab-anim">
                <rect x="26" y="56" width="460" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.4" />
                <text x="42" y="77" fontSize="11" fontWeight="700" fill="var(--accent)">
                  6-City Metric Graph: MST T (solid) + Odd-Vertex Matching M (dashed)
                </text>
                {/* Edges */}
                <line x1="90" y1="120" x2="210" y2="120" stroke="var(--accent)" strokeWidth="2.2" />
                <line x1="210" y1="120" x2="330" y2="120" stroke="var(--accent)" strokeWidth="2.2" />
                <line x1="210" y1="120" x2="210" y2="210" stroke="var(--accent)" strokeWidth="2.2" />
                <line x1="210" y1="210" x2="90" y2="210" stroke="var(--accent)" strokeWidth="2.2" />
                <line x1="330" y1="120" x2="420" y2="210" stroke="var(--accent)" strokeWidth="2.2" />
                {showObserve && (
                  <>
                    <line x1="90" y1="120" x2="90" y2="210" stroke="var(--ok)" strokeWidth="2.4" strokeDasharray="5 3" />
                    <line x1="330" y1="120" x2="420" y2="210" stroke="var(--ok)" strokeWidth="2.4" strokeDasharray="5 3" />
                  </>
                )}
                {[
                  { id: 'A*', x: 90, y: 120, odd: true },
                  { id: 'B', x: 210, y: 120, odd: false },
                  { id: 'C*', x: 330, y: 120, odd: true },
                  { id: 'D*', x: 90, y: 210, odd: true },
                  { id: 'E', x: 210, y: 210, odd: false },
                  { id: 'F*', x: 420, y: 210, odd: true },
                ].map((n) => (
                  <g key={n.id}>
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r="16"
                      fill={n.odd ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
                      stroke={n.odd ? 'var(--warn)' : 'var(--accent)'}
                      strokeWidth="1.7"
                    />
                    <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {n.id}
                    </text>
                  </g>
                ))}
                <text x="256" y="244" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  * = Odd degree in MST T (|O| = 4 always even)
                </text>

                <rect x="502" y="56" width="312" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.4" />
                <text x="518" y="77" fontSize="11" fontWeight="700" fill="var(--ok)">
                  Cost Decomposition
                </text>
                {[
                  { lbl: '1. MST w(T)', val: '40  (≤ OPT = 44)', tone: 'accent', y: 94 },
                  { lbl: '2. MWPM w(M)', val: showObserve ? '≤ 22  (≤ 0.5·OPT)' : '???  (Predict above)', tone: 'ok', y: 142 },
                  { lbl: '3. Shortcut Tour', val: showObserve ? '≤ 62  (≤ 1.5·OPT)' : 'T ∪ M Eulerian walk', tone: 'warn', y: 190 },
                ].map((row) => (
                  <g key={row.lbl}>
                    <rect x="518" y={row.y} width="280" height="38" rx="6" fill={`var(--${row.tone}-soft)`} stroke={`var(--${row.tone}-border)`} />
                    <text x="530" y={row.y + 16} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${row.tone})`}>
                      {row.lbl}
                    </text>
                    <text x="530" y={row.y + 30} fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
                      {row.val}
                    </text>
                  </g>
                ))}
              </g>
            )}

            {/* MODE A.3: Knapsack FPTAS */}
            {mode === 'approx' && approxPreset.kind === 'knapsack' && (
              <g className="algo10-lab-anim">
                <rect x="26" y="56" width="788" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.4" />
                <text x="44" y="79" fontSize="11.2" fontWeight="700" fill="var(--ok)">
                  Profit Scaling Trace: n = 4 Items, V_max = 10,000, Tolerance ε = 0.2 ⇒ Scaling Factor K = ε·V_max / n = 500
                </text>
                {[
                  { item: 'Item 1', raw: 'v₁ = 10,000', scaled: showObserve ? 'v′₁ = ⌊10000/500⌋ = 20' : 'v′₁ = ???', loss: showObserve ? 'loss = 0' : 'Step 0' },
                  { item: 'Item 2', raw: 'v₂ = 6,420', scaled: showObserve ? 'v′₂ = ⌊6420/500⌋ = 12' : 'v′₂ = ???', loss: showObserve ? 'loss = 420 < K' : 'Step 0' },
                  { item: 'Item 3', raw: 'v₃ = 3,910', scaled: showObserve ? 'v′₃ = ⌊3910/500⌋ = 7' : 'v′₃ = ???', loss: showObserve ? 'loss = 410 < K' : 'Step 0' },
                  { item: 'DP Bound', raw: 'Raw Σvᵢ = 20,330', scaled: showObserve ? 'Scaled Σv′ᵢ ≤ n²/ε = 80' : 'Table size?', loss: showObserve ? 'Total loss ≤ n·K = 2,000 ≤ ε·OPT' : 'O(n³/ε)' },
                ].map((r, idx) => {
                  const y = 94 + idx * 38;
                  return (
                    <g key={r.item}>
                      <rect x="44" y={y} width="752" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                      <text x="60" y={y + 19} fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                        {r.item}
                      </text>
                      <text x="170" y={y + 19} fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
                        {r.raw}
                      </text>
                      <text x="370" y={y + 19} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        {r.scaled}
                      </text>
                      <text x="600" y={y + 19} fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--warn)">
                        {r.loss}
                      </text>
                    </g>
                  );
                })}
              </g>
            )}

            {/* MODE B.1: HNSW Layers */}
            {mode === 'ann' && annPreset.kind === 'hnsw-layers' && (
              <g className="algo10-lab-anim">
                {[
                  { lvl: 'Layer 2 (Sparse Express)', y: 64, nodes: [270, 710], beam: 'ef = 1 greedy', tone: 'accent' },
                  { lvl: 'Layer 1 (Medium Hops)', y: 130, nodes: [270, 480, 710], beam: 'ef = 1 greedy', tone: 'accent' },
                  { lvl: 'Layer 0 (All N Vectors)', y: 196, nodes: [270, 360, 450, 540, 630, 710], beam: showObserve ? 'beam efSearch ≥ k' : 'beam ???', tone: 'ok' },
                ].map((layer) => (
                  <g key={layer.lvl}>
                    <rect x="26" y={layer.y} width="788" height="50" rx="8" fill="var(--bg-elevated)" stroke={`var(--${layer.tone}-border)`} strokeWidth="1.4" />
                    <text x="42" y={layer.y + 20} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${layer.tone})`}>
                      {layer.lvl}
                    </text>
                    <text x="42" y={layer.y + 38} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      {layer.beam}
                    </text>
                    {layer.nodes.map((nx, idx) => (
                      <g key={`${layer.lvl}-${nx}`}>
                        {idx > 0 && (
                          <line
                            x1={layer.nodes[idx - 1] + 12}
                            y1={layer.y + 25}
                            x2={nx - 12}
                            y2={layer.y + 25}
                            stroke={showObserve ? `var(--${layer.tone})` : 'var(--border-strong)'}
                            strokeWidth="1.8"
                          />
                        )}
                        <circle
                          cx={nx}
                          cy={layer.y + 25}
                          r="12"
                          fill={showObserve && nx >= 630 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                          stroke={showObserve && nx >= 630 ? 'var(--ok)' : `var(--${layer.tone})`}
                          strokeWidth="1.5"
                        />
                        <text x={nx} y={layer.y + 29} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                          {idx === 0 ? 'ep' : nx === 710 && layer.lvl.startsWith('Layer 0') ? 'q*' : `v${idx}`}
                        </text>
                      </g>
                    ))}
                  </g>
                ))}
                {showObserve && (
                  <>
                    <line x1="710" y1="102" x2="710" y2="140" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo10-lab-arr-ok)" />
                    <line x1="710" y1="168" x2="710" y2="206" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#algo10-lab-arr-ok)" />
                  </>
                )}
              </g>
            )}

            {/* MODE B.2: HNSW RNG Diversity */}
            {mode === 'ann' && annPreset.kind === 'hnsw-rng' && (
              <g className="algo10-lab-anim">
                <rect x="26" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="11" fontWeight="700" fill="var(--danger)">
                  A. Naive Closest-M (M = 3): Trapped in Cluster A
                </text>
                <circle cx="90" cy="162" r="15" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
                <text x="90" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">p</text>
                {[
                  { id: 'u1', x: 165, y: 122 },
                  { id: 'u2', x: 176, y: 162 },
                  { id: 'u3', x: 165, y: 202 },
                ].map((u) => (
                  <g key={u.id}>
                    <line x1="105" y1="162" x2={u.x - 13} y2={u.y} stroke="var(--danger)" strokeWidth="2" />
                    <circle cx={u.x} cy={u.y} r="13" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
                    <text x={u.x} y={u.y + 4} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">{u.id}</text>
                  </g>
                ))}
                <circle cx="348" cy="162" r="16" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 3" strokeWidth="1.5" />
                <text x="348" y="166" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">q (B)</text>
                <text x="217" y="240" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--danger)">
                  {showObserve ? 'All 3 edges point right into Cluster A; bridge missed!' : 'All M slots spent on one angle'}
                </text>

                <rect x="432" y="56" width="382" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="11" fontWeight="700" fill="var(--ok)">
                  B. RNG Heuristic (M = 3): Bridge Preserved
                </text>
                <circle cx="496" cy="162" r="15" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
                <text x="496" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">p</text>
                <line x1="511" y1="162" x2="566" y2="162" stroke="var(--ok)" strokeWidth="2.1" />
                <circle cx="580" cy="162" r="13" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
                <text x="580" y="166" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">u2</text>
                {showObserve && (
                  <line x1="510" y1="154" x2="736" y2="154" stroke="var(--ok)" strokeWidth="2.3" markerEnd="url(#algo10-lab-arr-ok)" />
                )}
                <circle cx="754" cy="162" r="16" fill={showObserve ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showObserve ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.7" />
                <text x="754" y="166" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">q (B)</text>
                <text x="623" y="240" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'u1 & u3 pruned (closer to u2 than p) ⇒ bridge kept!' : 'RNG checks angular separation'}
                </text>
              </g>
            )}

            {/* MODE B.3: DiskANN / Vamana */}
            {mode === 'ann' && annPreset.kind === 'diskann' && (
              <g className="algo10-lab-anim">
                <rect x="26" y="56" width="330" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
                <text x="42" y="79" fontSize="11" fontWeight="700" fill="var(--accent)">
                  DRAM (Fast RAM Budget)
                </text>
                <rect x="42" y="94" width="298" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
                <text x="191" y="114" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Compressed PQ Codes (1B × ~64 B)
                </text>
                <text x="191" y="130" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  Rank candidate neighbors in ~ns
                </text>
                <rect x="42" y="152" width="298" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="191" y="172" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'Medoid + Cached Top-Hop Nodes' : 'Single-Layer Entry Point'}
                </text>
                <text x="191" y="188" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'Zero upper-layer SSD hops!' : 'Predict SSD layout at right'}
                </text>

                <line x1="356" y1="156" x2="432" y2="156" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#algo10-lab-arr-ok)" />
                <rect x="358" y="118" width="72" height="24" rx="12" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="394" y="134" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'Beam W' : 'I/O'}
                </text>

                <rect x="438" y="56" width="376" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                <text x="454" y="79" fontSize="11" fontWeight="700" fill="var(--ok)">
                  NVMe SSD (Single-Layer Vamana Graph, α ≥ 1.2)
                </text>
                <rect x="454" y="96" width="344" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="626" y="118" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  4 KiB Block = [Full FP32 Vector | Neighbor IDs]
                </text>
                <text x="626" y="138" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? '1 SSD read yields BOTH exact vector & next edges' : 'Co-located node layout'}
                </text>
                <rect x="454" y="168" width="344" height="68" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="626" y="192" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'Async W-wide NVMe batching + exact final rerank' : 'Hides ~100 µs NVMe latency'}
                </text>
                <text x="626" y="214" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? '10×–16× lower RAM cost than in-memory HNSW' : 'Advance to Step 1 to reveal trace'}
                </text>
              </g>
            )}

            {/* Bottom edge-label pill clear below all boxes */}
            <rect x="26" y="272" width="788" height="24" rx="12" fill="var(--ok-soft)" stroke="var(--ok-border)" />
            <text x="420" y="288" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              {showObserve ? currentEdgeBottom : 'Step 0 (Predict): Select an answer above before advancing to Step 1'}
            </text>
          </svg>
        </div>

        {/* Step Summary / Explain Banner */}
        <div className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
            {showExplain ? (
              !hasPred || matched ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : null}
            <div>
              <strong>{STEP_LABELS[step]}:</strong>{' '}
              {mode === 'approx'
                ? approxPreset.stepSummaries[step]
                : annPreset.stepSummaries[step]}
              {showExplain && (
                <div style={{ marginTop: '0.3rem', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                  Verdict: {mode === 'approx' ? approxPreset.verdict : annPreset.verdict}
                  {hasPred && !matched && (
                    <span style={{ color: 'var(--warn)', marginLeft: '0.5rem' }}>
                      (Your Step-0 prediction differed — compare the trace above!)
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
