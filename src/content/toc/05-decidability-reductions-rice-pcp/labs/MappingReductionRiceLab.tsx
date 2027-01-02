import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, CheckCircle2, RotateCcw, ShieldAlert, Sparkles, XCircle } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'reduction' | 'rice';

interface ReductionPreset {
  id: string;
  label: string;
  source: string;
  target: string;
  inputLabel: string;
  sampleInputs: {
    id: string;
    label: string;
    inSource: boolean;
    sourceReason: string;
    transformedDesc: string;
    inTarget: boolean;
    targetReason: string;
  }[];
  summary: string;
}

const REDUCTION_PRESETS: ReductionPreset[] = [
  {
    id: 'atm-to-halt',
    label: 'A_TM <=_m HALT_TM',
    source: 'A_TM = {<M, w> : M accepts w}',
    target: 'HALT_TM = {<M\', w> : M\' halts on w}',
    inputLabel: 'Instance <M, w>',
    summary:
      'Construct M\'(x): run M(x); if M accepts, accept (halt). If M rejects, enter an infinite loop. Then M accepts w iff M\' halts on w.',
    sampleInputs: [
      {
        id: 'accepts',
        label: 'M accepts w in 14 steps',
        inSource: true,
        sourceReason: 'M enters q_accept on w, so <M, w> is in A_TM.',
        transformedDesc: 'M\' simulates M(w) -> sees accept -> immediately HALTS.',
        inTarget: true,
        targetReason: 'M\' halts on w, so f(<M, w>) is in HALT_TM.',
      },
      {
        id: 'rejects',
        label: 'M rejects w in 9 steps',
        inSource: false,
        sourceReason: 'M enters q_reject on w, so <M, w> is NOT in A_TM.',
        transformedDesc: 'M\' intercepts q_reject and spins in while(true) {}.',
        inTarget: false,
        targetReason: 'M\' loops forever on w, so f(<M, w>) is NOT in HALT_TM.',
      },
      {
        id: 'loops',
        label: 'M loops forever on w',
        inSource: false,
        sourceReason: 'M never accepts w, so <M, w> is NOT in A_TM.',
        transformedDesc: 'M\' faithfully runs M(w) and also loops forever.',
        inTarget: false,
        targetReason: 'M\' never halts on w, so f(<M, w>) is NOT in HALT_TM.',
      },
    ],
  },
  {
    id: 'atm-to-etm-comp',
    label: 'A_TM <=_m E_TM (complement)',
    source: 'A_TM = {<M, w> : M accepts w}',
    target: 'E_TM^c = {<M_1> : L(M_1) != empty}',
    inputLabel: 'Instance <M, w>',
    summary:
      'Construct M_1(x): ignore x unless x == w; if x == w, run M(w) and accept iff M accepts. Notice YES maps to non-empty language, NO maps to empty language!',
    sampleInputs: [
      {
        id: 'accepts',
        label: 'M accepts w',
        inSource: true,
        sourceReason: '<M, w> is in A_TM.',
        transformedDesc: 'M_1 accepts only the string w, so L(M_1) = {w}.',
        inTarget: true,
        targetReason: 'L(M_1) != empty, so <M_1> is in E_TM^c (NOT in E_TM).',
      },
      {
        id: 'rejects',
        label: 'M rejects w',
        inSource: false,
        sourceReason: '<M, w> is NOT in A_TM.',
        transformedDesc: 'M_1 rejects every x != w and rejects w, so L(M_1) = empty.',
        inTarget: false,
        targetReason: 'L(M_1) = empty, so <M_1> is NOT in E_TM^c (it IS in E_TM).',
      },
      {
        id: 'loops',
        label: 'M loops on w',
        inSource: false,
        sourceReason: '<M, w> is NOT in A_TM.',
        transformedDesc: 'M_1 rejects x != w and loops on w, accepting nothing.',
        inTarget: false,
        targetReason: 'L(M_1) = empty, so <M_1> is in E_TM (outside E_TM^c).',
      },
    ],
  },
  {
    id: 'atm-to-regular',
    label: 'A_TM <=_m REGULAR_TM',
    source: 'A_TM = {<M, w> : M accepts w}',
    target: 'REGULAR_TM = {<M_2> : L(M_2) is regular}',
    inputLabel: 'Instance <M, w>',
    summary:
      'Construct M_2(x): if x matches 0^n 1^n, accept immediately. Otherwise run M(w) and accept iff M accepts. YES => L = Sigma* (regular). NO => L = {0^n 1^n} (not regular).',
    sampleInputs: [
      {
        id: 'accepts',
        label: 'M accepts w',
        inSource: true,
        sourceReason: '<M, w> is in A_TM.',
        transformedDesc: 'Every x is accepted (either 0^n1^n or M accepts w). L(M_2) = Sigma*.',
        inTarget: true,
        targetReason: 'Sigma* is regular, so <M_2> is in REGULAR_TM.',
      },
      {
        id: 'rejects',
        label: 'M rejects w',
        inSource: false,
        sourceReason: '<M, w> is NOT in A_TM.',
        transformedDesc: 'Only strings of the form 0^n 1^n are accepted. L(M_2) = {0^n 1^n}.',
        inTarget: false,
        targetReason: '{0^n 1^n} is non-regular (fails Pumping Lemma), so outside REGULAR_TM.',
      },
      {
        id: 'loops',
        label: 'M loops on w',
        inSource: false,
        sourceReason: '<M, w> is NOT in A_TM.',
        transformedDesc: 'Accepts 0^n 1^n; loops on all other strings. L(M_2) = {0^n 1^n}.',
        inTarget: false,
        targetReason: '{0^n 1^n} is non-regular, so <M_2> is outside REGULAR_TM.',
      },
    ],
  },
];

