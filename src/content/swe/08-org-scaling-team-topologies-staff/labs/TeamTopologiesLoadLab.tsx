import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Compass, Layers, Network, RotateCcw, Route, Users } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'topology-load' | 'staff-paved-road';
type OrgTopologyMode = 'functional-silos' | 'unbounded-microservices' | 'team-topologies';

interface StaffCase {
  id: string;
  title: string;
  context: string;
  options: {
    id: string;
    archetype: string;
    intervention: string;
    adoptionPct: number;
    cognitiveRelief: string;
    frictionRisk: 'Low' | 'Moderate' | 'Severe';
    outcome: string;
    isOptimal: boolean;
  }[];
}

const STAFF_CASES: StaffCase[] = [
  {
    id: 'auth-sprawl',
    title: 'Case 1: 4 Product Squads Built Incompatible Auth & Telemetry Stacks',
    context:
      'As headcount grew from 40 to 180 engineers, four stream squads rolled custom JWT/observability middleware. Compliance wants uniform audit logs without grinding product launches to a halt.',
    options: [
      {
        id: 'arb-mandate',
        archetype: 'Ivory-Tower ARB Mandate',
        intervention: 'Create an Architecture Review Board requiring 2-week manual approval before any PR merges',
        adoptionPct: 42,
        cognitiveRelief: 'Negative (+Extraneous Load)',
        frictionRisk: 'Severe',
        outcome:
          'Teams view the ARB as a bottleneck, invent workarounds ("temporary" bypass flags), and slip release dates by 3 weeks while resentment spikes.',
        isOptimal: false,
      },
      {
        id: 'architect-paved-road',
        archetype: 'Architect + Platform Paved Road',
        intervention: 'Pair via Collaboration mode for 3 weeks to ship a Golden Path SDK/template (X-as-a-Service) with built-in OTel + auth, keeping an explicit escape hatch',
        adoptionPct: 91,
        cognitiveRelief: 'High (-Extraneous Load)',
        frictionRisk: 'Low',
        outcome:
          'Teams migrate voluntarily because the Golden Path cuts new-service setup from 9 days to 20 minutes. Platform tracks adoption & NPS without coercive gates.',
        isOptimal: true,
      },
    ],
  },
  {
    id: 'checkout-bottleneck',
    title: 'Case 2: Existential Q4 Latency & Cross-Team Coupling Crisis',
    context:
      'Checkout spans 3 squads with tangled shared tables, failing every load test 6 weeks before peak season. No single squad owns the end-to-end transaction boundary.',
    options: [
      {
        id: 'hero-solo',
        archetype: 'Heroic Solo Rewrite',
        intervention: 'Staff engineer locks themselves in a branch for 4 weeks to rewrite checkout solo',
        adoptionPct: 28,
        cognitiveRelief: 'Low (Bus Factor = 1)',
        frictionRisk: 'Severe',
        outcome:
          'Massive unreviewed diff diverges from main, squads cannot operate the new code at 3 AM, and organizational ownership remains broken.',
        isOptimal: false,
      },
      {
        id: 'solver-facilitating',
        archetype: 'Solver + Enabling Mode',
        intervention: 'Act as Solver to isolate the boundary + run short Facilitating/Collaboration sessions so the 3 squads co-own clean Stream-Aligned contracts',
        adoptionPct: 88,
        cognitiveRelief: 'High (Shared Ownership)',
        frictionRisk: 'Low',
        outcome:
          'Clear API boundary decouples releases, p99 latency drops inside SLO, and each Stream-Aligned team owns its slice long-term.',
        isOptimal: true,
      },
    ],
  },
];

