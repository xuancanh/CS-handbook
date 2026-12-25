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

type PresetId = 'horn-chain' | 'xor-branch' | 'tseitin-and' | 'unsat-core';
type PredictionChoice = 'unit-sat' | 'branch-sat' | 'unsat';

interface LiteralItem {
  varName: string;
  negated: boolean;
  label: string;
}

interface ClauseSpec {
  id: string;
  literals: LiteralItem[];
  note?: string;
}

type AssignVal = 'T' | 'F' | '?';

interface StepSnapshot {
  vars: Record<string, { val: AssignVal; reason: string }>;
  clauseStates: Record<string, 'open' | 'unit' | 'sat' | 'conflict'>;
  derivationNodes: Array<{
    title: string;
    detail: string;
    tone: 'neutral' | 'accent' | 'ok' | 'warn' | 'danger';
  }>;
  summary: string;
}

interface SatPreset {
  id: PresetId;
  title: string;
  shortLabel: string;
  formulaLabel: string;
  questionStem: string;
  truth: PredictionChoice;
  variables: string[];
  clauses: ClauseSpec[];
  steps: [StepSnapshot, StepSnapshot, StepSnapshot, StepSnapshot];
  verdictDetail: string;
}

const lit = (varName: string, negated = false): LiteralItem => ({
  varName,
  negated,
  label: negated ? `¬${varName}` : varName,
});