interface RiceCase {
  id: string;
  property: string;
  semantic: boolean;
  nontrivial: boolean;
  verdict: 'Undecidable (Rice)' | 'Decidable (Escapes Rice)';
  reason: string;
  exampleYes: string;
  exampleNo: string;
}

const RICE_CASES: RiceCase[] = [
  {
    id: 'empty',
    property: 'L(M) = empty set (never accepts any input)',
    semantic: true,
    nontrivial: true,
    verdict: 'Undecidable (Rice)',
    reason: 'Depends purely on L(M). Some TMs accept nothing and some accept at least one string.',
    exampleYes: 'TM that immediately rejects all inputs',
    exampleNo: 'TM that accepts every input',
  },
  {
    id: 'contains-hello',
    property: '"hello" is in L(M)',
    semantic: true,
    nontrivial: true,
    verdict: 'Undecidable (Rice)',
    reason: 'Two TMs with identical languages agree on whether "hello" belongs to L(M). Non-trivial because YES and NO TMs both exist.',
    exampleYes: 'TM accepting {"hello"}',
    exampleNo: 'TM accepting empty set',
  },
  {
    id: 'states-le-10',
    property: 'M has at most 10 states (|Q| <= 10)',
    semantic: false,
    nontrivial: true,
    verdict: 'Decidable (Escapes Rice)',
    reason: 'SYNTACTIC property of the encoding <M>, NOT of the language L(M). You can pad a 2-state TM with dead states to change the answer without changing L(M).',
    exampleYes: '3-state TM accepting empty set',
    exampleNo: '15-state TM accepting empty set (same language!)',
  },
  {
    id: 'halts-in-100',
    property: 'M halts on empty input within 100 steps',
    semantic: false,
    nontrivial: true,
    verdict: 'Decidable (Escapes Rice)',
    reason: 'Depends on step count of the specific machine M, not just L(M). Simply simulate M on epsilon for 100 steps and stop.',
    exampleYes: 'Fast TM accepting {epsilon} in 2 steps',
    exampleNo: 'Padded TM accepting {epsilon} in 500 steps',
  },
  {
    id: 'finite-or-inf',
    property: 'L(M) is either finite or infinite',
    semantic: true,
    nontrivial: false,
    verdict: 'Decidable (Escapes Rice)',
    reason: 'TRIVIAL property: every language is either finite or infinite, so a decider trivially returns YES in O(1) time.',
    exampleYes: 'Every Turing Machine M',
    exampleNo: 'None — no counterexample exists',
  },
  {
    id: 'is-cfg',
    property: 'L(M) is context-free',
    semantic: true,
    nontrivial: true,
    verdict: 'Undecidable (Rice)',
    reason: 'Depends only on the set L(M). Both context-free ({0^n 1^n}) and non-context-free ({a^n b^n c^n}) recognizable languages exist.',
    exampleYes: 'TM recognizing {0^n 1^n}',
    exampleNo: 'TM recognizing {a^n b^n c^n}',
  },
];

