import { useMemo, useState } from 'react';
import { RotateCcw, ShieldAlert, Sliders, Users } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'oec' | 'missingness' | 'denominator';
type MissingMech = 'MCAR' | 'MAR' | 'MNAR';
type ImputeMethod = 'cc' | 'ipw' | 'sensitivity';
type DenomCohort = 'enrolled' | 'survivor' | 'active';

export function OecMissingnessBiasLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('oec');

  // Tab 1: OEC & Goodhart simulator
  const [clickWeight, setClickWeight] = useState(70); // 0..100 weight on raw clicks vs quality
  const [guardrailMaxBounce, setGuardrailMaxBounce] = useState(32); // % max bounce allowed
  const [clickbaitPressure, setClickbaitPressure] = useState(45); // 0..100 optimizer aggressiveness

  // Tab 2: Missingness simulator
  const [mech, setMech] = useState<MissingMech>('MAR');
  const [missingRate, setMissingRate] = useState(35); // % missing among target group
  const [method, setMethod] = useState<ImputeMethod>('cc');

  // Tab 3: Denominator & Survivorship simulator
  const [denomMode, setDenomMode] = useState<DenomCohort>('enrolled');
  const [churnRatePct, setChurnRatePct] = useState(40); // % early churners

  const oecSim = useMemo(() => {
    const w = clickWeight / 100;
    const p = clickbaitPressure / 100;
    // Raw CTR rises with clickbait pressure & click weight
    const ctr = 4.2 + 3.8 * p * (0.4 + 0.6 * w);
    // Bounce rate (<5s dwell) spikes when optimizer exploits clicks
    const bounceRate = 18 + 26 * p * (0.3 + 0.7 * w);
    // True 90-day retention / LTV drops as bounce rises past ~25%
    const ltvDelta = 6.5 * (1 - w) * p - 14.0 * Math.max(0, (bounceRate - 22) / 25);
    const proxyScore = w * (ctr - 4.2) * 12 + (1 - w) * ltvDelta * 1.6;
    const guardrailBreached = bounceRate > guardrailMaxBounce;
    const goodhartTrap = proxyScore > 4 && ltvDelta < -1.0;

    return {
      ctr,
      bounceRate,
      ltvDelta,
      proxyScore,
      guardrailBreached,
      goodhartTrap,
    };
  }, [clickWeight, guardrailMaxBounce, clickbaitPressure]);

  const missSim = useMemo(() => {
    // Ground-truth population: 50% High-Engagement (true mean spend $80), 50% Low-Engagement (true mean spend $20)
    // Overall true population mean = $50.00
    const trueMean = 50.0;
    const f = missingRate / 100;
    let obsHighPct = 1 - f;
    let obsLowPct = 1 - f;
    let obsHighMean = 80;
    let obsLowMean = 20;

    if (mech === 'MCAR') {
      // Uniform drop: both strata lose f fraction, within-stratum means unchanged
      obsHighPct = 1 - f;
      obsLowPct = 1 - f;
    } else if (mech === 'MAR') {
      // Observed variable (App Tier / Low-Engagement) drives missingness: Low loses 1.5*f (capped at 0.9), High loses 0.1*f
      obsLowPct = Math.max(0.1, 1 - 1.5 * f);
      obsHighPct = Math.max(0.5, 1 - 0.1 * f);
    } else {
      // MNAR: Missingness depends directly on the unobserved spend itself (low spenders hide income/spend)
      obsLowPct = Math.max(0.15, 1 - 1.4 * f);
      obsHighPct = 1 - 0.1 * f;
      // Even WITHIN strata, lowest spenders in Low stratum drop out most -> observed Low mean rises!
      obsLowMean = 20 + 11 * f;
      obsHighMean = 80 + 3 * f;
    }

    const totalObsWeight = 0.5 * obsHighPct + 0.5 * obsLowPct;
    const ccEstimate = (0.5 * obsHighPct * obsHighMean + 0.5 * obsLowPct * obsLowMean) / totalObsWeight;

    // IPW reweights each observed stratum by 1 / P(R=1 | X_obs)
    const ipwEstimate = 0.5 * obsHighMean + 0.5 * obsLowMean;

    // Pattern-mixture sensitivity adjustment assumes missing units are delta lower than observed in same stratum
    const deltaShift = mech === 'MNAR' ? -12 * f : 0;
    const sensEstimate =
      0.5 * (obsHighPct * obsHighMean + (1 - obsHighPct) * (obsHighMean + deltaShift * 0.25)) +
      0.5 * (obsLowPct * obsLowMean + (1 - obsLowPct) * (obsLowMean + deltaShift));

    const activeEstimate =
      method === 'cc' ? ccEstimate : method === 'ipw' ? ipwEstimate : sensEstimate;
    const bias = activeEstimate - trueMean;

    return {
      trueMean,
      ccEstimate,
      ipwEstimate,
      sensEstimate,
      activeEstimate,
      bias,
      obsHighPct: obsHighPct * 100,
      obsLowPct: obsLowPct * 100,
    };
  }, [mech, missingRate, method]);

  const denomSim = useMemo(() => {
    // 1000 enrolled users: churnRatePct% are early churners ($5 spend, 0.2 sessions/wk), rest are retained ($90 spend, 4.0 sessions/wk)
    const nTotal = 1000;
    const nChurned = Math.round((nTotal * churnRatePct) / 100);
    const nRetained = nTotal - nChurned;

    const trueCohortArpu = (nChurned * 5 + nRetained * 90) / nTotal;
    const survivorArpu = nRetained > 0 ? 90 : 0;
    // Active-user denominator weights by session activity: retained users appear 4x/wk, churners 0.2x/wk
    const activeWeightedArpu =
      (nChurned * 0.2 * 5 + nRetained * 4.0 * 90) / (nChurned * 0.2 + nRetained * 4.0);

    const displayed =
      denomMode === 'enrolled'
        ? trueCohortArpu
        : denomMode === 'survivor'
        ? survivorArpu
        : activeWeightedArpu;

    return {
      nTotal,
      nChurned,
      nRetained,
      trueCohortArpu,
      survivorArpu,
      activeWeightedArpu,
      displayed,
      inflationPct: ((displayed - trueCohortArpu) / trueCohortArpu) * 100,
    };
  }, [denomMode, churnRatePct]);

  const resetAll = () => {
    setClickWeight(70);
    setGuardrailMaxBounce(32);
    setClickbaitPressure(45);
    setMech('MAR');
    setMissingRate(35);
    setMethod('cc');
    setDenomMode('enrolled');
    setChurnRatePct(40);
  };

  return (
    <CustomLab
      title="OEC Goodhart, Missingness Forensics & Denominator Bias Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'oec' ? 'active' : ''}`}
            onClick={() => setTab('oec')}
          >
            <Sliders size={13} /> OEC &amp; Goodhart
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'missingness' ? 'active' : ''}`}
            onClick={() => setTab('missingness')}
          >
            <ShieldAlert size={13} /> MCAR / MAR / MNAR
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'denominator' ? 'active' : ''}`}
            onClick={() => setTab('denominator')}
          >
            <Users size={13} /> Denominator Bias
          </button>
          <button type="button" className="step-btn" onClick={resetAll}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {tab === 'oec' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-3">
            <label className="panel-box slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Raw Click Weight in Proxy OEC</span>
                <span className="mono">{clickWeight}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={clickWeight}
                onChange={(e) => setClickWeight(Number(e.target.value))}
              />
              <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Higher weight rewards raw clicks over long-term quality.
              </span>
            </label>

            <label className="panel-box slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Optimizer Aggressiveness</span>
                <span className="mono">{clickbaitPressure}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={clickbaitPressure}
                onChange={(e) => setClickbaitPressure(Number(e.target.value))}
              />
              <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Models ranking teams tuning headlines for the chosen objective.
              </span>
            </label>

            <label className="panel-box slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Bounce Guardrail Cap</span>
                <span className="mono">&le; {guardrailMaxBounce}%</span>
              </div>
              <input
                type="range"
                min={20}
                max={48}
                value={guardrailMaxBounce}
                onChange={(e) => setGuardrailMaxBounce(Number(e.target.value))}
              />
              <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Blocks launches where quick-back (&lt;5s) exceeds cap.
              </span>
            </label>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">Proxy Click Metric (CTR)</div>
              <div className="mono" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent)' }}>
                {oecSim.ctr.toFixed(2)}%
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                Baseline: 4.20% | Proxy Score: {oecSim.proxyScore >= 0 ? '+' : ''}
                {oecSim.proxyScore.toFixed(1)}
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Guardrail: Quick-Bounce Rate</div>
              <div
                className="mono"
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: oecSim.guardrailBreached ? 'var(--danger)' : 'var(--ok)',
                }}
              >
                {oecSim.bounceRate.toFixed(1)}%
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                Limit: &le; {guardrailMaxBounce}% ({oecSim.guardrailBreached ? 'BREACHED' : 'PASS'})
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">True 90-Day LTV Lift</div>
              <div
                className="mono"
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: oecSim.ltvDelta < 0 ? 'var(--danger)' : 'var(--ok)',
                }}
              >
                {oecSim.ltvDelta >= 0 ? '+' : ''}
                {oecSim.ltvDelta.toFixed(2)}%
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                What the business actually keeps after 90 days.
              </div>
            </div>
          </div>

          <div
            className={`lab-banner ${
              oecSim.guardrailBreached
                ? 'lab-banner--danger'
                : oecSim.goodhartTrap
                ? 'lab-banner--warn'
                : 'lab-banner--ok'
            }`}
          >
            <span style={{ fontSize: '0.84rem' }}>
              {oecSim.guardrailBreached
                ? 'SHIP BLOCKED BY GUARDRAIL: Proxy CTR rose, but quick-bounce breached the guardrail threshold before Goodhart damage reached production.'
                : oecSim.goodhartTrap
                ? 'GOODHART TRAP ACTIVE: Proxy OEC looks positive while True 90-Day LTV is negative—and your guardrail cap is too loose to catch it!'
                : 'ALIGNED OEC: Guardrail holds and the objective rewards genuine long-term value rather than hollow clicks.'}
            </span>
          </div>
        </div>
      )}

      {tab === 'missingness' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">1. Missingness Mechanism</div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                {(['MCAR', 'MAR', 'MNAR'] as MissingMech[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`step-btn ${mech === m ? 'active' : ''}`}
                    onClick={() => setMech(m)}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: '0.45rem 0 0' }}>
                {mech === 'MCAR'
                  ? 'Random log drop: probability of missing is identical in both tiers.'
                  : mech === 'MAR'
                  ? 'Missingness depends on observed App Tier (Low tier drops more).'
                  : 'Missingness depends on the hidden spend value itself (lowest spenders drop out).'}
              </p>
            </div>

            <label className="panel-box slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Missingness Intensity</span>
                <span className="mono">{missingRate}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={60}
                value={missingRate}
                onChange={(e) => setMissingRate(Number(e.target.value))}
              />
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Observed rate — High tier: {missSim.obsHighPct.toFixed(0)}%, Low tier:{' '}
                {missSim.obsLowPct.toFixed(0)}%
              </div>
            </label>

            <div className="panel-box">
              <div className="panel-box-title">3. Estimator Choice</div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`step-btn ${method === 'cc' ? 'active' : ''}`}
                  onClick={() => setMethod('cc')}
                >
                  Complete-Case
                </button>
                <button
                  type="button"
                  className={`step-btn ${method === 'ipw' ? 'active' : ''}`}
                  onClick={() => setMethod('ipw')}
                >
                  IPW (MAR)
                </button>
                <button
                  type="button"
                  className={`step-btn ${method === 'sensitivity' ? 'active' : ''}`}
                  onClick={() => setMethod('sensitivity')}
                >
                  Delta-Adjusted
                </button>
              </div>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Estimated Mean Spend vs. True Population Mean ($50.00)</div>
            <div className="metric-bars">
              {[
                { label: 'True Mean (Unobserved)', val: missSim.trueMean, tone: 'var(--ok)' },
                { label: 'Complete-Case Mean', val: missSim.ccEstimate, tone: 'var(--warn)' },
                { label: 'IPW Reweighted (MAR)', val: missSim.ipwEstimate, tone: 'var(--accent)' },
                {
                  label: 'Pattern-Mixture Delta',
                  val: missSim.sensEstimate,
                  tone: 'var(--purple)',
                },
              ].map((row) => (
                <div key={row.label} className="metric-row">
                  <div className="metric-label">{row.label}</div>
                  <div className="metric-track">
                    <div
                      className="metric-fill"
                      style={{
                        width: `${Math.min(100, (row.val / 85) * 100)}%`,
                        background: row.tone,
                        transition: reducedMotion ? 'none' : 'width 0.25s ease',
                      }}
                    />
                  </div>
                  <div className="metric-value">${row.val.toFixed(2)}</div>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`lab-banner ${
              Math.abs(missSim.bias) < 1.5
                ? 'lab-banner--ok'
                : Math.abs(missSim.bias) < 5
                ? 'lab-banner--warn'
                : 'lab-banner--danger'
            }`}
          >
            <span style={{ fontSize: '0.84rem' }}>
              Active Estimator Bias:{' '}
              <strong className="mono">
                {missSim.bias >= 0 ? '+' : ''}${missSim.bias.toFixed(2)}
              </strong>{' '}
              —{' '}
              {mech === 'MCAR'
                ? 'Under MCAR, even naive Complete-Case stays unbiased (only loses sample size).'
                : mech === 'MAR'
                ? 'Under MAR, Complete-Case is biased upward because Low-tier users are missing more often; IPW restores $50.00!'
                : 'Under MNAR, standard IPW still overestimates because missingness depends on the unobserved value itself; only Delta-adjusted sensitivity bounds recover the downward shift.'}
            </span>
          </div>
        </div>
      )}

      {tab === 'denominator' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">Denominator Definition (1,000 Signups)</div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`step-btn ${denomMode === 'enrolled' ? 'active' : ''}`}
                  onClick={() => setDenomMode('enrolled')}
                >
                  Cohort Enrolled (True)
                </button>
                <button
                  type="button"
                  className={`step-btn ${denomMode === 'survivor' ? 'active' : ''}`}
                  onClick={() => setDenomMode('survivor')}
                >
                  90-Day Survivors Only
                </button>
                <button
                  type="button"
                  className={`step-btn ${denomMode === 'active' ? 'active' : ''}`}
                  onClick={() => setDenomMode('active')}
                >
                  Active-Session Weighted
                </button>
              </div>
              <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)', margin: '0.45rem 0 0' }}>
                Retained users ({denomSim.nRetained}) spend $90 and visit 4x/wk. Early churners (
                {denomSim.nChurned}) spend $5 and visit 0.2x/wk.
              </p>
            </div>

            <label className="panel-box slider-control">
              <div className="kv-row">
                <span style={{ fontWeight: 600 }}>Early-Churn Share</span>
                <span className="mono">{churnRatePct}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={75}
                value={churnRatePct}
                onChange={(e) => setChurnRatePct(Number(e.target.value))}
              />
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Higher early churn widens the gap between Cohort and Survivor metrics.
              </span>
            </label>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">True Enrolled Cohort ARPU</div>
              <div className="mono" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--ok)' }}>
                ${denomSim.trueCohortArpu.toFixed(2)}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Denominator = all 1,000 signups</div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Reported ARPU (Selected Mode)</div>
              <div
                className="mono"
                style={{
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  color: denomMode === 'enrolled' ? 'var(--ok)' : 'var(--danger)',
                }}
              >
                ${denomSim.displayed.toFixed(2)}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Inflation vs. truth: +{denomSim.inflationPct.toFixed(1)}%
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Diagnostic Rule</div>
              <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                Always fix the denominator at <strong>assignment / cohort entry time</strong>, never
                post-treatment activity!
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
