import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Lock, RotateCcw, ShieldAlert, Unlock } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'shap' | 'recourse' | 'rashomon';
type ApplicantPreset = 'denial' | 'borderline' | 'approved';
type ManifoldMode = 'marginal' | 'conditional';

interface CoalitionRow {
  subsetLabel: string;
  size: number;
  vS: number;
  vSWithI: number;
  marginal: number;
  weightLabel: string;
  weight: number;
  contribution: number;
}

const PRESET_GAMES: Record<
  ApplicantPreset,
  {
    name: string;
    subtitle: string;
    vEmpty: number;
    v: Record<string, number>;
    featureValues: { I: string; D: string; H: string };
  }
> = {
  denial: {
    name: 'Applicant #402 (High Income, Heavy Debt)',
    subtitle: 'Score falls below 0.65 approval threshold despite strong income',
    vEmpty: 0.50,
    featureValues: {
      I: 'Income = $140k',
      D: 'Debt-to-Income = 58%',
      H: 'Credit History = 1.5 yr',
    },
    v: {
      '': 0.50,
      I: 0.68,
      D: 0.32,
      H: 0.44,
      ID: 0.44,
      IH: 0.62,
      DH: 0.26,
      IDH: 0.38,
    },
  },
  borderline: {
    name: 'Applicant #118 (Worked 3-Player Textbook Case)',
    subtitle: 'Exact 2-decimal Shapley allocation across Income, DTI, and History',
    vEmpty: 0.50,
    featureValues: {
      I: 'Income = $110k',
      D: 'Debt-to-Income = 41%',
      H: 'Credit History = 7 yr',
    },
    v: {
      '': 0.50,
      I: 0.62,
      D: 0.38,
      H: 0.56,
      ID: 0.56,
      IH: 0.74,
      DH: 0.50,
      IDH: 0.74,
    },
  },
  approved: {
    name: 'Applicant #809 (Clean Prime Profile)',
    subtitle: 'All three features push above the 0.50 baseline toward 0.86',
    vEmpty: 0.50,
    featureValues: {
      I: 'Income = $130k',
      D: 'Debt-to-Income = 18%',
      H: 'Credit History = 11 yr',
    },
    v: {
      '': 0.50,
      I: 0.65,
      D: 0.62,
      H: 0.59,
      ID: 0.77,
      IH: 0.74,
      DH: 0.71,
      IDH: 0.86,
    },
  },
};

function sortKey(chars: string[]): string {
  const order = ['I', 'D', 'H'];
  return [...chars].sort((a, b) => order.indexOf(a) - order.indexOf(b)).join('');
}

function computePlayerRows(v: Record<string, number>, player: 'I' | 'D' | 'H'): {
  rows: CoalitionRow[];
  phi: number;
} {
  const others = (['I', 'D', 'H'] as const).filter((p) => p !== player);
  const subsets: string[][] = [[], [others[0]], [others[1]], [others[0], others[1]]];
  const rows: CoalitionRow[] = subsets.map((sub) => {
    const keyS = sortKey(sub);
    const keySI = sortKey([...sub, player]);
    const vS = v[keyS];
    const vSWithI = v[keySI];
    const marginal = vSWithI - vS;
    const size = sub.length;
    const weight = size === 0 || size === 2 ? 1 / 3 : 1 / 6;
    const weightLabel = size === 0 || size === 2 ? '1/3' : '1/6';
    return {
      subsetLabel: sub.length === 0 ? '∅' : `{${sub.join(', ')}}`,
      size,
      vS,
      vSWithI,
      marginal,
      weightLabel,
      weight,
      contribution: weight * marginal,
    };
  });
  const phi = rows.reduce((acc, r) => acc + r.contribution, 0);
  return { rows, phi };
}

export function ShapCounterfactualRecourseLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('shap');

  // Tab 1: Shapley 3-player game
  const [preset, setPreset] = useState<ApplicantPreset>('borderline');
  const [focusPlayer, setFocusPlayer] = useState<'I' | 'D' | 'H'>('I');
  const [synergyShift, setSynergyShift] = useState(0); // -0.12..+0.12 on full coalition v(IDH)

  // Tab 2: Counterfactual recourse optimizer
  const [lockAge, setLockAge] = useState(true);
  const [dtiReductionPct, setDtiReductionPct] = useState(14); // 0..30 percentage points down
  const [incomeGainK, setIncomeGainK] = useState(10); // 0..40 ($k)
  const [tenureMonthsAdd, setTenureMonthsAdd] = useState(12); // 0..36 months
  const [ageShiftYears, setAgeShiftYears] = useState(0); // -15..+15 (invalid if locked)

  // Tab 3: On-manifold vs Off-manifold + Rashomon Multiplicity
  const [manifoldMode, setManifoldMode] = useState<ManifoldMode>('marginal');
  const [scaffoldingBias, setScaffoldingBias] = useState(65); // 0..100% OOD detector camouflage
  const [rashomonEpsilon, setRashomonEpsilon] = useState(1.0); // 0.0..2.0% AUC tolerance

  const shapAnalysis = useMemo(() => {
    const base = PRESET_GAMES[preset];
    const vAdj: Record<string, number> = {
      ...base.v,
      IDH: Number((base.v.IDH + synergyShift).toFixed(3)),
    };
    const resI = computePlayerRows(vAdj, 'I');
    const resD = computePlayerRows(vAdj, 'D');
    const resH = computePlayerRows(vAdj, 'H');
    const totalSurplus = vAdj.IDH - base.vEmpty;
    const sumPhi = resI.phi + resD.phi + resH.phi;
    const focused = focusPlayer === 'I' ? resI : focusPlayer === 'D' ? resD : resH;
    return {
      meta: base,
      vAdj,
      phi: { I: resI.phi, D: resD.phi, H: resH.phi },
      rows: focused.rows,
      totalSurplus,
      sumPhi,
    };
  }, [preset, focusPlayer, synergyShift]);

  const recourseSim = useMemo(() => {
    // Baseline denied applicant: Score = 0.48 (threshold 0.65 -> needs +0.17)
    // True linear-log-odds surrogate around boundary:
    // +0.010 per 1% DTI reduction, +0.003 per $1k income gain, +0.0025 per tenure month, +0.008 per age year
    const baseScore = 0.48;
    const threshold = 0.65;
    const effectiveAgeShift = lockAge ? 0 : ageShiftYears;

    const deltaDti = dtiReductionPct * 0.01;
    const deltaInc = incomeGainK * 0.003;
    const deltaTenure = tenureMonthsAdd * 0.0025;
    const deltaAge = effectiveAgeShift * 0.008;

    const newScore = Math.min(0.99, Math.max(0.05, baseScore + deltaDti + deltaInc + deltaTenure + deltaAge));
    const approved = newScore >= threshold;

    // MAD-normalized L1 effort cost (higher = harder for real human to accomplish)
    // MADs: DTI = 10%, Income = $20k, Tenure = 24 mo, Age = 10 yr (or Infinity if immutable)
    const dtiCost = dtiReductionPct / 10;
    const incCost = incomeGainK / 20;
    const tenureCost = tenureMonthsAdd / 24;
    const ageCost = effectiveAgeShift === 0 ? 0 : lockAge ? 999 : Math.abs(effectiveAgeShift) / 10;
    const totalMadCost = dtiCost + incCost + tenureCost + ageCost;

    // Causal side-effect check: paying down DTI while raising income rapidly in 0 months? Realistic if debt paid or tenure added
    const infeasibleWarning = !lockAge && effectiveAgeShift !== 0;

    return {
      baseScore,
      threshold,
      newScore,
      approved,
      totalMadCost,
      infeasibleWarning,
      dtiCost,
      incCost,
      tenureCost,
      effectiveAgeShift,
    };
  }, [lockAge, dtiReductionPct, incomeGainK, tenureMonthsAdd, ageShiftYears]);

  const manifoldSim = useMemo(() => {
    // True biased model uses Protected Proxy Zip/Age for 60% of rejection weight when on-manifold
    // Under marginal (off-manifold) KernelSHAP, Slack scaffolding detects OOD samples (e.g., Age=22, Tenure=35yr)
    // and routes OOD queries to a benign decoy model!
    const bias = scaffoldingBias / 100;
    const trueProtectedShare = 58; // % true causal reliance on sensitive proxy
    const reportedProtectedShare =
      manifoldMode === 'marginal'
        ? Math.max(3, Math.round(trueProtectedShare * (1 - 0.92 * bias)))
        : Math.round(trueProtectedShare * (1 - 0.08 * bias));
    const reportedDecoyShare = 100 - reportedProtectedShare;
    const auditFooled = manifoldMode === 'marginal' && bias >= 0.45;

    // Rashomon multiplicity across models within rashomonEpsilon AUC of best (88.0%)
    const numModelsInRashomon = Math.round(1 + rashomonEpsilon * 6);
    const recourseFlipRate = Math.min(78, Math.round(rashomonEpsilon * 34));
    const shapSignFlipRate = Math.min(64, Math.round(rashomonEpsilon * 28));

    return {
      trueProtectedShare,
      reportedProtectedShare,
      reportedDecoyShare,
      auditFooled,
      numModelsInRashomon,
      recourseFlipRate,
      shapSignFlipRate,
    };
  }, [manifoldMode, scaffoldingBias, rashomonEpsilon]);

  const resetAll = () => {
    setPreset('borderline');
    setFocusPlayer('I');
    setSynergyShift(0);
    setLockAge(true);
    setDtiReductionPct(14);
    setIncomeGainK(10);
    setTenureMonthsAdd(12);
    setAgeShiftYears(0);
    setManifoldMode('marginal');
    setScaffoldingBias(65);
    setRashomonEpsilon(1.0);
  };

  return (
    <CustomLab
      title="SHAP Coalition, Counterfactual Recourse & Manifold Audit Lab"
      badge="Ch. 8 Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={resetAll}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="prim-controls" role="tablist" aria-label="Explainability lab modes">
        <button
          type="button"
          className={`step-btn ${tab === 'shap' ? 'active' : ''}`}
          onClick={() => setTab('shap')}
        >
          1. 3-Player Shapley Game
        </button>
        <button
          type="button"
          className={`step-btn ${tab === 'recourse' ? 'active' : ''}`}
          onClick={() => setTab('recourse')}
        >
          2. Counterfactual Recourse
        </button>
        <button
          type="button"
          className={`step-btn ${tab === 'rashomon' ? 'active' : ''}`}
          onClick={() => setTab('rashomon')}
        >
          3. Off-Manifold &amp; Rashomon Traps
        </button>
      </div>

      {tab === 'shap' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div className="prim-controls">
            {(['borderline', 'denial', 'approved'] as ApplicantPreset[]).map((p) => (
              <button
                key={p}
                type="button"
                className={`step-pill ${preset === p ? 'active' : ''}`}
                onClick={() => setPreset(p)}
              >
                {PRESET_GAMES[p].name}
              </button>
            ))}
          </div>

          <div className="lab-banner">
            <div style={{ fontSize: '0.82rem' }}>
              <strong>{shapAnalysis.meta.name}:</strong> {shapAnalysis.meta.subtitle}
              <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                {shapAnalysis.meta.featureValues.I} · {shapAnalysis.meta.featureValues.D} · {shapAnalysis.meta.featureValues.H}
              </div>
            </div>
            <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent)' }}>
              f(x) − E[f] = {shapAnalysis.vAdj.IDH.toFixed(2)} − {shapAnalysis.meta.vEmpty.toFixed(2)} ={' '}
              {shapAnalysis.totalSurplus >= 0 ? '+' : ''}
              {shapAnalysis.totalSurplus.toFixed(3)}
            </div>
          </div>

          <div className="lab-grid-3">
            {(['I', 'D', 'H'] as const).map((player) => {
              const val = shapAnalysis.phi[player];
              const pct = Math.min(100, Math.abs(val) * 320);
              const label =
                player === 'I' ? 'Income (I)' : player === 'D' ? 'Debt-to-Income (D)' : 'Credit History (H)';
              return (
                <button
                  key={player}
                  type="button"
                  className="panel-box"
                  onClick={() => setFocusPlayer(player)}
                  style={{
                    textAlign: 'left',
                    cursor: 'pointer',
                    borderColor: focusPlayer === player ? 'var(--accent)' : 'var(--border)',
                    borderWidth: focusPlayer === player ? 2 : 1,
                    transition: reducedMotion ? 'none' : 'border-color 0.15s ease',
                  }}
                >
                  <div className="panel-box-title">{label}</div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '1.1rem',
                      fontWeight: 700,
                      color: val >= 0 ? 'var(--ok)' : 'var(--danger)',
                    }}
                  >
                    φ_{player} = {val >= 0 ? '+' : ''}
                    {val.toFixed(3)}
                  </div>
                  <div
                    style={{
                      marginTop: '0.45rem',
                      height: 8,
                      borderRadius: 999,
                      background: 'var(--bg-subtle)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        background: val >= 0 ? 'var(--ok)' : 'var(--danger)',
                        transition: reducedMotion ? 'none' : 'width 0.2s ease',
                      }}
                    />
                  </div>
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                    Click to inspect all 4 coalitions S ⊆ N \ &#123;{player}&#125;
                  </div>
                </button>
              );
            })}
          </div>

          <div className="panel-box">
            <div className="slider-control">
              <div className="kv-row">
                <span>
                  Interaction synergy perturbation on full coalition v(&#123;I, D, H&#125;)
                </span>
                <span className="mono">
                  {synergyShift >= 0 ? '+' : ''}
                  {synergyShift.toFixed(2)} (v(IDH) = {shapAnalysis.vAdj.IDH.toFixed(2)})
                </span>
              </div>
              <input
                type="range"
                min={-12}
                max={12}
                step={3}
                value={Math.round(synergyShift * 100)}
                onChange={(e) => setSynergyShift(Number(e.target.value) / 100)}
              />
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">
              Exact Marginal Contributions for Player {focusPlayer} (Efficiency Sum ={' '}
              {shapAnalysis.sumPhi >= 0 ? '+' : ''}
              {shapAnalysis.sumPhi.toFixed(3)})
            </div>
            <table className="state-trace-table">
              <thead>
                <tr>
                  <th>Coalition S</th>
                  <th>v(S)</th>
                  <th>v(S ∪ &#123;{focusPlayer}&#125;)</th>
                  <th>Marginal Δ</th>
                  <th>Weight w(|S|)</th>
                  <th>w · Δ</th>
                </tr>
              </thead>
              <tbody>
                {shapAnalysis.rows.map((r) => (
                  <tr key={r.subsetLabel}>
                    <td className="mono">{r.subsetLabel}</td>
                    <td className="mono">{r.vS.toFixed(2)}</td>
                    <td className="mono">{r.vSWithI.toFixed(3)}</td>
                    <td
                      className="mono"
                      style={{ color: r.marginal >= 0 ? 'var(--ok)' : 'var(--danger)' }}
                    >
                      {r.marginal >= 0 ? '+' : ''}
                      {r.marginal.toFixed(3)}
                    </td>
                    <td className="mono">{r.weightLabel}</td>
                    <td className="mono" style={{ fontWeight: 700 }}>
                      {r.contribution >= 0 ? '+' : ''}
                      {r.contribution.toFixed(4)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'recourse' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div
            className={`lab-banner ${
              recourseSim.infeasibleWarning
                ? 'lab-banner--danger'
                : recourseSim.approved
                ? 'lab-banner--ok'
                : 'lab-banner--warn'
            }`}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
              {recourseSim.infeasibleWarning ? (
                <AlertTriangle size={16} style={{ color: 'var(--danger)' }} />
              ) : recourseSim.approved ? (
                <CheckCircle2 size={16} style={{ color: 'var(--ok)' }} />
              ) : (
                <ShieldAlert size={16} style={{ color: 'var(--warn)' }} />
              )}
              <span>
                {recourseSim.infeasibleWarning
                  ? 'Invalid Recourse: Solution relies on mutating Age — illegal under ECOA & physically impossible.'
                  : recourseSim.approved
                  ? `Actionable Recourse Found! Score ${recourseSim.newScore.toFixed(3)} ≥ ${recourseSim.threshold.toFixed(2)} threshold.`
                  : `Still Denied (${recourseSim.newScore.toFixed(3)} < ${recourseSim.threshold.toFixed(2)}). Increase actionable deltas.`}
              </span>
            </div>
            <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
              MAD L1 Cost:{' '}
              {recourseSim.totalMadCost >= 999 ? '∞ (Immutable)' : recourseSim.totalMadCost.toFixed(2)}
            </div>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box-title">Actionable Feature Deltas</div>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Reduce Debt-to-Income (DTI):</span>
                  <span className="mono">−{dtiReductionPct}% (cost {recourseSim.dtiCost.toFixed(2)})</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={30}
                  step={1}
                  value={dtiReductionPct}
                  onChange={(e) => setDtiReductionPct(Number(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Increase Verified Income:</span>
                  <span className="mono">+${incomeGainK}k (cost {recourseSim.incCost.toFixed(2)})</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={40}
                  step={2}
                  value={incomeGainK}
                  onChange={(e) => setIncomeGainK(Number(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Wait / Build Credit Tenure:</span>
                  <span className="mono">+{tenureMonthsAdd} mo (cost {recourseSim.tenureCost.toFixed(2)})</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={36}
                  step={3}
                  value={tenureMonthsAdd}
                  onChange={(e) => setTenureMonthsAdd(Number(e.target.value))}
                />
              </label>

              <div
                style={{
                  paddingTop: '0.4rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem',
                }}
              >
                <div className="kv-row" style={{ alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Immutable Constraint (Age):</span>
                  <button
                    type="button"
                    className={`step-btn ${lockAge ? 'active' : 'danger-active'}`}
                    onClick={() => setLockAge((v) => !v)}
                  >
                    {lockAge ? <Lock size={13} /> : <Unlock size={13} />}
                    {lockAge ? 'Locked (Actionable Only)' : 'Unlocked (Naive Optimizer)'}
                  </button>
                </div>
                <label className="slider-control" style={{ opacity: lockAge ? 0.5 : 1 }}>
                  <div className="kv-row">
                    <span>Mutate Age (years):</span>
                    <span className="mono">
                      {lockAge ? '0 (blocked)' : `${ageShiftYears >= 0 ? '+' : ''}${ageShiftYears} yr`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={-15}
                    max={15}
                    step={1}
                    disabled={lockAge}
                    value={ageShiftYears}
                    onChange={(e) => setAgeShiftYears(Number(e.target.value))}
                  />
                </label>
              </div>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box-title">Counterfactual Score &amp; Adverse-Action Notice</div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>Baseline Applicant Score:</span>
                  <span className="mono">{recourseSim.baseScore.toFixed(3)}</span>
                </div>
                <div className="kv-row">
                  <span>Approval Threshold:</span>
                  <span className="mono">{recourseSim.threshold.toFixed(3)}</span>
                </div>
                <div className="kv-row">
                  <span>Counterfactual Score f(x′):</span>
                  <span
                    className="mono"
                    style={{ fontWeight: 700, color: recourseSim.approved ? 'var(--ok)' : 'var(--danger)' }}
                  >
                    {recourseSim.newScore.toFixed(3)}
                  </span>
                </div>
              </div>

              <div
                style={{
                  height: 14,
                  borderRadius: 999,
                  background: 'var(--bg-subtle)',
                  position: 'relative',
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                }}
              >
                <div
                  style={{
                    width: `${Math.min(100, recourseSim.newScore * 100)}%`,
                    height: '100%',
                    background: recourseSim.approved ? 'var(--ok)' : 'var(--warn)',
                    transition: reducedMotion ? 'none' : 'width 0.2s ease',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: `${recourseSim.threshold * 100}%`,
                    top: 0,
                    bottom: 0,
                    width: 2,
                    background: 'var(--text)',
                  }}
                  title="Approval threshold 0.65"
                />
              </div>

              <div className="lab-banner" style={{ fontSize: '0.79rem' }}>
                <div>
                  <strong>Reg B / EU AI Act Reason Output:</strong>{' '}
                  {recourseSim.infeasibleWarning
                    ? 'REJECTED BY COMPLIANCE GATE: Optimizer suggested age modification instead of actionable financial deltas.'
                    : recourseSim.approved
                    ? `To qualify, reduce DTI by ${dtiReductionPct}%, add $${incomeGainK}k verified income, or extend credit tenure +${tenureMonthsAdd} months.`
                    : 'Increase DTI paydown or tenure until score crosses 0.650.'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'rashomon' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div className="prim-controls">
            <button
              type="button"
              className={`step-btn ${manifoldMode === 'marginal' ? 'danger-active' : ''}`}
              onClick={() => setManifoldMode('marginal')}
            >
              Marginal (Off-Manifold) SHAP / LIME
            </button>
            <button
              type="button"
              className={`step-btn ${manifoldMode === 'conditional' ? 'active' : ''}`}
              onClick={() => setManifoldMode('conditional')}
            >
              Conditional (On-Manifold) + Causal Audit
            </button>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box-title">Adversarial Scaffolding Simulator (Slack et al.)</div>
              <label className="slider-control">
                <div className="kv-row">
                  <span>OOD Detector Camouflage Strength:</span>
                  <span className="mono">{scaffoldingBias}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={scaffoldingBias}
                  onChange={(e) => setScaffoldingBias(Number(e.target.value))}
                />
              </label>

              <div className="kv-list">
                <div className="kv-row">
                  <span>True Causal Proxy Reliance (Protected Attr):</span>
                  <span className="mono" style={{ color: 'var(--danger)' }}>
                    {manifoldSim.trueProtectedShare}%
                  </span>
                </div>
                <div className="kv-row">
                  <span>Reported SHAP Attribution (Protected Attr):</span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color: manifoldSim.auditFooled ? 'var(--ok)' : 'var(--danger)',
                    }}
                  >
                    {manifoldSim.reportedProtectedShare}%
                  </span>
                </div>
                <div className="kv-row">
                  <span>Reported SHAP Attribution (Innocent Decoy):</span>
                  <span className="mono">{manifoldSim.reportedDecoyShare}%</span>
                </div>
              </div>

              <div
                className={`lab-banner ${manifoldSim.auditFooled ? 'lab-banner--danger' : 'lab-banner--ok'}`}
                style={{ fontSize: '0.78rem' }}
              >
                {manifoldSim.auditFooled
                  ? 'AUDIT FOOLED (Fairwashing): Off-manifold probes triggered the scaffolded decoy, hiding the 58% discriminatory signal!'
                  : 'AUDIT ACCURATE: On-manifold conditional perturbations stay inside real joint support, exposing the true bias.'}
              </div>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Rashomon Multiplicity Explorer (ε-Equivalent Models)
              </div>
              <label className="slider-control">
                <div className="kv-row">
                  <span>Accuracy Tolerance ε (vs. 88.0% best AUC):</span>
                  <span className="mono">±{rashomonEpsilon.toFixed(1)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={20}
                  step={2}
                  value={Math.round(rashomonEpsilon * 10)}
                  onChange={(e) => setRashomonEpsilon(Number(e.target.value) / 10)}
                />
              </label>

              <div className="kv-list">
                <div className="kv-row">
                  <span>Distinct Near-Optimal Models in Rashomon Set:</span>
                  <span className="mono">{manifoldSim.numModelsInRashomon} models</span>
                </div>
                <div className="kv-row">
                  <span>Applicants Whose Top SHAP Feature Flips Sign:</span>
                  <span className="mono" style={{ color: 'var(--warn)', fontWeight: 700 }}>
                    {manifoldSim.shapSignFlipRate}%
                  </span>
                </div>
                <div className="kv-row">
                  <span>Recourse Invalidated Across Re-train Seeds:</span>
                  <span className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>
                    {manifoldSim.recourseFlipRate}%
                  </span>
                </div>
              </div>

              <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.78rem' }}>
                When ε increases even 1.0%, two equally accurate models disagree on individual recourse — requiring robust recourse across the Rashomon set.
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
