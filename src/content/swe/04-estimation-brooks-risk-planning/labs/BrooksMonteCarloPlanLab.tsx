import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Users, Activity, Dice5, RotateCcw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'brooks' | 'littles' | 'montecarlo';

// Deterministic Mulberry32 PRNG so trials are reproducible per seed
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function BrooksMonteCarloPlanLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('brooks');
  const panelRef = useRef<HTMLDivElement>(null);

  // Brooks's Law state
  const [baseTeam, setBaseTeam] = useState(5);
  const [lateHires, setLateHires] = useState(4);
  const [rampWeeks, setRampWeeks] = useState(4);
  const [commCost, setCommCost] = useState(0.035); // fraction of 1 eng per channel
  const [remainingUnits, setRemainingUnits] = useState(32);

  // Little's Law / Queueing state
  const [wipLimit, setWipLimit] = useState(12);
  const [utilizationPct, setUtilizationPct] = useState(90);
  const [serviceDays, setServiceDays] = useState(2.0);

  // Monte Carlo state
  const [backlogItems, setBacklogItems] = useState(30);
  const [minTp, setMinTp] = useState(2);
  const [medTp, setMedTp] = useState(5);
  const [maxTp, setMaxTp] = useState(8);
  const [tailSpikeProb, setTailSpikeProb] = useState(12); // % chance of 0-1 item week
  const [mcSeed, setMcSeed] = useState(42);

  useEffect(() => {
    if (reducedMotion || !panelRef.current) return;
    gsap.fromTo(
      panelRef.current,
      { opacity: 0.72, y: 6 },
      { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }
    );
  }, [tab, mcSeed, reducedMotion]);

  // --- Brooks's Law simulation ---
  const brooksSim = useMemo(() => {
    const horizon = 16;
    const baseChannels = (baseTeam * (baseTeam - 1)) / 2;
    const newTotal = baseTeam + lateHires;
    const newChannels = (newTotal * (newTotal - 1)) / 2;

    // Effective weekly throughput of baseline team (constant)
    const baseWeekly = Math.max(0.4, baseTeam - commCost * baseChannels);

    const rows: { week: number; baseCum: number; expandedCum: number; netWeekly: number }[] = [];
    let baseCum = 0;
    let expandedCum = 0;
    let baseFinishWeek: number | null = null;
    let expFinishWeek: number | null = null;

    for (let w = 1; w <= horizon; w++) {
      baseCum += baseWeekly;
      if (baseFinishWeek === null && baseCum >= remainingUnits) {
        baseFinishWeek = w - 1 + (remainingUnits - (baseCum - baseWeekly)) / baseWeekly;
      }

      // Dynamic ramp-up: each new hire ramps linearly from 0.1 to 1.0 over rampWeeks,
      // and consumes 0.35 of an existing senior's capacity while ramping.
      const rampFraction = lateHires === 0 ? 1 : Math.min(1, w / rampWeeks);
      const mentorDrag = lateHires * 0.35 * (1 - rampFraction);
      const newcomerContrib = lateHires * (0.1 + 0.9 * rampFraction);
      const effectiveEngineers = Math.max(0, baseTeam - mentorDrag + newcomerContrib);
      const commPenalty = commCost * newChannels * (0.5 + 0.5 * rampFraction);
      const netWeekly = Math.max(0.2, effectiveEngineers - commPenalty);

      expandedCum += netWeekly;
      if (expFinishWeek === null && expandedCum >= remainingUnits) {
        expFinishWeek = w - 1 + (remainingUnits - (expandedCum - netWeekly)) / netWeekly;
      }

      rows.push({
        week: w,
        baseCum: Number(baseCum.toFixed(1)),
        expandedCum: Number(expandedCum.toFixed(1)),
        netWeekly: Number(netWeekly.toFixed(2)),
      });
    }

    return {
      baseChannels,
      newChannels,
      baseWeekly: Number(baseWeekly.toFixed(2)),
      baseFinishWeek: baseFinishWeek !== null ? Number(baseFinishWeek.toFixed(1)) : null,
      expFinishWeek: expFinishWeek !== null ? Number(expFinishWeek.toFixed(1)) : null,
      rows,
      madeLater:
        lateHires > 0 &&
        ((expFinishWeek === null && baseFinishWeek !== null) ||
          (expFinishWeek !== null && baseFinishWeek !== null && expFinishWeek > baseFinishWeek)),
    };
  }, [baseTeam, lateHires, rampWeeks, commCost, remainingUnits]);

  // --- Little's Law & Kingman Hockey Stick ---
  const littlesCalc = useMemo(() => {
    const rho = utilizationPct / 100;
    // Throughput scales up until WIP saturation & context-switching penalty
    const contextSwitchFactor = wipLimit <= 4 ? 1 : Math.max(0.55, 1 - (wipLimit - 4) * 0.025);
    const effectiveThroughputPerDay = (rho / serviceDays) * 4 * contextSwitchFactor; // 4-person cell
    const littlesCycleTimeDays = wipLimit / Math.max(0.1, effectiveThroughputPerDay);
    const queueMultiplier = 1 / Math.max(0.02, 1 - rho);
    const waitDays = serviceDays * (rho / Math.max(0.02, 1 - rho));
    return {
      effectiveThroughputPerDay: Number(effectiveThroughputPerDay.toFixed(2)),
      littlesCycleTimeDays: Number(littlesCycleTimeDays.toFixed(1)),
      queueMultiplier: Number(queueMultiplier.toFixed(1)),
      waitDays: Number(waitDays.toFixed(1)),
    };
  }, [wipLimit, utilizationPct, serviceDays]);

  // --- Monte Carlo 5,000-trial Throughput Simulator ---
  const mcResult = useMemo(() => {
    const rng = mulberry32(mcSeed);
    const trials = 5000;
    const weeksNeeded: number[] = new Array(trials);
    const safeMin = Math.min(minTp, medTp);
    const safeMax = Math.max(maxTp, medTp);

    for (let t = 0; t < trials; t++) {
      let done = 0;
      let weeks = 0;
      while (done < backlogItems && weeks < 52) {
        weeks++;
        const roll = rng();
        let tp: number;
        if (roll < tailSpikeProb / 100) {
          // Unplanned incident / dependency block week
          tp = rng() < 0.5 ? 0 : 1;
        } else {
          // Triangular distribution across (safeMin, medTp, safeMax)
          const u = rng();
          const c =
            safeMax === safeMin ? 0.5 : (medTp - safeMin) / (safeMax - safeMin);
          if (u < c) {
            tp = safeMin + Math.sqrt(u * (safeMax - safeMin) * (medTp - safeMin));
          } else {
            tp = safeMax - Math.sqrt((1 - u) * (safeMax - safeMin) * (safeMax - medTp));
          }
          tp = Math.max(1, Math.round(tp));
        }
        done += tp;
      }
      weeksNeeded[t] = weeks;
    }

    const sorted = [...weeksNeeded].sort((a, b) => a - b);
    const p50 = sorted[Math.floor(trials * 0.5)];
    const p85 = sorted[Math.floor(trials * 0.85)];
    const p95 = sorted[Math.floor(trials * 0.95)];

    const freqMap = new Map<number, number>();
    for (const w of sorted) {
      freqMap.set(w, (freqMap.get(w) ?? 0) + 1);
    }
    const minW = sorted[0];
    const maxW = sorted[sorted.length - 1];
    const histogram: { week: number; count: number; pct: number }[] = [];
    for (let w = minW; w <= Math.min(maxW, minW + 14); w++) {
      const count = freqMap.get(w) ?? 0;
      histogram.push({ week: w, count, pct: (count / trials) * 100 });
    }
    const maxPct = Math.max(...histogram.map((h) => h.pct), 1);

    return { p50, p85, p95, histogram, maxPct, deterministicMean: Number((backlogItems / Math.max(1, medTp)).toFixed(1)) };
  }, [backlogItems, minTp, medTp, maxTp, tailSpikeProb, mcSeed]);

  const handleReset = () => {
    setBaseTeam(5);
    setLateHires(4);
    setRampWeeks(4);
    setCommCost(0.035);
    setRemainingUnits(32);
    setWipLimit(12);
    setUtilizationPct(90);
    setServiceDays(2.0);
    setBacklogItems(30);
    setMinTp(2);
    setMedTp(5);
    setMaxTp(8);
    setTailSpikeProb(12);
    setMcSeed((s) => s + 1);
  };

  return (
    <CustomLab
      title="Brooks's Law, Little's Law & Monte Carlo Planner"
      badge="Interactive Simulator"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'brooks' ? 'active' : ''}`}
            onClick={() => setTab('brooks')}
          >
            <Users size={13} /> Brooks&apos;s Law
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'littles' ? 'active' : ''}`}
            onClick={() => setTab('littles')}
          >
            <Activity size={13} /> WIP &amp; Queues
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'montecarlo' ? 'active' : ''}`}
            onClick={() => setTab('montecarlo')}
          >
            <Dice5 size={13} /> Monte Carlo
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={panelRef}>
        {tab === 'brooks' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div
              className={`lab-banner ${
                brooksSim.madeLater ? 'lab-banner--danger' : 'lab-banner--ok'
              }`}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
                {brooksSim.madeLater ? (
                  <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                ) : (
                  <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
                )}
                <span>
                  {brooksSim.madeLater ? (
                    <>
                      <strong>Brooks&apos;s Law Triggered:</strong> Adding {lateHires} late engineers jumps channels{' '}
                      <code>{brooksSim.baseChannels} → {brooksSim.newChannels}</code> and drags completion from{' '}
                      <strong>{brooksSim.baseFinishWeek ?? '>16'} wks</strong> to{' '}
                      <strong>{brooksSim.expFinishWeek ?? '>16'} wks</strong>.
                    </>
                  ) : lateHires === 0 ? (
                    <>
                      <strong>Baseline Team ({baseTeam}):</strong> {brooksSim.baseChannels} channels, finishes{' '}
                      {remainingUnits} units in <strong>{brooksSim.baseFinishWeek ?? '>16'} weeks</strong>.
                    </>
                  ) : (
                    <>
                      <strong>Long-Horizon Absorbable:</strong> With {remainingUnits} units remaining, the{' '}
                      {baseTeam + lateHires}-person team finishes in{' '}
                      <strong>{brooksSim.expFinishWeek ?? '>16'} wks</strong> vs.{' '}
                      <strong>{brooksSim.baseFinishWeek ?? '>16'} wks</strong> baseline.
                    </>
                  )}
                </span>
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Team &amp; Ramp-Up Parameters</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <label className="slider-control">
                    <span>Baseline Team (N₀): <strong>{baseTeam} engineers</strong> ({brooksSim.baseChannels} channels)</span>
                    <input type="range" min={2} max={14} value={baseTeam} onChange={(e) => setBaseTeam(Number(e.target.value))} />
                  </label>
                  <label className="slider-control">
                    <span>Late Additions (k): <strong>+{lateHires} engineers</strong> (total {brooksSim.newChannels} channels)</span>
                    <input type="range" min={0} max={8} value={lateHires} onChange={(e) => setLateHires(Number(e.target.value))} />
                  </label>
                  <label className="slider-control">
                    <span>Onboarding Ramp Window (τ): <strong>{rampWeeks} weeks</strong></span>
                    <input type="range" min={2} max={10} value={rampWeeks} onChange={(e) => setRampWeeks(Number(e.target.value))} />
                  </label>
                  <label className="slider-control">
                    <span>Remaining Work: <strong>{remainingUnits} units</strong> (base rate {brooksSim.baseWeekly}/wk)</span>
                    <input type="range" min={12} max={70} step={2} value={remainingUnits} onChange={(e) => setRemainingUnits(Number(e.target.value))} />
                  </label>
                  <label className="slider-control">
                    <span>Coordination Tax / Channel (c): <strong>{(commCost * 100).toFixed(1)}%</strong></span>
                    <input type="range" min={0.01} max={0.07} step={0.005} value={commCost} onChange={(e) => setCommCost(Number(e.target.value))} />
                  </label>
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Cumulative Progress Over 12 Weeks</div>
                <svg viewBox="0 0 360 205" style={{ width: '100%', height: 'auto', display: 'block' }}>
                  <line x1="36" y1="20" x2="36" y2="175" stroke="var(--border-strong)" strokeWidth="1" />
                  <line x1="36" y1="175" x2="345" y2="175" stroke="var(--border-strong)" strokeWidth="1" />
                  {/* Target scope line */}
                  {(() => {
                    const maxY = Math.max(remainingUnits * 1.25, brooksSim.rows[11]?.baseCum ?? 40, brooksSim.rows[11]?.expandedCum ?? 40);
                    const yTarget = 175 - (remainingUnits / maxY) * 145;
                    const basePts = brooksSim.rows
                      .slice(0, 12)
                      .map((r, i) => `${36 + (i + 1) * 25},${175 - (Math.min(maxY, r.baseCum) / maxY) * 145}`)
                      .join(' ');
                    const expPts = brooksSim.rows
                      .slice(0, 12)
                      .map((r, i) => `${36 + (i + 1) * 25},${175 - (Math.min(maxY, r.expandedCum) / maxY) * 145}`)
                      .join(' ');
                    return (
                      <>
                        <line x1="36" y1={yTarget} x2="345" y2={yTarget} stroke="var(--warn)" strokeDasharray="4 3" strokeWidth="1.2" />
                        <text x="342" y={Math.max(14, yTarget - 4)} textAnchor="end" fontSize="8" fill="var(--warn)" fontWeight="700">
                          Scope Target ({remainingUnits})
                        </text>
                        <polyline fill="none" stroke="var(--ok)" strokeWidth="2.2" points={`36,175 ${basePts}`} />
                        <polyline fill="none" stroke={brooksSim.madeLater ? 'var(--danger)' : 'var(--accent)'} strokeWidth="2.2" strokeDasharray="5 2" points={`36,175 ${expPts}`} />
                      </>
                    );
                  })()}
                  <text x="190" y="196" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
                    Weeks since late staffing decision (W1–W12)
                  </text>
                  <rect x="44" y="14" width="10" height="3" fill="var(--ok)" />
                  <text x="58" y="18" fontSize="8" fill="var(--text-secondary)">Baseline (N₀={baseTeam})</text>
                  <rect x="165" y="14" width="10" height="3" fill={brooksSim.madeLater ? 'var(--danger)' : 'var(--accent)'} />
                  <text x="179" y="18" fontSize="8" fill="var(--text-secondary)">Added +{lateHires} (N={baseTeam + lateHires})</text>
                </svg>
              </div>
            </div>
          </div>
        )}

        {tab === 'littles' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={`lab-banner ${utilizationPct >= 85 || wipLimit > 10 ? 'lab-banner--warn' : 'lab-banner--ok'}`}>
              <div style={{ fontSize: '0.84rem' }}>
                <strong>Little&apos;s Law (W = L / λ):</strong> With WIP <strong>L = {wipLimit} items</strong> and{' '}
                <strong>{utilizationPct}% utilization</strong>, mean cycle time is{' '}
                <strong>{littlesCalc.littlesCycleTimeDays} days</strong> (queueing multiplier{' '}
                <strong>{littlesCalc.queueMultiplier}×</strong>).
              </div>
            </div>
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Queue &amp; WIP Knobs</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <label className="slider-control">
                    <span>Active WIP Limit (L): <strong>{wipLimit} in-flight PRs/tickets</strong></span>
                    <input type="range" min={2} max={24} value={wipLimit} onChange={(e) => setWipLimit(Number(e.target.value))} />
                  </label>
                  <label className="slider-control">
                    <span>Reviewer / Team Utilization (ρ): <strong>{utilizationPct}%</strong></span>
                    <input type="range" min={50} max={98} value={utilizationPct} onChange={(e) => setUtilizationPct(Number(e.target.value))} />
                  </label>
                  <label className="slider-control">
                    <span>Touch Service Time (S): <strong>{serviceDays.toFixed(1)} days</strong></span>
                    <input type="range" min={0.5} max={5.0} step={0.5} value={serviceDays} onChange={(e) => setServiceDays(Number(e.target.value))} />
                  </label>
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Queueing Telemetry</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Effective Throughput (λ)</span>
                    <strong className="mono">{littlesCalc.effectiveThroughputPerDay} items/day</strong>
                  </div>
                  <div className="kv-row">
                    <span>M/M/1 Queue Wait (S · ρ / (1−ρ))</span>
                    <strong className="mono" style={{ color: littlesCalc.waitDays > 10 ? 'var(--danger)' : 'var(--text)' }}>
                      {littlesCalc.waitDays} days
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Little&apos;s Cycle Time (W = L / λ)</span>
                    <strong className="mono" style={{ color: 'var(--accent)' }}>
                      {littlesCalc.littlesCycleTimeDays} days
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Flow Efficiency (Touch / Total)</span>
                    <strong className="mono">
                      {Math.min(100, Math.round((serviceDays / Math.max(serviceDays, littlesCalc.littlesCycleTimeDays)) * 100))}%
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'montecarlo' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="lab-banner">
              <div style={{ fontSize: '0.84rem' }}>
                <strong>5,000-Trial Forecast ({backlogItems} items):</strong> Naive Median Date ={' '}
                <strong>{mcResult.deterministicMean} wks</strong> ·{' '}
                <span style={{ color: 'var(--accent)' }}><strong>p50 = {mcResult.p50} wks</strong></span> ·{' '}
                <span style={{ color: 'var(--warn)' }}><strong>p85 = {mcResult.p85} wks</strong></span> ·{' '}
                <span style={{ color: 'var(--danger)' }}><strong>p95 = {mcResult.p95} wks</strong></span>
              </div>
              <button type="button" className="step-btn primary" onClick={() => setMcSeed((s) => s + 1)}>
                <Dice5 size={13} /> Re-run 5,000 Trials
              </button>
            </div>
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Empirical Throughput Distribution</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <label className="slider-control">
                    <span>Remaining Backlog: <strong>{backlogItems} items</strong></span>
                    <input type="range" min={10} max={60} step={2} value={backlogItems} onChange={(e) => setBacklogItems(Number(e.target.value))} />
                  </label>
                  <label className="slider-control">
                    <span>Weekly Throughput (Min / Med / Max): <strong>{minTp} / {medTp} / {maxTp}</strong></span>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.4rem' }}>
                      <input type="range" min={1} max={5} value={minTp} onChange={(e) => setMinTp(Number(e.target.value))} />
                      <input type="range" min={2} max={9} value={medTp} onChange={(e) => setMedTp(Number(e.target.value))} />
                      <input type="range" min={4} max={14} value={maxTp} onChange={(e) => setMaxTp(Number(e.target.value))} />
                    </div>
                  </label>
                  <label className="slider-control">
                    <span>Tail-Risk Disruption Prob (0–1 items/wk): <strong>{tailSpikeProb}%</strong></span>
                    <input type="range" min={0} max={35} step={2} value={tailSpikeProb} onChange={(e) => setTailSpikeProb(Number(e.target.value))} />
                  </label>
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Simulated Completion Weeks Histogram</div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: 135, paddingTop: '12px' }}>
                  {mcResult.histogram.map((bar) => {
                    const hPct = Math.max(4, (bar.pct / mcResult.maxPct) * 100);
                    const tone =
                      bar.week <= mcResult.p50
                        ? 'var(--ok)'
                        : bar.week <= mcResult.p85
                        ? 'var(--accent)'
                        : bar.week <= mcResult.p95
                        ? 'var(--warn)'
                        : 'var(--danger)';
                    return (
                      <div
                        key={bar.week}
                        style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', height: '100%', justifyContent: 'flex-end' }}
                        title={`Week ${bar.week}: ${bar.pct.toFixed(1)}% of trials`}
                      >
                        <div style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>
                          {bar.pct >= 4 ? `${Math.round(bar.pct)}%` : ''}
                        </div>
                        <div
                          style={{
                            width: '100%',
                            height: `${hPct}%`,
                            background: tone,
                            borderRadius: '3px 3px 0 0',
                            transition: 'height 0.2s ease',
                          }}
                        />
                        <div className="mono" style={{ fontSize: '0.66rem', color: 'var(--text-secondary)' }}>
                          W{bar.week}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
