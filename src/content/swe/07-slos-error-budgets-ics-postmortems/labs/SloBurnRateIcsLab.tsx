import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Activity, AlertOctagon, BellRing, Flame, RotateCcw, ShieldAlert, Users } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'burn-rate' | 'ics-postmortem';
type AlertPolicy = 'static-threshold' | 'single-window-1h' | 'multi-window-mwbr';

interface IcsScenario {
  id: string;
  title: string;
  symptom: string;
  choices: {
    id: string;
    label: string;
    detail: string;
    mttrMin: number;
    cognitiveLoad: 'Low' | 'High' | 'Critical';
    preventionQuality: 'Structural' | 'Shallow / Blameful';
    outcome: string;
    isOptimal: boolean;
  }[];
}

const ICS_SCENARIOS: IcsScenario[] = [
  {
    id: 'dogpile-3am',
    title: '03:12 AM: Checkout p99 Latency Spikes to 18s (504s at 12%)',
    symptom:
      'Pager fires on Multi-Window 14.4x burn. Twelve engineers join the incident channel simultaneously; a VP asks for customer ETA every 3 minutes while two senior engineers independently run conflicting DB failovers.',
    choices: [
      {
        id: 'hero',
        label: 'Let everyone debug in parallel in one channel; skip roles to save time',
        detail: 'No IC, no Comms Lead, ad-hoc commands',
        mttrMin: 94,
        cognitiveLoad: 'Critical',
        preventionQuality: 'Shallow / Blameful',
        outcome:
          'Conflicting failovers trigger split-brain cache thrashing. Engineers spend 40 minutes answering VP DMs instead of rolling back the bad canary.',
        isOptimal: false,
      },
      {
        id: 'ics',
        label: 'Declare ICS: Appoint IC, Ops Lead (rollback focus), Comms Lead (VP/status), Scribe',
        detail: 'Single authority for mitigation vs. stakeholder comms isolation',
        mttrMin: 16,
        cognitiveLoad: 'Low',
        preventionQuality: 'Structural',
        outcome:
          'IC authorizes immediate canary rollback via Ops Lead while Comms Lead shields responders with 15-minute status updates. Service recovers in 16 minutes.',
        isOptimal: true,
      },
    ],
  },
  {
    id: 'postmortem-drift',
    title: 'Post-Incident Review: Engineer Ran Destructive Migration Against Primary DB',
    symptom:
      'A schema migration locked the `orders` table for 22 minutes during peak traffic, burning 51% of the monthly 99.9% SLO error budget.',
    choices: [
      {
        id: 'five-whys-blame',
        label: '5-Whys Root Cause: "Human error — engineer forgot --online flag; require mandatory checklist sign-off"',
        detail: 'Single root cause + procedural reminder',
        mttrMin: 55,
        cognitiveLoad: 'High',
        preventionQuality: 'Shallow / Blameful',
        outcome:
          'Engineers stop volunteering risky deploys out of fear. Three months later, a different engineer under time pressure misses the same checklist line and locks the table again.',
        isOptimal: false,
      },
      {
        id: 'swiss-cheese',
        label: 'Swiss-Cheese Contributing Factors: CI lint gate + lock-timeout wrapper + automated shadow dry-run',
        detail: 'Eliminate the trap structurally across tooling & guardrails',
        mttrMin: 18,
        cognitiveLoad: 'Low',
        preventionQuality: 'Structural',
        outcome:
          'Postmortem maps 4 contributing layers (no `lock_timeout` default, unsafe CLI allowed direct prod access, missing CI DDL check, slow rollback). Owned engineering tickets close all 4 holes.',
        isOptimal: true,
      },
    ],
  },
];

