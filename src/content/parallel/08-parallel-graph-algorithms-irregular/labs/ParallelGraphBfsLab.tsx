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

type PresetId = 'push-pull-crossover' | 'hub-skew-merrill' | 'afforest-cc-skip' | 'custom-sandbox';
type LabMode = 'bfs' | 'merrill' | 'afforest';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  mode: LabMode;
  question: string;
  options: PredictionOption[];
  correctOptionId: string;
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'push-pull-crossover': {
    id: 'push-pull-crossover',
    shortLabel: '1. Beamer Push–Pull BFS',
    title: 'Direction-Optimizing BFS (V = 1M, E = 32M, α = 14, β = 24)',
    mode: 'bfs',
    question:
      'At BFS Level 3 on a 1M-vertex scale-free graph, the active frontier explodes to m_f = 14.2M edges while unvisited edges are m_u = 16.3M. Why does switching Push → Pull cut edge inspections by ~10×?',
    options: [
      { id: 'pull-degree', label: 'Pull skips checking vertices whose degree is above 14' },
      { id: 'early-break', label: 'Pull scans unvisited vertices and breaks on the FIRST neighbor in frontier—no atomics!' },
      { id: 'pull-simd', label: 'Pull converts CSR into a dense matrix for AVX-512' },
      { id: 'less-levels', label: 'Pull reduces the graph diameter from 6 hops to 2 hops' },
    ],
    correctOptionId: 'early-break',
    stepSummaries: [
      'Inspect Levels 0–2 (Top-Down Push): frontier is tiny (n_f ≤ 7,800, m_f ≤ 1.45M). Push only inspects outgoing edges of active vertices and beats scanning all 1M vertices.',
      'Level 3 Crossover (m_f = 14.2M > m_u / α = 1.16M): Push would test 14.2M edges with atomic CAS! Beamer’s α-threshold triggers Bottom-Up Pull across the 752k unvisited vertices.',
      'Level 3–4 Pull Execution: each unvisited vertex scans incoming neighbors and stops IMMEDIATELY upon finding one visited parent (~1.9 probes avg → 1.43M reads at L3, 0.25M at L4) with zero CAS atomics!',
      'Level 5–6 Hysteresis Return & Verdict: once n_f shrinks below V/β = 41.7k at Level 6, β-threshold switches back to Push. Total checks drop from 31.8M (Push-Only) to 3.4M (9.3× savings)!',
    ],
    verdictSummary:
      'Direction-Optimizing BFS cuts total edge inspections from 31.8M (Push-Only) and 68M+ (Pull-Only) down to 3.4M (~9.3× fewer checks) and eliminates peak-level CAS atomic storms.',
  },
  'hub-skew-merrill': {
    id: 'hub-skew-merrill',
    shortLabel: '2. Hub Skew & Merrill Scan',
    title: 'Power-Law Hub Skew: Thread-per-Vertex Stragglers vs. Merrill Scan-Based Expansion',
    mode: 'merrill',
    question:
      'An 8-vertex active frontier has hub V0 (degree 16) plus 7 low-degree vertices (degrees 1–2, total = 26 edges) across 4 threads/lanes. What happens under naive Vertex-Static assignment vs. Merrill Scan Expansion?',
    options: [
      { id: 'both-equal', label: 'Both take ~6.5 edge steps per thread because degree averages 3.25' },
      { id: 'static-straggler', label: 'Vertex-Static stalls Thread 0 on 18 edges while Merrill prefix-scan balances 7/7/6/6 edges!' },
      { id: 'merrill-drops', label: 'Merrill drops V0’s extra edges beyond degree 4' },
      { id: 'cas-faster', label: 'Thread-per-vertex eliminates all atomic CAS collisions' },
    ],
    correctOptionId: 'static-straggler',
    stepSummaries: [
      'Inspect the active frontier degrees: V0 = 16, V1 = 2, V2 = 1, V3 = 2, V4 = 1, V5 = 1, V6 = 2, V7 = 1 (total = 26 outgoing edges across P = 4 workers). Predict the load distribution.',
      'Naive Vertex-Static (2 vertices/worker): Worker 0 gets V0+V1 = 18 edges (69% of total work!), while Workers 1–3 finish 3 edges and stall idle! In SIMT GPU warps, 31 lanes mask off waiting for Lane 0.',
      'Merrill Scan-Based Expansion: compute exclusive prefix scan of degrees [0, 16, 18, 19, 21, 22, 23, 25], flatten the 26-edge interval, and binary-search/slice [7, 7, 6, 6] edges evenly across all 4 workers/CTAs!',
      'Verdict: Merrill Scan-Based Warp/CTA expansion cuts max per-worker span from 18 down to 7 (2.57× faster critical path) and keeps all 32 GPU SIMT lanes active with coalesced neighbor loads.',
    ],
    verdictSummary:
      'Vertex-Static suffers a 18-edge straggler on Worker 0 (vs. 2–3 on others). Merrill prefix-scan flattening partitions all 26 edges into [7, 7, 6, 6] balanced slices across workers/CTAs.',
  },
  'afforest-cc-skip': {
    id: 'afforest-cc-skip',
    shortLabel: '3. Afforest CC Skip',
    title: 'Afforest Connected Components: Neighbor Sampling + Giant-Component Skip (E = 20M)',
    mode: 'afforest',
    question:
      'In a 20M-edge power-law graph, 82% of vertices belong to one giant component. After k = 2 neighbor-sampling rounds identify the giant root, what does Afforest do on the remaining 18M edges?',
    options: [
      { id: 'rescan-all', label: 'Hooks all 20M edges anyway to verify Shiloach–Vishkin invariants' },
      { id: 'skip-giant', label: 'Skips linking any vertex already rooted in the giant component—bypassing ~78% of edges!' },
      { id: 'delete-nodes', label: 'Deletes the giant component from the CSR output' },
      { id: 'run-bfs', label: 'Falls back to sequential DFS on the giant component' },
    ],
    correctOptionId: 'skip-giant',
    stepSummaries: [
      'Baseline Shiloach–Vishkin processes all 20M edges every hooking round and repeats pointer jumping until convergence—burning ~40M+ edge inspections and atomic hooks on the giant component.',
      'Phase 1 (Afforest k=2 Subgraph Sampling): each vertex hooks ONLY its first k = 2 edges and runs pointer jumping. That tiny 2M-edge pass already merges 80%+ of the giant component!',
      'Phase 2 (Mode Detection & Giant Skip): sample 1,024 vertex roots to identify the dominant component ID c_giant. During full-edge hooking, any vertex v with p[v] == c_giant skips scanning its adjacency list entirely!',
      'Verdict: Afforest cuts edge inspections from 20M+ down to ~4.4M (4.5× fewer DRAM reads) while remaining 100% exact on every small component and bridge edge!',
    ],
    verdictSummary:
      'By hooking k = 2 sampled edges first and skipping vertices already attached to the sampled giant root c_giant, Afforest eliminates ~78% of full-graph edge scans while preserving exact components.',
  },
  'custom-sandbox': {
    id: 'custom-sandbox',
    shortLabel: '4. Custom BFS Sandbox',
    title: 'Interactive Graph BFS Sandbox: Tune V, Avg Degree, Beamer α/β & Strategy',
    mode: 'bfs',
    question:
      'Tune graph size V, average degree, and Beamer α / β thresholds below. Predict whether Direction-Optimizing BFS beats both Push-Only and Pull-Only in total edge checks.',
    options: [
      { id: 'dir-wins', label: 'Direction-Optimizing achieves lowest total edge checks across all levels' },
      { id: 'push-wins', label: 'Push-Only beats Direction-Optimizing even at dense mid-levels' },
    ],
    correctOptionId: 'dir-wins',
    stepSummaries: [
      'Configure your synthetic small-world graph (V, avg degree) and Beamer α / β switching thresholds. Predict total edge checks across Levels 0..6.',
      'Evaluate Level 0–6 frontier expansion: Push excels when m_f ≪ m_u / α (sparse ends); Pull excels during mid-graph explosion via early-exit neighbor checks.',
      'Inspect per-level edge checks and active execution mode (PUSH vs. PULL) under your chosen α and β hysteresis settings.',
      'Verdict computed live from your current (V, deg, α, β) configuration.',
    ],
    verdictSummary: 'Live Beamer Direction-Optimizing BFS cost comparison against Push-Only and Pull-Only.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Frontier / Skew Step',
  '3. Balance / Threshold',
  '4. Verdict',
] as const;

