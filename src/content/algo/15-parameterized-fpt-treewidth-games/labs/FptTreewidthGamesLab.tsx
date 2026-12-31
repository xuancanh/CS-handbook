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

type LabMode = 'fpt-treewidth' | 'combinatorial-games';

type FptPresetId = 'vc-kernel' | 'color-coding-clique' | 'treewidth-wcoj';
type FptPrediction = 'buss-crown-2k' | 'ayz-2e-k' | 'tw-dp-linear' | 'xp-n-k';

type GamePresetId = 'subtraction-np' | 'nim-sprague-grundy' | 'misere-pspace';
type GamePrediction = 'p-pos-0-4' | 'xor-nonzero-reduce' | 'misere-parity-pspace' | 'always-first-wins';

interface FptPreset {
  id: FptPresetId;
  shortLabel: string;
  title: string;
  modelBadge: string;
  kind: 'kernel' | 'color' | 'treewidth';
  topPill: string;
  bottomPill: string;
  questionStem: string;
  options: { id: FptPrediction; label: string }[];
  truth: FptPrediction;
  stepSummaries: [string, string, string];
  verdict: string;
}

interface GamePreset {
  id: GamePresetId;
  shortLabel: string;
  title: string;
  modelBadge: string;
  kind: 'subtraction' | 'sprague-grundy' | 'pspace';
  topPill: string;
  bottomPill: string;
  questionStem: string;
  options: { id: GamePrediction; label: string }[];
  truth: GamePrediction;
  stepSummaries: [string, string, string];
  verdict: string;
}

