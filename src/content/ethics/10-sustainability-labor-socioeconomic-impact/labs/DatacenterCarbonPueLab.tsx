import { useMemo, useState } from 'react';
import { Droplets, Leaf, RotateCcw, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'lifecycle' | 'scheduler';
type GridPreset = 'legacy' | 'hyperscale' | 'clean_dry';
type DispatchPolicy = 'fifo_peak' | 'temporal_shift' | 'annual_rec' | 'hourly_cfe';

// 24-hour marginal grid intensity (gCO2e/kWh): duck curve with midday solar dip & evening peak
const HOURLY_GRID_INTENSITY = [
  380, 360, 345, 335, 340, 370, 420, 450, 380, 270, 180, 140,
  130, 145, 190, 280, 440, 580, 630, 620, 570, 500, 440, 400,
];

export function DatacenterCarbonPueLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('lifecycle');

  // Tab 1: Lifecycle Wh/query & Scope 2/3
  const [itPowerKw, setItPowerKw] = useState(10.0); // 2..20 kW (8-GPU node)
  const [pue, setPue] = useState(1.20); // 1.05..1.60
  const [wue, setWue] = useState(1.10); // 0.0..2.5 L/kWh
  const [gridIntensity, setGridIntensity] = useState(400); // 20..800 gCO2e/kWh
  const [queriesPerHr, setQueriesPerHr] = useState(10000); // 2000..30000
  const [embodiedKg, setEmbodiedKg] = useState(12000); // 4000..20000 kgCO2e
  const [lifespanYr, setLifespanYr] = useState(4.0); // 2..6 years
  const [utilizationPct, setUtilizationPct] = useState(68); // 25..90 %

  // Tab 2: Carbon-aware batch scheduling & PPA
  const [policy, setPolicy] = useState<DispatchPolicy>('temporal_shift');
  const [jobMwh, setJobMwh] = useState(2.0); // 0.5..10 MWh (e.g. 500 kW * 4h)
  const [slackHours, setSlackHours] = useState(12); // 0..18h deferrable SLA slack

  const applyPreset = (preset: GridPreset) => {
    if (preset === 'legacy') {
      setItPowerKw(10.0);
      setPue(1.45);
      setWue(1.60);
      setGridIntensity(700);
      setQueriesPerHr(8000);
      setEmbodiedKg(12000);
      setLifespanYr(3.0);
      setUtilizationPct(50);
    } else if (preset === 'hyperscale') {
      setItPowerKw(10.0);
      setPue(1.12);
      setWue(1.80);
      setGridIntensity(360);
      setQueriesPerHr(12000);
      setEmbodiedKg(12000);
      setLifespanYr(4.0);
      setUtilizationPct(72);
    } else {
      setItPowerKw(10.0);
      setPue(1.24);
      setWue(0.10);
      setGridIntensity(35);
      setQueriesPerHr(12000);
      setEmbodiedKg(12000);
      setLifespanYr(5.0);
      setUtilizationPct(75);
    }
  };

  const lifecycle = useMemo(() => {
    const totalPowerKw = itPowerKw * pue;
    const whPerQueryIt = (itPowerKw * 1000) / queriesPerHr;
    const whPerQueryTotal = (totalPowerKw * 1000) / queriesPerHr;
    const whPerQueryOverhead = whPerQueryTotal - whPerQueryIt;

    const scope2G = whPerQueryTotal * (gridIntensity / 1000);
    const activeHours = lifespanYr * 8760 * (utilizationPct / 100);
    const lifetimeQueries = activeHours * queriesPerHr;
    const scope3G = (embodiedKg * 1000) / Math.max(lifetimeQueries, 1);
    const totalG = scope2G + scope3G;

    const scope2Pct = (scope2G / Math.max(totalG, 1e-9)) * 100;
    const scope3Pct = (scope3G / Math.max(totalG, 1e-9)) * 100;
    const waterLitersPer1kQ = ((itPowerKw * wue) / queriesPerHr) * 1000;

    const scope3Dominates = scope3G > scope2G;

    return {
      totalPowerKw,
      whPerQueryIt,
      whPerQueryOverhead,
      whPerQueryTotal,
      scope2G,
      scope3G,
      totalG,
      scope2Pct,
      scope3Pct,
      waterLitersPer1kQ,
      scope3Dominates,
      lifetimeQueries,
    };
  }, [itPowerKw, pue, wue, gridIntensity, queriesPerHr, embodiedKg, lifespanYr, utilizationPct]);

  const sched = useMemo(() => {
    // Arrival hour = 18:00 (evening peak); job duration = 4 hours
    const arrivalHour = 18;
    const dur = 4;
    const windowHours: number[] = [];
    for (let offset = 0; offset <= slackHours; offset++) {
      windowHours.push((arrivalHour + offset) % 24);
    }

    // Best contiguous 4-hour block inside [arrival, arrival + slack]
    let bestStartOffset = 0;
    let bestAvgIntensity = Infinity;
    for (let offset = 0; offset <= Math.max(0, slackHours); offset++) {
      let sum = 0;
      for (let h = 0; h < dur; h++) {
        sum += HOURLY_GRID_INTENSITY[(arrivalHour + offset + h) % 24];
      }
      const avg = sum / dur;
      if (avg < bestAvgIntensity) {
        bestAvgIntensity = avg;
        bestStartOffset = offset;
      }
    }

    const peakAvg =
      (HOURLY_GRID_INTENSITY[18] +
        HOURLY_GRID_INTENSITY[19] +
        HOURLY_GRID_INTENSITY[20] +
        HOURLY_GRID_INTENSITY[21]) /
      4;

    let physicalIntensity = peakAvg;
    let reportedMarketIntensity = peakAvg;
    let waitHrs = 0;
    let activeStart = 18;

    if (policy === 'fifo_peak') {
      physicalIntensity = peakAvg;
      reportedMarketIntensity = peakAvg;
      waitHrs = 0;
      activeStart = 18;
    } else if (policy === 'temporal_shift') {
      physicalIntensity = bestAvgIntensity;
      reportedMarketIntensity = bestAvgIntensity;
      waitHrs = bestStartOffset;
      activeStart = (arrivalHour + bestStartOffset) % 24;
    } else if (policy === 'annual_rec') {
      // Runs immediately at peak coal/gas hours, but buys cheap unbundled RECs elsewhere
      physicalIntensity = peakAvg;
      reportedMarketIntensity = 0;
      waitHrs = 0;
      activeStart = 18;
    } else {
      // 24/7 Hourly CFE matched contract
      physicalIntensity = 45;
      reportedMarketIntensity = 45;
      waitHrs = 0;
      activeStart = 18;
    }

    // 1 MWh = 1,000 kWh -> gCO2e/kWh * MWh = kgCO2e
    const physicalKg = jobMwh * physicalIntensity;
    const baselineKg = jobMwh * peakAvg;
    const reportedKg = jobMwh * reportedMarketIntensity;
    const realSavingsPct = ((baselineKg - physicalKg) / baselineKg) * 100;

    return {
      peakAvg,
      bestAvgIntensity,
      physicalIntensity,
      physicalKg,
      reportedKg,
      baselineKg,
      realSavingsPct,
      waitHrs,
      activeStart,
    };
  }, [policy, jobMwh, slackHours]);

  const resetAll = () => {
    setItPowerKw(10.0);
    setPue(1.20);
    setWue(1.10);
    setGridIntensity(400);
    setQueriesPerHr(10000);
    setEmbodiedKg(12000);
    setLifespanYr(4.0);
    setUtilizationPct(68);
    setPolicy('temporal_shift');
    setJobMwh(2.0);
    setSlackHours(12);
  };

  return (
    <CustomLab
      title="Datacenter Carbon, PUE/WUE & Carbon-Aware GreenOps Lab"
      badge="Ch. 10 Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={resetAll}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="prim-controls" role="tablist" aria-label="Sustainability lab modes">
        <button
          type="button"
          className={`step-btn ${tab === 'lifecycle' ? 'active' : ''}`}
          onClick={() => setTab('lifecycle')}
        >
          1. Lifecycle Wh/query &amp; Scope 2/3
        </button>
        <button
          type="button"
          className={`step-btn ${tab === 'scheduler' ? 'active' : ''}`}
          onClick={() => setTab('scheduler')}
        >
          2. Carbon-Aware Scheduler &amp; PPAs
        </button>
      </div>

      {tab === 'lifecycle' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div className="prim-controls">
            <button type="button" className="step-pill" onClick={() => applyPreset('legacy')}>
              Preset: Legacy Coal DC (PUE 1.45, 700 g/kWh)
            </button>
            <button type="button" className="step-pill" onClick={() => applyPreset('hyperscale')}>
              Preset: Hyperscale Evap (PUE 1.12, WUE 1.8)
            </button>
            <button type="button" className="step-pill" onClick={() => applyPreset('clean_dry')}>
              Preset: Clean Hydro + Dry Chiller (35 g/kWh, 5yr)
            </button>
          </div>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">
                <Zap size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                Total Energy / Query
              </div>
              <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--accent)' }}>
                {lifecycle.whPerQueryTotal.toFixed(2)} Wh / query
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                {lifecycle.whPerQueryIt.toFixed(2)} Wh IT + {lifecycle.whPerQueryOverhead.toFixed(2)} Wh PUE overhead
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">
                <Leaf size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                Total Lifecycle Carbon
              </div>
              <div
                className="mono"
                style={{
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  color: lifecycle.totalG < 0.25 ? 'var(--ok)' : lifecycle.totalG > 0.7 ? 'var(--danger)' : 'var(--warn)',
                }}
              >
                {lifecycle.totalG.toFixed(3)} gCO₂e / query
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Scope 2: {lifecycle.scope2G.toFixed(3)}g ({lifecycle.scope2Pct.toFixed(0)}%) · Scope 3:{' '}
                {lifecycle.scope3G.toFixed(3)}g ({lifecycle.scope3Pct.toFixed(0)}%)
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">
                <Droplets size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                Site Cooling Water
              </div>
              <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--teal)' }}>
                {lifecycle.waterLitersPer1kQ.toFixed(2)} L / 1k queries
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                {wue <= 0.2 ? 'Dry/closed-loop cooling saves water' : 'Evaporative towers trade water for lower PUE'}
              </div>
            </div>
          </div>

          <div
            className={`lab-banner ${lifecycle.scope3Dominates ? 'lab-banner--warn' : 'lab-banner--ok'}`}
            style={{ fontSize: '0.82rem' }}
          >
            {lifecycle.scope3Dominates
              ? `Embodied Scope 3 Dominates (${lifecycle.scope3Pct.toFixed(0)}% of emissions)! On a low-carbon grid, extending hardware lifespan from ${lifespanYr.toFixed(1)} yr or raising utilization cuts more carbon than chasing PUE.`
              : `Operational Scope 2 Dominates (${lifecycle.scope2Pct.toFixed(0)}% of emissions). Grid carbon intensity (${gridIntensity} g/kWh) and PUE (${pue.toFixed(2)}) are your highest-leverage cuts.`}
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div className="panel-box-title">Facility &amp; Grid Parameters</div>
              <label className="slider-control">
                <div className="kv-row">
                  <span>8-GPU Node IT Power:</span>
                  <span className="mono">{itPowerKw.toFixed(1)} kW (Total {lifecycle.totalPowerKw.toFixed(2)} kW)</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={20}
                  step={1}
                  value={itPowerKw}
                  onChange={(e) => setItPowerKw(Number(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Power Usage Effectiveness (PUE):</span>
                  <span className="mono">{pue.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={105}
                  max={160}
                  step={1}
                  value={Math.round(pue * 100)}
                  onChange={(e) => setPue(Number(e.target.value) / 100)}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Water Usage Effectiveness (WUE):</span>
                  <span className="mono">{wue.toFixed(2)} L/kWh</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={25}
                  step={1}
                  value={Math.round(wue * 10)}
                  onChange={(e) => setWue(Number(e.target.value) / 10)}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Grid Carbon Intensity:</span>
                  <span className="mono">{gridIntensity} gCO₂e/kWh</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={800}
                  step={15}
                  value={gridIntensity}
                  onChange={(e) => setGridIntensity(Number(e.target.value))}
                />
              </label>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div className="panel-box-title">Throughput &amp; Embodied Amortization (Scope 3)</div>
              <label className="slider-control">
                <div className="kv-row">
                  <span>Node Throughput (Batching):</span>
                  <span className="mono">{queriesPerHr.toLocaleString()} queries/hr</span>
                </div>
                <input
                  type="range"
                  min={2000}
                  max={30000}
                  step={1000}
                  value={queriesPerHr}
                  onChange={(e) => setQueriesPerHr(Number(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Server Embodied Carbon (Fab + HBM):</span>
                  <span className="mono">{embodiedKg.toLocaleString()} kgCO₂e</span>
                </div>
                <input
                  type="range"
                  min={4000}
                  max={20000}
                  step={1000}
                  value={embodiedKg}
                  onChange={(e) => setEmbodiedKg(Number(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Hardware Lifespan:</span>
                  <span className="mono">{lifespanYr.toFixed(1)} years</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={60}
                  step={5}
                  value={Math.round(lifespanYr * 10)}
                  onChange={(e) => setLifespanYr(Number(e.target.value) / 10)}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Average Fleet Utilization:</span>
                  <span className="mono">{utilizationPct}%</span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={90}
                  step={5}
                  value={utilizationPct}
                  onChange={(e) => setUtilizationPct(Number(e.target.value))}
                />
              </label>

              {/* Stacked Scope 2 vs Scope 3 Bar */}
              <div style={{ marginTop: '0.2rem' }}>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                  Operational Scope 2 ({lifecycle.scope2Pct.toFixed(0)}%) vs. Embodied Scope 3 ({lifecycle.scope3Pct.toFixed(0)}%)
                </div>
                <div
                  style={{
                    display: 'flex',
                    height: 14,
                    borderRadius: 999,
                    overflow: 'hidden',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    style={{
                      width: `${lifecycle.scope2Pct}%`,
                      background: 'var(--accent)',
                      transition: reducedMotion ? 'none' : 'width 0.2s ease',
                    }}
                  />
                  <div
                    style={{
                      width: `${lifecycle.scope3Pct}%`,
                      background: 'var(--purple)',
                      transition: reducedMotion ? 'none' : 'width 0.2s ease',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'scheduler' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div className="prim-controls">
            {(
              [
                ['fifo_peak', '1. Immediate FIFO (18:00 Peak)'],
                ['temporal_shift', '2. Carbon-Aware Temporal Shift'],
                ['annual_rec', '3. Run Peak + Annual Paper RECs'],
                ['hourly_cfe', '4. 24/7 Hourly-Matched Clean PPA'],
              ] as [DispatchPolicy, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`step-btn ${policy === id ? 'active' : ''}`}
                onClick={() => setPolicy(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div
            className={`lab-banner ${
              policy === 'annual_rec'
                ? 'lab-banner--danger'
                : sched.realSavingsPct >= 50
                ? 'lab-banner--ok'
                : 'lab-banner--warn'
            }`}
          >
            <div style={{ fontSize: '0.83rem' }}>
              <strong>
                {policy === 'annual_rec'
                  ? 'Accounting Illusion Warning (Greenwashing Gap):'
                  : 'Real Physical Grid Emissions:'}
              </strong>{' '}
              Dispatched at <span className="mono">{String(sched.activeStart).padStart(2, '0')}:00</span>{' '}
              (wait {sched.waitHrs}h) → Physical CO₂e ={' '}
              <span className="mono" style={{ fontWeight: 700 }}>
                {sched.physicalKg.toFixed(0)} kgCO₂e
              </span>{' '}
              vs. Paper Market-Based Report ={' '}
              <span className="mono">{sched.reportedKg.toFixed(0)} kgCO₂e</span>
            </div>
            <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
              Real physical cut: {sched.realSavingsPct.toFixed(1)}%
            </div>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box-title">Batch Job &amp; SLA Controls</div>
              <label className="slider-control">
                <div className="kv-row">
                  <span>4-Hour Batch Job Energy:</span>
                  <span className="mono">{jobMwh.toFixed(1)} MWh</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={100}
                  step={5}
                  value={Math.round(jobMwh * 10)}
                  onChange={(e) => setJobMwh(Number(e.target.value) / 10)}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>SLA Deferral Slack Window (from 18:00 arrival):</span>
                  <span className="mono">{slackHours} hours</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={18}
                  step={2}
                  value={slackHours}
                  onChange={(e) => setSlackHours(Number(e.target.value))}
                />
              </label>

              <div className="kv-list">
                <div className="kv-row">
                  <span>Evening Peak Marginal Grid (18:00–22:00):</span>
                  <span className="mono">{sched.peakAvg.toFixed(0)} gCO₂e/kWh</span>
                </div>
                <div className="kv-row">
                  <span>Best Window Within {slackHours}h Slack:</span>
                  <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                    {sched.bestAvgIntensity.toFixed(0)} gCO₂e/kWh
                  </span>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">24-Hour Grid Carbon Curve (gCO₂e/kWh) &amp; Scheduled Slot</div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(24, minmax(0, 1fr))',
                  gap: 2,
                  alignItems: 'end',
                  height: 92,
                  paddingTop: 8,
                }}
              >
                {HOURLY_GRID_INTENSITY.map((val, hr) => {
                  const isRunning =
                    (hr >= sched.activeStart && hr < sched.activeStart + 4) ||
                    (sched.activeStart + 4 > 24 && hr < (sched.activeStart + 4) % 24);
                  const hPct = Math.round((val / 650) * 100);
                  return (
                    <div
                      key={hr}
                      title={`${String(hr).padStart(2, '0')}:00 — ${val} gCO₂e/kWh${isRunning ? ' (ACTIVE JOB)' : ''}`}
                      style={{
                        height: `${hPct}%`,
                        borderRadius: 2,
                        background: isRunning
                          ? policy === 'annual_rec'
                            ? 'var(--danger)'
                            : 'var(--accent)'
                          : val <= 200
                          ? 'var(--ok)'
                          : 'var(--border-strong)',
                        opacity: isRunning ? 1 : 0.65,
                        transition: reducedMotion ? 'none' : 'height 0.15s ease',
                      }}
                    />
                  );
                })}
              </div>
              <div
                className="mono"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.68rem',
                  color: 'var(--text-muted)',
                  marginTop: '0.3rem',
                }}
              >
                <span>00h</span>
                <span>06h</span>
                <span>12h (Solar Dip)</span>
                <span>18h (Peak)</span>
                <span>23h</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
