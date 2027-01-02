import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CheckCircle2, RotateCcw, ShieldAlert, Workflow } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface DepEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  rule: string;
  defaultEnabled: boolean;
  isViolation: boolean;
  why: string;
}

const EDGES: DepEdge[] = [
  {
    id: 'http-port',
    from: 'adapters.http',
    to: 'orders.ports',
    label: 'HTTP calls PlaceOrderPort',
    rule: 'Adapters → Ports',
    defaultEnabled: true,
    isViolation: false,
    why: 'Driving adapter depends on inbound port interface — textbook Hexagonal Architecture.',
  },
  {
    id: 'db-port',
    from: 'adapters.db',
    to: 'orders.ports',
    label: 'PostgresRepo implements OrderRepoPort',
    rule: 'Adapters → Ports',
    defaultEnabled: true,
    isViolation: false,
    why: 'Driven adapter implements outbound port interface defined inside the core.',
  },
  {
    id: 'domain-sql',
    from: 'orders.domain',
    to: 'adapters.db',
    label: 'Order.save() imports SqlClient',
    rule: 'Domain MUST NOT depend on Adapters',
    defaultEnabled: false,
    isViolation: true,
    why: 'Breaks Functional Core / Imperative Shell: unit tests now need a live database container.',
  },
  {
    id: 'orders-billing-internal',
    from: 'orders.domain',
    to: 'billing.internal',
    label: 'Orders queries Billing.invoices_table directly',
    rule: 'No cross-module internal access',
    defaultEnabled: false,
    isViolation: true,
    why: 'Creates a Distributed Monolith coupling hazard inside your modular monolith — schema refactors break Orders.',
  },
  {
    id: 'billing-orders-cycle',
    from: 'billing.internal',
    to: 'orders.domain',
    label: 'Billing calls Order.markPaid() back directly',
    rule: 'Acyclic module graph',
    defaultEnabled: false,
    isViolation: true,
    why: 'Introduces a circular dependency (Orders ↔ Billing). Replace with OrderPaid / InvoiceSettled domain event.',
  },
  {
    id: 'orders-billing-api',
    from: 'orders.ports',
    to: 'billing.api',
    label: 'Orders calls BillingPublicFacade',
    rule: 'Cross-module calls use public API',
    defaultEnabled: true,
    isViolation: false,
    why: 'Clean module boundary enforced by package-private visibility or Spring Modulith / ArchUnit.',
  },
];

