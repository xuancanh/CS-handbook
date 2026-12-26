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
  | 'bva-off-by-one'
  | 'decision-table-gap'
  | 'brittle-mock-coupled'
  | 'contract-functional-core';

type PredictionChoice = 'bug-escapes' | 'brittle-breaks' | 'contract-catches';
type ProbeOutcome = 'pass' | 'caught' | 'escaped' | 'false-fail';

interface ProbeRow {
  id: string;
  label: string;
  detail: string;
  baseOutcome: ProbeOutcome;
  enhancedOutcome: ProbeOutcome;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  sutSignature: string;
  specLines: string[];
  mutationOrRefactorLabel: string;
  enhancedToggleLabel?: string;
  questionStem: string;
  truth: PredictionChoice;
  probes: ProbeRow[];
  stepSummaries: [string, string, string, string];
  baseVerdict: string;
  enhancedVerdict?: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'bva-off-by-one': {
    id: 'bva-off-by-one',
    shortLabel: '1. BVA Off-by-One',
    title: 'Equivalence Partitioning vs. Boundary Value Analysis',
    sutSignature: 'discount_pct(qty: int) -> int',
    specLines: [
      'Spec: qty in [1..9] -> 0%, [10..49] -> 10%, [50..100] -> 20%',
      'Fault: if qty > 50: return 20  # should be >= 50',
      'Base: interior EP samples qty = 5, 25, 75',
    ],
    mutationOrRefactorLabel: 'Off-by-One: qty >= 50 changed to qty > 50',
    enhancedToggleLabel: '+ Boundary Value Analysis (9, 10, 49, 50)',
    questionStem:
      'Interior Equivalence Partitioning (EP) tests (qty = 5, 25, 75) hit 100% of branches. If code mistakenly uses (qty > 50) instead of (qty >= 50), what happens under the base suite?',
    truth: 'bug-escapes',
    probes: [
      {
        id: 'p1',
        label: 'EP [1..9]: qty = 5',
        detail: 'Expected 0%, Actual 0%',
        baseOutcome: 'pass',
        enhancedOutcome: 'pass',
      },
      {
        id: 'p2',
        label: 'EP [10..49]: qty = 25',
        detail: 'Expected 10%, Actual 10%',
        baseOutcome: 'pass',
        enhancedOutcome: 'pass',
      },
      {
        id: 'p3',
        label: 'EP [50..100]: qty = 75',
        detail: 'Expected 20%, Actual 20%',
        baseOutcome: 'pass',
        enhancedOutcome: 'pass',
      },
      {
        id: 'p4',
        label: 'BVA Edge: qty = 50',
        detail: 'Expected 20%, Actual 10% (qty > 50 misses 50!)',
        baseOutcome: 'escaped',
        enhancedOutcome: 'caught',
      },
    ],
    stepSummaries: [
      'Inspect the discount specification, the off-by-one fault (qty > 50), and the base suite sampling one interior point per Equivalence Partition (5, 25, 75). Predict the outcome.',
      'Step 1 (Partition Coverage): Inputs 5, 25, and 75 visit all three partitions [1..9], [10..49], and [50..100] and achieve 100% branch coverage.',
      'Step 2 (Fault Execution): At qty = 75, (75 > 50) and (75 >= 50) agree! The fault is reached only at the exact partition boundary qty = 50, where (50 > 50) evaluates False.',
      'Bug Escapes Base Suite! Interior EP testing passes silently with a 10% under-discount at qty = 50. Toggle "+ Boundary Value Analysis (9, 10, 49, 50)" to catch the boundary defect immediately.',
    ],
    baseVerdict: 'Base EP suite passes 3/3 tests — off-by-one defect at qty = 50 ESCAPES to production.',
    enhancedVerdict: 'BVA edge vector qty = 50 fails (10% != 20%) — off-by-one defect CAUGHT before merge.',
  },
  'decision-table-gap': {
    id: 'decision-table-gap',
    shortLabel: '2. Decision Table Rules',
    title: 'Multi-Condition Business Rules & Decision Table Completeness',
    sutSignature: 'can_free_ship(vip: bool, coupon: bool, total: int) -> bool',
    specLines: [
      'Conditions: C1=VIP, C2=Coupon, C3=(total >= 50)',
      'Rule gap: (VIP=F, Coupon=T, total<50) forgot coupon override!',
      'Base: tests 3 happy paths, skips (F, T, 20) combination',
    ],
    mutationOrRefactorLabel: 'Gap: ignores Coupon when VIP=F & total < 50',
    enhancedToggleLabel: '+ Complete Collapsed Decision Table (R1..R4)',
    questionStem:
      'Three conditions (VIP, Coupon, total >= 50) form 2^3 = 8 combinations. The base suite tests 3 intuitive scenarios. Predict what happens when Rule R4 (VIP=F, Coupon=T, total=20) is misimplemented.',
    truth: 'bug-escapes',
    probes: [
      {
        id: 'd1',
        label: 'R1 (VIP=T, -, -)',
        detail: 'VIP=T, Coupon=F, total=15 -> True',
        baseOutcome: 'pass',
        enhancedOutcome: 'pass',
      },
      {
        id: 'd2',
        label: 'R2 (F, F, total>=50)',
        detail: 'VIP=F, Coupon=F, total=60 -> True',
        baseOutcome: 'pass',
        enhancedOutcome: 'pass',
      },
      {
        id: 'd3',
        label: 'R3 (F, F, total<50)',
        detail: 'VIP=F, Coupon=F, total=20 -> False',
        baseOutcome: 'pass',
        enhancedOutcome: 'pass',
      },
      {
        id: 'd4',
        label: 'R4 (F, Coupon=T, <50)',
        detail: 'Expected True (free-ship coupon), Actual False!',
        baseOutcome: 'escaped',
        enhancedOutcome: 'caught',
      },
    ],
    stepSummaries: [
      'Inspect the 3-condition shipping policy. Notice the base suite only exercises 3 combinations and omits (VIP=False, Coupon=True, total=20). Predict the outcome.',
      'Step 1 (Decision Matrix Check): Collapsing don\'t-care conditions yields 4 disjoint rules covering all 8 rows of the 2^3 truth table: R1 (VIP=T: 4 rows), R2 (F,F,T: 1 row), R3 (F,F,F: 1 row), R4 (F,T,-: 2 rows).',
      'Step 2 (Rule Gap Exposed): Because the implementation gated coupon checking inside `if vip or total >= 50`, R4 (VIP=F, Coupon=T, total < 50) silently drops free shipping.',
      'Bug Escapes Base Suite! Ad-hoc happy-path testing missed R4. Toggle "+ Complete Collapsed Decision Table (R1..R4)" to test every collapsed rule and catch R4.',
    ],
    baseVerdict: 'Base suite covers only 6/8 truth-table combinations — Rule R4 defect ESCAPES.',
    enhancedVerdict: 'Collapsed Decision Table covers 8/8 combinations with 4 tests — Rule R4 defect CAUGHT.',
  },
  'brittle-mock-coupled': {
    id: 'brittle-mock-coupled',
    shortLabel: '3. Brittle Mock Coupling',
    title: 'Implementation-Coupled Test vs. Refactoring-Safe Contract',
    sutSignature: 'checkout_total(cart_id: str, repo: OrderRepo) -> int',
    specLines: [
      'Refactor: batch repo.find_by_id + tax.rate into repo.load_summary()',
      'Public behavior unchanged: returns exact same integer total',
      'Base test: asserts mock repo.find_by_id.called_once_with(id)',
    ],
    mutationOrRefactorLabel: 'Refactor: internal call sequence changed',
    enhancedToggleLabel: '+ Refactor-Safe Contract AAA Assertion',
    questionStem:
      'An engineer refactors internal repository calls into a single batched query without changing the public return value. Predict what happens to a mock-coupled test asserting private helper call counts.',
    truth: 'brittle-breaks',
    probes: [
      {
        id: 'm1',
        label: 'Public Return Value',
        detail: 'checkout_total("c1") == 1100 cents (unchanged)',
        baseOutcome: 'pass',
        enhancedOutcome: 'pass',
      },
      {
        id: 'm2',
        label: 'Mock Call: find_by_id',
        detail: 'Expected 1 call, Actual 0 (replaced by load_summary)',
        baseOutcome: 'false-fail',
        enhancedOutcome: 'pass',
      },
      {
        id: 'm3',
        label: 'Mock Call: tax.compute',
        detail: 'Expected call order #2, Actual 0 (inlined in query)',
        baseOutcome: 'false-fail',
        enhancedOutcome: 'pass',
      },
    ],
    stepSummaries: [
      'Examine the behavior-preserving refactor of checkout_total and a test wired to internal mock call counts. Predict whether the test catches a bug, stays green, or breaks falsely.',
      'Step 1 (Arrange-Act-Assert Audit): The base test mocks internal collaborators and asserts specific method names (find_by_id) rather than observable output or persisted state.',
      'Step 2 (Refactor Applied): Switching to repo.load_summary() preserves the public contract (1100 cents) and speeds up production latency, yet breaks both mock call-count assertions.',
      'Test Breaks on Valid Refactor (False Positive)! Coupling tests to internal call structure destroys refactoring velocity. Toggle "+ Refactor-Safe Contract AAA Assertion" to see how an in-memory Fake + public output assertion survives refactoring.',
    ],
    baseVerdict: 'False Failure! 2/2 internal mock assertions broke despite zero behavioral regression.',
    enhancedVerdict: 'Contract AAA assertion with Fake repo stays GREEN across the internal refactor.',
  },
  'contract-functional-core': {
    id: 'contract-functional-core',
    shortLabel: '4. Contract + Core',
    title: 'Functional Core, Imperative Shell + BVA Contract Suite',
    sutSignature: 'compute_deadline(created_ts: int, tier: str) -> int',
    specLines: [
      'Architecture: pure Functional Core (injected clock, zero I/O)',
      'Refactor: replaced if/elif chain with lookup dict (same contract)',
      'Tests: AAA public contract + BVA edges (midnight & tier cutoffs)',
    ],
    mutationOrRefactorLabel: 'Refactor (if->dict): same public contract',
    questionStem:
      'A pure Functional Core function takes an explicit timestamp (no wall-clock Input/Output (I/O)) and is tested strictly via Arrange-Act-Assert (AAA) public contracts + BVA edges. After refactoring internals from if/elif to a dict lookup, predict the outcome.',
    truth: 'contract-catches',
    probes: [
      {
        id: 'c1',
        label: 'Refactor: if/elif -> dict',
        detail: 'Public deadline output identical; zero private mocks -> PASS',
        baseOutcome: 'pass',
        enhancedOutcome: 'pass',
      },
      {
        id: 'c2',
        label: 'BVA: 23:59:59 Rollover',
        detail: 'Midnight boundary tested deterministically via injected t₀',
        baseOutcome: 'pass',
        enhancedOutcome: 'pass',
      },
      {
        id: 'c3',
        label: 'If Off-by-One Injected',
        detail: 'Public contract BVA assertion catches wrong cutoff immediately',
        baseOutcome: 'caught',
        enhancedOutcome: 'caught',
      },
    ],
    stepSummaries: [
      'Inspect the Functional Core signature (explicit timestamp parameter, zero global clock) and its public-contract AAA + BVA suite. Predict the refactoring & fault-detection outcome.',
      'Step 1 (Architecture Check): Because time and storage are injected at the boundary, tests run hermetically in microseconds with zero mocking frameworks.',
      'Step 2 (Refactor + Edge Verification): Converting internal branching to a lookup table keeps every public contract test green, while BVA midnight assertions still guard against off-by-one regressions.',
      'Contract Suite Passes Refactor & Guards Boundaries! Combining Functional Core architecture with BVA + AAA public-contract assertions maximizes both Regression Protection and Refactoring Resistance.',
    ],
    baseVerdict: 'Ideal Equilibrium: Survives behavior-preserving refactors AND catches boundary regressions.',
  },
};

