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

type PresetId = 'interval-eft' | 'huffman-merge' | 'matroid-exchange' | 'mst-kruskal-boruvka';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  questionStem: string;
  options: PredictionOption[];
  truthId: string;
  truthLabel: string;
  stepSummaries: [string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'interval-eft': {
    id: 'interval-eft',
    shortLabel: '1. Interval Scheduling',
    title: 'Unweighted Interval Scheduling — Earliest Finish Time (EFT) vs. Earliest Start Time (EST)',
    subtitle: '5 candidate requests on timeline t ∈ [0, 12]; goal: maximum disjoint subset',
    questionStem:
      'Predict: Under unweighted Interval Scheduling, if a greedy rule picks Earliest Start Time (EST) first, how many non-overlapping intervals does it select vs. Earliest Finish Time (EFT)?',
    options: [
      { id: 'est1-eft3', label: 'EST picks 1, EFT picks 3' },
      { id: 'est2-eft3', label: 'EST picks 2, EFT picks 3' },
      { id: 'est3-eft3', label: 'Both EST and EFT pick 3' },
    ],
    truthId: 'est1-eft3',
    truthLabel: 'EST picks 1, EFT picks 3',
    stepSummaries: [
      'Inspect all 5 intervals on t ∈ [0, 12]. Notice I0 [0, 11] starts earliest at t = 0 but spans almost the entire horizon. Make your prediction first.',
      'Greedy selection step: Earliest Finish Time (EFT) chooses I1 [1, 4], discards I0 and I2, then picks I3 [5, 8] and I4 [9, 12]. Earliest Start Time (EST) traps itself on I0 [0, 11].',
      'Verdict: EFT selects 3 disjoint intervals (optimal!) because f(I1) = 4 ≤ f(any first choice), keeping the remaining horizon strictly wider than EST (1 interval).',
    ],
    verdictDetail: 'EFT achieves optimal 3 intervals {I1, I3, I4}; EST traps itself with 1 interval {I0}.',
  },
  'huffman-merge': {
    id: 'huffman-merge',
    shortLabel: '2. Huffman Prefix Tree',
    title: 'Huffman Prefix-Free Tree — Merging Sorted Frequencies (Total = 100)',
    subtitle: 'Symbols: A:5, B:9, C:12, D:13, E:16, F:45 (fixed-width 3-bit cost = 300 bits)',
    questionStem:
      'Predict: Repeatedly merging the two lowest-frequency nodes for A:5, B:9, C:12, D:13, E:16, F:45, what is the Huffman Weighted External Path Length B(T) in bits?',
    options: [
      { id: '200', label: '200 bits (avg 2.00)' },
      { id: '224', label: '224 bits (avg 2.24)' },
      { id: '245', label: '245 bits (avg 2.45)' },
    ],
    truthId: '224',
    truthLabel: '224 bits (avg 2.24)',
    stepSummaries: [
      'Start with 6 single-symbol leaves sorted by frequency: A(5), B(9), C(12), D(13), E(16), F(45). Predict the total weighted path length B(T) = Σ f_i · depth(i).',
      'Bottom-up merges: (A+B=14), (C+D=25), (AB+E=30), (CD+ABE=55), and finally (F+CDABE=100). Notice F sits at depth 1 while A and B sit deepest at depth 4.',
      'Verdict: B(T) = 45·1 + (12 + 13 + 16)·3 + (5 + 9)·4 = 45 + 123 + 56 = 224 bits (saving 25.3% over 300-bit fixed 3-bit encoding).',
    ],
    verdictDetail: 'Optimal prefix-free tree yields B(T) = 224 bits (2.24 bits/symbol vs. 3.00 fixed).',
  },
  'matroid-exchange': {
    id: 'matroid-exchange',
    shortLabel: '3. Matroid Exchange',
    title: 'Matroid Exchange Axiom — Spanning Forests (Matroid) vs. Graph Matchings (Non-Matroid)',
    subtitle: '4-vertex path v0—v1—v2—v3 with weights w(e1)=6, w(e2)=10, w(e3)=6',
    questionStem:
      'Predict: Let A = {e2} and B = {e1, e3}. Which independent-set family violates the Matroid Exchange Property so weight-sorted greedy fails?',
    options: [
      { id: 'matching', label: 'Matchings fail exchange (10 < 12)' },
      { id: 'forest', label: 'Forests fail exchange (10 < 16)' },
      { id: 'both', label: 'Both are matroids (greedy wins)' },
    ],
    truthId: 'matching',
    truthLabel: 'Matchings fail exchange (10 < 12)',
    stepSummaries: [
      'Inspect path v0—v1—v2—v3 with A = {e2} (|A|=1) and B = {e1, e3} (|B|=2). Both sets are valid forests AND valid matchings. Predict which family breaks exchange.',
      'Test adding x ∈ B \\ A = {e1, e3} to A: A ∪ {e1} and A ∪ {e3} remain acyclic forests (Graphic Matroid succeeds!), but both share a vertex with e2 so neither is a valid matching!',
      'Verdict: Graph Matchings violate the Exchange Property (greedy picks e2 for weight 10 and blocks e1, e3, missing optimal matching {e1, e3} of weight 12). Graphic Matroid gets 22.',
    ],
    verdictDetail: 'Forests satisfy Matroid Exchange (greedy = 22); Matchings break Exchange (greedy 10 vs. opt 12).',
  },
  'mst-kruskal-boruvka': {
    id: 'mst-kruskal-boruvka',
    shortLabel: '4. MST: Kruskal vs. Borůvka',
    title: 'Minimum Spanning Tree (MST) — Borůvka Parallel Contractions vs. Kruskal Disjoint-Set Union (DSU)',
    subtitle: '5-vertex weighted graph (A..E, 7 edges); distinct weights guarantee a unique MST',
    questionStem:
      'Predict: In Borůvka Round 1, every vertex simultaneously selects its lightest incident edge. How many MST edges are added in Round 1, and what is the total MST weight?',
    options: [
      { id: '2-11', label: '2 edges in R1; MST = 11' },
      { id: '3-10', label: '3 edges in R1; MST = 10' },
      { id: '4-10', label: '4 edges in R1; MST = 10' },
    ],
    truthId: '3-10',
    truthLabel: '3 edges in R1; MST = 10',
    stepSummaries: [
      'Examine the 5 vertices A..E and 7 weighted edges. Each vertex has a unique lightest incident edge. Predict how many distinct edges Round 1 picks and the final MST weight.',
      'Round 1 simultaneous picks: A & B both pick A—B (2); C & E both pick C—E (1); D picks D—E (3). Those 3 edges merge 5 vertices into 2 components {A,B} and {C,D,E}!',
      'Verdict: Borůvka Round 1 adds 3 safe edges {C—E(1), A—B(2), D—E(3)}; Round 2 bridges the 2 remaining components via A—D(4). Total MST weight = 1 + 2 + 3 + 4 = 10.',
    ],
    verdictDetail: 'Round 1 contracts 5 → 2 components with 3 edges; Round 2 adds A—D (4) for MST weight = 10.',
  },
};

