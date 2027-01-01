import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, RotateCcw, ShieldAlert, ShieldCheck, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface UnifyStep {
  title: string;
  queue: string[];
  theta: Record<string, string>;
  status: 'normal' | 'ok' | 'fault';
  message: string;
}

interface UnifyPreset {
  id: 'clean-mgu' | 'occurs-trap' | 'symbol-clash';
  label: string;
  termA: string;
  termB: string;
  supportsOccursToggle?: boolean;
  stepsOccursOn: UnifyStep[];
  stepsOccursOff?: UnifyStep[];
}

interface ResolutionStep {
  title: string;
  clauseLeft: string;
  clauseRight: string;
  mgu: string;
  resolvent: string;
  rule: string;
  status: 'normal' | 'ok';
}

interface ResolutionPreset {
  id: 'alice-milo' | 'factoring-proof';
  label: string;
  clauses: string[];
  steps: ResolutionStep[];
}

const UNIFY_PRESETS: UnifyPreset[] = [
  {
    id: 'clean-mgu',
    label: '1. Clean MGU: P(f(X, g(Y)), Y) ≟ P(f(h(a), g(Z)), Z)',
    termA: 'P(f(X, g(Y)), Y)',
    termB: 'P(f(h(a), g(Z)), Z)',
    stepsOccursOn: [
      {
        title: 'Initialize Equation Queue',
        queue: ['P(f(X, g(Y)), Y) ≟ P(f(h(a), g(Z)), Z)'],
        theta: {},
        status: 'normal',
        message: 'Start with empty substitution θ = {} and the top-level predicate pair.',
      },
      {
        title: 'Decompose Predicate P/2',
        queue: ['f(X, g(Y)) ≟ f(h(a), g(Z))', 'Y ≟ Z'],
        theta: {},
        status: 'normal',
        message: 'Same predicate P with arity 2: push argument pairs onto the unification queue.',
      },
      {
        title: 'Decompose Function f/2',
        queue: ['X ≟ h(a)', 'g(Y) ≟ g(Z)', 'Y ≟ Z'],
        theta: {},
        status: 'normal',
        message: 'Same functor f/2: decompose into X ≟ h(a) and g(Y) ≟ g(Z).',
      },
      {
        title: 'Bind Variable X ↦ h(a) (Occurs Check ✓)',
        queue: ['g(Y) ≟ g(Z)', 'Y ≟ Z'],
        theta: { X: 'h(a)' },
        status: 'normal',
        message: 'X is not inside h(a). Add X ↦ h(a) to θ and apply θ to remaining queue items.',
      },
      {
        title: 'Decompose g/1 & Deduplicate',
        queue: ['Y ≟ Z', 'Y ≟ Z'],
        theta: { X: 'h(a)' },
        status: 'normal',
        message: 'g(Y) ≟ g(Z) strips functor g/1, leaving Y ≟ Z.',
      },
      {
        title: 'Bind Y ↦ Z → Most General Unifier Found!',
        queue: [],
        theta: { X: 'h(a)', Y: 'Z' },
        status: 'ok',
        message: 'Unified term = P(f(h(a), g(Z)), Z). Notice Z stays free — making θ strictly more general than {Z ↦ a}!',
      },
    ],
  },
  {
    id: 'occurs-trap',
    label: '2. Occurs-Check Trap: P(X, f(X)) ≟ P(f(Y), Y)',
    termA: 'P(X, f(X))',
    termB: 'P(f(Y), Y)',
    supportsOccursToggle: true,
    stepsOccursOn: [
      {
        title: 'Decompose P/2',
        queue: ['X ≟ f(Y)', 'f(X) ≟ Y'],
        theta: {},
        status: 'normal',
        message: 'Both predicates are P/2. Split into two argument equations.',
      },
      {
        title: 'Bind X ↦ f(Y) & Substitute into Queue!',
        queue: ['f(f(Y)) ≟ Y'],
        theta: { X: 'f(Y)' },
        status: 'normal',
        message: 'X ∉ vars(f(Y)), so X ↦ f(Y) succeeds. Crucially, we apply {X ↦ f(Y)} to f(X) ≟ Y, turning it into f(f(Y)) ≟ Y!',
      },
      {
        title: 'Occurs Check Catches Cycle: Y ∈ vars(f(f(Y)))!',
        queue: ['Y ≟ f(f(Y))'],
        theta: { X: 'f(Y)' },
        status: 'fault',
        message: 'Sound FOL REJECTS unification! No finite Herbrand term can satisfy Y = f(f(Y)).',
      },
    ],
    stepsOccursOff: [
      {
        title: 'Decompose P/2',
        queue: ['X ≟ f(Y)', 'f(X) ≟ Y'],
        theta: {},
        status: 'normal',
        message: 'Occurs-check is DISABLED (classic Prolog default for O(1) variable binding).',
      },
      {
        title: 'Bind X ↦ f(Y)',
        queue: ['f(f(Y)) ≟ Y'],
        theta: { X: 'f(Y)' },
        status: 'normal',
        message: 'Substitute X ↦ f(Y) into second pair → f(f(Y)) ≟ Y.',
      },
      {
        title: 'UNSOUND CYCLE CREATED: Y ↦ f(f(Y))!',
        queue: [],
        theta: { X: 'f(Y)', Y: 'f(f(Y)) = f(f(f(f(...))))' },
        status: 'fault',
        message: 'Without occurs-check, Prolog accepts a cyclic infinite rational tree! Printing or depth-bounded equality can hang or prove false theorems.',
      },
    ],
  },
  {
    id: 'symbol-clash',
    label: '3. Functor Clash: P(f(X), g(a)) ≟ P(f(b), h(Y))',
    termA: 'P(f(X), g(a))',
    termB: 'P(f(b), h(Y))',
    stepsOccursOn: [
      {
        title: 'Decompose P/2 & f/1',
        queue: ['X ≟ b', 'g(a) ≟ h(Y)'],
        theta: {},
        status: 'normal',
        message: 'Predicates P/2 and functors f/1 match; push remaining arguments.',
      },
      {
        title: 'Bind X ↦ b',
        queue: ['g(a) ≟ h(Y)'],
        theta: { X: 'b' },
        status: 'normal',
        message: 'Bind variable X to constant b.',
      },
      {
        title: 'Functor Clash: g/1 ≠ h/1 → FAIL',
        queue: ['g(a) ≟ h(Y)'],
        theta: { X: 'b' },
        status: 'fault',
        message: 'Different function symbols g and h cannot unify regardless of Y. Unification returns FAIL.',
      },
    ],
  },
];