interface BfsLevelStat {
  level: number;
  nf: number;
  mf: number;
  mu: number;
  unvisitedV: number;
  pushChecks: number;
  pullChecks: number;
  dirMode: 'PUSH' | 'PULL';
  dirChecks: number;
}

function simulateBfs(vCount: number, avgDeg: number, alpha: number, beta: number): BfsLevelStat[] {
  // Normalized small-world frontier fractions across 7 levels (L0..L6)
  const nfFracs = [1 / vCount, 0.000064, 0.0078, 0.24, 0.61, 0.138, 0.0039];
  const totalE = vCount * avgDeg;
  let visitedCum = 0;
  let edgesVisitedCum = 0;
  let inPull = false;

  return nfFracs.map((frac, level) => {
    const nf = Math.max(1, Math.round(vCount * frac));
    const mf = Math.min(totalE, Math.round(nf * avgDeg * (level === 3 ? 1.85 : level === 4 ? 0.71 : 1.0)));
    const unvisitedV = Math.max(0, vCount - visitedCum - nf);
    const mu = Math.max(1, totalE - edgesVisitedCum - mf);

    if (!inPull && mf > mu / alpha) {
      inPull = true;
    } else if (inPull && nf < vCount / beta) {
      inPull = false;
    }

    const pushChecks = mf;
    // Expected probes before hitting a visited parent in Pull depends on fraction of visited neighbors
    const visitedProb = Math.max(0.05, (visitedCum + nf) / vCount);
    const expectedProbes = level === 0 ? avgDeg : Math.min(avgDeg, Math.max(1.2, 1.0 / visitedProb));
    const pullChecks = Math.round(unvisitedV * expectedProbes);
    const dirMode: 'PUSH' | 'PULL' = inPull ? 'PULL' : 'PUSH';
    const dirChecks = inPull ? pullChecks : pushChecks;

    visitedCum = Math.min(vCount, visitedCum + nf);
    edgesVisitedCum = Math.min(totalE, edgesVisitedCum + mf);

    return {
      level,
      nf,
      mf,
      mu,
      unvisitedV,
      pushChecks,
      pullChecks,
      dirMode,
      dirChecks,
    };
  });
}

