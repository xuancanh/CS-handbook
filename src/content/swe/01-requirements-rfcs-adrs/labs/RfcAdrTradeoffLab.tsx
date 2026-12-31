import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CheckCircle2, FileText, GitCommitHorizontal, RotateCcw, ShieldAlert, Users } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type ScenarioId = 'ledger' | 'webhooks' | 'ratelimit';
type SpecRigor = 'prose' | 'furps' | 'invariants';
type GovernanceMode = 'ad_hoc' | 'consensus' | 'rfc_daci_adr';

interface ScenarioMeta {
  id: ScenarioId;
  title: string;
  vagueWish: string;
  furpsBudget: string;
  invariantRule: string;
  blastRadiusTeams: number;
  baseImplDays: number;
  lateDefectPostLaunch: string;
  caughtPreCode: string;
}

const SCENARIOS: Record<ScenarioId, ScenarioMeta> = {
  ledger: {
    id: 'ledger',
    title: 'Idempotent Payment Ledger',
    vagueWish: '"Support fast payment retries without charging customers twice."',
    furpsBudget: 'p99 <= 45ms, RPO = 0 (serializable ledger), 24h idempotency retention',
    invariantRule: 'State = Pending | Settled(txId) | Reversed(reason); sum(debits) == sum(credits)',
    blastRadiusTeams: 5,
    baseImplDays: 14,
    lateDefectPostLaunch:
      'Double-charge on client retry after 504 timeout; negative balance race; 3 teams blocked on schema rewrite.',
    caughtPreCode:
      'RFC rejected 2PC in favor of outbox + unique (merchant_id, idempotency_key); invariant forbids Settled -> Pending.',
  },
  webhooks: {
    id: 'webhooks',
    title: 'Multi-Tenant Webhook Dispatcher',
    vagueWish: '"Deliver tenant webhooks reliably and quickly even when endpoints fail."',
    furpsBudget: 'p95 <= 800ms first attempt, 72h exponential backoff, 10k events/s/tenant cap',
    invariantRule: 'Per-endpoint bounded queue + DLQ state; head-of-line tenant isolation invariant',
    blastRadiusTeams: 4,
    baseImplDays: 10,
    lateDefectPostLaunch:
      'One dead tenant endpoint starves global Kafka partition; unbounded retries amplify outage 12x.',
    caughtPreCode:
      'Non-goal declared: strict global ordering across event types; RFC mandates per-tenant virtual queues & circuit breaker.',
  },
  ratelimit: {
    id: 'ratelimit',
    title: 'Distributed Edge Rate Limiter',
    vagueWish: '"Block abusive API bursts accurately across all global PoPs."',
    furpsBudget: 'p99 overhead <= 2.5ms, fail-open under Redis partition, <= 3% burst overshoot',
    invariantRule: 'Monotonic token bucket state + explicit degraded FailOpen(budget) algebraic mode',
    blastRadiusTeams: 6,
    baseImplDays: 12,
    lateDefectPostLaunch:
      'Cross-region sync lock adds 85ms latency; Redis outage hard-fails 100% of checkout traffic.',
    caughtPreCode:
      'DACI Decider locked eventual local-token sync + ADR preserving why strict global consistency was rejected.',
  },
};