const FPT_PRESETS: Record<FptPresetId, FptPreset> = {
  'vc-kernel': {
    id: 'vc-kernel',
    shortLabel: '1. Buss + Crown Kernel',
    title: 'Vertex Cover Kernelization: Shrink n = 1,000,000 Nodes to <= 2k Core (k = 6)',
    modelBadge: 'Buss deg > k Rule + Crown Decomposition -> O(2k) Kernel',
    kind: 'kernel',
    topPill: 'Graph G has n = 10^6 nodes, budget k = 6: one hub u has deg(u) = 9, 500k isolated nodes, and a crown (I, H)',
    bottomPill: 'Buss forces deg > k nodes into cover (k -> 5), strips isolated nodes, and Crown shrinks remaining instance <= 2k = 10 nodes!',
    questionStem:
      'Predict: On a 1,000,000-node graph with budget k = 6 containing a degree-9 hub u and a 10-node Crown (|I|=6, |H|=4), what does polynomial kernelization produce before branching?',
    options: [
      {
        id: 'buss-crown-2k',
        label: 'Forces u into cover (k -> 5), reduces Crown H into cover, leaves <= 2k core in O(n+m)',
      },
      {
        id: 'xp-n-k',
        label: 'Must enumerate all C(10^6, 6) = O(n^6) subsets because NP-hard problems cannot shrink',
      },
      {
        id: 'ayz-2e-k',
        label: 'Requires (2e)^k color-coding trials because Vertex Cover has no polynomial kernel',
      },
      {
        id: 'tw-dp-linear',
        label: 'Computes an exact tree decomposition of width 1 because all graphs with k=6 are trees',
      },
    ],
    truth: 'buss-crown-2k',
    stepSummaries: [
      'Inspect the raw 10^6-node graph: deg(u) = 9 > k = 6. If u were excluded, all 9 neighbors would have to enter the cover, blowing the budget.',
      'Observe: Buss rule deterministically commits u (k becomes 5) and deletes isolated degree-0 nodes. Next, Crown Decomposition identifies an independent set I matched completely into head H, forcing H into the cover and deleting I union H.',
      'Explain: Kernelization converts n = 10^6 into an equivalent <= 2k instance in linear time, so O(1.2738^k) branching runs in microseconds regardless of original n!',
    ],
    verdict: 'Buss + Crown shrinks n = 10^6 down to <= 2k core in poly(n), decoupling n from 1.2738^k',
  },
  'color-coding-clique': {
    id: 'color-coding-clique',
    shortLabel: '2. k-Path FPT vs k-Clique W[1]',
    title: 'Color Coding (2e)^k for k-Path vs. W[1]-Hardness Wall for k-Clique',
    modelBadge: 'Alon–Yuster–Zwick 2^{O(k)} n^{O(1)} vs. ETH n^{Omega(k)}',
    kind: 'color',
    topPill: 'Both k-Path and k-Clique look for k vertices, yet k-Path is FPT while k-Clique is W[1]-complete!',
    bottomPill: 'k-Path succeeds w.p. k!/k^k >= e^{-k} + O(2^k m) color-subset DP; k-Clique resists f(k)n^{O(1)} under ETH',
    questionStem:
      'Predict: Why does Alon–Yuster–Zwick Color Coding solve k-Path in O((2e)^k m) FPT time, whereas k-Clique stays stuck at n^{Omega(k)} (W[1]-hard)?',
    options: [
      {
        id: 'ayz-2e-k',
        label: 'k-Path DP only tracks (color-mask S, endpoint v) of size 2^k * n, while k-Clique requires all-pairs edges (no poly kernel & W[1]-hard)',
      },
      {
        id: 'buss-crown-2k',
        label: 'k-Path has an O(k^2) polynomial kernel under Buss rules, whereas k-Clique has an O(k^3) kernel',
      },
      {
        id: 'xp-n-k',
        label: 'Both k-Path and k-Clique are W[1]-hard and require O(n^k) time',
      },
      {
        id: 'tw-dp-linear',
        label: 'k-Clique is solvable in O(2^k n) time by running Courcelle’s MSO_2 theorem on dense graphs',
      },
    ],
    truth: 'ayz-2e-k',
    stepSummaries: [
      'Inspect a random k-coloring c: V -> {1..k}. Any fixed simple k-path becomes rainbow-colored with probability k!/k^k >= e^{-k}.',
      'Observe: Once colored, finding a rainbow k-path only needs DP[mask, v] over 2^k subsets and O(m) transitions—linear in n, m! For k-Clique, knowing a node connects to 1 vertex of each color cannot verify pairwise edges between earlier chosen nodes without remembering vertex IDs.',
      'Explain: k-Path is FPT in (2e)^k n^{O(1)} (though lacking a poly kernel under coNP <= NP/poly!), whereas k-Clique is W[1]-complete and requires n^{Omega(k)} under ETH.',
    ],
    verdict: 'Color coding solves k-Path in O((2e)^k m) FPT; k-Clique is W[1]-hard (n^{Omega(k)} under ETH)',
  },
  'treewidth-wcoj': {
    id: 'treewidth-wcoj',
    shortLabel: '3. Treewidth DP & Joins',
    title: 'Treewidth Bag DP & Bounded-Treewidth Database Join Planning (Yannakakis / WCOJ)',
    modelBadge: 'tw(G) = w -> O(c^w n) Bag DP & O(N^{w+1} + OUT) Joins',
    kind: 'treewidth',
    topPill: 'A query hypergraph or graph has n = 500k nodes/tuples, but tree decomposition bags have max size w + 1 = 4 (tw = 3)',
    bottomPill: 'Bottom-up DP on nice tree bags (Introduce / Forget / Join) runs in O(c^{tw} n); Yannakakis makes acyclic (tw=1) joins O(N + OUT)!',
    questionStem:
      'Predict: When a sparse constraint graph or SQL multi-way join has n = 500,000 nodes/rows and treewidth tw = 3, what dictates runtime and what topology breaks treewidth?',
    options: [
      {
        id: 'tw-dp-linear',
        label: 'Runtime scales as O(f(tw) * n) linear in n, but breaks on sqrt(n) x sqrt(n) grids or expanders where tw = Omega(sqrt(n)) or Omega(n)',
      },
      {
        id: 'buss-crown-2k',
        label: 'Treewidth stays <= 3 on all constant-degree graphs including expanders and 2D grids',
      },
      {
        id: 'xp-n-k',
        label: 'Every treewidth DP still requires n^{tw} = n^3 time even for Maximum Independent Set',
      },
      {
        id: 'ayz-2e-k',
        label: 'Treewidth applies only to planar graphs and cannot optimize SQL join plans',
      },
    ],
    truth: 'tw-dp-linear',
    stepSummaries: [
      'Inspect the tree decomposition: every edge/relation sits inside >= 1 bag, and every vertex forms a connected subtree of bags (running intersection).',
      'Observe: Dynamic programming sweeps leaf-to-root across Introduce, Forget, and Join bags, tracking only states of the <= tw + 1 vertices in the current bag -> O(2^{tw} n) for MIS or O(N + OUT) via Yannakakis semijoins when acyclic.',
      'Explain: Low treewidth rescues structured CFGs (Thorup tw <= 6) and database joins, yet hits a cliff on 2D grids (tw = sqrt(n)) and expanders (tw = Omega(n)).',
    ],
    verdict: 'Bag DP runs in O(c^{tw} * n); hits structural cliff on grids (sqrt(n)) & expanders (Omega(n))',
  },
};

