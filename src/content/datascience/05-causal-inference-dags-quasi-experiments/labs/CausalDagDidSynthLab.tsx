import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { CheckCircle2, GitBranch, HelpCircle, RotateCcw, Sliders, XCircle } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabMode = 'dag' | 'did' | 'synth';
type DagScenario = 'confounder' | 'collider' | 'mediator';
type DidScenario = 'parallel' | 'violation' | 'staggered';
type PredictionChoice =
  | 'adjust-confounder'
  | 'do-not-condition-collider'
  | 'twfe-negative-weights'
  | 'synth-matches-pretrend';

interface PredictionChallenge {
  id: string;
  mode: LabMode;
  prompt: string;
  truth: PredictionChoice;
  explanation: string;
}

const CHALLENGES: PredictionChallenge[] = [
  {
    id: 'dag-collider',
    mode: 'dag',
    prompt:
      'In a hiring funnel where Coding Skill (T) and Charisma (Y) independently cause Job Offer (C), you analyze only hired employees (conditioning on C = 1). What happens to the observed correlation between T and Y?',
    truth: 'do-not-condition-collider',
    explanation:
      'Conditioning on a collider C opens a non-causal path T -> C <- Y (Berkson / collider bias), inducing a spurious negative correlation between T and Y even when true causal effect is 0.',
  },
  {
    id: 'did-staggered',
    mode: 'did',
    prompt:
      'Regions adopt a price promo in staggered cohorts (Early t=3, Late t=5), and treatment effects grow over time. Why can standard Two-Way Fixed Effects (TWFE) estimate the wrong sign?',
    truth: 'twfe-negative-weights',
    explanation:
      'TWFE uses already-treated Early regions as controls for Late adopters ("forbidden comparisons"). Because Early effects are still growing, subtracting them puts negative weights on true positive effects. Callaway–Sant’Anna only compares treated cohorts against never-treated or not-yet-treated units.',
  },
  {
    id: 'synth-pre',
    mode: 'synth',
    prompt:
      'When building a Synthetic Control for California Proposition 99, what validates that the convex combination of donor states is a credible counterfactual?',
    truth: 'synth-matches-pretrend',
    explanation:
      'Low pre-treatment RMSPE (tight fit before intervention) combined with a post-treatment gap that sits in the extreme tail of placebo-in-space permutations across donor units.',
  },
];

const PRED_OPTIONS: { id: PredictionChoice; label: string }[] = [
  {
    id: 'adjust-confounder',
    label: 'Condition on Z to block the backdoor path',
  },
  {
    id: 'do-not-condition-collider',
    label: 'Never condition on collider C — conditioning opens spurious bias',
  },
  {
    id: 'twfe-negative-weights',
    label: 'TWFE uses already-treated units as controls, causing negative weights',
  },
  {
    id: 'synth-matches-pretrend',
    label: 'Convex donor weights must achieve low pre-RMSPE & pass placebo tests',
  },
];

// Synthetic control trajectories across t = 1..8 (intervention at t = 5)
const TIMES = [1, 2, 3, 4, 5, 6, 7, 8];
const TREATED_Y = [100, 104, 108, 112, 116, 109, 103, 98];
const DONOR_A = [80, 84, 88, 92, 96, 100, 104, 108]; // matches slope (+4/yr), lower intercept
const DONOR_B = [120, 124, 128, 132, 136, 140, 144, 148]; // matches slope (+4/yr), higher intercept
const DONOR_C = [100, 101, 102, 103, 104, 105, 106, 107]; // flat trend (+1/yr)