export function RfcAdrTradeoffLab() {
  const { reducedMotion } = useSlidePlayback();
  const [scenarioId, setScenarioId] = useState<ScenarioId>('ledger');
  const [specRigor, setSpecRigor] = useState<SpecRigor>('prose');
  const [govMode, setGovMode] = useState<GovernanceMode>('ad_hoc');
  const [blastRadiusEditable, setBlastRadiusEditable] = useState<boolean>(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const scenario = SCENARIOS[scenarioId];

  // Derived Boehm-style rework economics + decision latency model
  const ambiguityRate =
    specRigor === 'prose' ? 0.68 : specRigor === 'furps' ? 0.34 : 0.09;
  const alignmentLoss =
    govMode === 'ad_hoc' ? 0.55 : govMode === 'consensus' ? 0.25 : 0.06;

  // Discovery phase cost multiplier: req/RFC (~1x), coding (~10x), prod (~100x)
  const preCodeReviewDays =
    (specRigor === 'prose' ? 0.5 : specRigor === 'furps' ? 1.5 : 2.5) +
    (govMode === 'ad_hoc' ? 0 : govMode === 'consensus' ? 9 : 2.5);

  const reworkMultiplier =
    specRigor === 'prose' && govMode === 'ad_hoc'
      ? 42
      : specRigor === 'prose'
      ? 18
      : specRigor === 'furps' && govMode === 'ad_hoc'
      ? 14
      : specRigor === 'furps'
      ? 6.5
      : govMode === 'rfc_daci_adr'
      ? 1.4
      : 2.8;

  const expectedReworkDays = Math.round(
    scenario.baseImplDays * (ambiguityRate + alignmentLoss) * (reworkMultiplier / 8)
  );
  const totalDeliveryDays = Math.round(
    preCodeReviewDays + scenario.baseImplDays + expectedReworkDays
  );

  const decisionClarityScore =
    govMode === 'ad_hoc' ? 28 : govMode === 'consensus' ? 54 : 96;
  const rollbackSafetyScore =
    (specRigor === 'invariants' ? 48 : specRigor === 'furps' ? 26 : 8) +
    (govMode === 'rfc_daci_adr' ? 48 : govMode === 'consensus' ? 22 : 6);

  const statusTone =
    specRigor === 'invariants' && govMode === 'rfc_daci_adr'
      ? 'var(--ok)'
      : specRigor === 'prose' || govMode === 'ad_hoc'
      ? 'var(--danger)'
      : 'var(--warn)';

  useEffect(() => {
    if (reducedMotion || !cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0.72, y: 4 },
      { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', overwrite: 'auto' }
    );
  }, [scenarioId, specRigor, govMode, reducedMotion]);

  const handleReset = () => {
    setScenarioId('ledger');
    setSpecRigor('prose');
    setGovMode('ad_hoc');
    setBlastRadiusEditable(false);
  };

  return (
    <CustomLab
      title="Pre-Code Alignment, Invariant Rigor & Rework Cost Simulator"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={handleReset}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {/* Scenario & Controls Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '0.75rem',
          }}
        >
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">1. Engineering Initiative</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {(Object.keys(SCENARIOS) as ScenarioId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`step-btn ${scenarioId === id ? 'active' : ''}`}
                  style={{ justifyContent: 'flex-start', textAlign: 'left' }}
                  onClick={() => setScenarioId(id)}
                >
                  <FileText size={13} />
                  <span>{SCENARIOS[id].title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">2. Specification Rigor</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <button
                type="button"
                className={`step-btn ${specRigor === 'prose' ? 'danger-active' : ''}`}
                style={{ justifyContent: 'flex-start' }}
                onClick={() => setSpecRigor('prose')}
              >
                Vague Prose Wish (0 invariants)
              </button>
              <button
                type="button"
                className={`step-btn ${specRigor === 'furps' ? 'active' : ''}`}
                style={{ justifyContent: 'flex-start' }}
                onClick={() => setSpecRigor('furps')}
              >
                FURPS+ Quality Budgets (p99/RPO)
              </button>
              <button
                type="button"
                className={`step-btn ${specRigor === 'invariants' ? 'primary' : ''}`}
                style={{ justifyContent: 'flex-start' }}
                onClick={() => setSpecRigor('invariants')}
              >
                State Machine + Illegal States Forbidden
              </button>
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">3. Decision-Right &amp; Doc Gate</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <button
                type="button"
                className={`step-btn ${govMode === 'ad_hoc' ? 'danger-active' : ''}`}
                style={{ justifyContent: 'flex-start' }}
                onClick={() => setGovMode('ad_hoc')}
              >
                Ad-Hoc Slack + Jump to Code
              </button>
              <button
                type="button"
                className={`step-btn ${govMode === 'consensus' ? 'active' : ''}`}
                style={{ justifyContent: 'flex-start' }}
                onClick={() => setGovMode('consensus')}
              >
                Committee Consensus (No Single Decider)
              </button>
              <button
                type="button"
                className={`step-btn ${govMode === 'rfc_daci_adr' ? 'primary' : ''}`}
                style={{ justifyContent: 'flex-start' }}
                onClick={() => setGovMode('rfc_daci_adr')}
              >
                RFC (Non-Goals) + DACI + ADR
              </button>
            </div>
          </div>
        </div>

        {/* Live Artifact + Cost Model Output */}
        <div
          ref={cardRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '0.75rem',
          }}
        >
          {/* Left: Generated Contract & Governance State */}
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Active Specification Artifact</span>
              <span className="mono" style={{ color: statusTone, textTransform: 'none' }}>
                {specRigor === 'invariants' && govMode === 'rfc_daci_adr'
                  ? 'ALIGNED PRE-CODE'
                  : specRigor === 'prose' || govMode === 'ad_hoc'
                  ? 'HIGH REWORK RISK'
                  : 'PARTIAL ALIGNMENT'}
              </span>
            </div>

            <div className="kv-list" style={{ gap: '0.5rem' }}>
              <div>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', fontWeight: 650 }}>
                  Current Contract Surface
                </div>
                <div
                  className="mono"
                  style={{
                    fontSize: '0.76rem',
                    padding: '0.45rem 0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-code)',
                    border: '1px solid var(--border)',
                    marginTop: '0.2rem',
                    color: 'var(--text)',
                  }}
                >
                  {specRigor === 'prose' && scenario.vagueWish}
                  {specRigor === 'furps' && `${scenario.vagueWish} | ${scenario.furpsBudget}`}
                  {specRigor === 'invariants' && `${scenario.furpsBudget} | ${scenario.invariantRule}`}
                </div>
              </div>

              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Blast Radius</span>
                <span className="mono" style={{ fontWeight: 700 }}>
                  {scenario.blastRadiusTeams} downstream teams
                </span>
              </div>

              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Decision Owner (DACI)</span>
                <span
                  className="mono"
                  style={{
                    color: govMode === 'rfc_daci_adr' ? 'var(--ok)' : 'var(--warn)',
                    fontWeight: 700,
                  }}
                >
                  {govMode === 'ad_hoc'
                    ? 'Unassigned (implicit coder)'
                    : govMode === 'consensus'
                    ? 'Veto stalemate (5 approvers)'
                    : 'Single Decider + ADR #014'}
                </span>
              </div>

              <div
                style={{
                  marginTop: '0.2rem',
                  padding: '0.55rem 0.65rem',
                  borderRadius: 'var(--radius-sm)',
                  background:
                    specRigor === 'invariants' && govMode === 'rfc_daci_adr'
                      ? 'var(--ok-soft)'
                      : 'var(--danger-soft)',
                  border: `1px solid ${
                    specRigor === 'invariants' && govMode === 'rfc_daci_adr'
                      ? 'var(--ok-border)'
                      : 'var(--danger-border)'
                  }`,
                  fontSize: '0.78rem',
                  lineHeight: 1.45,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 700 }}>
                  {specRigor === 'invariants' && govMode === 'rfc_daci_adr' ? (
                    <>
                      <CheckCircle2 size={14} color="var(--ok)" />
                      <span style={{ color: 'var(--ok)' }}>Pre-Code Defect Intercepted</span>
                    </>
                  ) : (
                    <>
                      <ShieldAlert size={14} color="var(--danger)" />
                      <span style={{ color: 'var(--danger)' }}>Predicted Post-Launch Failure</span>
                    </>
                  )}
                </div>
                <div style={{ marginTop: '0.25rem', color: 'var(--text-secondary)' }}>
                  {specRigor === 'invariants' && govMode === 'rfc_daci_adr'
                    ? scenario.caughtPreCode
                    : scenario.lateDefectPostLaunch}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Economics & Timeline Breakdown */}
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Rework Economics &amp; Alignment Telemetry</span>
              <button
                type="button"
                className="step-btn"
                style={{ padding: '0.1rem 0.45rem', fontSize: '0.7rem' }}
                onClick={() => setBlastRadiusEditable((v) => !v)}
              >
                <Users size={11} /> {blastRadiusEditable ? 'Hide' : 'Show'} Phase Bars
              </button>
            </div>

            <div className="kv-list" style={{ gap: '0.55rem' }}>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Pre-code RFC + Spec Time</span>
                <strong className="mono">{preCodeReviewDays.toFixed(1)} eng-days</strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Core Implementation</span>
                <strong className="mono">{scenario.baseImplDays} eng-days</strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Defect Cost Amplification</span>
                <strong className="mono" style={{ color: statusTone }}>
                  {reworkMultiplier.toFixed(1)}x baseline
                </strong>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Expected Post-Code Rework</span>
                <strong className="mono" style={{ color: statusTone }}>
                  +{expectedReworkDays} eng-days
                </strong>
              </div>
              <div
                className="kv-row"
                style={{
                  borderTop: '1px solid var(--border)',
                  paddingTop: '0.4rem',
                  fontSize: '0.88rem',
                }}
              >
                <span style={{ fontWeight: 700 }}>Total Calendar + Rework Cost</span>
                <strong className="mono" style={{ color: statusTone }}>
                  {totalDeliveryDays} eng-days
                </strong>
              </div>

              {/* Progress / Clarity Meters */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.15rem' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Decision Clarity (DACI/RAPID)</span>
                    <span className="mono" style={{ fontWeight: 700 }}>{decisionClarityScore}%</span>
                  </div>
                  <div style={{ height: 8, borderRadius: 4, background: 'var(--bg-subtle)', overflow: 'hidden', marginTop: 3 }}>
                    <div
                      style={{
                        width: `${decisionClarityScore}%`,
                        height: '100%',
                        background: decisionClarityScore > 80 ? 'var(--ok)' : 'var(--warn)',
                        transition: reducedMotion ? 'none' : 'width 0.25s ease',
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Irreversible Rationale &amp; Invariant Coverage</span>
                    <span className="mono" style={{ fontWeight: 700 }}>{rollbackSafetyScore}%</span>
                  </div>
                  <div style={{ height: 8, borderRadius: 4, background: 'var(--bg-subtle)', overflow: 'hidden', marginTop: 3 }}>
                    <div
                      style={{
                        width: `${rollbackSafetyScore}%`,
                        height: '100%',
                        background: rollbackSafetyScore > 80 ? 'var(--accent)' : 'var(--danger)',
                        transition: reducedMotion ? 'none' : 'width 0.25s ease',
                      }}
                    />
                  </div>
                </div>
              </div>

              {blastRadiusEditable && (
                <div
                  style={{
                    marginTop: '0.2rem',
                    padding: '0.45rem 0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                    fontSize: '0.74rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                  }}
                >
                  <GitCommitHorizontal size={14} color="var(--accent)" />
                  <span>
                    Phase split: {Math.round((preCodeReviewDays / totalDeliveryDays) * 100)}% Spec/RFC ·{' '}
                    {Math.round((scenario.baseImplDays / totalDeliveryDays) * 100)}% Build ·{' '}
                    {Math.round((expectedReworkDays / totalDeliveryDays) * 100)}% Rework
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