const GAME_PRESETS: Record<GamePresetId, GamePreset> = {
  'subtraction-np': {
    id: 'subtraction-np',
    shortLabel: '1. Subtraction N/P',
    title: 'Impartial Game Backward Induction: Subtraction Set S = {1, 3, 4} (Normal Play)',
    modelBadge: 'Terminal = P | Move to P => N | All Moves to N => P',
    kind: 'subtraction',
    topPill: 'Two players alternate removing 1, 3, or 4 tokens from heap n; player unable to move (n = 0) loses',
    bottomPill: 'Period-7 pattern: P-positions at n mod 7 in {0, 2} -> e.g. n = 0, 2, 7, 9 are losing (P), all others winning (N)!',
    questionStem:
      'Predict: Under normal-play Subtraction S = {1, 3, 4}, which values in n = 0..7 are P-positions (Previous-player wins / losing for side to move)?',
    options: [
      {
        id: 'p-pos-0-4',
        label: 'Only n in {0, 2, 7} (periodic mod 7 in {0, 2}); at n=4 you subtract 4 to reach P(0) -> N!',
      },
      {
        id: 'always-first-wins',
        label: 'Only n = 0 is a P-position because 1 is in the subtraction set S',
      },
      {
        id: 'xor-nonzero-reduce',
        label: 'n in {0, 2, 4, 6} because even heaps are always P-positions',
      },
      {
        id: 'misere-parity-pspace',
        label: 'Determining P-positions for single-heap S={1,3,4} is PSPACE-complete',
      },
    ],
    truth: 'p-pos-0-4',
    stepSummaries: [
      'Inspect base state n = 0: zero legal moves -> P-position. From n = 1, move -1 -> 0 (P), so n = 1 is N-position.',
      'Observe: At n = 2, only legal move is -1 -> 1 (N), so every move hands an N-position to the opponent => n = 2 is P! Then n = 3 (-1 -> 2), n = 4 (-4 -> 0), n = 5 (-3 -> 2), n = 6 (-4 -> 2) all reach a P-position => N. At n = 7, moves go to {6, 4, 3} (all N) => n = 7 is P!',
      'Explain: Backward induction builds N/P labels bottom-up in O(|S| * n); here labels repeat with period 7: P iff n mod 7 in {0, 2}.',
    ],
    verdict: 'P-positions for S={1,3,4} are n mod 7 in {0, 2} (so {0, 2, 7} in 0..7)',
  },
  'nim-sprague-grundy': {
    id: 'nim-sprague-grundy',
    shortLabel: '2. Sprague–Grundy XOR',
    title: 'Sprague–Grundy Composition: Heap A (S={1,3,4}, n=5) + Heap B (Nim, m=3) + Heap C (Nim, r=2)',
    modelBadge: 'G(G) = mex{G(G\')} · G(G1 + G2 + G3) = g1 XOR g2 XOR g3',
    kind: 'sprague-grundy',
    topPill: 'Disjunctive sum of 3 independent subgames: take 1 move in ANY ONE subgame per turn',
    bottomPill: 'G(Heap A, n=5) = mex{G(4), G(2), G(1)} = mex{2, 0, 1} = 3; XOR = 3 ^ 3 ^ 2 = 2 != 0 -> Move Heap C: 2 -> 0!',
    questionStem:
      'Predict: For Subgame A (S={1,3,4} at n=5, where G(0..4)=[0,1,0,1,2]), Subgame B (Nim 3), Subgame C (Nim 2), what is G(A)+G(B)+G(C) Nim-sum and the winning move?',
    options: [
      {
        id: 'xor-nonzero-reduce',
        label: 'G(A)=3, Nim-sum = 3 XOR 3 XOR 2 = 2 != 0 (N-position) -> reduce Heap C from 2 to 0',
      },
      {
        id: 'p-pos-0-4',
        label: 'G(A)=0, Nim-sum = 0 XOR 3 XOR 2 = 1 != 0 -> reduce Heap B from 3 to 1',
      },
      {
        id: 'always-first-wins',
        label: 'G(A)=3, Nim-sum = 3 XOR 3 XOR 2 = 0 (P-position) -> second player wins',
      },
      {
        id: 'misere-parity-pspace',
        label: 'Sprague–Grundy XOR does not apply when Subgame A has restricted moves S={1,3,4}',
      },
    ],
    truth: 'xor-nonzero-reduce',
    stepSummaries: [
      'Inspect Subgame A transitions from n = 5: n-1=4 (G=2), n-3=2 (G=0), n-4=1 (G=1). Thus G(5) = mex{2, 0, 1} = 3.',
      'Observe: Treat Subgame A exactly like a Nim heap of size 3! Combined Nim-sum is g_A ^ g_B ^ g_C = 3 ^ 3 ^ 2 = 2 != 0. Since bit 1 (value 2) is set in Heap C (2 ^ 2 = 0 < 2), removing 2 from Heap C leaves 3 ^ 3 ^ 0 = 0!',
      'Explain: By Sprague–Grundy, EVERY finite acyclic impartial game reduces cleanly to a Nimber, turning exponential product state spaces O(|A|*|B|*|C|) into O(|A|+|B|+|C|) + XOR.',
    ],
    verdict: 'G(A)=3, Nim-sum = 3^3^2 = 2 -> Winning move reduces Heap C (2 -> 0) to hit XOR = 0',
  },
  'misere-pspace': {
    id: 'misere-pspace',
    shortLabel: '3. Misère & PSPACE Wall',
    title: 'Where Sprague–Grundy Breaks: Misère Play, Partizan Games & Generalized Geography',
    modelBadge: 'Misere != ~Normal · Partizan != Impartial · Gen. Geography is PSPACE-complete',
    kind: 'pspace',
    topPill: 'Suppose we flip normal play to misere (last player to move LOSES) or allow asymmetric player moves / general DAGs',
    bottomPill: 'Misere XOR breaks on small heaps (needs all-1s parity rule); general graph games encode TQBF -> PSPACE-complete!',
    questionStem:
      'Predict: Why can we NOT simply compute normal Sprague–Grundy XOR and invert the result when playing Misere rules or Generalized Geography on arbitrary graphs?',
    options: [
      {
        id: 'misere-parity-pspace',
        label: 'Misere reverses terminal value (0 is N) breaking XOR additivity; Gen. Geography encodes alternating quantifiers (PSPACE-complete)',
      },
      {
        id: 'xor-nonzero-reduce',
        label: 'Misere games always equal normal-play Nim-sum + 1 for every impartial game sum',
      },
      {
        id: 'p-pos-0-4',
        label: 'Generalized Geography is solvable in FPT time O(2^tw * n) on all dense graphs including expanders',
      },
      {
        id: 'always-first-wins',
        label: 'Partizan games like Go and Chess still obey Sprague–Grundy mex because moves are finite',
      },
    ],
    truth: 'misere-parity-pspace',
    stepSummaries: [
      'Inspect Misere Nim on heaps (1, 1, 0): normal XOR is 1^1 = 0 (P-position), yet in Misere leaving (1, 0) forces opponent to take the last token and lose—so (1, 1) is actually an N-position!',
      'Observe: Sprague–Grundy’s induction relies on terminal state 0 being losing (G(0)=0) AND subgame sums inheriting equivalence. In Misere Nim, you follow normal XOR until your move would leave only size-1 heaps, then leave an ODD count of 1-heaps. For general DAGs like Generalized Geography, alternating exists/forall move choices match TQBF (PSPACE-complete).',
      'Explain: Use Sprague–Grundy DP only on finite acyclic normal-play impartial sums; reach for Conway’s partizan values or heuristic alpha-beta/MCTS when rules are asymmetric or PSPACE-hard.',
    ],
    verdict: 'Misere breaks XOR additivity; general/partizan games encode TQBF -> PSPACE-complete',
  },
};