export function SloBurnRateIcsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('burn-rate');

  // Tab 1: SLO & Multi-Window Burn-Rate state
  const [sloPct, setSloPct] = useState<number>(99.9);
  const [monthlyReqsM, setMonthlyReqsM] = useState<number>(100);
  const [outageErrorPct, setOutageErrorPct] = useState<number>(1.44);
  const [outageDurationMin, setOutageDurationMin] = useState<number>(60);
  const [policy, setPolicy] = useState<AlertPolicy>('multi-window-mwbr');

  // Tab 2: ICS & Postmortem state
  const [scenarioIdx, setScenarioIdx] = useState<number>(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string>('ics');

  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-slo-card]',
        { opacity: 0.78, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.04, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [tab, sloPct, monthlyReqsM, outageErrorPct, outageDurationMin, policy, scenarioIdx, selectedChoiceId, reducedMotion]);

  // Error Budget & Burn Rate Math (30-day = 43,200 min)
  const monthMinutes = 30 * 24 * 60; // 43,200 min
  const allowedErrorRatio = (100 - sloPct) / 100;
  const budgetMinutes = monthMinutes * allowedErrorRatio;
  const budgetRequests = Math.round(monthlyReqsM * 1_000_000 * allowedErrorRatio);

  const observedErrorRatio = outageErrorPct / 100;
  const burnRate = allowedErrorRatio > 0 ? observedErrorRatio / allowedErrorRatio : 0;
  const budgetBurnedPct = (burnRate * (outageDurationMin / monthMinutes)) * 100;
  const remainingBudgetPct = Math.max(0, 100 - budgetBurnedPct);
  const freezeDeploys = remainingBudgetPct <= 0 || budgetBurnedPct >= 100;

  // Alerting policy evaluation
  // Multi-window standard SRE Workbook thresholds:
  // Page 1 (Fast): 1h >= 14.4x AND 5m >= 14.4x (consumes 2% of 30d budget in 1h)
  // Page 2 (Medium): 6h >= 6x AND 30m >= 6x (consumes 5% of 30d budget in 6h)
  // Ticket (Slow): 3d >= 1x AND 6h >= 1x
  let alertStatus: 'PAGE (Urgent)' | 'TICKET (Low Urgency)' | 'QUIET (No Alert)' | 'NOISY FALSE PAGE' = 'QUIET (No Alert)';
  let detectLatencyMin = 0;
  let resetDelayLabel = '—';
  let alertNoiseRisk = 'Low';

  if (policy === 'static-threshold') {
    if (outageErrorPct >= 0.5) {
      alertStatus = outageDurationMin <= 4 ? 'NOISY FALSE PAGE' : 'PAGE (Urgent)';
      detectLatencyMin = 1;
      resetDelayLabel = 'Immediate (flaps on 1-min blips)';
      alertNoiseRisk = 'Extreme (pages at 3 AM for <0.1% budget impact)';
    }
  } else if (policy === 'single-window-1h') {
    if (burnRate >= 14.4 && outageDurationMin >= 5) {
      alertStatus = 'PAGE (Urgent)';
      detectLatencyMin = 5;
      resetDelayLabel = '55 min stale page after fix (long reset tail!)';
      alertNoiseRisk = 'Moderate (alerts linger long after mitigation)';
    } else if (burnRate >= 6 && outageDurationMin >= 30) {
      alertStatus = 'TICKET (Low Urgency)';
      detectLatencyMin = 30;
      resetDelayLabel = 'Up to 5h stale alert';
      alertNoiseRisk = 'Moderate';
    }
  } else {
    // multi-window-mwbr
    if (burnRate >= 14.4 && outageDurationMin >= 5) {
      alertStatus = 'PAGE (Urgent)';
      detectLatencyMin = 5;
      resetDelayLabel = '5 min (short 5m window clears fast!)';
      alertNoiseRisk = 'Minimal (precision 2% budget burn gate)';
    } else if (burnRate >= 6 && outageDurationMin >= 30) {
      alertStatus = 'PAGE (Urgent)';
      detectLatencyMin = 30;
      resetDelayLabel = '30 min (short 30m window clears fast)';
      alertNoiseRisk = 'Minimal (precision 5% budget burn gate)';
    } else if (burnRate >= 1 && outageDurationMin >= 180) {
      alertStatus = 'TICKET (Low Urgency)';
      detectLatencyMin = 180;
      resetDelayLabel = '6h ticket window';
      alertNoiseRisk = 'Minimal (no 3 AM wake-up for slow leaks)';
    } else {
      alertStatus = 'QUIET (No Alert)';
      detectLatencyMin = 0;
      resetDelayLabel = 'Absorbed inside error budget';
      alertNoiseRisk = 'Minimal';
    }
  }

  const activeScenario = ICS_SCENARIOS[scenarioIdx] ?? ICS_SCENARIOS[0];
  const activeChoice =
    activeScenario.choices.find((c) => c.id === selectedChoiceId) ?? activeScenario.choices[0];

  const resetAll = () => {
    setSloPct(99.9);
    setMonthlyReqsM(100);
    setOutageErrorPct(1.44);
    setOutageDurationMin(60);
    setPolicy('multi-window-mwbr');
    setScenarioIdx(0);
    setSelectedChoiceId('ics');
  };

  return (
    <CustomLab
      title="SLO Burn-Rate Alerting & 3 AM Incident Command Simulator"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'burn-rate' ? 'active' : ''}`}
            onClick={() => setTab('burn-rate')}
          >
            <Flame size={13} /> 1. Error Budget &amp; Burn Rate
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'ics-postmortem' ? 'active' : ''}`}
            onClick={() => setTab('ics-postmortem')}
          >
            <Users size={13} /> 2. ICS &amp; Postmortem Triage
          </button>
          <button type="button" className="step-btn" onClick={resetAll}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {tab === 'burn-rate' ? (
          <>
            <div className="lab-grid-2">
              <div className="panel-box" data-slo-card>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  SLO Target &amp; Outage Injection
                </div>

                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.65rem' }}>
                  {[99.5, 99.9, 99.95, 99.99].map((val) => (
                    <button
                      key={val}
                      type="button"
                      className={`step-btn ${sloPct === val ? 'active' : ''}`}
                      onClick={() => setSloPct(val)}
                    >
                      {val}% SLO
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <label className="slider-control">
                    <span>
                      Monthly Traffic: <strong className="mono">{monthlyReqsM}M req/30d</strong>
                    </span>
                    <input
                      type="range"
                      min={10}
                      max={500}
                      step={10}
                      value={monthlyReqsM}
                      onChange={(e) => setMonthlyReqsM(Number(e.target.value))}
                    />
                  </label>

                  <label className="slider-control">
                    <span>
                      Injected Error Rate: <strong className="mono">{outageErrorPct.toFixed(2)}%</strong>
                    </span>
                    <input
                      type="range"
                      min={0.05}
                      max={10}
                      step={0.05}
                      value={outageErrorPct}
                      onChange={(e) => setOutageErrorPct(Number(e.target.value))}
                    />
                  </label>

                  <label className="slider-control">
                    <span>
                      Incident Duration: <strong className="mono">{outageDurationMin} min</strong>
                    </span>
                    <input
                      type="range"
                      min={2}
                      max={720}
                      step={2}
                      value={outageDurationMin}
                      onChange={(e) => setOutageDurationMin(Number(e.target.value))}
                    />
                  </label>
                </div>

                <div className="panel-box-title" style={{ marginTop: '0.75rem', textTransform: 'none' }}>
                  Alerting Rule Architecture
                </div>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={`step-btn ${policy === 'static-threshold' ? 'active' : ''}`}
                    onClick={() => setPolicy('static-threshold')}
                  >
                    Static &gt;0.5% Err
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${policy === 'single-window-1h' ? 'active' : ''}`}
                    onClick={() => setPolicy('single-window-1h')}
                  >
                    Single Window (1h)
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${policy === 'multi-window-mwbr' ? 'active' : ''}`}
                    onClick={() => setPolicy('multi-window-mwbr')}
                  >
                    Multi-Window (1h/5m + 6h/30m)
                  </button>
                </div>
              </div>

              <div className="panel-box" data-slo-card>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  30-Day Error Budget &amp; Burn Telemetry
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>30-Day Time Budget ({sloPct}%):</span>
                    <strong className="mono">{budgetMinutes.toFixed(2)} min</strong>
                  </div>
                  <div className="kv-row">
                    <span>30-Day Bad Request Budget:</span>
                    <strong className="mono">{budgetRequests.toLocaleString()} failed reqs</strong>
                  </div>
                  <div className="kv-row">
                    <span>Observed Burn Rate:</span>
                    <strong
                      className="mono"
                      style={{
                        color: burnRate >= 14.4 ? 'var(--danger)' : burnRate >= 6 ? 'var(--warn)' : 'var(--ok)',
                      }}
                    >
                      {burnRate.toFixed(1)}x ({burnRate >= 14.4 ? 'Exhausts 30d in <50h' : burnRate >= 1 ? 'Faster than sustainable' : 'Sustainable'})
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Budget Consumed This Incident:</span>
                    <strong className="mono">{budgetBurnedPct.toFixed(2)}%</strong>
                  </div>
                  <div className="kv-row">
                    <span>Remaining 30-Day Budget:</span>
                    <strong className="mono">{remainingBudgetPct.toFixed(2)}%</strong>
                  </div>
                  <div className="kv-row">
                    <span>Alert Decision:</span>
                    <strong className="mono">{alertStatus}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Detection / Reset Tail:</span>
                    <strong className="mono">
                      {detectLatencyMin > 0 ? `${detectLatencyMin}m detect` : 'No page'} · {resetDelayLabel}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Alert Fatigue Risk:</span>
                    <strong>{alertNoiseRisk}</strong>
                  </div>
                </div>

                {/* Budget bar */}
                <div style={{ marginTop: '0.7rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
                    <span>Monthly Error Budget Remaining</span>
                    <span className="mono">{remainingBudgetPct.toFixed(1)}%</span>
                  </div>
                  <div className="metric-track" style={{ height: 12 }}>
                    <div
                      className="metric-fill"
                      style={{
                        width: `${Math.max(2, remainingBudgetPct)}%`,
                        background:
                          remainingBudgetPct > 50
                            ? 'var(--ok)'
                            : remainingBudgetPct > 15
                            ? 'var(--warn)'
                            : 'var(--danger)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`lab-banner ${
                freezeDeploys
                  ? 'lab-banner--danger'
                  : alertStatus === 'NOISY FALSE PAGE' || alertStatus === 'PAGE (Urgent)'
                  ? 'lab-banner--warn'
                  : 'lab-banner--ok'
              }`}
              data-slo-card
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
                {freezeDeploys ? (
                  <AlertOctagon size={17} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                ) : alertStatus === 'NOISY FALSE PAGE' || alertStatus === 'PAGE (Urgent)' ? (
                  <BellRing size={17} style={{ color: 'var(--warn)', flexShrink: 0 }} />
                ) : (
                  <Activity size={17} style={{ color: 'var(--ok)', flexShrink: 0 }} />
                )}
                <span>
                  {freezeDeploys ? (
                    <>
                      <strong>Error Budget Exhausted (0% left):</strong> Error Budget Policy automatically freezes
                      non-reliability feature launches until reliability work restores positive headroom.
                    </>
                  ) : alertStatus === 'NOISY FALSE PAGE' ? (
                    <>
                      <strong>Alert Fatigue Trap:</strong> A brief {outageDurationMin}-minute spike consumed only{' '}
                      {budgetBurnedPct.toFixed(2)}% of your 30-day budget, yet a static threshold woke on-call!
                    </>
                  ) : alertStatus === 'PAGE (Urgent)' ? (
                    <>
                      <strong>Actionable Page Fired:</strong> At {burnRate.toFixed(1)}x burn rate, Multi-Window
                      alerting catches fast budget depletion in {detectLatencyMin} min and clears cleanly when the
                      short window ({burnRate >= 14.4 ? '5m' : '30m'}) recovers.
                    </>
                  ) : (
                    <>
                      <strong>Budget Healthy ({remainingBudgetPct.toFixed(1)}% remaining):</strong> On-call sleeps
                      undisturbed; ship features normally while tracking slow trends via tickets.
                    </>
                  )}
                </span>
              </div>
            </div>
          </>
        ) : (
          <>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              {ICS_SCENARIOS.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  className={`step-btn ${scenarioIdx === idx ? 'active' : ''}`}
                  onClick={() => {
                    setScenarioIdx(idx);
                    setSelectedChoiceId(sc.choices[1].id);
                  }}
                >
                  Scenario {idx + 1}: {idx === 0 ? '3 AM ICS Command' : 'Blameless Postmortem'}
                </button>
              ))}
            </div>

            <div className="panel-box" data-slo-card>
              <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                {activeScenario.title}
              </div>
              <p style={{ margin: '0 0 0.7rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                {activeScenario.symptom}
              </p>

              <div className="lab-grid-2">
                {activeScenario.choices.map((ch) => {
                  const isChosen = activeChoice.id === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      className={`check-option ${
                        isChosen ? (ch.isOptimal ? 'correct' : 'wrong') : ''
                      }`}
                      onClick={() => setSelectedChoiceId(ch.id)}
                    >
                      <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>{ch.label}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{ch.detail}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lab-grid-3" data-slo-card>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Simulated MTTR
                </div>
                <div
                  className="mono"
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: activeChoice.isOptimal ? 'var(--ok)' : 'var(--danger)',
                  }}
                >
                  {activeChoice.mttrMin} min
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Responder Cognitive Load
                </div>
                <div
                  className="mono"
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: activeChoice.cognitiveLoad === 'Low' ? 'var(--ok)' : 'var(--danger)',
                  }}
                >
                  {activeChoice.cognitiveLoad}
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Prevention Quality
                </div>
                <div
                  className="mono"
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: activeChoice.isOptimal ? 'var(--ok)' : 'var(--warn)',
                  }}
                >
                  {activeChoice.preventionQuality}
                </div>
              </div>
            </div>

            <div
              className={`lab-banner ${activeChoice.isOptimal ? 'lab-banner--ok' : 'lab-banner--danger'}`}
              data-slo-card
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
                <ShieldAlert
                  size={17}
                  style={{
                    color: activeChoice.isOptimal ? 'var(--ok)' : 'var(--danger)',
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                />
                <span>
                  <strong>Operational Outcome:</strong> {activeChoice.outcome}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
