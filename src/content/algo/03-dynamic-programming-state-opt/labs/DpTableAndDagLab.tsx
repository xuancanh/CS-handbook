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

type PresetId = 'knapsack-reverse' | 'edit-dag' | 'dag-longest' | 'cht-hull';
type PredictionOption = {
  id: string;
  label: string;
};

interface LabPresetConfig {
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

const PRESETS: Record<PresetId, LabPresetConfig> = {
  'knapsack-reverse': {
    id: 'knapsack-reverse',
    shortLabel: '1. 0/1 Knapsack (1D)',
    title: '0/1 Knapsack 1D Rolling Array — Item (w=3, v=4), Capacity W=6',
    subtitle: 'Prior dp = [0, 0, 3, 3, 3, 3, 3] after item (w=2, v=3)',
    questionStem:
      'Predict: Processing item (w=3, v=4) via dp[w] = max(dp[w], dp[w - 3] + 4), what value does a buggy FORWARD loop w = 3..6 write into dp[6]?',
    options: [
      { id: '7', label: '7 (valid 0/1)' },
      { id: '8', label: '8 (reuses item!)' },
      { id: '6', label: '6 (underflow)' },
    ],
    truthId: '8',
    truthLabel: '8 (reuses item!)',
    stepSummaries: [
      'Initial 1D buffer holds dp = [0, 0, 3, 3, 3, 3, 3] after processing item 1 (w=2, v=3). Make your prediction before tracing the loop.',
      'Loop trace: Reverse w = 6..3 reads untouched prior dp[3] = 3, setting dp[6] = max(3, 3 + 4) = 7. A forward w = 3..6 loop overwrites dp[3] = 4 first!',
      'Verdict: Forward iteration sets dp[6] = dp[3] + 4 = 4 + 4 = 8 (taking item 2 twice = Unbounded Knapsack). Reverse iteration w = W..w_i preserves 0/1 semantics (dp[6] = 7).',
    ],
    verdictDetail: 'Reverse loop w=6..3 gives dp[6] = 7; Forward loop w=3..6 leaks dp[3]=4 into dp[6]=8.',
  },
  'edit-dag': {
    id: 'edit-dag',
    shortLabel: '2. Edit Distance DAG',
    title: 'Levenshtein Edit Distance DAG — "CAT" → "ACTS"',
    subtitle: 'Unit weights: Insert = 1, Delete = 1, Match = 0, Substitute = 1',
    questionStem:
      'Predict: In the 4×5 Edit Distance Directed Acyclic Graph (DAG) from "CAT" to "ACTS", what is the minimum edit path cost dp[3][4]?',
    options: [
      { id: '2', label: '2 edits' },
      { id: '3', label: '3 edits' },
      { id: '4', label: '4 edits' },
    ],
    truthId: '3',
    truthLabel: '3 edits',
    stepSummaries: [
      'Boundary row 0 and column 0 initialize pure insert/delete prefix costs (0..4 and 0..3). Predict the shortest DAG path cost to dp[3][4].',
      'Relaxing rows i = 1..3 by topological order (top, left, top-left predecessors): matches C==C at (1,2) and T==T at (3,3) contribute +0 diagonal edges.',
      'Verdict: Shortest path cost dp[3][4] = 3 (e.g., Insert A at start [+1], Match C [+0], Delete A [+1], Match T [+0], Insert S [+1] → "ACTS").',
    ],
    verdictDetail: 'Optimal DAG shortest path cost dp[3][4] = 3 edits.',
  },
  'dag-longest': {
    id: 'dag-longest',
    shortLabel: '3. State DAG Longest',
    title: 'Topological Longest Path on a 5-State Weighted DAG',
    subtitle: 'Recurrence: dp[v] = max_{(u→v) ∈ E} (dp[u] + w(u, v))',
    questionStem:
      'Predict: From S0, a greedy rule picks edge S0→S1 (+5) over S0→S2 (+3). Under topological Dynamic Programming (DP), what is dp[S4]?',
    options: [
      { id: '9', label: '9 (greedy path)' },
      { id: '11', label: '11 (via S2→S3)' },
      { id: '14', label: '14 (sum edges)' },
    ],
    truthId: '11',
    truthLabel: '11 (via S2→S3)',
    stepSummaries: [
      'All vertices are topologically ordered S0, S1, S2, S3, S4 with dp[S0] = 0. Predict the maximum path weight reaching S4.',
      'Topological relaxation: dp[S1] = 5 and dp[S2] = 3. At S3, incoming edge S2→S3 (+6) yields 3 + 6 = 9, beating S1→S3 (5 + 2 = 7).',
      'Verdict: dp[S4] = max(dp[S1]+1, dp[S3]+2) = max(6, 11) = 11 along S0→S2→S3→S4. Local greedy choice S0→S1 misses the heavier downstream suffix.',
    ],
    verdictDetail: 'Optimal topological path S0 → S2 → S3 → S4 achieves dp[S4] = 11.',
  },
  'cht-hull': {
    id: 'cht-hull',
    shortLabel: '4. Convex Hull Trick',
    title: 'Convex Hull Trick (CHT) Lower Envelope — Popping Dominated Lines',
    subtitle: 'Candidates (decreasing slopes): L0 = -x + 10, L1 = -2x + 13, L2 = -3x + 15',
    questionStem:
      'Predict: Hull holds [L0, L1]. Inserting L2 gives intersection x(L0, L2) = 2.5 ≤ x(L0, L1) = 3.0. What happens to L1, and what is min_j L_j(4)?',
    options: [
      { id: 'stay-5', label: 'L1 stays; min=5' },
      { id: 'pop-3', label: 'L1 popped; min=3' },
      { id: 'pop0-6', label: 'L0 popped; min=6' },
    ],
    truthId: 'pop-3',
    truthLabel: 'L1 popped; min=3',
    stepSummaries: [
      'Lines L0 (-x+10) and L1 (-2x+13) intersect at x = 3.0. Now candidate L2 (-3x+15) arrives. Predict whether L1 stays on the lower envelope and the minimum at x = 4.',
      'Geometry check: L0 and L2 already cross at x = 2.5 (y = 7.5), BEFORE L1 ever catches up to L0 at x = 3.0! At x = 2.5, L1(2.5) = 8.0 lies strictly above both.',
      'Verdict: L1 is permanently dominated and popped from the deque! The lower envelope is [L0 for x ≤ 2.5, L2 for x ≥ 2.5], giving min at x = 4 equal to L2(4) = 3.',
    ],
    verdictDetail: 'x(L0, L2) = 2.5 ≤ x(L0, L1) = 3.0 ⇒ L1 is popped; query x = 4 hits L2(4) = 3.',
  },
};

const STEP_LABELS = ['1. Inspect & Predict', '2. Trace Transition', '3. Verdict & Proof'] as const;

const EDIT_A = ['C', 'A', 'T'];
const EDIT_B = ['A', 'C', 'T', 'S'];
const EDIT_TABLE = [
  [0, 1, 2, 3, 4],
  [1, 1, 1, 2, 3],
  [2, 1, 2, 2, 3],
  [3, 2, 2, 2, 3],
];
const EDIT_PATH_KEYS = new Set(['0,0', '0,1', '1,2', '2,2', '3,3', '3,4']);

const DAG_NODES = [
  { id: 'S0', x: 92, y: 120, val: 0 },
  { id: 'S1', x: 270, y: 60, val: 5 },
  { id: 'S2', x: 270, y: 184, val: 3 },
  { id: 'S3', x: 495, y: 150, val: 9 },
  { id: 'S4', x: 720, y: 112, val: 11 },
] as const;

const DAG_EDGES = [
  { from: 'S0', to: 'S1', w: 5, opt: false, lx: 162, ly: 68 },
  { from: 'S0', to: 'S2', w: 3, opt: true, lx: 162, ly: 174 },
  { from: 'S1', to: 'S3', w: 2, opt: false, lx: 382, ly: 126 },
  { from: 'S2', to: 'S3', w: 6, opt: true, lx: 382, ly: 192 },
  { from: 'S1', to: 'S4', w: 1, opt: false, lx: 495, ly: 60 },
  { from: 'S3', to: 'S4', w: 2, opt: true, lx: 612, ly: 156 },
] as const;

export function DpTableAndDagLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('knapsack-reverse');
  const [step, setStep] = useState<number>(0); // Step 0 initialization for POE
  const [prediction, setPrediction] = useState<string | null>(null);
  const [knapsackOrder, setKnapsackOrder] = useState<'reverse' | 'forward'>('reverse');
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
        '.algo3-lab-anim',
        { opacity: 0.5, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, knapsackOrder, reducedMotion] }
  );

  const predictionMatched = prediction !== null && prediction === preset.truthId;

  const renderPresetSvg = () => {
    if (presetId === 'knapsack-reverse') {
      const prior = [0, 0, 3, 3, 3, 3, 3];
      const reverseRes = [0, 0, 3, 4, 4, 7, 7];
      const forwardRes = [0, 0, 3, 4, 4, 7, 8];
      const activeArr =
        !showTrace ? prior : knapsackOrder === 'reverse' ? reverseRes : forwardRes;

      return (
        <svg
          viewBox="0 0 840 246"
          style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
          role="img"
          aria-label="0/1 Knapsack 1D rolling array comparing reverse capacity iteration versus buggy forward capacity iteration"
        >
          <defs>
            <marker id="algo3-lab-ks-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
            </marker>
            <marker id="algo3-lab-ks-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
            </marker>
          </defs>

          <rect x="10" y="8" width="820" height="230" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="26" y="30" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            1D Capacity Array dp[0..6] — Adding Item 2 (w=3, v=4)
          </text>
          <text x="814" y="30" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {showTrace
              ? knapsackOrder === 'reverse'
                ? 'Order: w = 6 → 3 (reads old dp[3] = 3)'
                : 'Order: w = 3 → 6 (reads NEW dp[3] = 4!)'
              : 'Step 0: Prior state after item 1 (w=2, v=3)'}
          </text>

          {/* Capacity Cells */}
          {activeArr.map((val, w) => {
            const cx = 34 + w * 112;
            const isTarget6 = w === 6 && showTrace;
            const isSource3 = w === 3 && showTrace;
            const isBuggy = knapsackOrder === 'forward' && isTarget6;
            const fill = isBuggy
              ? 'var(--danger-soft)'
              : isTarget6
              ? 'var(--ok-soft)'
              : isSource3
              ? 'var(--accent-soft)'
              : 'var(--bg-subtle)';
            const stroke = isBuggy
              ? 'var(--danger)'
              : isTarget6
              ? 'var(--ok)'
              : isSource3
              ? 'var(--accent)'
              : 'var(--border-strong)';

            return (
              <g key={`ks-cell-${w}`} className="algo3-lab-anim">
                <text x={cx + 46} y="66" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  w = {w}
                </text>
                <rect x={cx} y="76" width="92" height="54" rx="8" fill={fill} stroke={stroke} strokeWidth={isTarget6 || isSource3 ? 2 : 1.4} />
                <text x={cx + 46} y="109" textAnchor="middle" fontSize="16" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {val}
                </text>
                <text x={cx + 46} y="146" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showTrace && prior[w] !== val ? `was ${prior[w]}` : `prior ${prior[w]}`}
                </text>
              </g>
            );
          })}

          {/* Dependency Arc from w=3 to w=6 */}
          {showTrace && (
            <g className="algo3-lab-anim">
              <path
                d="M 416 156 C 505 206, 660 206, 752 156"
                fill="none"
                stroke={knapsackOrder === 'reverse' ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2.2"
                markerEnd={knapsackOrder === 'reverse' ? 'url(#algo3-lab-ks-ok)' : 'url(#algo3-lab-ks-bad)'}
              />
              <rect
                x="456"
                y="194"
                width="260"
                height="24"
                rx="6"
                fill={knapsackOrder === 'reverse' ? 'var(--ok-soft)' : 'var(--danger-soft)'}
                stroke={knapsackOrder === 'reverse' ? 'var(--ok-border)' : 'var(--danger-border)'}
              />
              <text
                x="586"
                y="210"
                textAnchor="middle"
                fontSize="10.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={knapsackOrder === 'reverse' ? 'var(--ok)' : 'var(--danger)'}
              >
                {knapsackOrder === 'reverse'
                  ? 'dp[6] = max(3, old dp[3]=3 + 4) = 7'
                  : 'BUG: dp[6] = max(3, NEW dp[3]=4 + 4) = 8'}
              </text>
            </g>
          )}
        </svg>
      );
    }

    if (presetId === 'edit-dag') {
      return (
        <svg
          viewBox="0 0 840 258"
          style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
          role="img"
          aria-label="4 by 5 Levenshtein Edit Distance grid converting CAT to ACTS with topological DAG path"
        >
          <defs>
            <marker id="algo3-lab-ed-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
            </marker>
          </defs>

          <rect x="10" y="6" width="820" height="246" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="26" y="28" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Edit Distance Grid dp[0..3][0..4] — Source "CAT" (rows) → Target "ACTS" (cols)
          </text>

          {/* Column headers */}
          {['ε', ...EDIT_B].map((ch, j) => (
            <text
              key={`ed-col-${j}`}
              x={144 + j * 96}
              y="52"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--accent)"
            >
              j={j} ({ch})
            </text>
          ))}

          {/* Rows */}
          {['ε', ...EDIT_A].map((ch, i) => {
            const ry = 64 + i * 44;
            return (
              <g key={`ed-row-${i}`}>
                <text x="58" y={ry + 22} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                  i={i} ({ch})
                </text>
                {Array.from({ length: 5 }, (_, j) => {
                  const cx = 104 + j * 96;
                  const isBoundary = i === 0 || j === 0;
                  const isVisibleVal = isBoundary || showTrace;
                  const onOptimalPath = showVerdict && EDIT_PATH_KEYS.has(`${i},${j}`);
                  const isGoal = i === 3 && j === 4 && showVerdict;

                  return (
                    <g key={`ed-cell-${i}-${j}`} className="algo3-lab-anim">
                      <rect
                        x={cx}
                        y={ry}
                        width="80"
                        height="34"
                        rx="6"
                        fill={
                          isGoal
                            ? 'var(--ok-soft)'
                            : onOptimalPath
                            ? 'var(--accent-soft)'
                            : 'var(--bg-subtle)'
                        }
                        stroke={
                          isGoal
                            ? 'var(--ok)'
                            : onOptimalPath
                            ? 'var(--accent)'
                            : 'var(--border-strong)'
                        }
                        strokeWidth={onOptimalPath ? 2 : 1.2}
                      />
                      <text
                        x={cx + 40}
                        y={ry + 22}
                        textAnchor="middle"
                        fontSize="13"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={isVisibleVal ? 'var(--text)' : 'var(--text-faint)'}
                      >
                        {isVisibleVal ? EDIT_TABLE[i][j] : '?'}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}

          {/* Legend on right */}
          <rect x="598" y="64" width="214" height="168" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="614" y="88" fontSize="11" fontWeight="700" fill="var(--text)">
            DAG Transitions at (i, j)
          </text>
          <text x="614" y="110" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            • Delete A[i]: (i-1, j) + 1
          </text>
          <text x="614" y="130" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            • Insert B[j]: (i, j-1) + 1
          </text>
          <text x="614" y="150" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            • Match/Sub: (i-1, j-1) + cost
          </text>
          <text x="614" y="178" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
            {showVerdict
              ? 'Path: (0,0)→(0,1)→(1,2)'
              : 'Predict dp[3][4] first!'}
          </text>
          <text x="614" y="196" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
            {showVerdict
              ? '→(2,2)→(3,3)→(3,4) = 3'
              : 'Boundary costs: 0..4 / 0..3'}
          </text>
        </svg>
      );
    }

    if (presetId === 'dag-longest') {
      return (
        <svg
          viewBox="0 0 840 246"
          style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
          role="img"
          aria-label="5-node topological State DAG showing longest path relaxation beating greedy choice"
        >
          <defs>
            <marker id="algo3-lab-dag-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
            </marker>
            <marker id="algo3-lab-dag-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
            </marker>
          </defs>

          <rect x="10" y="6" width="820" height="234" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="26" y="28" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Topological State DAG — Longest Path from S0 to S4
          </text>

          {/* Edges & separate edge-label pills clear of node boxes */}
          {DAG_EDGES.map((e, idx) => {
            const src = DAG_NODES.find((n) => n.id === e.from)!;
            const dst = DAG_NODES.find((n) => n.id === e.to)!;
            const isOpt = showVerdict && e.opt;
            return (
              <g key={`dag-e-${idx}`} className="algo3-lab-anim">
                <line
                  x1={src.x + 36}
                  y1={src.y}
                  x2={dst.x - 42}
                  y2={dst.y}
                  stroke={isOpt ? 'var(--ok)' : 'var(--border-strong)'}
                  strokeWidth={isOpt ? 2.5 : 1.6}
                  markerEnd={isOpt ? 'url(#algo3-lab-dag-ok)' : 'url(#algo3-lab-dag-arr)'}
                />
                <rect
                  x={e.lx - 20}
                  y={e.ly - 11}
                  width="40"
                  height="20"
                  rx="5"
                  fill={isOpt ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                  stroke={isOpt ? 'var(--ok-border)' : 'var(--border-strong)'}
                />
                <text
                  x={e.lx}
                  y={e.ly + 3}
                  textAnchor="middle"
                  fontSize="10.2"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={isOpt ? 'var(--ok)' : 'var(--text-secondary)'}
                >
                  +{e.w}
                </text>
              </g>
            );
          })}

          {/* Nodes */}
          {DAG_NODES.map((n) => {
            const revealed = n.id === 'S0' || (showTrace && n.id !== 'S4') || showVerdict;
            const isGoal = n.id === 'S4' && showVerdict;
            return (
              <g key={n.id} className="algo3-lab-anim">
                <rect
                  x={n.x - 36}
                  y={n.y - 24}
                  width="72"
                  height="48"
                  rx="9"
                  fill={isGoal ? 'var(--ok-soft)' : revealed ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                  stroke={isGoal ? 'var(--ok)' : revealed ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth={isGoal ? 2.2 : 1.5}
                />
                <text x={n.x} y={n.y - 3} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {n.id}
                </text>
                <text x={n.x} y={n.y + 15} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={isGoal ? 'var(--ok)' : 'var(--accent)'}>
                  dp={revealed ? n.val : '?'}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    // Preset 4: Convex Hull Trick (CHT) Lower Envelope
    // Map x in [0, 5] -> px in [80, 680]; y in [0, 16] -> py in [210, 44]
    const mapX = (x: number) => 80 + (x / 5) * 600;
    const mapY = (y: number) => 210 - (y / 16) * 166;

    return (
      <svg
        viewBox="0 0 840 246"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="Convex Hull Trick lower envelope plot showing line L1 dominated and popped by L0 and L2"
      >
        <rect x="10" y="6" width="820" height="234" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <text x="26" y="28" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
          Convex Hull Trick (CHT) Lower Envelope: min(L0, L1, L2) for x ∈ [0, 5]
        </text>

        {/* Axes */}
        <line x1={mapX(0)} y1={mapY(0)} x2={mapX(5)} y2={mapY(0)} stroke="var(--border-strong)" strokeWidth="1.5" />
        <line x1={mapX(0)} y1={mapY(0)} x2={mapX(0)} y2={mapY(16)} stroke="var(--border-strong)" strokeWidth="1.5" />
        {[0, 1, 2, 3, 4, 5].map((xv) => (
          <g key={`cht-x-${xv}`}>
            <line x1={mapX(xv)} y1={mapY(0)} x2={mapX(xv)} y2={mapY(16)} stroke="var(--border)" strokeDasharray="2 3" />
            <text x={mapX(xv)} y={mapY(0) + 15} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              x={xv}
            </text>
          </g>
        ))}

        {/* L0: y = -x + 10 (at x=0 -> 10, x=5 -> 5) */}
        <line x1={mapX(0)} y1={mapY(10)} x2={mapX(5)} y2={mapY(5)} stroke="var(--accent)" strokeWidth="2.2" />
        <text x={mapX(5) + 10} y={mapY(5) + 4} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
          L0: -x+10
        </text>

        {/* L1: y = -2x + 13 (at x=0 -> 13, x=5 -> 3) */}
        <line
          x1={mapX(0)}
          y1={mapY(13)}
          x2={mapX(5)}
          y2={mapY(3)}
          stroke="var(--danger)"
          strokeWidth={showVerdict ? 1.8 : 2.2}
          strokeDasharray={showVerdict ? '5 4' : undefined}
        />
        <text x={mapX(5) + 10} y={mapY(3) + 4} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
          L1: -2x+13 {showVerdict ? '(popped)' : ''}
        </text>

        {/* L2: y = -3x + 15 (at x=0 -> 15, x=5 -> 0) */}
        <line x1={mapX(0)} y1={mapY(15)} x2={mapX(5)} y2={mapY(0)} stroke="var(--ok)" strokeWidth="2.4" />
        <text x={mapX(5) + 10} y={mapY(0) + 2} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          L2: -3x+15
        </text>

        {/* Highlighted Lower Envelope & Intersection Dots */}
        {showTrace && (
          <g className="algo3-lab-anim">
            <polyline
              points={`${mapX(0)},${mapY(10)} ${mapX(2.5)},${mapY(7.5)} ${mapX(5)},${mapY(0)}`}
              fill="none"
              stroke="var(--text)"
              strokeWidth="3.5"
              strokeOpacity="0.28"
            />
            <circle cx={mapX(2.5)} cy={mapY(7.5)} r="5.5" fill="var(--ok)" />
            <rect x={mapX(2.5) - 62} y={mapY(7.5) - 34} width="124" height="20" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
            <text x={mapX(2.5)} y={mapY(7.5) - 20} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              x(L0,L2)=2.5 (y=7.5)
            </text>

            <circle cx={mapX(3)} cy={mapY(7)} r="5" fill="var(--danger)" />
            <rect x={mapX(3) + 8} y={mapY(7) - 10} width="112" height="20" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
            <text x={mapX(3) + 64} y={mapY(7) + 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
              x(L0,L1)=3.0
            </text>
          </g>
        )}

        {/* Query x = 4 */}
        {showVerdict && (
          <g className="algo3-lab-anim">
            <line x1={mapX(4)} y1={mapY(0)} x2={mapX(4)} y2={mapY(3)} stroke="var(--purple)" strokeWidth="2" strokeDasharray="3 2" />
            <circle cx={mapX(4)} cy={mapY(3)} r="6" fill="var(--purple)" />
            <rect x={mapX(4) - 54} y={mapY(3) + 10} width="108" height="20" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
            <text x={mapX(4)} y={mapY(3) + 24} textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
              L2(4) = 3 (min)
            </text>
          </g>
        )}
      </svg>
    );
  };

  return (
    <CustomLab
      title="Interactive Lab: DP Table, State DAG & Convex Hull Envelope"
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
        {/* Preset Selector + Step Pills */}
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

          {presetId === 'knapsack-reverse' && (
            <div className="prim-controls">
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Loop:
              </span>
              <button
                type="button"
                className={`step-btn ${knapsackOrder === 'reverse' ? 'active' : ''}`}
                onClick={() => setKnapsackOrder('reverse')}
              >
                w = 6..3 (0/1)
              </button>
              <button
                type="button"
                className={`step-btn ${knapsackOrder === 'forward' ? 'active' : ''}`}
                onClick={() => setKnapsackOrder('forward')}
              >
                w = 3..6 (Bug)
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