const RES_PRESETS: ResolutionPreset[] = [
  {
    id: 'alice-milo',
    label: 'Proof A: Alice Loves Milo (Standardize Apart + MGU)',
    clauses: [
      'C1: ¬Cat(x₁) ∨ Animal(x₁)',
      'C2: ¬Animal(x₂) ∨ Loves(Alice, x₂)',
      'C3: Cat(Milo)',
      '¬Q: ¬Loves(Alice, Milo)',
    ],
    steps: [
      {
        title: 'Resolve C1 and C3 on Cat',
        clauseLeft: '¬Cat(x₁) ∨ Animal(x₁)',
        clauseRight: 'Cat(Milo)',
        mgu: '{x₁ ↦ Milo}',
        resolvent: 'C4: Animal(Milo)',
        rule: 'Binary Resolution + MGU',
        status: 'normal',
      },
      {
        title: 'Resolve C2 and C4 on Animal',
        clauseLeft: '¬Animal(x₂) ∨ Loves(Alice, x₂)',
        clauseRight: 'Animal(Milo)',
        mgu: '{x₂ ↦ Milo}',
        resolvent: 'C5: Loves(Alice, Milo)',
        rule: 'Binary Resolution + MGU',
        status: 'normal',
      },
      {
        title: 'Resolve C5 and Negated Query ¬Q',
        clauseLeft: 'Loves(Alice, Milo)',
        clauseRight: '¬Loves(Alice, Milo)',
        mgu: '{} (ground match)',
        resolvent: '□ (Empty Clause — PROVED!)',
        rule: 'Refutation Complete',
        status: 'ok',
      },
    ],
  },
  {
    id: 'factoring-proof',
    label: 'Proof B: Why Binary Resolution Alone Fails Without Factoring',
    clauses: [
      'C1: P(x₁) ∨ P(y₁)',
      'C2: ¬P(x₂) ∨ ¬P(y₂)',
    ],
    steps: [
      {
        title: 'Why Binary Resolution Loops Without Factoring',
        clauseLeft: 'P(x₁) ∨ P(y₁)',
        clauseRight: '¬P(x₂) ∨ ¬P(y₂)',
        mgu: '{x₁ ↦ x₂}',
        resolvent: 'P(y₁) ∨ ¬P(y₂)  (STILL length 2 — never shrinks!)',
        rule: 'Stuck without Factoring',
        status: 'normal',
      },
      {
        title: 'Apply Factoring to C1',
        clauseLeft: 'P(x₁) ∨ P(y₁)',
        clauseRight: '(self-factor)',
        mgu: '{y₁ ↦ x₁}',
        resolvent: 'C3: P(x₁)',
        rule: 'Factoring Rule',
        status: 'normal',
      },
      {
        title: 'Apply Factoring to C2',
        clauseLeft: '¬P(x₂) ∨ ¬P(y₂)',
        clauseRight: '(self-factor)',
        mgu: '{y₂ ↦ x₂}',
        resolvent: 'C4: ¬P(x₂)',
        rule: 'Factoring Rule',
        status: 'normal',
      },
      {
        title: 'Resolve Factored Unit Clauses C3 & C4',
        clauseLeft: 'P(x₁)',
        clauseRight: '¬P(x₂)',
        mgu: '{x₁ ↦ x₂}',
        resolvent: '□ (Empty Clause — PROVED!)',
        rule: 'Binary Resolution',
        status: 'ok',
      },
    ],
  },
];