export function TeamTopologiesLoadLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('topology-load');

  // Tab 1: Org Scaling & Cognitive Load state
  const [orgSize, setOrgSize] = useState<number>(120);
  const [topology, setTopology] = useState<OrgTopologyMode>('team-topologies');
  const [pavedRoadPct, setPavedRoadPct] = useState<number>(75);
  const [teamSize, setTeamSize] = useState<number>(7);

  // Tab 2: Staff Archetype & Paved Road state
  const [caseIdx, setCaseIdx] = useState<number>(0);
  const [selectedOptId, setSelectedOptId] = useState<string>('architect-paved-road');

  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-org-card]',
        { opacity: 0.78, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.04, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [tab, orgSize, topology, pavedRoadPct, teamSize, caseIdx, selectedOptId, reducedMotion]);

  // Socio-technical math
  const numTeams = Math.max(1, Math.round(orgSize / teamSize));
  const rawPeopleLinks = Math.round((orgSize * (orgSize - 1)) / 2);
  const teamToTeamLinks = Math.round((numTeams * (numTeams - 1)) / 2);

  // Cognitive Load Model (0..100+ capacity units, >100 = cognitive overload)
  const intrinsicLoad = 32; // Core business domain complexity
  const baseExtraneous =
    topology === 'functional-silos'
      ? 48
      : topology === 'unbounded-microservices'
      ? 62
      : 28;
  const extraneousLoad = Math.max(
    10,
    Math.round(baseExtraneous * (1 - (pavedRoadPct / 100) * 0.58) + (teamSize > 9 ? (teamSize - 9) * 4 : 0))
  );

  const syncTaxPct =
    topology === 'functional-silos'
      ? Math.min(68, Math.round(28 + Math.log2(orgSize) * 4.5))
      : topology === 'unbounded-microservices'
      ? Math.min(72, Math.round(24 + Math.log2(orgSize) * 5.2))
      : Math.min(35, Math.round(10 + Math.log2(orgSize) * 2.1 - (pavedRoadPct / 100) * 6));

  const totalLoad = intrinsicLoad + extraneousLoad + Math.round(syncTaxPct * 0.45);
  const germaneCapacity = Math.max(0, 100 - totalLoad);
  const leadTimeDays =
    topology === 'functional-silos'
      ? (14 + orgSize * 0.035).toFixed(1)
      : topology === 'unbounded-microservices'
      ? (9 + orgSize * 0.025 - (pavedRoadPct / 100) * 3).toFixed(1)
      : Math.max(1.2, 4.5 - (pavedRoadPct / 100) * 2.8 + orgSize * 0.004).toFixed(1);

  const activeCase = STAFF_CASES[caseIdx] ?? STAFF_CASES[0];
  const activeOpt =
    activeCase.options.find((o) => o.id === selectedOptId) ?? activeCase.options[0];

  const resetAll = () => {
    setOrgSize(120);
    setTopology('team-topologies');
    setPavedRoadPct(75);
    setTeamSize(7);
    setCaseIdx(0);
    setSelectedOptId('architect-paved-road');
  };

  return (
    <CustomLab
      title="Org Scaling, Team Topologies & Cognitive Load Simulator"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'topology-load' ? 'active' : ''}`}
            onClick={() => setTab('topology-load')}
          >
            <Network size={13} /> 1. Scaling &amp; Cognitive Load
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'staff-paved-road' ? 'active' : ''}`}
            onClick={() => setTab('staff-paved-road')}
          >
            <Compass size={13} /> 2. Paved Roads &amp; Staff Archetypes
          </button>
          <button type="button" className="step-btn" onClick={resetAll}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {tab === 'topology-load' ? (
          <>
            <div className="lab-grid-2">
              <div className="panel-box" data-org-card>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Organization Geometry &amp; Platform Investment
                </div>

                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.65rem' }}>
                  <button
                    type="button"
                    className={`step-btn ${topology === 'functional-silos' ? 'active' : ''}`}
                    onClick={() => setTopology('functional-silos')}
                  >
                    Functional Silos (FE/BE/QA/Ops)
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${topology === 'unbounded-microservices' ? 'active' : ''}`}
                    onClick={() => setTopology('unbounded-microservices')}
                  >
                    Unbounded &ldquo;You Build It, All Toil&rdquo;
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${topology === 'team-topologies' ? 'active' : ''}`}
                    onClick={() => setTopology('team-topologies')}
                  >
                    Team Topologies (Stream + Platform)
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <label className="slider-control">
                    <span>
                      Engineering Org Size: <strong className="mono">{orgSize} engineers</strong>
                    </span>
                    <input
                      type="range"
                      min={10}
                      max={1000}
                      step={10}
                      value={orgSize}
                      onChange={(e) => setOrgSize(Number(e.target.value))}
                    />
                  </label>

                  <label className="slider-control">
                    <span>
                      Average Team Size (Two-Pizza / Dunbar): <strong className="mono">{teamSize} people</strong>
                    </span>
                    <input
                      type="range"
                      min={4}
                      max={14}
                      step={1}
                      value={teamSize}
                      onChange={(e) => setTeamSize(Number(e.target.value))}
                    />
                  </label>

                  <label className="slider-control">
                    <span>
                      Platform Golden Path / X-as-a-Service Coverage: <strong className="mono">{pavedRoadPct}%</strong>
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={pavedRoadPct}
                      onChange={(e) => setPavedRoadPct(Number(e.target.value))}
                    />
                  </label>
                </div>
              </div>

              <div className="panel-box" data-org-card>
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Communication Graph &amp; Cognitive Load Telemetry
                </div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Unstructured N(N-1)/2 Links:</span>
                    <strong className="mono">{rawPeopleLinks.toLocaleString()} links</strong>
                  </div>
                  <div className="kv-row">
                    <span>Teams ({numTeams} teams) Inter-Team Links:</span>
                    <strong className="mono">{teamToTeamLinks.toLocaleString()} edges</strong>
                  </div>
                  <div className="kv-row">
                    <span>Intrinsic Domain Load:</span>
                    <strong className="mono">{intrinsicLoad} pts</strong>
                  </div>
                  <div className="kv-row">
                    <span>Extraneous Infra / Toil Load:</span>
                    <strong
                      className="mono"
                      style={{ color: extraneousLoad > 40 ? 'var(--danger)' : 'var(--ok)' }}
                    >
                      {extraneousLoad} pts
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Cross-Team Handoff / Sync Tax:</span>
                    <strong className="mono">{syncTaxPct}% of week</strong>
                  </div>
                  <div className="kv-row">
                    <span>Remaining Germane (Innovation) Capacity:</span>
                    <strong
                      className="mono"
                      style={{
                        color: germaneCapacity >= 25 ? 'var(--ok)' : germaneCapacity > 10 ? 'var(--warn)' : 'var(--danger)',
                      }}
                    >
                      {germaneCapacity} pts
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Expected Feature Lead Time:</span>
                    <strong className="mono">{leadTimeDays} days</strong>
                  </div>
                </div>

                {/* Stacked Load Bar */}
                <div style={{ marginTop: '0.7rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', marginBottom: '0.25rem' }}>
                    <span>Team Cognitive Capacity (100% Cap)</span>
                    <span className="mono">{totalLoad} / 100 used</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      height: 14,
                      borderRadius: 999,
                      overflow: 'hidden',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div
                      style={{ width: `${Math.min(100, intrinsicLoad)}%`, background: 'var(--accent)' }}
                      title={`Intrinsic: ${intrinsicLoad}`}
                    />
                    <div
                      style={{ width: `${Math.min(100 - intrinsicLoad, extraneousLoad)}%`, background: 'var(--danger)' }}
                      title={`Extraneous: ${extraneousLoad}`}
                    />
                    <div
                      style={{
                        width: `${Math.max(0, Math.min(100 - intrinsicLoad - extraneousLoad, germaneCapacity))}%`,
                        background: 'var(--ok)',
                      }}
                      title={`Germane: ${germaneCapacity}`}
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '0.85rem', fontSize: '0.72rem', marginTop: '0.3rem', color: 'var(--text-muted)' }}>
                    <span>Blue: Intrinsic</span>
                    <span>Red: Extraneous</span>
                    <span>Green: Germane Free Headroom</span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`lab-banner ${
                totalLoad > 92 ? 'lab-banner--danger' : totalLoad > 78 ? 'lab-banner--warn' : 'lab-banner--ok'
              }`}
              data-org-card
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
                <Layers size={17} style={{ flexShrink: 0 }} />
                <span>
                  {totalLoad > 92 ? (
                    <>
                      <strong>Cognitive Overload ({totalLoad} pts):</strong> Extraneous infra toil and cross-team handoffs
                      crowd out Germane architectural thinking. Deploy Stream-Aligned boundaries + Platform X-as-a-Service!
                    </>
                  ) : topology === 'functional-silos' ? (
                    <>
                      <strong>Conway Handoff Bottleneck:</strong> Every user-facing feature queues across FE → BE → QA → Ops
                      tickets, inflating lead time to {leadTimeDays} days despite individual team busyness.
                    </>
                  ) : (
                    <>
                      <strong>High-Flow Socio-Technical Architecture:</strong> Platform Golden Paths ({pavedRoadPct}%)
                      suppress extraneous toil so Stream-Aligned squads retain {germaneCapacity} pts of Germane capacity.
                    </>
                  )}
                </span>
              </div>
            </div>
          </>
        ) : (
          <>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              {STAFF_CASES.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  className={`step-btn ${caseIdx === idx ? 'active' : ''}`}
                  onClick={() => {
                    setCaseIdx(idx);
                    setSelectedOptId(c.options[1].id);
                  }}
                >
                  <Users size={13} /> {idx === 0 ? 'Case 1: Golden Path vs. ARB' : 'Case 2: Solver + Enabling'}
                </button>
              ))}
            </div>

            <div className="panel-box" data-org-card>
              <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                {activeCase.title}
              </div>
              <p style={{ margin: '0 0 0.7rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                {activeCase.context}
              </p>
              <div className="lab-grid-2">
                {activeCase.options.map((opt) => {
                  const chosen = activeOpt.id === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`check-option ${chosen ? (opt.isOptimal ? 'correct' : 'wrong') : ''}`}
                      onClick={() => setSelectedOptId(opt.id)}
                    >
                      <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>{opt.archetype}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{opt.intervention}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lab-grid-3" data-org-card>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Voluntary Adoption
                </div>
                <div
                  className="mono"
                  style={{ fontSize: '1.25rem', fontWeight: 700, color: activeOpt.isOptimal ? 'var(--ok)' : 'var(--danger)' }}
                >
                  {activeOpt.adoptionPct}%
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Cognitive Load Impact
                </div>
                <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                  {activeOpt.cognitiveRelief}
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Org Friction Risk
                </div>
                <div
                  className="mono"
                  style={{ fontSize: '1.15rem', fontWeight: 700, color: activeOpt.isOptimal ? 'var(--ok)' : 'var(--danger)' }}
                >
                  {activeOpt.frictionRisk}
                </div>
              </div>
            </div>

            <div
              className={`lab-banner ${activeOpt.isOptimal ? 'lab-banner--ok' : 'lab-banner--danger'}`}
              data-org-card
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem' }}>
                <Route size={17} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  <strong>Staff Outcome:</strong> {activeOpt.outcome}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
