import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { CheckCircle2, FileCheck2, HelpCircle, RefreshCw, RotateCcw, Scale, XCircle } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'impossibility' | 'gerrymander' | 'fairlearn';
type PostPolicy = 'calibrated' | 'eq-odds' | 'dem-parity';

interface Challenge {
  id: string;
  tab: LabTab;
  prompt: string;
  truth: string;
  explanation: string;
}

const CHALLENGES: Challenge[] = [
  {
    id: 'ch-chouldechova',
    tab: 'impossibility',
    prompt:
      'Group A has base rate p_A = 0.50 and Group B has p_B = 0.25. Your risk score is calibrated (PPV_A = PPV_B = 0.75) and imperfectly accurate (FPR > 0, FNR > 0). Why must Equalized Odds fail?',
    truth: 'base-rate-impossibility',
    explanation:
      'By Chouldechova’s identity, FPR = [p / (1 - p)] * [(1 - PPV) / PPV] * (1 - FNR). When p_A != p_B and PPV is matched, matching both FPR and FNR is algebraically impossible unless the classifier is 100% perfect.',
  },
  {
    id: 'ch-gerrymander',
    tab: 'gerrymander',
    prompt:
      'A hiring model reports Demographic Parity gap = 0.01 across Gender (Men vs. Women) and 0.01 across Region (Urban vs. Rural). Why can intersectional auditing still uncover a severe violation?',
    truth: 'intersectional-cancels',
    explanation:
      'Subgroup gerrymandering occurs when opposite disparities cancel out in marginal averages (e.g., favoring Urban Women + Rural Men while rejecting Rural Women and Urban Men). Kearns et al. require auditing rich intersectional subgroups.',
  },
  {
    id: 'ch-fairlearn',
    tab: 'fairlearn',
    prompt:
      'In a Fairlearn MetricFrame release gate, overall accuracy is 91%, Demographic Parity difference is 0.04 (threshold <= 0.05), but worst-subgroup Recall drops to 0.54 (floor >= 0.75). Should the model ship?',
    truth: 'block-disaggregated-floor',
    explanation:
      'Aggregate accuracy and marginal DP differences hide worst-group harm. Governance gates enforce disaggregated minimum-performance floors (worst-subgroup Recall/FNR) alongside disparity bounds.',
  },
];

const OPTIONS: { id: string; label: string }[] = [
  {
    id: 'base-rate-impossibility',
    label: 'Chouldechova identity couples FPR, FNR, PPV, and base rate p; unequal p breaks simultaneous equality',
  },
  {
    id: 'intersectional-cancels',
    label: 'Marginal fairness allows opposite subgroup errors to cancel out across intersections (gerrymandering)',
  },
  {
    id: 'block-disaggregated-floor',
    label: 'Block release: worst-subgroup Recall violates the disaggregated safety floor despite small DP gap',
  },
  {
    id: 'drop-protected-attr',
    label: 'Dropping the protected attribute A from features automatically guarantees Equalized Odds',
  },
];

function computeGroupMetrics(p: number, tpr: number, fpr: number, n = 1000) {
  const pos = Math.round(n * p);
  const neg = n - pos;
  const tp = Math.round(pos * tpr);
  const fn = pos - tp;
  const fp = Math.round(neg * fpr);
  const tn = neg - fp;
  const posRate = (tp + fp) / n;
  const ppv = tp + fp > 0 ? tp / (tp + fp) : 0;
  return { pos, neg, tp, fn, fp, tn, tpr: tp / pos, fpr: fp / neg, posRate, ppv };
}

export function FairnessImpossibilityTradeoffLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('impossibility');

  // Tab 1: Confusion Matrix & Impossibility
  const [baseRateA, setBaseRateA] = useState<number>(0.5);
  const [baseRateB, setBaseRateB] = useState<number>(0.25);
  const [policy, setPolicy] = useState<PostPolicy>('calibrated');

  // Tab 2: Subgroup Gerrymandering & Feedback Loop
  const [auditView, setAuditView] = useState<'marginal' | 'intersectional'>('marginal');
  const [feedbackRounds, setFeedbackRounds] = useState<number>(1);

  // Tab 3: Fairlearn Gate
  const [dpLimit, setDpLimit] = useState<number>(0.05);
  const [recallFloor, setRecallFloor] = useState<number>(0.75);
  const [mitigated, setMitigated] = useState<boolean>(false);

  // Challenge
  const [challengeIdx, setChallengeIdx] = useState<number>(0);
  const [guess, setGuess] = useState<string | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current) return;
      gsap.fromTo(
        stageRef.current,
        { opacity: 0.55, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }
      );
    },
    { dependencies: [tab, policy, auditView, mitigated] }
  );

  const cmData = useMemo(() => {
    // Score calibration curve: base accuracy gives TPR=0.80, FPR=0.20 at threshold 0.5,
    // except matching PPV at unequal base rates forces Group B higher threshold (lower TPR/FPR)
    if (policy === 'calibrated') {
      // Match PPV = 0.75 for both groups via Chouldechova relation:
      // For PPV = 0.75 => (1-PPV)/PPV = 1/3. So FPR = (p/(1-p)) * (1/3) * TPR
      const tprA = 0.75;
      const fprA = Math.min(0.95, (baseRateA / (1 - baseRateA)) * (1 / 3) * tprA);
      const tprB = 0.75;
      const fprB = Math.min(0.95, (baseRateB / (1 - baseRateB)) * (1 / 3) * tprB);
      return {
        A: computeGroupMetrics(baseRateA, tprA, fprA),
        B: computeGroupMetrics(baseRateB, tprB, fprB),
      };
    }
    if (policy === 'eq-odds') {
      // Force TPR_A == TPR_B == 0.76 and FPR_A == FPR_B == 0.18
      return {
        A: computeGroupMetrics(baseRateA, 0.76, 0.18),
        B: computeGroupMetrics(baseRateB, 0.76, 0.18),
      };
    }
    // Match Demographic Parity: force P(Yhat=1) equal ~ 0.45 for both
    // posRate = p*tpr + (1-p)*fpr = 0.45
    const targetPosRate = 0.45;
    const tprA = Math.min(0.95, Math.max(0.25, targetPosRate + 0.25 * (1 - baseRateA)));
    const fprA = Math.max(0.02, Math.min(0.95, (targetPosRate - baseRateA * tprA) / (1 - baseRateA)));
    const tprB = Math.min(0.95, Math.max(0.25, targetPosRate + 0.25 * (1 - baseRateB)));
    const fprB = Math.max(0.02, Math.min(0.95, (targetPosRate - baseRateB * tprB) / (1 - baseRateB)));
    return {
      A: computeGroupMetrics(baseRateA, tprA, fprA),
      B: computeGroupMetrics(baseRateB, tprB, fprB),
    };
  }, [baseRateA, baseRateB, policy]);

  const gaps = useMemo(() => {
    const dpGap = Math.abs(cmData.A.posRate - cmData.B.posRate);
    const tprGap = Math.abs(cmData.A.tpr - cmData.B.tpr);
    const fprGap = Math.abs(cmData.A.fpr - cmData.B.fpr);
    const ppvGap = Math.abs(cmData.A.ppv - cmData.B.ppv);
    return { dpGap, tprGap, fprGap, ppvGap };
  }, [cmData]);

  // Feedback loop model over t = 1..6 rounds
  const feedbackData = useMemo(() => {
    const initialGap = 0.08;
    const groupBShare = Math.max(0.05, 0.35 - (feedbackRounds - 1) * 0.055);
    const observedGap = Math.min(0.65, initialGap * Math.pow(1.42, feedbackRounds - 1));
    return { groupBShare, observedGap };
  }, [feedbackRounds]);

  // Fairlearn MetricFrame mock
  const fairlearnRows = useMemo(() => {
    if (!mitigated) {
      return [
        { group: 'Subgroup A1 (Urban)', acc: 0.93, recall: 0.89, selRate: 0.44 },
        { group: 'Subgroup A2 (Rural)', acc: 0.90, recall: 0.81, selRate: 0.40 },
        { group: 'Subgroup B1 (Urban)', acc: 0.89, recall: 0.77, selRate: 0.41 },
        { group: 'Subgroup B2 (Rural)', acc: 0.84, recall: 0.54, selRate: 0.38 },
      ];
    }
    return [
      { group: 'Subgroup A1 (Urban)', acc: 0.91, recall: 0.85, selRate: 0.42 },
      { group: 'Subgroup A2 (Rural)', acc: 0.89, recall: 0.82, selRate: 0.40 },
      { group: 'Subgroup B1 (Urban)', acc: 0.89, recall: 0.80, selRate: 0.41 },
      { group: 'Subgroup B2 (Rural)', acc: 0.88, recall: 0.78, selRate: 0.39 },
    ];
  }, [mitigated]);

  const fairlearnGate = useMemo(() => {
    const selRates = fairlearnRows.map((r) => r.selRate);
    const recalls = fairlearnRows.map((r) => r.recall);
    const dpDiff = Math.max(...selRates) - Math.min(...selRates);
    const minRecall = Math.min(...recalls);
    const pass = dpDiff <= dpLimit + 1e-6 && minRecall >= recallFloor - 1e-6;
    return { dpDiff, minRecall, pass };
  }, [fairlearnRows, dpLimit, recallFloor]);

  const currentChallenge = CHALLENGES[challengeIdx];
  const isRight = guess === currentChallenge.truth;

  return (
    <CustomLab title="Interactive Lab: Chouldechova 2x2 Impossibility, Gerrymandering & Fairlearn Gate">
      <div className="lab-card">
        <div className="prim-controls" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`step-btn ${tab === 'impossibility' ? 'active' : ''}`}
              onClick={() => {
                setTab('impossibility');
                setChallengeIdx(0);
                setGuess(null);
              }}
            >
              <Scale size={14} /> 1. Chouldechova 2x2 Impossibility
            </button>
            <button
              type="button"
              className={`step-btn ${tab === 'gerrymander' ? 'active' : ''}`}
              onClick={() => {
                setTab('gerrymander');
                setChallengeIdx(1);
                setGuess(null);
              }}
            >
              <RefreshCw size={14} /> 2. Gerrymandering &amp; Feedback
            </button>
            <button
              type="button"
              className={`step-btn ${tab === 'fairlearn' ? 'active' : ''}`}
              onClick={() => {
                setTab('fairlearn');
                setChallengeIdx(2);
                setGuess(null);
              }}
            >
              <FileCheck2 size={14} /> 3. Fairlearn Sign-off Gate
            </button>
          </div>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setBaseRateA(0.5);
              setBaseRateB(0.25);
              setPolicy('calibrated');
              setAuditView('marginal');
              setFeedbackRounds(1);
              setDpLimit(0.05);
              setRecallFloor(0.75);
              setMitigated(false);
              setGuess(null);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>

        <div ref={stageRef}>
          {tab === 'impossibility' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <div className="panel-box-title">Base Rates &amp; Fairness Constraint Mode</div>
                  <div className="kv-list" style={{ gap: '0.6rem' }}>
                    <label className="slider-control">
                      <span className="kv-row">
                        <span>Group A Base Rate p_A = P(Y=1 | A)</span>
                        <strong className="mono">{baseRateA.toFixed(2)}</strong>
                      </span>
                      <input
                        type="range"
                        min={0.15}
                        max={0.75}
                        step={0.05}
                        value={baseRateA}
                        onChange={(e) => setBaseRateA(Number(e.target.value))}
                      />
                    </label>
                    <label className="slider-control">
                      <span className="kv-row">
                        <span>Group B Base Rate p_B = P(Y=1 | B)</span>
                        <strong className="mono">{baseRateB.toFixed(2)}</strong>
                      </span>
                      <input
                        type="range"
                        min={0.15}
                        max={0.75}
                        step={0.05}
                        value={baseRateB}
                        onChange={(e) => setBaseRateB(Number(e.target.value))}
                      />
                    </label>
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className={`step-btn ${policy === 'calibrated' ? 'active' : ''}`}
                        onClick={() => setPolicy('calibrated')}
                      >
                        Enforce Calibration (PPV_A = PPV_B)
                      </button>
                      <button
                        type="button"
                        className={`step-btn ${policy === 'eq-odds' ? 'active' : ''}`}
                        onClick={() => setPolicy('eq-odds')}
                      >
                        Enforce Equalized Odds (Hardt)
                      </button>
                      <button
                        type="button"
                        className={`step-btn ${policy === 'dem-parity' ? 'active' : ''}`}
                        onClick={() => setPolicy('dem-parity')}
                      >
                        Enforce Demographic Parity
                      </button>
                    </div>
                  </div>
                </div>

                <div className="panel-box">
                  <div className="panel-box-title">Disparity Summary (Lower = Closer to Parity)</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Demographic Parity Gap |P(Ŷ=1|A) − P(Ŷ=1|B)|</span>
                      <strong className="mono" style={{ color: gaps.dpGap < 0.02 ? 'var(--ok)' : 'var(--warn)' }}>
                        {gaps.dpGap.toFixed(3)}
                      </strong>
                    </div>
                    <div className="kv-row">
                      <span>TPR Gap |TPR_A − TPR_B|</span>
                      <strong className="mono" style={{ color: gaps.tprGap < 0.02 ? 'var(--ok)' : 'var(--warn)' }}>
                        {gaps.tprGap.toFixed(3)}
                      </strong>
                    </div>
                    <div className="kv-row">
                      <span>FPR Gap |FPR_A − FPR_B|</span>
                      <strong className="mono" style={{ color: gaps.fprGap < 0.02 ? 'var(--ok)' : 'var(--danger)' }}>
                        {gaps.fprGap.toFixed(3)}
                      </strong>
                    </div>
                    <div className="kv-row">
                      <span>Calibration / PPV Gap |PPV_A − PPV_B|</span>
                      <strong className="mono" style={{ color: gaps.ppvGap < 0.02 ? 'var(--ok)' : 'var(--danger)' }}>
                        {gaps.ppvGap.toFixed(3)}
                      </strong>
                    </div>
                  </div>
                  <div className="lab-banner lab-banner--warn" style={{ marginTop: '0.65rem', fontSize: '0.79rem' }}>
                    {Math.abs(baseRateA - baseRateB) < 0.01
                      ? 'Base rates match (p_A = p_B): Calibration, Equalized Odds, and Demographic Parity can coexist!'
                      : policy === 'calibrated'
                      ? `With p_A=${baseRateA.toFixed(2)} vs p_B=${baseRateB.toFixed(2)}, matching PPV=0.75 forces FPR gap = ${gaps.fprGap.toFixed(3)}!`
                      : policy === 'eq-odds'
                      ? `Equalized Odds sets TPR & FPR equal, breaking PPV calibration (gap ${gaps.ppvGap.toFixed(3)}) and Demographic Parity!`
                      : `Demographic Parity equalizes selection rates (${cmData.A.posRate.toFixed(2)}), breaking both Equalized Odds and PPV calibration!`}
                  </div>
                </div>
              </div>

              {/* 2x2 Confusion Matrices side by side */}
              <div className="lab-grid-2">
                {(['A', 'B'] as const).map((g) => {
                  const m = cmData[g];
                  return (
                    <div key={g} className="panel-box">
                      <div className="panel-box-title">
                        Group {g} (n = 1,000, p = {(g === 'A' ? baseRateA : baseRateB).toFixed(2)})
                      </div>
                      <table className="state-trace-table">
                        <thead>
                          <tr>
                            <th>Actual \ Pred</th>
                            <th>Ŷ = 1</th>
                            <th>Ŷ = 0</th>
                            <th>Rate</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="mono">Y = 1 ({m.pos})</td>
                            <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>TP {m.tp}</td>
                            <td className="mono" style={{ color: 'var(--danger)' }}>FN {m.fn}</td>
                            <td className="mono">TPR {(m.tpr * 100).toFixed(1)}%</td>
                          </tr>
                          <tr>
                            <td className="mono">Y = 0 ({m.neg})</td>
                            <td className="mono" style={{ color: 'var(--warn)' }}>FP {m.fp}</td>
                            <td className="mono">TN {m.tn}</td>
                            <td className="mono">FPR {(m.fpr * 100).toFixed(1)}%</td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
                        Sel. Rate P(Ŷ=1): {(m.posRate * 100).toFixed(1)}% · PPV P(Y=1|Ŷ=1): {(m.ppv * 100).toFixed(1)}%
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'gerrymander' && (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Subgroup Gerrymandering Audit</div>
                <div className="prim-controls" style={{ marginBottom: '0.6rem' }}>
                  <button
                    type="button"
                    className={`step-btn ${auditView === 'marginal' ? 'active' : ''}`}
                    onClick={() => setAuditView('marginal')}
                  >
                    Marginal View (Gender / Region)
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${auditView === 'intersectional' ? 'danger-active' : ''}`}
                    onClick={() => setAuditView('intersectional')}
                  >
                    Intersectional View (Gender × Region)
                  </button>
                </div>
                {auditView === 'marginal' ? (
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Men Selection Rate vs. Women</span>
                      <strong className="mono" style={{ color: 'var(--ok)' }}>50% vs. 50% (Gap = 0.00)</strong>
                    </div>
                    <div className="kv-row">
                      <span>Urban Selection Rate vs. Rural</span>
                      <strong className="mono" style={{ color: 'var(--ok)' }}>50% vs. 50% (Gap = 0.00)</strong>
                    </div>
                  </div>
                ) : (
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Urban Women</span>
                      <strong className="mono" style={{ color: 'var(--ok)' }}>80% Selected</strong>
                    </div>
                    <div className="kv-row">
                      <span>Rural Men</span>
                      <strong className="mono" style={{ color: 'var(--ok)' }}>80% Selected</strong>
                    </div>
                    <div className="kv-row">
                      <span>Rural Women</span>
                      <strong className="mono" style={{ color: 'var(--danger)' }}>20% Selected!</strong>
                    </div>
                    <div className="kv-row">
                      <span>Urban Men</span>
                      <strong className="mono" style={{ color: 'var(--danger)' }}>20% Selected!</strong>
                    </div>
                  </div>
                )}
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Runaway Credit / Policing Feedback Loop</div>
                <label className="slider-control" style={{ marginBottom: '0.6rem' }}>
                  <span className="kv-row">
                    <span>Retraining Iteration t</span>
                    <strong className="mono">Round {feedbackRounds} / 6</strong>
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    step={1}
                    value={feedbackRounds}
                    onChange={(e) => setFeedbackRounds(Number(e.target.value))}
                  />
                </label>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Group B Observed Training Labels</span>
                    <strong className="mono">{(feedbackData.groupBShare * 100).toFixed(1)}% of data</strong>
                  </div>
                  <div className="kv-row">
                    <span>Compounded Disparity Gap</span>
                    <strong className="mono" style={{ color: feedbackRounds >= 4 ? 'var(--danger)' : 'var(--warn)' }}>
                      {(feedbackData.observedGap * 100).toFixed(1)}%
                    </strong>
                  </div>
                </div>
                <div className="lab-banner lab-banner--danger" style={{ marginTop: '0.65rem', fontSize: '0.79rem' }}>
                  Only granted loans (or policed neighborhoods) produce observed labels. Unsampled counterfactuals starve Group B data and compound bias each retrain!
                </div>
              </div>
            </div>
          )}

          {tab === 'fairlearn' && (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Fairlearn MetricFrame Disaggregated Audit</div>
                <div className="prim-controls" style={{ marginBottom: '0.6rem' }}>
                  <button
                    type="button"
                    className={`step-btn ${!mitigated ? 'danger-active' : ''}`}
                    onClick={() => setMitigated(false)}
                  >
                    Baseline Model
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${mitigated ? 'active' : ''}`}
                    onClick={() => setMitigated(true)}
                  >
                    Post ExponentiatedGradient + ThresholdOptimizer
                  </button>
                </div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Subgroup</th>
                      <th>Acc</th>
                      <th>Recall</th>
                      <th>Sel Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fairlearnRows.map((r) => (
                      <tr key={r.group} className={r.recall < recallFloor ? 'fault' : ''}>
                        <td>{r.group}</td>
                        <td className="mono">{r.acc.toFixed(2)}</td>
                        <td className="mono" style={{ color: r.recall < recallFloor ? 'var(--danger)' : 'var(--ok)', fontWeight: 700 }}>
                          {r.recall.toFixed(2)}
                        </td>
                        <td className="mono">{r.selRate.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Governance Release Gate Policy</div>
                <div className="kv-list" style={{ gap: '0.55rem' }}>
                  <label className="slider-control">
                    <span className="kv-row">
                      <span>Max DP Difference Allowed</span>
                      <strong className="mono">≤ {dpLimit.toFixed(2)}</strong>
                    </span>
                    <input
                      type="range"
                      min={0.02}
                      max={0.12}
                      step={0.01}
                      value={dpLimit}
                      onChange={(e) => setDpLimit(Number(e.target.value))}
                    />
                  </label>
                  <label className="slider-control">
                    <span className="kv-row">
                      <span>Worst-Subgroup Recall Floor</span>
                      <strong className="mono">≥ {recallFloor.toFixed(2)}</strong>
                    </span>
                    <input
                      type="range"
                      min={0.5}
                      max={0.85}
                      step={0.05}
                      value={recallFloor}
                      onChange={(e) => setRecallFloor(Number(e.target.value))}
                    />
                  </label>
                  <div className="kv-row">
                    <span>Measured DP Diff</span>
                    <strong className="mono">{fairlearnGate.dpDiff.toFixed(2)}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Measured Worst-Subgroup Recall</span>
                    <strong className="mono">{fairlearnGate.minRecall.toFixed(2)}</strong>
                  </div>
                </div>
                <div
                  className={`lab-banner ${fairlearnGate.pass ? 'lab-banner--ok' : 'lab-banner--danger'}`}
                  style={{ marginTop: '0.7rem', fontSize: '0.82rem' }}
                >
                  <strong>{fairlearnGate.pass ? 'SIGN-OFF GRANTED:' : 'RELEASE BLOCKED:'}</strong>{' '}
                  {fairlearnGate.pass
                    ? 'All intersectional subgroups satisfy both disparity bounds and minimum recall floor.'
                    : 'Subgroup B2 fails the disaggregated recall floor despite acceptable marginal DP difference.'}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Predict -> Observe -> Explain */}
        <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.4rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 650, fontSize: '0.85rem' }}>
              <HelpCircle size={15} style={{ color: 'var(--accent)' }} />
              Predict → Observe → Explain ({challengeIdx + 1}/{CHALLENGES.length})
            </span>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              {CHALLENGES.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  className={`step-pill ${challengeIdx === idx ? 'active' : ''}`}
                  onClick={() => {
                    setChallengeIdx(idx);
                    setTab(c.tab);
                    setGuess(null);
                  }}
                >
                  Q{idx + 1}
                </button>
              ))}
            </div>
          </div>
          <div style={{ fontSize: '0.86rem', fontWeight: 600, marginBottom: '0.55rem' }}>{currentChallenge.prompt}</div>
          <div className="check-options">
            {OPTIONS.map((opt) => {
              const chosen = guess === opt.id;
              const right = opt.id === currentChallenge.truth;
              const cls = guess ? (right ? 'correct' : chosen ? 'wrong' : '') : '';
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`check-option ${cls}`}
                  onClick={() => setGuess(opt.id)}
                >
                  <span style={{ fontSize: '0.82rem' }}>{opt.label}</span>
                </button>
              );
            })}
          </div>
          {guess && (
            <div className={`lab-banner ${isRight ? 'lab-banner--ok' : 'lab-banner--danger'}`} style={{ marginTop: '0.6rem', fontSize: '0.82rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'flex-start', gap: '0.45rem' }}>
                {isRight ? (
                  <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <XCircle size={16} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
                )}
                <span>{currentChallenge.explanation}</span>
              </span>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