export function UnificationResolutionLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<'unify' | 'resolve'>('unify');
  const [unifyIdx, setUnifyIdx] = useState(0);
  const [resIdx, setResIdx] = useState(0);
  const [occursCheck, setOccursCheck] = useState(true);
  const [stepIdx, setStepIdx] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  const uPreset = UNIFY_PRESETS[unifyIdx];
  const uSteps =
    uPreset.supportsOccursToggle && !occursCheck && uPreset.stepsOccursOff
      ? uPreset.stepsOccursOff
      : uPreset.stepsOccursOn;
  const rPreset = RES_PRESETS[resIdx];

  const totalSteps = mode === 'unify' ? uSteps.length : rPreset.steps.length;
  const safeStepIdx = Math.min(stepIdx, totalSteps - 1);
  const currentU = uSteps[safeStepIdx];
  const currentR = rPreset.steps[safeStepIdx];

  useEffect(() => {
    if (reducedMotion || !panelRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.fol-anim-box',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' }
      );
    }, panelRef);
    return () => ctx.revert();
  }, [mode, unifyIdx, resIdx, occursCheck, safeStepIdx, reducedMotion]);

  return (
    <CustomLab
      title="First-Order Unification (MGU) & Resolution Stepper Lab"
      badge="Interactive Logic Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'unify' ? 'active' : ''}`}
            onClick={() => {
              setMode('unify');
              setStepIdx(0);
            }}
          >
            Robinson MGU Mode
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'resolve' ? 'active' : ''}`}
            onClick={() => {
              setMode('resolve');
              setStepIdx(0);
            }}
          >
            FOL Resolution Mode
          </button>
          <button type="button" className="step-btn" onClick={() => setStepIdx(0)}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={panelRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {mode === 'unify' ? (
          <>
            <div className="step-pills">
              {UNIFY_PRESETS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  className={`step-pill ${idx === unifyIdx ? 'active' : ''}`}
                  onClick={() => {
                    setUnifyIdx(idx);
                    setStepIdx(0);
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="lab-banner" style={{ padding: '0.45rem 0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="mono" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                  {uPreset.termA} ≟ {uPreset.termB}
                </span>
                {uPreset.supportsOccursToggle && (
                  <button
                    type="button"
                    className={`step-btn ${occursCheck ? 'active' : 'danger-active'}`}
                    onClick={() => {
                      setOccursCheck((v) => !v);
                      setStepIdx(0);
                    }}
                  >
                    {occursCheck ? <ShieldCheck size={13} /> : <ShieldAlert size={13} />}
                    Occurs-Check: {occursCheck ? 'ON (Sound)' : 'OFF (Prolog Trap)'}
                  </button>
                )}
              </div>
              <div className="prim-controls">
                <button
                  type="button"
                  className="step-btn"
                  disabled={safeStepIdx === 0}
                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                >
                  <ChevronLeft size={14} /> Prev
                </button>
                <span className="slide-counter">
                  {safeStepIdx + 1} / {uSteps.length}
                </span>
                <button
                  type="button"
                  className="step-btn primary"
                  disabled={safeStepIdx === uSteps.length - 1}
                  onClick={() => setStepIdx((i) => Math.min(uSteps.length - 1, i + 1))}
                >
                  Next <ChevronRight size={14} />
                </button>
              </div>
            </div>

            <div
              className={`lab-banner fol-anim-box ${
                currentU.status === 'ok'
                  ? 'lab-banner--ok'
                  : currentU.status === 'fault'
                  ? 'lab-banner--danger'
                  : ''
              }`}
            >
              <div style={{ fontSize: '0.83rem' }}>
                <strong>{currentU.title}:</strong> {currentU.message}
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box fol-anim-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Disagreement / Equation Queue</div>
                {currentU.queue.length === 0 ? (
                  <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--ok)' }}>
                    (empty — unification finished!)
                  </div>
                ) : (
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem' }} className="mono">
                    {currentU.queue.map((item, i) => (
                      <li key={`${item}-${i}`}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="panel-box fol-anim-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Current Substitution θ</div>
                {Object.keys(currentU.theta).length === 0 ? (
                  <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    θ = {'{}'} (identity substitution)
                  </div>
                ) : (
                  <div className="kv-list mono" style={{ fontSize: '0.82rem' }}>
                    {Object.entries(currentU.theta).map(([k, v]) => (
                      <div key={k} className="kv-row">
                        <span style={{ fontWeight: 700, color: 'var(--accent)' }}>{k}</span>
                        <span>↦ {v}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="step-pills">
              {RES_PRESETS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  className={`step-pill ${idx === resIdx ? 'active' : ''}`}
                  onClick={() => {
                    setResIdx(idx);
                    setStepIdx(0);
                  }}
                >
                  <Sparkles size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                  {p.label}
                </button>
              ))}
            </div>

            <div className="lab-banner" style={{ padding: '0.45rem 0.75rem' }}>
              <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Clauses: {rPreset.clauses.join('  |  ')}
              </div>
              <div className="prim-controls">
                <button
                  type="button"
                  className="step-btn"
                  disabled={safeStepIdx === 0}
                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                >
                  <ChevronLeft size={14} /> Prev
                </button>
                <span className="slide-counter">
                  {safeStepIdx + 1} / {rPreset.steps.length}
                </span>
                <button
                  type="button"
                  className="step-btn primary"
                  disabled={safeStepIdx === rPreset.steps.length - 1}
                  onClick={() => setStepIdx((i) => Math.min(rPreset.steps.length - 1, i + 1))}
                >
                  Next <ChevronRight size={14} />
                </button>
              </div>
            </div>

            <div
              className={`panel-box fol-anim-box ${
                currentR.status === 'ok' ? 'lab-banner--ok' : ''
              }`}
              style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}
            >
              <div className="panel-box-title">
                Step {safeStepIdx + 1}: {currentR.title} ({currentR.rule})
              </div>
              <div className="lab-grid-2">
                <div className="check-scenario mono" style={{ fontSize: '0.8rem' }}>
                  <strong>Parent 1:</strong> {currentR.clauseLeft}
                </div>
                <div className="check-scenario mono" style={{ fontSize: '0.8rem' }}>
                  <strong>Parent 2:</strong> {currentR.clauseRight}
                </div>
              </div>
              <div className="lab-banner" style={{ padding: '0.5rem 0.75rem' }}>
                <span className="mono" style={{ fontSize: '0.82rem' }}>
                  <strong>MGU θ:</strong> {currentR.mgu}
                </span>
                <span className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--ok)' }}>
                  ⇒ {currentR.resolvent}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