const STEP_LABELS = ['1. Inspect & Predict', '2. Step / Trace', '3. Verdict & Proof'] as const;

const INTERVALS = [
  { id: 'I0', label: 'I0 [0, 11]', s: 0, e: 11, row: 0, eft: false, est: true },
  { id: 'I1', label: 'I1 [1, 4]', s: 1, e: 4, row: 1, eft: true, est: false },
  { id: 'I2', label: 'I2 [3, 7]', s: 3, e: 7, row: 2, eft: false, est: false },
  { id: 'I3', label: 'I3 [5, 8]', s: 5, e: 8, row: 1, eft: true, est: false },
  { id: 'I4', label: 'I4 [9, 12]', s: 9, e: 12, row: 1, eft: true, est: false },
] as const;

const MST_NODES: Record<string, { x: number; y: number }> = {
  A: { x: 150, y: 66 },
  B: { x: 150, y: 204 },
  D: { x: 380, y: 135 },
  C: { x: 630, y: 66 },
  E: { x: 630, y: 204 },
};

const MST_EDGES = [
  { id: 'CE', u: 'C', v: 'E', w: 1, round: 1, kruskalRank: 1, lx: 682, ly: 135 },
  { id: 'AB', u: 'A', v: 'B', w: 2, round: 1, kruskalRank: 2, lx: 98, ly: 135 },
  { id: 'DE', u: 'D', v: 'E', w: 3, round: 1, kruskalRank: 3, lx: 495, ly: 194 },
  { id: 'AD', u: 'A', v: 'D', w: 4, round: 2, kruskalRank: 4, lx: 274, ly: 76 },
  { id: 'BC', u: 'B', v: 'C', w: 5, round: 0, kruskalRank: 0, lx: 455, ly: 86 },
  { id: 'BD', u: 'B', v: 'D', w: 6, round: 0, kruskalRank: 0, lx: 274, ly: 194 },
  { id: 'CD', u: 'C', v: 'D', w: 7, round: 0, kruskalRank: 0, lx: 505, ly: 118 },
] as const;

