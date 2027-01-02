import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AlertTriangle, CheckCircle2, Network, RotateCcw, Shuffle } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type GraphMode = 'cyclic' | 'dip-acyclic';

interface PackageMetrics {
  name: string;
  ca: number; // afferent (incoming dependents)
  ce: number; // efferent (outgoing dependencies)
  abstractness: number;
  note: string;
}

const CYCLIC_PACKAGES: PackageMetrics[] = [
  { name: 'Orders', ca: 1, ce: 2, abstractness: 0.0, note: 'Depends on Billing + Postgres' },
  { name: 'Billing', ca: 1, ce: 1, abstractness: 0.0, note: 'Cycles back into Orders!' },
  { name: 'Postgres', ca: 1, ce: 0, abstractness: 0.0, note: 'Concrete DB driver' },
];

const ACYCLIC_PACKAGES: PackageMetrics[] = [
  { name: 'Orders', ca: 1, ce: 1, abstractness: 0.35, note: 'Depends on BillingPort' },
  { name: 'BillingPort', ca: 2, ce: 0, abstractness: 1.0, note: 'Stable pure interface' },
  { name: 'Billing', ca: 0, ce: 1, abstractness: 0.0, note: 'Implements BillingPort' },
  { name: 'Postgres', ca: 0, ce: 1, abstractness: 0.0, note: 'Implements OrderRepo' },
];

type ConnKind = 'CoP' | 'CoM' | 'CoT' | 'CoN';

const CONN_INFO: Record<
  ConnKind,
  { label: string; strength: number; scope: string; example: string; fix: string }
> = {
  CoP: {
    label: 'Connascence of Position (CoP)',
    strength: 4,
    scope: 'High Risk',
    example: 'charge(4200, "USD", true, false) — caller must memorize arg order',
    fix: 'Refactor to named fields / record struct (CoN)',
  },
  CoM: {
    label: 'Connascence of Meaning (CoM)',
    strength: 3,
    scope: 'Medium-High Risk',
    example: 'if status == 3: send_receipt() — magic integer shared across modules',
    fix: 'Replace magic literal with shared Enum/constant (CoN)',
  },
  CoT: {
    label: 'Connascence of Type (CoT)',
    strength: 2,
    scope: 'Low-Medium Risk',
    example: 'def charge(amount: Money) -> Receipt — compiler verifies type agreement',
    fix: 'Safe inside cohesive boundary; use interface across modules',
  },
  CoN: {
    label: 'Connascence of Name (CoN)',
    strength: 1,
    scope: 'Weakest (Best)',
    example: 'charge(amount=Money(4200, "USD"), capture=True) — explicit field names',
    fix: 'IDE-refactorable, self-documenting baseline coupling',
  },
};

