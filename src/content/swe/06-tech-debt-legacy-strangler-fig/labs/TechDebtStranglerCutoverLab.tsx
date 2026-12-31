import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Flame, ArrowRightLeft, Wand2, RotateCcw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'hotspots' | 'strangler' | 'codemod';

interface HotspotModule {
  id: string;
  name: string;
  churnPerQuarter: number;
  couplingTaxHours: number;
  refactorHours: number;
}

const HOTSPOTS: HotspotModule[] = [
  { id: 'checkout', name: 'checkout/pricing_engine.py', churnPerQuarter: 38, couplingTaxHours: 2.0, refactorHours: 24 },
  { id: 'auth', name: 'auth/session_bridge.py', churnPerQuarter: 22, couplingTaxHours: 1.5, refactorHours: 16 },
  { id: 'reports', name: 'legacy/pdf_export_2018.py', churnPerQuarter: 2, couplingTaxHours: 3.5, refactorHours: 32 },
  { id: 'billing', name: 'billing/invoice_sync.py', churnPerQuarter: 14, couplingTaxHours: 1.2, refactorHours: 16 },
];

const CUTOVER_STAGES = [
  { id: 0, label: '0% (Legacy Only)', canaryPct: 0, shadow: false, deleted: false, opsBurden: 1.0, note: 'All traffic hits legacy monolith. Zero parity confidence yet.' },
  { id: 1, label: 'Shadow Mirror', canaryPct: 0, shadow: true, deleted: false, opsBurden: 1.35, note: 'Edge router forks async shadow reads to Strangler v2; diffs logged without affecting users.' },
  { id: 2, label: 'Canary 10%', canaryPct: 10, shadow: true, deleted: false, opsBurden: 1.65, note: '10% live writes/reads routed to v2; dual-write CDC keeps legacy DB consistent for rollback.' },
  { id: 3, label: '90% Stuck (Danger!)', canaryPct: 90, shadow: false, deleted: false, opsBurden: 2.15, note: '90% migrated, 10% weird enterprise tenants remain. Team maintains TWO systems, TWO on-calls, TWO DBs!' },
  { id: 4, label: '100% + Deleted', canaryPct: 100, shadow: false, deleted: true, opsBurden: 0.72, note: 'Last 10% migrated, legacy routes deleted, dual-write cron removed. Ops burden drops below 1.0x!' },
];

export function TechDebtStranglerCutoverLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('strangler');
  const panelRef = useRef<HTMLDivElement>(null);

  // Tab 1: Hotspot ROI
  const [selectedIds, setSelectedIds] = useState<string[]>(['checkout', 'auth']);
  const budgetHours = 40;

  // Tab 2: Strangler Cutover & Last 10%
  const [stageIdx, setStageIdx] = useState(1);
  const [quirkInjected, setQuirkInjected] = useState(true);

  // Tab 3: Regex vs AST Codemod
  const [codemodMode, setCodemodMode] = useState<'regex' | 'ast'>('ast');

  useEffect(() => {
    if (reducedMotion || !panelRef.current) return;
    gsap.fromTo(
      panelRef.current,
      { opacity: 0.72, y: 6 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
    );
  }, [tab, stageIdx, codemodMode, reducedMotion]);

  const roiSummary = useMemo(() => {
    let spent = 0;
    let quarterlyTaxSaved = 0;
    for (const m of HOTSPOTS) {
      if (selectedIds.includes(m.id)) {
        spent += m.refactorHours;
        quarterlyTaxSaved += m.churnPerQuarter * m.couplingTaxHours * 0.65; // 65% tax reduction
      }
    }
    const yearlySaved = quarterlyTaxSaved * 4;
    return {
      spent,
      overBudget: spent > budgetHours,
      quarterlyTaxSaved: Number(quarterlyTaxSaved.toFixed(1)),
      yearlySaved: Number(yearlySaved.toFixed(1)),
      netRoiYear1: Number((yearlySaved - spent).toFixed(1)),
    };
  }, [selectedIds]);

  const toggleHotspot = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const currentStage = CUTOVER_STAGES[stageIdx] ?? CUTOVER_STAGES[0];
  const shadowParityPass = !quirkInjected;

  const codemodCases = useMemo(() => {
    return [
      {
        label: '1. Standard Call',
        input: 'charge(user_id, amount)',
        regexOut: 'charge_v2(user_id, amount)',
        astOut: 'charge_v2(user_id, amount, idempotency_key=new_key())',
        regexBug: false,
      },
      {
        label: '2. Comment Mention',
        input: '# TODO: old charge(u, amt) was slow',
        regexOut: '# TODO: old charge_v2(u, amt) was slow',
        astOut: '# TODO: old charge(u, amt) was slow  (preserved!)',
        regexBug: true,
      },
      {
        label: '3. Nested Call Args',
        input: 'charge(get_id(ctx), calc(a, b))',
        regexOut: 'charge_v2(get_id(ctx), calc_broken)',
        astOut: 'charge_v2(get_id(ctx), calc(a, b), idempotency_key=new_key())',
        regexBug: true,
      },
      {
        label: '4. Local Shadowed Method',
        input: 'mock.charge(x, y)',
        regexOut: 'mock.charge_v2(x, y)  // broke unrelated mock!',
        astOut: 'mock.charge(x, y)  (not imported symbol, skipped)',
        regexBug: true,
      },
    ];
  }, []);

  const handleReset = () => {
    setSelectedIds(['checkout', 'auth']);
    setStageIdx(1);
    setQuirkInjected(true);
    setCodemodMode('ast');
  };

  return (
    <CustomLab
      title="Tech Debt Economics, Strangler Fig & AST Codemod Lab"
      badge="Modernization Console"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'hotspots' ? 'active' : ''}`}
            onClick={() => setTab('hotspots')}
          >
            <Flame size={13} /> Hotspot ROI
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'strangler' ? 'active' : ''}`}
            onClick={() => setTab('strangler')}
          >
            <ArrowRightLeft size={13} /> Strangler Cutover
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'codemod' ? 'active' : ''}`}
            onClick={() => setTab('codemod')}
          >
            <Wand2 size={13} /> AST Codemod
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={panelRef}>
        {tab === 'hotspots' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={`lab-banner ${roiSummary.overBudget ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
              <div style={{ fontSize: '0.84rem' }}>
                <strong>Sprint Refactor Budget ({roiSummary.spent}h / {budgetHours}h):</strong>{' '}
                Saves <strong>{roiSummary.quarterlyTaxSaved} eng-hrs/quarter</strong> ({roiSummary.yearlySaved} hrs/yr) ·{' '}
                Year-1 Net ROI: <strong>{roiSummary.netRoiYear1 >= 0 ? `+${roiSummary.netRoiYear1}` : roiSummary.netRoiYear1} hrs</strong>.
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Select Modules to Refactor (Churn × Coupling = Interest Rate)</div>
              <div className="kv-list">
                {HOTSPOTS.map((m) => {
                  const picked = selectedIds.includes(m.id);
                  const quarterlyTax = Math.round(m.churnPerQuarter * m.couplingTaxHours);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => toggleHotspot(m.id)}
                      className="kv-row"
                      style={{
                        textAlign: 'left',
                        padding: '0.5rem 0.7rem',
                        borderRadius: 'var(--radius-sm)',
                        border: `1px solid ${picked ? 'var(--accent)' : 'var(--border)'}`,
                        background: picked ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                        color: 'var(--text)',
                        cursor: 'pointer',
                      }}
                    >
                      <span>
                        <strong className="mono">{m.name}</strong>{' '}
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.77rem' }}>
                          ({m.churnPerQuarter} commits/qtr × {m.couplingTaxHours}h tax = {quarterlyTax}h/qtr interest)
                        </span>
                      </span>
                      <span className="mono" style={{ fontWeight: 700 }}>
                        Cost: {m.refactorHours}h {picked ? '✓' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {tab === 'strangler' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="step-pills">
              {CUTOVER_STAGES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  className={`step-pill ${stageIdx === st.id ? 'active' : ''}`}
                  onClick={() => setStageIdx(st.id)}
                >
                  {st.label}
                </button>
              ))}
            </div>

            <div
              className={`lab-banner ${
                currentStage.opsBurden >= 2.0 || (currentStage.canaryPct > 0 && !shadowParityPass)
                  ? 'lab-banner--danger'
                  : currentStage.deleted
                  ? 'lab-banner--ok'
                  : 'lab-banner--warn'
              }`}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
                {currentStage.opsBurden >= 2.0 ? (
                  <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                ) : (
                  <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
                )}
                <span>
                  <strong>{currentStage.label}:</strong> {currentStage.note}
                </span>
              </div>
              <button
                type="button"
                className={`step-btn ${quirkInjected ? 'danger-active' : ''}`}
                onClick={() => setQuirkInjected((v) => !v)}
              >
                {quirkInjected ? 'Legacy Quirk Active (Half-Up Rounding)' : 'Parity Fixed'}
              </button>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Operational Burden Multiplier</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Live Traffic on Strangler v2</span>
                    <strong className="mono">{currentStage.canaryPct}%</strong>
                  </div>
                  <div className="kv-row">
                    <span>Shadow Traffic Mirroring</span>
                    <strong className="mono">{currentStage.shadow ? 'ACTIVE (100%)' : 'OFF'}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Legacy Code &amp; Cron Deleted</span>
                    <strong className="mono">{currentStage.deleted ? 'YES' : 'NO (maintained)'}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Total Ops &amp; On-Call Burden</span>
                    <strong
                      className="mono"
                      style={{
                        color:
                          currentStage.opsBurden >= 2.0
                            ? 'var(--danger)'
                            : currentStage.opsBurden < 1.0
                            ? 'var(--ok)'
                            : 'var(--warn)',
                      }}
                    >
                      {currentStage.opsBurden.toFixed(2)}× baseline
                    </strong>
                  </div>
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Shadow-Traffic Semantic Diff</div>
                <div className="kv-list mono" style={{ fontSize: '0.78rem' }}>
                  <div>Legacy v1 response: {`{"total_cents": 1005, "tax": 81}`}</div>
                  <div>
                    Strangler v2 response:{' '}
                    {quirkInjected
                      ? `{"total_cents": 1005, "tax": 80}  // MISMATCH!`
                      : `{"total_cents": 1005, "tax": 81}  // PARITY OK`}
                  </div>
                  <div style={{ color: quirkInjected ? 'var(--danger)' : 'var(--ok)', fontWeight: 700, marginTop: '0.2rem' }}>
                    {quirkInjected
                      ? 'BLOCKED AT SHADOW GATE: Downstream invoicing expects v1 half-up rounding!'
                      : 'GATE PASSED: Safe to advance progressive cutover.'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'codemod' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className={`lab-banner ${codemodMode === 'regex' ? 'lab-banner--danger' : 'lab-banner--ok'}`}>
              <div style={{ fontSize: '0.84rem' }}>
                {codemodMode === 'regex' ? (
                  <span>
                    <strong>Regex Find-and-Replace:</strong> Corrupts comments, chokes on nested parentheses, and mutates unrelated shadowed methods!
                  </span>
                ) : (
                  <span>
                    <strong>Structural AST / CST Codemod (libcst / ast-grep):</strong> Matches syntax trees &amp; resolved bindings, skipping comments and mocks cleanly.
                  </span>
                )}
              </div>
              <div className="prim-controls">
                <button
                  type="button"
                  className={`step-btn ${codemodMode === 'regex' ? 'danger-active' : ''}`}
                  onClick={() => setCodemodMode('regex')}
                >
                  Regex Replace
                </button>
                <button
                  type="button"
                  className={`step-btn ${codemodMode === 'ast' ? 'active' : ''}`}
                  onClick={() => setCodemodMode('ast')}
                >
                  AST / CST Codemod
                </button>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Multi-Million-LOC Transform Preview (4 Edge Cases)</div>
              <div className="kv-list">
                {codemodCases.map((c) => {
                  const output = codemodMode === 'regex' ? c.regexOut : c.astOut;
                  const failed = codemodMode === 'regex' && c.regexBug;
                  return (
                    <div
                      key={c.label}
                      style={{
                        padding: '0.45rem 0.65rem',
                        borderRadius: 'var(--radius-xs)',
                        border: `1px solid ${failed ? 'var(--danger-border)' : 'var(--ok-border)'}`,
                        background: failed ? 'var(--danger-soft)' : 'var(--ok-soft)',
                        fontSize: '0.78rem',
                      }}
                    >
                      <div style={{ fontWeight: 700, marginBottom: '0.15rem' }}>{c.label}</div>
                      <div className="mono" style={{ color: 'var(--text-muted)' }}>in : {c.input}</div>
                      <div className="mono" style={{ color: failed ? 'var(--danger)' : 'var(--ok)', fontWeight: 600 }}>
                        out: {output}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
