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

type PresetId = 'postage-strong' | 'pow2-gt-sq' | 'horses-fallacy' | 'ast-leaf-invariant';
type PredictionChoice = 'weak-ok' | 'strong-multi' | 'flawed' | 'structural';

interface TreeNodeSpec {
  id: string;
  title: string;
  subtitle: string;
  role: 'goal' | 'base' | 'ih' | 'fault' | 'context';
  x: number;
  y: number;
  w: number;
  h: number;
}

interface TreeEdgeSpec {
  from: string;
  to: string;
  label: string;
  kind: 'valid' | 'unused' | 'fault';
  labelDx?: number;
  labelDy?: number;
}

interface ProofPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  claim: string;
  questionStem: string;
  truth: PredictionChoice;
  goalNode: TreeNodeSpec;
  depNodes: TreeNodeSpec[];
  edges: TreeEdgeSpec[];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, ProofPreset> = {
  'postage-strong': {
    id: 'postage-strong',
    shortLabel: '1. Postage Stamps (≥12¢)',
    title: 'Postage Stamp Reachability with 4¢ and 5¢ Stamps',
    claim: '∀n ≥ 12, n = 4a + 5b for some integers a, b ≥ 0',
    questionStem:
      'Which induction strategy and base-case span makes the inductive step sound for every n ≥ 12?',
    truth: 'strong-multi',
    goalNode: {
      id: 'goal',
      title: 'Target: P(k + 1) for k ≥ 15',
      subtitle: 'Form (k + 1)¢ using 4¢ & 5¢ stamps',
      role: 'goal',
      x: 235,
      y: 20,
      w: 350,
      h: 52,
    },
    depNodes: [
      {
        id: 'base12',
        title: 'Base: P(12)..P(15)',
        subtitle: '12=3·4, 13=2·4+5, 14=4+2·5, 15=3·5',
        role: 'base',
        x: 24,
        y: 158,
        w: 244,
        h: 56,
      },
      {
        id: 'ih-k3',
        title: 'IH: P(k − 3)',
        subtitle: 'k − 3 ≥ 12 ⇒ valid by Strong IH',
        role: 'ih',
        x: 292,
        y: 158,
        w: 236,
        h: 56,
      },
      {
        id: 'ih-k',
        title: 'Neighbor: P(k)',
        subtitle: 'Need +1¢, but only 4¢ & 5¢ exist',
        role: 'context',
        x: 552,
        y: 158,
        w: 244,
        h: 56,
      },
    ],
    edges: [
      { from: 'base12', to: 'goal', label: 'anchors k+1 ≥ 16', kind: 'valid', labelDx: -16, labelDy: -2 },
      { from: 'ih-k3', to: 'goal', label: '+4¢ stamp ⇒ P(k+1)', kind: 'valid', labelDx: 0, labelDy: 6 },
      { from: 'ih-k', to: 'goal', label: 'no +1¢ stamp', kind: 'unused', labelDx: 18, labelDy: -2 },
    ],
    stepSummaries: [
      'Inspect the claim (n ≥ 12¢ from 4¢ and 5¢ stamps) and dependency nodes below. Predict which induction structure makes the proof valid.',
      'Check Base-Case Span: jumping back by 4¢ from k+1=13, 14, or 15 lands on 9, 10, or 11 (outside n ≥ 12!). Therefore a single base case P(12) fails; we MUST prove 4 base cases P(12), P(13), P(14), P(15).',
      'Check Inductive Step: for any k + 1 ≥ 16, we know k − 3 ≥ 12 lies inside the Strong Inductive Hypothesis (IH) prefix [12 .. k]. Adding one 4¢ stamp to P(k − 3) constructs P(k + 1) unconditionally.',
      'Sound under Strong Induction! Multiple base cases (12..15) close the 4-step lookback window so P(k − 3) is always well-founded.',
    ],
    verdictDetail: 'Strong Induction with 4 base cases {12, 13, 14, 15} and lookback P(k − 3) → P(k + 1).',
  },
  'pow2-gt-sq': {
    id: 'pow2-gt-sq',
    shortLabel: '2. Exponential Growth (2ⁿ > n²)',
    title: 'Exponential Dominates Quadratic for n ≥ 5',
    claim: '∀n ≥ 5, 2ⁿ > n²',
    questionStem:
      'Given 2⁵ = 32 > 25 = 5², which induction pattern proves 2ᵏ⁺¹ > (k + 1)² for all k ≥ 5?',
    truth: 'weak-ok',
    goalNode: {
      id: 'goal',
      title: 'Target: P(k + 1): 2ᵏ⁺¹ > (k + 1)²',
      subtitle: 'Prove for any k ≥ 5',
      role: 'goal',
      x: 235,
      y: 20,
      w: 350,
      h: 52,
    },
    depNodes: [
      {
        id: 'base5',
        title: 'Base: P(5)',
        subtitle: '2⁵ = 32 > 25 (at n=4: 16 = 16)',
        role: 'base',
        x: 36,
        y: 158,
        w: 244,
        h: 56,
      },
      {
        id: 'ih-k',
        title: 'Weak IH: P(k): 2ᵏ > k²',
        subtitle: 'Only immediate predecessor k needed',
        role: 'ih',
        x: 304,
        y: 158,
        w: 236,
        h: 56,
      },
      {
        id: 'alg',
        title: 'Algebra: 2k² > (k + 1)²',
        subtitle: 'Holds ∀k ≥ 5 since k² − 2k − 1 > 0',
        role: 'context',
        x: 564,
        y: 158,
        w: 220,
        h: 56,
      },
    ],
    edges: [
      { from: 'base5', to: 'goal', label: 'starts chain at n=5', kind: 'valid', labelDx: -14, labelDy: -2 },
      { from: 'ih-k', to: 'goal', label: '×2 ⇒ 2ᵏ⁺¹ > 2k²', kind: 'valid', labelDx: 0, labelDy: 6 },
      { from: 'alg', to: 'goal', label: '2k² > (k+1)² (k≥5)', kind: 'valid', labelDx: 16, labelDy: -2 },
    ],
    stepSummaries: [
      'Notice the threshold n ≥ 5 (the inequality fails at n = 2, 3, 4). Predict which proof pattern establishes 2ⁿ > n² for all integers n ≥ 5.',
      'Check Base Case: P(5) holds cleanly (32 > 25). Why start at 5 instead of 4? At k = 4, 2⁴ = 16 = 4², and at k = 3, 8 < 9. Starting at n = 5 puts us strictly above the crossover point.',
      'Check Inductive Step: assume only the Weak Inductive Hypothesis P(k): 2ᵏ > k² for k ≥ 5. Multiply by 2: 2ᵏ⁺¹ > 2k². Because k ≥ 5 ⇒ k² − 2k − 1 ≥ 14 > 0, we have 2k² > (k + 1)².',
      'Sound under Weak Induction! One base case P(5) and one single-step transition P(k) → P(k + 1) suffice.',
    ],
    verdictDetail: 'Weak Induction: single base case P(5) plus single-step P(k) → P(k + 1) using 2k² > (k + 1)².',
  },
  'horses-fallacy': {
    id: 'horses-fallacy',
    shortLabel: '3. All Horses Same Color',
    title: 'Pólya’s Fallacy: "All n Horses Have the Same Color"',
    claim: 'Claimed: ∀n ≥ 1, every set of n horses is monochromatic',
    questionStem:
      'Examine the transition from k horses to k + 1 horses by overlapping two size-k subsets. Is this proof valid?',
    truth: 'flawed',
    goalNode: {
      id: 'goal',
      title: 'Claimed Step: P(k) ⇒ P(k + 1)',
      subtitle: 'Link horse h₁ to hₖ₊₁ via overlap A ∩ B',
      role: 'fault',
      x: 225,
      y: 20,
      w: 370,
      h: 52,
    },
    depNodes: [
      {
        id: 'base1',
        title: 'Base: P(1)',
        subtitle: '1 horse trivially has 1 color ✓',
        role: 'base',
        x: 28,
        y: 158,
        w: 224,
        h: 56,
      },
      {
        id: 'setA',
        title: 'Subset A = {h₁..hₖ}',
        subtitle: 'At k=1: A = {h₁}',
        role: 'context',
        x: 284,
        y: 158,
        w: 218,
        h: 56,
      },
      {
        id: 'overlap',
        title: 'Overlap A ∩ B at k=1',
        subtitle: '{h₁} ∩ {h₂} = ∅ (0 shared horses!)',
        role: 'fault',
        x: 534,
        y: 158,
        w: 258,
        h: 56,
      },
    ],
    edges: [
      { from: 'base1', to: 'goal', label: 'k=1 only', kind: 'valid', labelDx: -14, labelDy: -2 },
      { from: 'setA', to: 'goal', label: 'B = {h₂..hₖ₊₁}', kind: 'unused', labelDx: 0, labelDy: 6 },
      { from: 'overlap', to: 'goal', label: 'A ∩ B = ∅ BROKEN!', kind: 'fault', labelDx: 14, labelDy: -2 },
    ],
    stepSummaries: [
      'The base case P(1) is indisputably true, and for k ≥ 2 two size-k subsets of k + 1 horses truly overlap. Predict whether the full induction proof is sound.',
      'Check Base Case: P(1) holds trivially. Now test the very first inductive step required to leave the base case: k = 1 ⇒ k + 1 = 2 horses {h₁, h₂}.',
      'Fault Found! When k = 1, A = {h₁} and B = {h₂} have intersection A ∩ B = ∅! There is no middle horse to force color(h₁) = color(h₂), so P(1) does NOT imply P(2).',
      'Fallacious Proof! An inductive step that only holds for k ≥ 2 cannot bridge P(1) to P(2); without proving P(2) independently (which is false!), the chain never starts.',
    ],
    verdictDetail: 'Broken Inductive Step at k = 1 → 2: overlap A ∩ B has size k − 1 = 0, severing the chain.',
  },
  'ast-leaf-invariant': {
    id: 'ast-leaf-invariant',
    shortLabel: '4. Full Binary Tree / AST',
    title: 'Full Binary Tree & Expression AST Leaf-Node Invariant',
    claim: '∀ tree T ∈ FullBinTree, Leaves(T) = Internal(T) + 1',
    questionStem:
      'Because trees vary in shape rather than a linear integer n → n+1, which proof strategy establishes this invariant?',
    truth: 'structural',
    goalNode: {
      id: 'goal',
      title: 'Target: P(Node(T_L, T_R))',
      subtitle: 'Show L(Node) = I(Node) + 1',
      role: 'goal',
      x: 235,
      y: 20,
      w: 350,
      h: 52,
    },
    depNodes: [
      {
        id: 'leaf',
        title: 'Base: Leaf(v)',
        subtitle: 'L = 1, I = 0 ⇒ 1 = 0 + 1 ✓',
        role: 'base',
        x: 28,
        y: 158,
        w: 228,
        h: 56,
      },
      {
        id: 'left',
        title: 'Left Subtree IH: P(T_L)',
        subtitle: 'L(T_L) = I(T_L) + 1',
        role: 'ih',
        x: 290,
        y: 158,
        w: 236,
        h: 56,
      },
      {
        id: 'right',
        title: 'Right Subtree IH: P(T_R)',
        subtitle: 'L(T_R) = I(T_R) + 1',
        role: 'ih',
        x: 560,
        y: 158,
        w: 236,
        h: 56,
      },
    ],
    edges: [
      { from: 'leaf', to: 'goal', label: 'base constructor', kind: 'valid', labelDx: -14, labelDy: -2 },
      { from: 'left', to: 'goal', label: 'sub-AST T_L', kind: 'valid', labelDx: 0, labelDy: 6 },
      { from: 'right', to: 'goal', label: 'sub-AST T_R (+1 root)', kind: 'valid', labelDx: 14, labelDy: -2 },
    ],
    stepSummaries: [
      'A Full Binary Tree (or arithmetic expression Abstract Syntax Tree, AST) is defined inductively by constructors Leaf(v) and Node(T_L, T_R). Predict which proof strategy applies cleanly.',
      'Check Base Constructor: every atomic Leaf(v) has 1 leaf and 0 internal nodes, satisfying 1 = 0 + 1 immediately.',
      'Check Inductive Constructor Node(T_L, T_R): assume the Structural IH on both immediate subtrees T_L and T_R. Combining them gives L = L_L + L_R = (I_L + 1) + (I_R + 1) = (I_L + I_R + 1) + 1 = I + 1!',
      'Sound under Structural Induction! Proving P on base constructors and preserving P across recursive constructors covers every finite AST.',
    ],
    verdictDetail: 'Structural Induction: Base constructor Leaf(v) + Inductive constructor Node(T_L, T_R) using subtrees T_L, T_R.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Base Cases',
  '3. Step & Edges',
  '4. Verdict & QED',
] as const;

const CHOICE_LABELS: Record<PredictionChoice, string> = {
  'weak-ok': 'Weak Induction (1 base, k→k+1)',
  'strong-multi': 'Strong Induction (multi-base / prefix)',
  flawed: 'Flawed / Broken Step',
  structural: 'Structural Induction (Tree / Abstract Syntax Tree)',
};

export function InductionProofTreeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('postage-strong');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (!containerRef.current) return;
      if (reducedMotion) {
        gsap.set('.ind-anim-target', { clearProps: 'opacity,transform' });
        return;
      }
      gsap.fromTo(
        '.ind-anim-target',
        { opacity: 0.55, y: 6 },
        { opacity: 1, y: 0, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto', clearProps: 'transform' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showBase = step >= 1;
  const showStepEdges = step >= 2;
  const showVerdict = step >= 3;

  const isFaultPreset = preset.truth === 'flawed';
  const bannerClass = !showVerdict
    ? ''
    : isFaultPreset
    ? 'lab-banner--danger'
    : 'lab-banner--ok';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  const nodeStyle = (node: TreeNodeSpec) => {
    if (node.role === 'goal') {
      if (showVerdict && isFaultPreset) {
        return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', titleColor: 'var(--danger)' };
      }
      if (showVerdict && !isFaultPreset) {
        return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', titleColor: 'var(--ok)' };
      }
      return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', titleColor: 'var(--accent)' };
    }
    if (node.role === 'base' && showBase) {
      return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', titleColor: 'var(--ok)' };
    }
    if (node.role === 'ih' && showStepEdges) {
      return { fill: 'var(--teal-soft)', stroke: 'var(--teal)', titleColor: 'var(--teal)' };
    }
    if (node.role === 'fault' && showStepEdges) {
      return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', titleColor: 'var(--danger)' };
    }
    return { fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)', titleColor: 'var(--text)' };
  };

  const allNodes = [preset.goalNode, ...preset.depNodes];

  return (
    <CustomLab
      title="Interactive Proof-Tree Verifier: Induction Strategy & Soundness Inspector"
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

        {/* Prediction Question Stem directly ABOVE Predict: buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
            background: 'var(--bg-subtle)',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>
            <span className="mono" style={{ color: 'var(--accent)', marginRight: '0.35rem' }}>
              Predict–Observe–Explain (POE) Claim:
            </span>
            <span className="mono" style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>
              {preset.claim}
            </span>
            <div style={{ marginTop: '0.25rem', color: 'var(--text)' }}>{preset.questionStem}</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {(Object.keys(CHOICE_LABELS) as PredictionChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                className={`step-btn ${prediction === choice ? 'active' : ''}`}
                onClick={() => setPrediction(choice)}
              >
                {CHOICE_LABELS[choice]}
              </button>
            ))}
          </div>
        </div>

        {/* Proof Tree SVG */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <svg
            viewBox="0 0 820 236"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Induction proof tree for ${preset.title}`}
          >
            <defs>
              <marker id="ind-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="ind-arr-fault" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="ind-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
              </marker>
            </defs>

            <rect
              x="6"
              y="6"
              width="808"
              height="224"
              rx="10"
              fill="var(--bg-stage)"
              stroke="var(--border)"
              strokeWidth="1.2"
            />

            {/* Dependency Edges */}
            {preset.edges.map((edge) => {
              const src = allNodes.find((n) => n.id === edge.from);
              const dst = allNodes.find((n) => n.id === edge.to);
              if (!src || !dst) return null;

              const x1 = src.x + src.w / 2;
              const y1 = src.y;
              const x2 = dst.x + dst.w / 2 + (x1 < 300 ? -70 : x1 > 520 ? 70 : 0);
              const y2 = dst.y + dst.h + 4;

              const activeEdge =
                edge.kind === 'fault'
                  ? showStepEdges
                  : edge.from.startsWith('base') || edge.from === 'leaf'
                  ? showBase
                  : showStepEdges;

              const stroke = !activeEdge
                ? 'var(--border-strong)'
                : edge.kind === 'fault'
                ? 'var(--danger)'
                : edge.kind === 'unused'
                ? 'var(--text-faint)'
                : 'var(--ok)';

              const markerEnd = !activeEdge
                ? 'url(#ind-arr-muted)'
                : edge.kind === 'fault'
                ? 'url(#ind-arr-fault)'
                : edge.kind === 'unused'
                ? 'url(#ind-arr-muted)'
                : 'url(#ind-arr-ok)';

              const midX = (x1 + x2) / 2 + (edge.labelDx ?? 0);
              const midY = (y1 + y2) / 2 + (edge.labelDy ?? 0);
              const pillW = Math.max(120, edge.label.length * 6.4 + 28);

              return (
                <g key={`${edge.from}-${edge.to}`} className="ind-anim-target">
                  <path
                    d={`M ${x1} ${y1} C ${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}, ${x2} ${y2}`}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={activeEdge && edge.kind !== 'unused' ? 2.1 : 1.4}
                    strokeDasharray={edge.kind === 'unused' || !activeEdge ? '4 3' : undefined}
                    markerEnd={markerEnd}
                  />
                  {activeEdge && (
                    <g>
                      <rect
                        x={midX - pillW / 2}
                        y={midY - 10}
                        width={pillW}
                        height={19}
                        rx={5}
                        fill="var(--bg-elevated)"
                        stroke={stroke}
                        strokeWidth="1.1"
                      />
                      <text
                        x={midX}
                        y={midY + 3}
                        textAnchor="middle"
                        fontSize="9.6"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={edge.kind === 'fault' ? 'var(--danger)' : edge.kind === 'unused' ? 'var(--text-muted)' : 'var(--text)'}
                      >
                        {edge.label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Proof Tree Nodes */}
            {allNodes.map((node) => {
              const st = nodeStyle(node);
              return (
                <g key={node.id} className="ind-anim-target">
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.w}
                    height={node.h}
                    rx={8}
                    fill={st.fill}
                    stroke={st.stroke}
                    strokeWidth="1.7"
                  />
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + 21}
                    textAnchor="middle"
                    fontSize="11.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={st.titleColor}
                  >
                    {node.title}
                  </text>
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + 39}
                    textAnchor="middle"
                    fontSize="9.8"
                    fill="var(--text-secondary)"
                  >
                    {node.subtitle}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && !isFaultPreset && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && isFaultPreset && (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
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
                      : `Your prediction (${CHOICE_LABELS[prediction]}) differed`}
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
