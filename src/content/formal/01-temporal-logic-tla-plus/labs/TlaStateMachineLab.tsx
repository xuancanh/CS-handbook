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

type PresetId = 'mutex-race' | 'starvation-no-fair' | 'wf-vs-sf' | 'stutter-refinement';
type PredictionChoice = 'passes' | 'safety-fail' | 'liveness-fail';

interface LabNode {
  id: string;
  label: string;
  sublabel: string;
  cx: number;
  cy: number;
  isInit?: boolean;
  isFault?: boolean;
  isGoal?: boolean;
  inLasso?: boolean;
}

interface LabEdge {
  from: string;
  to: string;
  label: string;
  labelX: number;
  labelY: number;
  path: string;
  inLasso?: boolean;
  dashed?: boolean;
  isStutter?: boolean;
}

interface TlaPreset {
  id: PresetId;
  title: string;
  shortLabel: string;
  specFormula: string;
  propertyFormula: string;
  questionStem: string;
  truth: PredictionChoice;
  nodes: LabNode[];
  edges: LabEdge[];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, TlaPreset> = {
  'mutex-race': {
    id: 'mutex-race',
    title: 'Non-Atomic Check-Then-Set Mutex',
    shortLabel: '1. Mutex Race (Safety)',
    specFormula: 'Spec == Init /\\ [][CheckFree \\/ EnterCS \\/ ExitCS]_vars',
    propertyFormula: 'INVARIANT MutualExclusion == ~(pc[0] = "cs" /\\ pc[1] = "cs")',
    questionStem:
      'Both processes check flag = 0 while in "try" before setting flag = 1. What will the TLA+ Model Checker (TLC) report for MutualExclusion?',
    truth: 'safety-fail',
    nodes: [
      { id: 's0', label: 's0: (idle, idle)', sublabel: 'flag = 0', cx: 100, cy: 148, isInit: true },
      { id: 's1', label: 's1: (try, idle)', sublabel: 'flag = 0', cx: 295, cy: 104 },
      { id: 's2', label: 's2: (try, try)', sublabel: 'flag = 0', cx: 495, cy: 104 },
      { id: 's3', label: 's3: (cs, idle)', sublabel: 'flag = 1', cx: 495, cy: 194, isGoal: true },
      { id: 's4', label: 's4: (cs, cs)', sublabel: 'VIOLATION!', cx: 705, cy: 148, isFault: true },
    ],
    edges: [
      {
        from: 's0',
        to: 's1',
        label: 'P0_Check',
        labelX: 176,
        labelY: 98,
        path: 'M 170 138 L 222 114',
      },
      {
        from: 's1',
        to: 's2',
        label: 'P1_Check',
        labelX: 395,
        labelY: 66,
        path: 'M 366 104 L 422 104',
      },
      {
        from: 's1',
        to: 's3',
        label: 'P0_Enter',
        labelX: 378,
        labelY: 164,
        path: 'M 345 127 L 430 182',
        dashed: true,
      },
      {
        from: 's2',
        to: 's4',
        label: 'P0+P1 Enter',
        labelX: 618,
        labelY: 98,
        path: 'M 566 114 L 634 138',
      },
    ],
    stepSummaries: [
      'Inspect Init s0: (idle, idle) with flag = 0. Each process reads flag = 0 in "try" before setting flag = 1 on transition to "cs". Predict TLC’s result.',
      'Breadth-First Search (BFS) expands reachable states level by level: from s1 (try, idle), P1 can ALSO pass CheckFree and reach s2 (try, try) while flag is still 0.',
      'Invariant check evaluates ~(pc[0]="cs" /\\ pc[1]="cs") at every newly discovered state. At depth 3, state s4 = (cs, cs) falsifies MutualExclusion!',
      'Safety Violation found in a finite 4-state prefix: s0 -> s1 -> s2 -> s4. TLC halts BFS immediately and prints this minimal counterexample trace.',
    ],
    verdictDetail: 'Finite Counterexample Prefix: s0 -> s1 -> s2 -> s4 violates []~(cs_0 /\\ cs_1)',
  },
  'starvation-no-fair': {
    id: 'starvation-no-fair',
    title: 'Atomic Lock Without Fairness (Stuttering & Starvation)',
    shortLabel: '2. No Fairness (Liveness)',
    specFormula: 'Spec == Init /\\ [][Next]_vars  (NO WF/SF)',
    propertyFormula: 'PROPERTY NoStarve == (pc[0] = "try") ~> (pc[0] = "cs")',
    questionStem:
      'An atomic Compare-and-Swap (CAS) lock preserves MutualExclusion, yet Spec omits Weak Fairness (WF) and Strong Fairness (SF). Does NoStarve hold?',
    truth: 'liveness-fail',
    nodes: [
      { id: 's0', label: 's0: (idle, idle)', sublabel: 'lock = free', cx: 105, cy: 148, isInit: true },
      {
        id: 's1',
        label: 's1: (try, idle)',
        sublabel: 'lock = free',
        cx: 315,
        cy: 148,
        inLasso: true,
        isFault: true,
      },
      {
        id: 's2',
        label: 's2: (try, cs)',
        sublabel: 'lock = P1',
        cx: 525,
        cy: 102,
        inLasso: true,
      },
      { id: 's3', label: 's3: (cs, idle)', sublabel: 'lock = P0', cx: 705, cy: 186, isGoal: true },
    ],
    edges: [
      {
        from: 's0',
        to: 's1',
        label: 'P0_Req',
        labelX: 210,
        labelY: 114,
        path: 'M 176 148 L 242 148',
      },
      {
        from: 's1',
        to: 's1',
        label: 'Stutter (vars\'=vars)',
        labelX: 315,
        labelY: 62,
        path: 'M 290 124 C 272 78, 358 78, 340 124',
        inLasso: true,
        isStutter: true,
      },
      {
        from: 's1',
        to: 's2',
        label: 'P1_Enter',
        labelX: 408,
        labelY: 96,
        path: 'M 384 134 L 456 112',
        inLasso: true,
      },
      {
        from: 's2',
        to: 's1',
        label: 'P1_Exit',
        labelX: 454,
        labelY: 158,
        path: 'M 470 126 Q 430 156 386 154',
        inLasso: true,
      },
      {
        from: 's1',
        to: 's3',
        label: 'P0_Enter (skipped)',
        labelX: 515,
        labelY: 204,
        path: 'M 384 164 L 634 188',
        dashed: true,
      },
    ],
    stepSummaries: [
      'Process P0 requests the lock (s0 -> s1). Because the lock uses an atomic CAS, s3 and (cs, cs) never collide—Safety holds. Now predict NoStarve without fairness.',
      'In TLA+, [Next]_vars explicitly permits stuttering steps (vars\' = vars) at every state, and P1 can also repeatedly grab the free lock in s1 -> s2 -> s1.',
      'TLC runs Strongly Connected Component (SCC) liveness checking on the reachable state graph: both the self-loop at s1 and cycle s1 <-> s2 satisfy Spec while keeping pc[0] = "try" forever!',
      'Liveness Violation (Infinite Lasso): s0 -> (s1)* or s0 -> (s1 -> s2)* violates P0_try ~> P0_cs. Finite prefixes cannot refute liveness—only an infinite loop can.',
    ],
    verdictDetail: 'Lasso Counterexample: s0 -> s1 -> s1 (stutter) OR s0 -> (s1 -> s2)^omega',
  },
  'wf-vs-sf': {
    id: 'wf-vs-sf',
    title: 'Contended Lock: Weak Fairness (WF) vs. Strong Fairness (SF)',
    shortLabel: '3. WF Fails Contention (SF Needed)',
    specFormula: 'Spec == Init /\\ [][Next]_vars /\\ WF_vars(P0_Enter)',
    propertyFormula: 'PROPERTY NoStarve == (pc[0] = "try") ~> (pc[0] = "cs")',
    questionStem:
      'Spec adds ONLY Weak Fairness WF_vars(P0_Enter), while P1 can rapidly exit and re-acquire the lock. Does WF guarantee P0 enters "cs"?',
    truth: 'liveness-fail',
    nodes: [
      {
        id: 's0',
        label: 's0: (try, idle)',
        sublabel: 'lock=free · En=T',
        cx: 138,
        cy: 146,
        isInit: true,
        inLasso: true,
        isFault: true,
      },
      {
        id: 's1',
        label: 's1: (try, cs)',
        sublabel: 'lock=P1 · En=F',
        cx: 416,
        cy: 102,
        inLasso: true,
      },
      {
        id: 's2',
        label: 's2: (cs, idle)',
        sublabel: 'lock=P0 · Goal ✓',
        cx: 688,
        cy: 168,
        isGoal: true,
      },
    ],
    edges: [
      {
        from: 's0',
        to: 's1',
        label: 'P1_Enter (disables P0!)',
        labelX: 252,
        labelY: 74,
        path: 'M 208 130 Q 275 100 344 102',
        inLasso: true,
      },
      {
        from: 's1',
        to: 's0',
        label: 'P1_Exit (re-enables P0)',
        labelX: 288,
        labelY: 160,
        path: 'M 346 118 Q 280 152 212 146',
        inLasso: true,
      },
      {
        from: 's0',
        to: 's2',
        label: 'P0_Enter (SF forces!)',
        labelX: 428,
        labelY: 200,
        path: 'M 210 162 Q 430 186 616 172',
        dashed: true,
      },
    ],
    stepSummaries: [
      'P0 is waiting in s0 (lock = free, so P0_Enter is ENABLED). Spec enforces Weak Fairness WF_vars(P0_Enter): if P0_Enter stays CONTINUOUSLY enabled, it must fire. Predict the outcome.',
      'Observe the cycle s0 -> s1 -> s0: P1 acquires the lock (s1), disabling P0_Enter (lock = P1), then releases it (s0), re-enabling P0_Enter.',
      'Check WF condition ◇□ ENABLED(P0_Enter): FALSE along s0 <-> s1 because P0_Enter repeatedly turns FALSE! Wait: □◇ ENABLED(P0_Enter) IS TRUE, so Strong Fairness SF_vars(P0_Enter) WOULD forbid this cycle.',
      'Liveness Violation under WF! Only Strong Fairness SF_vars(P0_Enter) forces P0_Enter to succeed when its enablement flickers TRUE/FALSE infinitely often.',
    ],
    verdictDetail: 'Lasso s0 <-> s1 passes WF (not continuously enabled) but FAILS SF (infinitely often enabled)',
  },
  'stutter-refinement': {
    id: 'stutter-refinement',
    title: 'Refinement Under Stuttering: Concrete Write -> Abstract Spec',
    shortLabel: '4. Stuttering Refinement (Valid)',
    specFormula: 'AbstractSpec == (v = 0) /\\ [][v = 0 /\\ v\' = 1]_v',
    propertyFormula: 'REFINEMENT Impl => AbstractSpec  (mapping h(c) = c.v)',
    questionStem:
      'Concrete implementation Impl takes an internal "prep" step (c0 -> c1) before committing v = 1 (c1 -> c2). Does Impl refine AbstractSpec?',
    truth: 'passes',
    nodes: [
      { id: 's0', label: 'c0: (idle, v=0)', sublabel: 'h(c0) = 0', cx: 120, cy: 146, isInit: true },
      {
        id: 's1',
        label: 'c1: (prep, v=0)',
        sublabel: 'h(c1) = 0 (stutter)',
        cx: 410,
        cy: 146,
        isGoal: true,
      },
      { id: 's2', label: 'c2: (commit, v=1)', sublabel: 'h(c2) = 1', cx: 700, cy: 146, isGoal: true },
    ],
    edges: [
      {
        from: 's0',
        to: 's1',
        label: 'Prepare (v\' = v = 0)',
        labelX: 265,
        labelY: 130,
        path: 'M 192 146 L 336 146',
        isStutter: true,
      },
      {
        from: 's1',
        to: 's2',
        label: 'Commit (v\' = 1)',
        labelX: 555,
        labelY: 130,
        path: 'M 482 146 L 626 146',
      },
    ],
    stepSummaries: [
      'Impl executes two concrete steps: Prepare (c0 -> c1) and Commit (c1 -> c2). Under refinement mapping h(c) = c.v, c0 and c1 both map to abstract state v = 0. Predict if Impl => AbstractSpec holds.',
      'Project the concrete trace through h: h(c0) = 0 -> h(c1) = 0 -> h(c2) = 1. The transition 0 -> 0 leaves abstract variable v unchanged.',
      'Evaluate AbstractSpec\'s action bracket [Next]_v == Next \\/ (v\' = v): the 0 -> 0 step satisfies v\' = v (a stuttering step), and 0 -> 1 satisfies Next!',
      'Refinement Holds! Writing [][Next]_v instead of []Next makes TLA+ stuttering-invariant, so multi-step implementations refine high-level specs seamlessly.',
    ],
    verdictDetail: 'Valid Refinement: h(c0)=0 -> h(c1)=0 (stutter v\'=v) -> h(c2)=1 (Next)',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Expand Transitions',
  '3. Check Property / Fairness',
  '4. Counterexample & Verdict',
] as const;

export function TlaStateMachineLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('mutex-race');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [useStrongFairness, setUseStrongFairness] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  // For preset 3 ('wf-vs-sf'), allow toggling WF vs SF at step >= 2 to observe SF eliminating the lasso!
  const effectiveTruth: PredictionChoice =
    presetId === 'wf-vs-sf' && useStrongFairness ? 'passes' : preset.truth;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setUseStrongFairness(false);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.tla-anim-target',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, useStrongFairness, reducedMotion] }
  );