export function GreedyMatroidLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('interval-eft');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [intervalRule, setIntervalRule] = useState<'eft' | 'est'>('eft');
  const [mstAlgo, setMstAlgo] = useState<'boruvka' | 'kruskal'>('boruvka');
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const showTrace = step >= 1;
  const showVerdict = step >= 2;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.algo4-lab-anim',
        { opacity: 0.48, scale: 0.985 },
        { opacity: 1, scale: 1, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, intervalRule, mstAlgo, reducedMotion] }
  );

  const predictionMatched = prediction !== null && prediction === preset.truthId;

  const renderPresetSvg = () => {
    if (presetId === 'interval-eft') {
      const mapX = (t: number) => 56 + (t / 12) * 736;
      return (
        <svg
          viewBox="0 0 840 250"
          style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
          role="img"
          aria-label="Interval scheduling timeline comparing Earliest Finish Time against Earliest Start Time"
        >
          <rect x="10" y="8" width="820" height="234" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="26" y="30" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Timeline t ∈ [0, 12] — Active Greedy Rule:{' '}
            {intervalRule === 'eft' ? 'Earliest Finish Time (EFT)' : 'Earliest Start Time (EST)'}
          </text>

          {/* Time Grid */}
          {[0, 2, 4, 6, 8, 10, 12].map((t) => (
            <g key={t}>
              <line x1={mapX(t)} y1={46} x2={mapX(t)} y2={204} stroke="var(--border)" strokeDasharray="3 3" />
              <text x={mapX(t)} y={222} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                t={t}
              </text>
            </g>
          ))}

          {/* Interval Bars */}
          {INTERVALS.map((iv) => {
            const x = mapX(iv.s);
            const w = mapX(iv.e) - x;
            const y = 56 + iv.row * 48;
            const picked = showTrace && (intervalRule === 'eft' ? iv.eft : iv.est);
            const blocked = showTrace && !picked;

            const fill = picked
              ? intervalRule === 'eft'
                ? 'var(--ok-soft)'
                : 'var(--danger-soft)'
              : blocked
                ? 'var(--bg-subtle)'
                : 'var(--accent-soft)';
            const stroke = picked
              ? intervalRule === 'eft'
                ? 'var(--ok)'
                : 'var(--danger)'
              : blocked
                ? 'var(--border)'
                : 'var(--accent)';
            const textColor = picked
              ? intervalRule === 'eft'
                ? 'var(--ok)'
                : 'var(--danger)'
              : blocked
                ? 'var(--text-muted)'
                : 'var(--text)';

            return (
              <g key={iv.id} className={showTrace ? 'algo4-lab-anim' : undefined} opacity={blocked ? 0.45 : 1}>
                <rect x={x} y={y} width={w} height="34" rx="7" fill={fill} stroke={stroke} strokeWidth={picked ? 2.2 : 1.4} />
                <text x={x + w / 2} y={y + 21} textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill={textColor}>
                  {iv.label}
                </text>
              </g>
            );
          })}

          {showVerdict && (
            <text x="420" y="236" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={intervalRule === 'eft' ? 'var(--ok)' : 'var(--danger)'}>
              {intervalRule === 'eft'
                ? 'EFT picks 3 disjoint intervals: I1 [1,4] → I3 [5,8] → I4 [9,12] (Stays Ahead!)'
                : 'EST picks I0 [0,11] first, blocking I1, I2, I3, and I4 → only 1 interval!'}
            </text>
          )}
        </svg>
      );
    }

    if (presetId === 'huffman-merge') {
      const leafNodes = [
        { sym: 'F', freq: 45, code: '0', x: 110, y: 122 },
        { sym: 'C', freq: 12, code: '100', x: 310, y: 204 },
        { sym: 'D', freq: 13, code: '101', x: 430, y: 204 },
        { sym: 'E', freq: 16, code: '111', x: 730, y: 204 },
        { sym: 'A', freq: 5, code: '1100', x: 540, y: 242 },
        { sym: 'B', freq: 9, code: '1101', x: 660, y: 242 },
      ];

      return (
        <svg
          viewBox="0 0 840 282"
          style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
          role="img"
          aria-label="Huffman coding binary trie built bottom-up from symbol frequencies A=5, B=9, C=12, D=13, E=16, F=45"
        >
          <rect x="10" y="8" width="820" height="266" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="26" y="28" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {showTrace ? 'Huffman Merge Tree (Root = 100)' : 'Sorted Frequency Queue (Step 0: No Merges Yet)'}
          </text>

          {!showTrace ? (
            <g>
              {[
                { s: 'A', f: 5, x: 44 },
                { s: 'B', f: 9, x: 170 },
                { s: 'C', f: 12, x: 296 },
                { s: 'D', f: 13, x: 422 },
                { s: 'E', f: 16, x: 548 },
                { s: 'F', f: 45, x: 674 },
              ].map((item) => (
                <g key={item.s}>
                  <rect x={item.x} y="92" width="108" height="62" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
                  <text x={item.x + 54} y="118" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {item.s}
                  </text>
                  <text x={item.x + 54} y="140" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    freq = {item.f}
                  </text>
                </g>
              ))}
              <text x="420" y="205" textAnchor="middle" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Min-Heap invariant: at every step, extract and merge the two smallest weights
              </text>
            </g>
          ) : (
            <g className="algo4-lab-anim">
              {/* Edges */}
              <line x1="350" y1="54" x2="110" y2="104" stroke="var(--ok)" strokeWidth="2" />
              <line x1="350" y1="54" x2="540" y2="100" stroke="var(--accent)" strokeWidth="2" />
              <line x1="540" y1="100" x2="370" y2="146" stroke="var(--accent)" strokeWidth="1.8" />
              <line x1="540" y1="100" x2="660" y2="146" stroke="var(--accent)" strokeWidth="1.8" />

              <line x1="370" y1="146" x2="310" y2="188" stroke="var(--border-strong)" strokeWidth="1.6" />
              <line x1="370" y1="146" x2="430" y2="188" stroke="var(--border-strong)" strokeWidth="1.6" />

              <line x1="660" y1="146" x2="600" y2="188" stroke="var(--border-strong)" strokeWidth="1.6" />
              <line x1="660" y1="146" x2="730" y2="188" stroke="var(--border-strong)" strokeWidth="1.6" />

              <line x1="600" y1="188" x2="540" y2="226" stroke="var(--warn)" strokeWidth="1.8" />
              <line x1="600" y1="188" x2="660" y2="226" stroke="var(--warn)" strokeWidth="1.8" />

              {/* Bit edge pills clear of node rectangles (>= 12px padding) */}
              {[
                { x: 222, y: 66, b: '0' },
                { x: 458, y: 66, b: '1' },
                { x: 446, y: 115, b: '0' },
                { x: 612, y: 115, b: '1' },
                { x: 325, y: 162, b: '0' },
                { x: 416, y: 162, b: '1' },
                { x: 616, y: 162, b: '0' },
                { x: 708, y: 162, b: '1' },
                { x: 554, y: 204, b: '0' },
                { x: 646, y: 204, b: '1' },
              ].map((pill, i) => (
                <g key={i}>
                  <rect x={pill.x - 16} y={pill.y - 10} width="32" height="17" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                  <text x={pill.x} y={pill.y + 2} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    {pill.b}
                  </text>
                </g>
              ))}

              {/* Internal Nodes */}
              {[
                { label: '100', x: 350, y: 50, tone: 'accent' },
                { label: '55', x: 540, y: 98, tone: 'accent' },
                { label: 'CD:25', x: 370, y: 144, tone: 'teal' },
                { label: 'ABE:30', x: 660, y: 144, tone: 'teal' },
                { label: 'AB:14', x: 600, y: 188, tone: 'warn' },
              ].map((n) => (
                <g key={n.label}>
                  <rect x={n.x - 38} y={n.y - 13} width="76" height="24" rx="6" fill="var(--bg-subtle)" stroke={`var(--${n.tone})`} strokeWidth="1.5" />
                  <text x={n.x} y={n.y + 3} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {n.label}
                  </text>
                </g>
              ))}

              {/* Leaf Nodes */}
              {leafNodes.map((lf) => (
                <g key={lf.sym}>
                  <rect x={lf.x - 42} y={lf.y - 16} width="84" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
                  <text x={lf.x} y={lf.y - 1} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {lf.sym}:{lf.freq}
                  </text>
                  <text x={lf.x} y={lf.y + 11} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {showVerdict ? lf.code : `d=${lf.code.length}`}
                  </text>
                </g>
              ))}
            </g>
          )}
        </svg>
      );
    }

    if (presetId === 'matroid-exchange') {
      return (
        <svg
          viewBox="0 0 840 250"
          style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
          role="img"
          aria-label="Comparison of Graphic Matroid spanning forests satisfying exchange versus Graph Matchings violating exchange on a 4-vertex path"
        >
          <rect x="10" y="8" width="820" height="234" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="26" y="28" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            4-Vertex Path G — Comparing A = &#123;e2&#125; vs. B = &#123;e1, e3&#125; under Exchange: ∃ x ∈ B \ A : A ∪ &#123;x&#125; ∈ I?
          </text>

          {/* Top Path Diagram */}
          {[
            { id: 'v0', x: 160 },
            { id: 'v1', x: 333 },
            { id: 'v2', x: 506 },
            { id: 'v3', x: 680 },
          ].map((v) => (
            <g key={v.id}>
              <circle cx={v.x} cy="86" r="17" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.8" />
              <text x={v.x} y="90" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {v.id}
              </text>
            </g>
          ))}

          {/* Path Edges & Weight Pills ABOVE lines */}
          {[
            { id: 'e1 (w=6)', x1: 177, x2: 316, set: 'B', color: 'var(--accent)' },
            { id: 'e2 (w=10)', x1: 350, x2: 489, set: 'A', color: 'var(--warn)' },
            { id: 'e3 (w=6)', x1: 523, x2: 663, set: 'B', color: 'var(--accent)' },
          ].map((edge) => {
            const mx = (edge.x1 + edge.x2) / 2;
            return (
              <g key={edge.id}>
                <line x1={edge.x1} y1="86" x2={edge.x2} y2="86" stroke={edge.color} strokeWidth="3.2" />
                <rect x={mx - 56} y="44" width="112" height="22" rx="5" fill="var(--bg-subtle)" stroke={edge.color} />
                <text x={mx} y="59" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {edge.id} [{edge.set}]
                </text>
              </g>
            );
          })}

          {/* Comparison Cards */}
          <rect x="28" y="126" width="380" height="100" rx="8" fill={showTrace ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showTrace ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
          <text x="44" y="148" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            1. Graphic Matroid (Acyclic Forests) — VALID
          </text>
          <text x="44" y="170" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {showTrace ? 'Try e1: {e2, e1} is acyclic ✓ (Exchange holds!)' : 'Independent sets = edge subsets with no cycles'}
          </text>
          <text x="44" y="190" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {showVerdict ? 'Greedy picks e2(10), e1(6), e3(6) → Optimal = 22' : 'Hereditary: every subgraph of a forest is a forest'}
          </text>

          <rect x="432" y="126" width="380" height="100" rx="8" fill={showTrace ? 'var(--danger-soft)' : 'var(--bg-subtle)'} stroke={showTrace ? 'var(--danger)' : 'var(--border-strong)'} strokeWidth="1.5" />
          <text x="448" y="148" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
            2. Graph Matching (Disjoint Edges) — FAILS
          </text>
          <text x="448" y="170" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {showTrace ? 'e2+e1 shares v1 ✗ ; e2+e3 shares v2 ✗' : 'Independent sets = vertex-disjoint edge sets'}
          </text>
          <text x="448" y="190" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {showVerdict ? 'Greedy picks e2(10) < Optimal {e1, e3}(12)!' : 'Hereditary holds, but Exchange Axiom is untested'}
          </text>
        </svg>
      );
    }

    // mst-kruskal-boruvka
    return (
      <svg
        viewBox="0 0 840 264"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="5-vertex weighted graph illustrating Boruvka parallel round contractions versus Kruskal sorted edge merges"
      >
        <rect x="10" y="8" width="820" height="248" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <text x="26" y="28" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          Active Algorithm: {mstAlgo === 'boruvka' ? 'Borůvka Parallel Contractions (2 Rounds)' : 'Kruskal Sorted Edge Scan + DSU'}
        </text>

        {/* Edges */}
        {MST_EDGES.map((e) => {
          const p1 = MST_NODES[e.u];
          const p2 = MST_NODES[e.v];
          const inR1 = showTrace && e.round === 1;
          const inR2 = showVerdict && e.round === 2;
          const inMst = inR1 || inR2;
          const rejected = showVerdict && e.round === 0;

          const stroke = inR1 ? 'var(--ok)' : inR2 ? 'var(--accent)' : rejected ? 'var(--border)' : 'var(--border-strong)';
          const width = inMst ? 3.5 : 1.6;
          const pillFill = inR1 ? 'var(--ok-soft)' : inR2 ? 'var(--accent-soft)' : 'var(--bg-subtle)';
          const pillText = inR1 ? 'var(--ok)' : inR2 ? 'var(--accent)' : 'var(--text)';

          return (
            <g key={e.id} opacity={rejected ? 0.35 : 1}>
              <line
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={stroke}
                strokeWidth={width}
                strokeDasharray={rejected ? '4 4' : undefined}
              />
              {/* Edge-label pill positioned clear of vertex circles (>= 12px padding) */}
              <rect x={e.lx - 40} y={e.ly - 11} width="80" height="22" rx="5" fill={pillFill} stroke={stroke} strokeWidth="1.3" />
              <text x={e.lx} y={e.ly + 4} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={pillText}>
                w={e.w}
                {showTrace && mstAlgo === 'kruskal' && e.kruskalRank > 0 && (showVerdict || e.kruskalRank <= 3)
                  ? ` (#${e.kruskalRank})`
                  : ''}
                {showTrace && mstAlgo === 'boruvka' && e.round > 0 && (showVerdict || e.round === 1)
                  ? ` (R${e.round})`
                  : ''}
              </text>
            </g>
          );
        })}

        {/* Vertices */}
        {Object.entries(MST_NODES).map(([id, pos]) => {
          const compColor =
            showTrace && !showVerdict
              ? id === 'A' || id === 'B'
                ? 'var(--teal)'
                : 'var(--warn)'
              : showVerdict
                ? 'var(--ok)'
                : 'var(--accent)';
          return (
            <g key={id}>
              <circle cx={pos.x} cy={pos.y} r="20" fill="var(--bg-elevated)" stroke={compColor} strokeWidth="2.4" />
              <text x={pos.x} y={pos.y + 5} textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {id}
              </text>
            </g>
          );
        })}

        <text x="420" y="244" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          {!showTrace
            ? 'Step 0: 5 isolated components {A}, {B}, {C}, {D}, {E}'
            : !showVerdict
              ? mstAlgo === 'boruvka'
                ? 'Round 1 picks {C—E(1), A—B(2), D—E(3)} simultaneously → 2 components {A,B} and {C,D,E}'
                : 'Kruskal scans sorted edges 1, 2, 3 → merges {C,E}, {A,B}, {C,D,E}'
              : 'MST Complete: {C—E(1), A—B(2), D—E(3), A—D(4)} → Total Weight = 10'}
        </text>
      </svg>
    );
  };

  return (
    <CustomLab
      title="Interactive Lab: Greedy Exchange, Huffman, Matroids & MST"
      badge="Step-0 POE · Lab"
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
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector + Mode Toggle */}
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

          {presetId === 'interval-eft' && (
            <div className="prim-controls">
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Rule:
              </span>
              <button
                type="button"
                className={`step-btn ${intervalRule === 'eft' ? 'active' : ''}`}
                onClick={() => setIntervalRule('eft')}
              >
                EFT (Optimal)
              </button>
              <button
                type="button"
                className={`step-btn ${intervalRule === 'est' ? 'active' : ''}`}
                onClick={() => setIntervalRule('est')}
              >
                EST (Fails)
              </button>
            </div>
          )}

          {presetId === 'mst-kruskal-boruvka' && (
            <div className="prim-controls">
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                View:
              </span>
              <button
                type="button"
                className={`step-btn ${mstAlgo === 'boruvka' ? 'active' : ''}`}
                onClick={() => setMstAlgo('boruvka')}
              >
                Borůvka
              </button>
              <button
                type="button"
                className={`step-btn ${mstAlgo === 'kruskal' ? 'active' : ''}`}
                onClick={() => setMstAlgo('kruskal')}
              >
                Kruskal
              </button>
            </div>
          )}
        </div>

        {/* Step-0 POE Question Stem directly ABOVE Predict Buttons */}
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
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.83rem', lineHeight: 1.4 }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <span>{preset.questionStem}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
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
        </div>

        {/* SVG Stage */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.35rem', fontSize: '0.78rem' }}>
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.subtitle}
            </span>
          </div>
          {renderPresetSvg()}
        </div>

        {/* Explanation & Verdict Banner */}
        <div className={`lab-banner ${showVerdict ? 'lab-banner--ok' : ''}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && (
                prediction === null || predictionMatched ? (
                  <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
                )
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
                      ? `Prediction matched (${preset.truthLabel}) ✓`
                      : `Your prediction differed (truth: ${preset.truthLabel})`}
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
