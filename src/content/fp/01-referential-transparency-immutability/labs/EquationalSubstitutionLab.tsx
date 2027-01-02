import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, RotateCcw, ArrowRight, Sparkles, CheckCircle2, AlertTriangle } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'pure' | 'impure';
type ScenarioId = 'doubleAdd' | 'cartDiscount' | 'logPipeline';

interface ReductionStep {
  label: string;
  expr: string;
  highlight: string;
  rule: string;
  envNote: string;
  ok: boolean;
}

interface Scenario {
  id: ScenarioId;
  title: string;
  summary: string;
  pureSteps: ReductionStep[];
  impureSteps: ReductionStep[];
  pureAnswer: string;
  impureDirect: string;
  impureRefactored: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 'doubleAdd',
    title: 'Shared Expression Refactor (let y = f(x))',
    summary: 'Can you replace f(3) + f(3) with let y = f(3) in y + y?',
    pureAnswer: '8 + 8 = 16 (identical either way)',
    impureDirect: 'call 1 returns 4, call 2 returns 5 -> 4 + 5 = 9',
    impureRefactored: 'call 1 returns 4, reused twice -> 4 + 4 = 8',
    pureSteps: [
      {
        label: 'Start expression',
        expr: 'double(addOne(3)) + double(addOne(3))',
        highlight: 'addOne(x) = x + 1,  double(n) = n * 2',
        rule: 'Initial',
        envNote: 'Heap/global state: none (pure math functions)',
        ok: true,
      },
      {
        label: 'Inline addOne(3) on left',
        expr: 'double(3 + 1) + double(addOne(3))',
        highlight: 'addOne(3)  ==>  4',
        rule: 'beta-reduction',
        envNote: 'Replacing equals with equals preserves meaning.',
        ok: true,
      },
      {
        label: 'Name shared subexpression y',
        expr: 'let y = double(4) in y + y',
        highlight: 'CSE (Common Subexpression Elimination)',
        rule: 'Referential transparency',
        envNote: 'Compiler evaluates double(4) once and reuses 8.',
        ok: true,
      },
      {
        label: 'Evaluate double(4)',
        expr: 'let y = 8 in y + y',
        highlight: '4 * 2 = 8',
        rule: 'Arithmetic',
        envNote: 'No hidden counter changed; safe to cache or parallelize.',
        ok: true,
      },
      {
        label: 'Final normal form',
        expr: '16',
        highlight: '8 + 8 = 16',
        rule: 'Done',
        envNote: 'Matches direct evaluation double(4) + double(4) = 16.',
        ok: true,
      },
    ],
    impureSteps: [
      {
        label: 'Start expression',
        expr: 'nextId() + nextId()    [counter = 3]',
        highlight: 'nextId() { counter += 1; return counter; }',
        rule: 'Initial',
        envNote: 'Mutable global cell counter = 3.',
        ok: true,
      },
      {
        label: 'Direct evaluation: 1st call',
        expr: '4 + nextId()           [counter = 4]',
        highlight: 'first nextId() mutated counter: 3 -> 4',
        rule: 'Side effect #1',
        envNote: 'Calling nextId() changed the meaning of the second call.',
        ok: false,
      },
      {
        label: 'Direct evaluation: 2nd call',
        expr: '4 + 5 = 9              [counter = 5]',
        highlight: 'second nextId() mutated counter: 4 -> 5',
        rule: 'Side effect #2',
        envNote: 'Two identical syntax trees produced 4 and 5!',
        ok: false,
      },
      {
        label: 'Attempted refactor: let y = nextId()',
        expr: 'let y = nextId() in y + y   [counter = 4]',
        highlight: 'y binds to 4, counter only incremented once',
        rule: 'CSE breaks program!',
        envNote: 'Result becomes 4 + 4 = 8 != 9. Substitution model FAILED.',
        ok: false,
      },
    ],
  },
  {
    id: 'cartDiscount',
    title: 'Pipeline Stage Reordering (map & filter)',
    summary: 'Does moving map(applyTax) before filter(inStock) change the result?',
    pureAnswer: '[110, 220] in both orders',
    impureDirect: 'auditLog has 2 entries ([100, 200])',
    impureRefactored: 'auditLog has 3 entries ([100, 50, 200]) — leaked out-of-stock item!',
    pureSteps: [
      {
        label: 'Input cart items',
        expr: '[{p: 100, ok: true}, {p: 50, ok: false}, {p: 200, ok: true}]',
        highlight: 'filter(ok) |> map(p => p * 1.1)',
        rule: 'Initial',
        envNote: 'Immutable records; no mutation or logging inside stages.',
        ok: true,
      },
      {
        label: 'Filter keeps in-stock items',
        expr: '[{p: 100, ok: true}, {p: 200, ok: true}]',
        highlight: '50 dropped cleanly',
        rule: 'filter predicate',
        envNote: 'No discarded item can affect any observable output.',
        ok: true,
      },
      {
        label: 'Map applies 10% tax',
        expr: '[110, 220]',
        highlight: '100 * 1.1 = 110,  200 * 1.1 = 220',
        rule: 'map transform',
        envNote: 'If we swap to map then filter, final list is still [110, 220].',
        ok: true,
      },
      {
        label: 'Fusion equivalence',
        expr: 'map(tax) . filter(ok)  ==  filter(ok) . map(tax)',
        highlight: 'Pure law holds unconditionally',
        rule: 'Equational law',
        envNote: 'Safe to fuse or reorder for cache locality & SIMD.',
        ok: true,
      },
    ],
    impureSteps: [
      {
        label: 'Input cart items',
        expr: '[{p: 100, ok: true}, {p: 50, ok: false}, {p: 200, ok: true}]',
        highlight: 'taxWithAudit(x) { audit.push(x.p); return x.p * 1.1; }',
        rule: 'Initial',
        envNote: 'Hidden shared array audit = []',
        ok: true,
      },
      {
        label: 'Original order: filter -> map',
        expr: 'result = [110, 220]   |   audit = [100, 200]',
        highlight: 'Item 50 never reached taxWithAudit',
        rule: 'Observable effect #1',
        envNote: 'Billing audit matches charged items.',
        ok: true,
      },
      {
        label: 'Swapped order: map -> filter',
        expr: 'result = [110, 220]   |   audit = [100, 50, 200]',
        highlight: 'Item 50 WAS pushed to audit before being filtered!',
        rule: 'Effect leak!',
        envNote: 'Return value matched, yet external state silently corrupted.',
        ok: false,
      },
    ],
  },
  {
    id: 'logPipeline',
    title: 'Curried Specialization (partial application)',
    summary: 'Fix the base rate once with makeScaler(2), then map across values.',
    pureAnswer: '[20, 40, 60] (reusable pure closure)',
    impureDirect: 'multiplier mutated mid-flight -> [20, 60, 120]',
    impureRefactored: 'captured snapshot -> [20, 40, 60] (inconsistent!)',
    pureSteps: [
      {
        label: 'Curried definition',
        expr: 'scale = factor => x => factor * x',
        highlight: 'Type: Int -> (Int -> Int)',
        rule: 'Currying',
        envNote: 'Each call takes one argument and returns a new function.',
        ok: true,
      },
      {
        label: 'Partial application',
        expr: 'double = scale(2)   ==>   x => 2 * x',
        highlight: 'Substitute factor := 2',
        rule: 'beta-reduction',
        envNote: 'Immutable binding: 2 can never change underneath double.',
        ok: true,
      },
      {
        label: 'Map across immutable list',
        expr: 'map(double, [10, 20, 30])',
        highlight: '[double(10), double(20), double(30)]',
        rule: 'Higher-order map',
        envNote: 'Safe to execute element transforms on separate CPU cores.',
        ok: true,
      },
      {
        label: 'Final normal form',
        expr: '[20, 40, 60]',
        highlight: 'All 3 outputs deterministic',
        rule: 'Done',
        envNote: 'Referentially transparent at every step of the pipeline.',
        ok: true,
      },
    ],
    impureSteps: [
      {
        label: 'Closure capturing mutable box',
        expr: 'let k = 2; scale = x => k * x',
        highlight: 'k lives on mutable heap cell',
        rule: 'Mutable capture',
        envNote: 'Closure holds a reference to k, not the value 2.',
        ok: true,
      },
      {
        label: 'First element evaluated',
        expr: 'scale(10) = 20   (meanwhile worker sets k = 3)',
        highlight: 'k changed concurrently: 2 -> 3',
        rule: 'Race / mutation',
        envNote: 'Caller never passed a new argument to scale!',
        ok: false,
      },
      {
        label: 'Second & third elements',
        expr: 'scale(20) = 60,  scale(30) = 90  (or 120 if k = 4)',
        highlight: '[20, 60, 120] != [20, 40, 60]',
        rule: 'Broken invariant',
        envNote: 'Cannot substitute scale(2) with (x => 2 * x).',
        ok: false,
      },
    ],
  },
];

