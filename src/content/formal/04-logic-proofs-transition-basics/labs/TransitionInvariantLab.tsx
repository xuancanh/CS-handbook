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
  ShieldAlert,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'reachability-bug'
  | 'weak-invariant-counter'
  | 'mutex-strengthening'
  | 'inductive-ring-buffer';

type PredictionChoice = 'holds-directly' | 'needs-strengthening' | 'reachable-bug';

interface GraphNode {
  id: string;
  label: string;
  sublabel: string;
  cx: number;
  cy: number;
  zone: 'reachable' | 'cti';
  isInit?: boolean;
  isFault?: boolean;
  isCtiStart?: boolean;
}

interface GraphEdge {
  from: string;
  to: string;
  label: string;
  labelX: number;
  labelY: number;
  path: string;
  zone: 'reachable' | 'cti';
  isFaultEdge?: boolean;
  dashed?: boolean;
}

interface LabPreset {
  id: PresetId;
  title: string;
  shortLabel: string;
  initFormula: string;
  nextFormula: string;
  safetyFormula: string;
  strengthenedFormula?: string;
  questionStem: string;
  truth: PredictionChoice;
  supportsStrengthenToggle: boolean;
  nodes: GraphNode[];
  edges: GraphEdge[];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'reachability-bug': {
    id: 'reachability-bug',
    title: 'Non-Atomic Check-Then-Set Lock',
    shortLabel: '1. Reachable Bug (Counterexample)',
    initFormula: 'Init: pc0="idle" /\\ pc1="idle" /\\ lock=0',
    nextFormula: 'Next: Check(lock==0) -> try; Enter -> CS, lock\':=1',
    safetyFormula: 'P: !(pc0=="CS" /\\ pc1=="CS")',
    questionStem:
      'Both threads check lock == 0 while in "try" before setting lock = 1 on entry to Critical Section (CS). What happens when we check P: !(pc0=="CS" /\\ pc1=="CS")?',
    truth: 'reachable-bug',
    supportsStrengthenToggle: false,
    nodes: [
      {
        id: 's0',
        label: 's0: (idle, idle)',
        sublabel: 'lock = 0',
        cx: 84,
        cy: 158,
        zone: 'reachable',
        isInit: true,
      },
      {
        id: 's1',
        label: 's1: (try, idle)',
        sublabel: 'lock = 0',
        cx: 250,
        cy: 112,
        zone: 'reachable',
      },
      {
        id: 's2',
        label: 's2: (try, try)',
        sublabel: 'lock = 0',
        cx: 430,
        cy: 112,
        zone: 'reachable',
      },
      {
        id: 's3',
        label: 's3: (CS, idle)',
        sublabel: 'lock = 1 (safe)',
        cx: 250,
        cy: 204,
        zone: 'reachable',
      },
      {
        id: 's4',
        label: 's4: (CS, CS)',
        sublabel: 'VIOLATES P!',
        cx: 430,
        cy: 204,
        zone: 'reachable',
        isFault: true,
      },
    ],
    edges: [
      {
        from: 's0',
        to: 's1',
        label: 'T0_chk',
        labelX: 167,
        labelY: 112,
        path: 'M 142 146 L 190 118',
        zone: 'reachable',
      },
      {
        from: 's1',
        to: 's2',
        label: 'T1_chk',
        labelX: 340,
        labelY: 98,
        path: 'M 308 112 L 368 112',
        zone: 'reachable',
      },
      {
        from: 's1',
        to: 's3',
        label: 'T0_ent',
        labelX: 250,
        labelY: 160,
        path: 'M 250 133 L 250 179',
        zone: 'reachable',
        dashed: true,
      },
      {
        from: 's2',
        to: 's4',
        label: 'T0+T1_ent',
        labelX: 430,
        labelY: 160,
        path: 'M 430 133 L 430 179',
        zone: 'reachable',
        isFaultEdge: true,
      },
    ],
    stepSummaries: [
      'Inspect initial state s0 = (idle, idle, lock=0). Before expanding the transition graph, predict whether P holds directly, needs strengthening, or fails on a reachable trace.',
      'Breadth-First Search (BFS) expands reachable states from s0: T0 checks lock==0 (s1), then T1 ALSO checks lock==0 before T0 updates lock (s2).',
      'Evaluating P = !(pc0=="CS" /\\ pc1=="CS") across reachable states hits s4 = (CS, CS), where both threads entered the Critical Section.',
      'Counterexample Trace Found: s0 -> s1 -> s2 -> s4 proves P is FALSE on reachable executions. No strengthening can save a broken protocol.',
    ],
    verdictDetail: 'Reachable Counterexample: s0 -> s1 -> s2 -> s4 falsifies P in 3 transitions.',
  },
  'weak-invariant-counter': {
    id: 'weak-invariant-counter',
    title: 'Accumulator (x, y): Non-Inductive Property',
    shortLabel: '2. Needs Strengthening (Arithmetic)',
    initFormula: 'Init: x = 0 /\\ y = 0',
    nextFormula: 'Next: x\' = x + 1 /\\ y\' = y + x',
    safetyFormula: 'P: y >= 0',
    strengthenedFormula: 'I: (x >= 0) /\\ (y >= 0)',
    questionStem:
      'Starting from (0, 0), every step executes x\' = x + 1 and y\' = y + x. Is safety property P (y >= 0) violated, directly inductive, or true yet needing strengthening?',
    truth: 'needs-strengthening',
    supportsStrengthenToggle: true,
    nodes: [
      {
        id: 's0',
        label: 's0: (0, 0)',
        sublabel: 'y = 0 >= 0',
        cx: 94,
        cy: 158,
        zone: 'reachable',
        isInit: true,
      },
      {
        id: 's1',
        label: 's1: (1, 0)',
        sublabel: 'y = 0 >= 0',
        cx: 256,
        cy: 158,
        zone: 'reachable',
      },
      {
        id: 's2',
        label: 's2: (2, 1)',
        sublabel: 'y = 1 >= 0',
        cx: 418,
        cy: 158,
        zone: 'reachable',
      },
      {
        id: 'u0',
        label: 'u0: (-1, 0)',
        sublabel: 'in P, NOT reachable!',
        cx: 590,
        cy: 118,
        zone: 'cti',
        isCtiStart: true,
      },
      {
        id: 'u1',
        label: 'u1: (0, -1)',
        sublabel: 'y = -1 (breaks P!)',
        cx: 718,
        cy: 196,
        zone: 'cti',
        isFault: true,
      },
    ],
    edges: [
      {
        from: 's0',
        to: 's1',
        label: 'Step',
        labelX: 175,
        labelY: 142,
        path: 'M 154 158 L 192 158',
        zone: 'reachable',
      },
      {
        from: 's1',
        to: 's2',
        label: 'Step',
        labelX: 337,
        labelY: 142,
        path: 'M 316 158 L 354 158',
        zone: 'reachable',
      },
      {
        from: 'u0',
        to: 'u1',
        label: 'Step (CTI)',
        labelX: 686,
        labelY: 142,
        path: 'M 624 140 L 686 174',
        zone: 'cti',
        isFaultEdge: true,
      },
    ],
    stepSummaries: [
      'Inspect Init s0 = (0, 0). Notice P only constrains y >= 0 and says nothing about x! Predict whether P is directly inductive, needs strengthening, or has a reachable bug.',
      'Reachable states s0(0,0) -> s1(1,0) -> s2(2,1) -> ... always satisfy P (y >= 0), because x stays non-negative along every trace from s0.',
      '1-Step Induction Check tests ALL states satisfying P—even unreachable ones! Unreachable state u0 = (-1, 0) satisfies P, yet steps to u1 = (0, -1), creating a Counterexample to Induction (CTI).',
      'Toggle "Strengthened I" above! Adding x >= 0 to form I = (x >= 0 /\\ y >= 0) excludes u0, proves I /\\ Next => I\', and yields I => P.',
    ],
    verdictDetail: 'P is true on all reachable states, but NOT 1-step inductive (CTI: u0(-1,0) -> u1(0,-1)). Strengthen to I = (x>=0 /\\ y>=0).',
  },
  'mutex-strengthening': {
    id: 'mutex-strengthening',
    title: 'Atomic Compare-and-Swap (CAS) Mutex',
    shortLabel: '3. Needs Strengthening (Mutex)',
    initFormula: 'Init: pc0="idle" /\\ pc1="idle" /\\ lock=0',
    nextFormula: 'Next: CAS(lock,0,1) -> CS; Release -> idle, lock\':=0',
    safetyFormula: 'P: !(pc0=="CS" /\\ pc1=="CS")',
    strengthenedFormula: 'I: P /\\ ((pc0=="CS" \\/ pc1=="CS") => lock==1)',
    questionStem:
      'An atomic Compare-and-Swap (CAS) mutex enforces single-thread lock acquisition. Is safety property P = !(pc0=="CS" /\\ pc1=="CS") directly inductive, or does 1-step induction require strengthening?',
    truth: 'needs-strengthening',
    supportsStrengthenToggle: true,
    nodes: [
      {
        id: 's0',
        label: 's0: (idle, idle)',
        sublabel: 'lock = 0',
        cx: 96,
        cy: 158,
        zone: 'reachable',
        isInit: true,
      },
      {
        id: 's1',
        label: 's1: (CS, idle)',
        sublabel: 'lock = 1 (safe)',
        cx: 320,
        cy: 112,
        zone: 'reachable',
      },
      {
        id: 's2',
        label: 's2: (idle, CS)',
        sublabel: 'lock = 1 (safe)',
        cx: 320,
        cy: 204,
        zone: 'reachable',
      },
      {
        id: 'u0',
        label: 'u0: (CS, idle)',
        sublabel: 'lock = 0 (unreach!)',
        cx: 590,
        cy: 118,
        zone: 'cti',
        isCtiStart: true,
      },
      {
        id: 'u1',
        label: 'u1: (CS, CS)',
        sublabel: 'lock = 1 (breaks P!)',
        cx: 718,
        cy: 196,
        zone: 'cti',
        isFault: true,
      },
    ],
    edges: [
      {
        from: 's0',
        to: 's1',
        label: 'T0_CAS',
        labelX: 208,
        labelY: 118,
        path: 'M 154 144 L 258 116',
        zone: 'reachable',
      },
      {
        from: 's0',
        to: 's2',
        label: 'T1_CAS',
        labelX: 208,
        labelY: 204,
        path: 'M 154 172 L 258 200',
        zone: 'reachable',
      },
      {
        from: 'u0',
        to: 'u1',
        label: 'T1_CAS (CTI)',
        labelX: 696,
        labelY: 146,
        path: 'M 624 140 L 686 174',
        zone: 'cti',
        isFaultEdge: true,
      },
    ],
    stepSummaries: [
      'Inspect Init s0 = (idle, idle, lock=0). Atomic CAS prevents simultaneous entry. Predict whether P alone passes 1-step induction or needs an ownership invariant.',
      'Reachable states from s0 are only {s0, s1, s2}: whoever enters CS atomically sets lock = 1, blocking the rival thread.',
      'Direct 1-step induction fails! Why? Unreachable state u0 = (CS, idle, lock=0) satisfies P, yet lets T1 execute CAS(lock,0,1) into u1 = (CS, CS)!',
      'Toggle "Strengthened I" above! Conjoining lock ownership ((CS_0 \\/ CS_1) => lock == 1) eliminates u0 and completes the inductive proof.',
    ],
    verdictDetail: 'P holds on {s0, s1, s2} but fails 1-step induction at CTI u0(CS, idle, lock=0). Strengthen with lock-ownership invariant.',
  },
  'inductive-ring-buffer': {
    id: 'inductive-ring-buffer',
    title: 'Guarded Ring Buffer Capacity (CAP = 2)',
    shortLabel: '4. Directly Inductive (No CTI)',
    initFormula: 'Init: cnt = 0',
    nextFormula: 'Next: (cnt < 2 /\\ cnt\'=cnt+1) \\/ (cnt > 0 /\\ cnt\'=cnt-1)',
    safetyFormula: 'P: 0 <= cnt <= 2',
    questionStem:
      'Enq is guarded by (cnt < 2) and Deq by (cnt > 0). Starting from cnt = 0, does P = (0 <= cnt <= 2) hold directly by 1-step induction without strengthening?',
    truth: 'holds-directly',
    supportsStrengthenToggle: false,
    nodes: [
      {
        id: 's0',
        label: 's0: cnt = 0',
        sublabel: 'empty (in P)',
        cx: 94,
        cy: 158,
        zone: 'reachable',
        isInit: true,
      },
      {
        id: 's1',
        label: 's1: cnt = 1',
        sublabel: 'half-full (in P)',
        cx: 256,
        cy: 158,
        zone: 'reachable',
      },
      {
        id: 's2',
        label: 's2: cnt = 2',
        sublabel: 'full (in P)',
        cx: 418,
        cy: 158,
        zone: 'reachable',
      },
    ],
    edges: [
      {
        from: 's0',
        to: 's1',
        label: 'Enq',
        labelX: 175,
        labelY: 132,
        path: 'M 152 148 Q 175 136 196 148',
        zone: 'reachable',
      },
      {
        from: 's1',
        to: 's0',
        label: 'Deq',
        labelX: 175,
        labelY: 192,
        path: 'M 196 168 Q 175 180 152 168',
        zone: 'reachable',
        dashed: true,
      },
      {
        from: 's1',
        to: 's2',
        label: 'Enq',
        labelX: 337,
        labelY: 132,
        path: 'M 314 148 Q 337 136 358 148',
        zone: 'reachable',
      },
      {
        from: 's2',
        to: 's1',
        label: 'Deq',
        labelX: 337,
        labelY: 192,
        path: 'M 358 168 Q 337 180 314 168',
        zone: 'reachable',
        dashed: true,
      },
    ],
    stepSummaries: [
      'Inspect Init s0 = (cnt=0) and safety property P = (0 <= cnt <= 2). Predict if P itself is already inductive under guarded Enq and Deq.',
      'Reachable states {cnt=0, cnt=1, cnt=2} match the exact set of states satisfying P! Every state in P is reachable.',
      '1-Step Induction Check tests every state in P: for cnt in {0,1}, Enq yields {1,2} in P; for cnt in {1,2}, Deq yields {0,1} in P. Zero CTIs exist!',
      'Directly Inductive! Because P characterizes the exact reachable state space and guards block overflow/underflow, P itself is an inductive invariant.',
    ],
    verdictDetail: 'P = (0 <= cnt <= 2) is directly inductive: Init => P and P /\\ Next => P\' with zero CTIs.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Reachability (BFS)',
  '3. Induction & CTI Check',
  '4. Proof / Trace Verdict',
] as const;

export function TransitionInvariantLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('reachability-bug');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [useStrengthened, setUseStrengthened] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setUseStrengthened(false);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ti-anim-target',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, useStrengthened, reducedMotion] }
  );

  const showReachable = step >= 1;
  const showInductionCheck = step >= 2;
  const showVerdict = step >= 3;

  const isStrengthenedActive =
    preset.supportsStrengthenToggle && useStrengthened && showInductionCheck;

  const effectiveStatus: 'ok' | 'warn' | 'danger' = !showVerdict
    ? 'warn'
    : preset.truth === 'holds-directly' || isStrengthenedActive
    ? 'ok'
    : preset.truth === 'needs-strengthening'
    ? 'warn'
    : 'danger';

  const bannerClass = !showVerdict
    ? ''
    : effectiveStatus === 'ok'
    ? 'lab-banner--ok'
    : effectiveStatus === 'warn'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const choiceLabel: Record<PredictionChoice, string> = {
    'holds-directly': 'Directly Inductive (Holds)',
    'needs-strengthening': 'True, Needs Strengthening (CTI)',
    'reachable-bug': 'Reachable Counterexample (Bug)',
  };

  const predictionMatched = prediction !== null && prediction === preset.truth;

  return (
    <CustomLab
      title="Transition Reachability, Counterexamples & Inductive Strengthening"
      badge="State-Space Explorer · Predict-Observe-Explain (POE)"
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
              setUseStrengthened(false);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Scenario Presets + Optional Strengthening Toggle */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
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

          {preset.supportsStrengthenToggle && (
            <div className="prim-controls">
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Candidate:
              </span>
              <button
                type="button"
                className={`step-btn ${!useStrengthened ? 'active' : ''}`}
                onClick={() => setUseStrengthened(false)}
              >
                Check P Alone
              </button>
              <button
                type="button"
                className={`step-btn ${useStrengthened ? 'active' : ''}`}
                onClick={() => setUseStrengthened(true)}
              >
                Strengthened I
              </button>
            </div>
          )}
        </div>

        {/* Step Navigation */}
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
        <div className="panel-box" style={{ padding: '0.55rem 0.8rem', background: 'var(--bg-subtle)' }}>
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.4rem' }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.74rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {(['holds-directly', 'needs-strengthening', 'reachable-bug'] as PredictionChoice[]).map(
              (choice) => (
                <button
                  key={choice}
                  type="button"
                  className={`step-btn ${prediction === choice ? 'active' : ''}`}
                  onClick={() => setPrediction(choice)}
                >
                  {choiceLabel[choice]}
                </button>
              )
            )}
          </div>
        </div>

        {/* Formal Spec + State Graph SVG */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '0.35rem',
              marginBottom: '0.35rem',
              fontSize: '0.74rem',
            }}
          >
            <code style={{ color: 'var(--accent)', fontWeight: 600 }}>{preset.initFormula}</code>
            <code style={{ color: 'var(--text-secondary)' }}>{preset.nextFormula}</code>
            <code
              style={{
                color: isStrengthenedActive ? 'var(--ok)' : 'var(--purple)',
                fontWeight: 700,
              }}
            >
              {isStrengthenedActive && preset.strengthenedFormula
                ? preset.strengthenedFormula
                : preset.safetyFormula}
            </code>
          </div>

          <svg
            viewBox="0 0 820 256"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Transition graph and inductive invariant check for ${preset.title}`}
          >
            <defs>
              <marker id="ti-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="ti-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="ti-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="ti-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-faint)" />
              </marker>
            </defs>

            <rect
              x="10"
              y="8"
              width="800"
              height="240"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text x="24" y="29" fontSize="11.5" fontWeight="700" fill="var(--text)">
              {preset.title}
            </text>
            <text x="796" y="29" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {step === 0
                ? 'Step 0: Initial State S0 Only'
                : step === 1
                ? 'Step 1: Reachable Transitions Expanded'
                : step === 2
                ? 'Step 2: 1-Step Induction & CTI Evaluation'
                : 'Step 3: Proof / Counterexample Verdict'}
            </text>

            {/* Left Zone: Reachable States from S0 */}
            <rect
              x="20"
              y="44"
              width="480"
              height="194"
              rx="8"
              fill="var(--bg-subtle)"
              stroke="var(--border)"
              strokeWidth="1.2"
            />
            <text x="32" y="62" fontSize="10.2" fontWeight="700" fill="var(--accent)">
              Reachable State Space (BFS from S0)
            </text>

            {/* Right Zone: Unreachable P-States / 1-Step Induction Check */}
            <rect
              x="514"
              y="44"
              width="284"
              height="194"
              rx="8"
              fill="var(--bg-subtle)"
              stroke={
                showInductionCheck && preset.truth === 'needs-strengthening' && !isStrengthenedActive
                  ? 'var(--warn-border)'
                  : 'var(--border)'
              }
              strokeWidth="1.2"
              strokeDasharray="5 3"
            />
            <text x="526" y="62" fontSize="10.2" fontWeight="700" fill="var(--purple)">
              1-Step Induction Test (Arbitrary State in {isStrengthenedActive ? 'I' : 'P'})
            </text>

            {/* Render Edges */}
            {preset.edges.map((edge, idx) => {
              if (edge.zone === 'reachable' && !showReachable) return null;
              if (edge.zone === 'cti' && !showInductionCheck) return null;

              const ctiEliminated = edge.zone === 'cti' && isStrengthenedActive;
              const isDanger = edge.isFaultEdge && showInductionCheck && !ctiEliminated;
              const strokeColor = ctiEliminated
                ? 'var(--text-faint)'
                : isDanger
                ? edge.zone === 'cti'
                  ? 'var(--warn)'
                  : 'var(--danger)'
                : edge.dashed
                ? 'var(--text-faint)'
                : 'var(--accent)';
              const marker = ctiEliminated
                ? 'url(#ti-arr-muted)'
                : isDanger
                ? edge.zone === 'cti'
                  ? 'url(#ti-arr-warn)'
                  : 'url(#ti-arr-danger)'
                : edge.dashed
                ? 'url(#ti-arr-muted)'
                : 'url(#ti-arr)';

              const pillW = Math.max(44, edge.label.length * 5.8 + 10);
              return (
                <g
                  key={`edge-${idx}`}
                  className="ti-anim-target"
                  style={{ opacity: ctiEliminated ? 0.32 : 1 }}
                >
                  <path
                    d={edge.path}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={isDanger ? 2.2 : 1.7}
                    strokeDasharray={edge.dashed || ctiEliminated ? '4 3' : undefined}
                    markerEnd={marker}
                  />
                  <rect
                    x={edge.labelX - pillW / 2}
                    y={edge.labelY - 10}
                    width={pillW}
                    height="14"
                    rx="3"
                    fill="var(--bg-elevated)"
                  />
                  <text
                    x={edge.labelX}
                    y={edge.labelY}
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={isDanger ? (edge.zone === 'cti' ? 'var(--warn)' : 'var(--danger)') : 'var(--text-muted)'}
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}

            {/* Render Nodes */}
            {preset.nodes.map((node) => {
              if (node.zone === 'reachable' && !node.isInit && !showReachable) return null;
              if (node.zone === 'cti' && !showInductionCheck) return null;

              const boxW = node.zone === 'cti' ? 116 : 112;
              const boxH = 42;
              const x = node.cx - boxW / 2;
              const y = node.cy - boxH / 2;
              const ctiEliminated = node.zone === 'cti' && isStrengthenedActive;

              let fill = 'var(--accent-soft)';
              let stroke = 'var(--accent)';
              let subFill = 'var(--text-muted)';

              if (node.isInit) {
                fill = 'var(--ok-soft)';
                stroke = 'var(--ok)';
                subFill = 'var(--ok)';
              } else if (node.isFault && showInductionCheck && node.zone === 'reachable') {
                fill = 'var(--danger-soft)';
                stroke = 'var(--danger)';
                subFill = 'var(--danger)';
              } else if (node.zone === 'cti') {
                fill = ctiEliminated
                  ? 'var(--bg-elevated)'
                  : node.isFault
                  ? 'var(--danger-soft)'
                  : 'var(--warn-soft)';
                stroke = ctiEliminated
                  ? 'var(--border-strong)'
                  : node.isFault
                  ? 'var(--danger)'
                  : 'var(--warn)';
                subFill = ctiEliminated
                  ? 'var(--text-faint)'
                  : node.isFault
                  ? 'var(--danger)'
                  : 'var(--warn)';
              } else if (showInductionCheck && preset.truth === 'holds-directly') {
                fill = 'var(--ok-soft)';
                stroke = 'var(--ok)';
                subFill = 'var(--ok)';
              }

              return (
                <g
                  key={node.id}
                  className="ti-anim-target"
                  style={{ opacity: ctiEliminated ? 0.35 : 1 }}
                >
                  <rect
                    x={x}
                    y={y}
                    width={boxW}
                    height={boxH}
                    rx="8"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={node.isFault || node.isInit ? 2 : 1.5}
                    strokeDasharray={ctiEliminated ? '4 3' : undefined}
                  />
                  <text
                    x={node.cx}
                    y={node.cy - 3}
                    textAnchor="middle"
                    fontSize="10.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.cx}
                    y={node.cy + 12}
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight="600"
                    fontFamily="var(--font-mono)"
                    fill={subFill}
                  >
                    {ctiEliminated && node.isCtiStart ? 'Excluded by I!' : node.sublabel}
                  </text>
                </g>
              );
            })}

            {/* Right Zone informational callout when no CTI nodes exist or Step < 2 */}
            {(!showInductionCheck ||
              preset.truth === 'reachable-bug' ||
              preset.truth === 'holds-directly') && (
              <g>
                <rect
                  x="532"
                  y="96"
                  width="248"
                  height="98"
                  rx="8"
                  fill="var(--bg-elevated)"
                  stroke={
                    showInductionCheck && preset.truth === 'holds-directly'
                      ? 'var(--ok-border)'
                      : showInductionCheck && preset.truth === 'reachable-bug'
                      ? 'var(--danger-border)'
                      : 'var(--border)'
                  }
                />
                <text
                  x="656"
                  y="124"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fill={
                    showInductionCheck && preset.truth === 'holds-directly'
                      ? 'var(--ok)'
                      : showInductionCheck && preset.truth === 'reachable-bug'
                      ? 'var(--danger)'
                      : 'var(--text-muted)'
                  }
                >
                  {!showInductionCheck
                    ? 'Step 2 evaluates P & Next -> P\''
                    : preset.truth === 'holds-directly'
                    ? 'Zero Counterexamples to Induction!'
                    : 'Safety Already Fails Reachability'}
                </text>
                <text x="656" y="146" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
                  {!showInductionCheck
                    ? 'Advance to Step 2 to test inductive closure'
                    : preset.truth === 'holds-directly'
                    ? 'Every state in P transitions strictly inside P.'
                    : 's0 -> s1 -> s2 -> s4 reaches a bad state.'}
                </text>
                <text x="656" y="164" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
                  {!showInductionCheck
                    ? 'across all states satisfying P.'
                    : preset.truth === 'holds-directly'
                    ? 'No auxiliary invariant strengthening needed.'
                    : 'Fix the transition guard before proving!'}
                </text>
              </g>
            )}

            {/* Strengthened overlay note for Presets 2 & 3 when strengthened */}
            {isStrengthenedActive && (
              <g>
                <rect
                  x="530"
                  y="74"
                  width="252"
                  height="20"
                  rx="4"
                  fill="var(--ok-soft)"
                  stroke="var(--ok-border)"
                />
                <text
                  x="656"
                  y="88"
                  textAnchor="middle"
                  fontSize="9.2"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--ok)"
                >
                  I rejects u0 -&gt; 1-step induction PASSES!
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && effectiveStatus === 'ok' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && effectiveStatus === 'warn' && (
                <ShieldAlert size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && effectiveStatus === 'danger' && (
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
                      : `Your prediction (${choiceLabel[prediction]}) differed`}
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
