import { useMemo, useState } from 'react';
import { Activity, GitMerge, RotateCcw, TrendingUp } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'glm' | 'survival' | 'forecast';
type GlmFamily = 'poisson' | 'negbin' | 'gamma';
type ReconMethod = 'incoherent' | 'bottom_up' | 'mint_ols';

export function SurvivalForecastGlmLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('glm');

  // Tab 1: GLM Family & Overdispersion
  const [glmFamily, setGlmFamily] = useState<GlmFamily>('negbin');
  const [betaPromo, setBetaPromo] = useState(0.4); // log-link coefficient
  const [overdispTheta, setOverdispTheta] = useState(2.0); // NB dispersion parameter theta

  // Tab 2: Kaplan-Meier & Cox PH
  const [censorAtT2, setCensorAtT2] = useState(2); // censored users at t=2
  const [hrBeta, setHrBeta] = useState(-0.5); // Cox log-hazard ratio for feature adoption

  // Tab 3: Hierarchical Forecasting Reconciliation
  const [reconMethod, setReconMethod] = useState<ReconMethod>('mint_ols');
  const [holidayLift, setHolidayLift] = useState(25); // % seasonal/holiday bump

  const glmSim = useMemo(() => {
    // Baseline mu_0 = 4.0 (count or spend); promo x=1 -> mu_1 = mu_0 * exp(beta)
    const mu0 = 4.0;
    const mult = Math.exp(betaPromo);
    const mu1 = mu0 * mult;
    const varPoisson = mu1;
    const varNegBin = mu1 + (mu1 * mu1) / overdispTheta;
    // For Gamma with shape k = 2.5, Var = mu^2 / k
    const varGamma = (mu1 * mu1) / 2.5;
    const activeVar =
      glmFamily === 'poisson' ? varPoisson : glmFamily === 'negbin' ? varNegBin : varGamma;
    const dispRatio = activeVar / mu1;
    return { mu0, mu1, mult, activeVar, dispRatio, varPoisson, varNegBin };
  }, [glmFamily, betaPromo, overdispTheta]);

  const survSim = useMemo(() => {
    // 10 users start at t=0.
    // t=1: 2 churn (d1=2, n1=10) -> S(1) = 0.80
    // t=2: censorAtT2 users censored right before t=3; 1 churns at t=2 -> d2=1, n2=8 -> S(2) = 0.80 * (7/8) = 0.70
    // t=3: 2 churn out of n3 = 7 - censorAtT2 -> S(3) = 0.70 * (1 - 2/n3)
    const n1 = 10;
    const d1 = 2;
    const s1 = 1 - d1 / n1; // 0.80

    const n2 = n1 - d1; // 8
    const d2 = 1;
    const s2 = s1 * (1 - d2 / n2); // 0.70

    const n3 = Math.max(2, n2 - d2 - censorAtT2); // 7 - censored
    const d3 = 2;
    const s3 = s2 * Math.max(0, 1 - d3 / n3);

    const naiveNoCensorS3 = (n1 - (d1 + d2 + d3)) / n1; // naive ignores censoring or treats censored as active/churned
    const hazardRatio = Math.exp(hrBeta);
    const treatedS3 = Math.pow(Math.max(0.01, s3), hazardRatio);

    return { n1, s1, n2, s2, n3, s3, naiveNoCensorS3, hazardRatio, treatedS3 };
  }, [censorAtT2, hrBeta]);

  const fcSim = useMemo(() => {
    // Base incoherent forecasts: Total = 130 + holiday, North = 70 + 0.5*holiday, South = 45 + 0.4*holiday
    const baseTotal = 130 + holidayLift;
    const baseNorth = 70 + 0.5 * holidayLift;
    const baseSouth = 45 + 0.4 * holidayLift;
    const rawSum = baseNorth + baseSouth;
    const gap = baseTotal - rawSum;

    let recTotal = baseTotal;
    let recNorth = baseNorth;
    let recSouth = baseSouth;

    if (reconMethod === 'bottom_up') {
      recNorth = baseNorth;
      recSouth = baseSouth;
      recTotal = recNorth + recSouth;
    } else if (reconMethod === 'mint_ols') {
      // Exact OLS projection onto S = [[1, 1], [1, 0], [0, 1]]:
      // For 1-level 2-child tree, OLS adjustment splits discrepancy gap by 1/3 each:
      // recTotal = baseTotal - gap/3; recNorth = baseNorth + gap/3; recSouth = baseSouth + gap/3
      recTotal = baseTotal - gap / 3;
      recNorth = baseNorth + gap / 3;
      recSouth = baseSouth + gap / 3;
    }

    return {
      baseTotal,
      baseNorth,
      baseSouth,
      rawSum,
      gap,
      recTotal,
      recNorth,
      recSouth,
      coherent: Math.abs(recTotal - (recNorth + recSouth)) < 0.01,
    };
  }, [reconMethod, holidayLift]);

  return (
    <CustomLab
      title="GLM Dispersion, Kaplan–Meier Survival & Hierarchical Forecasting Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'glm' ? 'active' : ''}`}
            onClick={() => setTab('glm')}
          >
            <Activity size={13} /> GLMs &amp; Overdispersion
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'survival' ? 'active' : ''}`}
            onClick={() => setTab('survival')}
          >
            <TrendingUp size={13} /> Kaplan–Meier &amp; Cox
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'forecast' ? 'active' : ''}`}
            onClick={() => setTab('forecast')}
          >
            <GitMerge size={13} /> Hierarchical Forecast
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setGlmFamily('negbin');
              setBetaPromo(0.4);
              setOverdispTheta(2.0);
              setCensorAtT2(2);
              setHrBeta(-0.5);
              setReconMethod('mint_ols');
              setHolidayLift(25);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {tab === 'glm' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">GLM Distribution Family (Log Link)</div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                {(['poisson', 'negbin', 'gamma'] as GlmFamily[]).map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`step-btn ${glmFamily === f ? 'active' : ''}`}
                    onClick={() => setGlmFamily(f)}
                  >
                    {f === 'poisson' ? 'Poisson' : f === 'negbin' ? 'NegBin' : 'Gamma'}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                {glmFamily === 'poisson'
                  ? 'Variance locked equal to mean (Var = mu).'
                  : glmFamily === 'negbin'
                  ? 'Quadratic overdispersion (Var = mu + mu²/theta).'
                  : 'Continuous positive spend (Var proportional to mu²).'}
              </div>
            </div>

            <label className="panel-box slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Log-Link Slope (beta_1)</span>
                <span className="mono">{betaPromo.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={-0.6}
                max={1.0}
                step={0.05}
                value={betaPromo}
                onChange={(e) => setBetaPromo(Number(e.target.value))}
              />
              <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Multiplicative effect: exp(beta_1) = {glmSim.mult.toFixed(2)}x
              </span>
            </label>

            <label className="panel-box slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>NB Dispersion (theta)</span>
                <span className="mono">{overdispTheta.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={10}
                step={0.5}
                value={overdispTheta}
                onChange={(e) => setOverdispTheta(Number(e.target.value))}
                disabled={glmFamily !== 'negbin'}
              />
              <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Smaller theta = heavier count overdispersion!
              </span>
            </label>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">Predicted Mean (x = 1)</div>
              <div className="mono" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent)' }}>
                {glmSim.mu1.toFixed(2)}
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Baseline (x=0): 4.00 &rarr; {((glmSim.mult - 1) * 100).toFixed(1)}% lift
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Implied Variance</div>
              <div className="mono" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--purple)' }}>
                {glmSim.activeVar.toFixed(2)}
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Poisson would assume Var = {glmSim.varPoisson.toFixed(2)}
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Dispersion Ratio (Var / Mean)</div>
              <div
                className="mono"
                style={{
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  color: glmSim.dispRatio > 1.5 ? 'var(--warn)' : 'var(--ok)',
                }}
              >
                {glmSim.dispRatio.toFixed(2)}x
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                {glmFamily === 'poisson'
                  ? 'Overdispersion > 1 breaks Poisson SEs!'
                  : 'Captured cleanly by family variance function'}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'survival' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2">
            <label className="panel-box slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Users Right-Censored at t = 2</span>
                <span className="mono">{censorAtT2} users</span>
              </div>
              <input
                type="range"
                min={0}
                max={4}
                step={1}
                value={censorAtT2}
                onChange={(e) => setCensorAtT2(Number(e.target.value))}
              />
              <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Censored users leave risk set n_3 without counting as churn events.
              </span>
            </label>

            <label className="panel-box slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Cox Log-Hazard Beta (Feature Used)</span>
                <span className="mono">{hrBeta.toFixed(2)} (HR = {survSim.hazardRatio.toFixed(2)}x)</span>
              </div>
              <input
                type="range"
                min={-1.0}
                max={0.8}
                step={0.1}
                value={hrBeta}
                onChange={(e) => setHrBeta(Number(e.target.value))}
              />
              <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                HR &lt; 1 means lower churn hazard (longer retention).
              </span>
            </label>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Kaplan–Meier Survival Curve S(t) vs. Cox Adjusted S(t | x=1)</div>
            <div className="metric-bars">
              {[
                { label: 't = 0 (n=10 at risk)', val: 1.0, tone: 'var(--accent)' },
                { label: 't = 1 (d=2 / n=10)', val: survSim.s1, tone: 'var(--accent)' },
                { label: `t = 2 (d=1 / n=8, then -${censorAtT2} cens)`, val: survSim.s2, tone: 'var(--accent)' },
                { label: `t = 3 Baseline KM (d=2 / n=${survSim.n3})`, val: survSim.s3, tone: 'var(--warn)' },
                {
                  label: `t = 3 Cox Adjusted (HR=${survSim.hazardRatio.toFixed(2)})`,
                  val: survSim.treatedS3,
                  tone: 'var(--ok)',
                },
              ].map((r) => (
                <div key={r.label} className="metric-row">
                  <div className="metric-label">{r.label}</div>
                  <div className="metric-track">
                    <div
                      className="metric-fill"
                      style={{
                        width: `${r.val * 100}%`,
                        background: r.tone,
                        transition: reducedMotion ? 'none' : 'width 0.25s ease',
                      }}
                    />
                  </div>
                  <div className="metric-value">{(r.val * 100).toFixed(1)}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'forecast' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">Reconciliation Strategy</div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`step-btn ${reconMethod === 'incoherent' ? 'active' : ''}`}
                  onClick={() => setReconMethod('incoherent')}
                >
                  Unreconciled Base
                </button>
                <button
                  type="button"
                  className={`step-btn ${reconMethod === 'bottom_up' ? 'active' : ''}`}
                  onClick={() => setReconMethod('bottom_up')}
                >
                  Bottom-Up
                </button>
                <button
                  type="button"
                  className={`step-btn ${reconMethod === 'mint_ols' ? 'active' : ''}`}
                  onClick={() => setReconMethod('mint_ols')}
                >
                  Optimal OLS / MinT
                </button>
              </div>
            </div>

            <label className="panel-box slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Holiday Exogenous Uplift</span>
                <span className="mono">+{holidayLift} units</span>
              </div>
              <input
                type="range"
                min={0}
                max={60}
                step={5}
                value={holidayLift}
                onChange={(e) => setHolidayLift(Number(e.target.value))}
              />
            </label>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">Total (Top Node)</div>
              <div className="mono" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent)' }}>
                {fcSim.recTotal.toFixed(1)}
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Base forecast: {fcSim.baseTotal.toFixed(1)}
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">North + South Children</div>
              <div className="mono" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--teal)' }}>
                {fcSim.recNorth.toFixed(1)} + {fcSim.recSouth.toFixed(1)}
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Sum = {(fcSim.recNorth + fcSim.recSouth).toFixed(1)}
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Coherence Check (Total == N + S)</div>
              <div
                className="mono"
                style={{
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  color: fcSim.coherent ? 'var(--ok)' : 'var(--danger)',
                }}
              >
                {fcSim.coherent ? 'COHERENT (Gap = 0)' : `INCOHERENT (+${fcSim.gap.toFixed(1)})`}
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                {reconMethod === 'mint_ols'
                  ? 'OLS shares discrepancy across all 3 nodes'
                  : reconMethod === 'bottom_up'
                  ? 'Bottom-up ignores noisy/accurate top signals'
                  : 'Finance & Ops forecasts contradict!'}
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