const HUB_FRONTIER = [
  { id: 'V0', deg: 16 },
  { id: 'V1', deg: 2 },
  { id: 'V2', deg: 1 },
  { id: 'V3', deg: 2 },
  { id: 'V4', deg: 1 },
  { id: 'V5', deg: 1 },
  { id: 'V6', deg: 2 },
  { id: 'V7', deg: 1 },
];

export function ParallelGraphBfsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('push-pull-crossover');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);

  const [customV, setCustomV] = useState<number>(1_000_000);
  const [customDeg, setCustomDeg] = useState<number>(32);
  const [customAlpha, setCustomAlpha] = useState<number>(14);
  const [customBeta, setCustomBeta] = useState<number>(24);

  const containerRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];

  const activeV = presetId === 'custom-sandbox' ? customV : 1_000_000;
  const activeDeg = presetId === 'custom-sandbox' ? customDeg : 32;
  const activeAlpha = presetId === 'custom-sandbox' ? customAlpha : 14;
  const activeBeta = presetId === 'custom-sandbox' ? customBeta : 24;

  const bfsLevels = simulateBfs(activeV, activeDeg, activeAlpha, activeBeta);
  const totalPush = bfsLevels.reduce((acc, l) => acc + l.pushChecks, 0);
  const totalPull = bfsLevels.reduce((acc, l) => acc + l.pullChecks, 0);
  const totalDir = bfsLevels.reduce((acc, l) => acc + l.dirChecks, 0);
  const maxBar = Math.max(...bfsLevels.map((l) => Math.max(l.pushChecks, l.pullChecks, l.dirChecks)));

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.graph-anim-target',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, activeV, activeDeg, activeAlpha, activeBeta, reducedMotion] }
  );

  const showMiddle = step >= 1;
  const showDetail = step >= 2;
  const showVerdict = step >= 3;

  const effectiveTruth =
    presetId === 'custom-sandbox'
      ? totalDir <= totalPush
        ? 'dir-wins'
        : 'push-wins'
      : preset.correctOptionId;
  const predictionMatched = prediction !== null && prediction === effectiveTruth;

  const bannerClass = !showVerdict ? '' : 'lab-banner--ok';

  return (
    <CustomLab
      title="Direction-Optimizing BFS, Merrill Scan Load Balance & Afforest CC Explorer"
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

        {presetId === 'custom-sandbox' && (
          <div className="panel-box" style={{ padding: '0.6rem 0.85rem' }}>
            <div className="lab-grid-2">
              <label className="slider-control">
                <span className="mono">
                  Vertices V: <strong>{(customV / 1_000_000).toFixed(2)}M</strong>
                </span>
                <input
                  type="range"
                  min={200000}
                  max={4000000}
                  step={200000}
                  value={customV}
                  onChange={(e) => setCustomV(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="mono">
                  Avg Degree: <strong>{customDeg}</strong>
                </span>
                <input
                  type="range"
                  min={8}
                  max={64}
                  step={4}
                  value={customDeg}
                  onChange={(e) => setCustomDeg(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="mono">
                  Beamer α (Push → Pull): <strong>{customAlpha}</strong>
                </span>
                <input
                  type="range"
                  min={4}
                  max={32}
                  step={2}
                  value={customAlpha}
                  onChange={(e) => setCustomAlpha(Number(e.target.value))}
                />
              </label>
              <label className="slider-control">
                <span className="mono">
                  Beamer β (Pull → Push): <strong>{customBeta}</strong>
                </span>
                <input
                  type="range"
                  min={8}
                  max={48}
                  step={4}
                  value={customBeta}
                  onChange={(e) => setCustomBeta(Number(e.target.value))}
                />
              </label>
            </div>
          </div>
        )}

        {step === 0 && (
          <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.45rem' }}>
              <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
              <span style={{ fontSize: '0.84rem', fontWeight: 700 }}>{preset.question}</span>
            </div>
            <div className="check-options" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              {preset.options.map((opt) => {
                const chosen = prediction === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`check-option ${chosen ? 'active' : ''}`}
                    style={{
                      borderColor: chosen ? 'var(--accent)' : undefined,
                      background: chosen ? 'var(--accent-soft)' : undefined,
                      padding: '0.45rem 0.65rem',
                    }}
                    onClick={() => setPrediction(opt.id)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <span className="check-opt-badge mono">{opt.id.slice(0, 1).toUpperCase()}</span>
                      <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{opt.label}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Mode 1: Beamer BFS */}
        {preset.mode === 'bfs' && (
          <div className="panel-box graph-anim-target" style={{ padding: '0.6rem 0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.45rem' }}>
              <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Activity size={14} style={{ color: 'var(--accent)' }} />
                Edge Inspections per BFS Level (Push-Only vs. Direction-Optimizing)
              </span>
              <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Push-Only: <strong>{(totalPush / 1e6).toFixed(2)}M</strong> · Pull-Only:{' '}
                <strong>{(totalPull / 1e6).toFixed(2)}M</strong> · Dir-Opt:{' '}
                <strong style={{ color: 'var(--ok)' }}>{(totalDir / 1e6).toFixed(2)}M</strong>
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
              {bfsLevels.map((lvl) => {
                const pushPct = (lvl.pushChecks / maxBar) * 100;
                const dirPct = (lvl.dirChecks / maxBar) * 100;
                const isPullActive = showMiddle && lvl.dirMode === 'PULL';
                return (
                  <div key={lvl.level} style={{ display: 'grid', gridTemplateColumns: '86px minmax(0, 1fr) 112px', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="mono" style={{ fontSize: '0.73rem', fontWeight: 700 }}>
                      L{lvl.level} ({lvl.nf >= 1000 ? `${(lvl.nf / 1000).toFixed(0)}k` : lvl.nf})
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <div style={{ height: 9, background: 'var(--bg-subtle)', borderRadius: 4, overflow: 'hidden' }}>
                        <div style={{ width: `${Math.max(1.5, pushPct)}%`, height: '100%', background: 'var(--danger)', opacity: 0.72 }} />
                      </div>
                      {showMiddle && (
                        <div style={{ height: 9, background: 'var(--bg-subtle)', borderRadius: 4, overflow: 'hidden' }}>
                          <div
                            style={{
                              width: `${Math.max(1.5, dirPct)}%`,
                              height: '100%',
                              background: isPullActive ? 'var(--ok)' : 'var(--accent)',
                            }}
                          />
                        </div>
                      )}
                    </div>
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        textAlign: 'right',
                        color: isPullActive ? 'var(--ok)' : 'var(--accent)',
                      }}
                    >
                      {showMiddle
                        ? `${lvl.dirMode} ${(lvl.dirChecks / 1e6).toFixed(2)}M`
                        : `PUSH ${(lvl.pushChecks / 1e6).toFixed(2)}M`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Mode 2: Hub Skew & Merrill Scan */}
        {preset.mode === 'merrill' && (
          <div className="panel-box graph-anim-target" style={{ padding: '0.6rem 0.85rem' }}>
            <svg
              viewBox="0 0 820 206"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Comparison of naive vertex-static assignment causing an 18-edge straggler versus Merrill scan-based expansion balancing 7, 7, 6, 6 edges"
            >
              {/* Left: Vertex-Static */}
              <rect x="12" y="8" width="388" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
              <text x="26" y="29" fontSize="11" fontWeight="700" fill="var(--danger)">
                A. Naive Vertex-Static (2 Vertices / Worker)
              </text>
              {[
                { w: 'W0 (V0+V1)', edges: 18, color: 'var(--danger)' },
                { w: 'W1 (V2+V3)', edges: 3, color: 'var(--accent)' },
                { w: 'W2 (V4+V5)', edges: 2, color: 'var(--accent)' },
                { w: 'W3 (V6+V7)', edges: 3, color: 'var(--accent)' },
              ].map((row, i) => {
                const y = 48 + i * 32;
                const barW = showMiddle ? (row.edges / 18) * 215 : 25;
                return (
                  <g key={row.w}>
                    <text x="26" y={y + 15} fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
                      {row.w}
                    </text>
                    <rect x="116" y={y} width={barW} height="20" rx="4" fill={row.color} opacity="0.82" />
                    <text x={122 + barW} y={y + 14} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {showMiddle ? `${row.edges} edges` : '?'}
                    </text>
                  </g>
                );
              })}
              <text x="206" y="185" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
                {showMiddle ? 'W1–W3 idle 83% of time waiting on W0 hub + CAS storms!' : 'Click Step 2 to dispatch'}
              </text>

              {/* Right: Merrill Scan Expansion */}
              <rect x="420" y="8" width="388" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
              <text x="434" y="29" fontSize="11" fontWeight="700" fill="var(--ok)">
                B. Merrill Prefix-Scan Expansion (Edge-Balanced)
              </text>
              {[
                { w: 'W0 [0..6]', edges: 7 },
                { w: 'W1 [7..13]', edges: 7 },
                { w: 'W2 [14..19]', edges: 6 },
                { w: 'W3 [20..25]', edges: 6 },
              ].map((row, i) => {
                const y = 48 + i * 32;
                const barW = showDetail ? (row.edges / 18) * 215 : 25;
                return (
                  <g key={row.w}>
                    <text x="434" y={y + 15} fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
                      {row.w}
                    </text>
                    <rect x="524" y={y} width={barW} height="20" rx="4" fill="var(--ok)" opacity="0.85" />
                    <text x={530 + barW} y={y + 14} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {showDetail ? `${row.edges} edges` : '?'}
                    </text>
                  </g>
                );
              })}
              <text x="614" y="185" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
                {showDetail
                  ? `Prefix scan: [${HUB_FRONTIER.map((h) => h.deg).join(',')}] → 26 total → 2.57× faster!`
                  : 'Step 3 flattens frontier via Blelloch scan'}
              </text>
            </svg>
          </div>
        )}

        {/* Mode 3: Afforest CC Skip */}
        {preset.mode === 'afforest' && (
          <div className="panel-box graph-anim-target" style={{ padding: '0.6rem 0.85rem' }}>
            <div className="lab-grid-3">
              <div className="panel-box" style={{ padding: '0.6rem 0.75rem', borderColor: 'var(--danger)' }}>
                <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--danger)' }}>
                  Baseline Shiloach–Vishkin
                </div>
                <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '0.2rem' }}>
                  20.0M edges / round
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                  Hooks every edge of the 82% giant component repeatedly.
                </div>
              </div>
              <div className="panel-box" style={{ padding: '0.6rem 0.75rem', borderColor: showMiddle ? 'var(--accent)' : 'var(--border)' }}>
                <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)' }}>
                  1. Neighbor Sample (k = 2)
                </div>
                <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '0.2rem' }}>
                  {showMiddle ? '2.0M edges' : 'Pending…'}
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                  {showMiddle ? 'Merges 80%+ of giant component + identifies root c_giant.' : 'Advance to Step 2.'}
                </div>
              </div>
              <div className="panel-box" style={{ padding: '0.6rem 0.75rem', borderColor: showDetail ? 'var(--ok)' : 'var(--border)' }}>
                <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--ok)' }}>
                  2. Full Pass (Giant Skipped)
                </div>
                <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '0.2rem' }}>
                  {showDetail ? '2.4M remaining' : 'Pending…'}
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                  {showDetail ? 'Total = 4.4M checks (4.5× reduction, 100% exact!).' : 'Advance to Step 3.'}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />}
              {!showVerdict && preset.mode === 'merrill' && showMiddle && !showDetail && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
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
                    ? `Push-Only = ${(totalPush / 1e6).toFixed(2)}M, Pull-Only = ${(totalPull / 1e6).toFixed(2)}M, Dir-Opt = ${(totalDir / 1e6).toFixed(2)}M (${(totalPush / Math.max(1, totalDir)).toFixed(1)}× fewer checks than Push-Only).`
                    : preset.verdictSummary}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Prediction differed — inspect trace'}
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
