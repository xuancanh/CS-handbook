import { useMemo, useState } from 'react';
import { RotateCcw, Eye, Hand, AlertCircle, CheckCircle2, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface Scenario {
  id: string;
  label: string;
  userGoal: string;
  controlDesc: string;
  hasSignifier: boolean;
  hasNaturalMapping: boolean;
  hasImmediateFeedback: boolean;
  hasClearRecovery: boolean;
  affordanceNote: string;
  executionTrap: string;
  evaluationTrap: string;
  fixedDesign: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 'save-badge',
    label: 'Silent Auto-Save Icon',
    userGoal: 'Confirm the edited document is safely saved before closing the tab.',
    controlDesc: 'Static cloud icon in corner; no timestamp, no click affordance, no dirty indicator.',
    hasSignifier: false,
    hasNaturalMapping: true,
    hasImmediateFeedback: false,
    hasClearRecovery: false,
    affordanceNote: 'Affordance exists (cloud persists bytes on edit), but no signifier tells the user whether a save is pending, done, or failed.',
    executionTrap: 'Users hunt for a Save button or press Ctrl+S repeatedly, unsure if manual action is required.',
    evaluationTrap: 'Gulf of Evaluation widens: identical icon for saved, saving, and offline-error prevents forming a confident interpretation.',
    fixedDesign: 'Show state chip: "Saving..." -> "Saved 12s ago" -> "Offline: queued locally (Retry)" with keyboard shortcut hint.',
  },
  {
    id: 'push-pull-door',
    label: 'Flat Plate Glass Door',
    userGoal: 'Exit a quiet hallway quickly while carrying a coffee tray.',
    controlDesc: 'Vertical cylindrical pull bar mounted on the push-only side of a glass door.',
    hasSignifier: false,
    hasNaturalMapping: false,
    hasImmediateFeedback: true,
    hasClearRecovery: true,
    affordanceNote: 'Anti-affordance conflict: hinges only allow push outward, yet a vertical bar strongly signifies pulling.',
    executionTrap: 'Gulf of Execution failure: body schema maps a cylindrical handle to pull, causing repeated failed tugs.',
    evaluationTrap: 'Immediate physical thud signals error, though users often blame themselves ("I am clumsy") instead of the false signifier.',
    fixedDesign: 'Install a wide horizontal crash bar or flat metal plate on the push side; reserve vertical pull handles strictly for pull sides.',
  },
  {
    id: 'stove-burners',
    label: '4-Burner Inline Knobs',
    userGoal: 'Turn down the rear-right burner that is boiling over.',
    controlDesc: 'Four identical knobs arranged in one horizontal row controlling a 2x2 grid of burners.',
    hasSignifier: false,
    hasNaturalMapping: false,
    hasImmediateFeedback: false,
    hasClearRecovery: true,
    affordanceNote: 'Each knob affords rotation, but the spatial mapping between 1D knob order and 2D burner grid is arbitrary.',
    executionTrap: 'Working memory overload: user must read tiny stamped icons and translate left-to-right order into front/rear positions.',
    evaluationTrap: 'Slow thermal feedback (3–10 s for liquid to stop bubbling) hides whether the right burner was adjusted.',
    fixedDesign: 'Stagger knobs in a 2x2 spatial layout matching the burners directly, with an active glowing ring at each burner rim.',
  },
  {
    id: 'delete-modal',
    label: 'Destructive Modal Button',
    userGoal: 'Cancel archiving a production dashboard by mistake.',
    controlDesc: 'Two gray buttons side-by-side: "OK" and "Cancel" with body text "Are you sure you want to stop canceling?"',
    hasSignifier: false,
    hasNaturalMapping: false,
    hasImmediateFeedback: false,
    hasClearRecovery: false,
    affordanceNote: 'Double negation breaks the mental model; identical styling fails to signify risk asymmetry.',
    executionTrap: 'Users click by spatial muscle memory ("primary button on right") rather than parsing inverted logic.',
    evaluationTrap: 'Ambiguous post-click state ("Updated.") hides whether the dashboard was kept or archived.',
    fixedDesign: 'Label buttons with explicit verbs ("Keep Dashboard" / "Archive Dashboard"), color-code danger, and provide a 10 s Undo toast.',
  },
];

interface StageDef {
  id: string;
  phase: 'goal' | 'exec' | 'eval';
  step: number;
  title: string;
  prompt: string;
}

const STAGES: StageDef[] = [
  { id: 'goal', phase: 'goal', step: 0, title: 'Goal', prompt: 'What do I want to accomplish?' },
  { id: 'plan', phase: 'exec', step: 1, title: 'Plan', prompt: 'What action plan could work?' },
  { id: 'specify', phase: 'exec', step: 2, title: 'Specify', prompt: 'Which control matches my plan?' },
  { id: 'perform', phase: 'exec', step: 3, title: 'Perform', prompt: 'Can I physically trigger it?' },
  { id: 'perceive', phase: 'eval', step: 4, title: 'Perceive', prompt: 'Did something visibly change?' },
  { id: 'interpret', phase: 'eval', step: 5, title: 'Interpret', prompt: 'What does that change mean?' },
  { id: 'compare', phase: 'eval', step: 6, title: 'Compare', prompt: 'Did I actually achieve my goal?' },
];