export function CausalDagDidSynthLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('dag');

  // DAG Explorer state
  const [dagScenario, setDagScenario] = useState<DagScenario>('collider');
  const [conditionZ, setConditionZ] = useState<boolean>(false);

  // DID Explorer state
  const [didScenario, setDidScenario] = useState<DidScenario>('staggered');
  const [useCallaway, setUseCallaway] = useState<boolean>(false);

  // Synthetic Control Explorer state (weights in [0, 100] normalized to sum to 1)
  const [rawW1, setRawW1] = useState<number>(50);
  const [rawW2, setRawW2] = useState<number>(50);
  const [rawW3, setRawW3] = useState<number>(0);

  // POE state
  const [selectedPred, setSelectedPred] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.causal-lab-anim',
        { opacity: 0.65, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [mode, dagScenario, conditionZ, didScenario, useCallaway, reducedMotion] }
  );

  const activeChallenge = useMemo(
    () => CHALLENGES.find((c) => c.mode === mode) ?? CHALLENGES[0],
    [mode]
  );

  // Compute DAG structural estimates
  const dagStats = useMemo(() => {
    if (dagScenario === 'confounder') {
      // Z -> T, Z -> Y; True causal T -> Y = +2.0; backdoor bias = +3.5 when unadjusted
      const trueAte = 2.0;
      const estimated = conditionZ ? 2.0 : 5.5;
      const bias = estimated - trueAte;
      const pathStatus = conditionZ ? 'Backdoor Blocked (Unbiased)' : 'Backdoor Open (+3.5 Confounding)';
      return { trueAte, estimated, bias, pathStatus, nodeLabel: 'Confounder Z (Severity)' };
    }
    if (dagScenario === 'collider') {
      // T -> C <- Y; True causal T -> Y = 0.0; conditioning on C opens T -> C <- Y creating -2.8 bias
      const trueAte = 0.0;
      const estimated = conditionZ ? -2.8 : 0.0;
      const bias = estimated - trueAte;
      const pathStatus = conditionZ ? 'Collider Open (-2.8 Spurious Bias)' : 'Collider Closed (Unbiased)';
      return { trueAte, estimated, bias, pathStatus, nodeLabel: 'Collider C (Hired / Admitted)' };
    }
    // mediator: T -> M -> Y (total effect = +4.0 = direct 1.2 + indirect 2.8)
    const trueAte = 4.0;
    const estimated = conditionZ ? 1.2 : 4.0;
    const bias = estimated - trueAte;
    const pathStatus = conditionZ ? 'Mediator Blocked (Direct Only: +1.2)' : 'Total Effect Open (+4.0)';
    return { trueAte, estimated, bias, pathStatus, nodeLabel: 'Mediator M (Engagement)' };
  }, [dagScenario, conditionZ]);

  // Compute DID trajectories & estimators
  const didStats = useMemo(() => {
    const tAxis = [1, 2, 3, 4, 5, 6]; // intervention at t >= 4
    if (didScenario === 'parallel') {
      const ctrl = [10, 12, 14, 16, 18, 20];
      const treat = [15, 17, 19, 25, 27, 29]; // +4 true ATT
      const counter = [15, 17, 19, 21, 23, 25];
      return {
        tAxis,
        ctrl,
        treat,
        counter,
        labelA: 'Control Region',
        labelB: 'Treated Region (t ≥ 4)',
        trueAtt: '+4.0',
        twfeEst: '+4.0',
        csEst: '+4.0',
        note: 'Parallel pre-trends hold (+2/period). Both 2×2 DID/TWFE and Callaway–Sant’Anna recover +4.0.',
        isBiased: false,
      };
    }
    if (didScenario === 'violation') {
      const ctrl = [10, 11, 12, 13, 14, 15]; // +1/period
      const treat = [12, 15, 18, 22, 25, 28]; // +3/period organic growth even without treatment (true ATT = +1.0 at t=4,0 at t>=5)
      const counter = [12, 15, 18, 21, 24, 27];
      return {
        tAxis,
        ctrl,
        treat,
        counter,
        labelA: 'Control (+1/yr)',
        labelB: 'Treated (+3/yr organic)',
        trueAtt: '+1.0',
        twfeEst: '+6.0 (Inflated!)',
        csEst: '+6.0 (Also biased!)',
        note: 'Differential pre-trend (+3 vs +1/yr): neither TWFE nor CS can fix violated parallel trends — requires Synthetic Control or pre-trend sensitivity.',
        isBiased: true,
      };
    }
    // Staggered adoption: Early treated at t=2 (dynamic effect +2, +4, +6, +8, +10), Late treated at t=5 (effect +4, +6)
    const ctrl = [10, 14, 18, 22, 26, 30]; // Late cohort before t=5 acts as control, then treated at t=5
    const treat = [10, 16, 22, 28, 34, 40]; // Early cohort (treated at t=2 with growing effect)
    const counter = [10, 12, 14, 16, 18, 20]; // True no-treatment path for Early
    return {
      tAxis,
      ctrl,
      treat,
      counter,
      labelA: 'Late Cohort (t ≥ 5)',
      labelB: 'Early Cohort (t ≥ 2)',
      trueAtt: '+5.8',
      twfeEst: '-1.4 (Sign Flip!)',
      csEst: '+5.8 (Clean ATT(g,t))',
      note: 'Because Early effects ramp (+2→+10), TWFE uses Early (t=5..6) as control for Late, subtracting growing slopes and flipping ATT negative (-1.4)! Callaway–Sant’Anna yields +5.8.',
      isBiased: !useCallaway,
    };
  }, [didScenario, useCallaway]);

  // Compute Synthetic Control weights and RMSPE
  const synthStats = useMemo(() => {
    const sum = Math.max(1, rawW1 + rawW2 + rawW3);
    const w1 = rawW1 / sum;
    const w2 = rawW2 / sum;
    const w3 = rawW3 / sum;
    const synthY = TIMES.map(
      (_, i) => w1 * DONOR_A[i] + w2 * DONOR_B[i] + w3 * DONOR_C[i]
    );
    const preSqErr = [0, 1, 2, 3].reduce((acc, idx) => {
      const diff = TREATED_Y[idx] - synthY[idx];
      return acc + diff * diff;
    }, 0);
    const preRmspe = Math.sqrt(preSqErr / 4);
    const postGap =
      [4, 5, 6, 7].reduce((acc, idx) => acc + (TREATED_Y[idx] - synthY[idx]), 0) / 4;
    return { w1, w2, w3, synthY, preRmspe, postGap };
  }, [rawW1, rawW2, rawW3]);

  const handleModeSwitch = (nextMode: LabMode) => {
    setMode(nextMode);
    setSelectedPred(null);
  };

  return (
    <CustomLab
      title="Interactive Lab: Causal DAGs, Staggered DID & Synthetic Control"
      badge="Causal Inference Simulator"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'dag' ? 'active' : ''}`}
            onClick={() => handleModeSwitch('dag')}
          >
            1. DAG Bias Explorer
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'did' ? 'active' : ''}`}
            onClick={() => handleModeSwitch('did')}
          >
            2. DID &amp; Callaway–Sant’Anna
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'synth' ? 'active' : ''}`}
            onClick={() => handleModeSwitch('synth')}
          >
            3. Synthetic Control
          </button>
        </div>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* Predict-Observe-Explain Header */}
        <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.35rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent)' }}>
              <HelpCircle size={15} />
              <span>Predict → Observe → Explain ({mode.toUpperCase()} Challenge)</span>
            </div>
            {selectedPred && (
              <button type="button" className="step-btn" onClick={() => setSelectedPred(null)}>
                <RotateCcw size={12} /> Reset
              </button>
            )}
          </div>
          <p style={{ margin: '0 0 0.55rem', fontSize: '0.83rem', color: 'var(--text)' }}>{activeChallenge.prompt}</p>
          <div className="lab-grid-2">
            {PRED_OPTIONS.map((opt) => {
              const isChosen = selectedPred === opt.id;
              const isRight = opt.id === activeChallenge.truth;
              let cls = 'check-option';
              if (selectedPred) {
                if (isRight) cls += ' correct';
                else if (isChosen) cls += ' wrong';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={cls}
                  style={{ padding: '0.5rem 0.7rem', fontSize: '0.79rem' }}
                  onClick={() => setSelectedPred(opt.id)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          {selectedPred && (
            <div
              className={`lab-banner ${selectedPred === activeChallenge.truth ? 'lab-banner--ok' : 'lab-banner--danger'}`}
              style={{ marginTop: '0.55rem', fontSize: '0.8rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
                {selectedPred === activeChallenge.truth ? (
                  <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <XCircle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                )}
                <span>{activeChallenge.explanation}</span>
              </div>
            </div>
          )}
        </div>

        {/* MODE 1: DAG PATH-BLOCKING */}
        {mode === 'dag' && (
          <div className="lab-grid-2 causal-lab-anim">
            <div className="panel-box">
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                DAG Structure &amp; Conditioning Control
              </div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.65rem' }}>
                <button
                  type="button"
                  className={`step-pill ${dagScenario === 'confounder' ? 'active' : ''}`}
                  onClick={() => setDagScenario('confounder')}
                >
                  Fork: Confounder Z
                </button>
                <button
                  type="button"
                  className={`step-pill ${dagScenario === 'collider' ? 'active' : ''}`}
                  onClick={() => setDagScenario('collider')}
                >
                  Collider: C
                </button>
                <button
                  type="button"
                  className={`step-pill ${dagScenario === 'mediator' ? 'active' : ''}`}
                  onClick={() => setDagScenario('mediator')}
                >
                  Chain: Mediator M
                </button>
              </div>

              <svg
                viewBox="0 0 380 185"
                style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)' }}
                role="img"
                aria-label="Interactive causal DAG showing Treatment T, Outcome Y, and third node Z/C/M"
              >
                <defs>
                  <marker id="dagArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
                  </marker>
                  <marker id="dagArrDanger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                  </marker>
                </defs>

                {/* T and Y nodes */}
                <rect x="28" y="114" width="90" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
                <text x="73" y="135" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">Treatment T</text>
                <text x="73" y="150" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">Cause / Action</text>

                <rect x="262" y="114" width="90" height="44" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
                <text x="307" y="135" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">Outcome Y</text>
                <text x="307" y="150" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">Metric / Target</text>

                {/* Middle/Top node Z / C / M */}
                <rect
                  x="132"
                  y="16"
                  width="116"
                  height="44"
                  rx="8"
                  fill={conditionZ ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
                  stroke={conditionZ ? 'var(--warn)' : 'var(--border-strong)'}
                  strokeWidth={conditionZ ? 2.4 : 1.5}
                />
                <text x="190" y="36" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">
                  {dagScenario === 'confounder' ? 'Confounder Z' : dagScenario === 'collider' ? 'Collider C' : 'Mediator M'}
                </text>
                <text x="190" y="51" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill={conditionZ ? 'var(--warn)' : 'var(--text-muted)'}>
                  {conditionZ ? '[ CONDITIONED ]' : 'Unconditioned'}
                </text>

                {/* Causal edge T -> Y */}
                {dagScenario !== 'collider' && (
                  <line x1="120" y1="136" x2="258" y2="136" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#dagArr)" />
                )}
                {dagScenario === 'collider' && (
                  <text x="190" y="140" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    No causal arrow T → Y (True ATE = 0)
                  </text>
                )}

                {/* Arrows between Z/C/M and T, Y */}
                {dagScenario === 'confounder' && (
                  <>
                    <line x1="158" y1="62" x2="94" y2="112" stroke={conditionZ ? 'var(--border-strong)' : 'var(--danger)'} strokeWidth="2" strokeDasharray={conditionZ ? '4 3' : undefined} markerEnd="url(#dagArr)" />
                    <line x1="222" y1="62" x2="286" y2="112" stroke={conditionZ ? 'var(--border-strong)' : 'var(--danger)'} strokeWidth="2" strokeDasharray={conditionZ ? '4 3' : undefined} markerEnd="url(#dagArr)" />
                  </>
                )}
                {dagScenario === 'collider' && (
                  <>
                    <line x1="94" y1="112" x2="158" y2="62" stroke={conditionZ ? 'var(--danger)' : 'var(--text-muted)'} strokeWidth="2" markerEnd={conditionZ ? 'url(#dagArrDanger)' : 'url(#dagArr)'} />
                    <line x1="286" y1="112" x2="222" y2="62" stroke={conditionZ ? 'var(--danger)' : 'var(--text-muted)'} strokeWidth="2" markerEnd={conditionZ ? 'url(#dagArrDanger)' : 'url(#dagArr)'} />
                    {conditionZ && (
                      <line x1="120" y1="136" x2="260" y2="136" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" />
                    )}
                  </>
                )}
                {dagScenario === 'mediator' && (
                  <>
                    <line x1="94" y1="112" x2="158" y2="62" stroke={conditionZ ? 'var(--border-strong)' : 'var(--accent)'} strokeWidth="2" markerEnd="url(#dagArr)" />
                    <line x1="222" y1="62" x2="286" y2="112" stroke={conditionZ ? 'var(--border-strong)' : 'var(--accent)'} strokeWidth="2" markerEnd="url(#dagArr)" />
                  </>
                )}
              </svg>

              <div style={{ marginTop: '0.6rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Toggle adjustment on <strong>{dagStats.nodeLabel}</strong>:
                </span>
                <button
                  type="button"
                  className={`step-btn ${conditionZ ? 'primary' : ''}`}
                  onClick={() => setConditionZ((v) => !v)}
                >
                  <GitBranch size={13} /> {conditionZ ? 'Stop Conditioning' : 'Condition / Control For Node'}
                </button>
              </div>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Identification &amp; Numerical Bias Audit
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>True Total ATE:</span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>{dagStats.trueAte.toFixed(1)}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Your Regression / Stratification Estimate:</span>
                    <strong className="mono" style={{ color: Math.abs(dagStats.bias) < 0.01 ? 'var(--ok)' : 'var(--danger)' }}>
                      {dagStats.estimated.toFixed(1)}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Estimation Bias:</span>
                    <strong className="mono" style={{ color: Math.abs(dagStats.bias) < 0.01 ? 'var(--ok)' : 'var(--danger)' }}>
                      {dagStats.bias >= 0 ? `+${dagStats.bias.toFixed(1)}` : dagStats.bias.toFixed(1)}
                    </strong>
                  </div>
                </div>
              </div>

              <div
                className={`lab-banner ${Math.abs(dagStats.bias) < 0.01 ? 'lab-banner--ok' : 'lab-banner--danger'}`}
                style={{ marginTop: '0.75rem', fontSize: '0.8rem' }}
              >
                <strong>{dagStats.pathStatus}</strong>
                <span style={{ color: 'var(--text-secondary)' }}>
                  {dagScenario === 'confounder'
                    ? 'A fork Z → T and Z → Y is open by default; you MUST condition on Z to block it.'
                    : dagScenario === 'collider'
                    ? 'A collider T → C ← Y is blocked by default; conditioning on C opens a spurious backdoor association!'
                    : 'Conditioning on post-treatment mediator M blocks the indirect causal pathway, causing over-control bias for Total ATE.'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* MODE 2: DID & CALLAWAY-SANT'ANNA */}
        {mode === 'did' && (
          <div className="lab-grid-2 causal-lab-anim">
            <div className="panel-box">
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                DID Regime &amp; Estimator Selector
              </div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.65rem' }}>
                <button
                  type="button"
                  className={`step-pill ${didScenario === 'parallel' ? 'active' : ''}`}
                  onClick={() => setDidScenario('parallel')}
                >
                  1. Clean Parallel Trends
                </button>
                <button
                  type="button"
                  className={`step-pill ${didScenario === 'violation' ? 'active' : ''}`}
                  onClick={() => setDidScenario('violation')}
                >
                  2. Pre-Trend Violation
                </button>
                <button
                  type="button"
                  className={`step-pill ${didScenario === 'staggered' ? 'active' : ''}`}
                  onClick={() => setDidScenario('staggered')}
                >
                  3. Staggered Adoption
                </button>
              </div>

              <svg
                viewBox="0 0 380 185"
                style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)' }}
                role="img"
                aria-label="Difference-in-Differences trajectory chart comparing Treated, Control, and Counterfactual trends"
              >
                <line x1="38" y1="158" x2="360" y2="158" stroke="var(--border-strong)" strokeWidth="1.2" />
                <line x1="38" y1="18" x2="38" y2="158" stroke="var(--border-strong)" strokeWidth="1.2" />
                {/* Treatment time marker */}
                <line
                  x1={didScenario === 'staggered' ? 102 : 231}
                  y1="18"
                  x2={didScenario === 'staggered' ? 102 : 231}
                  y2="158"
                  stroke="var(--warn)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <text x={didScenario === 'staggered' ? 106 : 235} y="28" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--warn)">
                  {didScenario === 'staggered' ? 'Early t=2' : 'Post t≥4'}
                </text>

                {(() => {
                  const xMap = (idx: number) => 46 + idx * 60;
                  const yMap = (v: number) => 154 - ((v - 8) / 34) * 126;
                  const pathFor = (arr: number[]) =>
                    arr.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xMap(i)} ${yMap(v).toFixed(1)}`).join(' ');
                  return (
                    <>
                      <path d={pathFor(didStats.counter)} fill="none" stroke="var(--text-muted)" strokeWidth="1.6" strokeDasharray="4 3" />
                      <path d={pathFor(didStats.ctrl)} fill="none" stroke="var(--teal)" strokeWidth="2.2" />
                      <path d={pathFor(didStats.treat)} fill="none" stroke="var(--accent)" strokeWidth="2.4" />
                      {didStats.tAxis.map((t, i) => (
                        <text key={t} x={xMap(i)} y="172" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                          t={t}
                        </text>
                      ))}
                    </>
                  );
                })()}
              </svg>

              {didScenario === 'staggered' && (
                <div style={{ marginTop: '0.55rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>Estimator mode:</span>
                  <button
                    type="button"
                    className={`step-btn ${useCallaway ? 'primary' : ''}`}
                    onClick={() => setUseCallaway((v) => !v)}
                  >
                    {useCallaway ? 'Callaway–Sant’Anna Active' : 'Switch to Callaway–Sant’Anna'}
                  </button>
                </div>
              )}
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  TWFE vs. Group-Time ATT(g, t) Readout
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>True Causal ATT:</span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>{didStats.trueAtt}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Naive TWFE Estimate:</span>
                    <strong className="mono" style={{ color: didScenario === 'parallel' ? 'var(--ok)' : 'var(--danger)' }}>
                      {didStats.twfeEst}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Callaway–Sant’Anna Estimate:</span>
                    <strong className="mono" style={{ color: didScenario === 'violation' ? 'var(--danger)' : 'var(--ok)' }}>
                      {didStats.csEst}
                    </strong>
                  </div>
                </div>
              </div>
              <div className={`lab-banner ${didStats.isBiased ? 'lab-banner--danger' : 'lab-banner--ok'}`} style={{ marginTop: '0.75rem', fontSize: '0.8rem' }}>
                <span>{didStats.note}</span>
              </div>
            </div>
          </div>
        )}

        {/* MODE 3: SYNTHETIC CONTROL */}
        {mode === 'synth' && (
          <div className="lab-grid-2 causal-lab-anim">
            <div className="panel-box">
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Convex Donor Weight Tuner (w₁ + w₂ + w₃ = 1)
              </div>
              <svg
                viewBox="0 0 380 185"
                style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)' }}
                role="img"
                aria-label="Synthetic control fit comparing Treated unit against weighted convex combination of donor units"
              >
                <line x1="38" y1="158" x2="360" y2="158" stroke="var(--border-strong)" strokeWidth="1.2" />
                <line x1="38" y1="18" x2="38" y2="158" stroke="var(--border-strong)" strokeWidth="1.2" />
                <line x1="216" y1="18" x2="216" y2="158" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="220" y="28" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--warn)">Policy t=5</text>

                {(() => {
                  const xMap = (idx: number) => 46 + idx * 43;
                  const yMap = (v: number) => 152 - ((v - 75) / 78) * 124;
                  const pathFor = (arr: number[]) =>
                    arr.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xMap(i)} ${yMap(v).toFixed(1)}`).join(' ');
                  return (
                    <>
                      <path d={pathFor(TREATED_Y)} fill="none" stroke="var(--accent)" strokeWidth="2.5" />
                      <path d={pathFor(synthStats.synthY)} fill="none" stroke="var(--teal)" strokeWidth="2.2" strokeDasharray="5 3" />
                      {TIMES.map((t, i) => (
                        <text key={t} x={xMap(i)} y="172" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                          t{t}
                        </text>
                      ))}
                    </>
                  );
                })()}
              </svg>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.6rem' }}>
                <label className="slider-control">
                  <span>Donor A (Low level, +4 slope) raw share: {rawW1} → w₁ = {synthStats.w1.toFixed(2)}</span>
                  <input type="range" min={0} max={100} value={rawW1} onChange={(e) => setRawW1(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <span>Donor B (High level, +4 slope) raw share: {rawW2} → w₂ = {synthStats.w2.toFixed(2)}</span>
                  <input type="range" min={0} max={100} value={rawW2} onChange={(e) => setRawW2(Number(e.target.value))} />
                </label>
                <label className="slider-control">
                  <span>Donor C (Flat +1 slope) raw share: {rawW3} → w₃ = {synthStats.w3.toFixed(2)}</span>
                  <input type="range" min={0} max={100} value={rawW3} onChange={(e) => setRawW3(Number(e.target.value))} />
                </label>
              </div>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Pre-Treatment Fit &amp; Causal Gap
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Pre-Treatment RMSPE (t=1..4):</span>
                    <strong className="mono" style={{ color: synthStats.preRmspe < 0.5 ? 'var(--ok)' : 'var(--danger)' }}>
                      {synthStats.preRmspe.toFixed(2)}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Avg Post-Treatment Effect (t=5..8):</span>
                    <strong className="mono" style={{ color: 'var(--accent)' }}>
                      {synthStats.postGap.toFixed(2)}
                    </strong>
                  </div>
                </div>
                <div style={{ marginTop: '0.65rem' }}>
                  <button
                    type="button"
                    className="step-btn primary"
                    onClick={() => {
                      setRawW1(50);
                      setRawW2(50);
                      setRawW3(0);
                    }}
                  >
                    <Sliders size={13} /> Snap to Optimal Convex Weights (0.50, 0.50, 0.00)
                  </button>
                </div>
              </div>
              <div
                className={`lab-banner ${synthStats.preRmspe < 0.5 ? 'lab-banner--ok' : 'lab-banner--warn'}`}
                style={{ marginTop: '0.75rem', fontSize: '0.8rem' }}
              >
                <span>
                  {synthStats.preRmspe < 0.5
                    ? 'Near-zero pre-RMSPE (0.00)! Synthetic Donor (0.5·A + 0.5·B) exactly matches both level and trend, isolating the true -11.5 post-policy drop.'
                    : 'Non-zero pre-RMSPE: Adding Donor C (flat slope) or skewing A/B introduces pre-treatment mismatch, biasing the post-policy gap.'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
