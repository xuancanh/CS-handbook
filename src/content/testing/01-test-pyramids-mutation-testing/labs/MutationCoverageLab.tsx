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
  | 'boundary-discount'
  | 'weak-oracle-auth'
  | 'mcdc-compound-guard'
  | 'equivalent-mutant';

type PredictionChoice = 'all-killed' | 'some-survived' | 'equivalent';
type MutantStatus = 'pending' | 'killed' | 'survived' | 'equivalent';

interface MutantDef {
  id: string;
  opTag: string;
  mutation: string;
  lineLabel: string;
  baseStatus: Exclude<MutantStatus, 'pending'>;
  fixedStatus: Exclude<MutantStatus, 'pending'>;
  traceNote: string;
  fixedTraceNote: string;
}

interface MutationPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  fnSignature: string;
  codeLines: string[];
  baseTests: string[];
  enhancedTestLabel?: string;
  enhancedTests?: string[];
  lineCovPct: number;
  branchCovPct: number;
  questionStem: string;
  truth: PredictionChoice;
  mutants: MutantDef[];
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
  enhancedVerdictSummary?: string;
}

const PRESETS: Record<PresetId, MutationPreset> = {
  'boundary-discount': {
    id: 'boundary-discount',
    shortLabel: '1. Boundary (>= vs >)',
    title: 'Off-by-One Boundary Mutant',
    fnSignature: 'apply_tier_discount(amount: int) -> int',
    codeLines: [
      'if amount >= 100:',
      '    return amount - 15',
      'return amount',
    ],
    baseTests: [
      'assert apply_tier_discount(150) == 135',
      'assert apply_tier_discount(50) == 50',
    ],
    enhancedTestLabel: '+ Boundary Test (100 -> 85)',
    enhancedTests: [
      'assert apply_tier_discount(150) == 135',
      'assert apply_tier_discount(50) == 50',
      'assert apply_tier_discount(100) == 85',
    ],
    lineCovPct: 100,
    branchCovPct: 100,
    questionStem:
      'Inputs 150 and 50 hit 100% Line and 100% Branch coverage. Predict what happens when mutants M1 (>= to >), M2 (100 to 101), and M3 (- to +) execute against this suite.',
    truth: 'some-survived',
    mutants: [
      {
        id: 'M1',
        opTag: 'ROR',
        mutation: '>=  ->  >',
        lineLabel: 'L1: if amount > 100',
        baseStatus: 'survived',
        fixedStatus: 'killed',
        traceNote: '150>100 (T), 50>100 (F): passes both tests!',
        fixedTraceNote: 'Input 100 returns 100 != 85 -> KILLED!',
      },
      {
        id: 'M2',
        opTag: 'CR',
        mutation: '100  ->  101',
        lineLabel: 'L1: if amount >= 101',
        baseStatus: 'survived',
        fixedStatus: 'killed',
        traceNote: '150>=101 (T), 50>=101 (F): boundary untested!',
        fixedTraceNote: 'Input 100 returns 100 != 85 -> KILLED!',
      },
      {
        id: 'M3',
        opTag: 'AOR',
        mutation: '-  ->  +',
        lineLabel: 'L2: return amount + 15',
        baseStatus: 'killed',
        fixedStatus: 'killed',
        traceNote: 'Input 150 returns 165 != 135 -> KILLED!',
        fixedTraceNote: 'Input 150 returns 165 != 135 -> KILLED!',
      },
    ],
    stepSummaries: [
      'Inspect the discount function and the 2-test suite (150 and 50). Before running coverage or mutants, predict whether the test suite kills all 3 mutants, leaves survivors, or hits an equivalent mutant.',
      'Running the base suite executes every line (3/3) and both branches (True on 150, False on 50): 100% Line & 100% Branch coverage—yet structural coverage never checks the exact threshold 100.',
      'Injecting 3 AST mutants: M3 (- to +) fails immediately on 150 (165 != 135), but M1 (>= to >) and M2 (100 to 101) produce identical outputs on 150 and 50 and SURVIVE.',
      'Mutation Score is only 33.3% (1/3) despite 100% Branch coverage! Toggle "+ Boundary Test (100 -> 85)" above to watch M1 and M2 flip from SURVIVED to KILLED (100% score).',
    ],
    verdictSummary: 'Base suite: 100% Line/Branch coverage, 33.3% Mutation Score (1 killed, 2 survived).',
    enhancedVerdictSummary: 'With boundary test (100 -> 85): 100% Mutation Score (3/3 killed).',
  },
  'weak-oracle-auth': {
    id: 'weak-oracle-auth',
    shortLabel: '2. Weak Oracle (is not None)',
    title: '100% Coverage With Weak Assertions',
    fnSignature: 'compute_tax(subtotal: int, rate: int) -> int',
    codeLines: [
      'if subtotal <= 0:',
      '    return 0',
      'return (subtotal * rate) // 100',
    ],
    baseTests: [
      'assert compute_tax(0, 10) == 0',
      'assert compute_tax(200, 10) is not None',
    ],
    enhancedTestLabel: '+ Exact Oracle & Negative Input',
    enhancedTests: [
      'assert compute_tax(-5, 10) == 0',
      'assert compute_tax(200, 10) == 20',
    ],
    lineCovPct: 100,
    branchCovPct: 100,
    questionStem:
      'Test 1 checks compute_tax(0, 10) == 0; Test 2 only asserts compute_tax(200, 10) is not None. Predict what happens to M1 (<= to <), M2 (* to +), and M3 (// to *).',
    truth: 'some-survived',
    mutants: [
      {
        id: 'M1',
        opTag: 'ROR',
        mutation: '<=  ->  <',
        lineLabel: 'L1: if subtotal < 0',
        baseStatus: 'survived',
        fixedStatus: 'killed',
        traceNote: 'subtotal=0 falls through to (0*10)//100 == 0!',
        fixedTraceNote: 'Input -5 falls through to (-5*10)//100 != 0 -> KILLED!',
      },
      {
        id: 'M2',
        opTag: 'AOR',
        mutation: '*  ->  +',
        lineLabel: 'L3: (subtotal + rate) // 100',
        baseStatus: 'survived',
        fixedStatus: 'killed',
        traceNote: 'Returns 2; "is not None" still passes!',
        fixedTraceNote: 'Returns 2 != 20 -> KILLED!',
      },
      {
        id: 'M3',
        opTag: 'AOR',
        mutation: '//  ->  *',
        lineLabel: 'L3: (subtotal * rate) * 100',
        baseStatus: 'survived',
        fixedStatus: 'killed',
        traceNote: 'Returns 200000; "is not None" still passes!',
        fixedTraceNote: 'Returns 200000 != 20 -> KILLED!',
      },
    ],
    stepSummaries: [
      'Inspect compute_tax and its two assertions. Notice the second test only checks "is not None" and never passes a negative subtotal. Predict the mutation testing outcome.',
      'Both lines and both branches of the if-statement execute: 100% Line and 100% Branch coverage! A traditional coverage gate in CI merges this PR without complaint.',
      'All 3 mutants survive! M2 and M3 corrupt the arithmetic completely, yet "is not None" passes; M1 misses subtotal == 0 because (0 * 10) // 100 coincidentally evaluates to 0.',
      '0% Mutation Score (0/3 killed) exposes "assertion-free" coverage theater. Toggle "+ Exact Oracle & Negative Input" to verify exact output 20 and negative input -5.',
    ],
    verdictSummary: 'Base suite: 100% Line/Branch coverage, 0% Mutation Score (0/3 killed — weak oracle!).',
    enhancedVerdictSummary: 'With exact value oracle & negative check: 100% Mutation Score (3/3 killed).',
  },
  'mcdc-compound-guard': {
    id: 'mcdc-compound-guard',
    shortLabel: '3. Compound Guard (MC/DC)',
    title: 'Branch Coverage vs. MC/DC & Boolean Mutants',
    fnSignature: 'can_withdraw(bal: int, frozen: bool, over: bool) -> bool',
    codeLines: [
      'return (bal > 0 and not frozen) or over',
    ],
    baseTests: [
      'assert can_withdraw(100, False, False) is True',
      'assert can_withdraw(0, True, False) is False',
    ],
    enhancedTestLabel: '+ MC/DC Independence Vectors',
    enhancedTests: [
      'assert can_withdraw(100, False, False) is True',
      'assert can_withdraw(0, True, False) is False',
      'assert can_withdraw(0, False, False) is False',
      'assert can_withdraw(0, True, True) is True',
    ],
    lineCovPct: 100,
    branchCovPct: 100,
    questionStem:
      'Two tests cover both True and False outcomes of the decision (100% Branch coverage). Predict what happens to M1 (and -> or), M2 (drop or over), and M3 (not frozen -> frozen).',
    truth: 'some-survived',
    mutants: [
      {
        id: 'M1',
        opTag: 'COR',
        mutation: 'and  ->  or',
        lineLabel: 'L1: (bal > 0 or not frozen) or over',
        baseStatus: 'survived',
        fixedStatus: 'killed',
        traceNote: '(100,F,F)->T, (0,T,F)->F: bal & frozen moved together!',
        fixedTraceNote: '(0,False,False) returns True != False -> KILLED!',
      },
      {
        id: 'M2',
        opTag: 'SDL',
        mutation: 'or over  ->  or False',
        lineLabel: 'L1: (bal > 0 and not frozen) or False',
        baseStatus: 'survived',
        fixedStatus: 'killed',
        traceNote: 'Both base tests have over=False -> never tested!',
        fixedTraceNote: '(0,True,True) returns False != True -> KILLED!',
      },
      {
        id: 'M3',
        opTag: 'UOI',
        mutation: 'not frozen  ->  frozen',
        lineLabel: 'L1: (bal > 0 and frozen) or over',
        baseStatus: 'killed',
        fixedStatus: 'killed',
        traceNote: '(100,False,False) returns False != True -> KILLED!',
        fixedTraceNote: '(100,False,False) returns False != True -> KILLED!',
      },
    ],
    stepSummaries: [
      'A compound boolean decision combines 3 atomic conditions (bal > 0, not frozen, over). Two tests hit both decision outcomes (True and False). Predict the mutant survival behavior.',
      '100% Line and 100% Branch coverage achieved with just 2 tests—because Branch coverage only checks whether the entire expression evaluated to True once and False once.',
      'Because bal > 0 and not frozen flipped simultaneously between test 1 and test 2, M1 (and -> or) survives! Because over was always False, M2 (removing or over) also survives!',
      '33.3% Mutation Score (1/3) proves Branch coverage is blind to masked conditions. Adding MC/DC independence pairs (0, False, False) and (0, True, True) kills M1 and M2 (100%).',
    ],
    verdictSummary: 'Branch-only suite: 100% Branch coverage, 33.3% Mutation Score (masked conditions!).',
    enhancedVerdictSummary: 'With MC/DC independence vectors: 100% Mutation Score (3/3 killed).',
  },
  'equivalent-mutant': {
    id: 'equivalent-mutant',
    shortLabel: '4. Equivalent Mutant',
    title: 'Semantic Equivalence vs. Killable Fault',
    fnSignature: 'clamp_max(x: int, limit: int) -> int',
    codeLines: [
      'if x > limit:',
      '    return limit',
      'return x',
    ],
    baseTests: [
      'assert clamp_max(12, 10) == 10',
      'assert clamp_max(10, 10) == 10',
      'assert clamp_max(4, 10) == 4',
    ],
    lineCovPct: 100,
    branchCovPct: 100,
    questionStem:
      'Tests cover x > limit, x == limit, and x < limit. Mutant M1 changes (x > limit) to (x >= limit), while M2 changes (return limit) to (return x). Can any test input kill M1?',
    truth: 'equivalent',
    mutants: [
      {
        id: 'M1',
        opTag: 'ROR',
        mutation: '>  ->  >=',
        lineLabel: 'L1: if x >= limit',
        baseStatus: 'equivalent',
        fixedStatus: 'equivalent',
        traceNote: 'When x == limit, return limit == return x for ALL inputs!',
        fixedTraceNote: 'When x == limit, return limit == return x for ALL inputs!',
      },
      {
        id: 'M2',
        opTag: 'VAR',
        mutation: 'limit  ->  x',
        lineLabel: 'L2: return x',
        baseStatus: 'killed',
        fixedStatus: 'killed',
        traceNote: 'clamp_max(12, 10) returns 12 != 10 -> KILLED!',
        fixedTraceNote: 'clamp_max(12, 10) returns 12 != 10 -> KILLED!',
      },
    ],
    stepSummaries: [
      'All three boundary regions (12 > 10, 10 == 10, 4 < 10) have exact equality assertions. Predict what happens to M1 (> to >=) and M2 (return limit to return x).',
      'Structural coverage is 100% Line and 100% Branch, and even the boundary x == limit is explicitly asserted.',
      'M2 is killed immediately by (12, 10). M1 alters control flow when x == limit, taking the if-branch to return limit instead of falling through to return x—which is the exact same integer!',
      'M1 is an Equivalent Mutant: semantically identical across all (x, limit) pairs. Effective Mutation Score excludes confirmed equivalents: 1 / (2 - 1) = 100% (raw score 50%).',
    ],
    verdictSummary: 'M1 is Equivalent (unkillable on all inputs). Effective Mutation Score = 1 / (2 - 1) = 100%.',
  },
};