export function MappingReductionRiceLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('reduction');
  const [presetId, setPresetId] = useState<string>(REDUCTION_PRESETS[0].id);
  const [inputId, setInputId] = useState<string>(REDUCTION_PRESETS[0].sampleInputs[0].id);
  const [riceId, setRiceId] = useState<string>(RICE_CASES[0].id);
  const [guessSemantic, setGuessSemantic] = useState<boolean | null>(null);
  const [guessNontrivial, setGuessNontrivial] = useState<boolean | null>(null);
  const pulseRef = useRef<HTMLDivElement>(null);

  const preset = REDUCTION_PRESETS.find((p) => p.id === presetId) ?? REDUCTION_PRESETS[0];
  const sample = preset.sampleInputs.find((s) => s.id === inputId) ?? preset.sampleInputs[0];
  const riceCase = RICE_CASES.find((c) => c.id === riceId) ?? RICE_CASES[0];

  useEffect(() => {
    if (reducedMotion || !pulseRef.current) return;
    gsap.fromTo(
      pulseRef.current,
      { opacity: 0.45, y: 5 },
      { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' }
    );
  }, [mode, presetId, inputId, riceId, reducedMotion]);

  const selectPreset = (id: string) => {
    const next = REDUCTION_PRESETS.find((p) => p.id === id) ?? REDUCTION_PRESETS[0];
    setPresetId(id);
    setInputId(next.sampleInputs[0].id);
  };

  const selectRice = (id: string) => {
    setRiceId(id);
    setGuessSemantic(null);
    setGuessNontrivial(null);
  };

  const riceRevealed = guessSemantic !== null && guessNontrivial !== null;
  const riceGuessCorrect =
    riceRevealed &&
    guessSemantic === riceCase.semantic &&
    guessNontrivial === riceCase.nontrivial;

  return (
    <CustomLab
      title="Mapping Reduction (<=_m) & Rice's Theorem Lab"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${mode === 'reduction' ? 'active' : ''}`}
            onClick={() => setMode('reduction')}
          >
            Mapping Reductions
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'rice' ? 'active' : ''}`}
            onClick={() => setMode('rice')}
          >
            Rice&apos;s Theorem Classifier
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setPresetId(REDUCTION_PRESETS[0].id);
              setInputId(REDUCTION_PRESETS[0].sampleInputs[0].id);
              setRiceId(RICE_CASES[0].id);
              setGuessSemantic(null);
              setGuessNontrivial(null);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {mode === 'reduction' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {REDUCTION_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`step-pill ${preset.id === p.id ? 'active' : ''}`}
                onClick={() => selectPreset(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="panel-box" style={{ fontSize: '0.84rem' }}>
            <div className="panel-box-title" style={{ textTransform: 'none' }}>
              Computable Translator f : Sigma* -&gt; Sigma*
            </div>
            <div style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>{preset.summary}</div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>
              Test {preset.inputLabel}:
            </span>
            {preset.sampleInputs.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`step-btn ${sample.id === s.id ? 'primary' : ''}`}
                onClick={() => setInputId(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div
            ref={pulseRef}
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) auto minmax(0, 1fr)',
              gap: '0.75rem',
              alignItems: 'stretch',
            }}
          >
            <div
              className="panel-box"
              style={{
                borderColor: sample.inSource ? 'var(--ok-border)' : 'var(--danger-border)',
                background: sample.inSource ? 'var(--ok-soft)' : 'var(--danger-soft)',
              }}
            >
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Source Problem A
              </div>
              <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                {preset.source}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.88rem', color: sample.inSource ? 'var(--ok)' : 'var(--danger)' }}>
                {sample.inSource ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                <span>{sample.inSource ? 'IN A (YES)' : 'NOT IN A (NO)'}</span>
              </div>
              <div style={{ fontSize: '0.8rem', marginTop: '0.3rem', color: 'var(--text-secondary)' }}>
                {sample.sourceReason}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.2rem', padding: '0 0.2rem' }}>
              <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent)' }}>
                f(x)
              </span>
              <ArrowRight size={20} style={{ color: 'var(--accent)' }} />
              <span style={{ fontSize: '0.68rem', color: 'var(--text-faint)' }}>always halts</span>
            </div>

            <div
              className="panel-box"
              style={{
                borderColor: sample.inTarget ? 'var(--ok-border)' : 'var(--danger-border)',
                background: sample.inTarget ? 'var(--ok-soft)' : 'var(--danger-soft)',
              }}
            >
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Target Problem B
              </div>
              <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                {preset.target}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.88rem', color: sample.inTarget ? 'var(--ok)' : 'var(--danger)' }}>
                {sample.inTarget ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                <span>{sample.inTarget ? 'IN B (YES)' : 'NOT IN B (NO)'}</span>
              </div>
              <div style={{ fontSize: '0.8rem', marginTop: '0.3rem', color: 'var(--text-secondary)' }}>
                {sample.targetReason}
              </div>
            </div>
          </div>

          <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.82rem' }}>
            <Sparkles size={14} style={{ display: 'inline', marginRight: '0.35rem', verticalAlign: '-2px' }} />
            <strong>Constructed machine behavior:</strong> {sample.transformedDesc}{' '}
            Because membership is preserved identically (<strong>{sample.inSource ? 'YES -> YES' : 'NO -> NO'}</strong>), any decider for B would immediately decide A!
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {RICE_CASES.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                className={`step-pill ${riceCase.id === c.id ? 'active' : ''}`}
                onClick={() => selectRice(c.id)}
              >
                Case {idx + 1}: {c.id}
              </button>
            ))}
          </div>

          <div ref={pulseRef} className="panel-box">
            <div className="panel-box-title" style={{ textTransform: 'none' }}>
              Candidate Property P of Turing Machines
            </div>
            <div style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--text)' }}>
              {riceCase.property}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem', marginTop: '0.7rem' }}>
              <div style={{ fontSize: '0.8rem', minWidth: 0 }}>
                <div style={{ fontWeight: 700, color: 'var(--ok)' }}>YES witness:</div>
                <div style={{ color: 'var(--text-secondary)' }}>{riceCase.exampleYes}</div>
              </div>
              <div style={{ fontSize: '0.8rem', minWidth: 0 }}>
                <div style={{ fontWeight: 700, color: 'var(--danger)' }}>NO witness:</div>
                <div style={{ color: 'var(--text-secondary)' }}>{riceCase.exampleNo}</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                1. Semantic (depends only on L(M))?
              </div>
              <div style={{ display: 'flex', gap: '0.45rem', marginTop: '0.4rem' }}>
                <button
                  type="button"
                  className={`step-btn ${guessSemantic === true ? 'active' : ''}`}
                  onClick={() => setGuessSemantic(true)}
                >
                  Yes, Semantic
                </button>
                <button
                  type="button"
                  className={`step-btn ${guessSemantic === false ? 'active' : ''}`}
                  onClick={() => setGuessSemantic(false)}
                >
                  No, Syntactic
                </button>
              </div>
            </div>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                2. Non-trivial (both YES &amp; NO exist)?
              </div>
              <div style={{ display: 'flex', gap: '0.45rem', marginTop: '0.4rem' }}>
                <button
                  type="button"
                  className={`step-btn ${guessNontrivial === true ? 'active' : ''}`}
                  onClick={() => setGuessNontrivial(true)}
                >
                  Yes, Non-trivial
                </button>
                <button
                  type="button"
                  className={`step-btn ${guessNontrivial === false ? 'active' : ''}`}
                  onClick={() => setGuessNontrivial(false)}
                >
                  No, Trivial
                </button>
              </div>
            </div>
          </div>

          {riceRevealed ? (
            <div
              className={`lab-banner ${
                riceCase.verdict === 'Undecidable (Rice)' ? 'lab-banner--danger' : 'lab-banner--ok'
              }`}
              style={{ fontSize: '0.83rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
                {riceCase.verdict === 'Undecidable (Rice)' ? (
                  <ShieldAlert size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                <div>
                  <strong>
                    {riceGuessCorrect ? 'Spot on! ' : 'Check classification: '}
                    {riceCase.verdict}
                  </strong>{' '}
                  (Semantic: {riceCase.semantic ? 'Yes' : 'No'}, Non-trivial:{' '}
                  {riceCase.nontrivial ? 'Yes' : 'No'}). {riceCase.reason}
                </div>
              </div>
            </div>
          ) : (
            <div className="lab-banner" style={{ fontSize: '0.81rem', color: 'var(--text-muted)' }}>
              Classify both hypotheses of Rice&apos;s Theorem above to reveal whether this property is undecidable or escapes the theorem.
            </div>
          )}
        </div>
      )}
    </CustomLab>
  );
}