const PRESETS: Record<PresetId, SatPreset> = {
  'horn-chain': {
    id: 'horn-chain',
    title: 'Horn Implication Chain',
    shortLabel: '1. Horn Unit Cascade',
    formulaLabel: '(x1) ∧ (¬x1 ∨ x2) ∧ (¬x2 ∨ x3) ∧ (¬x3 ∨ x4)',
    questionStem:
      'Every clause has at most one positive literal (Horn CNF). Predict how a DPLL/CDCL SAT solver resolves this formula:',
    truth: 'unit-sat',
    variables: ['x1', 'x2', 'x3', 'x4'],
    clauses: [
      { id: 'C1', literals: [lit('x1')] },
      { id: 'C2', literals: [lit('x1', true), lit('x2')] },
      { id: 'C3', literals: [lit('x2', true), lit('x3')] },
      { id: 'C4', literals: [lit('x3', true), lit('x4')] },
    ],
    steps: [
      {
        vars: {
          x1: { val: '?', reason: 'unassigned' },
          x2: { val: '?', reason: 'unassigned' },
          x3: { val: '?', reason: 'unassigned' },
          x4: { val: '?', reason: 'unassigned' },
        },
        clauseStates: { C1: 'unit', C2: 'open', C3: 'open', C4: 'open' },
        derivationNodes: [
          { title: 'Step 0: Inspect Clauses', detail: 'Notice C1 = (x1) is already a unit clause.', tone: 'neutral' },
          { title: 'Read Implications', detail: 'C2..C4 encode x1 → x2 → x3 → x4.', tone: 'accent' },
        ],
        summary:
          'Inspect the 4 Horn clauses. Clause C1 has a single literal (x1), while C2–C4 encode implications. Predict the solver outcome above before advancing.',
      },
      {
        vars: {
          x1: { val: 'T', reason: 'unit C1' },
          x2: { val: 'T', reason: 'unit C2' },
          x3: { val: '?', reason: 'pending' },
          x4: { val: '?', reason: 'pending' },
        },
        clauseStates: { C1: 'sat', C2: 'sat', C3: 'unit', C4: 'open' },
        derivationNodes: [
          { title: 'C1 Forces x1 = T', detail: '¬x1 in C2 becomes False → C2 reduces to unit (x2).', tone: 'accent' },
          { title: 'C2 Forces x2 = T', detail: '¬x2 in C3 becomes False → C3 becomes unit (x3).', tone: 'accent' },
        ],
        summary:
          'Unit propagation fires immediately: C1 forces x1 = T, falsifying ¬x1 in C2 and forcing x2 = T. That cascades into C3!',
      },
      {
        vars: {
          x1: { val: 'T', reason: 'unit C1' },
          x2: { val: 'T', reason: 'unit C2' },
          x3: { val: 'T', reason: 'unit C3' },
          x4: { val: 'T', reason: 'unit C4' },
        },
        clauseStates: { C1: 'sat', C2: 'sat', C3: 'sat', C4: 'sat' },
        derivationNodes: [
          { title: 'C3 Forces x3 = T', detail: '¬x3 in C4 becomes False → C4 reduces to unit (x4).', tone: 'ok' },
          { title: 'C4 Forces x4 = T', detail: 'All 4 clauses contain a True literal; 0 branches taken.', tone: 'ok' },
        ],
        summary:
          'The unit cascade finishes x3 = T and x4 = T in linear time O(N) with zero branching guesses and zero conflicts.',
      },
      {
        vars: {
          x1: { val: 'T', reason: 'unit C1' },
          x2: { val: 'T', reason: 'unit C2' },
          x3: { val: 'T', reason: 'unit C3' },
          x4: { val: 'T', reason: 'unit C4' },
        },
        clauseStates: { C1: 'sat', C2: 'sat', C3: 'sat', C4: 'sat' },
        derivationNodes: [
          { title: 'Model Found (0 Decisions)', detail: 'Assignment: x1=T, x2=T, x3=T, x4=T.', tone: 'ok' },
          { title: 'Horn-SAT Complexity', detail: 'Horn formulas always resolve deterministically in O(|φ|).', tone: 'ok' },
        ],
        summary:
          'SAT via Unit Propagation! Every literal was uniquely forced by unit clauses without a single speculative branch.',
      },
    ],
    verdictDetail: 'SAT (0 branches) — Model: x1=T, x2=T, x3=T, x4=T',
  },
  'xor-branch': {
    id: 'xor-branch',
    title: 'Symmetric XOR Constraint',
    shortLabel: '2. Symmetric XOR (Branch)',
    formulaLabel: '(x1 ∨ x2) ∧ (¬x1 ∨ ¬x2)',
    questionStem:
      'Neither clause is a unit clause, and every variable appears both positively and negatively. Predict what the solver must do:',
    truth: 'branch-sat',
    variables: ['x1', 'x2'],
    clauses: [
      { id: 'C1', literals: [lit('x1'), lit('x2')] },
      { id: 'C2', literals: [lit('x1', true), lit('x2', true)] },
    ],
    steps: [
      {
        vars: {
          x1: { val: '?', reason: 'unassigned' },
          x2: { val: '?', reason: 'unassigned' },
        },
        clauseStates: { C1: 'open', C2: 'open' },
        derivationNodes: [
          { title: 'Step 0: No Unit Clauses', detail: 'Both C1 and C2 have width 2 (no length-1 clause).', tone: 'neutral' },
          { title: 'No Pure Literals', detail: 'x1 and ¬x1 both appear; x2 and ¬x2 both appear.', tone: 'warn' },
        ],
        summary:
          'This 2-CNF encodes x1 ⊕ x2 = True. Neither unit propagation nor pure-literal elimination applies at Step 0. Predict the solver verdict!',
      },
      {
        vars: {
          x1: { val: '?', reason: 'stalled' },
          x2: { val: '?', reason: 'stalled' },
        },
        clauseStates: { C1: 'open', C2: 'open' },
        derivationNodes: [
          { title: 'Unit Prop Queue: Empty', detail: 'Propagation produces 0 assignments—search cannot advance.', tone: 'warn' },
          { title: 'Must Guess (Branch)', detail: 'DPLL selects a decision literal, e.g., x1 = True.', tone: 'accent' },
        ],
        summary:
          'Unit propagation stalls completely because C1 and C2 each still have 2 unassigned literals. The solver MUST make a speculative branch decision.',
      },
      {
        vars: {
          x1: { val: 'T', reason: 'branch' },
          x2: { val: 'F', reason: 'unit C2' },
        },
        clauseStates: { C1: 'sat', C2: 'sat' },
        derivationNodes: [
          { title: 'Decision: x1 = True', detail: 'C1 (x1 ∨ x2) becomes satisfied immediately.', tone: 'accent' },
          { title: 'C2 Reduces to Unit (¬x2)', detail: '¬x1 is False in C2, forcing x2 = False.', tone: 'ok' },
        ],
        summary:
          'After branching x1 = T, C1 is satisfied and C2 becomes the unit clause (¬x2), forcing x2 = F. (Branching x1 = F symmetrically gives x2 = T.)',
      },
      {
        vars: {
          x1: { val: 'T', reason: 'branch' },
          x2: { val: 'F', reason: 'unit C2' },
        },
        clauseStates: { C1: 'sat', C2: 'sat' },
        derivationNodes: [
          { title: 'SAT After 1 Decision', detail: 'Witness: {x1=T, x2=F} (symmetrically {x1=F, x2=T}).', tone: 'ok' },
          { title: 'Key Distinction', detail: 'Two valid models exist; unit propagation alone could not pick one.', tone: 'ok' },
        ],
        summary:
          'SAT (Requires Branching)! Multiple satisfying assignments exist, so the solver had to guess x1 before unit propagation could finish x2.',
      },
    ],
    verdictDetail: 'SAT (1 decision branch) — Two models: {x1=T, x2=F} or {x1=F, x2=T}',
  },
  'tseitin-and': {
    id: 'tseitin-and',
    title: 'Tseitin AND-Gate Inversion',
    shortLabel: '3. Tseitin Gate (SAT)',
    formulaLabel: '(x1) ∧ (¬g) ∧ (¬x1 ∨ ¬x2 ∨ g) ∧ (x1 ∨ ¬g) ∧ (x2 ∨ ¬g)',
    questionStem:
      'Tseitin encodes g ↔ (x1 ∧ x2) in 3-CNF, plus unit assertions x1=T and g=F. Predict whether the solver needs branching or resolves via unit propagation:',
    truth: 'unit-sat',
    variables: ['x1', 'x2', 'g'],
    clauses: [
      { id: 'C1', literals: [lit('x1')] },
      { id: 'C2', literals: [lit('g', true)] },
      { id: 'C3', literals: [lit('x1', true), lit('x2', true), lit('g')] },
      { id: 'C4', literals: [lit('x1'), lit('g', true)] },
      { id: 'C5', literals: [lit('x2'), lit('g', true)] },
    ],
    steps: [
      {
        vars: {
          x1: { val: '?', reason: 'unassigned' },
          x2: { val: '?', reason: 'unassigned' },
          g: { val: '?', reason: 'unassigned' },
        },
        clauseStates: { C1: 'unit', C2: 'unit', C3: 'open', C4: 'open', C5: 'open' },
        derivationNodes: [
          { title: 'Gate Spec: g ↔ (x1 ∧ x2)', detail: 'C3–C5 are the 3 Tseitin clauses for an AND gate.', tone: 'neutral' },
          { title: 'Pinned I/O: x1=T, g=F', detail: 'Unit clauses C1 and C2 constrain input x1 and output g.', tone: 'accent' },
        ],
        summary:
          'We assert input x1=T (C1) and gate output g=F (C2) on the Tseitin AND-gate clauses C3–C5. Predict how the solver determines x2!',
      },
      {
        vars: {
          x1: { val: 'T', reason: 'unit C1' },
          x2: { val: '?', reason: 'pending' },
          g: { val: 'F', reason: 'unit C2' },
        },
        clauseStates: { C1: 'sat', C2: 'sat', C3: 'unit', C4: 'sat', C5: 'sat' },
        derivationNodes: [
          { title: 'C1 & C2 Propagate', detail: 'x1=T and g=F satisfy C1, C2, C4, and C5 immediately.', tone: 'accent' },
          { title: 'C3 Shrinks to (¬x2)', detail: 'In C3 (¬x1 ∨ ¬x2 ∨ g), ¬x1=F and g=F leave only ¬x2!', tone: 'accent' },
        ],
        summary:
          'Setting x1=T and g=F satisfies C4 and C5 via ¬g=T, and shrinks C3 (¬x1 ∨ ¬x2 ∨ g) down to the single remaining literal (¬x2).',
      },
      {
        vars: {
          x1: { val: 'T', reason: 'unit C1' },
          x2: { val: 'F', reason: 'unit C3' },
          g: { val: 'F', reason: 'unit C2' },
        },
        clauseStates: { C1: 'sat', C2: 'sat', C3: 'sat', C4: 'sat', C5: 'sat' },
        derivationNodes: [
          { title: 'C3 Forces x2 = False', detail: 'Unit (¬x2) assigns x2=F, satisfying C3 with zero guesses.', tone: 'ok' },
          { title: 'Gate Consistency Check', detail: 'T ∧ F = F matches g=F; no contradiction!', tone: 'ok' },
        ],
        summary:
          'Unit propagation forces x2 = False—inverting the AND gate backward from output g=F and input x1=T with zero branching.',
      },
      {
        vars: {
          x1: { val: 'T', reason: 'unit C1' },
          x2: { val: 'F', reason: 'unit C3' },
          g: { val: 'F', reason: 'unit C2' },
        },
        clauseStates: { C1: 'sat', C2: 'sat', C3: 'sat', C4: 'sat', C5: 'sat' },
        derivationNodes: [
          { title: 'Unique Witness Found', detail: 'Model: {x1=T, x2=F, g=F}.', tone: 'ok' },
          { title: 'Tseitin Payoff', detail: 'Auxiliary gate var g keeps encoding O(|φ|) and propagation local.', tone: 'ok' },
        ],
        summary:
          'SAT via Unit Propagation! Tseitin gate variables allow SAT solvers to propagate circuit constraints both forward and backward.',
      },
    ],
    verdictDetail: 'SAT (0 branches) — Inverted AND gate: x1=T, g=F forces x2=F',
  },
  'unsat-core': {
    id: 'unsat-core',
    title: '2-SAT Contradiction Core',
    shortLabel: '4. Resolution Refutation (UNSAT)',
    formulaLabel: '(x1 ∨ x2) ∧ (¬x1 ∨ x2) ∧ (x1 ∨ ¬x2) ∧ (¬x1 ∨ ¬x2)',
    questionStem:
      'These 4 clauses forbid all 4 truth assignments to (x1, x2). Predict the solver and resolution outcome:',
    truth: 'unsat',
    variables: ['x1', 'x2'],
    clauses: [
      { id: 'C1', literals: [lit('x1'), lit('x2')] },
      { id: 'C2', literals: [lit('x1', true), lit('x2')] },
      { id: 'C3', literals: [lit('x1'), lit('x2', true)] },
      { id: 'C4', literals: [lit('x1', true), lit('x2', true)] },
    ],
    steps: [
      {
        vars: {
          x1: { val: '?', reason: 'unassigned' },
          x2: { val: '?', reason: 'unassigned' },
        },
        clauseStates: { C1: 'open', C2: 'open', C3: 'open', C4: 'open' },
        derivationNodes: [
          { title: 'Step 0: 4 Full 2-Clauses', detail: 'Every combination of signs over (x1, x2) appears.', tone: 'neutral' },
          { title: 'No Unit Clauses Yet', detail: 'Either branch x1=T/F or apply Resolution directly.', tone: 'warn' },
        ],
        summary:
          'Each clause eliminates 1 of the 4 rows of the (x1, x2) truth table. Predict whether this CNF is unit-SAT, branch-SAT, or UNSAT!',
      },
      {
        vars: {
          x1: { val: 'T', reason: 'try branch' },
          x2: { val: 'T', reason: 'unit C2' },
        },
        clauseStates: { C1: 'sat', C2: 'sat', C3: 'sat', C4: 'conflict' },
        derivationNodes: [
          { title: 'Branch x1=T → Unit x2=T', detail: 'C2 (¬x1 ∨ x2) forces x2=T; C4 (¬x1 ∨ ¬x2) is FALSIFIED!', tone: 'danger' },
          { title: 'Flip x1=F → Also Fails', detail: 'C1 forces x2=T, then C3 (x1 ∨ ¬x2) is FALSIFIED!', tone: 'danger' },
        ],
        summary:
          'Both search branches fail: x1=T forces x2=T which conflicts at C4, and flipping to x1=F forces x2=T which conflicts at C3.',
      },
      {
        vars: {
          x1: { val: '?', reason: 'eliminated' },
          x2: { val: '?', reason: 'eliminated' },
        },
        clauseStates: { C1: 'conflict', C2: 'conflict', C3: 'conflict', C4: 'conflict' },
        derivationNodes: [
          { title: 'Resolve C1 + C3 on x2', detail: '(x1 ∨ x2) ∧ (x1 ∨ ¬x2) ⊢ R1: (x1)', tone: 'accent' },
          { title: 'Resolve C2 + C4 on x2', detail: '(¬x1 ∨ x2) ∧ (¬x1 ∨ ¬x2) ⊢ R2: (¬x1)', tone: 'accent' },
        ],
        summary:
          'Resolution proves unsatisfiability algebraically: resolving C1+C3 yields (x1), and resolving C2+C4 yields (¬x1).',
      },
      {
        vars: {
          x1: { val: '?', reason: 'refuted' },
          x2: { val: '?', reason: 'refuted' },
        },
        clauseStates: { C1: 'conflict', C2: 'conflict', C3: 'conflict', C4: 'conflict' },
        derivationNodes: [
          { title: 'Final Resolve R1 + R2 on x1', detail: '(x1) ∧ (¬x1) ⊢ □ (Empty Clause = ⊥)', tone: 'danger' },
          { title: 'UNSAT Certificate Complete', detail: 'Deriving □ guarantees zero satisfying assignments exist.', tone: 'danger' },
        ],
        summary:
          'UNSAT! Resolving (x1) and (¬x1) derives the empty clause □ (contradiction), proving no truth assignment can satisfy all 4 clauses.',
      },
    ],
    verdictDetail: 'UNSAT (□ Derived) — Resolution: C1+C3⊢(x1), C2+C4⊢(¬x1), (x1)+(¬x1)⊢□',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Unit Propagation',
  '3. Branch / Resolve',
  '4. Verdict & Witness',
] as const;

const PREDICTION_OPTIONS: Array<{ id: PredictionChoice; label: string }> = [
  { id: 'unit-sat', label: 'SAT (Unit-Propagated)' },
  { id: 'branch-sat', label: 'SAT (Needs Branching)' },
  { id: 'unsat', label: 'UNSAT (Derives □)' },
];

export function LogicTruthSatLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('horn-chain');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const snap = preset.steps[step] ?? preset.steps[0];
  const showVerdict = step === STEP_LABELS.length - 1;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.logic-lab-anim',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const predLabel: Record<PredictionChoice, string> = {
    'unit-sat': 'SAT (Unit-Propagated)',
    'branch-sat': 'SAT (Needs Branching)',
    unsat: 'UNSAT (Derives □)',
  };

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const bannerClass = !showVerdict
    ? ''
    : preset.truth === 'unsat'
    ? 'lab-banner--danger'
    : 'lab-banner--ok';

  const svgW = 820;
  const svgH = 276;

  return (
    <CustomLab
      title="Interactive SAT & Resolution Lab: Unit Propagation, Branching & Empty Clause □"
      badge="Solver Trace · POE"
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

        {/* POE Prediction Prompt directly ABOVE Predict: buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.78rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.4rem',
            borderColor: 'var(--accent-border)',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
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
            {PREDICTION_OPTIONS.map((opt) => (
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

        {/* Interactive SVG Visualization */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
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
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.74rem' }}>
              φ = {preset.formulaLabel}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={`SAT solver clause and assignment trace for ${preset.title}`}
          >
            {/* Outer Container */}
            <rect
              x="10"
              y="8"
              width="800"
              height="260"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <line x1="408" y1="20" x2="408" y2="256" stroke="var(--border)" strokeWidth="1.2" />

            {/* Left Column Header */}
            <text x="24" y="29" fontSize="11.5" fontWeight="700" fill="var(--text)">
              CNF Formula Clauses
            </text>
            <text x="394" y="29" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              ALL clauses must be True
            </text>

            {/* Clauses */}
            {preset.clauses.map((clause, cIdx) => {
              const rowY = 48 + cIdx * 42;
              const st = snap.clauseStates[clause.id] ?? 'open';
              const boxFill =
                st === 'sat'
                  ? 'var(--ok-soft)'
                  : st === 'conflict'
                  ? 'var(--danger-soft)'
                  : st === 'unit'
                  ? 'var(--accent-soft)'
                  : 'var(--bg-subtle)';
              const boxStroke =
                st === 'sat'
                  ? 'var(--ok)'
                  : st === 'conflict'
                  ? 'var(--danger)'
                  : st === 'unit'
                  ? 'var(--accent)'
                  : 'var(--border-strong)';
              const statusText =
                st === 'sat'
                  ? 'SAT ✓'
                  : st === 'conflict'
                  ? 'CONFLICT ✗'
                  : st === 'unit'
                  ? 'UNIT!'
                  : 'OPEN';
              const statusColor =
                st === 'sat'
                  ? 'var(--ok)'
                  : st === 'conflict'
                  ? 'var(--danger)'
                  : st === 'unit'
                  ? 'var(--accent)'
                  : 'var(--text-muted)';

              return (
                <g key={clause.id} className="logic-lab-anim">
                  <rect
                    x="24"
                    y={rowY}
                    width="370"
                    height="34"
                    rx="7"
                    fill={boxFill}
                    stroke={boxStroke}
                    strokeWidth={st === 'open' ? 1.2 : 1.7}
                  />
                  {/* Clause ID badge */}
                  <rect
                    x="32"
                    y={rowY + 6}
                    width="30"
                    height="22"
                    rx="4"
                    fill="var(--bg-elevated)"
                    stroke="var(--border-strong)"
                  />
                  <text
                    x="47"
                    y={rowY + 21}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {clause.id}
                  </text>

                  {/* Literals */}
                  {clause.literals.map((l, lIdx) => {
                    const lx = 72 + lIdx * 64;
                    const vVal = snap.vars[l.varName]?.val ?? '?';
                    const litEval: AssignVal =
                      vVal === '?' ? '?' : l.negated ? (vVal === 'T' ? 'F' : 'T') : vVal;
                    const litFill =
                      litEval === 'T'
                        ? 'var(--ok-soft)'
                        : litEval === 'F'
                        ? 'var(--danger-soft)'
                        : 'var(--bg-elevated)';
                    const litStroke =
                      litEval === 'T'
                        ? 'var(--ok)'
                        : litEval === 'F'
                        ? 'var(--danger)'
                        : 'var(--border-strong)';

                    return (
                      <g key={`${clause.id}-lit-${lIdx}`}>
                        {lIdx > 0 && (
                          <text
                            x={lx - 9}
                            y={rowY + 21}
                            textAnchor="middle"
                            fontSize="10.5"
                            fontFamily="var(--font-mono)"
                            fill="var(--text-muted)"
                          >
                            ∨
                          </text>
                        )}
                        <rect
                          x={lx}
                          y={rowY + 6}
                          width="46"
                          height="22"
                          rx="5"
                          fill={litFill}
                          stroke={litStroke}
                          strokeWidth="1.2"
                        />
                        <text
                          x={lx + 23}
                          y={rowY + 21}
                          textAnchor="middle"
                          fontSize="10.5"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill="var(--text)"
                        >
                          {l.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Status label on right */}
                  <text
                    x="384"
                    y={rowY + 21}
                    textAnchor="end"
                    fontSize="9.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={statusColor}
                  >
                    {statusText}
                  </text>
                </g>
              );
            })}

            {/* Right Column Header */}
            <text x="422" y="29" fontSize="11.5" fontWeight="700" fill="var(--text)">
              Variable Assignment &amp; Solver Trace
            </text>

            {/* Variable Chips Row */}
            {preset.variables.map((vName, vIdx) => {
              const count = preset.variables.length;
              const totalW = 372;
              const gap = 10;
              const cardW = (totalW - gap * (count - 1)) / count;
              const vx = 422 + vIdx * (cardW + gap);
              const info = snap.vars[vName] ?? { val: '?', reason: '' };
              const vFill =
                info.val === 'T'
                  ? 'var(--ok-soft)'
                  : info.val === 'F'
                  ? 'var(--purple-soft)'
                  : 'var(--bg-subtle)';
              const vStroke =
                info.val === 'T'
                  ? 'var(--ok)'
                  : info.val === 'F'
                  ? 'var(--purple)'
                  : 'var(--border-strong)';

              return (
                <g key={vName} className="logic-lab-anim">
                  <rect
                    x={vx}
                    y="46"
                    width={cardW}
                    height="56"
                    rx="7"
                    fill={vFill}
                    stroke={vStroke}
                    strokeWidth="1.5"
                  />
                  <text
                    x={vx + cardW / 2}
                    y="66"
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {vName} = {info.val}
                  </text>
                  <text
                    x={vx + cardW / 2}
                    y="87"
                    textAnchor="middle"
                    fontSize="9.2"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    {info.reason}
                  </text>
                </g>
              );
            })}

            {/* Derivation / Resolution Nodes */}
            {snap.derivationNodes.map((node, nIdx) => {
              const ny = 118 + nIdx * 70;
              const fill =
                node.tone === 'ok'
                  ? 'var(--ok-soft)'
                  : node.tone === 'danger'
                  ? 'var(--danger-soft)'
                  : node.tone === 'warn'
                  ? 'var(--warn-soft)'
                  : node.tone === 'accent'
                  ? 'var(--accent-soft)'
                  : 'var(--bg-subtle)';
              const stroke =
                node.tone === 'ok'
                  ? 'var(--ok)'
                  : node.tone === 'danger'
                  ? 'var(--danger)'
                  : node.tone === 'warn'
                  ? 'var(--warn)'
                  : node.tone === 'accent'
                  ? 'var(--accent)'
                  : 'var(--border-strong)';
              const titleColor =
                node.tone === 'ok'
                  ? 'var(--ok)'
                  : node.tone === 'danger'
                  ? 'var(--danger)'
                  : node.tone === 'warn'
                  ? 'var(--warn)'
                  : node.tone === 'accent'
                  ? 'var(--accent)'
                  : 'var(--text)';

              return (
                <g key={`${node.title}-${nIdx}`} className="logic-lab-anim">
                  <rect
                    x="422"
                    y={ny}
                    width="372"
                    height="58"
                    rx="8"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth="1.5"
                  />
                  <text
                    x="436"
                    y={ny + 22}
                    fontSize="11"
                    fontWeight="700"
                    fill={titleColor}
                  >
                    {node.title}
                  </text>
                  <text
                    x="436"
                    y={ny + 42}
                    fontSize="9.8"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-secondary)"
                  >
                    {node.detail}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.truth !== 'unsat' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth === 'unsat' && (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {snap.summary}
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
                      : `Your prediction (${predLabel[prediction]}) differed`}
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