const STEP_LABELS = [
  '0. Inspect & Predict',
  '1. Run Coverage',
  '2. Inject Mutants',
  '3. Score & Verdict',
] as const;

export function MutationCoverageLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('boundary-discount');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [useEnhancedTests, setUseEnhancedTests] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const activeTests =
    useEnhancedTests && preset.enhancedTests ? preset.enhancedTests : preset.baseTests;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setUseEnhancedTests(false);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.mut-anim-target',
        { opacity: 0.55, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, useEnhancedTests, reducedMotion] }
  );

  const showCoverage = step >= 1;
  const showMutants = step >= 2;
  const showVerdict = step >= 3;

  const resolvedStatuses = preset.mutants.map((m) =>
    !showMutants
      ? ('pending' as const)
      : useEnhancedTests
      ? m.fixedStatus
      : m.baseStatus
  );

  const killedCount = resolvedStatuses.filter((s) => s === 'killed').length;
  const equivCount = resolvedStatuses.filter((s) => s === 'equivalent').length;
  const survivedCount = resolvedStatuses.filter((s) => s === 'survived').length;
  const denom = Math.max(1, preset.mutants.length - equivCount);
  const effectiveScorePct = Math.round((killedCount / denom) * 100);

  const effectiveTruth: PredictionChoice =
    useEnhancedTests && preset.truth === 'some-survived' ? 'all-killed' : preset.truth;

  const predictionMatched = prediction !== null && prediction === effectiveTruth;

  const choiceLabels: Record<PredictionChoice, string> = {
    'all-killed': '100% Killed (Strong Suite)',
    'some-survived': 'Mutants Survive (Weak Tests)',
    equivalent: 'Equivalent Mutant (Unkillable)',
  };

  const bannerClass = !showVerdict
    ? ''
    : effectiveTruth === 'all-killed'
    ? 'lab-banner--ok'
    : effectiveTruth === 'equivalent'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const statusColors = (st: MutantStatus) => {
    if (st === 'killed') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)', badge: 'KILLED' };
    if (st === 'survived') return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)', badge: 'SURVIVED' };
    if (st === 'equivalent') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)', badge: 'EQUIV' };
    return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text-muted)', badge: 'PENDING' };
  };

  return (
    <CustomLab
      title="Interactive Lab: Structural Coverage vs. Mutation Testing"
      badge="POE Simulator"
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
              setUseEnhancedTests(false);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Scenario Presets + Optional Fix Toggle */}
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

          {preset.enhancedTestLabel && (
            <button
              type="button"
              className={`step-btn ${useEnhancedTests ? 'active' : ''}`}
              onClick={() => setUseEnhancedTests((v) => !v)}
            >
              {useEnhancedTests ? `✓ ${preset.enhancedTestLabel}` : preset.enhancedTestLabel}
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
            {(['all-killed', 'some-survived', 'equivalent'] as PredictionChoice[]).map((choice) => (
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

        {/* Interactive SVG Pipeline Diagram */}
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
              {preset.title} — <span style={{ color: 'var(--accent)' }}>{preset.fnSignature}</span>
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.71rem' }}>
              ROR = Relational · AOR = Arithmetic · COR = Conditional · SDL = Deletion · CR = Constant · UOI = Unary · VAR = Variable
            </span>
          </div>

          <svg
            viewBox="0 0 820 262"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Coverage and mutation testing simulation for ${preset.title}`}
          >
            <defs>
              <marker id="mut-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
            </defs>

            {/* Left Container: Function + Tests */}
            <rect
              x="12"
              y="10"
              width="252"
              height="242"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x="26" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
              1. Source Code &amp; Test Suite
            </text>

            {/* Source code box */}
            <rect
              x="24"
              y="42"
              width="228"
              height="74"
              rx="6"
              fill="var(--bg-code)"
              stroke="var(--border)"
              strokeWidth="1.2"
            />
            {preset.codeLines.map((line, i) => (
              <text
                key={`code-${i}`}
                x="33"
                y={60 + i * 18}
                fontSize="10"
                fontFamily="var(--font-mono)"
                fill="var(--text)"
              >
                L{i + 1}: {line}
              </text>
            ))}

            {/* Test suite box */}
            <text x="26" y="135" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
              Active Assertions ({activeTests.length})
            </text>
            <rect
              x="24"
              y="143"
              width="228"
              height="96"
              rx="6"
              fill="var(--bg-subtle)"
              stroke={useEnhancedTests ? 'var(--ok-border)' : 'var(--border)'}
              strokeWidth="1.2"
            />
            {activeTests.map((t, i) => (
              <text
                key={`test-${i}`}
                x="31"
                y={161 + i * 20}
                fontSize="8.8"
                fontFamily="var(--font-mono)"
                fill={i >= preset.baseTests.length ? 'var(--ok)' : 'var(--text-secondary)'}
                fontWeight={i >= preset.baseTests.length ? '700' : '500'}
              >
                {t.replace('assert ', '')}
              </text>
            ))}

            {/* Connector 1 -> 2 */}
            <line
              x1="264"
              y1="130"
              x2="282"
              y2="130"
              stroke="var(--accent)"
              strokeWidth="1.8"
              markerEnd="url(#mut-arr)"
            />

            {/* Center Container: Coverage + Mutants */}
            <rect
              x="286"
              y="10"
              width="280"
              height="242"
              rx="10"
              fill="var(--bg-elevated)"
              stroke={showCoverage ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth="1.5"
            />
            <text x="300" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
              2. Coverage vs. Syntax Tree (AST) Mutants
            </text>

            {/* Coverage gauges */}
            <rect
              x="298"
              y="40"
              width="124"
              height="28"
              rx="6"
              fill={showCoverage ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={showCoverage ? 'var(--ok-border)' : 'var(--border)'}
            />
            <text
              x="360"
              y="58"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={showCoverage ? 'var(--ok)' : 'var(--text-muted)'}
            >
              Line: {showCoverage ? `${preset.lineCovPct}%` : '—'}
            </text>

            <rect
              x="430"
              y="40"
              width="124"
              height="28"
              rx="6"
              fill={showCoverage ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={showCoverage ? 'var(--ok-border)' : 'var(--border)'}
            />
            <text
              x="492"
              y="58"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={showCoverage ? 'var(--ok)' : 'var(--text-muted)'}
            >
              Branch: {showCoverage ? `${preset.branchCovPct}%` : '—'}
            </text>

            {/* Mutant rows */}
            {preset.mutants.map((m, idx) => {
              const st = resolvedStatuses[idx];
              const col = statusColors(st);
              const rowY = 78 + idx * 56;
              return (
                <g key={m.id} className="mut-anim-target">
                  <rect
                    x="298"
                    y={rowY}
                    width="256"
                    height="48"
                    rx="7"
                    fill={col.fill}
                    stroke={col.stroke}
                    strokeWidth="1.4"
                  />
                  {/* Operator pill inside left side of row */}
                  <rect
                    x="306"
                    y={rowY + 8}
                    width="54"
                    height="18"
                    rx="4"
                    fill="var(--bg-elevated)"
                    stroke={col.stroke}
                    strokeWidth="1"
                  />
                  <text
                    x="333"
                    y={rowY + 20}
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={col.text}
                  >
                    {m.id}·{m.opTag}
                  </text>
                  <text
                    x="368"
                    y={rowY + 20}
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {m.mutation}
                  </text>
                  <text
                    x="306"
                    y={rowY + 39}
                    fontSize="8.6"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-secondary)"
                  >
                    {showMutants
                      ? useEnhancedTests
                        ? m.fixedTraceNote
                        : m.traceNote
                      : m.lineLabel}
                  </text>
                </g>
              );
            })}

            {/* Connector 2 -> 3 */}
            <line
              x1="566"
              y1="130"
              x2="584"
              y2="130"
              stroke="var(--accent)"
              strokeWidth="1.8"
              markerEnd="url(#mut-arr)"
            />

            {/* Right Container: Mutant Verdicts & Score */}
            <rect
              x="588"
              y="10"
              width="220"
              height="242"
              rx="10"
              fill="var(--bg-elevated)"
              stroke={
                !showVerdict
                  ? 'var(--border-strong)'
                  : effectiveScorePct === 100
                  ? 'var(--ok)'
                  : 'var(--danger)'
              }
              strokeWidth="1.6"
            />
            <text x="602" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
              3. Mutant Outcomes &amp; Score
            </text>

            {/* Per-mutant verdict badges */}
            {preset.mutants.map((m, idx) => {
              const st = resolvedStatuses[idx];
              const col = statusColors(st);
              const rowY = 78 + idx * 56;
              return (
                <g key={`v-${m.id}`} className="mut-anim-target">
                  <rect
                    x="602"
                    y={rowY + 4}
                    width="192"
                    height="40"
                    rx="7"
                    fill={col.fill}
                    stroke={col.stroke}
                    strokeWidth="1.4"
                  />
                  <text
                    x="616"
                    y={rowY + 28}
                    fontSize="10.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {m.id}
                  </text>
                  <rect
                    x="706"
                    y={rowY + 12}
                    width="76"
                    height="22"
                    rx="5"
                    fill={col.stroke}
                  />
                  <text
                    x="744"
                    y={rowY + 26}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="#ffffff"
                  >
                    {col.badge}
                  </text>
                </g>
              );
            })}

            {/* Effective Mutation Score summary pill at top of panel 3 */}
            <rect
              x="602"
              y="40"
              width="192"
              height="28"
              rx="6"
              fill={
                !showMutants
                  ? 'var(--bg-subtle)'
                  : effectiveScorePct === 100
                  ? 'var(--ok-soft)'
                  : 'var(--danger-soft)'
              }
              stroke={
                !showMutants
                  ? 'var(--border)'
                  : effectiveScorePct === 100
                  ? 'var(--ok-border)'
                  : 'var(--danger-border)'
              }
            />
            <text
              x="698"
              y="58"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={
                !showMutants
                  ? 'var(--text-muted)'
                  : effectiveScorePct === 100
                  ? 'var(--ok)'
                  : 'var(--danger)'
              }
            >
              {showMutants
                ? `MutScore: ${effectiveScorePct}% (${killedCount}/${denom})`
                : 'MutScore: awaiting run'}
            </text>
          </svg>
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && effectiveScorePct === 100 && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && effectiveScorePct < 100 && survivedCount > 0 && (
                <ShieldAlert size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && equivCount > 0 && survivedCount === 0 && effectiveScorePct < 100 && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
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
                  {useEnhancedTests && preset.enhancedVerdictSummary
                    ? preset.enhancedVerdictSummary
                    : preset.verdictSummary}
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