  const showEdges = step >= 1;
  const showCheck = step >= 2;
  const showVerdict = step >= 3;

  const bannerClass = !showVerdict
    ? ''
    : effectiveTruth === 'passes'
    ? 'lab-banner--ok'
    : effectiveTruth === 'liveness-fail'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const choiceLabel: Record<PredictionChoice, string> = {
    passes: 'Passes (Holds)',
    'safety-fail': 'Safety Violation (Finite Prefix)',
    'liveness-fail': 'Liveness Violation (Lasso)',
  };

  const predictionMatched = prediction !== null && prediction === effectiveTruth;

  return (
    <CustomLab
      title="TLA+ State Machine, Fairness & Counterexample Lab"
      badge="Model Checker · Predict → Observe → Explain"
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
              setUseStrongFairness(false);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Scenario Presets + Optional WF/SF Toggle */}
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

          {presetId === 'wf-vs-sf' && (
            <div className="prim-controls">
              <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Fairness:
              </span>
              <button
                type="button"
                className={`step-btn ${!useStrongFairness ? 'active' : ''}`}
                onClick={() => setUseStrongFairness(false)}
              >
                WF_vars(P0_Enter)
              </button>
              <button
                type="button"
                className={`step-btn ${useStrongFairness ? 'active' : ''}`}
                onClick={() => setUseStrongFairness(true)}
              >
                SF_vars(P0_Enter)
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
            {(['passes', 'safety-fail', 'liveness-fail'] as PredictionChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                className={`step-btn ${prediction === choice ? 'active' : ''}`}
                onClick={() => setPrediction(choice)}
              >
                {choiceLabel[choice]}
              </button>
            ))}
          </div>
        </div>

        {/* State Graph SVG */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '0.35rem',
              marginBottom: '0.35rem',
              fontSize: '0.76rem',
            }}
          >
            <code style={{ color: 'var(--accent)', fontWeight: 600 }}>
              {presetId === 'wf-vs-sf' && useStrongFairness
                ? 'Spec == Init /\\ [][Next]_vars /\\ SF_vars(P0_Enter)'
                : preset.specFormula}
            </code>
            <code style={{ color: 'var(--text-muted)' }}>{preset.propertyFormula}</code>
          </div>

