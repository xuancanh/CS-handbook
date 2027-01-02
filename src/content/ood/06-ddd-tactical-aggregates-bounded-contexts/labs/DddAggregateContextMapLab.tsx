import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRightLeft, Layers, RotateCcw, ShieldAlert, ShieldCheck, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'aggregate' | 'acl';
type BoundaryMode = 'giant' | 'small';

interface SimMetrics {
  locksHeld: number;
  bytesLoaded: string;
  conflictProbPct: number;
  outboxEvents: number;
  status: string;
  tone: 'ok' | 'danger' | 'warn';
}

export function DddAggregateContextMapLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('aggregate');
  const [boundaryMode, setBoundaryMode] = useState<BoundaryMode>('giant');
  const [concurrency, setConcurrency] = useState(8);
  const [upstreamV2, setUpstreamV2] = useState(false);
  const [useAcl, setUseAcl] = useState(true);
  const [burstCount, setBurstCount] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !panelRef.current) return;
    gsap.fromTo(panelRef.current, { opacity: 0.78, y: 4 }, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' });
  }, [tab, boundaryMode, upstreamV2, useAcl, reducedMotion]);

  // Simple birthday-style contention model for concurrent writes hitting the same root row
  const computeMetrics = (): SimMetrics => {
    if (boundaryMode === 'giant') {
      const pConflict = Math.min(99, Math.round((1 - Math.exp(-(concurrency * 0.22))) * 100));
      return {
        locksHeld: 4,
        bytesLoaded: '184 KB',
        conflictProbPct: pConflict,
        outboxEvents: 0,
        status:
          'Giant Customer+Order+Inventory+Shipment aggregate locks 4 unrelated tables inside one transaction; concurrent buyers collide on Customer.version.',
        tone: pConflict > 55 ? 'danger' : 'warn',
      };
    }
    const pConflict = Math.min(45, Math.round((1 - Math.exp(-(concurrency * 0.03))) * 100));
    return {
      locksHeld: 1,
      bytesLoaded: '4.2 KB',
      conflictProbPct: pConflict,
      outboxEvents: Math.max(1, burstCount > 0 ? 2 : 1),
      status:
        'Small Order aggregate references CustomerId and ProductId by ID only. Inventory reserves asynchronously via OrderPlaced domain event + outbox.',
      tone: 'ok',
    };
  };

  const metrics = computeMetrics();

  const upstreamPayload = upstreamV2
    ? `{
  "cust_acct_uid": "A-9041",
  "amt_minor_units": 12950,
  "iso_ccy": "USD",
  "legacy_flag": "Y"
}`
    : `{
  "customer_id": "A-9041",
  "total_cents": 12950,
  "currency": "USD",
  "legacy_flag": "Y"
}`;

  const downstreamModel = useAcl
    ? `OrderPayment {
  accountId: AccountId("A-9041"),
  amount: Money(129.50, USD),
  taxExempt: true
}`
    : upstreamV2
    ? `// RUNTIME BREAK!
// undefined field: customer_id
// NaN amount: total_cents missing
// 14 fulfillment files coupled to billing JSON!`
    : `OrderModel (leaking upstream names!) {
  customer_id: "A-9041",
  total_cents: 12950,
  currency: "USD",
  legacy_flag: "Y"
}`;

  const actions = (
    <>
      <button
        type="button"
        className={`step-btn ${tab === 'aggregate' ? 'active' : ''}`}
        onClick={() => setTab('aggregate')}
      >
        <Layers size={13} /> Aggregate Boundary
      </button>
      <button
        type="button"
        className={`step-btn ${tab === 'acl' ? 'active' : ''}`}
        onClick={() => setTab('acl')}
      >
        <ArrowRightLeft size={13} /> Context Map &amp; ACL
      </button>
      <button
        type="button"
        className="step-btn"
        onClick={() => {
          setBoundaryMode('giant');
          setConcurrency(8);
          setUpstreamV2(false);
          setUseAcl(true);
          setBurstCount(0);
        }}
      >
        <RotateCcw size={13} /> Reset
      </button>
    </>
  );

  return (
    <CustomLab title="DDD Aggregate Contention & ACL Translator Lab" badge="Interactive Lab" actions={actions}>
      <div ref={panelRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {tab === 'aggregate' ? (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
              <div className="step-pills">
                <button
                  type="button"
                  className={`step-pill ${boundaryMode === 'giant' ? 'active' : ''}`}
                  onClick={() => setBoundaryMode('giant')}
                >
                  Giant Aggregate (Object References)
                </button>
                <button
                  type="button"
                  className={`step-pill ${boundaryMode === 'small' ? 'active' : ''}`}
                  onClick={() => setBoundaryMode('small')}
                >
                  Small Aggregate (ID References + Outbox)
                </button>
              </div>
              <button
                type="button"
                className="step-btn primary"
                onClick={() => setBurstCount((c) => c + 1)}
              >
                <Zap size={12} /> Fire {concurrency}x Concurrent Writes
              </button>
            </div>

            <div className="panel-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                <span style={{ fontWeight: 650 }}>Concurrent Writers Targeting Same Customer</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>{concurrency} workers</span>
              </div>
              <input
                type="range"
                min={1}
                max={24}
                value={concurrency}
                onChange={(e) => setConcurrency(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                gap: '0.6rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Row Locks / Tx</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: metrics.locksHeld > 1 ? 'var(--danger)' : 'var(--ok)' }}>
                  {metrics.locksHeld}
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Payload Loaded</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: boundaryMode === 'giant' ? 'var(--warn)' : 'var(--ok)' }}>
                  {metrics.bytesLoaded}
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Optimistic Conflict</div>
                <div
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    color: metrics.conflictProbPct > 50 ? 'var(--danger)' : metrics.conflictProbPct > 20 ? 'var(--warn)' : 'var(--ok)',
                  }}
                >
                  {metrics.conflictProbPct}%
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Outbox Events</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent)' }}>
                  {metrics.outboxEvents}
                </div>
              </div>
            </div>

            <svg
              viewBox="0 0 760 155"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              role="img"
              aria-label="Comparison of giant transactional aggregate boundary versus small ID-referenced aggregate with outbox events"
            >
              {boundaryMode === 'giant' ? (
                <>
                  <rect x="20" y="14" width="720" height="128" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" strokeDasharray="6 4" />
                  <text x="38" y="36" fontSize="12" fontWeight="700" fill="var(--danger)">
                    Single ACID Transaction Lock Boundary (Version Contention Hotspot)
                  </text>
                  <rect x="40" y="54" width="150" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
                  <text x="115" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Customer (Root)</text>
                  <text x="115" y="102" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">v=42 (locked)</text>

                  <line x1="190" y1="88" x2="218" y2="88" stroke="var(--danger)" strokeWidth="2" />
                  <rect x="218" y="54" width="145" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
                  <text x="290" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Orders[]</text>
                  <text x="290" y="102" textAnchor="middle" fontSize="10" fill="var(--text-muted)">full history graph</text>

                  <line x1="363" y1="88" x2="391" y2="88" stroke="var(--danger)" strokeWidth="2" />
                  <rect x="391" y="54" width="155" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
                  <text x="468" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">InventoryItem</text>
                  <text x="468" y="102" textAnchor="middle" fontSize="10" fill="var(--text-muted)">shared SKU lock</text>

                  <line x1="546" y1="88" x2="574" y2="88" stroke="var(--danger)" strokeWidth="2" />
                  <rect x="574" y="54" width="146" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
                  <text x="647" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Shipment</text>
                  <text x="647" y="102" textAnchor="middle" fontSize="10" fill="var(--text-muted)">carrier API inside tx</text>
                </>
              ) : (
                <>
                  <rect x="20" y="18" width="220" height="118" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
                  <text x="130" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">Order Aggregate (Tx 1)</text>
                  <text x="130" y="68" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">customerId: UUID</text>
                  <text x="130" y="88" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">lines: OrderLine[]</text>
                  <text x="130" y="112" textAnchor="middle" fontSize="10" fill="var(--ok)">invariant: total == sum(lines)</text>

                  <line x1="240" y1="77" x2="294" y2="77" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 3" />
                  <rect x="294" y="42" width="168" height="70" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                  <text x="378" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">Outbox Event</text>
                  <text x="378" y="92" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">OrderPlaced</text>

                  <line x1="462" y1="77" x2="516" y2="77" stroke="var(--teal)" strokeWidth="2" strokeDasharray="4 3" />
                  <rect x="516" y="18" width="224" height="118" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
                  <text x="628" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">Inventory Aggregate (Tx 2)</text>
                  <text x="628" y="70" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">skuId: SKU-78</text>
                  <text x="628" y="90" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">reserved += qty</text>
                  <text x="628" y="112" textAnchor="middle" fontSize="10" fill="var(--teal)">eventual consistency (idempotent)</text>
                </>
              )}
            </svg>

            <div
              style={{
                fontSize: '0.8rem',
                background: metrics.tone === 'ok' ? 'var(--ok-soft)' : metrics.tone === 'warn' ? 'var(--warn-soft)' : 'var(--danger-soft)',
                border: `1px solid var(--${metrics.tone}-border)`,
                color: `var(--${metrics.tone})`,
                borderRadius: 'var(--radius-sm)',
                padding: '0.5rem 0.7rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
              }}
            >
              {metrics.tone === 'ok' ? <ShieldCheck size={15} /> : <ShieldAlert size={15} />}
              <span>
                {metrics.status} {burstCount > 0 ? `(Bursts simulated: ${burstCount})` : ''}
              </span>
            </div>
          </>
        ) : (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="step-pills">
                <button
                  type="button"
                  className={`step-pill ${!upstreamV2 ? 'active' : ''}`}
                  onClick={() => setUpstreamV2(false)}
                >
                  Upstream Legacy v1
                </button>
                <button
                  type="button"
                  className={`step-pill ${upstreamV2 ? 'active' : ''}`}
                  onClick={() => setUpstreamV2(true)}
                >
                  Upstream Renamed Schema v2
                </button>
              </div>
              <button
                type="button"
                className={`step-btn ${useAcl ? 'active' : ''}`}
                onClick={() => setUseAcl((v) => !v)}
              >
                {useAcl ? 'ACL Translator: ON' : 'ACL Translator: OFF (Conformist)'}
              </button>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.75rem',
              }}
            >
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Upstream Billing Payload</div>
                <pre
                  style={{
                    margin: '0.4rem 0 0',
                    fontSize: '0.76rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text)',
                    overflowX: 'auto',
                  }}
                >
                  {upstreamPayload}
                </pre>
              </div>
              <div
                className="panel-box"
                style={{
                  minWidth: 0,
                  borderColor: !useAcl && upstreamV2 ? 'var(--danger)' : useAcl ? 'var(--ok)' : 'var(--warn)',
                }}
              >
                <div className="panel-box-title">Downstream Fulfillment Model</div>
                <pre
                  style={{
                    margin: '0.4rem 0 0',
                    fontSize: '0.76rem',
                    fontFamily: 'var(--font-mono)',
                    color: !useAcl && upstreamV2 ? 'var(--danger)' : useAcl ? 'var(--ok)' : 'var(--warn)',
                    overflowX: 'auto',
                  }}
                >
                  {downstreamModel}
                </pre>
              </div>
            </div>

            <div
              style={{
                fontSize: '0.8rem',
                padding: '0.55rem 0.75rem',
                borderRadius: 'var(--radius-sm)',
                background: useAcl ? 'var(--ok-soft)' : upstreamV2 ? 'var(--danger-soft)' : 'var(--warn-soft)',
                border: `1px solid ${useAcl ? 'var(--ok-border)' : upstreamV2 ? 'var(--danger-border)' : 'var(--warn-border)'}`,
                color: useAcl ? 'var(--ok)' : upstreamV2 ? 'var(--danger)' : 'var(--warn)',
              }}
            >
              {useAcl
                ? 'Blast radius = 1 file (BillingAclAdapter.translate). Fulfillment keeps its Ubiquitous Language (AccountId, Money) across upstream v1 → v2.'
                : upstreamV2
                ? 'Blast radius = 14 domain files. Upstream schema rename leaked directly into Fulfillment business logic and broke production.'
                : 'Conformist coupling: compiles today, but legacy field names (legacy_flag, total_cents) infect your core domain model.'}
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
