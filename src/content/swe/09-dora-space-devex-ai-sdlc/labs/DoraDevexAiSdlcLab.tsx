import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BarChart3, Bot, DollarSign, Gauge, RotateCcw, ShieldCheck } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'dora-roi' | 'ai-sdlc';
type IncentiveMode = 'paired-dora-devex' | 'goodhart-pr-loc';

export function DoraDevexAiSdlcLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('dora-roi');

  // Tab 1: DORA, Goodhart & Platform ROI state
  const [devCount, setDevCount] = useState<number>(120);
  const [platformTeamSize, setPlatformTeamSize] = useState<number>(6);
  const [hoursSavedPerDevWk, setHoursSavedPerDevWk] = useState<number>(2.5);
  const [incentiveMode, setIncentiveMode] = useState<IncentiveMode>('paired-dora-devex');

  // Tab 2: 2024-2026 AI-Assisted SDLC state
  const [aiAdoptionPct, setAiAdoptionPct] = useState<number>(70);
  const [hasAgentsMd, setHasAgentsMd] = useState<boolean>(true);
  const [autoVerifyGates, setAutoVerifyGates] = useState<boolean>(true);
  const [smallPrCap, setSmallPrCap] = useState<boolean>(true);

  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-devex-card]',
        { opacity: 0.78, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.04, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [tab, devCount, platformTeamSize, hoursSavedPerDevWk, incentiveMode, aiAdoptionPct, hasAgentsMd, autoVerifyGates, smallPrCap, reducedMotion]);

  // Platform ROI Math ($100/hr blended fully-loaded dev cost, $220k/yr per platform eng + $40k infra)
  const annualDevValueSaved = Math.round(devCount * hoursSavedPerDevWk * 48 * 100);
  const annualPlatformCost = platformTeamSize * 220_000 + 40_000;
  const netAnnualRoiUsd = annualDevValueSaved - annualPlatformCost;
  const roiMultiple = annualPlatformCost > 0 ? annualDevValueSaved / annualPlatformCost : 0;
  const breakEvenDevs = Math.ceil(annualPlatformCost / Math.max(1, hoursSavedPerDevWk * 48 * 100));

  // Goodhart vs Paired DORA Simulation
  const apparentPrsPerDevWk = incentiveMode === 'goodhart-pr-loc' ? 11.4 : 4.2;
  const changeFailureRatePct = incentiveMode === 'goodhart-pr-loc' ? 24 : 5;
  const leadTimeHours = incentiveMode === 'goodhart-pr-loc' ? 68 : 6.5;
  const devexFlowScore = incentiveMode === 'goodhart-pr-loc' ? 41 : 86;

  // Tab 2: AI SDLC Bottleneck & Churn Math
  const authoringMultiplier = 1 + (aiAdoptionPct / 100) * 0.85; // Up to 1.85x raw code volume
  const churnPct = Math.round(
    8 +
      (aiAdoptionPct / 100) * (hasAgentsMd ? 4 : 18) +
      (autoVerifyGates ? 0 : 12)
  );
  const duplicationRiskPct = Math.round(
    6 +
      (aiAdoptionPct / 100) * (hasAgentsMd ? 5 : 24) +
      (smallPrCap ? 0 : 10)
  );

  // Review Queue Bottleneck (Little's Law / utilization rho = arrival / review_capacity)
  const reviewArrivalLoad = authoringMultiplier * (autoVerifyGates ? 0.72 : 1.28) * (smallPrCap ? 0.85 : 1.25);
  const reviewQueueWaitHrs =
    reviewArrivalLoad >= 1.35
      ? Math.round(28 + (reviewArrivalLoad - 1.35) * 42)
      : Math.max(1.5, Number((reviewArrivalLoad * 4.5).toFixed(1)));

  const netValidatedThroughputPct = Math.max(
    45,
    Math.round(
      100 +
        (authoringMultiplier - 1) * 75 -
        churnPct * 1.15 -
        (reviewQueueWaitHrs > 12 ? (reviewQueueWaitHrs - 12) * 1.4 : 0)
    )
  );

  const resetAll = () => {
    setDevCount(120);
    setPlatformTeamSize(6);
    setHoursSavedPerDevWk(2.5);
    setIncentiveMode('paired-dora-devex');
    setAiAdoptionPct(70);
    setHasAgentsMd(true);
    setAutoVerifyGates(true);
    setSmallPrCap(true);
  };

  return (
    <CustomLab
      title="DORA / Platform ROI & 2024–2026 AI-Assisted SDLC Simulator"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'dora-roi' ? 'active' : ''}`}
            onClick={() => setTab('dora-roi')}
          >
            <BarChart3 size={13} /> 1. DORA, Goodhart &amp; Platform ROI
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'ai-sdlc' ? 'active' : ''}`}
            onClick={() => setTab('ai-sdlc')}
          >
            <Bot size={13} /> 2. AI SDLC Churn &amp; Review Queue
          </button>
          <button type="button" className="step-btn" onClick={resetAll}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {tab === 'dora-roi' ? (
          <>
            <div className="lab-grid-2">
              <div className="panel-box" data-devex-card>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Platform Economics &amp; Telemetry Incentive Mode
                </div>

                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.65rem' }}>
                  <button
                    type="button"
                    className={`step-btn ${incentiveMode === 'paired-dora-devex' ? 'active' : ''}`}
                    onClick={() => setIncentiveMode('paired-dora-devex')}
                  >
                    Paired DORA + SPACE/DevEx
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${incentiveMode === 'goodhart-pr-loc' ? 'danger-active' : ''}`}
                    onClick={() => setIncentiveMode('goodhart-pr-loc')}
                  >
                    Goodhart Trap (Rank by LOC &amp; PRs)
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <label className="slider-control">
                    <span>
                      Supported Product Engineers: <strong className="mono">{devCount} devs</strong>
                    </span>
                    <input
                      type="range"
                      min={15}
                      max={400}
                      step={5}
                      value={devCount}
                      onChange={(e) => setDevCount(Number(e.target.value))}
                    />
                  </label>

                  <label className="slider-control">
                    <span>
                      Dedicated Platform Team Size: <strong className="mono">{platformTeamSize} eng</strong>
                    </span>
                    <input
                      type="range"
                      min={2}
                      max={20}
                      step={1}
                      value={platformTeamSize}
                      onChange={(e) => setPlatformTeamSize(Number(e.target.value))}
                    />
                  </label>

                  <label className="slider-control">
                    <span>
                      Friction Removed per Dev: <strong className="mono">{hoursSavedPerDevWk.toFixed(1)} hrs/wk</strong>
                    </span>
                    <input
                      type="range"
                      min={0.5}
                      max={6}
                      step={0.5}
                      value={hoursSavedPerDevWk}
                      onChange={(e) => setHoursSavedPerDevWk(Number(e.target.value))}
                    />
                  </label>
                </div>
              </div>

              <div className="panel-box" data-devex-card>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Platform ROI &amp; DORA/DevEx Signal Readout
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Annual Engineering Hours Reclaimed:</span>
                    <strong className="mono">{(devCount * hoursSavedPerDevWk * 48).toLocaleString()} hrs/yr</strong>
                  </div>
                  <div className="kv-row">
                    <span>Annual Value Reclaimed (@ $100/hr):</span>
                    <strong className="mono">${(annualDevValueSaved / 1_000_000).toFixed(2)}M</strong>
                  </div>
                  <div className="kv-row">
                    <span>Platform Fully-Loaded Cost:</span>
                    <strong className="mono">${(annualPlatformCost / 1_000_000).toFixed(2)}M</strong>
                  </div>
                  <div className="kv-row">
                    <span>Net Annual Platform ROI:</span>
                    <strong
                      className="mono"
                      style={{ color: netAnnualRoiUsd >= 0 ? 'var(--ok)' : 'var(--danger)' }}
                    >
                      {netAnnualRoiUsd >= 0 ? '+' : '-'}${(Math.abs(netAnnualRoiUsd) / 1_000_000).toFixed(2)}M ({roiMultiple.toFixed(1)}x)
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Break-Even Org Size:</span>
                    <strong className="mono">{breakEvenDevs} product devs</strong>
                  </div>
                  <div className="kv-row">
                    <span>PRs / Dev / Week (Activity):</span>
                    <strong className="mono">{apparentPrsPerDevWk} PRs/wk</strong>
                  </div>
                  <div className="kv-row">
                    <span>Change Failure Rate (CFR):</span>
                    <strong
                      className="mono"
                      style={{ color: changeFailureRatePct > 15 ? 'var(--danger)' : 'var(--ok)' }}
                    >
                      {changeFailureRatePct}%
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Lead Time / DevEx Flow Score:</span>
                    <strong className="mono">
                      {leadTimeHours}h · Flow {devexFlowScore}/100
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`lab-banner ${
                incentiveMode === 'goodhart-pr-loc'
                  ? 'lab-banner--danger'
                  : netAnnualRoiUsd < 0
                  ? 'lab-banner--warn'
                  : 'lab-banner--ok'
              }`}
              data-devex-card
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
                {incentiveMode === 'goodhart-pr-loc' ? (
                  <Gauge size={17} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                ) : (
                  <DollarSign size={17} style={{ flexShrink: 0 }} />
                )}
                <span>
                  {incentiveMode === 'goodhart-pr-loc' ? (
                    <>
                      <strong>Goodhart&apos;s Law Triggered!</strong> Ranking individuals by PR count &amp; LOC pushed
                      raw PR counts to 11.4/wk via micro-PR splitting &amp; copy-paste inflation, while real CFR exploded
                      to 24% and DevEx Flow collapsed to 41/100!
                    </>
                  ) : netAnnualRoiUsd < 0 ? (
                    <>
                      <strong>Negative Platform ROI ({roiMultiple.toFixed(1)}x):</strong> A {platformTeamSize}-person
                      platform team costs more than {hoursSavedPerDevWk} hrs/wk saved across {devCount} devs (need &ge;{' '}
                      {breakEvenDevs} devs or higher leverage self-serve wins).
                    </>
                  ) : (
                    <>
                      <strong>Positive Platform Leverage ({roiMultiple.toFixed(1)}x ROI):</strong> Paired team-level
                      DORA + SPACE/DevEx telemetry confirms {devCount} engineers reclaim ${(netAnnualRoiUsd / 1_000_000).toFixed(2)}M
                      net capacity per year without Goodhart gaming.
                    </>
                  )}
                </span>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="lab-grid-2">
              <div className="panel-box" data-devex-card>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  2024–2026 AI SDLC Controls &amp; Governance
                </div>

                <label className="slider-control" style={{ marginBottom: '0.65rem' }}>
                  <span>
                    AI Coding Assistant / Agent Adoption: <strong className="mono">{aiAdoptionPct}%</strong>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={10}
                    value={aiAdoptionPct}
                    onChange={(e) => setAiAdoptionPct(Number(e.target.value))}
                  />
                </label>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <button
                    type="button"
                    className={`step-btn ${hasAgentsMd ? 'active' : ''}`}
                    onClick={() => setHasAgentsMd((v) => !v)}
                    style={{ justifyContent: 'space-between' }}
                  >
                    <span>AGENTS.md + Repo-Context Architecture</span>
                    <strong className="mono">{hasAgentsMd ? 'ENABLED' : 'OFF'}</strong>
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${autoVerifyGates ? 'active' : ''}`}
                    onClick={() => setAutoVerifyGates((v) => !v)}
                    style={{ justifyContent: 'space-between' }}
                  >
                    <span>Automated Type / Test / SAST Verification Gate</span>
                    <strong className="mono">{autoVerifyGates ? 'ENABLED' : 'OFF'}</strong>
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${smallPrCap ? 'active' : ''}`}
                    onClick={() => setSmallPrCap((v) => !v)}
                    style={{ justifyContent: 'space-between' }}
                  >
                    <span>Small Stacked-PR Discipline (&lt;300 LOC/PR)</span>
                    <strong className="mono">{smallPrCap ? 'ENABLED' : 'OFF'}</strong>
                  </button>
                </div>
              </div>

              <div className="panel-box" data-devex-card>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Codebase Health &amp; Verification Bottleneck
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Raw Authoring Output Multiplier:</span>
                    <strong className="mono">{authoringMultiplier.toFixed(2)}x baseline</strong>
                  </div>
                  <div className="kv-row">
                    <span>14-Day Code Churn (Reverted/Rewritten):</span>
                    <strong
                      className="mono"
                      style={{ color: churnPct > 20 ? 'var(--danger)' : churnPct > 13 ? 'var(--warn)' : 'var(--ok)' }}
                    >
                      {churnPct}%
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Copy-Paste Duplication Risk:</span>
                    <strong
                      className="mono"
                      style={{ color: duplicationRiskPct > 20 ? 'var(--danger)' : 'var(--ok)' }}
                    >
                      {duplicationRiskPct}%
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Human PR Review Queue Wait:</span>
                    <strong
                      className="mono"
                      style={{ color: reviewQueueWaitHrs > 12 ? 'var(--danger)' : 'var(--ok)' }}
                    >
                      {reviewQueueWaitHrs} hrs
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Net Validated Feature Delivery:</span>
                    <strong
                      className="mono"
                      style={{
                        fontSize: '1rem',
                        color: netValidatedThroughputPct >= 115 ? 'var(--ok)' : netValidatedThroughputPct < 95 ? 'var(--danger)' : 'var(--warn)',
                      }}
                    >
                      {netValidatedThroughputPct}% of baseline
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`lab-banner ${
                netValidatedThroughputPct < 95
                  ? 'lab-banner--danger'
                  : netValidatedThroughputPct >= 115
                  ? 'lab-banner--ok'
                  : 'lab-banner--warn'
              }`}
              data-devex-card
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
                <ShieldCheck size={17} style={{ flexShrink: 0 }} />
                <span>
                  {netValidatedThroughputPct < 95 ? (
                    <>
                      <strong>AI Bottleneck Trap ({netValidatedThroughputPct}% net delivery):</strong> Generating code
                      at {authoringMultiplier.toFixed(2)}x speed without <code>AGENTS.md</code> or automated
                      type/test/SAST gates floods human reviewers ({reviewQueueWaitHrs}h wait) and spikes 14-day churn
                      to {churnPct}%!
                    </>
                  ) : (
                    <>
                      <strong>Governed AI Velocity ({netValidatedThroughputPct}% net delivery):</strong>{' '}
                      <code>AGENTS.md</code> constrains duplication ({duplicationRiskPct}%), automated verification clears
                      trivial bugs pre-review, and small PRs keep review wait at {reviewQueueWaitHrs}h.
                    </>
                  )}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