export function NormanGulfsSignifierLab() {
  const { reducedMotion } = useSlidePlayback();
  const [scenarioId, setScenarioId] = useState<string>(SCENARIOS[0].id);
  const [addSignifier, setAddSignifier] = useState<boolean>(false);
  const [addMapping, setAddMapping] = useState<boolean>(false);
  const [addFeedback, setAddFeedback] = useState<boolean>(false);
  const [addRecovery, setAddRecovery] = useState<boolean>(false);
  const [activeStage, setActiveStage] = useState<string>('goal');

  const scenario = useMemo(
    () => SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0],
    [scenarioId]
  );

  const effectiveSignifier = scenario.hasSignifier || addSignifier;
  const effectiveMapping = scenario.hasNaturalMapping || addMapping;
  const effectiveFeedback = scenario.hasImmediateFeedback || addFeedback;
  const effectiveRecovery = scenario.hasClearRecovery || addRecovery;

  const executionFriction = useMemo(() => {
    let score = 85;
    if (effectiveSignifier) score -= 35;
    if (effectiveMapping) score -= 35;
    if (effectiveFeedback) score -= 5;
    return Math.max(8, score);
  }, [effectiveSignifier, effectiveMapping, effectiveFeedback]);

  const evaluationFriction = useMemo(() => {
    let score = 88;
    if (effectiveFeedback) score -= 42;
    if (effectiveSignifier) score -= 18;
    if (effectiveRecovery) score -= 20;
    return Math.max(8, score);
  }, [effectiveFeedback, effectiveSignifier, effectiveRecovery]);

  const stageFriction = (id: string): 'ok' | 'warn' | 'danger' => {
    if (id === 'goal') return 'ok';
    if (id === 'plan') return effectiveMapping ? 'ok' : 'warn';
    if (id === 'specify') return effectiveSignifier && effectiveMapping ? 'ok' : effectiveSignifier || effectiveMapping ? 'warn' : 'danger';
    if (id === 'perform') return effectiveSignifier ? 'ok' : 'warn';
    if (id === 'perceive') return effectiveFeedback ? 'ok' : 'danger';
    if (id === 'interpret') return effectiveFeedback && effectiveSignifier ? 'ok' : effectiveFeedback ? 'warn' : 'danger';
    if (id === 'compare') return effectiveRecovery && effectiveFeedback ? 'ok' : effectiveFeedback || effectiveRecovery ? 'warn' : 'danger';
    return 'warn';
  };

  const resetForScenario = (id: string) => {
    const next = SCENARIOS.find((s) => s.id === id) ?? SCENARIOS[0];
    setScenarioId(id);
    setAddSignifier(next.hasSignifier);
    setAddMapping(next.hasNaturalMapping);
    setAddFeedback(next.hasImmediateFeedback);
    setAddRecovery(next.hasClearRecovery);
    setActiveStage('goal');
  };

  const applyAllFixes = () => {
    setAddSignifier(true);
    setAddMapping(true);
    setAddFeedback(true);
    setAddRecovery(true);
  };

  const resetBaseline = () => {
    resetForScenario(scenario.id);
  };

  const transitionStyle = reducedMotion ? 'none' : 'all 220ms ease';

  const frictionTone = (val: number) =>
    val <= 25 ? 'var(--ok)' : val <= 55 ? 'var(--warn)' : 'var(--danger)';

  const currentStage = STAGES.find((s) => s.id === activeStage) ?? STAGES[0];
  const overallSuccess = executionFriction <= 25 && evaluationFriction <= 25;

  return (
    <CustomLab
      title="Norman Action Cycle & Gulf-Bridging Diagnostic"
      badge="Interactive Lab"
      actions={
        <>
          <button type="button" className="step-btn" onClick={applyAllFixes}>
            <Sparkles size={13} /> Bridge Both Gulfs
          </button>
          <button type="button" className="step-btn" onClick={resetBaseline}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div className="step-pills">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`step-pill ${s.id === scenario.id ? 'active' : ''}`}
            onClick={() => resetForScenario(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            Scenario Context
          </div>
          <div style={{ fontSize: '0.84rem', lineHeight: 1.5, color: 'var(--text)' }}>
            <strong>Goal:</strong> {scenario.userGoal}
          </div>
          <div style={{ fontSize: '0.8rem', lineHeight: 1.48, color: 'var(--text-muted)', marginTop: '0.35rem' }}>
            <strong>Current UI / Artifact:</strong> {scenario.controlDesc}
          </div>
          <div style={{ fontSize: '0.78rem', lineHeight: 1.45, color: 'var(--text-secondary)', marginTop: '0.4rem', paddingTop: '0.4rem', borderTop: '1px solid var(--border)' }}>
            <strong>Affordance vs. Signifier:</strong> {scenario.affordanceNote}
          </div>
        </div>

        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ textTransform: 'none' }}>
            Toggle Design Interventions
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.45rem' }}>
            {[
              { key: 'sig', label: 'Clear Signifier', active: effectiveSignifier, locked: scenario.hasSignifier, toggle: () => setAddSignifier((v) => !v) },
              { key: 'map', label: 'Natural Mapping', active: effectiveMapping, locked: scenario.hasNaturalMapping, toggle: () => setAddMapping((v) => !v) },
              { key: 'fb', label: 'Immediate Feedback', active: effectiveFeedback, locked: scenario.hasImmediateFeedback, toggle: () => setAddFeedback((v) => !v) },
              { key: 'rec', label: 'Undo / Safe Recovery', active: effectiveRecovery, locked: scenario.hasClearRecovery, toggle: () => setAddRecovery((v) => !v) },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                className={`step-btn ${item.active ? 'active' : ''}`}
                disabled={item.locked}
                onClick={item.toggle}
                style={{ justifyContent: 'space-between', width: '100%' }}
              >
                <span>{item.label}</span>
                <span className="mono" style={{ fontSize: '0.72rem' }}>
                  {item.locked ? 'BUILT-IN' : item.active ? 'ON' : 'OFF'}
                </span>
              </button>
            ))}
          </div>

          <div style={{ marginTop: '0.7rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.77rem', marginBottom: 3 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Hand size={12} /> Gulf of Execution Width
                </span>
                <span className="mono" style={{ color: frictionTone(executionFriction), fontWeight: 700 }}>
                  {executionFriction}% friction
                </span>
              </div>
              <div className="metric-track">
                <div
                  className="metric-fill"
                  style={{ width: `${executionFriction}%`, background: frictionTone(executionFriction), transition: transitionStyle }}
                />
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.77rem', marginBottom: 3 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Eye size={12} /> Gulf of Evaluation Width
                </span>
                <span className="mono" style={{ color: frictionTone(evaluationFriction), fontWeight: 700 }}>
                  {evaluationFriction}% friction
                </span>
              </div>
              <div className="metric-track">
                <div
                  className="metric-fill"
                  style={{ width: `${evaluationFriction}%`, background: frictionTone(evaluationFriction), transition: transitionStyle }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive 7-Stage Bridge Diagram */}
      <div className="panel-box">
        <div className="panel-box-title" style={{ textTransform: 'none' }}>
          Click Any Stage of Norman&apos;s 7-Stage Action Cycle
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: '0.35rem' }}>
          {STAGES.map((st) => {
            const health = stageFriction(st.id);
            const selected = st.id === activeStage;
            const fg = health === 'ok' ? 'var(--ok)' : health === 'warn' ? 'var(--warn)' : 'var(--danger)';
            const bg = health === 'ok' ? 'var(--ok-soft)' : health === 'warn' ? 'var(--warn-soft)' : 'var(--danger-soft)';
            const bd = health === 'ok' ? 'var(--ok-border)' : health === 'warn' ? 'var(--warn-border)' : 'var(--danger-border)';
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setActiveStage(st.id)}
                style={{
                  padding: '0.5rem 0.35rem',
                  borderRadius: 'var(--radius-sm)',
                  border: `${selected ? 2 : 1}px solid ${selected ? 'var(--accent)' : bd}`,
                  background: bg,
                  color: 'var(--text)',
                  cursor: 'pointer',
                  textAlign: 'center',
                  transition: transitionStyle,
                  minWidth: 0,
                }}
              >
                <div className="mono" style={{ fontSize: '0.67rem', color: fg, fontWeight: 700 }}>
                  {st.phase === 'goal' ? 'START' : st.phase === 'exec' ? `EXEC ${st.step}` : `EVAL ${st.step - 3}`}
                </div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, marginTop: 2 }}>{st.title}</div>
              </button>
            );
          })}
        </div>

        <div
          className={`lab-banner ${
            overallSuccess ? 'lab-banner--ok' : stageFriction(currentStage.id) === 'danger' ? 'lab-banner--danger' : 'lab-banner--warn'
          }`}
          style={{ marginTop: '0.7rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.82rem', lineHeight: 1.5 }}>
            {overallSuccess ? (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <AlertCircle size={16} style={{ color: stageFriction(currentStage.id) === 'danger' ? 'var(--danger)' : 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div>
              <strong>
                Stage &ldquo;{currentStage.title}&rdquo; ({currentStage.prompt}):
              </strong>{' '}
              {overallSuccess
                ? `Both gulfs are bridged. Recommended pattern: ${scenario.fixedDesign}`
                : currentStage.phase === 'exec'
                ? scenario.executionTrap
                : currentStage.phase === 'eval'
                ? scenario.evaluationTrap
                : `User starts with a clear intention. Toggle Signifier, Mapping, Feedback, and Undo above to see how each gulf closes.`}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
