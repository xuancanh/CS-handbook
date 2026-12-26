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

type PresetId = 'frontier-politeness' | 'simhash-hamming' | 'pagerank-dangling' | 'spider-trap-teleport';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  modeBadge: string;
  predictionQuestion: string;
  options: PredictionOption[];
  truth: string;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

// --- Exact Precomputed Math for Preset 2: 64-bit SimHash & 4-Block Pigeonhole ---
const SIM_ORIG_BLOCKS = [0xa3f1, 0x7c28, 0x904e, 0x1b52] as const; // B3, B2, B1, B0
const SIM_EDIT_BLOCKS = [0xa3f9, 0x7c28, 0x906a, 0x1b52] as const; // B3 flips 1 bit (0x0008), B1 flips 2 bits (0x0024)

function popcount16(x: number): number {
  let v = x & 0xffff;
  let c = 0;
  while (v !== 0) {
    c += v & 1;
    v >>>= 1;
  }
  return c;
}

const SIM_BLOCK_DIFFS = SIM_ORIG_BLOCKS.map((b, i) => popcount16(b ^ SIM_EDIT_BLOCKS[i]));
const SIM_TOTAL_HAMMING = SIM_BLOCK_DIFFS.reduce((a, b) => a + b, 0);

const hex16 = (v: number) => `0x${v.toString(16).toUpperCase().padStart(4, '0')}`;

// --- Exact Precomputed Math for Preset 3: PageRank Dangling Node (4 nodes: A, B, C, D) ---
// Graph: A -> {B, C}, B -> {C}, C -> {A, D}, D -> {} (dangling)
function stepRawDangling(r: readonly number[]): number[] {
  const [a, b, c] = r;
  return [
    0.5 * c, // from C
    0.5 * a, // from A
    0.5 * a + 1.0 * b, // from A, B
    0.5 * c, // from C
  ];
}

function stepDampedDangling(r: readonly number[], alpha = 0.85): number[] {
  const [a, b, c, d] = r;
  const n = 4;
  const danglingShare = (alpha * d) / n;
  const teleport = (1 - alpha) / n;
  return [
    alpha * (0.5 * c) + danglingShare + teleport,
    alpha * (0.5 * a) + danglingShare + teleport,
    alpha * (0.5 * a + 1.0 * b) + danglingShare + teleport,
    alpha * (0.5 * c) + danglingShare + teleport,
  ];
}

function runIterations(
  init: readonly number[],
  stepFn: (r: readonly number[]) => number[],
  maxSteps: number
): number[][] {
  const hist: number[][] = [[...init]];
  let curr = [...init];
  for (let i = 0; i < maxSteps; i++) {
    curr = stepFn(curr);
    hist.push(curr);
  }
  return hist;
}

const INIT_R = [0.25, 0.25, 0.25, 0.25] as const;
const RAW_DANGLING_HIST = runIterations(INIT_R, stepRawDangling, 30);
const DAMPED_DANGLING_HIST = runIterations(INIT_R, (r) => stepDampedDangling(r, 0.85), 30);

// --- Exact Precomputed Math for Preset 4: Spider Trap (4 nodes: A, B, C, D) ---
// Graph: A -> {B, C}, B -> {A, D}, C -> {A}, D -> {D} (spider trap)
function stepSpiderTrap(r: readonly number[], alpha: number): number[] {
  const [a, b, c, d] = r;
  const n = 4;
  const teleport = (1 - alpha) / n;
  return [
    alpha * (0.5 * b + 1.0 * c) + teleport,
    alpha * (0.5 * a) + teleport,
    alpha * (0.5 * a) + teleport,
    alpha * (0.5 * b + 1.0 * d) + teleport,
  ];
}

const TRAP_NO_TELEPORT_HIST = runIterations(INIT_R, (r) => stepSpiderTrap(r, 1.0), 40);
const TRAP_DAMPED_HIST = runIterations(INIT_R, (r) => stepSpiderTrap(r, 0.85), 40);