const STEP_LABELS = [
  '0. Inspect & Predict',
  '1. Partition / Rules',
  '2. Inject / Refactor',
  '3. Oracle & Verdict',
] as const;

const OUTCOME_STYLE: Record<
  ProbeOutcome,
  { badge: string; fill: string; stroke: string; text: string }
> = {
  pass: {
    badge: 'PASS',
    fill: 'var(--ok-soft)',
    stroke: 'var(--ok)',
    text: 'var(--ok)',
  },
  caught: {
    badge: 'CAUGHT ✓',
    fill: 'var(--accent-soft)',
    stroke: 'var(--accent)',
    text: 'var(--accent)',
  },
  escaped: {
    badge: 'ESCAPED ✗',
    fill: 'var(--danger-soft)',
    stroke: 'var(--danger)',
    text: 'var(--danger)',
  },
  'false-fail': {
    badge: 'FALSE FAIL',
    fill: 'var(--warn-soft)',
    stroke: 'var(--warn)',
    text: 'var(--warn)',
  },
};

export function BvaEquivalenceUnitLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('bva-off-by-one');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [useEnhanced, setUseEnhanced] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setUseEnhanced(false);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.bva-anim-target',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, useEnhanced, reducedMotion] }
  );

  const choiceLabels: Record<PredictionChoice, string> = {
    'bug-escapes': 'Bug / Gap Escapes Base Suite',
    'brittle-breaks': 'Test Breaks on Valid Refactor',
    'contract-catches': 'Contract Suite Survives & Guards',
  };

  const showRules = step >= 1;
  const showInjectOrRefactor = step >= 2;
  const showVerdict = step >= 3;

  const activeBannerClass = !showVerdict
    ? ''
    : preset.truth === 'contract-catches' || useEnhanced
    ? 'lab-banner--ok'
    : preset.truth === 'brittle-breaks'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  return (
    <CustomLab
      title="Interactive Lab: BVA Off-by-One, Decision Tables & Refactoring-Safe Contracts"
      badge="Step-0 POE · Unit Lab"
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
              setUseEnhanced(false);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Scenario Presets + Optional Remediation Toggle */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.45rem',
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

          {preset.enhancedToggleLabel && (
            <button
              type="button"
              className={`step-btn ${useEnhanced ? 'active' : ''}`}
              onClick={() => setUseEnhanced((v) => !v)}
            >
              {useEnhanced ? `✓ ${preset.enhancedToggleLabel}` : preset.enhancedToggleLabel}
            </button>
          )}
        </div>

        {/* Step Navigation Pills */}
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

        {/* Prediction Question Stem Directly Above Predict: Buttons */}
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
            {(['bug-escapes', 'brittle-breaks', 'contract-catches'] as PredictionChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                className={`step-btn ${prediction === choice ? 'active' : ''}`}
                onClick={() => setPrediction(choice)}
              >
                {choiceLabels[choice]}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive SVG Pipeline */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.4rem',
              marginBottom: '0.35rem',
              fontSize: '0.76rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title} — <span style={{ color: 'var(--accent)' }}>{preset.sutSignature}</span>
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.71rem' }}>
              EP = Equivalence Partitioning · BVA = Boundary Value Analysis · AAA = Arrange-Act-Assert
            </span>
          </div>

          <svg
            viewBox="0 0 820 250"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Simulation pipeline for ${preset.title}`}
          >
            <defs>
              <marker id="bva-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
            </defs>

            {/* Left Container: Specification & SUT */}
            <rect
              x="12"
              y="10"
              width="290"
              height="230"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x="26" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
              1. Specification &amp; System Under Test (SUT)
            </text>

            {preset.specLines.map((line, idx) => (
              <g key={line} transform={`translate(24, ${44 + idx * 42})`}>
                <rect
                  x="0"
                  y="0"
                  width="266"
                  height="34"
                  rx="6"
                  fill="var(--bg-subtle)"
                  stroke="var(--border)"
                />
                <text x="10" y="21" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {line}
                </text>
              </g>
            ))}

            {/* Fault / Refactor Pill */}
            <rect
              x="24"
              y="174"
              width="266"
              height="52"
              rx="7"
              fill={showInjectOrRefactor ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
              stroke={showInjectOrRefactor ? 'var(--warn)' : 'var(--border)'}
              strokeWidth={showInjectOrRefactor ? '1.6' : '1.1'}
            />
            <text
              x="34"
              y="194"
              fontSize="9.4"
              fontWeight="700"
              fill={showInjectOrRefactor ? 'var(--warn)' : 'var(--text-muted)'}
            >
              {showInjectOrRefactor ? 'Active Fault / Refactor Delta:' : 'Pending Fault / Refactor Check:'}
            </text>
            <text x="34" y="213" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
              {preset.mutationOrRefactorLabel}
            </text>

            {/* Arrow Left -> Right */}
            <line
              x1="302"
              y1="125"
              x2="332"
              y2="125"
              stroke="var(--accent)"
              strokeWidth="2"
              markerEnd="url(#bva-arr)"
            />

            {/* Right Container: Probe Vectors & Oracle Results */}
            <rect
              x="338"
              y="10"
              width="470"
              height="230"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x="354" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
              2. {useEnhanced ? 'Enhanced Suite' : 'Base Suite'} Vectors &amp; Oracle Verdict
            </text>

            {preset.probes.map((probe, idx) => {
              const y = 44 + idx * 46;
              const outcome = useEnhanced ? probe.enhancedOutcome : probe.baseOutcome;
              const st = OUTCOME_STYLE[outcome];
              const revealStatus = showVerdict || (showInjectOrRefactor && outcome !== 'pass');
              const cardFill = !showRules
                ? 'var(--bg-subtle)'
                : revealStatus
                ? st.fill
                : 'var(--accent-soft)';
              const cardStroke = !showRules
                ? 'var(--border)'
                : revealStatus
                ? st.stroke
                : 'var(--accent-border)';

              return (
                <g key={probe.id} className="bva-anim-target" transform={`translate(352, ${y})`}>
                  <rect
                    x="0"
                    y="0"
                    width="442"
                    height="38"
                    rx="7"
                    fill={cardFill}
                    stroke={cardStroke}
                    strokeWidth="1.4"
                  />
                  <text x="12" y="16" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {probe.label}
                  </text>
                  <text x="12" y="31" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {probe.detail}
                  </text>
                  <rect
                    x="346"
                    y="8"
                    width="84"
                    height="22"
                    rx="5"
                    fill="var(--bg-elevated)"
                    stroke={revealStatus ? st.stroke : 'var(--border-strong)'}
                  />
                  <text
                    x="388"
                    y="23"
                    textAnchor="middle"
                    fontSize="9.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={revealStatus ? st.text : 'var(--text-muted)'}
                  >
                    {revealStatus ? st.badge : showRules ? 'RUNNING' : 'READY'}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${activeBannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && (preset.truth === 'contract-catches' || useEnhanced) && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && !useEnhanced && preset.truth === 'brittle-breaks' && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && !useEnhanced && preset.truth === 'bug-escapes' && (
                <ShieldAlert size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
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
                  <strong>Verdict:</strong>{' '}
                  {useEnhanced && preset.enhancedVerdict ? preset.enhancedVerdict : preset.baseVerdict}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${choiceLabels[prediction]}) differed`}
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