          <svg
            viewBox="0 0 820 236"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`TLA+ state transition graph for ${preset.title}`}
          >
            <defs>
              <marker id="tla-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="tla-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
              <marker id="tla-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="tla-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-faint)" />
              </marker>
            </defs>

            <rect
              x="12"
              y="8"
              width="796"
              height="220"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text x="28" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
              {preset.title}
            </text>
            <text x="792" y="30" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {step === 0
                ? 'Initial State Only (Step 0)'
                : step === 1
                ? 'Reachable Transitions Expanded'
                : step === 2
                ? 'Evaluating Invariant / Fairness'
                : 'TLC Verification Verdict'}
            </text>

            {/* Edges */}
            {showEdges &&
              preset.edges.map((edge, idx) => {
                const sfEliminatesLasso =
                  presetId === 'wf-vs-sf' && useStrongFairness && edge.inLasso;
                const sfForcesGoal =
                  presetId === 'wf-vs-sf' && useStrongFairness && edge.to === 's2';

                const isHighlightedLasso =
                  showCheck && edge.inLasso && !sfEliminatesLasso;
                const strokeColor = sfForcesGoal || (showCheck && effectiveTruth === 'passes' && !edge.dashed)
                  ? 'var(--ok)'
                  : isHighlightedLasso
                  ? 'var(--warn)'
                  : edge.dashed
                  ? 'var(--text-faint)'
                  : 'var(--accent)';
                const markerId = sfForcesGoal || (showCheck && effectiveTruth === 'passes' && !edge.dashed)
                  ? 'url(#tla-arr-ok)'
                  : isHighlightedLasso
                  ? 'url(#tla-arr-warn)'
                  : edge.dashed
                  ? 'url(#tla-arr-muted)'
                  : 'url(#tla-arr)';

                return (
                  <g key={`edge-${idx}`} className="tla-anim-target">
                    <path
                      d={edge.path}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth={isHighlightedLasso || sfForcesGoal ? 2.2 : 1.7}
                      strokeDasharray={edge.dashed && !sfForcesGoal ? '5 4' : undefined}
                      markerEnd={markerId}
                      opacity={sfEliminatesLasso ? 0.35 : 1}
                    />
                    <rect
                      x={edge.labelX - Math.max(44, edge.label.length * 3.1 + 12)}
                      y={edge.labelY - 11}
                      width={Math.max(88, edge.label.length * 6.2 + 24)}
                      height="16"
                      rx="4"
                      fill="var(--bg-elevated)"
                      stroke="var(--border)"
                      opacity="0.95"
                    />
                    <text
                      x={edge.labelX}
                      y={edge.labelY}
                      textAnchor="middle"
                      fontSize="9.2"
                      fontWeight="650"
                      fontFamily="var(--font-mono)"
                      fill={
                        sfForcesGoal
                          ? 'var(--ok)'
                          : isHighlightedLasso
                          ? 'var(--warn)'
                          : 'var(--text-secondary)'
                      }
                    >
                      {edge.label}
                    </text>
                  </g>
                );
              })}

            {/* Nodes */}
            {preset.nodes.map((node) => {
              const visible = step >= 1 || node.isInit;
              if (!visible) return null;

              const sfOverridesFault =
                presetId === 'wf-vs-sf' && useStrongFairness && node.id === 's0';
              const isFaultActive =
                showCheck && node.isFault && !sfOverridesFault;
              const isGoalActive =
                showCheck &&
                (node.isGoal || (presetId === 'wf-vs-sf' && useStrongFairness && node.id === 's2')) &&
                effectiveTruth === 'passes';
              const isLassoWarn =
                showCheck && node.inLasso && !isFaultActive && !sfOverridesFault;

              const fill = isFaultActive
                ? effectiveTruth === 'safety-fail'
                  ? 'var(--danger-soft)'
                  : 'var(--warn-soft)'
                : isLassoWarn
                ? 'var(--warn-soft)'
                : isGoalActive
                ? 'var(--ok-soft)'
                : node.isInit
                ? 'var(--accent-soft)'
                : 'var(--bg-subtle)';

              const stroke = isFaultActive
                ? effectiveTruth === 'safety-fail'
                  ? 'var(--danger)'
                  : 'var(--warn)'
                : isLassoWarn
                ? 'var(--warn)'
                : isGoalActive
                ? 'var(--ok)'
                : node.isInit
                ? 'var(--accent)'
                : 'var(--border-strong)';

              return (
                <g key={node.id} className="tla-anim-target">
                  <rect
                    x={node.cx - 70}
                    y={node.cy - 24}
                    width="140"
                    height="48"
                    rx="8"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isFaultActive || isGoalActive ? 2.2 : 1.6}
                  />
                  <text
                    x={node.cx}
                    y={node.cy - 3}
                    textAnchor="middle"
                    fontSize="10.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.cx}
                    y={node.cy + 14}
                    textAnchor="middle"
                    fontSize="9.4"
                    fontWeight="600"
                    fontFamily="var(--font-mono)"
                    fill={
                      isFaultActive
                        ? effectiveTruth === 'safety-fail'
                          ? 'var(--danger)'
                          : 'var(--warn)'
                        : isGoalActive
                        ? 'var(--ok)'
                        : 'var(--text-muted)'
                    }
                  >
                    {node.sublabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && effectiveTruth === 'passes' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && effectiveTruth !== 'passes' && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: effectiveTruth === 'liveness-fail' ? 'var(--warn)' : 'var(--danger)',
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong>{' '}
                {presetId === 'wf-vs-sf' && useStrongFairness && step >= 2
                  ? step === 2
                    ? 'Under Strong Fairness SF_vars(P0_Enter), because P0_Enter is infinitely often enabled in s0, the cycle s0 <-> s1 is REJECTED as an unfair trace!'
                    : 'Property Passes under SF! The only fair traces eventually leave s0 via P0_Enter into s2 (cs, idle), satisfying P0_try ~> P0_cs.'
                  : preset.stepSummaries[step]}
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
                  <strong>Verdict:</strong> {choiceLabel[effectiveTruth]} —{' '}
                  {presetId === 'wf-vs-sf' && useStrongFairness
                    ? 'SF forbids infinite s0 <-> s1 starvation; P0_Enter fires into s2'
                    : preset.verdictDetail}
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