const STEP_LABELS = [
  'Step 0 · Predict',
  'Step 1 · Observe Trace',
  'Step 2 · Explain & Verify',
];

export function FptTreewidthGamesLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('fpt-treewidth');
  const [fptPresetId, setFptPresetId] = useState<FptPresetId>('vc-kernel');
  const [gamePresetId, setGamePresetId] = useState<GamePresetId>('subtraction-np');
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [fptPreds, setFptPreds] = useState<Partial<Record<FptPresetId, FptPrediction>>>({});
  const [gamePreds, setGamePreds] = useState<Partial<Record<GamePresetId, GamePrediction>>>({});
  const svgRef = useRef<SVGSVGElement>(null);

  const fptPreset = FPT_PRESETS[fptPresetId];
  const gamePreset = GAME_PRESETS[gamePresetId];
  const currentPred = mode === 'fpt-treewidth' ? fptPreds[fptPresetId] : gamePreds[gamePresetId];
  const truth = mode === 'fpt-treewidth' ? fptPreset.truth : gamePreset.truth;
  const hasPred = currentPred !== undefined;
  const matched = currentPred === truth;

  useGSAP(
    () => {
      if (reducedMotion || !svgRef.current) return;
      const items = svgRef.current.querySelectorAll('.algo15-lab-anim');
      if (items.length === 0) return;
      gsap.fromTo(
        items,
        { opacity: 0.72, y: 4 },
        { opacity: 1, y: 0, duration: 0.28, stagger: 0.04, ease: 'power2.out' }
      );
    },
    { dependencies: [mode, fptPresetId, gamePresetId, step, reducedMotion] }
  );

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setStep(0);
  };

  const switchPreset = (id: FptPresetId | GamePresetId) => {
    if (mode === 'fpt-treewidth') {
      setFptPresetId(id as FptPresetId);
    } else {
      setGamePresetId(id as GamePresetId);
    }
    setStep(0);
  };

  const setPred = (val: string) => {
    if (mode === 'fpt-treewidth') {
      setFptPreds((prev) => ({ ...prev, [fptPresetId]: val as FptPrediction }));
    } else {
      setGamePreds((prev) => ({ ...prev, [gamePresetId]: val as GamePrediction }));
    }
  };

  const resetAll = () => {
    if (mode === 'fpt-treewidth') {
      setFptPreds((prev) => ({ ...prev, [fptPresetId]: undefined }));
    } else {
      setGamePreds((prev) => ({ ...prev, [gamePresetId]: undefined }));
    }
    setStep(0);
  };

  const showObserve = step >= 1;
  const showExplain = step >= 2;
  const currentTitle = mode === 'fpt-treewidth' ? fptPreset.title : gamePreset.title;
  const currentBadge = mode === 'fpt-treewidth' ? fptPreset.modelBadge : gamePreset.modelBadge;
  const currentTopPill = mode === 'fpt-treewidth' ? fptPreset.topPill : gamePreset.topPill;
  const currentBottomPill = mode === 'fpt-treewidth' ? fptPreset.bottomPill : gamePreset.bottomPill;
  const currentQuestion = mode === 'fpt-treewidth' ? fptPreset.questionStem : gamePreset.questionStem;
  const currentOptions = mode === 'fpt-treewidth' ? fptPreset.options : gamePreset.options;

  const bannerClass = showExplain
    ? !hasPred || matched
      ? 'lab-banner--ok'
      : 'lab-banner--warn'
    : '';

  return (
    <CustomLab
      title="FPT Kernelization, Treewidth DP & Sprague–Grundy Lab"
      badge="POE Interactive"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1) as 0 | 1 | 2)}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">{STEP_LABELS[step]}</span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === 2}
            onClick={() => setStep((s) => Math.min(2, s + 1) as 0 | 1 | 2)}
          >
            Next <ChevronRight size={14} />
          </button>
          <button type="button" className="step-btn" onClick={resetAll}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="step-pills" style={{ margin: 0 }}>
            <button
              type="button"
              className={`step-pill ${mode === 'fpt-treewidth' ? 'active' : ''}`}
              onClick={() => switchMode('fpt-treewidth')}
            >
              Mode A · FPT, Kernels &amp; Treewidth
            </button>
            <button
              type="button"
              className={`step-pill ${mode === 'combinatorial-games' ? 'active' : ''}`}
              onClick={() => switchMode('combinatorial-games')}
            >
              Mode B · N/P, Sprague–Grundy &amp; PSPACE
            </button>
          </div>
          <span className="status-pill status-pill--ready mono" style={{ fontSize: '0.73rem' }}>
            {currentBadge}
          </span>
        </div>

        <div className="step-pills" style={{ margin: 0 }}>
          {mode === 'fpt-treewidth'
            ? (Object.values(FPT_PRESETS) as FptPreset[]).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`step-pill ${p.id === fptPresetId ? 'active' : ''}`}
                  onClick={() => switchPreset(p.id)}
                >
                  {p.shortLabel}
                </button>
              ))
            : (Object.values(GAME_PRESETS) as GamePreset[]).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`step-pill ${p.id === gamePresetId ? 'active' : ''}`}
                  onClick={() => switchPreset(p.id)}
                >
                  {p.shortLabel}
                </button>
              ))}
        </div>

        <div
          style={{
            padding: '0.55rem 0.7rem',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 650, marginBottom: '0.35rem' }}>
            <HelpCircle size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <span>{currentQuestion}</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.35rem' }}>
            {currentOptions.map((opt) => {
              const selected = currentPred === opt.id;
              const isRight = showExplain && opt.id === truth;
              const isWrongSelected = showExplain && selected && opt.id !== truth;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`step-btn ${selected ? 'active' : ''}`}
                  onClick={() => setPred(opt.id)}
                  style={{
                    justifyContent: 'flex-start',
                    textAlign: 'left',
                    fontSize: '0.75rem',
                    padding: '0.35rem 0.5rem',
                    minWidth: 0,
                    borderColor: isRight
                      ? 'var(--ok-border)'
                      : isWrongSelected
                      ? 'var(--danger-border)'
                      : selected
                      ? 'var(--accent)'
                      : undefined,
                    background: isRight
                      ? 'var(--ok-soft)'
                      : isWrongSelected
                      ? 'var(--danger-soft)'
                      : undefined,
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lab-diagram" style={{ overflowX: 'auto' }}>
          <svg
            ref={svgRef}
            viewBox="0 0 840 310"
            style={{ width: '100%', height: 'auto', display: 'block', minWidth: 680 }}
            role="img"
            aria-label={currentTitle}
          >
            <rect x="8" y="6" width="824" height="298" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <rect x="24" y="16" width="792" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x="420" y="34" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {currentTopPill}
            </text>

            {/* MODE A.1: VC Buss + Crown Kernel */}
            {mode === 'fpt-treewidth' && fptPreset.kind === 'kernel' && (
              <g className="algo15-lab-anim">
                <rect x="26" y="56" width="382" height="202" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="10.2" fontWeight="700" fill="var(--danger)">
                  Raw Input: n = 1,000,000 Nodes, k = 6
                </text>
                <rect x="44" y="92" width="346" height="62" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
                <text x="217" y="114" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  Hub u (deg=9 &gt; k=6) | 500k isolated | Crown (|I|=6, |H|=4)
                </text>
                <text x="217" y="136" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Naive XP brute-force: C(10^6, 6) ~ 1.4e33 checks!' : 'Raw graph mixes massive trivial structure with core'}
                </text>
                <rect x="44" y="166" width="346" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="217" y="191" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'Rule 1 (Buss): deg(u) > 6 -> Force u into VC, k=5' : 'Step 1: Force high-degree hubs > k'}
                </text>
                <text x="217" y="216" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--danger)">
                  {showObserve ? 'Rule 2: Delete 500k degree-0 nodes safely!' : 'Advance to Step 1 to run kernel rules'}
                </text>

                <rect x="432" y="56" width="382" height="202" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="10.2" fontWeight="700" fill="var(--ok)">
                  Crown + Branch: &lt;= 2k Core (1.2738^k)
                </text>
                <rect x="450" y="92" width="346" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="623" y="114" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'Crown Hall Matching: I matched into H -> Take H (|H|=4)' : 'Crown (I, H): N(I) subset H + matching saturates H'}
                </text>
                <text x="623" y="136" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Remaining core <= 2k = 10 nodes, budget k = 1!' : 'Eliminates crown vertices in O(n + m)'}
                </text>
                <rect x="450" y="166" width="346" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="191" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'Branching 1.2738^k + kn solves n = 10^6 in < 5 ms!' : 'Size decoupled from n before search'}
                </text>
                <text x="623" y="216" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'Nemhauser-Trotter LP also yields <= 2k kernel' : 'Predict outcome before advancing'}
                </text>
              </g>
            )}

            {/* MODE A.2: Color Coding vs W[1]-Hardness */}
            {mode === 'fpt-treewidth' && fptPreset.kind === 'color' && (
              <g className="algo15-lab-anim">
                <rect x="26" y="56" width="382" height="202" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="10.2" fontWeight="700" fill="var(--ok)">
                  k-Path: Color Coding FPT O((2e)^k m)
                </text>
                <rect x="44" y="92" width="346" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="217" y="114" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'Assign c(v) in {1..k}: rainbow prob = k!/k^k >= e^{-k}' : 'Color V uniformly with k colors'}
                </text>
                <text x="217" y="136" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'DP[mask, v]: track 2^k color masks, NOT vertex IDs!' : 'Colors enforce vertex distinctness'}
                </text>
                <rect x="44" y="166" width="346" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="217" y="191" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'Time = O((2e)^k m); derandomize via hash families' : 'FPT! Exponent does NOT multiply log(n)'}
                </text>
                <text x="217" y="216" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--warn)">
                  {showObserve ? 'Caveat: NO poly kernel unless coNP subset NP/poly' : 'Advance to Step 1 to see DP state'}
                </text>

                <rect x="432" y="56" width="382" height="202" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="10.2" fontWeight="700" fill="var(--danger)">
                  k-Clique: W[1]-Complete (n^{'{Omega(k)}'})
                </text>
                <rect x="450" y="92" width="346" height="62" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
                <text x="623" y="114" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  {showObserve ? 'Even if rainbow, DP needs all-pairs edges among k nodes!' : 'Every pair of the k vertices needs an edge'}
                </text>
                <text x="623" y="136" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Color mask alone forgets WHICH vertex per color was picked' : 'Cannot compress k vertex choices into 2^k mask'}
                </text>
                <rect x="450" y="166" width="346" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="191" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  {showObserve ? 'ETH Lower Bound: no n^{o(k)} algorithm exists!' : 'W[1] separates FPT from XP'}
                </text>
                <text x="623" y="216" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'k-Dominating Set is even harder: W[2]-complete' : 'Predict why k-Path separates from k-Clique'}
                </text>
              </g>
            )}

            {/* MODE A.3: Treewidth DP & Joins */}
            {mode === 'fpt-treewidth' && fptPreset.kind === 'treewidth' && (
              <g className="algo15-lab-anim">
                <rect x="26" y="56" width="382" height="202" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="10.2" fontWeight="700" fill="var(--accent)">
                  Nice Tree Decomposition (tw = 3, |Bag| &lt;= 4)
                </text>
                <rect x="44" y="92" width="346" height="62" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
                <text x="217" y="114" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  {showObserve ? 'Bag X_t = {v1,v2,v3,v4}: DP[t, S subset X_t] <= 16 states' : 'Running Intersection: vertex v forms connected subtree'}
                </text>
                <text x="217" y="136" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Leaf / Introduce / Forget / Join -> O(2^{tw} * n) total!' : 'All edges reside inside >= 1 bag X_t'}
                </text>
                <rect x="44" y="166" width="346" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="217" y="191" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'SQL Joins: Yannakakis (tw=1) -> O(N + OUT), WCOJ -> O(N^{w})' : 'Database query planners exploit acyclic/low-tw'}
                </text>
                <text x="217" y="216" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'Structured CFGs: Thorup tw <= 6 -> fast register alloc' : 'Advance to Step 1 to trace bag DP'}
                </text>

                <rect x="432" y="56" width="382" height="202" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="10.2" fontWeight="700" fill="var(--warn)">
                  Structural Cliffs: Grids &amp; Expanders
                </text>
                <rect x="450" y="92" width="346" height="62" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
                <text x="623" y="114" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  {showObserve ? 'sqrt(n) x sqrt(n) Grid: tw = sqrt(n) -> 2^{sqrt(n)} time' : 'Planar 2D grids still have growing treewidth'}
                </text>
                <text x="623" y="136" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Constant-degree Expander: separator Omega(n) => tw = Omega(n)!' : 'Sparsity (bounded degree) != small treewidth'}
                </text>
                <rect x="450" y="166" width="346" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="191" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  {showObserve ? 'On expanders, 2^{tw} degenerates to 2^{Omega(n)}!' : 'Always measure tw before deploying bag DP'}
                </text>
                <text x="623" y="216" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'Courcelle MSO_2 constants can also be tower(k)!' : 'Predict where treewidth succeeds vs breaks'}
                </text>
              </g>
            )}

            {/* MODE B.1: Subtraction N/P */}
            {mode === 'combinatorial-games' && gamePreset.kind === 'subtraction' && (
              <g className="algo15-lab-anim">
                <rect x="26" y="56" width="788" height="202" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
                <text x="44" y="78" fontSize="10.2" fontWeight="700" fill="var(--accent)">
                  Backward Induction Table: Subtraction Set S = {'{1, 3, 4}'} (Normal Play: n = 0..7)
                </text>
                {[
                  { n: 0, label: 'P', moves: 'none', tone: 'danger' },
                  { n: 1, label: 'N', moves: '->0(P)', tone: 'ok' },
                  { n: 2, label: 'P', moves: '->1(N)', tone: 'danger' },
                  { n: 3, label: 'N', moves: '->2(P)', tone: 'ok' },
                  { n: 4, label: 'N', moves: '->0(P)', tone: 'ok' },
                  { n: 5, label: 'N', moves: '->2(P)', tone: 'ok' },
                  { n: 6, label: 'N', moves: '->2(P)', tone: 'ok' },
                  { n: 7, label: 'P', moves: '->{6,4,3}N', tone: 'danger' },
                ].map((cell, idx) => {
                  const cx = 42 + idx * 95;
                  const revealed = showObserve || cell.n === 0;
                  const strokeCol = revealed ? `var(--${cell.tone}-border)` : 'var(--border)';
                  const fillCol = revealed ? `var(--${cell.tone}-soft)` : 'var(--bg-subtle)';
                  const textCol = revealed ? `var(--${cell.tone})` : 'var(--text-muted)';
                  return (
                    <g key={cell.n}>
                      <rect x={cx} y="96" width="84" height="92" rx="7" fill={fillCol} stroke={strokeCol} strokeWidth="1.5" />
                      <text x={cx + 42} y="118" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        n = {cell.n}
                      </text>
                      <text x={cx + 42} y="146" textAnchor="middle" fontSize="14" fontWeight="800" fontFamily="var(--font-mono)" fill={textCol}>
                        {revealed ? cell.label : '?'}
                      </text>
                      <text x={cx + 42} y="172" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                        {revealed ? cell.moves : 'predict'}
                      </text>
                    </g>
                  );
                })}
                <rect x="42" y="204" width="754" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="419" y="227" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve
                    ? 'Period = 7 invariant: P iff n mod 7 in {0, 2} (n = 0, 2, 7, 9, 14, 16, ...); any N-state has >= 1 edge into P!'
                    : 'Base invariant: n=0 is P (0 moves). Advance to Step 1 to propagate N/P labels rightwards.'}
                </text>
              </g>
            )}

            {/* MODE B.2: Sprague-Grundy XOR */}
            {mode === 'combinatorial-games' && gamePreset.kind === 'sprague-grundy' && (
              <g className="algo15-lab-anim">
                <rect x="26" y="56" width="382" height="202" rx="8" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="10.2" fontWeight="700" fill="var(--purple)">
                  Component Grundy Values G(G) = mex{'{G(G\')}'}
                </text>
                <rect x="44" y="92" width="346" height="62" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
                <text x="217" y="114" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                  {showObserve ? 'A (S={1,3,4}, n=5): moves -> {4, 2, 1} => G={2, 0, 1}' : 'G(0..4) for S={1,3,4} = [0, 1, 0, 1, 2]'}
                </text>
                <text x="217" y="136" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'mex{2, 0, 1} = 3  =>  A ~ Nim(3)!' : 'Compute mex of reachable states from n=5'}
                </text>
                <rect x="44" y="166" width="346" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="217" y="191" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Heap B = Nim(3) -&gt; G(B) = 3 | Heap C = Nim(2) -&gt; G(C) = 2
                </text>
                <text x="217" y="216" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'State space reduced from product to independent sum' : 'Advance to Step 1 to compose Nim-sum'}
                </text>

                <rect x="432" y="56" width="382" height="202" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="10.2" fontWeight="700" fill="var(--ok)">
                  Nim XOR-Sum &amp; Exact Winning Move
                </text>
                <rect x="450" y="92" width="346" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                <text x="623" y="114" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'g_A ^ g_B ^ g_C = 3 ^ 3 ^ 2 = 2 != 0 (N-position!)' : 'XOR all component Grundy numbers'}
                </text>
                <text x="623" y="136" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Highest set bit of 2 is bit 1 -> present in Heap C (2)' : 'Zero XOR = P-position; nonzero = N-position'}
                </text>
                <rect x="450" y="166" width="346" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="191" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showObserve ? 'Move Heap C: 2 -> 2 ^ 2 = 0 (Remove 2 from C)' : 'Target: reduce one heap to g_i ^ NimSum'}
                </text>
                <text x="623" y="216" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'Post-move XOR = 3 ^ 3 ^ 0 = 0 -> opponent in P!' : 'Predict G(A), XOR, and winning move'}
                </text>
              </g>
            )}

            {/* MODE B.3: Misere & PSPACE Wall */}
            {mode === 'combinatorial-games' && gamePreset.kind === 'pspace' && (
              <g className="algo15-lab-anim">
                <rect x="26" y="56" width="382" height="202" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
                <text x="42" y="77" fontSize="10.2" fontWeight="700" fill="var(--warn)">
                  Misère Nim Trap: Heaps (1, 1)
                </text>
                <rect x="44" y="92" width="346" height="62" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
                <text x="217" y="114" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  {showObserve ? 'Normal XOR(1, 1) = 0 (P), BUT Misere (1, 1) -> (1, 0) wins!' : 'Last move LOSES in Misere play'}
                </text>
                <text x="217" y="136" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Rule: Play normal XOR until all remaining heaps = 1,' : 'Terminal state 0 becomes N, flipping base case'}
                </text>
                <rect x="44" y="166" width="346" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="217" y="191" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showObserve ? 'then leave an ODD number of size-1 heaps!' : 'Misere SG fails general disjunctive sums'}
                </text>
                <text x="217" y="216" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'Partizan games (Chess/Go) break impartial symmetry too' : 'Advance to Step 1 to see Misere fix'}
                </text>

                <rect x="432" y="56" width="382" height="202" rx="8" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
                <text x="448" y="77" fontSize="10.2" fontWeight="700" fill="var(--danger)">
                  PSPACE-Complete General Graph Games
                </text>
                <rect x="450" y="92" width="346" height="62" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
                <text x="623" y="114" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  {showObserve ? 'Generalized Geography / Hex / n x n Go: TQBF-hard' : 'History-dependent DAGs forbid repeat vertices'}
                </text>
                <text x="623" y="136" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showObserve ? 'Visited-set explodes game DAG to 2^n states!' : 'Cannot summarize state by small integer Nimber'}
                </text>
                <rect x="450" y="166" width="346" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="623" y="191" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  {showObserve ? 'Alternating Exists/Forall moves == TQBF (PSPACE)' : 'Only small tw or acyclic components yield FPT'}
                </text>
                <text x="623" y="216" textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showObserve ? 'Use SG only on decomposed normal-play subgames' : 'Predict why Misere & Geography break SG'}
                </text>
              </g>
            )}

            <rect x="26" y="272" width="788" height="24" rx="12" fill="var(--ok-soft)" stroke="var(--ok-border)" />
            <text x="420" y="288" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              {showObserve ? currentBottomPill : 'Step 0 (Predict): Commit to an answer above before advancing to Step 1'}
            </text>
          </svg>
        </div>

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
              {mode === 'fpt-treewidth' ? fptPreset.stepSummaries[step] : gamePreset.stepSummaries[step]}
              {showExplain && (
                <div style={{ marginTop: '0.3rem', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                  Verdict: {mode === 'fpt-treewidth' ? fptPreset.verdict : gamePreset.verdict}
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