const PRESETS: Record<PresetId, LabPreset> = {
  'frontier-politeness': {
    id: 'frontier-politeness',
    shortLabel: '1. Mercator Politeness',
    title: 'Mercator URL Frontier: Back-Queue Heap Politeness vs. Spider Trap',
    modeBadge: 'Crawl Frontier · 5.0 s Host Delay',
    predictionQuestion:
      'With 2 crawler workers and example.com enforcing a 5.0 s politeness delay via a Back-Queue Min-Heap, how does Mercator prevent example.com/cal?d=2099-01-01 (spider trap) from starving docs.org and wiki.net?',
    options: [
      {
        id: 'heap-isolates',
        label: 'Per-host Back Queues + Min-Heap delay isolate example.com; workers immediately fetch docs.org & wiki.net',
      },
      {
        id: 'single-fifo',
        label: 'A single global FIFO queue lets both workers open 2 parallel sockets to example.com at t=0',
      },
      {
        id: 'front-only',
        label: 'Front-Queue priority weights alone prevent workers from hammering example.com without Back Queues',
      },
    ],
    truth: 'heap-isolates',
    stepSummaries: [
      'Inspect the Mercator split: Front Queues rank priority/freshness; Back Queues enforce one First-In First-Out (FIFO) queue per host keyed by nextFetchTime in a Min-Heap.',
      'Worker W1 pops example.com/news from Q0 (t=0.0 -> 0.4 s) and re-inserts host Q0 into the Min-Heap at nextFetchTime = 5.4 s. No other worker may touch example.com before 5.4 s.',
      'Trap URL example.com/cal?d=2099-01-01 arrives in Q0, but workers do NOT block waiting 5 s: Min-Heap immediately hands docs.org (Q1) and wiki.net (Q2) to W1 and W2!',
      'Spider-trap depth/pattern filters quarantine example.com/cal?*, keeping worker utilization near 100% while strictly respecting the 5.0 s per-host politeness contract.',
    ],
    verdictDetail:
      'Back-Queue isolation + Min-Heap scheduling guarantees <= 1 concurrent request per host while keeping all workers saturated on distinct hosts.',
  },
  'simhash-hamming': {
    id: 'simhash-hamming',
    shortLabel: '2. 64-bit SimHash',
    title: "Charikar's 64-Bit SimHash & 4-Block Pigeonhole Hamming <= 3 Lookup",
    modeBadge: 'Near-Dedup · 4 x 16-bit Tables',
    predictionQuestion:
      'Editing 1 header date flips 3 of 64 SimHash bits: 1 bit in block B3 and 2 bits in block B1 (B2 and B0 unchanged). Can a 4-table Pigeonhole index (threshold k <= 3) still locate D_orig in O(1) table probes?',
    options: [
      {
        id: 'pigeonhole-finds',
        label: 'Yes: with 3 flips across 4 blocks, at least 1 block (here B2 & B0) MUST match identically',
      },
      {
        id: 'sha256-better',
        label: 'No: only cryptographic SHA-256 keeps small Hamming distance under 1-token edits',
      },
      {
        id: 'need-scan',
        label: 'No: flipping bits in two separate blocks breaks all 4 tables, forcing an O(N) scan',
      },
    ],
    truth: 'pigeonhole-finds',
    stepSummaries: [
      'Compare original page D_orig against header-edited D_edit. Predict whether 4 x 16-bit Pigeonhole partitioning detects Hamming distance <= 3 without scanning the corpus.',
      'Cryptographic SHA-256 suffers full avalanche (~50% bits flip, 0% prefix overlap). SimHash projects weighted token hashes into 64 signed counters, flipping only 3 bits total.',
      'Probe the 4 Pigeonhole tables (T3..T0) with D_edit blocks: T3 (0xA3F9) and T1 (0x906A) miss, while T2 (0x7C28) and T0 (0x1B52) hit D_orig directly!',
      `Exact XOR + popcount on the tiny candidate bucket confirms Hamming = ${SIM_TOTAL_HAMMING} <= 3 -> near-duplicate caught in O(1) bucket lookups!`,
    ],
    verdictDetail: `Pigeonhole hit on B2 (${hex16(SIM_EDIT_BLOCKS[1])}) & B0 (${hex16(SIM_EDIT_BLOCKS[3])}); exact XOR confirms Hamming = ${SIM_TOTAL_HAMMING} <= 3.`,
  },
  'pagerank-dangling': {
    id: 'pagerank-dangling',
    shortLabel: '3. Dangling PageRank',
    title: 'PageRank Power Iteration: Dangling Dead-End Mass Leak vs. Teleportation',
    modeBadge: 'Markov Chain · alpha = 0.85',
    predictionQuestion:
      'Node D has zero out-links (dangling dead-end) fed by C. Starting from r_0 = [0.25, 0.25, 0.25, 0.25], what happens to total rank mass after 10 steps of naive r = M r vs. damped alpha = 0.85 with dangling redistribution?',
    options: [
      {
        id: 'raw-leaks-damped-conserves',
        label: 'Naive M r leaks mass toward 0; dangling redistribution + alpha = 0.85 preserves sum = 1.000',
      },
      {
        id: 'raw-conserves',
        label: 'Naive M r keeps sum = 1.000 because Node D retains its incoming rank forever',
      },
      {
        id: 'damped-diverges',
        label: 'Adding alpha = 0.85 teleportation causes total rank sum to grow above 1.0 each step',
      },
    ],
    truth: 'raw-leaks-damped-conserves',
    stepSummaries: [
      'Inspect the 4-node graph: A -> {B,C}, B -> {C}, C -> {A,D}, and D -> {} (zero out-links). Predict mass conservation after 10 iterations.',
      `Step t=1: Under naive M r, half of C's mass flows into D and vanishes on the next step (sum drops to ${RAW_DANGLING_HIST[1].reduce((x, y) => x + y, 0).toFixed(3)}). Damped PageRank redistributes D's mass + teleport (sum = 1.000).`,
      `Step t=10: Naive M r has collapsed to total mass ${RAW_DANGLING_HIST[10].reduce((x, y) => x + y, 0).toFixed(3)}! Meanwhile damped PageRank holds sum = 1.000 with C highest (${DAMPED_DANGLING_HIST[10][2].toFixed(3)}).`,
      `Converged (t=30): Naive M r decays to ~0 (${RAW_DANGLING_HIST[30].reduce((x, y) => x + y, 0).toFixed(4)}), while stochastic dangling correction + alpha=0.85 converges cleanly to [A=${DAMPED_DANGLING_HIST[30][0].toFixed(3)}, B=${DAMPED_DANGLING_HIST[30][1].toFixed(3)}, C=${DAMPED_DANGLING_HIST[30][2].toFixed(3)}, D=${DAMPED_DANGLING_HIST[30][3].toFixed(3)}].`,
    ],
    verdictDetail: `At t=30, naive M r total mass collapses to ${RAW_DANGLING_HIST[30].reduce((x, y) => x + y, 0).toFixed(4)}, whereas damped stochastic PageRank preserves 1.0000.`,
  },
  'spider-trap-teleport': {
    id: 'spider-trap-teleport',
    shortLabel: '4. Spider Trap (alpha)',
    title: 'Link-Graph Spider Trap: Why Pure Markov Walks (alpha=1.0) Collapse',
    modeBadge: 'Teleportation · Escape Bound',
    predictionQuestion:
      'Node D only links to itself (D -> D, a spider trap) and receives a link from B. What happens to r(D) as power iteration converges under alpha = 1.0 vs. alpha = 0.85?',
    options: [
      {
        id: 'trap-steals-all',
        label: 'At alpha = 1.0, D absorbs ~100% of rank; at alpha = 0.85, teleportation bounds D so A, B, C keep rank',
      },
      {
        id: 'b-wins-both',
        label: 'Node B keeps the highest rank in both regimes because it has out-degree 2',
      },
      {
        id: 'uniform-both',
        label: 'Both regimes converge to uniform [0.25, 0.25, 0.25, 0.25]',
      },
    ],
    truth: 'trap-steals-all',
    stepSummaries: [
      'Inspect the 4-node link graph where D -> D has no exit links. Predict the stationary rank of D when teleportation is disabled (alpha=1.0) vs. enabled (alpha=0.85).',
      `Step t=2: Without teleportation, every surfer arriving at D via B stays in D forever (r_2(D)=${TRAP_NO_TELEPORT_HIST[2][3].toFixed(3)} vs damped ${TRAP_DAMPED_HIST[2][3].toFixed(3)}).`,
      `Step t=12: At alpha=1.0, D has already drained ${((TRAP_NO_TELEPORT_HIST[12][3]) * 100).toFixed(1)}% of the entire web graph's authority! Teleportation caps D at ${(TRAP_DAMPED_HIST[12][3] * 100).toFixed(1)}%.`,
      `Converged (t=40): Pure walk (alpha=1.0) gives D=${TRAP_NO_TELEPORT_HIST[40][3].toFixed(3)} (A=${TRAP_NO_TELEPORT_HIST[40][0].toFixed(3)}). Damped (alpha=0.85) bounds D=${TRAP_DAMPED_HIST[40][3].toFixed(3)} while preserving A=${TRAP_DAMPED_HIST[40][0].toFixed(3)}, B=${TRAP_DAMPED_HIST[40][1].toFixed(3)}, C=${TRAP_DAMPED_HIST[40][2].toFixed(3)}.`,
    ],
    verdictDetail: `alpha=1.0 lets spider trap D capture ${TRAP_NO_TELEPORT_HIST[40][3].toFixed(3)}; alpha=0.85 caps D at ${TRAP_DAMPED_HIST[40][3].toFixed(3)} via 15% random jumps.`,
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. First Transition',
  '3. Stress / Probe',
  '4. Verdict & Math',
] as const;

export function CrawlerPageRankSimHashLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('frontier-politeness');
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
        '.cpr-anim',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;
  const chosenOptLabel = preset.options.find((o) => o.id === prediction)?.label ?? '';
  const bannerClass = !showVerdict ? '' : 'lab-banner--ok';

  // --- SVG 1: Mercator Frontier Politeness ---
  const renderFrontierSvg = () => {
    const s1 = step >= 1;
    const s2 = step >= 2;
    const s3 = step >= 3;

    return (
      <svg
        viewBox="0 0 840 340"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="Mercator URL Frontier separating Front Priority Queues from Back Per-Host Politeness Queues and Min-Heap timer"
      >
        <defs>
          <marker id="cpr-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
          <marker id="cpr-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
          <marker id="cpr-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
          </marker>
        </defs>

        <rect x="12" y="10" width="816" height="320" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--text)">
          Mercator URL Frontier: Priority Front Queues -&gt; Per-Host Back Queues + Min-Heap Politeness
        </text>
        <text x="812" y="34" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill={s3 ? 'var(--ok)' : 'var(--accent)'}>
          {s3 ? 'Trap Quarantined · 100% Worker Util' : s2 ? 't=0.5s: Trap Delayed, Other Hosts Run' : s1 ? 't=0.4s: Q0 Locked 5.0s' : 'Step 0: Predict'}
        </text>

        {/* Left: Front Queues (Priority) */}
        <g className="cpr-anim">
          <rect x="28" y="54" width="210" height="214" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="133" y="75" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
            Front Queues (Priority)
          </text>
          <rect x="42" y="88" width="182" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x="52" y="106" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            P1 (High Freshness)
          </text>
          <text x="52" y="122" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
            {s1 ? 'example.com/cal?d=2099' : 'example.com/news'}
          </text>

          <rect x="42" y="142" width="182" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x="52" y="160" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            P2 (Standard)
          </text>
          <text x="52" y="176" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            docs.org/guide
          </text>

          <rect x="42" y="196" width="182" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x="52" y="214" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            P3 (Background)
          </text>
          <text x="52" y="230" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            wiki.net/index
          </text>
        </g>

        {/* Arrow Front -> Back */}
        <line x1="240" y1="160" x2="292" y2="160" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#cpr-arr-accent)" />
        <rect x="242" y="124" width="50" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
        <text x="267" y="138" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          HostHash
        </text>

        {/* Middle: Back Queues (1 per Host) + Min-Heap */}
        <g className="cpr-anim">
          <rect x="298" y="54" width="278" height="214" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="437" y="75" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
            Back Queues (1 FIFO/Host) + Min-Heap
          </text>

          {/* Q0 example.com */}
          <rect
            x="312"
            y="88"
            width="250"
            height="48"
            rx="5"
            fill={s3 ? 'var(--danger-soft)' : s1 ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
            stroke={s3 ? 'var(--danger)' : s1 ? 'var(--warn)' : 'var(--border-strong)'}
          />
          <text x="322" y="106" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={s3 ? 'var(--danger)' : s1 ? 'var(--warn)' : 'var(--text)'}>
            Q0 [example.com] · {s1 ? 'next=5.4s' : 'next=0.0s'}
          </text>
          <text x="322" y="124" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {s3 ? 'QUARANTINED: /cal?d=* trap dropped' : s2 ? 'cal?d=2099 blocked until t=5.4s' : s1 ? 'news fetched (0.0 -> 0.4s)' : '[news, cal?d=2099]'}
          </text>

          {/* Q1 docs.org */}
          <rect
            x="312"
            y="144"
            width="250"
            height="48"
            rx="5"
            fill={s2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
            stroke={s2 ? 'var(--ok)' : 'var(--border-strong)'}
          />
          <text x="322" y="162" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={s2 ? 'var(--ok)' : 'var(--text)'}>
            Q1 [docs.org] · {s2 ? 'POPPED @ t=0.4s!' : 'next=0.0s'}
          </text>
          <text x="322" y="180" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {s2 ? 'Assigned to Worker W1 (no stall!)' : '[guide] ready in Min-Heap root'}
          </text>

          {/* Q2 wiki.net */}
          <rect
            x="312"
            y="200"
            width="250"
            height="48"
            rx="5"
            fill={s2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
            stroke={s2 ? 'var(--ok)' : 'var(--border-strong)'}
          />
          <text x="322" y="218" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={s2 ? 'var(--ok)' : 'var(--text)'}>
            Q2 [wiki.net] · {s2 ? 'POPPED @ t=0.4s!' : 'next=0.0s'}
          </text>
          <text x="322" y="236" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {s2 ? 'Assigned to Worker W2 (parallel!)' : '[index] ready in Min-Heap'}
          </text>
        </g>

        {/* Arrow Back -> Workers */}
        <line x1="578" y1="160" x2="626" y2="160" stroke={s2 ? 'var(--ok)' : 'var(--warn)'} strokeWidth="2" markerEnd={s2 ? 'url(#cpr-arr-ok)' : 'url(#cpr-arr-warn)'} />
        <rect x="578" y="124" width="48" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
        <text x="602" y="138" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          HeapPop
        </text>

        {/* Right: Worker Threads */}
        <g className="cpr-anim">
          <rect x="632" y="54" width="180" height="214" rx="8" fill="var(--bg-subtle)" stroke={s2 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
          <text x="722" y="75" textAnchor="middle" fontSize="10.8" fontWeight="700" fill={s2 ? 'var(--ok)' : 'var(--text)'}>
            Async Fetch Workers
          </text>

          <rect x="646" y="96" width="152" height="68" rx="6" fill={s1 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={s1 ? 'var(--ok)' : 'var(--border-strong)'} />
          <text x="722" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Worker W1
          </text>
          <text x="722" y="135" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill={s2 ? 'var(--ok)' : 'var(--accent)'}>
            {s2 ? 'GET docs.org/guide' : s1 ? 'GET example.com/news' : 'idle (waiting)'}
          </text>
          <text x="722" y="152" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
            {s2 ? 'Busy 100% (distinct host)' : s1 ? 'Finished @ 0.4s' : 'Polite <= 1 req/host'}
          </text>

          <rect x="646" y="180" width="152" height="68" rx="6" fill={s2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={s2 ? 'var(--ok)' : 'var(--border-strong)'} />
          <text x="722" y="200" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Worker W2
          </text>
          <text x="722" y="219" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill={s2 ? 'var(--ok)' : 'var(--text-muted)'}>
            {s2 ? 'GET wiki.net/index' : 'Skipped example.com'}
          </text>
          <text x="722" y="236" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
            {s2 ? 'Never blocks on Q0 timer' : 'Never violates 5.0s delay'}
          </text>
        </g>

        <rect x="28" y="280" width="784" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="420" y="302" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
          {s3
            ? 'Invariant: Politeness decoupled from priority + trap URLs dropped -> zero cross-host head-of-line blocking!'
            : 'Min-Heap orders Back Queues by earliest nextFetchTime = lastFinish + delay (5.0 s)'}
        </text>
      </svg>
    );
  };

  // --- SVG 2: SimHash & 4-Block Pigeonhole ---
  const renderSimHashSvg = () => {
    const s1 = step >= 1;
    const s2 = step >= 2;
    const s3 = step >= 3;

    const blockNames = ['B3 [63:48]', 'B2 [47:32]', 'B1 [31:16]', 'B0 [15:0]'] as const;

    return (
      <svg
        viewBox="0 0 840 340"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="64-bit SimHash split into four 16-bit blocks showing Pigeonhole Principle bucket hits despite 3 flipped bits"
      >
        <rect x="12" y="10" width="816" height="320" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--text)">
          64-Bit SimHash (4 x 16-Bit Blocks) vs. Cryptographic SHA-256 on 1-Token Header Edit
        </text>
        <text x="812" y="34" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill={s3 ? 'var(--ok)' : 'var(--accent)'}>
          {s3 ? `Hamming = ${SIM_TOTAL_HAMMING} <= 3 (Match!)` : 'Threshold k <= 3 bits'}
        </text>

        {/* SHA-256 comparison bar */}
        <g className="cpr-anim">
          <rect x="28" y="50" width="784" height="56" rx="7" fill={s1 ? 'var(--danger-soft)' : 'var(--bg-subtle)'} stroke={s1 ? 'var(--danger)' : 'var(--border-strong)'} />
          <text x="44" y="72" fontSize="10.4" fontWeight="700" fill={s1 ? 'var(--danger)' : 'var(--text)'}>
            Baseline Cryptographic SHA-256 (Avalanche Effect):
          </text>
          <text x="44" y="92" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {s1
              ? 'D_orig = 8f3a91c0...4b12  vs  D_edit = c912e47f...98a0  (~129 / 256 bits flipped -> 0% prefix overlap!)'
              : 'D_orig = "...Copyright 2025..."  vs  D_edit = "...Copyright 2026..." (1 token changed)'}
          </text>
        </g>

        {/* SimHash 4 x 16-bit blocks */}
        {blockNames.map((bName, i) => {
          const x = 28 + i * 200;
          const diff = SIM_BLOCK_DIFFS[i];
          const isExact = diff === 0;
          const boxStroke = !s2 ? 'var(--border-strong)' : isExact ? 'var(--ok)' : 'var(--warn)';
          const boxFill = !s2 ? 'var(--bg-subtle)' : isExact ? 'var(--ok-soft)' : 'var(--warn-soft)';
          return (
            <g key={bName} className="cpr-anim">
              <rect x={x} y="122" width="184" height="142" rx="8" fill={boxFill} stroke={boxStroke} strokeWidth="1.6" />
              <text x={x + 92} y="144" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {bName}
              </text>
              <text x={x + 92} y="168" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                D_orig: {hex16(SIM_ORIG_BLOCKS[i])}
              </text>
              <text x={x + 92} y="190" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill={s1 ? (isExact ? 'var(--ok)' : 'var(--warn)') : 'var(--text-muted)'}>
                {s1 ? `D_edit: ${hex16(SIM_EDIT_BLOCKS[i])}` : 'D_edit: [compute]'}
              </text>
              <rect x={x + 14} y="206" width="156" height="44" rx="5" fill="var(--bg-elevated)" stroke={boxStroke} />
              <text x={x + 92} y="225" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={!s2 ? 'var(--text-muted)' : isExact ? 'var(--ok)' : 'var(--warn)'}>
                {s2 ? (isExact ? `Table T${3 - i}: EXACT HIT!` : `Table T${3 - i}: miss (${diff} bit${diff > 1 ? 's' : ''})`) : `Table T${3 - i} Probe`}
              </text>
              <text x={x + 92} y="241" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {s1 ? `XOR popcount = ${diff}` : '16-bit key'}
              </text>
            </g>
          );
        })}

        <rect x="28" y="280" width="784" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="420" y="302" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={s3 ? 'var(--ok)' : 'var(--text-secondary)'}>
          {s3
            ? `Pigeonhole Guarantee: ${SIM_TOTAL_HAMMING} flips across 4 blocks => B2 & B0 MUST match => O(1) candidate verified!`
            : 'Pigeonhole Principle: k = 3 bit flips across 4 blocks => at least 4 - 3 = 1 block has 0 flips'}
        </text>
      </svg>
    );
  };

  // --- SVG 3 & 4: PageRank Power Iteration (Dangling or Spider Trap) ---
  const renderPageRankSvg = (mode: 'dangling' | 'trap') => {
    const stepIndices = [0, 1, mode === 'dangling' ? 10 : 12, mode === 'dangling' ? 30 : 40] as const;
    const t = stepIndices[step];

    const baselineHist = mode === 'dangling' ? RAW_DANGLING_HIST : TRAP_NO_TELEPORT_HIST;
    const dampedHist = mode === 'dangling' ? DAMPED_DANGLING_HIST : TRAP_DAMPED_HIST;

    const rBase = baselineHist[t];
    const rDamped = dampedHist[t];
    const baseSum = rBase.reduce((a, b) => a + b, 0);
    const dampedSum = rDamped.reduce((a, b) => a + b, 0);

    const nodes = ['A', 'B', 'C', 'D'] as const;
    const baseTitle = mode === 'dangling' ? 'Naive r = M r (No Dangling Fix)' : 'Pure Walk (alpha = 1.0, No Teleport)';
    const dampedTitle = 'Damped Stochastic (alpha = 0.85)';

    return (
      <svg
        viewBox="0 0 840 340"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label={
          mode === 'dangling'
            ? 'PageRank power iteration comparing naive dangling-node rank leakage against stochastic alpha=0.85 conservation'
            : 'PageRank power iteration comparing spider trap collapse at alpha=1.0 against teleportation escape at alpha=0.85'
        }
      >
        <rect x="12" y="10" width="816" height="320" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--text)">
          {mode === 'dangling'
            ? 'Graph: A->{B,C}, B->{C}, C->{A,D}, D->{} (Dangling Dead-End)'
            : 'Graph: A->{B,C}, B->{A,D}, C->{A}, D->{D} (Spider Trap Self-Loop)'}
        </text>
        <text x="812" y="34" textAnchor="end" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          Iteration t = {t}
        </text>

        {/* Left Panel: Baseline */}
        <g className="cpr-anim">
          <rect x="28" y="52" width="384" height="216" rx="8" fill="var(--bg-subtle)" stroke={step >= 2 ? 'var(--danger)' : 'var(--border-strong)'} strokeWidth="1.5" />
          <text x="44" y="74" fontSize="10.8" fontWeight="700" fill={step >= 2 ? 'var(--danger)' : 'var(--text)'}>
            {baseTitle}
          </text>
          <text x="396" y="74" textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 1 && baseSum < 0.99 ? 'var(--danger)' : 'var(--text-secondary)'}>
            Sum = {baseSum.toFixed(4)}
          </text>

          {nodes.map((node, idx) => {
            const y = 94 + idx * 42;
            const val = rBase[idx];
            const barW = Math.max(2, Math.round(val * 220));
            const isTrapHighlight = mode === 'trap' && node === 'D' && step >= 2;
            return (
              <g key={`base-${node}`}>
                <text x="46" y={y + 16} fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {node}{node === 'D' ? (mode === 'dangling' ? ' (dead)' : ' (trap)') : ''}
                </text>
                <rect x="116" y={y + 2} width="220" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                <rect
                  x="116"
                  y={y + 2}
                  width={barW}
                  height="20"
                  rx="4"
                  fill={isTrapHighlight ? 'var(--danger)' : step >= 2 && mode === 'dangling' ? 'var(--warn)' : 'var(--accent)'}
                />
                <text x="396" y={y + 16} textAnchor="end" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {val.toFixed(4)}
                </text>
              </g>
            );
          })}
        </g>

        {/* Right Panel: Damped alpha = 0.85 */}
        <g className="cpr-anim">
          <rect x="428" y="52" width="384" height="216" rx="8" fill="var(--bg-subtle)" stroke={step >= 2 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
          <text x="444" y="74" fontSize="10.8" fontWeight="700" fill={step >= 2 ? 'var(--ok)' : 'var(--text)'}>
            {dampedTitle}
          </text>
          <text x="796" y="74" textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            Sum = {dampedSum.toFixed(4)}
          </text>

          {nodes.map((node, idx) => {
            const y = 94 + idx * 42;
            const val = rDamped[idx];
            const barW = Math.max(2, Math.round(val * 220));
            return (
              <g key={`damped-${node}`}>
                <text x="446" y={y + 16} fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {node}{node === 'D' ? (mode === 'dangling' ? ' (dead)' : ' (trap)') : ''}
                </text>
                <rect x="516" y={y + 2} width="220" height="20" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                <rect x="516" y={y + 2} width={barW} height="20" rx="4" fill="var(--ok)" />
                <text x="796" y={y + 16} textAnchor="end" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {val.toFixed(4)}
                </text>
              </g>
            );
          })}
        </g>

        <rect x="28" y="280" width="784" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="420" y="302" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 3 ? 'var(--ok)' : 'var(--text-secondary)'}>
          {mode === 'dangling'
            ? 'r_{t+1} = alpha * (M r_t + (r_D / N) * 1) + ((1 - alpha) / N) * 1   [Ergodic & Mass-Conserving!]'
            : '15% random jump (1 - alpha = 0.15) guarantees irreducibility & prevents spider traps from draining the web!'}
        </text>
      </svg>
    );
  };

  const renderSvgStage = () => {
    if (presetId === 'frontier-politeness') return renderFrontierSvg();
    if (presetId === 'simhash-hamming') return renderSimHashSvg();
    if (presetId === 'pagerank-dangling') return renderPageRankSvg('dangling');
    return renderPageRankSvg('trap');
  };

  return (
    <CustomLab
      title="Interactive Lab: Mercator Frontier, 64-Bit SimHash & PageRank Power Iteration"
      badge="Crawling & Graph Authority · POE"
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
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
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
          <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--accent)', fontWeight: 600 }}>
            {preset.modeBadge}
          </span>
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

        {/* Prediction Question Stem DIRECTLY ABOVE Predict: buttons */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderColor: 'var(--accent-border)' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text)', marginBottom: '0.45rem' }}>
            <strong>Predict before stepping:</strong> {preset.predictionQuestion}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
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

        {/* SVG Stage */}
        <div className="panel-box" style={{ padding: '0.5rem 0.65rem' }}>
          {renderSvgStage()}
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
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
                      : `Your prediction ("${chosenOptLabel}") differed`}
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