export function EquationalSubstitutionLab() {
  const { reducedMotion } = useSlidePlayback();
  const [scenarioId, setScenarioId] = useState<ScenarioId>('doubleAdd');
  const [mode, setMode] = useState<LabMode>('pure');
  const [stepIdx, setStepIdx] = useState(0);
  const exprRef = useRef<HTMLDivElement>(null);

  const scenario = useMemo(
    () => SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0],
    [scenarioId]
  );

  const steps = mode === 'pure' ? scenario.pureSteps : scenario.impureSteps;
  const clampedIdx = Math.min(stepIdx, steps.length - 1);
  const current = steps[clampedIdx];

  useEffect(() => {
    if (!exprRef.current || reducedMotion) return;
    gsap.fromTo(
      exprRef.current,
      { opacity: 0.45, y: 6 },
      { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }
    );
  }, [scenarioId, mode, clampedIdx, reducedMotion]);

  const handleSelectScenario = (id: ScenarioId) => {
    setScenarioId(id);
    setStepIdx(0);
  };

  const handleSelectMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setStepIdx(0);
  };

  return (
    <CustomLab
      title="Substitution Model & Referential Transparency Lab"
      badge="Interactive Rewriter"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="step-btn"
            onClick={() => setStepIdx(0)}
            aria-label="Reset steps"
          >
            <RotateCcw size={13} /> Reset
          </button>
          <button
            type="button"
            className="step-btn primary"
            disabled={clampedIdx >= steps.length - 1}
            onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
          >
            <Play size={13} /> Step Rewrite
          </button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div className="step-pills" style={{ margin: 0 }}>
            {SCENARIOS.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`step-pill ${scenarioId === s.id ? 'active' : ''}`}
                onClick={() => handleSelectScenario(s.id)}
              >
                {s.title}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.35rem' }}>
            <button
              type="button"
              className={`step-btn ${mode === 'pure' ? 'active' : ''}`}
              onClick={() => handleSelectMode('pure')}
            >
              <CheckCircle2 size={13} style={{ color: 'var(--ok)' }} /> Pure Function
            </button>
            <button
              type="button"
              className={`step-btn ${mode === 'impure' ? 'active' : ''}`}
              onClick={() => handleSelectMode('impure')}
            >
              <AlertTriangle size={13} style={{ color: 'var(--danger)' }} /> Impure (Side Effect)
            </button>
          </div>
        </div>

        <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
          <strong style={{ color: 'var(--text)' }}>Question:</strong> {scenario.summary}
        </div>

        <div
          ref={exprRef}
          className="panel-box"
          style={{
            borderColor: current.ok ? 'var(--ok-border)' : 'var(--danger-border)',
            background: current.ok ? 'var(--ok-soft)' : 'var(--danger-soft)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '0.4rem',
              flexWrap: 'wrap',
            }}
          >
            <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: current.ok ? 'var(--ok)' : 'var(--danger)' }}>
              STEP {clampedIdx + 1} / {steps.length} · {current.label}
            </span>
            <span
              className="status-pill"
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text)',
                fontSize: '0.72rem',
              }}
            >
              Rule: {current.rule}
            </span>
          </div>

          <div
            className="mono"
            style={{
              fontSize: '1.02rem',
              fontWeight: 700,
              color: 'var(--text)',
              padding: '0.6rem 0.75rem',
              background: 'var(--bg-elevated)',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border)',
              overflowX: 'auto',
            }}
          >
            {current.expr}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginTop: '0.55rem',
              fontSize: '0.82rem',
              color: 'var(--text-secondary)',
              flexWrap: 'wrap',
            }}
          >
            <ArrowRight size={14} style={{ color: current.ok ? 'var(--ok)' : 'var(--danger)', flexShrink: 0 }} />
            <span className="mono" style={{ fontWeight: 600 }}>{current.highlight}</span>
            <span style={{ color: 'var(--text-muted)' }}>— {current.envNote}</span>
          </div>
        </div>

        <div className="lab-grid-2" style={{ gap: '0.75rem' }}>
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
              <Sparkles size={13} style={{ display: 'inline', marginRight: 5 }} />
              Equational Substitution (Pure)
            </div>
            <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--text)' }}>
              {scenario.pureAnswer}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              Compiler may inline, cache, reorder, or parallelize without changing observable behavior.
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
              <AlertTriangle size={13} style={{ display: 'inline', marginRight: 5 }} />
              Impure Substitution Failure
            </div>
            <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text)' }}>
              Direct: {scenario.impureDirect}
            </div>
            <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--danger)', marginTop: '0.18rem' }}>
              Refactored: {scenario.impureRefactored}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginRight: '0.25rem' }}>
            Jump to rewrite step:
          </span>
          {steps.map((s, idx) => (
            <button
              key={`${mode}-${scenarioId}-${s.label}`}
              type="button"
              className={`step-btn ${idx === clampedIdx ? 'active' : ''}`}
              onClick={() => setStepIdx(idx)}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </CustomLab>
  );
}