export function ConnascenceDipGraphLab() {
  const { reducedMotion } = useSlidePlayback();
  const [graphMode, setGraphMode] = useState<GraphMode>('cyclic');
  const [connKind, setConnKind] = useState<ConnKind>('CoP');
  const [pulseCount, setPulseCount] = useState(0);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || reducedMotion || pulseCount === 0) return;
    gsap.fromTo(
      svgRef.current,
      { scale: 0.99 },
      { scale: 1, duration: 0.2, ease: 'power2.out' }
    );
  }, [pulseCount, reducedMotion]);

  const packages = graphMode === 'cyclic' ? CYCLIC_PACKAGES : ACYCLIC_PACKAGES;
  const conn = CONN_INFO[connKind];

  const handleToggleMode = (next: GraphMode) => {
    setGraphMode(next);
    setPulseCount((c) => c + 1);
  };

  return (
    <CustomLab
      title="Connascence Ladder & DIP Acyclic Dependency Graph Lab"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setGraphMode('cyclic');
            setConnKind('CoP');
            setPulseCount(0);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
        <button
          type="button"
          className={`step-btn ${graphMode === 'cyclic' ? 'danger-active' : ''}`}
          onClick={() => handleToggleMode('cyclic')}
        >
          <AlertTriangle size={13} /> Cyclic Architecture (Before DIP)
        </button>
        <button
          type="button"
          className={`step-btn ${graphMode === 'dip-acyclic' ? 'active' : ''}`}
          onClick={() => handleToggleMode('dip-acyclic')}
        >
          <Shuffle size={13} /> Invert via DIP (Acyclic DAG)
        </button>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Network size={13} /> Package Dependency Graph
          </div>
          <svg
            ref={svgRef}
            viewBox="0 0 420 215"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="Comparison of cyclic package dependency graph versus acyclic DIP inverted graph"
          >
            <defs>
              <marker id="depArrowOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="depArrowBad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
              <marker id="depArrowAcc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
            </defs>

            {graphMode === 'cyclic' ? (
              <>
                <rect x="24" y="26" width="136" height="48" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="92" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">
                  Orders
                </text>

                <rect x="260" y="26" width="136" height="48" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
                <text x="328" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--danger)">
                  Billing
                </text>

                <rect x="142" y="138" width="136" height="48" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="210" y="166" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
                  Postgres
                </text>

                {/* Cycle arrows */}
                <path d="M 160 40 L 256 40" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#depArrowBad)" />
                <text x="208" y="33" textAnchor="middle" fontSize="10" fill="var(--danger)">
                  imports
                </text>
                <path d="M 260 62 L 164 62" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#depArrowBad)" />
                <text x="208" y="77" textAnchor="middle" fontSize="10" fill="var(--danger)">
                  CYCLE!
                </text>

                <path d="M 105 74 L 185 135" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#depArrowAcc)" />
                <text x="210" y="205" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--danger)">
                  Cycle detected: Orders -&gt; Billing -&gt; Orders (cannot release independently)
                </text>
              </>
            ) : (
              <>
                <rect x="132" y="14" width="156" height="44" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
                <text x="210" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
                  BillingPort
                </text>
                <text x="210" y="49" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
                  &lt;&lt;interface&gt;&gt; A = 1.0
                </text>

                <rect x="20" y="114" width="118" height="46" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="79" y="141" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">
                  Orders
                </text>

                <rect x="152" y="114" width="116" height="46" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
                <text x="210" y="141" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">
                  Billing
                </text>

                <rect x="282" y="114" width="118" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="341" y="141" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
                  Postgres
                </text>

                <path d="M 79 114 L 160 60" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#depArrowOk)" />
                <path d="M 210 114 L 210 62" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#depArrowOk)" />
                <path d="M 341 114 L 260 60" stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#depArrowOk)" />

                <text x="210" y="192" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ok)">
                  DAG verified: all arrows flow UP toward stable abstract ports
                </text>
              </>
            )}
          </svg>
        </div>

        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">Instability &amp; Distance from Main Sequence</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {packages.map((p) => {
              const total = p.ca + p.ce;
              const instability = total === 0 ? 0 : p.ce / total;
              const distance = Math.abs(p.abstractness + instability - 1);
              const badZone = distance > 0.7;
              return (
                <div
                  key={p.name}
                  style={{
                    padding: '0.45rem 0.6rem',
                    borderRadius: 'var(--radius-xs)',
                    border: `1px solid ${badZone ? 'var(--warn-border)' : 'var(--border)'}`,
                    background: badZone ? 'var(--warn-soft)' : 'var(--bg-subtle)',
                    fontSize: '0.78rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <strong className="mono">{p.name}</strong>
                    <span className="mono" style={{ color: badZone ? 'var(--warn)' : 'var(--ok)' }}>
                      I={instability.toFixed(2)} | A={p.abstractness.toFixed(2)} | D={distance.toFixed(2)}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.12rem' }}>
                    Ca={p.ca}, Ce={p.ce} — {p.note}
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-faint)', marginTop: '0.45rem' }}>
            I = Ce / (Ca + Ce) (0 = maximally stable, 1 = maximally unstable). D = |A + I - 1| (0 = ideal main sequence).
          </div>
        </div>
      </div>

      <div className="panel-box">
        <div className="panel-box-title">Connascence Strength Explorer (Click to Refactor Toward Weakest Form)</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.6rem' }}>
          {(['CoP', 'CoM', 'CoT', 'CoN'] as ConnKind[]).map((kind) => (
            <button
              key={kind}
              type="button"
              className={`step-btn ${connKind === kind ? (kind === 'CoN' ? 'active' : 'danger-active') : ''}`}
              onClick={() => setConnKind(kind)}
            >
              {kind}
            </button>
          ))}
        </div>
        <div
          className={`lab-banner ${
            connKind === 'CoN'
              ? 'lab-banner--ok'
              : connKind === 'CoT'
              ? 'lab-banner--warn'
              : 'lab-banner--danger'
          }`}
        >
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.82rem' }}>
            {connKind === 'CoN' ? (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <AlertTriangle size={16} style={{ color: connKind === 'CoT' ? 'var(--warn)' : 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div>
              <strong>
                {conn.label} — Strength {conn.strength}/4 ({conn.scope})
              </strong>
              <div className="mono" style={{ marginTop: '0.2rem', fontSize: '0.78rem' }}>
                {conn.example}
              </div>
              <div style={{ marginTop: '0.2rem', color: 'var(--text-secondary)' }}>
                Recommended refactor: {conn.fix}
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
