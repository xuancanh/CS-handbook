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

type PresetId = 'div-12' | 'bowtie-div' | 'crdt-semilattice' | 'cyclic-deps';
type PredictionChoice = 'lattice' | 'join-semi' | 'poset-not-lattice' | 'not-poset';

interface HasseNode {
  id: string;
  label: string;
  sub: string;
  cx: number;
  cy: number;
  highlight?: 'pair' | 'lub' | 'conflict' | 'cycle';
}

interface RelationEdge {
  from: string;
  to: string;
  kind: 'cover' | 'transitive' | 'cycle';
  curveDx?: number;
}

interface PosetPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  relationSpec: string;
  questionStem: string;
  truth: PredictionChoice;
  nodes: HasseNode[];
  edges: RelationEdge[];
  ghostMissing?: { label: string; sub: string; cx: number; cy: number };
  pairQueryLabel: string;
  pairResult: string;
  topoOrder: string[] | null;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, PosetPreset> = {
  'div-12': {
    id: 'div-12',
    shortLabel: '1. Divisors D₁₂',
    title: 'Divisibility Poset D₁₂ = ({1, 2, 3, 4, 6, 12}, |)',
    relationSpec: 'a ≤ b iff a divides b (a | b)',
    questionStem:
      'Every pair (a, b) in D₁₂ has Least Upper Bound (LUB = lcm) and Greatest Lower Bound (GLB = gcd) inside D₁₂. Predict the exact order-theoretic structure of (D₁₂, |).',
    truth: 'lattice',
    nodes: [
      { id: '12', label: '12', sub: 'Greatest (⊤)', cx: 410, cy: 40, highlight: 'lub' },
      { id: '4', label: '4', sub: '4 | 12', cx: 245, cy: 104, highlight: 'pair' },
      { id: '6', label: '6', sub: '2|6, 3|6', cx: 575, cy: 104, highlight: 'pair' },
      { id: '2', label: '2', sub: 'gcd(4,6)=2', cx: 245, cy: 168, highlight: 'lub' },
      { id: '3', label: '3', sub: '3 | 6', cx: 575, cy: 168 },
      { id: '1', label: '1', sub: 'Least (⊥)', cx: 410, cy: 230 },
    ],
    edges: [
      { from: '1', to: '2', kind: 'cover' },
      { from: '1', to: '3', kind: 'cover' },
      { from: '2', to: '4', kind: 'cover' },
      { from: '2', to: '6', kind: 'cover' },
      { from: '3', to: '6', kind: 'cover' },
      { from: '4', to: '12', kind: 'cover' },
      { from: '6', to: '12', kind: 'cover' },
      { from: '1', to: '4', kind: 'transitive', curveDx: -120 },
      { from: '1', to: '6', kind: 'transitive', curveDx: 0 },
      { from: '2', to: '12', kind: 'transitive', curveDx: -15 },
    ],
    pairQueryLabel: 'Pair (4, 6)',
    pairResult: 'Join 4 ⊔ 6 = lcm(4, 6) = 12 · Meet 4 ⊓ 6 = gcd(4, 6) = 2',
    topoOrder: ['1', '2', '3', '4', '6', '12'],
    stepSummaries: [
      'Inspect the raw divisibility relation on D₁₂ = {1, 2, 3, 4, 6, 12}, including dashed transitive edges like 1 | 4 and 2 | 12. Commit to a prediction before stepping.',
      'Poset & Hasse Reduction: Divisibility on positive integers is reflexive, antisymmetric, and transitive. Pruning self-loops and transitive shortcuts leaves the 7 upward covering edges.',
      'Topological Sort & Bounds: Kahn’s algorithm yields valid linear extension [1, 2, 3, 4, 6, 12]. For incomparable pair (4, 6), 4 ⊔ 6 = 12 (unique LUB) and 4 ⊓ 6 = 2 (unique GLB).',
      'Full Lattice! Every pair (a, b) ∈ D₁₂ has both a unique Least Upper Bound (LUB = lcm) and Greatest Lower Bound (GLB = gcd) inside D₁₂.',
    ],
    verdictDetail: 'Bounded Lattice with ⊥ = 1, ⊤ = 12, unique Join (lcm), and unique Meet (gcd).',
  },
  'bowtie-div': {
    id: 'bowtie-div',
    shortLabel: '2. Bowtie {2,3,12,18}',
    title: 'Bowtie Sub-Poset ({2, 3, 12, 18}, |)',
    relationSpec: 'a ≤ b iff a divides b (a | b)',
    questionStem:
      'Elements 2 and 3 both divide 12 and 18, while 12 and 18 are incomparable (12 ∤ 18 and 18 ∤ 12). What structure is this?',
    truth: 'poset-not-lattice',
    nodes: [
      { id: '12', label: '12', sub: 'Maximal (not ⊤)', cx: 255, cy: 66, highlight: 'conflict' },
      { id: '18', label: '18', sub: 'Maximal (not ⊤)', cx: 565, cy: 66, highlight: 'conflict' },
      { id: '2', label: '2', sub: 'Minimal (not ⊥)', cx: 255, cy: 196, highlight: 'pair' },
      { id: '3', label: '3', sub: 'Minimal (not ⊥)', cx: 565, cy: 196, highlight: 'pair' },
    ],
    edges: [
      { from: '2', to: '12', kind: 'cover' },
      { from: '2', to: '18', kind: 'cover' },
      { from: '3', to: '12', kind: 'cover' },
      { from: '3', to: '18', kind: 'cover' },
    ],
    pairQueryLabel: 'Pair (2, 3)',
    pairResult: 'Upper bounds of {2, 3} are {12, 18} — incomparable! 2 ⊔ 3 DOES NOT EXIST (6 ∉ set).',
    topoOrder: ['2', '3', '12', '18'],
    stepSummaries: [
      'Inspect ({2, 3, 12, 18}, |). Both 2 and 3 divide both 12 and 18, but notice 6 and 36 are absent from the set. Predict its classification.',
      'Poset & Hasse Reduction: Reflexivity, antisymmetry, and transitivity all hold! All 4 edges are covering edges with no transitive shortcuts.',
      'Topological Sort & Bounds: Linear extension [2, 3, 12, 18] succeeds. However, testing pair (2, 3) reveals TWO incomparable minimal upper bounds {12, 18}—so 2 ⊔ 3 fails uniqueness!',
      'Valid Poset, NOT a Lattice! Failing Least Upper Bound (LUB) for {2, 3} and Greatest Lower Bound (GLB) for {12, 18} makes this bowtie poset non-lattice.',
    ],
    verdictDetail: 'Valid Poset with linear extensions, but fails Lattice axioms: neither 2 ⊔ 3 nor 12 ⊓ 18 exists.',
  },
  'crdt-semilattice': {
    id: 'crdt-semilattice',
    shortLabel: '3. Non-Empty Subsets',
    title: 'Non-Empty Subsets (P({A, B}) \\ {∅}, ⊆)',
    relationSpec: 'X ≤ Y iff X ⊆ Y (Conflict-Free Replicated Data Type, CRDT, merge = ∪)',
    questionStem:
      'Set union X ∪ Y stays inside this collection for all pairs, yet ∅ has been removed. Predict whether this forms a Full Lattice, Join-Semilattice only, or Non-Lattice Poset.',
    truth: 'join-semi',
    nodes: [
      { id: 'AB', label: '{A, B}', sub: 'Greatest (⊤)', cx: 410, cy: 58, highlight: 'lub' },
      { id: 'A', label: '{A}', sub: 'Minimal', cx: 255, cy: 158, highlight: 'pair' },
      { id: 'B', label: '{B}', sub: 'Minimal', cx: 565, cy: 158, highlight: 'pair' },
    ],
    edges: [
      { from: 'A', to: 'AB', kind: 'cover' },
      { from: 'B', to: 'AB', kind: 'cover' },
    ],
    ghostMissing: {
      label: '∅ (Excluded)',
      sub: 'No GLB for {A}, {B}',
      cx: 410,
      cy: 226,
    },
    pairQueryLabel: 'Pair ({A}, {B})',
    pairResult: 'Join {A} ⊔ {B} = {A, B} ✓ · Meet {A} ⊓ {B} undefined (∅ ∉ set) ✗',
    topoOrder: ['{A}', '{B}', '{A, B}'],
    stepSummaries: [
      'Two replicas hold sets {A} and {B}; merging computes set union {A} ∪ {B} = {A, B}. Notice ∅ is NOT in the state space. Predict the structure.',
      'Poset & Hasse Reduction: Subset inclusion ⊆ is reflexive, antisymmetric, and transitive. Two upward covering edges connect {A} and {B} to {A, B}.',
      'Topological Sort & Bounds: Linear extension [{A}, {B}, {A, B}] is valid. Every pair has a unique Join ⊔ = ∪, but {A} and {B} have NO common lower bound in the set!',
      'Join-Semilattice Only! Sufficient for state-based Conflict-Free Replicated Data Types (CRDTs), which only require an Associative, Commutative, Idempotent Join (⊔), not a Meet (⊓).',
    ],
    verdictDetail: 'Join-Semilattice (every pair has unique LUB X ⊔ Y = X ∪ Y), but NOT a full Lattice (missing Meet ⊓).',
  },
  'cyclic-deps': {
    id: 'cyclic-deps',
    shortLabel: '4. Cyclic Deps',
    title: 'Cyclic Package Graph ({A, B, C, D}, →)',
    relationSpec: 'Edges: A → B, B → C, C → A, C → D',
    questionStem:
      'A build tool tests whether these package dependencies form a valid Poset that can be topologically sorted. Predict the outcome.',
    truth: 'not-poset',
    nodes: [
      { id: 'B', label: 'Pkg B', sub: 'in-deg = 1', cx: 260, cy: 56, highlight: 'cycle' },
      { id: 'A', label: 'Pkg A', sub: 'in-deg = 1', cx: 145, cy: 190, highlight: 'cycle' },
      { id: 'C', label: 'Pkg C', sub: 'in-deg = 1', cx: 390, cy: 190, highlight: 'cycle' },
      { id: 'D', label: 'Pkg D', sub: 'in-deg = 1', cx: 640, cy: 190 },
    ],
    edges: [
      { from: 'A', to: 'B', kind: 'cycle' },
      { from: 'B', to: 'C', kind: 'cycle' },
      { from: 'C', to: 'A', kind: 'cycle' },
      { from: 'C', to: 'D', kind: 'cover' },
    ],
    pairQueryLabel: 'Antisymmetry Check',
    pairResult: 'Transitive closure gives A ≤ B ≤ C ≤ A with A ≠ B ≠ C — Antisymmetry VIOLATED!',
    topoOrder: null,
    stepSummaries: [
      'Inspect the 4-package dependency graph: A → B, B → C, C → A, and C → D. Predict whether this relation forms a valid Poset or Lattice.',
      'Poset Check FAILS! Taking the transitive closure yields A ≤ C and C ≤ A even though A ≠ C. Because antisymmetry is violated, no Hasse diagram exists.',
      'Topological Sort Stalls! Every node in {A, B, C, D} starts with in-degree 1, so Kahn’s ready queue is EMPTY from step 0—leaving 4 unsorted nodes as a cycle witness.',
      'Not a Poset (Cyclic)! Circular dependencies collapse into a Strongly Connected Component (SCC) and cannot be linearized without breaking the cycle.',
    ],
    verdictDetail: 'Violates Antisymmetry (cycle A → B → C → A); neither a Poset nor topologically sortable.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Poset & Hasse Check',
  '3. Topo Sort & Bounds',
  '4. Verdict & Summary',
] as const;

const CHOICE_LABELS: Record<PredictionChoice, string> = {
  lattice: 'Full Lattice (Unique ⊔ & ⊓)',
  'join-semi': 'Join-Semilattice Only (⊔ only)',
  'poset-not-lattice': 'Poset, NOT a Lattice',
  'not-poset': 'Not a Poset (Cyclic)',
};

const NODE_W = 128;
const NODE_H = 42;

export function PosetLatticeHasseLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('div-12');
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
        gsap.set('.poset-anim-target', { opacity: 1, scale: 1 });
        return;
      }
      gsap.fromTo(
        '.poset-anim-target',
        { opacity: 0.58, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showPosetCheck = step >= 1;
  const showBoundsAndTopo = step >= 2;
  const showVerdict = step >= 3;

  const isFault = preset.truth === 'not-poset' || preset.truth === 'poset-not-lattice';
  const bannerClass = !showVerdict
    ? ''
    : preset.truth === 'lattice'
    ? 'lab-banner--ok'
    : preset.truth === 'join-semi' || preset.truth === 'poset-not-lattice'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  const nodeColors = (node: HasseNode) => {
    if (showPosetCheck && node.highlight === 'cycle') {
      return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', titleColor: 'var(--danger)' };
    }
    if (showBoundsAndTopo && node.highlight === 'conflict') {
      return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', titleColor: 'var(--warn)' };
    }
    if (showBoundsAndTopo && node.highlight === 'pair') {
      return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', titleColor: 'var(--accent)' };
    }
    if (showBoundsAndTopo && node.highlight === 'lub') {
      return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', titleColor: 'var(--ok)' };
    }
    return { fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)', titleColor: 'var(--text)' };
  };

  return (
    <CustomLab
      title="Interactive Poset, Hasse Diagram & Lattice Verifier"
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
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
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
            gap: '0.42rem',
            background: 'var(--bg-subtle)',
          }}
        >
          <div style={{ fontSize: '0.82rem', color: 'var(--text)' }}>
            <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)', marginRight: '0.4rem' }}>
              POE Question:
            </span>
            <span>{preset.questionStem}</span>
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

        {/* Hasse / Relation Diagram SVG */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.35rem',
              fontSize: '0.77rem',
              gap: '0.4rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.relationSpec}
            </span>
          </div>

          <svg
            viewBox="0 0 820 264"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Order diagram for ${preset.title}`}
          >
            <defs>
              <marker id="poset-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="poset-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="poset-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
              </marker>
            </defs>

            <rect
              x="6"
              y="6"
              width="808"
              height="252"
              rx="10"
              fill="var(--bg-stage)"
              stroke="var(--border)"
              strokeWidth="1.2"
            />

            {/* Edges */}
            {preset.edges.map((edge, idx) => {
              const src = preset.nodes.find((n) => n.id === edge.from);
              const dst = preset.nodes.find((n) => n.id === edge.to);
              if (!src || !dst) return null;

              const isTransitive = edge.kind === 'transitive';
              // Hide transitive shortcuts once Poset & Hasse Reduction (step >= 1) is active
              if (isTransitive && showPosetCheck) return null;

              const isHorizontal = Math.abs(src.cy - dst.cy) < 12;
              let x1 = src.cx;
              let y1 = src.cy - NODE_H / 2;
              let x2 = dst.cx;
              let y2 = dst.cy + NODE_H / 2;

              if (preset.id === 'cyclic-deps') {
                if (isHorizontal) {
                  x1 = src.cx + (dst.cx > src.cx ? NODE_W / 2 : -NODE_W / 2);
                  y1 = src.cy;
                  x2 = dst.cx + (dst.cx > src.cx ? -NODE_W / 2 - 4 : NODE_W / 2 + 4);
                  y2 = dst.cy;
                } else if (dst.cy > src.cy) {
                  y1 = src.cy + NODE_H / 2;
                  y2 = dst.cy - NODE_H / 2 - 4;
                } else {
                  y1 = src.cy - NODE_H / 2;
                  y2 = dst.cy + NODE_H / 2 + 4;
                }
              }

              const isCycleEdge = edge.kind === 'cycle';
              const stroke =
                isCycleEdge && showPosetCheck
                  ? 'var(--danger)'
                  : isTransitive
                  ? 'var(--text-faint)'
                  : preset.truth === 'not-poset'
                  ? 'var(--border-strong)'
                  : 'var(--accent)';

              const showArrow = preset.id === 'cyclic-deps' || !showPosetCheck;
              const markerEnd = !showArrow
                ? undefined
                : isCycleEdge && showPosetCheck
                ? 'url(#poset-arr-danger)'
                : isTransitive
                ? 'url(#poset-arr-muted)'
                : 'url(#poset-arr-accent)';

              const cxCtrl = (x1 + x2) / 2 + (edge.curveDx ?? 0);
              const cyCtrl = (y1 + y2) / 2;
              const d =
                edge.curveDx !== undefined
                  ? `M ${x1} ${y1} Q ${cxCtrl} ${cyCtrl}, ${x2} ${y2}`
                  : `M ${x1} ${y1} L ${x2} ${y2}`;

              return (
                <path
                  key={`${edge.from}-${edge.to}-${idx}`}
                  className="poset-anim-target"
                  d={d}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={isTransitive ? 1.3 : isCycleEdge && showPosetCheck ? 2.4 : 2}
                  strokeDasharray={isTransitive ? '4 4' : undefined}
                  markerEnd={markerEnd}
                />
              );
            })}

            {/* Ghost Missing Node (for Join-Semilattice preset) */}
            {preset.ghostMissing && showBoundsAndTopo && (
              <g className="poset-anim-target">
                <line
                  x1={255}
                  y1={179}
                  x2={358}
                  y2={206}
                  stroke="var(--warn)"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                />
                <line
                  x1={565}
                  y1={179}
                  x2={462}
                  y2={206}
                  stroke="var(--warn)"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                />
                <rect
                  x={preset.ghostMissing.cx - 72}
                  y={preset.ghostMissing.cy - 20}
                  width={144}
                  height={40}
                  rx={8}
                  fill="var(--warn-soft)"
                  stroke="var(--warn)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <text
                  x={preset.ghostMissing.cx}
                  y={preset.ghostMissing.cy - 2}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--warn)"
                >
                  {preset.ghostMissing.label}
                </text>
                <text
                  x={preset.ghostMissing.cx}
                  y={preset.ghostMissing.cy + 13}
                  textAnchor="middle"
                  fontSize="9"
                  fill="var(--text-secondary)"
                >
                  {preset.ghostMissing.sub}
                </text>
              </g>
            )}

            {/* Nodes */}
            {preset.nodes.map((node) => {
              const st = nodeColors(node);
              const x = node.cx - NODE_W / 2;
              const y = node.cy - NODE_H / 2;
              return (
                <g key={node.id} className="poset-anim-target">
                  <rect
                    x={x}
                    y={y}
                    width={NODE_W}
                    height={NODE_H}
                    rx={8}
                    fill={st.fill}
                    stroke={st.stroke}
                    strokeWidth="1.8"
                  />
                  <text
                    x={node.cx}
                    y={node.cy - 2}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={st.titleColor}
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.cx}
                    y={node.cy + 13}
                    textAnchor="middle"
                    fontSize="9.2"
                    fill="var(--text-secondary)"
                  >
                    {node.sub}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Linear Extension & Pair Bound Bar (HTML below SVG — zero overlap) */}
          {showBoundsAndTopo && (
            <div
              className="mono"
              style={{
                marginTop: '0.45rem',
                paddingTop: '0.45rem',
                borderTop: '1px solid var(--border)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '0.5rem',
                fontSize: '0.74rem',
              }}
            >
              <span>
                <strong>Topo Linearization:</strong>{' '}
                {preset.topoOrder ? (
                  <span style={{ color: 'var(--ok)', fontWeight: 700 }}>
                    [{preset.topoOrder.join(' → ')}]
                  </span>
                ) : (
                  <span style={{ color: 'var(--danger)', fontWeight: 700 }}>
                    STALLED (cycle A → B → C → A leaves in-deg &gt; 0)
                  </span>
                )}
              </span>
              <span>
                <strong>{preset.pairQueryLabel}:</strong>{' '}
                <span style={{ color: 'var(--text-secondary)' }}>{preset.pairResult}</span>
              </span>
            </div>
          )}
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && !isFault && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && isFault && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: preset.truth === 'not-poset' ? 'var(--danger)' : 'var(--warn)',
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.77rem',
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