export function HexagonalFitnessBoundaryLab() {
  const { reducedMotion } = useSlidePlayback();
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(EDGES.map((e) => [e.id, e.defaultEnabled]))
  );
  const [unitTestMode, setUnitTestMode] = useState<'core' | 'coupled'>('core');
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !boxRef.current) return;
    gsap.fromTo(boxRef.current, { opacity: 0.78, y: 4 }, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' });
  }, [enabled, reducedMotion]);

  const toggle = (id: string) => setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));
  const activeEdges = EDGES.filter((e) => enabled[e.id]);
  const violations = activeEdges.filter((e) => e.isViolation);
  const buildPasses = violations.length === 0;
  const hasDomainDbLeak = Boolean(enabled['domain-sql']);
  const effectiveMode = hasDomainDbLeak ? 'coupled' : unitTestMode;

  const actions = (
    <button
      type="button"
      className="step-btn"
      onClick={() => {
        setEnabled(Object.fromEntries(EDGES.map((e) => [e.id, e.defaultEnabled])));
        setUnitTestMode('core');
      }}
    >
      <RotateCcw size={13} /> Reset Graph
    </button>
  );

  return (
    <CustomLab title="Hexagonal Architecture & Fitness Function Gate" badge="Interactive Lab" actions={actions}>
      <div ref={boxRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '0.6rem',
          }}
        >
          <div
            className="panel-box"
            style={{
              minWidth: 0,
              borderColor: buildPasses ? 'var(--ok)' : 'var(--danger)',
              background: buildPasses ? 'var(--ok-soft)' : 'var(--danger-soft)',
            }}
          >
            <div className="panel-box-title">ArchUnit CI Gate</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: buildPasses ? 'var(--ok)' : 'var(--danger)' }}>
              {buildPasses ? 'PASS (0 violations)' : `FAIL (${violations.length} violations)`}
            </div>
          </div>
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Unit Test Runtime</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: effectiveMode === 'core' ? 'var(--ok)' : 'var(--warn)' }}>
              {effectiveMode === 'core' ? '0.4 ms / test' : '180 ms / test'}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {effectiveMode === 'core' ? 'Pure Functional Core (no I/O)' : 'Requires Postgres + mocks'}
            </div>
          </div>
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Architecture Style</div>
            <div style={{ fontSize: '1.0rem', fontWeight: 700, color: buildPasses ? 'var(--accent)' : 'var(--danger)' }}>
              {buildPasses ? 'Modular Monolith' : 'Big Ball of Mud'}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {activeEdges.length} active edges evaluated
            </div>
          </div>
        </div>

        <svg
          viewBox="0 0 760 220"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Hexagonal architecture module dependency graph evaluated by automated fitness functions"
        >
          <defs>
            <marker id="hexOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--ok)" />
            </marker>
            <marker id="hexBad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--danger)" />
            </marker>
          </defs>

          {/* Nodes */}
          <rect x="20" y="24" width="146" height="52" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="93" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">adapters.http</text>
          <text x="93" y="64" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">driving adapter</text>

          <rect x="20" y="142" width="146" height="52" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="93" y="166" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">adapters.db</text>
          <text x="93" y="182" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">driven adapter</text>

          <rect x="235" y="18" width="245" height="184" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
          <text x="357" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">Orders Module (Hexagon)</text>

          <rect x="260" y="54" width="195" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="357" y="80" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">orders.ports</text>

          <rect x="260" y="128" width="195" height="52" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
          <text x="357" y="152" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">orders.domain</text>
          <text x="357" y="168" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">pure functional core</text>

          <rect x="556" y="34" width="180" height="54" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
          <text x="646" y="58" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--teal)">billing.api</text>
          <text x="646" y="74" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">published facade</text>

          <rect x="556" y="132" width="180" height="54" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
          <text x="646" y="156" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">billing.internal</text>
          <text x="646" y="172" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">package-private</text>

          {/* Dynamic Edges */}
          {enabled['http-port'] && (
            <line x1="166" y1="54" x2="256" y2="72" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#hexOk)" />
          )}
          {enabled['db-port'] && (
            <line x1="166" y1="158" x2="256" y2="88" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#hexOk)" />
          )}
          {enabled['orders-billing-api'] && (
            <line x1="455" y1="70" x2="552" y2="60" stroke="var(--ok)" strokeWidth="2.2" markerEnd="url(#hexOk)" />
          )}
          {enabled['domain-sql'] && (
            <line x1="260" y1="162" x2="170" y2="172" stroke="var(--danger)" strokeWidth="2.5" strokeDasharray="5 3" markerEnd="url(#hexBad)" />
          )}
          {enabled['orders-billing-internal'] && (
            <line x1="455" y1="148" x2="552" y2="152" stroke="var(--danger)" strokeWidth="2.5" strokeDasharray="5 3" markerEnd="url(#hexBad)" />
          )}
          {enabled['billing-orders-cycle'] && (
            <line x1="556" y1="170" x2="459" y2="168" stroke="var(--danger)" strokeWidth="2.5" strokeDasharray="5 3" markerEnd="url(#hexBad)" />
          )}
        </svg>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {EDGES.map((edge) => {
            const on = Boolean(enabled[edge.id]);
            return (
              <button
                key={edge.id}
                type="button"
                onClick={() => toggle(edge.id)}
                style={{
                  textAlign: 'left',
                  padding: '0.48rem 0.7rem',
                  borderRadius: 'var(--radius-sm)',
                  border: `1px solid ${
                    on
                      ? edge.isViolation
                        ? 'var(--danger)'
                        : 'var(--ok-border)'
                      : 'var(--border)'
                  }`,
                  background: on
                    ? edge.isViolation
                      ? 'var(--danger-soft)'
                      : 'var(--ok-soft)'
                    : 'var(--bg-subtle)',
                  color: 'var(--text)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.6rem',
                  cursor: 'pointer',
                  fontSize: '0.79rem',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  {edge.isViolation && on ? (
                    <ShieldAlert size={14} color="var(--danger)" />
                  ) : on ? (
                    <CheckCircle2 size={14} color="var(--ok)" />
                  ) : (
                    <Workflow size={14} color="var(--text-faint)" />
                  )}
                  <strong>{edge.label}</strong>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>({edge.rule})</span>
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: on ? (edge.isViolation ? 'var(--danger)' : 'var(--ok)') : 'var(--text-faint)',
                  }}
                >
                  {on ? 'ACTIVE' : 'OFF'}
                </span>
              </button>
            );
          })}
        </div>

        <div
          style={{
            fontSize: '0.78rem',
            color: 'var(--text-secondary)',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-sm)',
            padding: '0.5rem 0.7rem',
          }}
        >
          {violations.length > 0 ? violations[0].why : 'All active edges honor package visibility and hexagonal dependency inversion.'}
        </div>
      </div>
    </CustomLab>
  );
}
